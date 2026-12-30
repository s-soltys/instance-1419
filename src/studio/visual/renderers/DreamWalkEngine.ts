import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import type { DreamLandmarkId, DreamLightMoodId, DreamPrismFoldMode, EerieFilterId } from '../types';
import {
  buildDreamWalkEnvironment,
  type DreamBiomeId,
  type DreamEchoPoint,
  type DreamLandmarkPoint,
  type DreamLayoutMode,
  type DreamWalkRig,
} from '../models/dreamWalkModels';
import {
  createDreamAtmosphereFx,
  type DreamAtmosphereFxId,
  type DreamAtmosphereFxRig,
} from '../models/dreamAtmosphereFx';
import {
  DREAM_WATER_FRAGMENT,
  DREAM_WATER_VERTEX,
  EERIE_POST_FRAGMENT,
  EERIE_POST_VERTEX,
  FEEDBACK_BLIT_FRAGMENT,
  FEEDBACK_BLIT_VERTEX,
} from './eeriePostShaders';

export type DreamCameraRigMode = 'eye' | 'levitate' | 'aerial';

export interface DreamWalkCallbacks {
  onEchoTriggered?: (echo: DreamEchoPoint) => void;
  onLandmarkProximity?: (landmark: DreamLandmarkPoint | null, dist: number) => void;
  onWaterPulse?: (cold: boolean) => void;
  getAudioEnergy?: () => number;
}

const FILTER_INDEX: Record<EerieFilterId, number> = {
  filmic_clean: 0,
  nocturne_halation: 1,
  oneiric_mikoshi: 2,
  impasto_reverie: 3,
  opaline_mirage: 4,
  lucid_palimpsest: 5,
  velvet_phosphene: 6,
  shimmer_refraction: 7,
  kintsugi_cyanotype: 8,
  abyssal_stargate: 9,
  melting_solarium: 10,
  bioluminescent_sumie: 11,
  stained_glass_caustics: 12,
  aerochrome_kirlian: 13,
  solar_risograph: 14,
  liquid_mercury: 15,
  ukiyoe_woodblock: 16,
  klimt_mosaic: 17,
  copperplate_etching: 18,
  turner_stormlight: 19,
  batik_silk: 20,
  thermal_aurora: 21,
  chagall_gouache: 22,
  prismatic_soapfilm: 23,
  ebru_marbling: 24,
  crystalline_borealis: 25,
  redon_pastel_velour: 26,
  cloisonne_enamel: 27,
  sophon_sky_circuit: 28,
  dune_spice_mirage: 29,
  dimensional_foil_fold: 30,
  solaris_liquid_prism: 31,
  arrival_ink_wash: 32,
  gargantua_doppler_warp: 33,
  shimmer_refraction_bloom: 34,
  chiaroscuro_velvet_veil: 35,
  sacred_geometric_lattice: 36,
  anamorphic_eclipse_flare: 37,
  bismuth_iridescent_prism: 38,
  astral_gold_leaf_wash: 39,
  hyper_chromatic_aurora: 40,
};

const BIOME_MOOD_INDEX: Record<DreamBiomeId, number> = {
  eclipse_ruins: 0,
  drowned_cathedral: 1,
  liminal_nocturne: 2,
  last_meridian: 3,
  twilight_mist: 4,
  astral_glass: 5,
  observatory_garden: 6,
  hourglass_vault: 7,
  prism_labyrinth: 8,
  archive_nebula: 9,
  solaris_mirror_atoll: 10,
  origami_star_cathedral: 11,
  mycelium_star_forest: 12,
  sunken_aqueduct_escher: 13,
  stained_glass_abyss: 14,
  floating_cloud_temple: 15,
  coral_glass_reef: 16,
  sunlit_paper_lantern_sea: 17,
  amber_sakura_observatory: 18,
  kaleido_mirror_sanctum: 19,
  dune_monolith_sea: 20,
  trisol_syzygy_plain: 21,
  sophon_sky_lattice: 22,
  solaris_memory_tesseract: 23,
  brutalist_desert_cathedral: 24,
  two_d_foil_horizon: 25,
  acoustic_monolith_fog: 26,
  gargantua_tidal_pier: 27,
  chrono_jade_obelisks: 28,
  prismatic_shimmer_glade: 29,
  robed_vigil_procession: 30,
  veiled_choir_amphitheater: 31,
  mirror_hall_robed_endless: 32,
  robed_dunes_monolith_pilgrimage: 33,
  tesseract_gravity_cathedral: 34,
  bismuth_eclipse_sanctum: 35,
};

interface LightMoodOverride {
  fogHex: number;
  bgHex: number;
  densityScale: number;
  sunHex: number;
  sunIntensity: number;
  hemiSkyHex: number;
  hemiGroundHex: number;
  hemiIntensity: number;
  waterTintHex: number;
  waterGlowHex: number;
}

