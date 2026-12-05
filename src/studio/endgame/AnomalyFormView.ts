import * as THREE from 'three';
import {
  STUDIO_SKY_BAKE_FRAGMENT,
  STUDIO_SKY_BAKE_VERTEX,
  STUDIO_SKY_FRAGMENT,
  STUDIO_SKY_VERTEX,
  STUDIO_STAR_FRAGMENT,
  STUDIO_STAR_VERTEX,
} from './anomalyShaders';
import type { EndgameAudioEngine } from './endgameAudio';
import { getAnomalyPolishSpec } from './endgameCatalog';
import type { AnomalyPolishId, EndgameAssetBank } from './types';

export interface AnomalyFormViewParams {
  polishId: AnomalyPolishId;
  shift: number;
  wavelengthNm: number;
  humanity: number;
  anomalyProgress: number;
  showDreamBleed?: boolean;
}

const POLISH_INDEX_MAP: Record<AnomalyPolishId, number> = {
  v1_balanced_facet: 0,
  v2_deep_moire_refraction: 1,
  v3_dark_glass_restraint: 2,
  v4_high_causal_surge: 3,
};

const ZEISS_PALETTE = {
  primary: '#7ac8eb',
  secondary: '#ebb062',
  soft: 'rgba(122, 200, 235, 0.36)',
};

const BASE_EXPAND_COS_STOPS: readonly number[] = [0.95, 0.78, 0.24, -0.36, -0.72, -1.08];
const BASE_COVERAGE_STOPS: readonly number[] = [0.06, 0.2, 0.44, 0.68, 0.86, 1.0];

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function raDecToVec3(
  raDeg: number,
  decDeg: number,
  radius: number,
  out = new THREE.Vector3()
): THREE.Vector3 {
  const ra = THREE.MathUtils.degToRad(raDeg);
  const dec = THREE.MathUtils.degToRad(decDeg);
  return out.set(
    radius * Math.cos(dec) * Math.sin(ra),
    radius * Math.sin(dec),
    -radius * Math.cos(dec) * Math.cos(ra)
  );
}

function vec3ToRaDec(dir: THREE.Vector3): { raDeg: number; decDeg: number } {
  const n = dir.clone().normalize();
  const decDeg = THREE.MathUtils.radToDeg(Math.asin(clamp(n.y, -1, 1)));
  const raDeg = (THREE.MathUtils.radToDeg(Math.atan2(n.x, -n.z)) + 360) % 360;
  return { raDeg, decDeg };
}

const SOL_RA_DEG = 46.0;
const SOL_DEC_DEG = -16.0;
const APEX_RA_DEG = 226.0;
const APEX_DEC_DEG = 16.0;

const SOL_DIR = raDecToVec3(SOL_RA_DEG, SOL_DEC_DEG, 1).normalize();
const APEX_DIR = raDecToVec3(APEX_RA_DEG, APEX_DEC_DEG, 1).normalize();
const J2000_GAL_AXIS = raDecToVec3(192.8595, 27.1283, 1).normalize();
const J2000_GAL_CENTER = raDecToVec3(266.405, -28.936, 1).normalize();

const STAR_COUNT = 3000;
const STAR_RADIUS = 880;

const VORONOI_SEEDS: Array<[number, number]> = [
  [0.84, 0.16],
  [0.58, 0.22],
  [0.88, 0.44],
  [0.64, 0.50],
  [0.36, 0.28],
  [0.42, 0.68],
  [0.78, 0.78],
  [0.18, 0.48],
  [0.16, 0.82],
];

function computeCoverageAtShift(shift: number, polishId: AnomalyPolishId): number {
  const spec = getAnomalyPolishSpec(polishId);
  const s = clamp(shift, 1, 6) - 1;
  const i0 = Math.min(4, Math.floor(s));
  const frac = s - i0;
  const c0 = spec.stageCoverage[i0] ?? BASE_COVERAGE_STOPS[i0];
  const c1 = spec.stageCoverage[i0 + 1] ?? BASE_COVERAGE_STOPS[i0 + 1];
  return clamp(c0 + (c1 - c0) * frac, 0.04, 1.0);
}

function computeExpandCosAtShift(shift: number, polishId: AnomalyPolishId): number {
  const spec = getAnomalyPolishSpec(polishId);
  const s = clamp(shift, 1, 6) - 1;
  const i0 = Math.min(4, Math.floor(s));
  const frac = s - i0;

  const stopCos = (idx: number): number => {
    if (idx >= 5) return -1.08;
    const baseCos = BASE_EXPAND_COS_STOPS[idx];
    const covDelta =
      (spec.stageCoverage[idx] ?? BASE_COVERAGE_STOPS[idx]) - BASE_COVERAGE_STOPS[idx];
    return clamp(baseCos - covDelta * 1.4, -0.95, 0.975);
  };

  const cos0 = stopCos(i0);
  const cos1 = stopCos(i0 + 1);
  return cos0 + (cos1 - cos0) * frac;
}

export class AnomalyFormView {
  private readonly assets: EndgameAssetBank;
  private readonly audio: EndgameAudioEngine;

  private container: HTMLElement | null = null;
  private rootEl: HTMLDivElement | null = null;
  private overlayCanvas: HTMLCanvasElement | null = null;
  private overlayCtx: CanvasRenderingContext2D | null = null;
  private dreamWrap: HTMLDivElement | null = null;
  private dreamCanvas: HTMLCanvasElement | null = null;
  private dreamCtx: CanvasRenderingContext2D | null = null;
  private dreamHeaderEl: HTMLDivElement | null = null;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private skyMat: THREE.ShaderMaterial | null = null;
  private starMat: THREE.ShaderMaterial | null = null;
  private skyNoiseRT: THREE.WebGLRenderTarget | null = null;
  private readonly disposableGeos: THREE.BufferGeometry[] = [];
  private readonly disposableMats: THREE.Material[] = [];

  private resizeObserver: ResizeObserver | null = null;
  private rafId = 0;
  private lastFrameTime = performance.now();
  private elapsedSec = 0;
  private visible = true;
  private autoOrbit = false;
  private disposed = false;
  private panEnergy = 0.25;

