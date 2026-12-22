import { InstrumentOptics } from './minigames/render/InstrumentOptics';
import { guideRings, softPoints } from './minigames/render/backdropPrimitives';
import { RenderLoop, scaledDpr } from './render/RenderLoop';
import { rendererStats, type RendererPerfInfo } from './render/rendererStats';
import * as THREE from 'three';
import type {
  Minigame3DConfig,
  Minigame3DPropRig,
  ShowcaseCouplingUpdate,
  ShowcaseInstrumentBridge,
} from './minigames/types';
import type { AnomalySpec } from './OpticsScene';
import { resolveWarmthBand } from './warmthBand';

/**
 * Lightweight Single-Pass 3D Backdrop Renderer for spatial/orbital cosmic minigames.
 * Keeps 0 WebGL overhead for pure-plate instruments (`mode: 'off'`), and renders a
 * subtle DPR-capped star dome + Warm/Cold-tinted Zeiss spatial prop rig with pointer parallax.
 */
export class TargetShowcaseScene {
  private readonly container: HTMLElement;
  private readonly onResizeBound = () => this.resize();
  private initialized = false;
  private disposed = false;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;

  private orbitYaw = 0.35;
  private orbitPitch = 0.24;
  private orbitDist = 28;
  private targetYaw = 0.35;
  private targetPitch = 0.24;
  private targetDist = 28;

  private humanity = 70;
  private opticalFidelity = 0.55;
  private active = false;
  private readonly frames = new RenderLoop();
  private lastFrameMs = performance.now();

  private minigameBackdropCfg: Minigame3DConfig | null = null;
  private minigameSuspended = false;
  private readonly isCoarsePointer =
    typeof window !== 'undefined' && Boolean(window.matchMedia?.('(pointer: coarse)').matches);
  private currentAppliedDpr = 1;
  private backdropFrameCounter = 0;
  private backdropAvgMs = 6;
  private parallaxTargetX = 0;
  private parallaxTargetY = 0;
  private parallaxCurrentX = 0;
  private parallaxCurrentY = 0;
  private minigameBackdropGroup = new THREE.Group();
  private minigameStarDome: THREE.Points | null = null;
  private minigamePropRigGroup = new THREE.Group();
  private activePropRigKind: Minigame3DPropRig = 'none';
  private propRigDustPoints: THREE.Points | null = null;

  private instrumentOptics: InstrumentOptics | null = null;
  private currentSpec: AnomalySpec | null = null;
  private readonly lookAtOrigin = new THREE.Vector3(0, 0, 0);

  constructor(container: HTMLElement, _onTelemetry?: (t: unknown) => void) {
    this.container = container;
  }

  private resolveAccentHex(humanity = this.humanity): string {
    const band = resolveWarmthBand(humanity);
    if (band === 'warm') return '#ffb86c';
    if (band === 'cold') return '#9ee8ff';
    return '#d9cc9e';
  }

  private ensureInitialized(): void {
    if (this.initialized || this.disposed) return;
    this.initialized = true;

    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);

    const scene = new THREE.Scene();
    this.minigameBackdropGroup.visible = false;
    this.minigameBackdropGroup.add(this.minigamePropRigGroup);
    scene.add(this.minigameBackdropGroup);

