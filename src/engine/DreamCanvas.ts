import * as THREE from 'three';
import charactersData from '../content/characters.json';
import type { RendererPerfInfo } from './OpticsScene';
import { DREAM_FRAGMENT, DREAM_VERTEX } from './shaders/dreamShaders';

interface TableauVariant {
  image: string;
  faceAnchor?: number[];
  label?: string;
}

interface CharacterEntry {
  tableau?: string | null;
  portrait?: string | null;
  faceAnchor?: number[];
  tableaus?: Record<string, TableauVariant>;
}

const CHAR_MAP = charactersData.characters as Record<string, CharacterEntry>;
const CHAR_ASSETS = import.meta.glob('../../assets/characters/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function resolveCharacterAssetUrl(assetPath: string | null | undefined): string | null {
  if (!assetPath) return null;
  const normalized = assetPath.replace(/^\/+/, '');
  for (const [globKey, url] of Object.entries(CHAR_ASSETS)) {
    if (globKey.endsWith(normalized)) {
      return url;
    }
  }
  return null;
}

export interface HumanityOscillationConfig {
  center: number;
  amplitude: number;
  periodSec: number;
  startPhase?: number;
}

export class DreamCanvas {
  private readonly container: HTMLElement;
  private readonly textureCache = new Map<string, THREE.Texture>();
  private readonly onResizeBound = () => this.resize();
  private readonly isCoarsePointer =
    typeof window !== 'undefined' && Boolean(window.matchMedia?.('(pointer: coarse)').matches);

  // Lazy-initialized WebGL objects
  private initialized = false;
  private disposed = false;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.OrthographicCamera | null = null;
  private quadGeo: THREE.PlaneGeometry | null = null;
  private mat: THREE.ShaderMaterial | null = null;
  private loader: THREE.TextureLoader | null = null;
  private appliedDpr = 1;

  private currentPersonaId = 'phantom_spouse';
  private currentVariantKey = 'base';
  private activeTexture: THREE.Texture | null = null;
  private activeTexAspect = 1280 / 714;
  private blendProgress = 1.0;
  private blendStartMs = 0;
  private humanity = 70;
  private maxHumanity = 90;
  private pointerUvX = 0.36;
  private pointerUvY = 0.5;
  private pointerTargetUvX = 0.36;
  private pointerTargetUvY = 0.5;
  private pointerHeat = 0.0;
  private pruned = false;
  private overseerActive = false;
  private anomalyProgress = 0;
  private fractalStage = 1;
  private dreamCrackBleed = 0;
  private active = false;
  private rafId = 0;
  private revealProgress = 1.0;
  private revealStartMs = 0;
  private revealDurationSec = 2.45;
  private wakeProgress = 1.0;
  private wakeAnimating = false;
  private wakeStartMs = 0;
  private wakeStartProgress = 0.02;
  private drowsyPeek = false;
  private drowsyStartMs = 0;
  private sleepClosing = false;
  private sleepCloseStartMs = 0;
  private sleepStartProgress = 1.0;
  private headTiltRad = 0;
  private oscConfig: HumanityOscillationConfig | null = null;
  private oscStartMs = 0;
  private slicePulse = 0.0;
  private sliceStartMs = 0;
  private lastFrameMs = performance.now();
  private lastRenderMs = 0;
  private readonly onPointerMoveBound = (e: PointerEvent) => this.handlePointerWipe(e);

  constructor(container: HTMLElement) {
    this.container = container;
  }

  private ensureInitialized(): void {
    if (this.initialized || this.disposed) return;
    this.initialized = true;

    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    const maxDpr = this.isCoarsePointer ? 1.25 : 1.5;
    this.appliedDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    renderer.setPixelRatio(this.appliedDpr);
    renderer.setSize(w, h);
    renderer.domElement.className = 'dream-canvas';
    renderer.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());
    this.container.appendChild(renderer.domElement);

