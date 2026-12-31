import * as THREE from 'three';
import {
  createCosmicNebulaBackdrop,
  type CosmicBackdropMode,
  type CosmicNebulaBackdrop,
} from '../models/cosmicModels';
import { createGlassNebulaEyeRig, type GlassNebulaEyeRig } from '../models/glassNebulaEye';
import { createGargantuaTidalRig, type ArrivalCosmicRig } from '../models/cosmicArrivalSubjects';

export type CosmicSubjectKind =
  | 'glass_nebula_eye'
  | 'gargantua_tidal';

export interface CosmicStageConfig {
  subject: CosmicSubjectKind;
  mode: CosmicBackdropMode;
  transparentBg?: boolean;
  frameAlignment?: 'left' | 'right' | 'center';
  zeissTint?: number;      // 0..1 cool champagne-silver / Zeiss cyan hybrid tint
}

/**
 * Interactive 3D Cosmic Stage renderer for Cryo Sleep hibernation backdrops
 * (including transparent compositing over live DOM/stars).
 */
export class CosmicStageRenderer {
  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.2, 120);
  private readonly keyLight: THREE.DirectionalLight;
  private readonly shadowDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  private lastW = 0;
  private lastH = 0;
  private lastDpr = 0;

  private readonly backdrop: CosmicNebulaBackdrop;
  private readonly nebulaEye: GlassNebulaEyeRig;
  private readonly gargantuaTidal: ArrivalCosmicRig;

  private config: CosmicStageConfig = {
    subject: 'gargantua_tidal',
    mode: 'hibernation',
    transparentBg: true,
    frameAlignment: 'center',
    zeissTint: 0.85,
  };

  private voicePulseEnabled = true;

  private dragging = false;
  private dragLastX = 0;
  private dragLastY = 0;
  private turn = 0;
  private tilt = 0;
  private mouseX = 0;
  private mouseY = 0;
  private az = 0;
  private el = 0;
  private curZoom = 1;

  private rafId = 0;
  private lastMs = 0;
  private worldTime = 0;
  private timeScale = 1;
  private liveAudio = 0;
  private active = false;
  private disposed = false;

  private readonly onResizeBound = () => this.resize();
  private readonly onPointerDownBound = (e: PointerEvent) => this.handlePointerDown(e);
  private readonly onPointerMoveBound = (e: PointerEvent) => this.handlePointerMove(e);
  private readonly onPointerUpBound = () => {
    this.dragging = false;
    this.renderer.domElement.style.cursor = 'grab';
  };

  constructor(container: HTMLElement, private readonly getAudioEnergy?: () => number) {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;
    this.renderer.domElement.className = 'vs-canvas vs-cosmic-canvas';
    Object.assign(this.renderer.domElement.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      display: 'block',
      cursor: 'grab',
    });
    this.container.appendChild(this.renderer.domElement);

    this.scene.add(new THREE.HemisphereLight(0xffeed9, 0x565c78, 0.92));
    this.keyLight = new THREE.DirectionalLight(0xffebc9, 4.4);
    this.keyLight.position.set(4, 6, 4.5);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.scene.add(this.keyLight);

    const rimWarm = new THREE.DirectionalLight(0xffc07a, 6.4);
    rimWarm.position.set(-5, 1.2, -4);
    this.scene.add(rimWarm);

    const rimAmber = new THREE.DirectionalLight(0xff9c4a, 2.6);
    rimAmber.position.set(3, -2.2, -4);
    this.scene.add(rimAmber);

    this.backdrop = createCosmicNebulaBackdrop();
    this.nebulaEye = createGlassNebulaEyeRig();
    this.gargantuaTidal = createGargantuaTidalRig();

    this.scene.add(
      this.backdrop.mesh,
      this.nebulaEye.root,
      this.gargantuaTidal.root
    );
    // Own the shared shadow pass so its shader program is released with the stage.
    this.scene.traverse((object) => {
      if (object instanceof THREE.Mesh && object.castShadow && !object.customDepthMaterial) {
        object.customDepthMaterial = this.shadowDepth;
      }
    });

    this.bindEvents();
    this.resize();
  }

  configure(next: CosmicStageConfig, _replayBloom = false): void {
    this.config = { ...next };
    this.turn = 0;
    this.tilt = 0;
    this.backdrop.mesh.visible = !next.transparentBg;
    this.renderer.setClearColor(0x000000, next.transparentBg ? 0 : 1);
  }

  setTimeScale(scale: number): void {
    this.timeScale = Number.isNaN(scale) ? 1 : THREE.MathUtils.clamp(scale, 0, 3);
  }

  getTimeScale(): number {
    return this.timeScale;
  }

  setOrbit(turn: number, tilt: number): void {
    this.turn = turn;
    this.tilt = tilt;
  }

  setVoicePulseEnabled(enabled: boolean): void {
    this.voicePulseEnabled = enabled;
  }

  getSimulatedVoiceLevel(): number {
    if (!this.voicePulseEnabled) return 0;
    const t = this.worldTime;
    const phrase = Math.max(0, Math.sin(t * 1.15) * 0.65 + 0.35);
    const syllables = 0.5 + 0.5 * Math.sin(t * 9.4 + Math.sin(t * 3.1) * 1.4);
    return phrase * syllables * 0.78;
  }

  setActive(active: boolean): void {
    if (this.disposed || this.active === active) return;
    this.active = active;
    if (active) {
      this.resize(true);
      this.lastMs = performance.now();
      this.loop(this.lastMs);
    } else {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
      this.onPointerUpBound();
    }
  }

  resize(force = false): void {
    if (this.disposed) return;
    if (!force && !this.active && this.lastW > 0) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === this.lastW && h === this.lastH && dpr === this.lastDpr) return;
    this.lastW = w;
    this.lastH = h;
    this.lastDpr = dpr;
    this.renderer.setDrawingBufferSize(w, h, dpr);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private bindEvents(): void {
    const el = this.renderer.domElement;
    el.addEventListener('pointerdown', this.onPointerDownBound);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    window.addEventListener('pointerup', this.onPointerUpBound);
    window.addEventListener('pointercancel', this.onPointerUpBound);
    window.addEventListener('resize', this.onResizeBound);
  }

  private handlePointerDown(e: PointerEvent): void {
    if (!this.active || e.button !== 0) return;
    this.dragging = true;
    this.dragLastX = e.clientX;
    this.dragLastY = e.clientY;
    this.renderer.domElement.style.cursor = 'grabbing';
  }

  private handlePointerMove(e: PointerEvent): void {
    if (!this.active) return;
    this.mouseX = e.clientX / Math.max(1, window.innerWidth) - 0.5;
    this.mouseY = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    if (!this.dragging) return;
    const dx = e.clientX - this.dragLastX;
    const dy = e.clientY - this.dragLastY;
    this.dragLastX = e.clientX;
    this.dragLastY = e.clientY;
    this.turn += dx * 0.0075;
    this.tilt += dy * 0.0075;
  }

  private loop = (nowMs: number): void => {
    if (!this.active || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.08, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    const worldDt = dt * this.timeScale;
    this.worldTime += worldDt;

    // Orbit remains interactive even with the entire exposure held still.
    const orbitDamp = 1 - Math.exp(-5 * dt);
    this.az += (this.turn + this.mouseX * 0.16 - this.az) * orbitDamp;
    this.el += (this.tilt + this.mouseY * 0.12 - this.el) * orbitDamp;

    const {
      subject,
      mode,
      frameAlignment = 'right',
      zeissTint = 0,
      transparentBg = false,
    } = this.config;
    if (this.getAudioEnergy && worldDt > 0) {
      const sample = this.getAudioEnergy();
      if (!this.active || this.disposed) return;
      const energy = Number.isFinite(sample) ? THREE.MathUtils.clamp(sample, 0, 1) : 0;
      this.liveAudio += (energy - this.liveAudio) * (1 - Math.exp(-10 * dt));
    }
    const voice = Math.min(1, this.getSimulatedVoiceLevel() + this.liveAudio * 0.55);
    const damp = 1 - Math.exp(-5 * worldDt);

    const targetZoom = mode === 'hibernation' ? 0.72 : mode === 'radio' ? 0.94 : 0.98;
    this.curZoom += (targetZoom - this.curZoom) * damp;

    this.camera.position.z = (15.6 * Math.max(1, 1.52 / Math.max(this.camera.aspect, 0.8))) / this.curZoom;
    this.camera.updateProjectionMatrix();

    const shiftX =
      frameAlignment === 'left'
        ? 0.37
        : frameAlignment === 'right'
          ? subject === 'glass_nebula_eye'
            ? -0.46
            : -0.40
          : 0.0;
    this.camera.projectionMatrix.elements[8] = shiftX;

    this.nebulaEye.root.visible = subject === 'glass_nebula_eye';
    this.gargantuaTidal.root.visible = subject === 'gargantua_tidal';

    if (subject === 'glass_nebula_eye') {
      this.nebulaEye.update({
        t: this.worldTime, mode, voiceLevel: voice, az: this.az, el: this.el, zeissTint, transparentComposite: transparentBg, reducedMotion: false,
      });
    } else if (subject === 'gargantua_tidal') {
      this.gargantuaTidal.root.rotation.set(this.el * 0.22, this.az * 0.42, 0);
      this.gargantuaTidal.update(this.worldTime, voice, zeissTint, false);
    }

    if (this.backdrop.mesh.visible) {
      this.backdrop.update({
        t: this.worldTime,
        cold: zeissTint * 0.72,
        exposure: mode === 'hibernation' ? 0.42 : 1.0,
        warmthBoost: 0.0,
      });
    }

    this.renderer.render(this.scene, this.camera);
  };

  captureSnapshotDataUrl(): string | null {
    if (this.disposed || !this.active) return null;
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL('image/png');
  }

  dispose(): void {
    if (this.disposed) return;
    this.setActive(false);
    this.disposed = true;
    const el = this.renderer.domElement;
    el.removeEventListener('pointerdown', this.onPointerDownBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    window.removeEventListener('pointercancel', this.onPointerUpBound);
    window.removeEventListener('resize', this.onResizeBound);

    this.keyLight.dispose();
    this.shadowDepth.dispose();
    this.backdrop.dispose();
    this.nebulaEye.dispose();
    this.gargantuaTidal.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    el.remove();
  }
}