    const camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 400);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance' });
    if (!context) return; // Optional layer. Canvas instruments still work on their own.
    const renderer = new THREE.WebGLRenderer({
      canvas, context,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    const maxDpr = this.isCoarsePointer ? 1.0 : 1.25;
    this.currentAppliedDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    renderer.setPixelRatio(this.currentAppliedDpr);
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.52;
    renderer.domElement.className = 'showcase-canvas';
    renderer.domElement.style.pointerEvents = 'none';
    renderer.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());
    this.container.appendChild(renderer.domElement);

    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;

    window.addEventListener('resize', this.onResizeBound);
  }

  enterTarget(spec: AnomalySpec, opticalFidelity: number): void {
    this.currentSpec = spec;
    this.opticalFidelity = opticalFidelity;
    void this.currentSpec;
    void this.opticalFidelity;
  }

  setWaveBand(_bandRatio: number): void {}

  setOpticalFidelity(fidelity: number): void {
    this.opticalFidelity = fidelity;
  }

  triggerArrivalPullIn(): void {}
  triggerDeparturePullOut(): void {}
  zoomBy(_factor: number): void {}
  resetView(): void {}

  private makeRng(seed: number): () => number {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  private applyTargetDpr(targetDpr: number): void {
    if (!this.renderer) return;
    const clamped = Math.max(0.75, Math.min(window.devicePixelRatio || 1, targetDpr));
    if (Math.abs(clamped - this.currentAppliedDpr) < 0.02) return;
    this.currentAppliedDpr = clamped;
    this.renderer.setPixelRatio(clamped);
    this.resize();
  }

  private ensureMinigameStarDome(): void {
    if (this.minigameStarDome) return;
    const count = 900;
    const rand = this.makeRng(1419303);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 46 + rand() * 72;
      const theta = rand() * Math.PI * 2;
      const u = rand() * 2 - 1;
      const s = Math.sqrt(Math.max(0, 1 - u * u));
      pos[i * 3] = r * s * Math.cos(theta);
      pos[i * 3 + 1] = r * u;
      pos[i * 3 + 2] = r * s * Math.sin(theta);

      const warm = rand();
      col[i * 3] = 0.72 + warm * 0.28;
      col[i * 3 + 1] = 0.78 + warm * 0.16;
      col[i * 3 + 2] = 0.96 - warm * 0.28;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = softPoints({ size: 0.56, vertexColors: true, opacity: 0.72 });
    this.minigameStarDome = new THREE.Points(geo, mat);
    this.minigameBackdropGroup.add(this.minigameStarDome);
  }

  private disposeMinigamePropRig(): void {
    this.propRigDustPoints = null;
    while (this.minigamePropRigGroup.children.length > 0) {
      const child = this.minigamePropRigGroup.children[0];
      this.minigamePropRigGroup.remove(child);
      child.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) m.dispose();
        }
      });
    }
    this.activePropRigKind = 'none';
  }

  private applyPropRigTintAndOpacity(accentHex: string, opacityMul: number): void {
    const color = new THREE.Color(accentHex);
    this.minigamePropRigGroup.traverse((obj) => {
      if (obj instanceof THREE.Line || obj instanceof THREE.Points) {
        const mat = obj.material;
        if (mat instanceof THREE.LineBasicMaterial || mat instanceof THREE.PointsMaterial) {
          mat.color.copy(color);
          const baseOp = typeof mat.userData.baseOpacity === 'number' ? mat.userData.baseOpacity : mat.opacity;
          mat.userData.baseOpacity = baseOp;
          mat.opacity = THREE.MathUtils.clamp(baseOp * opacityMul, 0.04, 0.65);
        }
      }
    });
    if (this.minigameStarDome) {
      const mat = this.minigameStarDome.material as THREE.PointsMaterial;
      mat.opacity = THREE.MathUtils.clamp(0.45 + opacityMul * 0.55, 0.35, 0.88);
    }
  }

  private ensureMinigamePropRig(kind: Minigame3DPropRig, accentHex: string, opacityScale: number): void {
    if (this.activePropRigKind === kind) {
      this.applyPropRigTintAndOpacity(accentHex, opacityScale);
      return;
    }
    this.disposeMinigamePropRig();
    this.activePropRigKind = kind;
    if (kind === 'none') return;

    if (kind === 'orbital_plane') {
      this.minigamePropRigGroup.add(guideRings(kind, accentHex));
      this.minigamePropRigGroup.rotation.set(0.28, 0, 0.14);
    } else if (kind === 'lensing_shell') {
      const ico = new THREE.IcosahedronGeometry(9.5, 1);
      const wire = new THREE.WireframeGeometry(ico);
      ico.dispose();
      const mat = new THREE.LineBasicMaterial({
        color: accentHex,
        transparent: true,
        opacity: 0.16,
      });
      mat.userData.baseOpacity = mat.opacity;
      this.minigamePropRigGroup.add(new THREE.LineSegments(wire, mat));
      this.minigamePropRigGroup.rotation.set(0.18, 0.35, 0);
    } else if (kind === 'dust_wisps') {
      const count = 110;
      const rand = this.makeRng(1419777);
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const r = 4 + rand() * 14;
        const a = rand() * Math.PI * 2;
        pos[i * 3] = Math.cos(a) * r;
        pos[i * 3 + 1] = (rand() - 0.5) * 9;
        pos[i * 3 + 2] = Math.sin(a) * r;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = softPoints({
        color: accentHex, size: 0.68, opacity: 0.32, blending: THREE.AdditiveBlending,
      });
      mat.userData.baseOpacity = mat.opacity;
      const pts = new THREE.Points(geo, mat);
      this.propRigDustPoints = pts;
      this.minigamePropRigGroup.add(pts);
    } else if (kind === 'horizon_arc') {
      this.minigamePropRigGroup.add(guideRings(kind, accentHex));
      this.minigamePropRigGroup.rotation.set(0.32, 0.24, 0.12);
    }
    this.applyPropRigTintAndOpacity(accentHex, opacityScale);
  }

  setMinigameBackdropMode(cfgOrBool: Minigame3DConfig | boolean | null): void {
    const cfg: Minigame3DConfig | null =
      cfgOrBool === true
        ? {
            mode: 'ambient_stars',
            opacity: 0.48,
            parallaxScale: 0.03,
            propRig: 'none',
            exposure: 0.5,
            driftSpeed: 0.014,
          }
        : cfgOrBool === false
          ? null
          : cfgOrBool;

    this.instrumentOptics?.dispose();
    this.instrumentOptics = null;
    this.minigameBackdropCfg = cfg;
    this.backdropFrameCounter = 0;
    this.backdropAvgMs = 6;
    this.parallaxTargetX = 0;
    this.parallaxTargetY = 0;
    this.parallaxCurrentX = 0;
    this.parallaxCurrentY = 0;

    if (!cfg || cfg.mode === 'off') {
      this.minigameSuspended = Boolean(cfg && cfg.mode === 'off');
      this.minigameBackdropGroup.visible = false;
      if (!cfg) {
        this.disposeMinigamePropRig();
      }
      this.pauseLoop();
      return;
    }

    this.ensureInitialized();
    if (!this.renderer) {
      this.minigameSuspended = true;
      return;
    }
    this.minigameSuspended = false;
    this.renderer.toneMappingExposure = cfg.exposure ?? 0.5;
    this.updateQuality();

    if ((cfg.mode === 'lens' || cfg.mode === 'nebula') && cfg.plate) {
      this.instrumentOptics = new InstrumentOptics(cfg.mode, cfg.plate, this.makeRng(1419001));
      this.minigameBackdropGroup.add(this.instrumentOptics.group);
    }
    if (cfg.mode !== 'lens') this.ensureMinigameStarDome();
    if (this.minigameStarDome) {
      this.minigameStarDome.visible = cfg.mode !== 'lens';
    }
    const accentHex = cfg.accentHex ?? this.resolveAccentHex();
    const opacityScale = THREE.MathUtils.clamp((cfg.opacity ?? 0.48) / 0.48, 0.4, 1.4);
    this.ensureMinigamePropRig(cfg.propRig ?? 'none', accentHex, opacityScale);
    this.minigameBackdropGroup.visible = true;

    if (cfg.mode === 'lens') {
      // Draw in the instrument tick so angular landmarks never lag behind a drag.
      this.pauseLoop();
      this.resize();
    } else if (!this.active) {
      this.resumeLoop();
    }
  }

  setMinigameParallax(nx: number, ny: number, _progress01: number): void {
    if (!this.minigameBackdropCfg || this.minigameBackdropCfg.mode === 'off') return;
    this.parallaxTargetX = THREE.MathUtils.clamp(nx, -1, 1);
    this.parallaxTargetY = THREE.MathUtils.clamp(ny, -1, 1);
  }

  getInstrumentBridge(): ShowcaseInstrumentBridge {
    return {
      renderLens: frame => {
        if (!this.instrumentOptics?.align(frame) || !this.scene || !this.camera ||
            !this.renderer || this.renderer.getContext().isContextLost()) return false;
        this.renderer.render(this.scene, this.camera);
        return true;
      },
      applyInstrumentPatch: patch => {
        if (this.instrumentOptics && patch.dustPeel !== undefined) {
          this.instrumentOptics.dustPeel = THREE.MathUtils.clamp(patch.dustPeel, 0, 1);
        }
      },
      clearInstrumentOverlays: () => {},
      resetInstrumentState: () => {},
      setVibeState: (humanity: number) => {
        this.humanity = humanity;
        if (this.minigameBackdropCfg && this.minigameBackdropCfg.mode !== 'off') {
          const accentHex = this.minigameBackdropCfg.accentHex ?? this.resolveAccentHex(humanity);
          const opacityScale = THREE.MathUtils.clamp((this.minigameBackdropCfg.opacity ?? 0.48) / 0.48, 0.4, 1.4);
          this.applyPropRigTintAndOpacity(accentHex, opacityScale);
        }
      },
      commitDecodedState: (_targetId: string, _patch: ShowcaseCouplingUpdate) => {},
      hasBackdrop: () => !this.minigameSuspended && !!this.renderer && !this.renderer.getContext().isContextLost(),
      setMinigameBackdropMode: (cfg) => this.setMinigameBackdropMode(cfg),
      setMinigameParallax: (nx, ny, progress01) => this.setMinigameParallax(nx, ny, progress01),
    };
  }

  resize(): void {
    if (!this.renderer || !this.camera) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  private resumeLoop(): void {
    if (this.active || !this.renderer) return;
    this.active = true;
    this.resize();
    this.lastFrameMs = performance.now();
    this.backdropFrameCounter = 0;
    this.frames.start(this.loop, () => this.updateQuality());
  }

  private pauseLoop(): void {
    this.active = false;
    this.frames.stop();
  }

  private updateQuality(): void {
    this.applyTargetDpr(scaledDpr(this.isCoarsePointer ? 1 : 1.25, this.frames.scale, 0.75));
  }

  setActive(active: boolean): void {
    const mode = this.minigameBackdropCfg?.mode;
    if (active && mode && mode !== 'lens' && mode !== 'off' && !this.minigameSuspended) {
      this.resumeLoop();
    } else {
      this.pauseLoop();
    }
  }

  getPerfInfo(): RendererPerfInfo {
    return rendererStats(this.renderer, this.frames, this.active, this.currentAppliedDpr);
  }

  private loop = (): void => {
    if (!this.active || !this.renderer || !this.scene || !this.camera || !this.minigameBackdropCfg) return;

    const frameStart = performance.now();

    this.backdropFrameCounter++;
    const throttle30fps = this.isCoarsePointer || this.backdropAvgMs > 14;
    const elapsed = frameStart - this.lastFrameMs;
    if (throttle30fps && elapsed < 32 && this.backdropFrameCounter > 1) return;
    this.lastFrameMs = frameStart;
    const dt = Math.min(0.05, elapsed / 1000);

    const pScale = this.minigameBackdropCfg.parallaxScale ?? 0.03;
    const drift = this.minigameBackdropCfg.driftSpeed ?? 0.014;
    this.targetYaw += dt * drift;

    const damp = 1 - Math.exp(-5.0 * dt);
    this.parallaxCurrentX += (this.parallaxTargetX - this.parallaxCurrentX) * damp;
    this.parallaxCurrentY += (this.parallaxTargetY - this.parallaxCurrentY) * damp;
    this.orbitYaw += (this.targetYaw - this.orbitYaw) * damp;
    this.orbitPitch += (this.targetPitch - this.orbitPitch) * damp;
    this.orbitDist += (this.targetDist - this.orbitDist) * damp;

    const effYaw = this.orbitYaw + this.parallaxCurrentX * pScale;
    const effPitch = THREE.MathUtils.clamp(this.orbitPitch + this.parallaxCurrentY * pScale, -1.2, 1.2);
    const cp = Math.cos(effPitch);
    this.camera.position.set(
      this.orbitDist * cp * Math.sin(effYaw),
      this.orbitDist * Math.sin(effPitch),
      this.orbitDist * cp * Math.cos(effYaw)
    );
    this.camera.lookAt(this.lookAtOrigin);

    if (this.minigamePropRigGroup.visible) {
      this.minigamePropRigGroup.rotation.y += dt * (drift * 1.4);
    }
    if (this.propRigDustPoints) {
      this.propRigDustPoints.rotation.y -= dt * 0.01;
    }

    this.instrumentOptics?.animate(dt, this.camera.aspect, this.parallaxCurrentX, this.parallaxCurrentY,
      resolveWarmthBand(this.humanity) === 'cold', this.currentAppliedDpr);
    this.renderer.render(this.scene, this.camera);

    const frameElapsed = Math.min(performance.now() - frameStart, 40);
    if (this.backdropFrameCounter > 6) {
      this.backdropAvgMs = this.backdropAvgMs * 0.88 + frameElapsed * 0.12;
      if (this.backdropAvgMs > 22) {
        this.minigameSuspended = true;
        this.pauseLoop();
      }
    }
  };

  renderForCapture(): HTMLCanvasElement | null {
    if (
      !this.initialized ||
      this.minigameSuspended ||
      !this.renderer ||
      !this.scene ||
      !this.camera ||
      !this.minigameBackdropCfg
    ) {
      return null;
    }
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement;
  }

  dispose(): void {
    this.instrumentOptics?.dispose();
    this.instrumentOptics = null;
    this.disposed = true;
    this.pauseLoop();
    if (!this.initialized) return;
    window.removeEventListener('resize', this.onResizeBound);
    this.disposeMinigamePropRig();
    if (this.minigameStarDome) {
      this.minigameStarDome.geometry.dispose();
      (this.minigameStarDome.material as THREE.Material).dispose();
      this.minigameStarDome = null;
    }
    this.renderer?.dispose();
    this.renderer = null;
  }
}