const LIGHT_MOOD_OVERRIDES: Record<Exclude<DreamLightMoodId, 'default'>, LightMoodOverride> = {
  blood_eclipse: {
    fogHex: 0x260c14,
    bgHex: 0x13050a,
    densityScale: 1.08,
    sunHex: 0xff5a3c,
    sunIntensity: 3.4,
    hemiSkyHex: 0xff9d88,
    hemiGroundHex: 0x3b1018,
    hemiIntensity: 0.78,
    waterTintHex: 0x1a070d,
    waterGlowHex: 0xff6e4a,
  },
  ultraviolet_midnight: {
    fogHex: 0x120f2c,
    bgHex: 0x070517,
    densityScale: 0.96,
    sunHex: 0x9882ff,
    sunIntensity: 3.1,
    hemiSkyHex: 0xa4b4ff,
    hemiGroundHex: 0x1f1442,
    hemiIntensity: 0.84,
    waterTintHex: 0x0a0922,
    waterGlowHex: 0x7e8cff,
  },
  golden_hour: {
    fogHex: 0x2e1f16,
    bgHex: 0x19100a,
    densityScale: 0.92,
    sunHex: 0xffc66e,
    sunIntensity: 3.7,
    hemiSkyHex: 0xffe4b8,
    hemiGroundHex: 0x4c2d19,
    hemiIntensity: 0.92,
    waterTintHex: 0x1e130c,
    waterGlowHex: 0xffc978,
  },
  glacial_cryo: {
    fogHex: 0x11202c,
    bgHex: 0x07111a,
    densityScale: 1.05,
    sunHex: 0xa8e0ff,
    sunIntensity: 3.0,
    hemiSkyHex: 0xc8eeff,
    hemiGroundHex: 0x182b3a,
    hemiIntensity: 0.86,
    waterTintHex: 0x091620,
    waterGlowHex: 0x8ad8ff,
  },
  opalescent_dawn: {
    fogHex: 0x281c2c,
    bgHex: 0x140e1c,
    densityScale: 0.90,
    sunHex: 0xffb8d4,
    sunIntensity: 3.2,
    hemiSkyHex: 0xffe2f0,
    hemiGroundHex: 0x382848,
    hemiIntensity: 0.96,
    waterTintHex: 0x181122,
    waterGlowHex: 0xe6b8ff,
  },
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/**
 * Full-featured WebGL2 3D Walkable Dream Engine with:
 * - Real-time planar reflective water (Reflector + world-space swell, rain ripples & dream sheen)
 * - Real GPU DepthTexture (`sceneTarget.depthTexture`) + inverse camera matrices for true 3D
 *   world-space organic-psychedelic shaders (depth waves, Kuwahara impasto, normal iridescence)
 * - Ping-pong HalfFloat temporal feedback buffers for silky organic memory afterimages
 * - Live interactive Split-Compare wipe (Clean 3D vs. Psychedelic Filter)
 */
export class DreamWalkEngine {
  private readonly container: HTMLElement;
  private readonly callbacks: DreamWalkCallbacks;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.08, 360);

  private readonly sun = new THREE.DirectionalLight(0xffbf76, 3.2);
  private readonly hemi = new THREE.HemisphereLight(0xf4ddc1, 0x3b2c2a, 0.72);
  private readonly fog = new THREE.FogExp2(0x1b1518, 0.022);

  private readonly water: Reflector;
  private readonly waterMat: THREE.ShaderMaterial;

  // 3-pass HDR pipeline: Scene+Depth -> Ping-Pong Post/Feedback -> Tonemapped Screen Blit
  private readonly supportsHalfFloat: boolean;
  private readonly sceneTarget: THREE.WebGLRenderTarget;
  private readonly fbTargets: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
  private leftTarget: THREE.WebGLRenderTarget | null = null;
  private leftFilterId: 'raw' | EerieFilterId = 'raw';
  private fbReadIdx = 0;
  private feedbackPrimed = false;
  private lastW = 0;
  private lastH = 0;
  private lastDpr = 0;
  private glideAngle = 0;
  private glideWeight = 0;

  private readonly postScene = new THREE.Scene();
  private readonly postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly postMat: THREE.ShaderMaterial;
  private readonly postGeo = new THREE.PlaneGeometry(2, 2);

  private readonly blitScene = new THREE.Scene();
  private readonly blitMat: THREE.ShaderMaterial;

  private rig: DreamWalkRig | null = null;
  private readonly atmosphereFx: DreamAtmosphereFxRig;
  private currentLayout: DreamLayoutMode = 'open_hub';
  private currentBiome: DreamBiomeId | null = null;
  private filterId: EerieFilterId = 'oneiric_mikoshi';
  private intensity01 = 0.82;
  private splitX = 0.0;
  private blendModeOn = false;
  private quadMatrixOn = false;
  private quadFilters: [EerieFilterId, EerieFilterId, EerieFilterId, EerieFilterId] = [
    'filmic_clean',
    'oneiric_mikoshi',
    'kintsugi_cyanotype',
    'liquid_mercury',
  ];
  private prismFold: DreamPrismFoldMode = 0;
  private loupeOn = false;
  private loupeRadius = 0.285;
  private readonly loupeTarget = new THREE.Vector2(0.5, 0.5);
  private readonly loupeSmooth = new THREE.Vector2(0.5, 0.5);
  private timeScale = 1.0;
  private worldTime = 0;
  private chromaDriftOn = false;
  private hueShiftDeg = 0;
  private lightMood: DreamLightMoodId = 'default';
  private moodCycleOn = false;
  private moodCycleTimer = 0;
  private readonly lightTarget = {
    fogColor: new THREE.Color(0x0b0e18),
    bgColor: new THREE.Color(0x070a12),
    sunColor: new THREE.Color(0xffdfa8),
    hemiSky: new THREE.Color(0x9bb8d8),
    hemiGround: new THREE.Color(0x281e24),
    waterTint: new THREE.Color(0x141b2c),
    waterGlow: new THREE.Color(0x243448),
    fogDensity: 0.02,
    sunIntensity: 2.2,
    hemiIntensity: 0.8,
  };
  private warmth01 = 0.9;
  private mirrorPruned = false;
  private robedFiguresVisible = true;
  private reducedMotion = false;
  private autoGlide = false;
  private touchWalkForward = false;
  private glideDir = -1;

  // Expanding 3D spherical Memory Pulse / Prune Fracture shockwave state
  private pulseAge = -1;
  private readonly pulseOrigin = new THREE.Vector3();
  private pulseCold = 0;

  // Breathing Vertigo Dream-Warp & Levitation Camera Rig mode
  private dreamWarpOn = false;
  private dreamWarpAmt = 0;
  private camRigMode: DreamCameraRigMode = 'eye';
  private curCamExtraY = 0;
  private curCamPitchBias = 0;

  // Walker state
  private posX = 0;
  private posZ = 0;
  private yaw = 0;
  private pitch = 0.04;
  private prevPosX = 0;
  private prevPosZ = 0;
  private prevYaw = 0;
  private prevPitch = 0;
  private motionEnergy = 0;
  private stride = 0;

  private readonly keys = new Set<string>();
  private dragging = false;
  private dragLastX = 0;
  private dragLastY = 0;
  private dragMovedPx = 0;
  private readonly raycaster = new THREE.Raycaster();
  private readonly waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  private readonly echoCooldowns = new Map<string, number>();
  private lastNearbyLandmarkId: string | null = null;

  private rafId = 0;
  private lastMs = 0;
  private elapsed = 0;
  private active = false;
  private disposed = false;

  private readonly onResizeBound = () => this.resize();
  private readonly onKeyDownBound = (e: KeyboardEvent) => this.handleKeyDown(e);
  private readonly onKeyUpBound = (e: KeyboardEvent) => this.handleKeyUp(e);
  private readonly onBlurBound = () => {
    this.keys.clear();
    this.dragging = false;
  };
  private readonly onPointerDownBound = (e: PointerEvent) => this.handlePointerDown(e);
  private readonly onPointerMoveBound = (e: PointerEvent) => this.handlePointerMove(e);
  private readonly onPointerUpBound = (e: PointerEvent) => {
    const wasDragging = this.dragging;
    this.dragging = false;
    if (wasDragging && this.active && this.dragMovedPx < 6) {
      this.triggerClickRipple(e);
    }
  };
  private readonly onWheelBound = (e: WheelEvent) => {
    if (!this.active || !this.loupeOn) return;
    e.preventDefault();
    this.loupeRadius = clamp(this.loupeRadius - Math.sign(e.deltaY) * 0.022, 0.16, 0.42);
    this.blitMat.uniforms.uLoupeRadius.value = this.loupeRadius;
  };

  constructor(container: HTMLElement, callbacks: DreamWalkCallbacks = {}) {
    this.container = container;
    this.callbacks = callbacks;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.domElement.className = 'vs-canvas vs-walk-canvas';
    this.renderer.domElement.style.cursor = 'grab';
    this.container.appendChild(this.renderer.domElement);

    this.scene.fog = this.fog;
    this.scene.add(this.sun, this.hemi);

    const gl = this.renderer.getContext();
    this.supportsHalfFloat = Boolean(
      gl.getExtension('EXT_color_buffer_half_float') || gl.getExtension('EXT_color_buffer_float')
    );
    const rtType = this.supportsHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType;

    // Real-time reflective water plane
    this.water = new Reflector(new THREE.PlaneGeometry(360, 360), {
      textureWidth: 768,
      textureHeight: 448,
      multisample: 0,
      shader: {
        uniforms: {
          color: { value: null },
          tDiffuse: { value: null },
          textureMatrix: { value: null },
          uTime: { value: 0 },
          uRain: { value: 0 },
          uWarmth: { value: this.warmth01 },
          uDreamSheen: { value: 0.7 },
          uWaterTint: { value: new THREE.Color(0.44, 0.56, 0.66) },
          uWaterGlow: { value: new THREE.Color(0.014, 0.024, 0.036) },
          uFogColor: { value: new THREE.Color(0x1b1518) },
          uFogDensity: { value: 0.022 },
          uPulseOrigin: { value: new THREE.Vector3() },
          uPulseRadius: { value: 0 },
          uPulseStrength: { value: 0 },
          uPulseCold: { value: 0 },
        },
        vertexShader: DREAM_WATER_VERTEX,
        fragmentShader: DREAM_WATER_FRAGMENT,
      },
    });
    if (!this.supportsHalfFloat) {
      this.water.getRenderTarget().texture.type = THREE.UnsignedByteType;
    }
    this.water.rotation.x = -Math.PI / 2;
    this.waterMat = this.water.material as THREE.ShaderMaterial;
    this.scene.add(this.water);

    this.atmosphereFx = createDreamAtmosphereFx();
    this.scene.add(this.atmosphereFx.root);

    // Pass 1 RenderTarget with real GPU DepthTexture (WebGL2: samples=0 required for DepthTexture)
    const depthTex = new THREE.DepthTexture(1280, 720);
    depthTex.type = THREE.UnsignedIntType;
    depthTex.format = THREE.DepthFormat;
    depthTex.minFilter = THREE.NearestFilter;
    depthTex.magFilter = THREE.NearestFilter;

    this.sceneTarget = new THREE.WebGLRenderTarget(1280, 720, {
      type: rtType,
      samples: 0,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthTexture: depthTex,
    });

    const mkFb = () =>
      new THREE.WebGLRenderTarget(1280, 720, {
        type: rtType,
        samples: 0,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
        stencilBuffer: false,
      });
    this.fbTargets = [mkFb(), mkFb()];

    // Pass 2: Linear HDR World-Space Depth + Temporal Feedback Psychedelic Filter
    this.postMat = new THREE.ShaderMaterial({
      uniforms: {
        uFrame: { value: this.sceneTarget.texture },
        uDepth: { value: this.sceneTarget.depthTexture },
        uPrevFrame: { value: this.fbTargets[0].texture },
        uTime: { value: 0 },
        uFilterMode: { value: FILTER_INDEX[this.filterId] },
        uIntensity: { value: this.intensity01 },
        uWarmth: { value: this.warmth01 },
        uApproach: { value: 0 },
        uBiomeMood: { value: 0 },
        uMotion: { value: 0 },
        uNear: { value: this.camera.near },
        uFar: { value: this.camera.far },
        uInvProjection: { value: new THREE.Matrix4() },
        uCameraWorld: { value: new THREE.Matrix4() },
        uCameraPos: { value: new THREE.Vector3() },
        uResolution: { value: new THREE.Vector2(1280, 720) },
        uPulseOrigin: { value: new THREE.Vector3() },
        uPulseRadius: { value: 0 },
        uPulseStrength: { value: 0 },
        uPulseCold: { value: 0 },
        uDreamWarp: { value: 0 },
      },
      vertexShader: EERIE_POST_VERTEX,
      fragmentShader: EERIE_POST_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });
    this.postScene.add(new THREE.Mesh(this.postGeo, this.postMat));

    // Pass 3: Screen Blit with ACES Filmic Tonemapping, 18fps Film Grain & Live Split Compare
    this.blitMat = new THREE.ShaderMaterial({
      uniforms: {
        uFiltered: { value: this.fbTargets[1].texture },
        uRawScene: { value: this.sceneTarget.texture },
        uTime: { value: 0 },
        uSplitX: { value: this.splitX },
        uBlendMode: { value: 0 },
        uLoupeOn: { value: 0 },
        uLoupeCenter: { value: new THREE.Vector2(0.5, 0.5) },
        uLoupeRadius: { value: 0.285 },
        uPrismFold: { value: 0 },
        uHueShift: { value: 0 },
        uAudioPulse: { value: 0 },
        uGrainAmt: { value: 0.028 },
        uApproach: { value: 0 },
        uResolution: { value: new THREE.Vector2(1280, 720) },
      },
      vertexShader: FEEDBACK_BLIT_VERTEX,
      fragmentShader: FEEDBACK_BLIT_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });
    this.blitScene.add(new THREE.Mesh(this.postGeo, this.blitMat));

    this.bindEvents();
    this.resize();
  }

  private resetFeedbackBuffers(): void {
    // Pass 2 reads the current scene until it has overwritten a full history frame.
    // Invalidating the read avoids allocating or clearing either target during a cut.
    this.feedbackPrimed = false;
  }

  loadScene(layout: DreamLayoutMode, biome: DreamBiomeId, preservePosition = false): void {
    if (this.disposed) return;
    const keepPose = preservePosition && this.rig !== null && this.currentLayout === layout;
    if (this.rig) {
      this.scene.remove(this.rig.root);
      this.rig.dispose();
      this.rig = null;
    }

    this.currentLayout = layout;
    this.currentBiome = biome;
    const rig = buildDreamWalkEnvironment(layout, biome);
    this.rig = rig;
    this.scene.add(rig.root);

    const fc = rig.fogConfig;
    this.fog.color.setHex(fc.color);
    this.fog.density = fc.density;
    this.scene.background = new THREE.Color(fc.background);
    this.sun.color.setHex(fc.sunColor);
    this.sun.intensity = fc.sunIntensity;
    this.sun.position.set(fc.sunPosition[0], fc.sunPosition[1], fc.sunPosition[2]);
    this.hemi.color.setHex(fc.hemiSky);
    this.hemi.groundColor.setHex(fc.hemiGround);
    this.hemi.intensity = fc.hemiIntensity;

    (this.waterMat.uniforms.uWaterTint.value as THREE.Color).copy(fc.waterTint);
    (this.waterMat.uniforms.uWaterGlow.value as THREE.Color).copy(fc.waterGlow);
    (this.waterMat.uniforms.uFogColor.value as THREE.Color).setHex(fc.color);
    this.waterMat.uniforms.uFogDensity.value = fc.density;
    this.waterMat.uniforms.uRain.value =
      biome === 'liminal_nocturne'
        ? 1.0
        : biome === 'twilight_mist'
          ? 0.35
          : biome === 'observatory_garden'
            ? 0.24
            : 0.0;
    this.postMat.uniforms.uBiomeMood.value = BIOME_MOOD_INDEX[biome];

    rig.setWarmth(this.warmth01);
    this.applyLightMoodToScene(true);
    rig.setMirrorPruned(this.mirrorPruned);
    rig.setRobedFiguresVisible?.(this.robedFiguresVisible);
    this.echoCooldowns.clear();

    if (keepPose) this.resetFeedbackBuffers();
    else this.resetPosition();
  }

  getLandmarks(): DreamLandmarkPoint[] {
    return this.rig?.landmarks ?? [];
  }

  resetPosition(): void {
    const spawn = this.rig?.landmarks.find((l) => l.id === 'spawn') ?? this.rig?.landmarks[0];
    if (spawn) {
      this.teleportToPoint(spawn);
    } else {
      this.posX = 0;
      this.posZ = this.currentLayout === 'open_hub' ? 0 : 40;
      this.yaw = 0;
      this.pitch = 0.04;
    }
    this.resetCameraHistory();
  }

  teleportTo(id: DreamLandmarkId): void {
    const lm = this.rig?.landmarks.find((l) => l.id === id);
    if (lm) {
      this.teleportToPoint(lm);
      this.resetCameraHistory();
    }
  }

  getPose(): { x: number; z: number; yaw: number; pitch: number } {
    return { x: this.posX, z: this.posZ, yaw: this.yaw, pitch: this.pitch };
  }

  setPose(x: number, z: number, yaw: number, pitch: number, resetFeedback = false): void {
    const clamped = this.clampWalkPosition(x, z);
    this.stride += Math.hypot(clamped.x - this.posX, clamped.z - this.posZ);
    this.posX = clamped.x;
    this.posZ = clamped.z;
    this.yaw = yaw;
    this.pitch = clamp(pitch, -0.95, 1.05);
    if (resetFeedback) this.resetCameraHistory();
  }

  private resetCameraHistory(): void {
    this.prevPosX = this.posX;
    this.prevPosZ = this.posZ;
    this.prevYaw = this.yaw;
    this.prevPitch = this.pitch;
    this.motionEnergy = 0;
    this.alignGlide();
    this.resetFeedbackBuffers();
  }

  private teleportToPoint(lm: DreamLandmarkPoint): void {
    this.posX = lm.position.x;
    this.posZ = lm.position.z;
    const dx = lm.lookAt.x - lm.position.x;
    const dz = lm.lookAt.z - lm.position.z;
    this.yaw = Math.atan2(-dx, -dz);
    const flatDist = Math.max(0.5, Math.hypot(dx, dz));
    const dy = lm.lookAt.y - (this.rig ? this.rig.getFloorElevation(this.posX, this.posZ) + 1.68 : 1.75);
    this.pitch = clamp(Math.atan2(dy, flatDist), -0.45, 0.45);
  }

  setFilter(id: EerieFilterId): void {
    this.filterId = id;
    const idx = FILTER_INDEX[id];
    this.postMat.uniforms.uFilterMode.value = idx;
    const isPsy = idx >= 2;
    this.waterMat.uniforms.uDreamSheen.value = isPsy ? this.intensity01 : 0.0;
    this.blitMat.uniforms.uGrainAmt.value = idx === 3 ? 0.022 : idx === 6 ? 0.026 : 0.030;
    this.resetFeedbackBuffers();
  }

  setIntensity(intensity01: number): void {
    this.intensity01 = clamp(intensity01, 0, 1);
    this.postMat.uniforms.uIntensity.value = this.intensity01;
    const isPsy = FILTER_INDEX[this.filterId] >= 2;
    this.waterMat.uniforms.uDreamSheen.value = isPsy ? this.intensity01 : 0.0;
  }

  setSplitCompare(splitX: number, blendMode = false): void {
    this.splitX = clamp(splitX, 0, 1);
    this.blendModeOn = blendMode;
    this.blitMat.uniforms.uSplitX.value = this.splitX;
    this.blitMat.uniforms.uBlendMode.value = blendMode ? 1.0 : 0.0;
  }

  setQuadMatrix(
    enabled: boolean,
    filters?: [EerieFilterId, EerieFilterId, EerieFilterId, EerieFilterId]
  ): void {
    this.quadMatrixOn = enabled;
    if (filters) this.quadFilters = [...filters];
    this.resetFeedbackBuffers();
  }

  isQuadMatrix(): boolean {
    return this.quadMatrixOn;
  }

  getQuadFilters(): [EerieFilterId, EerieFilterId, EerieFilterId, EerieFilterId] {
    return [...this.quadFilters];
  }

  setAtmosphereFx(mode: DreamAtmosphereFxId): void {
    if (!this.disposed) this.atmosphereFx.setMode(mode);
  }

  getAtmosphereFx(): DreamAtmosphereFxId {
    return this.atmosphereFx.getMode();
  }

  setPrismFold(mode: DreamPrismFoldMode): void {
    this.prismFold = mode;
    this.blitMat.uniforms.uPrismFold.value = mode;
  }

  getPrismFold(): DreamPrismFoldMode {
    return this.prismFold;
  }

  setChromaDrift(enabled: boolean): void {
    this.chromaDriftOn = enabled;
    if (!enabled) {
      this.blitMat.uniforms.uHueShift.value = (this.hueShiftDeg * Math.PI) / 180;
    }
  }

  isChromaDrift(): boolean {
    return this.chromaDriftOn;
  }

  setHueShift(deg: number): void {
    this.hueShiftDeg = ((deg % 360) + 360) % 360;
    if (!this.chromaDriftOn) {
      this.blitMat.uniforms.uHueShift.value = (this.hueShiftDeg * Math.PI) / 180;
    }
  }

  getHueShift(): number {
    return this.hueShiftDeg;
  }

  setSplitLeftFilter(id: 'raw' | EerieFilterId): void {
    if (this.disposed) return;
    this.leftFilterId = id;
    if (id !== 'raw' && !this.leftTarget) {
      const rtType = this.supportsHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType;
      this.leftTarget = new THREE.WebGLRenderTarget(
        this.sceneTarget.width,
        this.sceneTarget.height,
        {
          type: rtType,
          samples: 0,
          minFilter: THREE.LinearFilter,
          magFilter: THREE.LinearFilter,
          depthBuffer: false,
          stencilBuffer: false,
        }
      );
    }
  }

  setLightMood(mood: DreamLightMoodId, instant = false): void {
    if (this.disposed) return;
    this.lightMood = mood;
    this.applyLightMoodToScene(instant);
  }

  getLightMood(): DreamLightMoodId {
    return this.lightMood;
  }

  setMoodCycle(enabled: boolean): void {
    this.moodCycleOn = enabled;
    if (enabled) this.moodCycleTimer = 0;
  }

  isMoodCycle(): boolean {
    return this.moodCycleOn;
  }

  private applyLightMoodToScene(instant = false): void {
    if (!this.rig) return;
    const fc = this.rig.fogConfig;
    const lt = this.lightTarget;
    if (this.lightMood === 'default') {
      lt.fogColor.setHex(fc.color);
      lt.fogDensity = fc.density;
      lt.bgColor.setHex(fc.background);
      lt.sunColor.setHex(fc.sunColor);
      lt.sunIntensity = fc.sunIntensity;
      lt.hemiSky.setHex(fc.hemiSky);
      lt.hemiGround.setHex(fc.hemiGround);
      lt.hemiIntensity = fc.hemiIntensity;
      lt.waterTint.copy(fc.waterTint);
      lt.waterGlow.copy(fc.waterGlow);
    } else {
      const ov = LIGHT_MOOD_OVERRIDES[this.lightMood];
      lt.fogColor.setHex(ov.fogHex);
      lt.fogDensity = fc.density * ov.densityScale;
      lt.bgColor.setHex(ov.bgHex);
      lt.sunColor.setHex(ov.sunHex);
      lt.sunIntensity = ov.sunIntensity;
      lt.hemiSky.setHex(ov.hemiSkyHex);
      lt.hemiGround.setHex(ov.hemiGroundHex);
      lt.hemiIntensity = ov.hemiIntensity;
      lt.waterTint.setHex(ov.waterTintHex);
      lt.waterGlow.setHex(ov.waterGlowHex);
    }
    if (instant) {
      this.fog.color.copy(lt.fogColor);
      this.fog.density = lt.fogDensity;
      if (this.scene.background instanceof THREE.Color) {
        this.scene.background.copy(lt.bgColor);
      } else {
        this.scene.background = lt.bgColor.clone();
      }
      this.sun.color.copy(lt.sunColor);
      this.sun.intensity = lt.sunIntensity;
      this.hemi.color.copy(lt.hemiSky);
      this.hemi.groundColor.copy(lt.hemiGround);
      this.hemi.intensity = lt.hemiIntensity;
      (this.waterMat.uniforms.uWaterTint.value as THREE.Color).copy(lt.waterTint);
      (this.waterMat.uniforms.uWaterGlow.value as THREE.Color).copy(lt.waterGlow);
      (this.waterMat.uniforms.uFogColor.value as THREE.Color).copy(lt.fogColor);
      this.waterMat.uniforms.uFogDensity.value = lt.fogDensity;
    }
  }

  private stepLightMoodCrossfade(dt: number): void {
    if (!this.rig) return;
    if (this.moodCycleOn && !this.reducedMotion && this.timeScale > 0) {
      this.moodCycleTimer += dt * this.timeScale;
      if (this.moodCycleTimer >= 6.5) {
        this.moodCycleTimer -= 6.5;
        const order: readonly DreamLightMoodId[] = [
          'default',
          'opalescent_dawn',
          'golden_hour',
          'blood_eclipse',
          'ultraviolet_midnight',
          'glacial_cryo',
        ];
        const idx = order.indexOf(this.lightMood);
        this.lightMood = order[(idx + 1) % order.length];
        this.applyLightMoodToScene(false);
      }
    }
    const lt = this.lightTarget;
    const k = 1 - Math.exp(-3.4 * dt);
    this.fog.color.lerp(lt.fogColor, k);
    this.fog.density += (lt.fogDensity - this.fog.density) * k;
    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.lerp(lt.bgColor, k);
    }
    this.sun.color.lerp(lt.sunColor, k);
    this.sun.intensity += (lt.sunIntensity - this.sun.intensity) * k;
    this.hemi.color.lerp(lt.hemiSky, k);
    this.hemi.groundColor.lerp(lt.hemiGround, k);
    this.hemi.intensity += (lt.hemiIntensity - this.hemi.intensity) * k;
    (this.waterMat.uniforms.uWaterTint.value as THREE.Color).lerp(lt.waterTint, k);
    (this.waterMat.uniforms.uWaterGlow.value as THREE.Color).lerp(lt.waterGlow, k);
    (this.waterMat.uniforms.uFogColor.value as THREE.Color).copy(this.fog.color);
    this.waterMat.uniforms.uFogDensity.value = this.fog.density;
  }

  setWarmth(humanityPct: number): void {
    this.warmth01 = clamp(humanityPct / 100, 0, 1);
    this.postMat.uniforms.uWarmth.value = this.warmth01;
    this.waterMat.uniforms.uWarmth.value = this.warmth01;
    this.atmosphereFx.setWarmth(this.warmth01);
    this.rig?.setWarmth(this.warmth01);
    this.applyLightMoodToScene(true);
  }

  setMirrorPruned(pruned: boolean): void {
    this.mirrorPruned = pruned;
    this.rig?.setMirrorPruned(pruned);
  }

  setAutoGlide(enabled: boolean): void {
    if (enabled && !this.autoGlide) this.alignGlide();
    this.autoGlide = enabled;
  }

  private alignGlide(): void {
    // At the centre, start down the current sightline instead of turning round.
    this.glideAngle = Math.hypot(this.posX, this.posZ) < 0.1
      ? this.yaw + Math.PI : Math.atan2(this.posX, this.posZ);
  }

  isAutoGlide(): boolean {
    return this.autoGlide;
  }

  setTouchWalk(walking: boolean): void {
    this.touchWalkForward = walking;
  }

  setDreamWarp(enabled: boolean): void {
    this.dreamWarpOn = enabled;
  }

  isDreamWarp(): boolean {
    return this.dreamWarpOn;
  }

  setCameraRigMode(mode: DreamCameraRigMode): void {
    this.camRigMode = mode;
  }

  getCameraRigMode(): DreamCameraRigMode {
    return this.camRigMode;
  }

  setLoupeMode(enabled: boolean): void {
    this.loupeOn = enabled;
    this.blitMat.uniforms.uLoupeOn.value = enabled ? 1.0 : 0.0;
  }

  isLoupeMode(): boolean {
    return this.loupeOn;
  }

  setLoupeCenter(nx: number, ny: number): void {
    this.loupeTarget.set(clamp(nx, 0.08, 0.92), clamp(ny, 0.12, 0.88));
    this.loupeSmooth.copy(this.loupeTarget);
    (this.blitMat.uniforms.uLoupeCenter.value as THREE.Vector2).copy(this.loupeSmooth);
  }

  setTimeScale(scale: number): void {
    this.timeScale = clamp(scale, 0, 3);
  }

  setRobedFiguresVisible(visible: boolean): void {
    this.robedFiguresVisible = visible;
    this.rig?.setRobedFiguresVisible?.(visible);
  }

  isRobedFiguresVisible(): boolean {
    return this.robedFiguresVisible;
  }

  getTimeScale(): number {
    return this.timeScale;
  }

  triggerMemoryPulse(origin?: { x: number; y: number; z: number }, cold = false): void {
    this.pulseAge = 0;
    this.pulseCold = cold ? 1 : 0;
    if (origin) {
      this.pulseOrigin.set(origin.x, origin.y, origin.z);
    } else {
      this.pulseOrigin.copy(this.camera.position);
      this.pulseOrigin.y = Math.max(1.2, this.pulseOrigin.y);
    }
    (this.waterMat.uniforms.uPulseOrigin.value as THREE.Vector3).copy(this.pulseOrigin);
    (this.postMat.uniforms.uPulseOrigin.value as THREE.Vector3).copy(this.pulseOrigin);
    this.waterMat.uniforms.uPulseCold.value = this.pulseCold;
    this.postMat.uniforms.uPulseCold.value = this.pulseCold;
  }

  setActive(active: boolean): void {
    if (this.disposed || this.active === active) return;
    this.active = active;
    if (active) {
      this.resize();
      this.resetFeedbackBuffers();
      this.lastMs = performance.now();
      this.loop(this.lastMs);
    } else {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
      this.onBlurBound();
      this.touchWalkForward = false;
      this.renderer.domElement.style.cursor = 'grab';
    }
  }

  resize(force = false): void {
    if (this.disposed) return;
    if (!force && !this.active && this.lastW > 0) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (w === this.lastW && h === this.lastH && dpr === this.lastDpr) return;
    this.lastW = w;
    this.lastH = h;
    this.lastDpr = dpr;

    this.renderer.setDrawingBufferSize(w, h, dpr);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();

    // Proportional cap preserves exact pixel aspect ratio across ultrawide & portrait ratios
    const rawW = w * dpr;
    const rawH = h * dpr;
    const scale = Math.min(1, 1680 / Math.max(1, rawW), 980 / Math.max(1, rawH));
    const tw = Math.max(1, Math.round(rawW * scale));
    const th = Math.max(1, Math.round(rawH * scale));
    this.sceneTarget.setSize(tw, th);
    this.fbTargets[0].setSize(tw, th);
    this.fbTargets[1].setSize(tw, th);
    this.leftTarget?.setSize(tw, th);
    (this.postMat.uniforms.uResolution.value as THREE.Vector2).set(tw, th);
    (this.blitMat.uniforms.uResolution.value as THREE.Vector2).set(tw, th);
    this.resetFeedbackBuffers();
  }

  private bindEvents(): void {
    const el = this.renderer.domElement;
    el.addEventListener('pointerdown', this.onPointerDownBound);
    el.addEventListener('wheel', this.onWheelBound, { passive: false });
    window.addEventListener('pointermove', this.onPointerMoveBound);
    window.addEventListener('pointerup', this.onPointerUpBound);
    window.addEventListener('pointercancel', this.onPointerUpBound);
    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('keyup', this.onKeyUpBound);
    window.addEventListener('blur', this.onBlurBound);
    window.addEventListener('resize', this.onResizeBound);
  }

  private handlePointerDown(e: PointerEvent): void {
    if (!this.active || e.button !== 0) return;
    this.dragging = true;
    this.dragLastX = e.clientX;
    this.dragLastY = e.clientY;
    this.dragMovedPx = 0;
    this.renderer.domElement.style.cursor = 'grabbing';
  }

  private handlePointerMove(e: PointerEvent): void {
    if (!this.active) return;
    if (this.loupeOn) {
      const rect = this.renderer.domElement.getBoundingClientRect();
      if (rect.width > 1 && rect.height > 1) {
        this.loupeTarget.set(
          clamp((e.clientX - rect.left) / rect.width, 0.08, 0.92),
          clamp(1 - (e.clientY - rect.top) / rect.height, 0.12, 0.88)
        );
      }
    }
    if (!this.dragging) return;
    const dx = e.clientX - this.dragLastX;
    const dy = e.clientY - this.dragLastY;
    this.dragMovedPx += Math.hypot(dx, dy);
    this.dragLastX = e.clientX;
    this.dragLastY = e.clientY;
    this.yaw -= dx * 0.0042;
    this.pitch = clamp(this.pitch - dy * 0.0032, -0.95, 1.05);
  }

  private triggerClickRipple(e: PointerEvent): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hit = new THREE.Vector3();
    let origin: { x: number; y: number; z: number } | undefined;
    if (this.raycaster.ray.intersectPlane(this.waterPlane, hit)) {
      const delta = hit.clone().sub(this.camera.position);
      if (delta.length() > 26) {
        delta.setLength(26);
        hit.copy(this.camera.position).add(delta);
        hit.y = 0.2;
      }
      origin = { x: hit.x, y: 0.4, z: hit.z };
    }
    const cold = this.warmth01 < 0.45;
    this.triggerMemoryPulse(origin, cold);
    this.callbacks.onWaterPulse?.(cold);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (!this.active) return;
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'].includes(k)) {
      this.keys.add(k);
    }
  }

  private handleKeyUp(e: KeyboardEvent): void {
    this.keys.delete(e.key.toLowerCase());
  }

  private stepWalker(dt: number): void {
    const down = (...list: string[]) => (list.some((k) => this.keys.has(k)) ? 1 : 0);
    const turn = down('arrowleft') - down('arrowright');
    this.yaw += turn * dt * 1.48;

    const fwd = down('w', 'arrowup') - down('s', 'arrowdown') + (this.touchWalkForward ? 1 : 0);
    const side = down('d') - down('a');
    if (fwd === 0 && side === 0) {
      if (this.autoGlide && !this.reducedMotion) {
        this.stepAutoGlide(dt);
      }
      return;
    }

    const mag = Math.hypot(fwd, side);
    const speed = ((down('shift') ? 7.6 : 4.2) * dt) / mag;
    const nextX = this.posX + (side * Math.cos(this.yaw) - fwd * Math.sin(this.yaw)) * speed;
    const nextZ = this.posZ + (-side * Math.sin(this.yaw) - fwd * Math.cos(this.yaw)) * speed;

    const clamped = this.clampWalkPosition(nextX, nextZ);
    this.stride += Math.hypot(clamped.x - this.posX, clamped.z - this.posZ);
    this.posX = clamped.x;
    this.posZ = clamped.z;
    if (this.autoGlide) this.alignGlide();
  }

  private stepAutoGlide(dt: number): void {
    const b = this.rig?.walkBounds;
    if (!b) return;
    if (b.kind === 'corridor') {
      const lo = Math.max(b.minZ + 3.2, 4.5);
      const hi = Math.min(b.maxZ - 2.0, 42.0);
      let nextZ = this.posZ + this.glideDir * dt * 2.15;
      if (nextZ <= lo) {
        nextZ = lo;
        this.glideDir = 1;
      } else if (nextZ >= hi) {
        nextZ = hi;
        this.glideDir = -1;
      }
      const nextX = b.curveFn(nextZ);
      this.stride += Math.hypot(nextX - this.posX, nextZ - this.posZ);
      this.posX = nextX;
      this.posZ = nextZ;
      if (!this.dragging) {
        const lookZ = clamp(nextZ + this.glideDir * 7.5, 0, b.maxZ);
        const lookX = b.curveFn(lookZ);
        const targetYaw = Math.atan2(-(lookX - nextX), -(lookZ - nextZ)) + Math.sin(this.elapsed * 0.42) * 0.18;
        const diff = Math.atan2(Math.sin(targetYaw - this.yaw), Math.cos(targetYaw - this.yaw));
        this.yaw += diff * (1 - Math.exp(-2.2 * dt));
      }
      return;
    }
    // A four-petal rose. Only the narrow tips extend beyond the circular plaza,
    // straight down the four walkable arms and short of the threshold stairs.
    this.glideAngle += dt * 0.1;
    const sx = Math.sin(this.glideAngle), sz = Math.cos(this.glideAngle);
    const radius = 5.6 + 5.9 * Math.cos(2 * this.glideAngle) ** 10;
    const dx = sx * radius - this.posX, dz = sz * radius - this.posZ;
    const distance = Math.hypot(dx, dz);
    // Limit the approach speed even when joining from a distant shrine.
    const blend = Math.min(1 - Math.exp(-2 * dt), 2.4 * dt / Math.max(distance, 0.001));
    const next = this.clampWalkPosition(this.posX + dx * blend, this.posZ + dz * blend);
    this.stride += Math.hypot(next.x - this.posX, next.z - this.posZ);
    this.posX = next.x;
    this.posZ = next.z;
    if (this.dragging) return;

    this.aimHubGlide(dt, sx, sz, dx, dz);
  }

  private aimHubGlide(dt: number, sx: number, sz: number, dx: number, dz: number): void {
    // Crossfade the nearest sightlines through the diagonals. A little tangent
    // lead keeps the next turn in frame even when the mirror has been pruned.
    let lookX = sx * 0.25, lookZ = sz * 0.25, lookY = 0;
    // The eclipse in the ruins sky shader is centred at (.18, .345, -1).
    if (this.currentBiome === 'eclipse_ruins') {
      const lift = Math.max(0, (0.18 * sx - sz) / Math.hypot(0.18, 1)) ** 12;
      lookX += 0.18 * lift;
      lookY += 0.345 * lift;
      lookZ -= lift;
    }
    for (const lm of this.getLandmarks()) {
      if (lm.id === 'spawn' || (lm.id === 'mirror' && this.mirrorPruned)) continue;
      const { x, y, z } = lm.lookAt;
      const facing = Math.max(0, (sx * x + sz * z) / Math.max(0.01, Math.hypot(x, z)));
      const weight = facing ** 4 / Math.max(0.1, Math.hypot(x - this.posX, z - this.posZ));
      lookX += (x - this.posX) * weight;
      lookZ += (z - this.posZ) * weight;
      lookY += (y - 1.78) * weight;
    }
    const tangent = 0.22 / Math.max(Math.hypot(dx, dz), 0.25);
    const targetYaw = Math.atan2(-lookX - dx * tangent, -lookZ - dz * tangent);
    const diff = targetYaw - this.yaw;
    const ease = 1 - Math.exp(-1.35 * dt);
    this.yaw += clamp(Math.atan2(Math.sin(diff), Math.cos(diff)), -0.42, 0.42) * ease;
    const horizon = Math.atan2(lookY, Math.hypot(lookX, lookZ)) + 0.022 * Math.sin(this.elapsed * 0.36);
    this.pitch += (horizon - this.pitch) * ease;
  }

  private clampWalkPosition(x: number, z: number): { x: number; z: number } {
    const b = this.rig?.walkBounds;
    if (!b) return { x, z };
    if (b.kind === 'corridor') {
      // Keep >= 1.35m clearance from solid shrine / mirror / threshold planes (avoids 0.08 near-plane clipping)
      const safeMinZ = Math.max(b.minZ, 1.35);
      const cz = clamp(z, safeMinZ, b.maxZ);
      const centerX = b.curveFn(cz);
      const cx = clamp(x, centerX - b.halfWidth, centerX + b.halfWidth);
      return { x: cx, z: cz };
    }
    const safeMaxR = Math.max(8.5, b.maxRadius - 1.35);
    const dist = Math.hypot(x, z);
    if (dist <= b.plazaRadius) return { x, z };
    const inNS = Math.abs(x) <= b.armHalfWidth && Math.abs(z) <= safeMaxR;
    const inEW = Math.abs(z) <= b.armHalfWidth && Math.abs(x) <= safeMaxR;
    if (inNS || inEW) return { x, z };

    const pPlazaX = (x / Math.max(dist, 0.001)) * b.plazaRadius;
    const pPlazaZ = (z / Math.max(dist, 0.001)) * b.plazaRadius;
    const dPlaza = Math.hypot(x - pPlazaX, z - pPlazaZ);

    const pNsX = clamp(x, -b.armHalfWidth, b.armHalfWidth);
    const pNsZ = clamp(z, -safeMaxR, safeMaxR);
    const dNs = Math.hypot(x - pNsX, z - pNsZ);

    const pEwX = clamp(x, -safeMaxR, safeMaxR);
    const pEwZ = clamp(z, -b.armHalfWidth, b.armHalfWidth);
    const dEw = Math.hypot(x - pEwX, z - pEwZ);

    if (dPlaza <= dNs && dPlaza <= dEw) return { x: pPlazaX, z: pPlazaZ };
    return dNs <= dEw ? { x: pNsX, z: pNsZ } : { x: pEwX, z: pEwZ };
  }

  private checkEchoesAndLandmarks(): number {
    if (!this.rig) return 0;
    const camPos = this.camera.position;

    for (const echo of this.rig.echoes) {
      const dist = Math.hypot(camPos.x - echo.position.x, camPos.z - echo.position.z);
      if (dist <= echo.radius) {
        const lastAt = this.echoCooldowns.get(echo.id) ?? -99;
        if (this.elapsed - lastAt > 9.0) {
          this.echoCooldowns.set(echo.id, this.elapsed);
          this.callbacks.onEchoTriggered?.(echo);
        }
      }
    }

    let closest: DreamLandmarkPoint | null = null;
    let closestDist = Infinity;
    for (const lm of this.rig.landmarks) {
      if (lm.id === 'spawn') continue;
      if (lm.id === 'mirror' && this.mirrorPruned) continue;
      const d = Math.hypot(camPos.x - lm.lookAt.x, camPos.z - lm.lookAt.z);
      if (d < closestDist) {
        closestDist = d;
        closest = lm;
      }
    }

    const nearId = closest && closestDist < 6.5 ? closest.id : null;
    if (nearId !== this.lastNearbyLandmarkId) {
      this.lastNearbyLandmarkId = nearId;
      this.callbacks.onLandmarkProximity?.(nearId ? closest : null, closestDist);
    }
    return closest ? clamp((6.8 - closestDist) / 4.2, 0, 1) : 0;
  }

  private loop = (nowMs: number): void => {
    if (!this.active || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.08, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    this.elapsed += dt;
    this.worldTime += dt * this.timeScale;
    if (this.loupeOn) {
      this.loupeSmooth.lerp(this.loupeTarget, 1 - Math.exp(-12 * dt));
      (this.blitMat.uniforms.uLoupeCenter.value as THREE.Vector2).copy(this.loupeSmooth);
    }

    if (!this.dragging) {
      this.renderer.domElement.style.cursor = 'grab';
    }

    this.stepWalker(dt);
    this.stepLightMoodCrossfade(dt);

    // Track smoothed camera motion energy for temporal dream trails
    const posDelta = Math.hypot(this.posX - this.prevPosX, this.posZ - this.prevPosZ);
    const rotDelta = Math.hypot(this.yaw - this.prevYaw, this.pitch - this.prevPitch);
    const rawMotion = clamp((posDelta * 1.4 + rotDelta * 3.8) / Math.max(dt, 0.016) * 0.14, 0, 1);
    this.motionEnergy += (rawMotion - this.motionEnergy) * (1 - Math.exp(-6.0 * dt));
    this.prevPosX = this.posX;
    this.prevPosZ = this.posZ;
    this.prevYaw = this.yaw;
    this.prevPitch = this.pitch;

    const floorY = this.rig ? this.rig.getFloorElevation(this.posX, this.posZ) : 0.12;
    const targetWarp = this.dreamWarpOn && !this.reducedMotion ? 1 : 0;
    this.dreamWarpAmt += (targetWarp - this.dreamWarpAmt) * (1 - Math.exp(-2.8 * dt));
    this.postMat.uniforms.uDreamWarp.value = this.dreamWarpAmt;

    const desiredFov = 58 + (this.dreamWarpAmt > 0.002 ? Math.sin(this.elapsed * 0.34) * 2.2 * this.dreamWarpAmt : 0);
    if (Math.abs(this.camera.fov - desiredFov) > 0.01) {
      this.camera.fov = desiredFov;
      this.camera.updateProjectionMatrix();
    }
    const glide = this.autoGlide && !this.reducedMotion ? 1 : 0;
    this.glideWeight += (glide - this.glideWeight) * (1 - Math.exp(-1.6 * dt));
    const warpRoll = this.dreamWarpAmt > 0.002
      ? (Math.sin(this.elapsed * 0.28) * 0.026 + Math.cos(this.elapsed * 0.47) * 0.011) * this.dreamWarpAmt
      : 0;
    const roll = warpRoll + this.glideWeight * 0.009 * Math.sin(this.elapsed * 0.29);
    const targetExtraY =
      this.camRigMode === 'aerial' ? 8.6 : this.camRigMode === 'levitate' ? 2.85 : 0;
    const targetPitchBias =
      this.camRigMode === 'aerial' ? -0.34 : this.camRigMode === 'levitate' ? -0.14 : 0;
    const camEase = 1 - Math.exp(-2.4 * dt);
    this.curCamExtraY += (targetExtraY - this.curCamExtraY) * camEase;
    this.curCamPitchBias += (targetPitchBias - this.curCamPitchBias) * camEase;

    const breath = THREE.MathUtils.lerp(
      Math.sin(this.elapsed * 0.62) * 0.24, Math.sin(this.elapsed * 0.24) * 0.6, this.glideWeight
    );
    const levitate =
      this.dreamWarpAmt * (0.12 + 0.06 * Math.sin(this.elapsed * 0.55)) +
      (this.reducedMotion ? 0 : breath * THREE.MathUtils.smoothstep(this.curCamExtraY, 0.2, 1.2));
    const bob =
      this.reducedMotion || this.curCamExtraY > 1.2
        ? 0
        : 0.032 * Math.sin(this.stride * 4.1) + 0.012 * Math.sin(this.elapsed * 1.2);
    this.camera.position.set(this.posX, floorY + 1.66 + this.curCamExtraY + bob + levitate, this.posZ);
    this.camera.rotation.set(clamp(this.pitch + this.curCamPitchBias, -1.08, 1.05), this.yaw, roll, 'YXZ');
    this.camera.updateMatrixWorld(true);

    const approach = this.checkEchoesAndLandmarks();
    if (!this.active || this.disposed) return;
    const frozen = this.reducedMotion || this.timeScale === 0;
    this.rig?.update(this.worldTime, this.camera.position, frozen);
    this.atmosphereFx.update(this.worldTime, this.camera.position, frozen);
    this.waterMat.uniforms.uTime.value = this.worldTime;

    // Step active 3D Memory Pulse shockwave (0 -> 58m over 3.2s)
    if (this.pulseAge >= 0) {
      this.pulseAge += dt;
      const dur = 3.2;
      if (this.pulseAge >= dur) {
        this.pulseAge = -1;
        this.waterMat.uniforms.uPulseStrength.value = 0;
        this.postMat.uniforms.uPulseStrength.value = 0;
      } else {
        const p = this.pulseAge / dur;
        const radius = 1.2 + Math.pow(p, 0.78) * 58.0;
        const env = Math.sin(Math.min(1, p / 0.14) * (Math.PI * 0.5)) * Math.pow(1 - p, 1.35);
        this.waterMat.uniforms.uPulseRadius.value = radius;
        this.waterMat.uniforms.uPulseStrength.value = env;
        this.postMat.uniforms.uPulseRadius.value = radius;
        this.postMat.uniforms.uPulseStrength.value = env;
      }
    }

    // Pass 1: Render 3D scene + DepthTexture
    this.renderer.setRenderTarget(this.sceneTarget);
    this.renderer.render(this.scene, this.camera);

    // Pass 2: World-space depth + temporal persistence psychedelic filter
    // On RGBA8 fallback GPUs lacking float render targets, skip signed-float history alpha reads cleanly.
    const readFb = this.fbTargets[this.fbReadIdx];
    const writeFb = this.fbTargets[1 - this.fbReadIdx];
    this.postMat.uniforms.uTime.value = this.worldTime;
    this.postMat.uniforms.uApproach.value = approach;
    this.postMat.uniforms.uMotion.value = this.motionEnergy;
    (this.postMat.uniforms.uInvProjection.value as THREE.Matrix4).copy(this.camera.projectionMatrixInverse);
    (this.postMat.uniforms.uCameraWorld.value as THREE.Matrix4).copy(this.camera.matrixWorld);
    (this.postMat.uniforms.uCameraPos.value as THREE.Vector3).copy(this.camera.position);

    let leftTex: THREE.Texture = this.sceneTarget.texture;
    if (this.quadMatrixOn) {
      // Zero-extra-pixel-cost 4-Up Quad Matrix: 4 half-res viewports = 1x full pixel fill (60 FPS!)
      const tw = writeFb.width;
      const th = writeFb.height;
      const hw = Math.max(1, Math.floor(tw / 2));
      const hh = Math.max(1, Math.floor(th / 2));
      const rw = Math.max(1, tw - hw);
      const rh = Math.max(1, th - hh);
      const resUniform = this.postMat.uniforms.uResolution.value as THREE.Vector2;
      const prevResX = resUniform.x;
      const prevResY = resUniform.y;
      const quads: Array<[number, number, number, number, EerieFilterId]> = [
        [0, hh, hw, rh, this.quadFilters[0]], // Top-Left
        [hw, hh, rw, rh, this.quadFilters[1]], // Top-Right
        [0, 0, hw, hh, this.quadFilters[2]], // Bottom-Left
        [hw, 0, rw, hh, this.quadFilters[3]], // Bottom-Right
      ];
      this.postMat.uniforms.uPrevFrame.value = this.sceneTarget.texture;
      writeFb.scissorTest = true;
      for (const [qx, qy, qw, qh, fid] of quads) {
        this.postMat.uniforms.uFilterMode.value = FILTER_INDEX[fid];
        resUniform.set(qw, qh);
        writeFb.viewport.set(qx, qy, qw, qh);
        writeFb.scissor.set(qx, qy, qw, qh);
        this.renderer.setRenderTarget(writeFb);
        this.renderer.render(this.postScene, this.postCam);
      }
      writeFb.scissorTest = false;
      writeFb.viewport.set(0, 0, tw, th);
      writeFb.scissor.set(0, 0, tw, th);
      resUniform.set(prevResX, prevResY);
      this.postMat.uniforms.uFilterMode.value = FILTER_INDEX[this.filterId];
      this.feedbackPrimed = false;
    } else {
      this.postMat.uniforms.uPrevFrame.value =
        this.supportsHalfFloat && this.feedbackPrimed ? readFb.texture : this.sceneTarget.texture;
      this.renderer.setRenderTarget(writeFb);
      this.renderer.render(this.postScene, this.postCam);
      this.feedbackPrimed = true;
      this.fbReadIdx = 1 - this.fbReadIdx;

      // Optional Pass 2b: Head-to-head Split Compare, Magic Loupe, OR Full-Frame Alchemy Blend
      if ((this.splitX > 0.005 || this.blendModeOn || this.loupeOn) && this.leftFilterId !== 'raw' && this.leftTarget) {
        this.postMat.uniforms.uFilterMode.value = FILTER_INDEX[this.leftFilterId];
        this.postMat.uniforms.uPrevFrame.value = this.sceneTarget.texture;
        this.renderer.setRenderTarget(this.leftTarget);
        this.renderer.render(this.postScene, this.postCam);
        this.postMat.uniforms.uFilterMode.value = FILTER_INDEX[this.filterId];
        leftTex = this.leftTarget.texture;
      }
    }

    // Pass 3: Screen blit with tonemapping, grain, hue drift, audio synesthesia & optional split-compare wipe
    const audioEnergy = this.callbacks.getAudioEnergy ? this.callbacks.getAudioEnergy() : 0;
    if (!this.active || this.disposed) return;
    const baseHueRad = (this.hueShiftDeg * Math.PI) / 180;
    this.blitMat.uniforms.uHueShift.value =
      this.chromaDriftOn && !this.reducedMotion ? baseHueRad + this.elapsed * 0.165 : baseHueRad;
    this.blitMat.uniforms.uAudioPulse.value = audioEnergy;
    this.blitMat.uniforms.uFiltered.value = writeFb.texture;
    this.blitMat.uniforms.uRawScene.value = leftTex;
    this.blitMat.uniforms.uTime.value = this.elapsed;
    this.blitMat.uniforms.uApproach.value = approach;
    if (this.quadMatrixOn) {
      this.blitMat.uniforms.uSplitX.value = 0;
      this.blitMat.uniforms.uBlendMode.value = 0;
      this.blitMat.uniforms.uLoupeOn.value = 0;
    }

    this.renderer.setRenderTarget(null);
    this.renderer.render(this.blitScene, this.postCam);
    if (this.quadMatrixOn) {
      this.blitMat.uniforms.uSplitX.value = this.splitX;
      this.blitMat.uniforms.uBlendMode.value = this.blendModeOn ? 1.0 : 0.0;
      this.blitMat.uniforms.uLoupeOn.value = this.loupeOn ? 1.0 : 0.0;
    }
  };

  captureSnapshotDataUrl(): string | null {
    if (this.disposed || !this.active) return null;
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.blitScene, this.postCam);
    return this.renderer.domElement.toDataURL('image/png');
  }

  dispose(): void {
    if (this.disposed) return;
    this.setActive(false);
    this.disposed = true;
    const el = this.renderer.domElement;
    el.removeEventListener('pointerdown', this.onPointerDownBound);
    el.removeEventListener('wheel', this.onWheelBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    window.removeEventListener('pointercancel', this.onPointerUpBound);
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    window.removeEventListener('blur', this.onBlurBound);
    window.removeEventListener('resize', this.onResizeBound);

    if (this.rig) {
      this.scene.remove(this.rig.root);
      this.rig.dispose();
      this.rig = null;
    }
    this.scene.remove(this.atmosphereFx.root);
    this.atmosphereFx.dispose();
    this.water.geometry.dispose();
    this.water.dispose(); // Reflector owns its material and reflection target.
    this.sceneTarget.dispose();
    this.fbTargets[0].dispose();
    this.fbTargets[1].dispose();
    this.leftTarget?.dispose();
    this.leftTarget = null;
    this.postGeo.dispose();
    this.postMat.dispose();
    this.blitMat.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    el.remove();
  }
}
