import * as THREE from 'three';
import type { OverseerPhaseId } from '../types';
import {
  createBronzeEclipseProbe,
  createCelestialAstrolabe,
  createCosmicNebulaBackdrop,
  createFirstSignalBlackHole,
  createOrreryGlobe,
  createOverseerDiagrams,
  type BronzeProbeRig,
  type CelestialAstrolabeRig,
  type CosmicBackdropMode,
  type CosmicNebulaBackdrop,
  type CosmicSpectralMode,
  type FirstSignalRig,
  type OrreryRig,
  type OverseerDiagramShot,
  type OverseerDiagramsRig,
} from '../models/cosmicModels';
import { createQuantumMonolithRig, type QuantumMonolithRig } from '../models/quantumMonolith';
import { createGlassNebulaEyeRig, type GlassNebulaEyeRig } from '../models/glassNebulaEye';
import { createDuneCitadelRig, createTrisolDropletRig, type CosmicSciFiRig } from '../models/cosmicSciFiSubjects';
import { createAcousticMonolithRig, createGargantuaTidalRig, type ArrivalCosmicRig } from '../models/cosmicArrivalSubjects';
import { createChronoJadeRingRig, createVeiledSovereignRig } from '../models/cosmicVeiledSubjects';
import { createBismuthCrownRig, createTesseractHypercubeRig } from '../models/cosmicTrippySubjects';

export type CosmicSubjectKind =
  | 'first_signal'
  | 'bronze_probe'
  | 'orrery'
  | 'celestial_astrolabe'
  | 'quantum_monolith'
  | 'glass_nebula_eye'
  | 'trisol_droplet'
  | 'dune_citadel'
  | 'acoustic_monolith'
  | 'gargantua_tidal'
  | 'veiled_sovereign_eclipse'
  | 'chrono_jade_ring'
  | 'tesseract_hypercube_core'
  | 'bismuth_crystal_crown';

export interface CosmicStageConfig {
  subject: CosmicSubjectKind;
  mode: CosmicBackdropMode;
  transparentBg?: boolean;
  phase?: OverseerPhaseId;
  frameAlignment?: 'left' | 'right' | 'center';
  zeissTint?: number;      // 0..1 cool champagne-silver / Zeiss cyan hybrid tint
  relayMintTint?: number;  // 0..1 mint-teal Sibling 1420 orb & pulse tint
}

const PHASE_MAP: Record<
  OverseerPhaseId,
  { shot: OverseerDiagramShot; zoom: number; yaw: number; pitch: number; spread: number; open: number; bloom: number }
> = {
  point_bloom: { shot: 'none', zoom: 1.05, yaw: -0.58, pitch: -0.24, spread: 0, open: 0, bloom: 0.95 },
  exploded_hull: { shot: 'hull', zoom: 1.24, yaw: 1.08, pitch: -0.14, spread: 1.18, open: 0, bloom: 1.0 },
  clock_dial: { shot: 'clock', zoom: 0.88, yaw: 0.24, pitch: -0.12, spread: 0, open: 0, bloom: 1.0 },
  sol_centauri: { shot: 'home', zoom: 1.04, yaw: 0, pitch: 0, spread: 0, open: 0, bloom: 1.0 },
  survey_net: { shot: 'net', zoom: 0.98, yaw: 0, pitch: 0, spread: 0, open: 0, bloom: 1.0 },
  pair_link: { shot: 'pair', zoom: 1.14, yaw: 0, pitch: 0, spread: 0, open: 0, bloom: 1.0 },
  aperture_open: { shot: 'aperture', zoom: 1.32, yaw: 0, pitch: 0, spread: 0.28, open: 0.85, bloom: 1.0 },
};