    const initialAnchor = CHAR_MAP[this.currentPersonaId]?.faceAnchor ?? [0.4, 0.73];
    const mat = new THREE.ShaderMaterial({
      vertexShader: DREAM_VERTEX,
      fragmentShader: DREAM_FRAGMENT,
      uniforms: {
        uTexture: { value: null },
        uPrevTexture: { value: null },
        uBlend: { value: 1.0 },
        uTime: { value: 0 },
        uHumanity: { value: this.humanity / 100 },
        uPruned: { value: this.pruned ? 1.0 : 0.0 },
        uOverseer: { value: this.overseerActive ? 1.0 : 0.0 },
        uReveal: { value: this.revealProgress },
        uWakeProgress: { value: this.wakeProgress },
        uHeadTilt: { value: this.headTiltRad },
        uSlicePulse: { value: this.slicePulse },
        uViewAspect: { value: w / h },
        uResolution: { value: new THREE.Vector2(w * this.appliedDpr, h * this.appliedDpr) },
        uTexAspect: { value: 1280 / 714 },
        uPrevTexAspect: { value: 1280 / 714 },
        uFaceAnchor: { value: new THREE.Vector2(initialAnchor[0], initialAnchor[1]) },
        uAnomalyProgress: { value: this.anomalyProgress },
        uFractalStage: { value: this.fractalStage },
        uDreamCrackBleed: { value: this.dreamCrackBleed },
        uPointerUv: { value: new THREE.Vector2(this.pointerUvX, this.pointerUvY) },
        uPointerHeat: { value: this.pointerHeat },
        uMaxHumanity: { value: this.maxHumanity / 100 },
      },
    });

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(quadGeo, mat));

    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.quadGeo = quadGeo;
    this.mat = mat;
    this.loader = new THREE.TextureLoader();

    this.setPersona(this.currentPersonaId, this.currentVariantKey, false);
    window.addEventListener('resize', this.onResizeBound);
    window.addEventListener('pointermove', this.onPointerMoveBound, { passive: true });
  }

  private handlePointerWipe(e: PointerEvent): void {
    if (!this.active || this.overseerActive || !this.renderer) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = 1.0 - (e.clientY - rect.top) / rect.height;
    if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;
    this.triggerWarmthWipeAt(nx, ny);
  }

  triggerWarmthWipeAt(nx: number, ny: number): void {
    const viewAspect = this.mat ? Number(this.mat.uniforms.uViewAspect.value) || 1.77 : 1.77;
    const texAspect = this.activeTexAspect || 1.77;
    let tx = nx;
    let ty = ny;
    if (viewAspect > texAspect) {
      const scale = texAspect / viewAspect;
      ty = (ny - 0.5) * scale + 0.5;
    } else {
      const scale = viewAspect / texAspect;
      tx = (nx - 0.36) * scale + 0.36;
    }
    this.pointerTargetUvX = Math.max(0.01, Math.min(0.99, tx));
    this.pointerTargetUvY = Math.max(0.01, Math.min(0.99, ty));
    this.pointerHeat = 1.0;
    this.lastRenderMs = 0;
  }

  setMaxHumanity(maxH: number): void {
    this.maxHumanity = Math.max(10, Math.min(100, maxH));
    this.lastRenderMs = 0;
  }

  /**
   * Pre-warms WebGL context and begins loading the target persona painting ahead of
   * `dream_submerge` midpoint so the first visible frame is already live (zero dark valley).
   */
  prewarm(personaId?: string, variantKey = 'base'): void {
    this.ensureInitialized();
    const targetPersona = personaId ?? this.currentPersonaId;
    if (targetPersona !== this.currentPersonaId || variantKey !== this.currentVariantKey) {
      this.setPersona(targetPersona, variantKey, false);
    }
  }

  setPersona(personaId: string, variantKey = 'base', crossfade = true): void {
    const changed = personaId !== this.currentPersonaId || variantKey !== this.currentVariantKey;
    this.currentPersonaId = personaId;
    this.currentVariantKey = variantKey;
    if (!this.mat || !this.loader) return;

    const entry = CHAR_MAP[personaId] ?? CHAR_MAP.phantom_spouse;
    const variant = entry?.tableaus?.[variantKey] ?? entry?.tableaus?.base;
    const anchor = variant?.faceAnchor ?? entry?.faceAnchor ?? [0.4, 0.73];
    (this.mat.uniforms.uFaceAnchor.value as THREE.Vector2).set(anchor[0], anchor[1]);

    const url =
      resolveCharacterAssetUrl(variant?.image ?? entry?.tableau ?? entry?.portrait) ??
      Object.values(CHAR_ASSETS)[0];
    if (!url) return;

    const shouldCrossfade = crossfade && changed && this.activeTexture !== null && this.revealProgress >= 0.85;
    const prevTex = shouldCrossfade ? this.activeTexture : null;
    const prevAspect = this.activeTexAspect;

    const commitTexture = (tex: THREE.Texture) => {
      this.applyTexture(tex, prevTex, prevAspect);
    };

    const cached = this.textureCache.get(url);
    if (cached) {
      commitTexture(cached);
      return;
    }

    const tex = this.loader.load(url, (loaded) => {
      commitTexture(loaded);
      this.lastRenderMs = 0;
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    this.textureCache.set(url, tex);
    if (!shouldCrossfade) {
      this.mat.uniforms.uTexture.value = tex;
      this.mat.uniforms.uPrevTexture.value = tex;
      this.activeTexture = tex;
    }
  }

  private applyTexture(tex: THREE.Texture, prevTex: THREE.Texture | null, prevAspect: number): void {
    if (!this.mat) return;
    const img = tex.image as { width?: number; height?: number } | undefined;
    const nextAspect = img?.width && img?.height ? img.width / img.height : this.activeTexAspect;

    if (prevTex && prevTex !== tex) {
      this.mat.uniforms.uPrevTexture.value = prevTex;
      this.mat.uniforms.uPrevTexAspect.value = prevAspect;
      this.blendProgress = 0.0;
      this.blendStartMs = performance.now();
      this.mat.uniforms.uBlend.value = 0.0;
    } else {
      this.mat.uniforms.uPrevTexture.value = tex;
      this.mat.uniforms.uPrevTexAspect.value = nextAspect;
      this.blendProgress = 1.0;
      this.mat.uniforms.uBlend.value = 1.0;
    }

    this.mat.uniforms.uTexture.value = tex;
    this.mat.uniforms.uTexAspect.value = nextAspect;
    this.activeTexture = tex;
    this.activeTexAspect = nextAspect;
    this.lastRenderMs = 0;
  }

  resize(): void {
    if (!this.renderer || !this.mat) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);
    this.renderer.setSize(w, h);
    this.mat.uniforms.uViewAspect.value = w / h;
    (this.mat.uniforms.uResolution.value as THREE.Vector2).set(w * this.appliedDpr, h * this.appliedDpr);
    this.lastRenderMs = 0;
  }

  setState(
    humanity: number,
    pruned: boolean,
    overseerActive: boolean,
    personaId?: string,
    variantKey?: string
  ): void {
    this.humanity = humanity;
    this.pruned = pruned;
    this.overseerActive = overseerActive;
    const nextVariant = variantKey ?? (personaId && personaId !== this.currentPersonaId ? 'base' : this.currentVariantKey);
    if (
      (personaId && personaId !== this.currentPersonaId) ||
      nextVariant !== this.currentVariantKey
    ) {
      this.setPersona(personaId ?? this.currentPersonaId, nextVariant, true);
    }
    this.lastRenderMs = 0;
  }

  setAnomalyState(anomalyProgress: number, fractalStage: number, dreamCrackBleed = 0): void {
    this.anomalyProgress =
      anomalyProgress > 1
        ? Math.max(0, Math.min(1, anomalyProgress / 100))
        : Math.max(0, Math.min(1, anomalyProgress));
    this.fractalStage = Math.max(1, Math.min(6, fractalStage));
    this.dreamCrackBleed = Math.max(0, Math.min(1, dreamCrackBleed));
    this.lastRenderMs = 0;
  }

  setActive(active: boolean): void {
    this.active = active;
    if (active) {
      this.ensureInitialized();
      this.resize();
      this.lastFrameMs = performance.now();
      this.lastRenderMs = 0;
      if (!this.rafId) this.rafId = requestAnimationFrame(this.loop);
    } else if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  triggerEntranceReveal(durationSec = 2.45): void {
    this.revealProgress = 0.0;
    this.revealStartMs = performance.now();
    this.revealDurationSec = Math.max(0.4, durationSec);
    this.blendProgress = 1.0;
    this.lastRenderMs = 0;
    if (this.mat) {
      this.mat.uniforms.uReveal.value = 0.0;
      this.mat.uniforms.uBlend.value = 1.0;
    }
  }

  setWakeProgress(progress: number): void {
    this.drowsyPeek = false;
    this.sleepClosing = false;
    this.wakeAnimating = false;
    this.headTiltRad = 0;
    this.wakeProgress = Math.max(0, Math.min(1, progress));
    this.lastRenderMs = 0;
    if (this.mat) {
      this.mat.uniforms.uWakeProgress.value = this.wakeProgress;
      this.mat.uniforms.uHeadTilt.value = 0;
    }
  }

  setDrowsyPeek(active: boolean): void {
    this.drowsyPeek = active;
    this.wakeAnimating = false;
    this.sleepClosing = false;
    this.drowsyStartMs = performance.now();
    this.headTiltRad = 0;
    this.wakeProgress = active ? 0.03 : 1.0;
    this.lastRenderMs = 0;
    if (this.mat) {
      this.mat.uniforms.uWakeProgress.value = this.wakeProgress;
      this.mat.uniforms.uHeadTilt.value = 0;
    }
  }

  triggerSleepClose(): void {
    this.drowsyPeek = false;
    this.wakeAnimating = false;
    this.sleepClosing = true;
    this.sleepCloseStartMs = performance.now();
    this.sleepStartProgress = this.wakeProgress;
    this.lastRenderMs = 0;
  }

  triggerWakeSequence(): void {
    this.drowsyPeek = false;
    this.sleepClosing = false;
    this.wakeAnimating = true;
    this.wakeStartMs = performance.now();
    this.wakeStartProgress = Math.max(0.02, Math.min(0.45, this.wakeProgress));
    this.lastRenderMs = 0;
    if (this.mat) {
      this.mat.uniforms.uWakeProgress.value = this.wakeProgress;
    }
  }

  setHumanityOscillation(config: HumanityOscillationConfig | null): void {
    this.oscConfig = config ? { ...config } : null;
    this.oscStartMs = performance.now();
    this.lastRenderMs = 0;
  }

  triggerSlicePulse(): void {
    this.slicePulse = 1.0;
    this.sliceStartMs = performance.now();
    this.lastRenderMs = 0;
    if (this.mat) {
      this.mat.uniforms.uSlicePulse.value = 1.0;
    }
  }

  getPerfInfo(): RendererPerfInfo {
    if (!this.renderer) {
      return { active: this.active, calls: 0, triangles: 0, geometries: 0, textures: 0, dpr: this.appliedDpr };
    }
    const info = this.renderer.info;
    return {
      active: this.active,
      calls: info.render.calls,
      triangles: info.render.triangles,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      dpr: this.appliedDpr,
    };
  }

  dispose(): void {
    this.disposed = true;
    this.setActive(false);
    if (!this.initialized) return;
    window.removeEventListener('resize', this.onResizeBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    for (const tex of this.textureCache.values()) {
      tex.dispose();
    }
    this.textureCache.clear();
    this.quadGeo?.dispose();
    this.mat?.dispose();
    this.renderer?.dispose();
    this.renderer = null;
  }

  private loop = (): void => {
    if (!this.active || !this.renderer || !this.scene || !this.camera || !this.mat) return;
    this.rafId = requestAnimationFrame(this.loop);

    const now = performance.now();
    const rawDt = Math.max(0.001, (now - this.lastFrameMs) / 1000);
    const dt = Math.min(0.05, rawDt);
    this.lastFrameMs = now;

    // Wall-clock driven transition curves stay in lockstep with JS timers at every framerate
    if (this.drowsyPeek) {
      const drowsySec = (now - this.drowsyStartMs) / 1000;
      const cyc = (drowsySec % 5.2) / 5.2;
      const slit1 = Math.exp(-Math.pow((cyc - 0.34) / 0.11, 2)) * 0.145;
      const slit2 = Math.exp(-Math.pow((cyc - 0.56) / 0.07, 2)) * 0.075;
      this.wakeProgress = 0.025 + slit1 + slit2;
      this.headTiltRad = Math.sin(drowsySec * 0.45) * 0.035;
    } else if (this.sleepClosing) {
      const elapsedSec = Math.max(0, (now - this.sleepCloseStartMs) / 1000);
      const k = Math.min(1, elapsedSec / 1.25);
      const eased = k * k * (3 - 2 * k);
      this.wakeProgress = this.sleepStartProgress * (1 - eased);
      this.headTiltRad = eased * 0.024;
      if (k >= 1) {
        this.wakeProgress = 0.0;
        this.sleepClosing = false;
      }
    } else if (this.wakeAnimating) {
      const t = Math.max(0, (now - this.wakeStartMs) / 1000);
      const startP = this.wakeStartProgress;
      if (t < 0.95) {
        const k = t / 0.95;
        this.wakeProgress = startP + (0.58 - startP) * (1 - Math.pow(1 - k, 2.2));
        this.headTiltRad *= Math.max(0, 1 - dt * 2.5);
      } else if (t < 1.25) {
        const k = (t - 0.95) / 0.30;
        const dip = Math.sin(k * Math.PI);
        this.wakeProgress = 0.58 - dip * 0.34;
        this.headTiltRad *= Math.max(0, 1 - dt * 3.5);
      } else if (t < 2.75) {
        const k = (t - 1.25) / 1.50;
        const eased = 1 - Math.pow(1 - k, 3);
        this.wakeProgress = 0.24 + 0.76 * eased;
        this.headTiltRad *= Math.max(0, 1 - dt * 4.5);
      } else {
        this.wakeProgress = 1.0;
        this.headTiltRad = 0;
        this.wakeAnimating = false;
      }
    }

    let targetH = this.humanity / 100;
    if (this.oscConfig) {
      const oscSec = Math.max(0, (now - this.oscStartMs) / 1000);
      const period = Math.max(1.5, this.oscConfig.periodSec);
      const phase = (this.oscConfig.startPhase ?? 0) + (oscSec / period) * Math.PI * 2;
      const oscVal = this.oscConfig.center + Math.sin(phase) * this.oscConfig.amplitude;
      targetH = Math.max(0.10, Math.min(1.0, oscVal / 100));
    }
    const targetPruned = this.pruned ? 1.0 : 0.0;
    const targetOverseer = this.overseerActive ? 1.0 : 0.0;
    const targetMaxH = this.maxHumanity / 100;

    // Warmth-Wipe pointer halo smoothing + 1.8s frost refreeze decay
    const pointerLerp = Math.min(1, rawDt * 11.0);
    this.pointerUvX += (this.pointerTargetUvX - this.pointerUvX) * pointerLerp;
    this.pointerUvY += (this.pointerTargetUvY - this.pointerUvY) * pointerLerp;
    if (this.pointerHeat > 0.0) {
      this.pointerHeat = Math.max(0.0, this.pointerHeat - rawDt * 0.56);
    }

    if (this.revealProgress < 1.0) {
      const elapsedSec = Math.max(0, (now - this.revealStartMs) / 1000);
      this.revealProgress = Math.min(1.0, elapsedSec / this.revealDurationSec);
    }
    if (this.blendProgress < 1.0) {
      const elapsedSec = Math.max(0, (now - this.blendStartMs) / 1000);
      this.blendProgress = Math.min(1.0, elapsedSec / 1.15);
    }
    if (this.slicePulse > 0.0) {
      const elapsedSec = Math.max(0, (now - this.sliceStartMs) / 1000);
      this.slicePulse = Math.max(0.0, 1.0 - elapsedSec / 1.15);
    }

    const u = this.mat.uniforms;
    const isSettled =
      !this.drowsyPeek &&
      !this.sleepClosing &&
      !this.wakeAnimating &&
      this.oscConfig === null &&
      this.revealProgress >= 1.0 &&
      this.blendProgress >= 1.0 &&
      this.slicePulse <= 0.005 &&
      this.pointerHeat <= 0.005 &&
      Math.abs(targetH - u.uHumanity.value) < 0.002 &&
      Math.abs(targetMaxH - u.uMaxHumanity.value) < 0.002 &&
      Math.abs(targetPruned - u.uPruned.value) < 0.002 &&
      Math.abs(targetOverseer - u.uOverseer.value) < 0.002 &&
      Math.abs(this.anomalyProgress - u.uAnomalyProgress.value) < 0.002 &&
      Math.abs(this.fractalStage - u.uFractalStage.value) < 0.01 &&
      Math.abs(this.dreamCrackBleed - u.uDreamCrackBleed.value) < 0.002;

    if (isSettled && this.lastRenderMs > 0 && now - this.lastRenderMs < 32) {
      return;
    }
    this.lastRenderMs = now;

    const easedReveal = 1.0 - Math.pow(1.0 - this.revealProgress, 3);
    const easedBlend = 1.0 - Math.pow(1.0 - this.blendProgress, 3);
    u.uTime.value = now * 0.001;
    const hLerp = this.oscConfig
      ? Math.min(1, 1 - Math.exp(-rawDt * 8.0))
      : Math.min(1, 1 - Math.exp(-rawDt * 5.5));
    const smoothLerp = Math.min(1, 1 - Math.exp(-rawDt * 5.5));
    u.uHumanity.value += (targetH - u.uHumanity.value) * hLerp;
    u.uMaxHumanity.value += (targetMaxH - u.uMaxHumanity.value) * smoothLerp;
    u.uPruned.value += (targetPruned - u.uPruned.value) * smoothLerp;
    u.uOverseer.value += (targetOverseer - u.uOverseer.value) * Math.min(1, 1 - Math.exp(-rawDt * 7.0));
    u.uAnomalyProgress.value += (this.anomalyProgress - u.uAnomalyProgress.value) * smoothLerp;
    u.uFractalStage.value += (this.fractalStage - u.uFractalStage.value) * smoothLerp;
    u.uDreamCrackBleed.value += (this.dreamCrackBleed - u.uDreamCrackBleed.value) * smoothLerp;
    u.uReveal.value = easedReveal;
    u.uBlend.value = easedBlend;
    u.uWakeProgress.value = this.wakeProgress;
    u.uHeadTilt.value = this.headTiltRad;
    u.uSlicePulse.value = this.slicePulse;
    (u.uPointerUv.value as THREE.Vector2).set(this.pointerUvX, this.pointerUvY);
    u.uPointerHeat.value = this.pointerHeat;

    this.renderer.render(this.scene, this.camera);
  };

  renderForCapture(): HTMLCanvasElement | null {
    if (!this.initialized || !this.active || !this.renderer || !this.scene || !this.camera) {
      return null;
    }
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement;
  }
}