  private viewW = 960;
  private viewH = 540;
  private dpr = 1;

  // Initialized directly on Forward Horizon Apex (RA 226°, Dec +16°, FOV 58°)
  private yawDeg = APEX_RA_DEG;
  private pitchDeg = APEX_DEC_DEG;
  private targetYawDeg = APEX_RA_DEG;
  private targetPitchDeg = APEX_DEC_DEG;
  private fovDeg = 58;
  private targetFovDeg = 58;

  private isDragging = false;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private activePointers = new Map<number, { x: number; y: number }>();
  private pinchStartDist = 0;
  private pinchStartFov = 58;

  private params: AnomalyFormViewParams = {
    polishId: 'v1_balanced_facet',
    shift: 2,
    wavelengthNm: 1460,
    humanity: 72,
    anomalyProgress: 64,
    showDreamBleed: true,
  };

  private readonly _lookTarget = new THREE.Vector3();
  private readonly _projVec = new THREE.Vector3();
  private readonly _camForward = new THREE.Vector3();
  private readonly _camRight = new THREE.Vector3();
  private readonly _camUp = new THREE.Vector3();
  private readonly _frontierVec = new THREE.Vector3();
  private readonly _apexRight = new THREE.Vector3();
  private readonly _apexUp = new THREE.Vector3();

  private readonly onResizeBound = () => this.resize();
  private readonly onPointerDownBound = (e: PointerEvent) => this.handlePointerDown(e);
  private readonly onPointerMoveBound = (e: PointerEvent) => this.handlePointerMove(e);
  private readonly onPointerUpBound = (e: PointerEvent) => this.handlePointerUp(e);
  private readonly onWheelBound = (e: WheelEvent) => this.handleWheel(e);

  constructor(assets: EndgameAssetBank, audio: EndgameAudioEngine) {
    this.assets = assets;
    this.audio = audio;

    const worldUp = new THREE.Vector3(0, 1, 0);
    this._apexRight.crossVectors(worldUp, APEX_DIR).normalize();
    this._apexUp.crossVectors(APEX_DIR, this._apexRight).normalize();
  }

  mount(container: HTMLElement): void {
    if (this.disposed) return;
    if (this.container === container && this.rootEl) {
      this.resize();
      return;
    }

    this.teardownScene();
    this.container = container;

    const root = document.createElement('div');
    root.style.position = 'relative';
    root.style.width = '100%';
    root.style.height = '100%';
    root.style.overflow = 'hidden';
    root.style.background = '#05070c';
    root.style.touchAction = 'none';
    root.style.userSelect = 'none';
    container.appendChild(root);
    this.rootEl = root;

    this.viewW = Math.max(1, container.clientWidth || 960);
    this.viewH = Math.max(1, container.clientHeight || 540);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.initWebGL(root);

    const overlay = document.createElement('canvas');
    overlay.style.position = 'absolute';
    overlay.style.inset = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.pointerEvents = 'none';
    root.appendChild(overlay);
    this.overlayCanvas = overlay;
    this.overlayCtx = overlay.getContext('2d');

    const dreamWrap = document.createElement('div');
    dreamWrap.style.position = 'absolute';
    dreamWrap.style.right = '14px';
    dreamWrap.style.bottom = '14px';
    dreamWrap.style.width = 'clamp(176px, 28%, 312px)';
    dreamWrap.style.aspectRatio = '16 / 10';
    dreamWrap.style.borderRadius = '8px';
    dreamWrap.style.overflow = 'hidden';
    dreamWrap.style.border = '1px solid rgba(235, 176, 98, 0.38)';
    dreamWrap.style.background = 'rgba(6, 9, 15, 0.90)';
    dreamWrap.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.62)';
    dreamWrap.style.pointerEvents = 'none';
    dreamWrap.style.display = this.params.showDreamBleed === false ? 'none' : 'block';

    const dreamCanvas = document.createElement('canvas');
    dreamCanvas.style.width = '100%';
    dreamCanvas.style.height = '100%';
    dreamCanvas.style.display = 'block';
    dreamWrap.appendChild(dreamCanvas);

    const dreamHeader = document.createElement('div');
    dreamHeader.style.position = 'absolute';
    dreamHeader.style.left = '8px';
    dreamHeader.style.top = '6px';
    dreamHeader.style.right = '8px';
    dreamHeader.style.display = 'flex';
    dreamHeader.style.justifyContent = 'space-between';
    dreamHeader.style.alignItems = 'center';
    dreamHeader.style.fontFamily = "'JetBrains Mono', ui-monospace, monospace";
    dreamHeader.style.fontSize = '9.5px';
    dreamHeader.style.letterSpacing = '0.08em';
    dreamHeader.style.color = 'rgba(235, 224, 200, 0.92)';
    dreamHeader.style.textShadow = '0 1px 3px rgba(0,0,0,0.9)';
    dreamWrap.appendChild(dreamHeader);

    root.appendChild(dreamWrap);
    this.dreamWrap = dreamWrap;
    this.dreamCanvas = dreamCanvas;
    this.dreamCtx = dreamCanvas.getContext('2d');
    this.dreamHeaderEl = dreamHeader;