/**
 * Interactive 3D Cosmic Stage renderer for Title, Overseer Cold-Start, Sibling Comms,
 * and Black Hole Hibernation variants (including transparent 0xA compositing over OpticsScene).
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
  private readonly firstSignal: FirstSignalRig;
  private readonly bronzeProbe: BronzeProbeRig;
  private readonly orrery: OrreryRig;
  private readonly astrolabe: CelestialAstrolabeRig;
  private readonly monolith: QuantumMonolithRig;
  private readonly nebulaEye: GlassNebulaEyeRig;
  private readonly trisolDroplet: CosmicSciFiRig;
  private readonly duneCitadel: CosmicSciFiRig;
  private readonly acousticMonolith: ArrivalCosmicRig;
  private readonly gargantuaTidal: ArrivalCosmicRig;
  private readonly veiledSovereign: ArrivalCosmicRig;
  private readonly chronoJadeRing: ArrivalCosmicRig;
  private readonly tesseractCore: ArrivalCosmicRig;
  private readonly bismuthCrown: ArrivalCosmicRig;
  private readonly diagrams: OverseerDiagramsRig;

  private config: CosmicStageConfig = {
    subject: 'first_signal',
    mode: 'title',
    transparentBg: false,
    phase: 'point_bloom',
    frameAlignment: 'right',
    zeissTint: 0,
    relayMintTint: 0,
  };

  private voicePulseEnabled = true;
  private phaseStartedAt = 0;
  private bloomFromPoint = false;
  private flareAge = -1;
  private spectralMode: CosmicSpectralMode = 'default';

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
  private curSpread = 0;
  private curOpen = 0;
  private curYaw = -0.58;
  private curPitch = -0.24;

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
    this.renderer.domElement.style.cursor = 'grab';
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
    this.firstSignal = createFirstSignalBlackHole();
    this.bronzeProbe = createBronzeEclipseProbe();
    this.orrery = createOrreryGlobe();
    this.astrolabe = createCelestialAstrolabe();
    this.monolith = createQuantumMonolithRig();
    this.nebulaEye = createGlassNebulaEyeRig();
    this.trisolDroplet = createTrisolDropletRig();
    this.duneCitadel = createDuneCitadelRig();
    this.acousticMonolith = createAcousticMonolithRig();
    this.gargantuaTidal = createGargantuaTidalRig();
    this.veiledSovereign = createVeiledSovereignRig();
    this.chronoJadeRing = createChronoJadeRingRig();
    this.tesseractCore = createTesseractHypercubeRig();
    this.bismuthCrown = createBismuthCrownRig();
    this.diagrams = createOverseerDiagrams();

    this.scene.add(
      this.backdrop.mesh,
      this.firstSignal.root,
      this.bronzeProbe.root,
      this.orrery.root,
      this.astrolabe.root,
      this.monolith.root,
      this.nebulaEye.root,
      this.trisolDroplet.root,
      this.duneCitadel.root,
      this.acousticMonolith.root,
      this.gargantuaTidal.root,
      this.veiledSovereign.root,
      this.chronoJadeRing.root,
      this.tesseractCore.root,
      this.bismuthCrown.root,
      this.diagrams.root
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

  configure(next: CosmicStageConfig, replayBloom = false): void {
    const phaseChanged = next.phase !== this.config.phase || next.subject !== this.config.subject;
    this.config = { ...next };
    if (phaseChanged || replayBloom) {
      this.phaseStartedAt = this.worldTime;
      this.bloomFromPoint = replayBloom;
    }
    this.turn = 0;
    this.tilt = 0;
    this.backdrop.mesh.visible = !next.transparentBg;
    this.renderer.setClearColor(0x000000, next.transparentBg ? 0 : 1);
  }

  resetOpeningAnimation(): void {
    this.bloomFromPoint = false;
    this.flareAge = -1;
  }

  replayColdStartBloom(): void {
    this.phaseStartedAt = this.worldTime;
    this.bloomFromPoint = true;
  }

  triggerRelativisticFlare(): void {
    this.flareAge = 0;
    if (this.config.subject === 'acoustic_monolith') this.acousticMonolith.triggerFlare?.();
    if (this.config.subject === 'gargantua_tidal') this.gargantuaTidal.triggerFlare?.();
    if (this.config.subject === 'veiled_sovereign_eclipse') this.veiledSovereign.triggerFlare?.();
    if (this.config.subject === 'chrono_jade_ring') this.chronoJadeRing.triggerFlare?.();
    if (this.config.subject === 'tesseract_hypercube_core') this.tesseractCore.triggerFlare?.();
    if (this.config.subject === 'bismuth_crystal_crown') this.bismuthCrown.triggerFlare?.();
  }

  setSpectralMode(mode: CosmicSpectralMode): void {
    this.spectralMode = mode;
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
      this.resize();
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
      phase = 'point_bloom',
      frameAlignment = 'right',
      zeissTint = 0,
      relayMintTint = 0,
      transparentBg = false,
    } = this.config;
    const phaseSpec = mode === 'wake' ? (PHASE_MAP[phase] ?? PHASE_MAP.point_bloom) : PHASE_MAP.point_bloom;
    const phaseAge = Math.max(0, this.worldTime - this.phaseStartedAt);
    if (this.getAudioEnergy && worldDt > 0) {
      const sample = this.getAudioEnergy();
      if (!this.active || this.disposed) return;
      const energy = Number.isFinite(sample) ? THREE.MathUtils.clamp(sample, 0, 1) : 0;
      this.liveAudio += (energy - this.liveAudio) * (1 - Math.exp(-10 * dt));
    }
    const voice = Math.min(1, this.getSimulatedVoiceLevel() + this.liveAudio * 0.55);
    const damp = 1 - Math.exp(-5 * worldDt);

    const targetZoom =
      mode === 'hibernation'
        ? 0.72
        : mode === 'radio'
          ? 0.94
          : mode === 'wake'
            ? phaseSpec.zoom
            : subject === 'first_signal'
              ? 1.04
              : 0.98;
    this.curZoom += (targetZoom - this.curZoom) * damp;
    this.curSpread += ((mode === 'wake' ? phaseSpec.spread : 0) - this.curSpread) * damp;
    this.curOpen += ((mode === 'wake' ? phaseSpec.open : 0) - this.curOpen) * damp;
    this.curYaw += ((mode === 'wake' ? phaseSpec.yaw : -0.58) - this.curYaw) * damp;
    this.curPitch += ((mode === 'wake' ? phaseSpec.pitch : -0.24) - this.curPitch) * damp;

    this.camera.position.z = (15.6 * Math.max(1, 1.52 / Math.max(this.camera.aspect, 0.8))) / this.curZoom;
    this.camera.updateProjectionMatrix();

    const shiftX =
      frameAlignment === 'left'
        ? 0.37
        : frameAlignment === 'right'
          ? subject === 'celestial_astrolabe' ||
            subject === 'quantum_monolith' ||
            subject === 'glass_nebula_eye'
            ? -0.46
            : -0.40
          : 0.0;
    this.camera.projectionMatrix.elements[8] = shiftX;

    const activeShot: OverseerDiagramShot = mode === 'wake' ? phaseSpec.shot : 'none';
    const diagramRes = this.diagrams.update({
      shot: activeShot,
      t: this.worldTime,
      age: phaseAge,
      az: this.az,
      el: this.el,
      voiceLevel: voice,
      zeissTint,
    });
    const hiddenByMap = diagramRes.hidesPrimarySubject;

    this.firstSignal.root.visible = subject === 'first_signal';
    this.bronzeProbe.root.visible = subject === 'bronze_probe' && !hiddenByMap;
    this.orrery.root.visible = subject === 'orrery';
    this.astrolabe.root.visible = subject === 'celestial_astrolabe' && !hiddenByMap;
    this.monolith.root.visible = subject === 'quantum_monolith' && !hiddenByMap;
    this.nebulaEye.root.visible = subject === 'glass_nebula_eye' && !hiddenByMap;
    this.trisolDroplet.root.visible = subject === 'trisol_droplet' && !hiddenByMap;
    this.duneCitadel.root.visible = subject === 'dune_citadel' && !hiddenByMap;
    this.acousticMonolith.root.visible = subject === 'acoustic_monolith' && !hiddenByMap;
    this.gargantuaTidal.root.visible = subject === 'gargantua_tidal' && !hiddenByMap;
    this.veiledSovereign.root.visible = subject === 'veiled_sovereign_eclipse' && !hiddenByMap;
    this.chronoJadeRing.root.visible = subject === 'chrono_jade_ring' && !hiddenByMap;
    this.tesseractCore.root.visible = subject === 'tesseract_hypercube_core' && !hiddenByMap;
    this.bismuthCrown.root.visible = subject === 'bismuth_crystal_crown' && !hiddenByMap;

    let skyExposure = 1.0;
    let flareProgress = 0;
    if (this.flareAge >= 0) {
      this.flareAge += worldDt;
      const dur = 4.2;
      if (this.flareAge >= dur) {
        this.flareAge = -1;
      } else {
        flareProgress = this.flareAge / dur;
      }
    }
    if (subject === 'first_signal') {
      const bloomProgress = this.bloomFromPoint
        ? Math.min(1, phaseAge < 1.1 ? 0.01 : (phaseAge - 1.1) / 4.2)
        : 1.0;
      const res = this.firstSignal.update({
        t: this.worldTime,
        mode,
        bloomProgress,
        voiceLevel: voice,
        az: this.az,
        el: this.el,
        hiddenByMap,
        reducedMotion: false,
        zeissTint,
        relayMintTint,
        transparentComposite: transparentBg,
        flareProgress,
        spectralMode: this.spectralMode,
      });
      skyExposure = res.skyExposure;
    } else if (subject === 'bronze_probe') {
      this.bronzeProbe.update({
        t: this.worldTime,
        mode,
        voiceLevel: voice,
        az: this.az,
        el: this.el,
        yawOffset: this.curYaw,
        pitchOffset: this.curPitch,
        spread: this.curSpread,
        openAmount: this.curOpen,
        reducedMotion: false,
      });
    } else if (subject === 'celestial_astrolabe') {
      this.astrolabe.update({
        t: this.worldTime,
        mode,
        voiceLevel: voice,
        az: this.az,
        el: this.el,
        zeissTint,
        transparentComposite: transparentBg,
        reducedMotion: false,
      });
    } else if (subject === 'quantum_monolith') {
      this.monolith.update({
        t: this.worldTime,
        mode,
        voiceLevel: voice,
        az: this.az,
        el: this.el,
        zeissTint,
        transparentComposite: transparentBg,
        reducedMotion: false,
      });
    } else if (subject === 'glass_nebula_eye') {
      this.nebulaEye.update({
        t: this.worldTime, mode, voiceLevel: voice, az: this.az, el: this.el, zeissTint, transparentComposite: transparentBg, reducedMotion: false,
      });
    } else if (subject === 'trisol_droplet') {
      this.trisolDroplet.update({
        t: this.worldTime, mode, voiceLevel: voice, az: this.az, el: this.el, zeissTint, transparentComposite: transparentBg, reducedMotion: false,
      });
    } else if (subject === 'dune_citadel') {
      this.duneCitadel.update({
        t: this.worldTime, mode, voiceLevel: voice, az: this.az, el: this.el, zeissTint, transparentComposite: transparentBg, reducedMotion: false,
      });
    } else if (subject === 'acoustic_monolith') {
      this.acousticMonolith.root.rotation.set(this.el * 0.25, this.az * 0.45, 0);
      this.acousticMonolith.update(this.worldTime, voice, zeissTint, false);
    } else if (subject === 'gargantua_tidal') {
      this.gargantuaTidal.root.rotation.set(this.el * 0.22, this.az * 0.42, 0);
      this.gargantuaTidal.update(this.worldTime, voice, zeissTint, false);
    } else if (subject === 'veiled_sovereign_eclipse') {
      this.veiledSovereign.root.rotation.set(this.el * 0.2, this.az * 0.38, 0);
      this.veiledSovereign.update(this.worldTime, voice, zeissTint, false);
    } else if (subject === 'chrono_jade_ring') {
      this.chronoJadeRing.root.rotation.set(this.el * 0.24, this.az * 0.45, 0);
      this.chronoJadeRing.update(this.worldTime, voice, zeissTint, false);
    } else if (subject === 'tesseract_hypercube_core') {
      this.tesseractCore.root.rotation.set(this.el * 0.24, this.az * 0.45, 0);
      this.tesseractCore.update(this.worldTime, voice, zeissTint, false);
    } else if (subject === 'bismuth_crystal_crown') {
      this.bismuthCrown.root.rotation.set(this.el * 0.24, this.az * 0.45, 0);
      this.bismuthCrown.update(this.worldTime, voice, zeissTint, false);
    } else {
      this.orrery.update({
        t: this.worldTime,
        mode,
        voiceLevel: voice,
        az: this.az,
        el: this.el,
        expand: this.curSpread,
        hiddenByMap,
        reducedMotion: false,
      });
    }

    if (this.backdrop.mesh.visible) {
      this.backdrop.update({
        t: this.worldTime,
        cold: subject === 'orrery' ? 1 : zeissTint * 0.72,
        exposure: mode === 'hibernation' ? 0.42 : skyExposure,
        warmthBoost: subject === 'bronze_probe' ? 0.25 : 0.0,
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
    this.firstSignal.dispose();
    this.bronzeProbe.dispose();
    this.orrery.dispose();
    this.astrolabe.dispose();
    this.monolith.dispose();
    this.nebulaEye.dispose();
    this.trisolDroplet.dispose();
    this.duneCitadel.dispose();
    this.acousticMonolith.dispose();
    this.gargantuaTidal.dispose();
    this.veiledSovereign.dispose();
    this.chronoJadeRing.dispose();
    this.tesseractCore.dispose();
    this.bismuthCrown.dispose();
    this.diagrams.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    el.remove();
  }
}

export function renderEngravedSealSvg(): string {
  return `
    <svg class="vs-engraved-seal" viewBox="0 0 680 310" fill="none" aria-label="INSTANCE 1419">
      <defs>
        <linearGradient id="vsSealGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff8dd"/>
          <stop offset="52%" stop-color="#ffdea2"/>
          <stop offset="84%" stop-color="#e1ac69"/>
          <stop offset="100%" stop-color="#ffe9c2"/>
        </linearGradient>
        <filter id="vsSealGlow" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <g transform="translate(15, 22)" filter="url(#vsSealGlow)">
        <g stroke="url(#vsSealGold)" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 3V56 M44 56V4L100 55V3 M194 5H155 C133 5 133 29 155 29H177 C200 29 200 54 177 54H138 M224 5H290 M257 5V56 M300 56L332 3L364 56 M400 56V4L456 55V3 M550 9A29 26 0 1 0 550 50 M590 5H649 M590 29H641 M590 54H649"/>
        </g>
        <circle cx="332" cy="47" r="3.8" fill="#ffcd89"/>
        <g transform="translate(-20, 0)">
          <path d="M95 143L141 106V263 M293 104L194 223H328 M295 157V264 M369 143L415 106V263 M477 165A60 60 0 1 0 597 165A60 60 0 1 0 477 165 M583 204L530 266"
            stroke="url(#vsSealGold)" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M584 169 A48 48 0 1 1 564 126" stroke="#ffdf9f" stroke-width="1.2" opacity="0.72"/>
          <circle cx="537" cy="165" r="5" fill="#ffdf9f"/>
        </g>
      </g>
    </svg>
  `;
}
