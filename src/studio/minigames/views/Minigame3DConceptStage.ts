import * as THREE from 'three';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';
import type { MinigameOpticalGradeId } from './minigameViewCatalog';
import { createMinigame3DConceptRig } from './mg3dRegistry';
import { MG3D_POST_FRAGMENT, MG3D_POST_VERTEX } from './mg3dPostShader';
import { Minigame3DStageBackdrop, type Minigame3DBackdropId } from './mg3dStageBackdrop';
import { Minigame3DVectorOverlay } from './minigame3dVectorOverlay';
import type { GameplayLabSnapshot } from './MinigameGameplayLab';

export type CameraPresetId = 'hero' | 'top' | 'macro' | 'side';

const GRADE_MODE_INDEX: Record<MinigameOpticalGradeId, number> = {
  zeiss: 0,
  cyanotype: 1,
  infrared: 2,
  prism_chromatic: 3,
  oneiric_dream: 4,
  kaleido_mandala: 5,
  liquid_mercury: 6,
  risograph_gold: 7,
  stained_glass: 8,
  droste_spiral: 9,
  kintsugi_gold: 10,
  phosphor_crt: 11,
  opaline_caustics: 12,
  eclipse_corona: 13,
  soap_iridescence: 14,
  chagall_gouache: 15,
  sophon_circuit: 16,
  spice_mirage: 17,
  dimensional_foil: 18,
  solaris_opal: 19,
  robed_candle_chiaroscuro: 20,
  hyperbolic_escher_tile: 21,
  biolum_mycelium_glow: 22,
  astral_gold_astrolabe: 23,
};

export interface Stage3DCallbacks {
  onLockChange?: (lock01: number) => void;
  onDialDrag?: (deltaA: number, deltaB: number) => void;
}

/**
 * Interactive Three.js WebGL2 Concept Stage powering Choices B & C across all 21 minigames.
 * Features a real WebGL2 offscreen post-processing pass (8 optical & psychedelic GPU lenses),
 * smooth pointer orbit + zoom, Shift+Drag direct dial tuning, camera presets, auto-orbit,
 * Warmth H% lighting, and leak-free GPU disposal.
 */
export class Minigame3DConceptStage {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderTarget: THREE.WebGLRenderTarget;
  private readonly postScene: THREE.Scene;
  private readonly postCam: THREE.OrthographicCamera;
  private readonly postMat: THREE.ShaderMaterial;
  private readonly postQuad: THREE.Mesh;

  private readonly starPoints: THREE.Points;
  private readonly backdrop: Minigame3DStageBackdrop;
  private readonly vectorHud: Minigame3DVectorOverlay;
  private readonly ambientLight: THREE.AmbientLight;
  private readonly keyLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.PointLight;
  private readonly fillLight: THREE.PointLight;

  private activeRig: Minigame3DConceptRig | null = null;
  private minigameId = 'wave_shaper';
  private slot: Minigame3DVariantSlot = 'b';
  private tune01 = 0.38;
  private tuneB01 = 0.54;
  private warmth01 = 0.85;
  private opticalGrade: MinigameOpticalGradeId = 'zeiss';
  private gameplaySnap: GameplayLabSnapshot | null = null;
  private lastLock = 0;
  private pointerX = 0;
  private pointerY = 0;
  private rippleX01 = 0.5;
  private rippleY01 = 0.5;
  private rippleAge01 = 1;

  private baseCamPos = new THREE.Vector3(0, 1.8, 5.4);
  private lookAtPos = new THREE.Vector3(0, 0, 0);
  private orbitYaw = 0;
  private orbitPitch = 0;
  private zoomScale = 1;
  private autoOrbit = false;
  private dragging = false;
  private shiftDrag = false;
  private lastPtrX = 0;
  private lastPtrY = 0;

  private active = false;
  private disposed = false;
  private rafId = 0;
  private elapsed = 0;
  private lastMs = 0;
  private readonly reducedMotionQuery: MediaQueryList | null;
  private readonly onResizeBound: () => void;
  private readonly onPointerDownBound: (e: PointerEvent) => void;
  private readonly onPointerMoveBound: (e: PointerEvent) => void;
  private readonly onPointerUpBound: () => void;
  private readonly onWheelBound: (e: WheelEvent) => void;