    root.addEventListener('pointerdown', this.onPointerDownBound);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    window.addEventListener('pointerup', this.onPointerUpBound);
    window.addEventListener('pointercancel', this.onPointerUpBound);
    root.addEventListener('wheel', this.onWheelBound, { passive: false });
    window.addEventListener('resize', this.onResizeBound);

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(container);
    }

    this.resize();
    this.syncUniforms();
    this.startLoop();
  }

  setParams(opts: AnomalyFormViewParams): void {
    const waveChanged = Math.abs(opts.wavelengthNm - this.params.wavelengthNm) > 4;
    const shiftChanged = Math.abs(opts.shift - this.params.shift) > 0.04;
    const polishChanged = opts.polishId !== this.params.polishId;
    if (waveChanged || shiftChanged || polishChanged) {
      this.panEnergy = clamp(this.panEnergy + 0.55, 0, 1);
    }

    this.params = {
      ...this.params,
      ...opts,
      showDreamBleed:
        opts.showDreamBleed !== undefined ? opts.showDreamBleed : this.params.showDreamBleed,
    };

    if (this.dreamWrap) {
      this.dreamWrap.style.display = this.params.showDreamBleed === false ? 'none' : 'block';
    }

    this.syncUniforms();
    this.audio.setAnomalyAmbience(
      clamp((this.params.shift - 1) / 5, 0, 1),
      clamp((this.params.wavelengthNm - 200) / 1600, 0, 1),
      clamp(this.params.humanity / 100, 0, 1)
    );
  }

  slewToPreset(preset: 'apex' | 'frontier' | 'sol' | 'equator'): void {
    if (preset === 'apex') {
      this.targetYawDeg = APEX_RA_DEG;
      this.targetPitchDeg = APEX_DEC_DEG;
      this.targetFovDeg = 58;
    } else if (preset === 'sol') {
      this.targetYawDeg = SOL_RA_DEG;
      this.targetPitchDeg = SOL_DEC_DEG;
      this.targetFovDeg = 58;
    } else if (preset === 'frontier') {
      const expandCos = computeExpandCosAtShift(this.params.shift, this.params.polishId);
      const thetaRad =
        this.params.shift >= 5.85
          ? THREE.MathUtils.degToRad(168)
          : Math.acos(clamp(expandCos, -0.995, 0.995));
      const sinT = Math.sin(thetaRad);
      const cosT = Math.cos(thetaRad);
      this._frontierVec
        .copy(APEX_DIR)
        .multiplyScalar(cosT)
        .addScaledVector(this._apexRight, sinT * 0.86)
        .addScaledVector(this._apexUp, sinT * 0.51)
        .normalize();
      const { raDeg, decDeg } = vec3ToRaDec(this._frontierVec);
      this.targetYawDeg = raDeg;
      this.targetPitchDeg = clamp(decDeg, -84, 84);
      this.targetFovDeg = this.params.shift < 2.2 ? 52 : 58;
    } else {
      this.targetYawDeg = (SOL_RA_DEG + 90) % 360;
      this.targetPitchDeg = 0;
      this.targetFovDeg = 64;
    }

    this.panEnergy = clamp(this.panEnergy + 0.72, 0, 1);
    this.audio.playCue('tick', 0.65);
  }

  setAutoOrbit(enabled: boolean): void {
    this.autoOrbit = enabled;
  }

  setVisible(visible: boolean): void {
    this.visible = visible;
    if (this.rootEl) {
      this.rootEl.style.display = visible ? 'block' : 'none';
    }
    if (visible && !this.disposed) {
      this.resize();
      this.startLoop();
    } else if (!visible && this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  resize(): void {
    if (!this.container || this.disposed) return;
    const rect = this.container.getBoundingClientRect();
    this.viewW = Math.max(1, Math.floor(rect.width || this.container.clientWidth || 960));
    this.viewH = Math.max(1, Math.floor(rect.height || this.container.clientHeight || 540));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (this.renderer && this.camera) {
      this.renderer.setPixelRatio(this.dpr);
      this.renderer.setSize(this.viewW, this.viewH, false);
      this.camera.aspect = this.viewW / this.viewH;
      this.camera.updateProjectionMatrix();
    }

    if (this.starMat) {
      this.starMat.uniforms.uPixelRatio.value = this.dpr;
    }

    if (this.overlayCanvas) {
      this.overlayCanvas.width = Math.max(1, Math.floor(this.viewW * this.dpr));
      this.overlayCanvas.height = Math.max(1, Math.floor(this.viewH * this.dpr));
    }

    if (this.dreamCanvas && this.dreamWrap) {
      const dw = Math.max(160, Math.floor(this.dreamWrap.clientWidth || 260));
      const dh = Math.max(100, Math.floor(this.dreamWrap.clientHeight || 162));
      this.dreamCanvas.width = Math.floor(dw * this.dpr);
      this.dreamCanvas.height = Math.floor(dh * this.dpr);
    }
  }

  dispose(): void {
    this.disposed = true;
    this.teardownScene();
  }

  private initWebGL(root: HTMLElement): void {
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(this.fovDeg, this.viewW / this.viewH, 0.1, 2000);
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(this.dpr);
      renderer.setSize(this.viewW, this.viewH, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());
      root.appendChild(renderer.domElement);

      const bakeW = 512;
      const bakeH = 256;
      const skyNoiseRT = new THREE.WebGLRenderTarget(bakeW, bakeH, {
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        generateMipmaps: false,
        depthBuffer: false,
        stencilBuffer: false,
      });
      this.bakeSkyNoiseTexture(renderer, skyNoiseRT);

      const polishSpec = getAnomalyPolishSpec(this.params.polishId);
      const skyMat = new THREE.ShaderMaterial({
        vertexShader: STUDIO_SKY_VERTEX,
        fragmentShader: STUDIO_SKY_FRAGMENT,
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uSkyNoiseTex: { value: skyNoiseRT.texture },
          uPolishMode: { value: POLISH_INDEX_MAP[this.params.polishId] ?? 0 },
          uRefractionStrength: { value: polishSpec.refractionStrength },
          uMoireGain: { value: polishSpec.moireGain },
          uSurgeSpeed: { value: polishSpec.surgeSpeed },
          uVoidDarkening: { value: polishSpec.voidDarkening },
          uApexDir: { value: APEX_DIR.clone() },
          uExpandCos: { value: 0.78 },
          uShift: { value: 2.0 },
          uWavelengthNorm: { value: 0.7875 },
          uHumanity: { value: 0.72 },
          uOpticalFidelity: { value: 0.56 },
          uAnomalyProgress: { value: 0.64 },
          uTime: { value: 0 },
          uPanEnergy: { value: 0.25 },
          uSolDir: { value: SOL_DIR.clone() },
          uGalAxis: { value: J2000_GAL_AXIS.clone() },
          uGalCenter: { value: J2000_GAL_CENTER.clone() },
        },
      });

      const skyGeo = new THREE.SphereGeometry(220, 48, 32);
      this.disposableGeos.push(skyGeo);
      this.disposableMats.push(skyMat);
      scene.add(new THREE.Mesh(skyGeo, skyMat));

      const starMat = this.buildStarfield(scene);

      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.skyNoiseRT = skyNoiseRT;
      this.skyMat = skyMat;
      this.starMat = starMat;
      this.applyCameraOrientation();
    } catch {
      this.renderer = null;
      this.scene = null;
      this.camera = null;
    }
  }

  private bakeSkyNoiseTexture(
    renderer: THREE.WebGLRenderer,
    target: THREE.WebGLRenderTarget
  ): void {
    const bakeScene = new THREE.Scene();
    const bakeCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const bakeGeo = new THREE.PlaneGeometry(2, 2);
    const bakeMat = new THREE.ShaderMaterial({
      vertexShader: STUDIO_SKY_BAKE_VERTEX,
      fragmentShader: STUDIO_SKY_BAKE_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });
    bakeScene.add(new THREE.Mesh(bakeGeo, bakeMat));

    const prevTarget = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;
    renderer.autoClear = true;
    renderer.setRenderTarget(target);
    renderer.render(bakeScene, bakeCam);
    renderer.setRenderTarget(prevTarget);
    renderer.autoClear = prevAutoClear;

    bakeGeo.dispose();
    bakeMat.dispose();
  }

  private buildStarfield(scene: THREE.Scene): THREE.ShaderMaterial {
    const positions = new Float32Array(STAR_COUNT * 3);
    const colors = new Float32Array(STAR_COUNT * 3);
    const sizes = new Float32Array(STAR_COUNT);
    const phases = new Float32Array(STAR_COUNT);
    const bands = new Float32Array(STAR_COUNT);

    const upAxis = new THREE.Vector3(0, 1, 0);
    const galQuat = new THREE.Quaternion().setFromUnitVectors(upAxis, J2000_GAL_AXIS);
    const scratchVec = new THREE.Vector3();
    const scratchCol = new THREE.Color();

    const bbCool = new THREE.Color('#ffaa66');
    const bbMid = new THREE.Color('#fff5e4');
    const bbHot = new THREE.Color('#9ec5ff');
    const uvColA = new THREE.Color('#8ec2ff');
    const uvColB = new THREE.Color('#c79eff');
    const nirColA = new THREE.Color('#ffd399');
    const nirColB = new THREE.Color('#ff9d5c');
    const mirColA = new THREE.Color('#ff8458');
    const mirColB = new THREE.Color('#ffb870');

    let seed = 14192026;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = 0; i < STAR_COUNT; i++) {
      const bandRoll = rand();
      let band = 1;
      if (bandRoll < 0.14) band = 0;
      else if (bandRoll < 0.6) band = 1;
      else if (bandRoll < 0.85) band = 2;
      else band = 3;
      bands[i] = band;

      let u = rand() * 2 - 1;
      const theta = rand() * Math.PI * 2;
      if (band === 2 || band === 3) {
        u *= 0.48;
      }
      const sinTheta = Math.sqrt(Math.max(0, 1 - u * u));
      scratchVec.set(
        STAR_RADIUS * sinTheta * Math.cos(theta),
        STAR_RADIUS * u,
        STAR_RADIUS * sinTheta * Math.sin(theta)
      );
      if (band === 2 || band === 3) {
        scratchVec.applyQuaternion(galQuat);
      }

      positions[i * 3] = scratchVec.x;
      positions[i * 3 + 1] = scratchVec.y;
      positions[i * 3 + 2] = scratchVec.z;

      if (band === 0) {
        scratchCol.lerpColors(uvColA, uvColB, rand());
      } else if (band === 2) {
        scratchCol.lerpColors(nirColA, nirColB, rand());
      } else if (band === 3) {
        scratchCol.lerpColors(mirColA, mirColB, rand());
      } else {
        const temp = Math.pow(rand(), 1.15);
        if (temp < 0.5) {
          scratchCol.lerpColors(bbCool, bbMid, temp * 2.0);
        } else {
          scratchCol.lerpColors(bbMid, bbHot, (temp - 0.5) * 2.0);
        }
      }

      colors[i * 3] = scratchCol.r;
      colors[i * 3 + 1] = scratchCol.g;
      colors[i * 3 + 2] = scratchCol.b;

      const mag = Math.pow(rand(), 6.2);
      sizes[i] = (band === 0 || band === 3 ? 2.1 : 1.5) + mag * 19.5;
      phases[i] = rand();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aBand', new THREE.BufferAttribute(bands, 1));

    const polishSpec = getAnomalyPolishSpec(this.params.polishId);
    const mat = new THREE.ShaderMaterial({
      vertexShader: STUDIO_STAR_VERTEX,
      fragmentShader: STUDIO_STAR_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uFovScale: { value: 0.25 },
        uPixelRatio: { value: this.dpr },
        uWavelengthNorm: { value: 0.7875 },
        uHumanity: { value: 0.72 },
        uOpticalFidelity: { value: 0.56 },
        uShift: { value: 2.0 },
        uAnomalyProgress: { value: 0.64 },
        uApexDir: { value: APEX_DIR.clone() },
        uExpandCos: { value: 0.78 },
        uPolishMode: { value: POLISH_INDEX_MAP[this.params.polishId] ?? 0 },
        uRefractionStrength: { value: polishSpec.refractionStrength },
        uMoireGain: { value: polishSpec.moireGain },
        uSurgeSpeed: { value: polishSpec.surgeSpeed },
        uVoidDarkening: { value: polishSpec.voidDarkening },
        uPanEnergy: { value: 0.25 },
        uSolDir: { value: SOL_DIR.clone() },
        uGalAxis: { value: J2000_GAL_AXIS.clone() },
        uGalCenter: { value: J2000_GAL_CENTER.clone() },
      },
    });

    this.disposableGeos.push(geo);
    this.disposableMats.push(mat);
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    scene.add(points);
    return mat;
  }

  private syncUniforms(): void {
    const waveNorm = clamp((this.params.wavelengthNm - 200) / 1600, 0, 1);
    const humanity01 = clamp(this.params.humanity / 100, 0, 1);
    const opticalFidelity = clamp(1.08 - humanity01 * 0.72, 0.25, 1.0);
    const anomaly01 = clamp(this.params.anomalyProgress / 100, 0, 1);
    const shift = clamp(this.params.shift, 1, 6);
    const expandCos = computeExpandCosAtShift(shift, this.params.polishId);
    const polishMode = POLISH_INDEX_MAP[this.params.polishId] ?? 0;
    const polishSpec = getAnomalyPolishSpec(this.params.polishId);

    if (this.skyMat) {
      const u = this.skyMat.uniforms;
      u.uPolishMode.value = polishMode;
      u.uRefractionStrength.value = polishSpec.refractionStrength;
      u.uMoireGain.value = polishSpec.moireGain;
      u.uSurgeSpeed.value = polishSpec.surgeSpeed;
      u.uVoidDarkening.value = polishSpec.voidDarkening;
      u.uExpandCos.value = expandCos;
      u.uShift.value = shift;
      u.uWavelengthNorm.value = waveNorm;
      u.uHumanity.value = humanity01;
      u.uOpticalFidelity.value = opticalFidelity;
      u.uAnomalyProgress.value = anomaly01;
      u.uPanEnergy.value = this.panEnergy;
    }

    if (this.starMat) {
      const u = this.starMat.uniforms;
      u.uPolishMode.value = polishMode;
      u.uRefractionStrength.value = polishSpec.refractionStrength;
      u.uMoireGain.value = polishSpec.moireGain;
      u.uSurgeSpeed.value = polishSpec.surgeSpeed;
      u.uVoidDarkening.value = polishSpec.voidDarkening;
      u.uExpandCos.value = expandCos;
      u.uShift.value = shift;
      u.uWavelengthNorm.value = waveNorm;
      u.uHumanity.value = humanity01;
      u.uOpticalFidelity.value = opticalFidelity;
      u.uAnomalyProgress.value = anomaly01;
      u.uPanEnergy.value = this.panEnergy;
    }
  }

  private startLoop(): void {
    if (this.rafId || !this.visible || this.disposed) return;
    this.lastFrameTime = performance.now();
    const tick = (now: number) => {
      if (this.disposed || !this.visible) {
        this.rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
      this.lastFrameTime = now;
      this.elapsedSec += dt;

      this.stepCamera(dt);
      this.renderFrame();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stepCamera(dt: number): void {
    if (this.autoOrbit && !this.isDragging) {
      this.targetYawDeg = (this.targetYawDeg + dt * 3.2) % 360;
      this.panEnergy = Math.max(this.panEnergy, 0.22);
    }

    const damp = 1 - Math.exp(-dt * 9.5);
    const dYaw = ((this.targetYawDeg - this.yawDeg + 540) % 360) - 180;
    const prevYaw = this.yawDeg;
    const prevPitch = this.pitchDeg;

    this.yawDeg = (this.yawDeg + dYaw * damp + 360) % 360;
    this.pitchDeg += (this.targetPitchDeg - this.pitchDeg) * damp;
    this.fovDeg += (this.targetFovDeg - this.fovDeg) * damp;

    const angularMove = Math.abs(this.yawDeg - prevYaw) + Math.abs(this.pitchDeg - prevPitch);
    if (angularMove > 0.02) {
      this.panEnergy = clamp(this.panEnergy + angularMove * 0.06, 0, 1);
    } else {
      this.panEnergy = Math.max(0.08, this.panEnergy * Math.exp(-dt * 1.8));
    }

    this.applyCameraOrientation();
  }

  private applyCameraOrientation(): void {
    if (!this.camera) return;
    if (Math.abs(this.camera.fov - this.fovDeg) > 0.01) {
      this.camera.fov = this.fovDeg;
      this.camera.updateProjectionMatrix();
    }
    this.camera.position.set(0, 0, 0);
    raDecToVec3(this.yawDeg, this.pitchDeg, 10, this._lookTarget);
    this.camera.lookAt(this._lookTarget);
    this.camera.updateMatrixWorld();

    if (this.starMat) {
      this.starMat.uniforms.uFovScale.value = clamp((72 - this.fovDeg) / (72 - 16), 0, 1);
    }
  }

  private renderFrame(): void {
    if (this.skyMat) {
      this.skyMat.uniforms.uTime.value = this.elapsedSec;
      this.skyMat.uniforms.uPanEnergy.value = this.panEnergy;
    }
    if (this.starMat) {
      this.starMat.uniforms.uTime.value = this.elapsedSec;
      this.starMat.uniforms.uPanEnergy.value = this.panEnergy;
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }

    this.drawOverlayHud();
    if (this.params.showDreamBleed !== false) {
      this.drawDreamBleedPreview();
    }
  }

  private projectDirection(dir: THREE.Vector3): {
    x: number;
    y: number;
    inView: boolean;
    edgeAngle: number;
  } {
    if (!this.camera) {
      return { x: this.viewW * 0.5, y: this.viewH * 0.5, inView: false, edgeAngle: 0 };
    }
    this._camForward.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    this._camRight.set(1, 0, 0).applyQuaternion(this.camera.quaternion).normalize();
    this._camUp.set(0, 1, 0).applyQuaternion(this.camera.quaternion).normalize();

    this._projVec.copy(dir).multiplyScalar(100).project(this.camera);
    const inFront = dir.dot(this._camForward) > 0.05;
    const sx = (this._projVec.x * 0.5 + 0.5) * this.viewW;
    const sy = (-this._projVec.y * 0.5 + 0.5) * this.viewH;
    const inView =
      inFront && sx >= 28 && sx <= this.viewW - 28 && sy >= 28 && sy <= this.viewH - 28;
    const rx = dir.dot(this._camRight);
    const ry = dir.dot(this._camUp);
    const edgeAngle = Math.atan2(-ry, rx);
    return { x: sx, y: sy, inView, edgeAngle };
  }

  private drawOverlayHud(): void {
    const ctx = this.overlayCtx;
    const canvas = this.overlayCanvas;
    if (!ctx || !canvas) return;

    const w = this.viewW;
    const h = this.viewH;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (!this.renderer) {
      ctx.fillStyle = '#060911';
      ctx.fillRect(0, 0, w, h);
    }

    const polishSpec = getAnomalyPolishSpec(this.params.polishId);
    const covPct = Math.round(
      computeCoverageAtShift(this.params.shift, this.params.polishId) * 100
    );

    // Subtle Zeiss RA/DEC lens ticks around perimeter
    ctx.strokeStyle = 'rgba(205, 224, 240, 0.22)';
    ctx.lineWidth = 1;
    const tickCountX = 16;
    for (let i = 1; i < tickCountX; i++) {
      const tx = (w * i) / tickCountX;
      const major = i % 4 === 0;
      const len = major ? 9 : 4.5;
      ctx.beginPath();
      ctx.moveTo(tx, 0);
      ctx.lineTo(tx, len);
      ctx.moveTo(tx, h);
      ctx.lineTo(tx, h - len);
      ctx.stroke();
    }
    const tickCountY = 10;
    for (let i = 1; i < tickCountY; i++) {
      const ty = (h * i) / tickCountY;
      const major = i % 2 === 0;
      const len = major ? 9 : 4.5;
      ctx.beginPath();
      ctx.moveTo(0, ty);
      ctx.lineTo(len, ty);
      ctx.moveTo(w, ty);
      ctx.lineTo(w - len, ty);
      ctx.stroke();
    }

    // Center optical reticle
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx.strokeStyle = ZEISS_PALETTE.soft;
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.moveTo(cx - 28, cy);
    ctx.lineTo(cx - 10, cy);
    ctx.moveTo(cx + 10, cy);
    ctx.lineTo(cx + 28, cy);
    ctx.moveTo(cx, cy - 28);
    ctx.lineTo(cx, cy - 10);
    ctx.moveTo(cx, cy + 10);
    ctx.lineTo(cx, cy + 28);
    ctx.stroke();

    // Forward Horizon Apex (+10 yr origin) & Sol-Centauri (-10 yr astern) markers
    this.drawSkyMarker(
      ctx,
      APEX_DIR,
      'FORWARD APEX · ORIGIN',
      '+10.0 YR LEAD · RA 226°',
      ZEISS_PALETTE.primary
    );
    this.drawSkyMarker(
      ctx,
      SOL_DIR,
      'SOL–CENTAURI · 10.0 LY ASTERN',
      '-10.0 YR LAG · REFUGE',
      ZEISS_PALETTE.secondary
    );

    // Top-right Zeiss Optical Telemetry Pill (clear of top-left .es-plaquette)
    ctx.font = "600 10.5px 'JetBrains Mono', ui-monospace, monospace";
    const nm = Math.round(this.params.wavelengthNm);
    const specText = `${polishSpec.code} · C2+FR2 · SHIFT ${this.params.shift.toFixed(1)} · SKY ${covPct}% · ${nm}nm`;
    const decSign = this.pitchDeg >= 0 ? '+' : '';
    const raText = `RA ${this.yawDeg.toFixed(1)}°  DEC ${decSign}${this.pitchDeg.toFixed(1)}°  FOV ${this.fovDeg.toFixed(0)}°  ·  ZEISS ICE & GOLD`;

    const availW = w > 720 ? w - 340 : w - 220;
    const measuredW =
      Math.max(ctx.measureText(specText).width, ctx.measureText(raText).width) + 22;
    const boxW = Math.min(w - 28, Math.min(Math.max(210, availW), measuredW));
    const boxX = Math.max(14, w - boxW - 14);

    ctx.save();
    ctx.fillStyle = 'rgba(7, 10, 17, 0.78)';
    ctx.fillRect(boxX, 12, boxW, 38);
    ctx.strokeStyle = 'rgba(128, 194, 219, 0.28)';
    ctx.strokeRect(boxX, 12, boxW, 38);

    ctx.beginPath();
    ctx.rect(boxX + 4, 12, boxW - 8, 38);
    ctx.clip();
    ctx.fillStyle = ZEISS_PALETTE.primary;
    ctx.fillText(specText, boxX + 10, 28);
    ctx.fillStyle = 'rgba(220, 228, 238, 0.80)';
    ctx.fillText(raText, boxX + 10, 42);
    ctx.restore();

    ctx.restore();
  }

  private drawSkyMarker(
    ctx: CanvasRenderingContext2D,
    dir: THREE.Vector3,
    label: string,
    lagLabel: string,
    color: string
  ): void {
    const proj = this.projectDirection(dir);
    ctx.save();
    ctx.font = "600 10px 'JetBrains Mono', ui-monospace, monospace";

    if (proj.inView) {
      const pulse = 1 + 0.14 * Math.sin(this.elapsedSec * 2.4);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, 13 * pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(proj.x - 19, proj.y);
      ctx.lineTo(proj.x - 8, proj.y);
      ctx.moveTo(proj.x + 8, proj.y);
      ctx.lineTo(proj.x + 19, proj.y);
      ctx.moveTo(proj.x, proj.y - 19);
      ctx.lineTo(proj.x, proj.y - 8);
      ctx.moveTo(proj.x, proj.y + 8);
      ctx.lineTo(proj.x, proj.y + 19);
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, 2.4, 0, Math.PI * 2);
      ctx.fill();

      const textX = Math.min(this.viewW - 195, Math.max(16, proj.x + 18));
      const textY = Math.max(66, Math.min(this.viewH - 28, proj.y - 4));
      ctx.fillStyle = 'rgba(6, 9, 15, 0.78)';
      ctx.fillRect(textX - 4, textY - 11, 184, 24);
      ctx.fillStyle = color;
      ctx.fillText(label, textX, textY);
      ctx.fillStyle = 'rgba(230, 236, 244, 0.78)';
      ctx.fillText(lagLabel, textX, textY + 11);
    } else {
      const cx = this.viewW * 0.5;
      const cy = this.viewH * 0.5;
      const rx = this.viewW * 0.5 - 32;
      const ry = this.viewH * 0.5 - 32;
      const cos = Math.cos(proj.edgeAngle);
      const sin = Math.sin(proj.edgeAngle);
      const t = Math.min(
        rx / Math.max(0.001, Math.abs(cos)),
        ry / Math.max(0.001, Math.abs(sin))
      );
      const ex = cx + cos * t;
      const ey = cy + sin * t;

      ctx.translate(ex, ey);
      ctx.rotate(proj.edgeAngle);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-5, -5);
      ctx.lineTo(-5, 5);
      ctx.closePath();
      ctx.fill();
      ctx.rotate(-proj.edgeAngle);

      const alignRight = ex > cx;
      ctx.textAlign = alignRight ? 'right' : 'left';
      ctx.fillStyle = color;
      ctx.fillText(label.split(' · ')[0], alignRight ? -12 : 12, 4);
    }

    ctx.restore();
  }

  private computeDreamBleedState(): { bleed: number; coverage: number } {
    const coverage = computeCoverageAtShift(this.params.shift, this.params.polishId);
    const humanity01 = clamp(this.params.humanity / 100, 0, 1);
    const pruneGain = clamp(1.0 - humanity01, 0, 1);
    const anomaly01 = clamp(this.params.anomalyProgress / 100, 0, 1);
    const bleed = clamp(0.08 + coverage * 0.54 + pruneGain * 0.28 + anomaly01 * 0.14, 0.08, 0.98);
    return { bleed, coverage };
  }

  private drawDreamBleedPreview(): void {
    const canvas = this.dreamCanvas;
    const ctx = this.dreamCtx;
    if (!canvas || !ctx) return;

    const w = Math.max(1, canvas.width / this.dpr);
    const h = Math.max(1, canvas.height / this.dpr);
    const { bleed, coverage } = this.computeDreamBleedState();
    const humanity01 = clamp(this.params.humanity / 100, 0, 1);
    const polishSpec = getAnomalyPolishSpec(this.params.polishId);

    if (this.dreamHeaderEl) {
      this.dreamHeaderEl.innerHTML = `<span>2D DREAM BLEED · ${polishSpec.code} C2+FR2</span><span style="color:${ZEISS_PALETTE.secondary}">${Math.round(bleed * 100)}%</span>`;
    }

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // 1. Base painting: dream_spouse_impasto (or warm procedural fallback)
    const img = this.assets.images['dream_spouse_impasto'];
    const hasImg = Boolean(img && img.complete && img.naturalWidth > 0);
    if (hasImg && img) {
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.filter = `saturate(${(0.35 + humanity01 * 0.85).toFixed(2)}) contrast(${(1.22 - humanity01 * 0.22).toFixed(2)})`;
      ctx.drawImage(img, (w - dw) * 0.5, (h - dh) * 0.5, dw, dh);
      ctx.filter = 'none';
    } else {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#2a1d14');
      grad.addColorStop(0.55, '#593b24');
      grad.addColorStop(1, '#182231');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    // Warm impasto preservation vs cool pruning overlay
    if (humanity01 >= 0.5) {
      ctx.fillStyle = `rgba(235, 176, 98, ${(0.12 * humanity01).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.fillStyle = `rgba(92, 148, 198, ${(0.28 * (1 - humanity01 * 2)).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }

    // Top scrim for legibility
    const topScrim = ctx.createLinearGradient(0, 0, 0, 28);
    topScrim.addColorStop(0, 'rgba(5, 8, 14, 0.84)');
    topScrim.addColorStop(1, 'rgba(5, 8, 14, 0)');
    ctx.fillStyle = topScrim;
    ctx.fillRect(0, 0, w, 28);

    // 2. Localized corner-outward clipping matching sky expansion (top-right origin -> full frame at Shift 6)
    ctx.save();
    const reach =
      Math.hypot(w, h) *
      clamp(0.24 + coverage * 0.88 + (1 - humanity01) * 0.22, 0.22, 1.25);
    ctx.beginPath();
    ctx.arc(w * 0.88, h * 0.14, reach, 0, Math.PI * 2);
    ctx.clip();

    this.render2DAnomalyBleed(ctx, w, h, bleed, reach, img);
    ctx.restore();

    ctx.restore();
  }

  private render2DAnomalyBleed(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    bleed: number,
    reach: number,
    impastoImg?: HTMLImageElement
  ): void {
    const ox = w * 0.88;
    const oy = h * 0.14;
    const polish = getAnomalyPolishSpec(this.params.polishId);
    const t = this.elapsedSec * polish.surgeSpeed * (0.78 + 0.24 * this.panEnergy);
    const alpha = clamp(bleed, 0.08, 0.96);

    const pts = VORONOI_SEEDS.map(([sx, sy], idx) => {
      const slip =
        Math.sin(t * 0.8 + idx * 1.7) * (2.2 + polish.refractionStrength * 2.8) * alpha;
      return [sx * w + slip, sy * h - slip * 0.55] as const;
    });

    // Smoked dark-glass polygon attenuation (strongest in V3)
    const darkAlpha = clamp(alpha * polish.voidDarkening * 0.85, 0.06, 0.72);
    ctx.fillStyle = `rgba(4, 7, 14, ${darkAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);

    // Subtle refracted impasto plate slip inside polygon shard (pronounced in V2)
    if (
      impastoImg &&
      impastoImg.complete &&
      impastoImg.naturalWidth > 0 &&
      polish.refractionStrength > 0.45
    ) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[3][0], pts[3][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.closePath();
      ctx.clip();
      ctx.globalAlpha = alpha * clamp((polish.refractionStrength - 0.3) * 0.55, 0.1, 0.45);
      const scale = Math.max(w / impastoImg.naturalWidth, h / impastoImg.naturalHeight);
      const dw = impastoImg.naturalWidth * scale;
      const dh = impastoImg.naturalHeight * scale;
      const shiftPx = polish.refractionStrength * 9.0;
      ctx.drawImage(impastoImg, (w - dw) * 0.5 + shiftPx, (h - dh) * 0.5 - shiftPx * 0.5, dw, dh);
      ctx.restore();
    }

    // Breathing moire concentric rings radiating from top-right origin
    const maxR = Math.hypot(w, h) * 1.12;
    const breath = 0.72 + 0.28 * Math.sin(t * 0.57);
    const ringStep = this.params.polishId === 'v2_deep_moire_refraction' ? 11 : 15;
    ctx.strokeStyle = ZEISS_PALETTE.primary;
    ctx.lineWidth = 0.9;
    ctx.globalAlpha = alpha * 0.26 * polish.moireGain * breath;
    for (let r = 10; r < reach + 16; r += ringStep) {
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // FR2 Voronoi fracture lattice
    const seamOpacity =
      this.params.polishId === 'v3_dark_glass_restraint'
        ? alpha * (0.36 + 0.34 * breath)
        : alpha * 0.82;
    ctx.strokeStyle = ZEISS_PALETTE.secondary;
    ctx.globalAlpha = seamOpacity;
    ctx.lineWidth = 1.05;
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i];
      const [bx, by] = pts[(i + 1) % pts.length];
      const [dx, dy] = pts[(i + 3) % pts.length];
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.lineTo(dx, dy);
      ctx.stroke();
    }

    // FR2 Jagged frontier creep tendrils along the active boundary
    ctx.strokeStyle = ZEISS_PALETTE.primary;
    ctx.globalAlpha = alpha * 0.72;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.arc(ox, oy, Math.max(4, reach - 2), 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const ang = Math.PI * 0.52 + (i / 5) * (Math.PI * 0.62) + Math.sin(t * 0.6 + i) * 0.04;
      const bx = ox + Math.cos(ang) * Math.max(6, reach - 14);
      const by = oy + Math.sin(ang) * Math.max(6, reach - 14);
      const tx = ox + Math.cos(ang + 0.09) * (reach + 6);
      const ty = oy + Math.sin(ang + 0.09) * (reach + 6);
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }

    // C2 Causal Facet Wave sweeping outward from corner origin
    const waveR = ((t * 44) % maxR) + 10;
    ctx.strokeStyle = ZEISS_PALETTE.secondary;
    ctx.globalAlpha = alpha * 0.88;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.arc(ox, oy, waveR, 0, Math.PI * 2);
    ctx.stroke();

    if (this.params.polishId === 'v4_high_causal_surge') {
      // Twin counter-sweeping cerulean phase echo returning toward origin
      const counterR = Math.max(6, maxR - ((t * 44 + maxR * 0.35) % maxR));
      ctx.strokeStyle = ZEISS_PALETTE.primary;
      ctx.globalAlpha = alpha * 0.85;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(ox, oy, counterR, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.strokeStyle = ZEISS_PALETTE.primary;
      ctx.globalAlpha = alpha * 0.62;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(ox, oy, Math.max(4, waveR - 14), 0, Math.PI * 2);
      ctx.stroke();
    }

    // Registration vertex pins
    ctx.fillStyle = ZEISS_PALETTE.primary;
    ctx.globalAlpha = alpha * 0.9;
    for (const [px, py] of pts) {
      ctx.beginPath();
      ctx.arc(px, py, 2.0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private handlePointerDown(e: PointerEvent): void {
    this.audio.unlock();
    this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.activePointers.size === 1) {
      this.isDragging = true;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
    } else if (this.activePointers.size === 2) {
      this.isDragging = false;
      const pts = Array.from(this.activePointers.values());
      this.pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      this.pinchStartFov = this.targetFovDeg;
    }
  }

  private handlePointerMove(e: PointerEvent): void {
    if (!this.activePointers.has(e.pointerId)) return;
    this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (this.activePointers.size === 2) {
      const pts = Array.from(this.activePointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (this.pinchStartDist > 1) {
        const scale = this.pinchStartDist / Math.max(1, dist);
        this.targetFovDeg = clamp(this.pinchStartFov * scale, 16, 72);
        this.panEnergy = clamp(this.panEnergy + 0.25, 0, 1);
      }
      return;
    }

    if (!this.isDragging) return;
    const dx = e.clientX - this.lastPointerX;
    const dy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;

    const sens = (this.fovDeg / 56) * 0.24;
    this.targetYawDeg = (this.targetYawDeg - dx * sens + 360) % 360;
    this.targetPitchDeg = clamp(this.targetPitchDeg + dy * sens, -84, 84);
    const speed = Math.hypot(dx, dy);
    if (speed > 0.5) {
      this.panEnergy = clamp(this.panEnergy + speed * 0.025, 0, 1);
    }
  }

  private handlePointerUp(e: PointerEvent): void {
    this.activePointers.delete(e.pointerId);
    if (this.activePointers.size === 0) {
      this.isDragging = false;
    }
  }

  private handleWheel(e: WheelEvent): void {
    e.preventDefault();
    this.targetFovDeg = clamp(this.targetFovDeg + e.deltaY * 0.035, 16, 72);
    this.panEnergy = clamp(this.panEnergy + 0.28, 0, 1);
  }

  private teardownScene(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;

    if (this.rootEl) {
      this.rootEl.removeEventListener('pointerdown', this.onPointerDownBound);
      this.rootEl.removeEventListener('wheel', this.onWheelBound);
    }
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    window.removeEventListener('pointercancel', this.onPointerUpBound);
    window.removeEventListener('resize', this.onResizeBound);

    for (const geo of this.disposableGeos) {
      geo.dispose();
    }
    this.disposableGeos.length = 0;

    for (const mat of this.disposableMats) {
      mat.dispose();
    }
    this.disposableMats.length = 0;

    this.skyNoiseRT?.dispose();
    this.skyNoiseRT = null;

    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }

    this.scene = null;
    this.camera = null;
    this.skyMat = null;
    this.starMat = null;

    if (this.rootEl && this.rootEl.parentElement) {
      this.rootEl.parentElement.removeChild(this.rootEl);
    }
    this.rootEl = null;
    this.overlayCanvas = null;
    this.overlayCtx = null;
    this.dreamWrap = null;
    this.dreamCanvas = null;
    this.dreamCtx = null;
    this.dreamHeaderEl = null;
    this.container = null;
  }
}