  constructor(private readonly host: HTMLElement, private readonly cb: Stage3DCallbacks = {}) {
    this.reducedMotionQuery = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x04070f, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.host.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x04070f, 0.036);
    this.camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 160);

    // Offscreen WebGL2 render target for real-time 8-mode GPU post-processing
    this.renderTarget = new THREE.WebGLRenderTarget(1280, 720, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      depthBuffer: true,
    });
    this.postScene = new THREE.Scene();
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.postMat = new THREE.ShaderMaterial({
      vertexShader: MG3D_POST_VERTEX,
      fragmentShader: MG3D_POST_FRAGMENT,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uScene: { value: this.renderTarget.texture },
        uResolution: { value: new THREE.Vector2(1280, 720) },
        uTime: { value: 0 },
        uWarmth: { value: 0.85 },
        uLock: { value: 0 },
        uMode: { value: 0 },
        uModeB: { value: 0 },
        uBlend: { value: 0 },
      },
    });
    this.postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMat);
    this.postScene.add(this.postQuad);

    // Subtle deep-field Zeiss backdrop stars
    const starCount = 1400;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 24 + ((i * 73) % 58);
      const th = (i * 2.39996) % (Math.PI * 2);
      const ph = Math.acos(1 - (2 * ((i + 0.5) / starCount)));
      starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      starPos[i * 3 + 1] = r * Math.cos(ph);
      starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      const warmStar = i % 3 === 0;
      starCol[i * 3] = warmStar ? 1.0 : 0.72;
      starCol[i * 3 + 1] = warmStar ? 0.88 : 0.86;
      starCol[i * 3 + 2] = warmStar ? 0.72 : 1.0;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.starPoints = new THREE.Points(starGeo, starMat);
    this.scene.add(this.starPoints);
    this.backdrop = new Minigame3DStageBackdrop();
    this.scene.add(this.backdrop.root);
    this.vectorHud = new Minigame3DVectorOverlay(this.host);

    this.ambientLight = new THREE.AmbientLight(0x6d84a8, 0.75);
    this.keyLight = new THREE.DirectionalLight(0xffdfb0, 1.85);
    this.keyLight.position.set(5, 7, 6);
    this.rimLight = new THREE.PointLight(0x74d8ff, 2.2, 28, 1.4);
    this.rimLight.position.set(-5, 3, -5);
    this.fillLight = new THREE.PointLight(0xf2b56b, 1.4, 24, 1.5);
    this.fillLight.position.set(4, -3, 3);
    this.scene.add(this.ambientLight, this.keyLight, this.rimLight, this.fillLight);

    const canvas = this.renderer.domElement;
    canvas.style.cursor = 'grab';
    this.onResizeBound = () => this.resize();
    this.onPointerDownBound = (e: PointerEvent) => {
      this.dragging = true;
      this.shiftDrag = e.shiftKey || e.button === 2;
      this.lastPtrX = e.clientX;
      this.lastPtrY = e.clientY;
      const r = canvas.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        this.rippleX01 = (e.clientX - r.left) / r.width;
        this.rippleY01 = (e.clientY - r.top) / r.height;
        this.rippleAge01 = 0;
      }
      canvas.style.cursor = this.shiftDrag ? 'crosshair' : 'grabbing';
      canvas.setPointerCapture?.(e.pointerId);
    };
    this.onPointerMoveBound = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        this.pointerX = ((e.clientX - r.left) / r.width) * 2 - 1;
        this.pointerY = ((e.clientY - r.top) / r.height) * 2 - 1;
      }
      if (!this.dragging) return;
      const dx = e.clientX - this.lastPtrX;
      const dy = e.clientY - this.lastPtrY;
      this.lastPtrX = e.clientX;
      this.lastPtrY = e.clientY;
      if (this.shiftDrag || e.shiftKey) {
        this.cb.onDialDrag?.(dx * 0.0028, -dy * 0.0028);
      } else {
        this.orbitYaw -= dx * 0.0065;
        this.orbitPitch = Math.max(-0.95, Math.min(0.95, this.orbitPitch + dy * 0.0055));
      }
    };
    this.onPointerUpBound = () => {
      this.dragging = false;
      this.shiftDrag = false;
      canvas.style.cursor = 'grab';
    };
    this.onWheelBound = (e: WheelEvent) => {
      e.preventDefault();
      this.zoomScale = Math.max(0.55, Math.min(1.85, this.zoomScale * (1 + e.deltaY * 0.001)));
    };

    canvas.addEventListener('pointerdown', this.onPointerDownBound);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    window.addEventListener('pointerup', this.onPointerUpBound);
    canvas.addEventListener('wheel', this.onWheelBound, { passive: false });
    window.addEventListener('resize', this.onResizeBound);
    this.resize();
  }

  loadConcept(minigameId: string, slot: Minigame3DVariantSlot): { tuneLabel: string; tuneBLabel: string } {
    this.disposeActiveRig();
    this.minigameId = minigameId;
    this.slot = slot;
    const rig = createMinigame3DConceptRig(minigameId, slot);
    this.activeRig = rig;
    this.scene.add(rig.root);
    this.baseCamPos.set(rig.cameraPos[0], rig.cameraPos[1], rig.cameraPos[2]);
    this.lookAtPos.set(rig.cameraLookAt[0], rig.cameraLookAt[1], rig.cameraLookAt[2]);
    this.camera.fov = rig.fov;
    this.camera.updateProjectionMatrix();
    this.orbitYaw = 0;
    this.orbitPitch = 0;
    this.zoomScale = 1;
    this.elapsed = 0;
    return { tuneLabel: rig.tuneLabel, tuneBLabel: rig.tuneBLabel };
  }

  getActiveKey(): string {
    return `${this.minigameId}:${this.slot}`;
  }

  setParams(tune01: number, tuneB01: number, warmth01: number): void {
    this.tune01 = tune01;
    this.tuneB01 = tuneB01;
    this.warmth01 = warmth01;
  }

  setOpticalGrade(grade: MinigameOpticalGradeId): void {
    this.opticalGrade = grade;
    this.postMat.uniforms.uMode.value = GRADE_MODE_INDEX[grade] ?? 0;
  }

  setOpticalAlchemy(gradeB: MinigameOpticalGradeId, blend01: number): void {
    this.postMat.uniforms.uModeB.value = GRADE_MODE_INDEX[gradeB] ?? 0;
    this.postMat.uniforms.uBlend.value = Math.max(0, Math.min(1, blend01));
  }

  setBackdrop(mode: Minigame3DBackdropId): void {
    this.backdrop.setMode(mode);
  }

  setVectorsVisible(on: boolean): void {
    this.vectorHud.setEnabled(on);
  }

  setGameplaySnapshot(snap: GameplayLabSnapshot | null): void {
    this.gameplaySnap = snap;
  }

  setAutoOrbit(on: boolean): void {
    this.autoOrbit = on;
  }

  setCameraPreset(preset: CameraPresetId): void {
    if (preset === 'hero') this.setOrbit(0, 0, 1);
    else if (preset === 'top') this.setOrbit(0.15, -0.78, 1.08);
    else if (preset === 'macro') this.setOrbit(0.32, -0.1, 0.64);
    else if (preset === 'side') this.setOrbit(1.18, -0.12, 1.02);
  }

  setOrbit(yawRad: number, pitchRad: number, zoom = 1): void {
    this.orbitYaw = yawRad;
    this.orbitPitch = Math.max(-0.95, Math.min(0.95, pitchRad));
    this.zoomScale = Math.max(0.55, Math.min(1.85, zoom));
  }

  findLockTarget(): [number, number] {
    if (!this.activeRig) return [0.66, 0.52];
    let bestA = 0.5;
    let bestB = 0.5;
    let bestLock = -1;
    const probe = (a: number, b: number) =>
      this.activeRig!.update({
        t: this.elapsed,
        tune01: a,
        tuneB01: b,
        warmth01: this.warmth01,
        pointerX: 0,
        pointerY: 0,
        reducedMotion: true,
      });
    for (let i = 0; i <= 10; i++) {
      for (let j = 0; j <= 10; j++) {
        const a = i / 10;
        const b = j / 10;
        const lk = probe(a, b);
        if (lk > bestLock) { bestLock = lk; bestA = a; bestB = b; }
      }
    }
    for (let step = 0.05; step >= 0.008; step *= 0.45) {
      for (let da = -2; da <= 2; da++) {
        for (let db = -2; db <= 2; db++) {
          const a = Math.max(0, Math.min(1, bestA + da * step));
          const b = Math.max(0, Math.min(1, bestB + db * step));
          const lk = probe(a, b);
          if (lk > bestLock) { bestLock = lk; bestA = a; bestB = b; }
        }
      }
    }
    return [bestA, bestB];
  }

  setActive(active: boolean): void {
    if (this.disposed || this.active === active) return;
    this.active = active;
    if (active) {
      this.resize();
      this.lastMs = performance.now();
      this.loop(this.lastMs);
    } else {
      cancelAnimationFrame(this.rafId);
    }
  }

  resize(): void {
    const w = Math.max(2, this.host.clientWidth || 1280);
    const h = Math.max(2, this.host.clientHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    const rw = Math.max(2, Math.round(w * dpr));
    const rh = Math.max(2, Math.round(h * dpr));
    this.renderTarget.setSize(rw, rh);
    this.postMat.uniforms.uResolution.value.set(rw, rh);
    this.vectorHud.resize();
  }

  private loop = (nowMs: number): void => {
    if (!this.active || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.06, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    const reduced = Boolean(this.reducedMotionQuery?.matches);
    if (!reduced) {
      this.elapsed += dt;
      if (this.autoOrbit && !this.dragging) this.orbitYaw += dt * 0.34;
    }
    if (this.rippleAge01 < 1) this.rippleAge01 = Math.min(1, this.rippleAge01 + dt * 2.4);

    const warm = Math.max(0, Math.min(1, (this.warmth01 - 0.18) / 0.72));
    this.keyLight.color.setRGB(0.68 + warm * 0.32, 0.84 + warm * 0.04, 1.0 - warm * 0.28);
    this.fillLight.color.setRGB(0.42 + warm * 0.54, 0.68 + warm * 0.06, 0.96 - warm * 0.52);
    this.rimLight.color.setRGB(0.45 + warm * 0.12, 0.84, 1.0);

    const offset = this.baseCamPos.clone().sub(this.lookAtPos).multiplyScalar(this.zoomScale);
    const sph = new THREE.Spherical().setFromVector3(offset);
    sph.theta += this.orbitYaw + (reduced ? 0 : Math.sin(this.elapsed * 0.22) * 0.05);
    sph.phi = Math.max(0.18, Math.min(Math.PI - 0.18, sph.phi + this.orbitPitch));
    offset.setFromSpherical(sph);
    this.camera.position.copy(this.lookAtPos).add(offset);
    this.camera.lookAt(this.lookAtPos);
    this.starPoints.rotation.y = this.elapsed * 0.012;
    this.backdrop.update(this.elapsed, this.warmth01);

    if (this.activeRig) {
      const lock = this.activeRig.update({
        t: this.elapsed,
        tune01: this.tune01,
        tuneB01: this.tuneB01,
        warmth01: this.warmth01,
        pointerX: this.pointerX,
        pointerY: this.pointerY,
        reducedMotion: reduced,
      });
      this.lastLock = Math.max(0, Math.min(1, lock));
      this.cb.onLockChange?.(this.lastLock);
    }

    // Pass 1: render 3D concept scene to offscreen target
    this.renderer.setRenderTarget(this.renderTarget);
    this.renderer.render(this.scene, this.camera);

    // Pass 2: real-time GPU optical / psychedelic post-processing quad
    this.postMat.uniforms.uTime.value = this.elapsed;
    this.postMat.uniforms.uWarmth.value = warm;
    this.postMat.uniforms.uLock.value = this.lastLock;
    this.postMat.uniforms.uMode.value = GRADE_MODE_INDEX[this.opticalGrade] ?? 0;
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.postScene, this.postCam);
    this.vectorHud.render({
      minigameId: this.minigameId,
      tuneA: this.tune01,
      tuneB: this.tuneB01,
      lock01: this.lastLock,
      warmth01: this.warmth01,
      orbitYaw: this.orbitYaw,
      orbitPitch: this.orbitPitch,
      elapsed: this.elapsed,
      gameplaySnap: this.gameplaySnap,
      tactile: {
        pointerX01: (this.pointerX + 1) * 0.5,
        pointerY01: (this.pointerY + 1) * 0.5,
        shiftTuning: this.dragging && this.shiftDrag,
        rippleX01: this.rippleX01,
        rippleY01: this.rippleY01,
        rippleAge01: this.rippleAge01,
      },
    });
  };

  private disposeActiveRig(): void {
    if (!this.activeRig) return;
    this.scene.remove(this.activeRig.root);
    this.activeRig.dispose();
    this.activeRig = null;
  }

  dispose(): void {
    if (this.disposed) return;
    this.setActive(false);
    this.disposed = true;
    this.disposeActiveRig();
    this.vectorHud.dispose();
    this.backdrop.dispose();
    this.renderTarget.dispose();
    this.postQuad.geometry.dispose();
    this.postMat.dispose();
    this.starPoints.geometry.dispose();
    (this.starPoints.material as THREE.Material).dispose();
    const canvas = this.renderer.domElement;
    canvas.removeEventListener('pointerdown', this.onPointerDownBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    canvas.removeEventListener('wheel', this.onWheelBound);
    window.removeEventListener('resize', this.onResizeBound);
    this.renderer.dispose();
    canvas.remove();
  }
}
