import { defaultDreamPersonaId, dreamWorld as dreamWorldRaw } from '../../content';

// ---------------------------------------------------------------------------
// Public Contracts (shared with UIController & DevHarness)
// ---------------------------------------------------------------------------

export interface DreamFlashEvent {
  id: string;
  title: string;
  sensoryTag: string;
  whisper: string;
}

export interface DreamWorldConfig {
  shift: number;
  humanity: number;
  anomalyBleed: number;
  activePersonaId: string;
  cachedPersonaIds: string[];
  prunedPersonas: string[];
  visitedRoomsThisShift: string[];
  requiredRoomsBeforeWake?: number;
}

export interface DreamWorldCallbacks {
  onEnterPersona: (personaId: string, originNorm: { x: number; y: number }) => void;
  onMemoryFlash: (flash: DreamFlashEvent) => void;
  onAudioCue: (cue: 'dream_flash' | 'dream_wipe' | 'dream_hover', intensity?: number) => void;
  onWakeThreshold?: () => void;
  onFirstExplore?: () => void;
}

// ---------------------------------------------------------------------------
// Content Schema & Asset Loading
// ---------------------------------------------------------------------------

type SurfaceKind = 'rain_glass' | 'damp_plaster' | 'worn_wood' | 'fogged_mirror';

interface DreamFlashContent {
  id: string;
  title: string;
  sensoryTag: string;
  whisper: string;
  imageKey: string;
  audioCue?: string;
}

interface PersonaRoomContent {
  roomLabel: string;
  objectCue: string;
  imageKey: string;
  surfaceKind: SurfaceKind;
}

interface DreamWorldContent {
  memoryFlashes: DreamFlashContent[];
  personaRooms: Record<string, PersonaRoomContent>;
  uiCopy: {
    cloudEyebrow: string;
    exploreHint: string;
    enterSurfacePrompt: string;
    fastPassHint: string;
    cryoLabel: string;
    wakeThresholdLabel?: string;
    wakeThresholdCue?: string;
    roomVisitedTag?: string;
    returnCloudCta?: string;
  };
}

const CONTENT = dreamWorldRaw as unknown as DreamWorldContent;

const CHAR_ASSET_URLS = import.meta.glob('../../assets/characters/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function resolveCharacterUrl(imageKey: string): string | null {
  if (!imageKey) return null;
  const target = `/${imageKey}.webp`;
  for (const [globPath, url] of Object.entries(CHAR_ASSET_URLS)) {
    if (globPath.endsWith(target) || globPath.endsWith(`${imageKey}.webp`)) {
      return url;
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Math, Deterministic PRNG & Locked Twilight-Indigo Palette
// ---------------------------------------------------------------------------

interface Rgb {
  r: number;
  g: number;
  b: number;
}

const TWILIGHT = {
  voidTop: { r: 7, g: 9, b: 18 } as Rgb,
  voidMid: { r: 16, g: 23, b: 41 } as Rgb,
  voidBot: { r: 5, g: 7, b: 14 } as Rgb,
  cloudDeep: { r: 24, g: 27, b: 54 } as Rgb,
  cloudMid: { r: 46, g: 52, b: 88 } as Rgb,
  cloudSilver: { r: 126, g: 138, b: 178 } as Rgb,
  mistTint: { r: 34, g: 40, b: 68 } as Rgb,
  warmOchre: { r: 228, g: 168, b: 110 } as Rgb,
  warmCream: { r: 242, g: 226, b: 204 } as Rgb,
  ashCool: { r: 122, g: 130, b: 144 } as Rgb,
  ashDark: { r: 18, g: 22, b: 30 } as Rgb,
  lunarIce: { r: 200, g: 226, b: 246 } as Rgb,
};

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1), 0, 1);
  return t * t * (3 - 2 * t);
}

function wrapPos(v: number, span: number): number {
  const m = v % span;
  return m < 0 ? m + span : m;
}

function wrapDelta(delta: number, span: number): number {
  const half = span * 0.5;
  let d = (((delta + half) % span) + span) % span - half;
  if (d < -half) d += span;
  return d;
}

function mixRgb(a: Rgb, b: Rgb, t: number): Rgb {
  const k = clamp(t, 0, 1);
  return {
    r: Math.round(a.r + (b.r - a.r) * k),
    g: Math.round(a.g + (b.g - a.g) * k),
    b: Math.round(a.b + (b.b - a.b) * k),
  };
}

function rgba(c: Rgb, a: number): string {
  return `rgba(${c.r},${c.g},${c.b},${clamp(a, 0, 1).toFixed(3)})`;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  anchorX = 0.37,
  anchorY = 0.46
): void {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (iw <= 0 || ih <= 0 || w <= 0 || h <= 0) return;
  const targetRatio = w / h;
  const imgRatio = iw / ih;
  let sx = 0;
  let sy = 0;
  let sw = iw;
  let sh = ih;
  if (imgRatio > targetRatio) {
    sw = ih * targetRatio;
    sx = clamp((iw - sw) * anchorX, 0, Math.max(0, iw - sw));
  } else {
    sh = iw / targetRatio;
    sy = clamp((ih - sh) * anchorY, 0, Math.max(0, ih - sh));
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

// ---------------------------------------------------------------------------
// Pre-Baked Offscreen Volumetric Cloud Stamps & Tactile Material Textures
// ---------------------------------------------------------------------------

interface VolumetricStampBank {
  deep: HTMLCanvasElement;
  mid: HTMLCanvasElement;
  warm: HTMLCanvasElement;
  wisp: HTMLCanvasElement;
  ash: HTMLCanvasElement;
  surfaces: Record<SurfaceKind, HTMLCanvasElement>;
}

let sharedStamps: VolumetricStampBank | null = null;

function buildCloudPuff(size: number, primary: Rgb, secondary: Rgb, seed: number, elongated: boolean): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;

  const rand = mulberry32(seed);
  const cx = size * 0.5;
  const cy = size * 0.5;
  const lobes = elongated ? 14 : 18;
  for (let i = 0; i < lobes; i++) {
    const t = i / lobes;
    const ang = rand() * Math.PI * 2;
    const dist = (0.04 + rand() * 0.27) * size;
    const lx = cx + Math.cos(ang) * dist * (elongated ? 1.34 : 1.0);
    const ly = cy + Math.sin(ang) * dist * (elongated ? 0.52 : 0.88);
    const r = size * (elongated ? 0.16 + rand() * 0.2 : 0.18 + rand() * 0.25);
    const col = mixRgb(primary, secondary, t * 0.65 + rand() * 0.25);
    const alpha = elongated ? 0.08 + rand() * 0.09 : 0.085 + rand() * 0.11;

    const grad = g.createRadialGradient(lx, ly, r * 0.06, lx, ly, r);
    grad.addColorStop(0, rgba(col, alpha));
    grad.addColorStop(0.56, rgba(col, alpha * 0.45));
    grad.addColorStop(1, rgba(col, 0));
    g.fillStyle = grad;
    g.beginPath();
    g.arc(lx, ly, r, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

function buildSurfaceStamp(kind: SurfaceKind, seed: number): HTMLCanvasElement {
  const size = 192;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;
  const rand = mulberry32(seed);

  if (kind === 'rain_glass') {
    g.fillStyle = 'rgba(26, 33, 56, 0.55)';
    g.fillRect(0, 0, size, size);
    g.strokeStyle = 'rgba(204, 218, 240, 0.14)';
    g.lineWidth = 1;
    for (let i = 0; i < 36; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 18 + rand() * 38;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x - len * 0.12, y + len);
      g.stroke();
    }
    for (let i = 0; i < 42; i++) {
      g.fillStyle = `rgba(225, 232, 248, ${(0.08 + rand() * 0.14).toFixed(3)})`;
      g.beginPath();
      g.arc(rand() * size, rand() * size, 1 + rand() * 2.2, 0, Math.PI * 2);
      g.fill();
    }
  } else if (kind === 'damp_plaster') {
    g.fillStyle = 'rgba(34, 34, 48, 0.58)';
    g.fillRect(0, 0, size, size);
    for (let i = 0; i < 24; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 14 + rand() * 32;
      const grad = g.createRadialGradient(x, y, 2, x, y, r);
      const warm = rand() > 0.5;
      grad.addColorStop(0, warm ? 'rgba(182, 148, 114, 0.11)' : 'rgba(18, 22, 36, 0.18)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    for (let i = 0; i < 180; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(240, 224, 200, 0.045)' : 'rgba(8, 10, 18, 0.06)';
      g.fillRect(rand() * size, rand() * size, 2, 2);
    }
  } else if (kind === 'worn_wood') {
    g.fillStyle = 'rgba(38, 28, 24, 0.62)';
    g.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 3) {
      const wave = Math.sin(y * 0.09) * 6;
      g.strokeStyle = y % 6 === 0 ? 'rgba(218, 168, 114, 0.09)' : 'rgba(16, 12, 12, 0.14)';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(0, y);
      g.quadraticCurveTo(size * 0.5, y + wave, size, y);
      g.stroke();
    }
    // Faint warm mug ring impression
    g.strokeStyle = 'rgba(232, 186, 130, 0.14)';
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(size * 0.62, size * 0.54, 22, 0, Math.PI * 2);
    g.stroke();
  } else {
    // fogged_mirror
    g.fillStyle = 'rgba(36, 42, 62, 0.58)';
    g.fillRect(0, 0, size, size);
    const sheen = g.createLinearGradient(0, 0, size, size);
    sheen.addColorStop(0, 'rgba(210, 220, 242, 0.14)');
    sheen.addColorStop(0.5, 'rgba(165, 178, 210, 0.04)');
    sheen.addColorStop(1, 'rgba(220, 198, 174, 0.12)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, size, size);
    g.strokeStyle = 'rgba(225, 232, 245, 0.09)';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(size * 0.5, size * 0.55, 42, -2.5, -0.5);
    g.stroke();
  }

  // Feather edges smoothly into organic surface cloud so zero rectangular edges ever appear
  g.globalCompositeOperation = 'destination-in';
  const mask = g.createRadialGradient(size * 0.5, size * 0.5, size * 0.12, size * 0.5, size * 0.5, size * 0.49);
  mask.addColorStop(0, 'rgba(255,255,255,1)');
  mask.addColorStop(0.58, 'rgba(255,255,255,0.72)');
  mask.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = mask;
  g.fillRect(0, 0, size, size);
  g.globalCompositeOperation = 'source-over';
  return c;
}

function getSharedStamps(): VolumetricStampBank | null {
  if (typeof document === 'undefined') return null;
  if (sharedStamps) return sharedStamps;
  sharedStamps = {
    deep: buildCloudPuff(192, TWILIGHT.cloudDeep, TWILIGHT.cloudMid, 9101, false),
    mid: buildCloudPuff(192, TWILIGHT.cloudMid, TWILIGHT.cloudSilver, 9111, false),
    warm: buildCloudPuff(192, TWILIGHT.warmOchre, TWILIGHT.warmCream, 9123, false),
    wisp: buildCloudPuff(192, TWILIGHT.cloudSilver, TWILIGHT.warmCream, 9137, true),
    ash: buildCloudPuff(192, TWILIGHT.ashDark, TWILIGHT.ashCool, 9151, false),
    surfaces: {
      rain_glass: buildSurfaceStamp('rain_glass', 9201),
      damp_plaster: buildSurfaceStamp('damp_plaster', 9202),
      worn_wood: buildSurfaceStamp('worn_wood', 9203),
      fogged_mirror: buildSurfaceStamp('fogged_mirror', 9204),
    },
  };
  return sharedStamps;
}

// ---------------------------------------------------------------------------
// Internal Scene Data Structures
// ---------------------------------------------------------------------------

interface CloudPuff {
  wx: number;
  wy: number;
  depth: number;
  radius: number;
  rot: number;
  rotSpeed: number;
  driftVx: number;
  driftVy: number;
  kind: 'deep' | 'mid' | 'warm' | 'wisp';
  baseAlpha: number;
  phase: number;
}

interface AcousticRipple {
  active: boolean;
  wx: number;
  wy: number;
  age: number;
  maxAge: number;
  maxRadius: number;
  strength: number;
  warm: boolean;
}

interface RainBead {
  u: number;
  v: number;
  speed: number;
  size: number;
  wobble: number;
}

interface AmbientSurfaceEcho {
  wx: number;
  wy: number;
  surfaceKind: SurfaceKind;
  radius: number;
  phase: number;
}

interface PersonaRoomNode {
  personaId: string;
  isPrimary: boolean;
  isPruned: boolean;
  isVisited: boolean;
  roomLabel: string;
  objectCue: string;
  imageKey: string;
  surfaceKind: SurfaceKind;
  wx: number;
  wy: number;
  clarity: number;
  phase: number;
}

interface FlashPocketNode {
  flash: DreamFlashContent;
  wx: number;
  wy: number;
  dwell: number;
  cooldownUntil: number;
  phase: number;
}

interface ActiveGhostVignette {
  flash: DreamFlashContent;
  startedAt: number;
  duration: number;
  wx: number;
  wy: number;
}

interface CrackBranch {
  edge: number;
  pos: number;
  angle: number;
  length: number;
  splits: Array<{ t: number; da: number; len: number }>;
}

function buildCrackBranches(seed: number, count: number): CrackBranch[] {
  const rand = mulberry32(seed);
  const branches: CrackBranch[] = [];
  for (let i = 0; i < count; i++) {
    const edge = i % 4;
    const pos = 0.08 + rand() * 0.84;
    const baseAngle =
      edge === 0 ? Math.PI * 0.5 : edge === 1 ? Math.PI : edge === 2 ? -Math.PI * 0.5 : 0;
    const angle = baseAngle + (rand() - 0.5) * 0.68;
    const length = 0.1 + rand() * 0.22;
    const splits: Array<{ t: number; da: number; len: number }> = [];
    const sc = 2 + Math.floor(rand() * 3);
    for (let s = 0; s < sc; s++) {
      splits.push({
        t: 0.25 + (s / sc) * 0.55 + rand() * 0.1,
        da: (rand() > 0.5 ? 1 : -1) * (0.4 + rand() * 0.45),
        len: 0.34 + rand() * 0.34,
      });
    }
    branches.push({ edge, pos, angle, length, splits });
  }
  return branches;
}

// Primary room offsets per shift (generous ~740-780px from origin so frame 1 opens in quiet mist!)
const PRIMARY_SHIFT_OFFSETS: ReadonlyArray<[number, number]> = [
  [735, -175],
  [-745, -155],
  [715, 215],
  [-725, 205],
  [755, -135],
  [-740, -185],
];

// Secondary cached rooms (>= 1180px apart from primary and each other across all 6 shifts inside 3200x2000 expanse)
const SECONDARY_OUTER_SLOTS: ReadonlyArray<[number, number]> = [
  [-1280, -780],
  [-1280, 780],
  [1360, 820],
  [1360, -820],
  [-1360, 820],
  [-1360, -820],
  [40, 860],
  [-40, -860],
];

// Loosely scattered Memory Flash corridors (>= 560px apart, inviting drift along the way)
const FLASH_CORRIDOR_SLOTS: ReadonlyArray<[number, number]> = [
  [355, -75],
  [-455, -245],
  [275, 485],
  [-565, 365],
  [1060, 215],
  [185, -645],
];

// Quiet ambient material echoes floating in open fog stretches
const AMBIENT_SURFACE_SLOTS: ReadonlyArray<{ wx: number; wy: number; kind: SurfaceKind; r: number }> = [
  { wx: -185, wy: 165, kind: 'rain_glass', r: 145 },
  { wx: 445, wy: -420, kind: 'damp_plaster', r: 155 },
  { wx: -690, wy: -35, kind: 'fogged_mirror', r: 150 },
  { wx: 15, wy: 515, kind: 'worn_wood', r: 160 },
];

// ---------------------------------------------------------------------------
// DreamWorldScene — In-Game Loose Twilight Cloud & Surfaces Exploration
// ---------------------------------------------------------------------------

export class DreamWorldScene {
  private readonly container: HTMLElement;
  private readonly callbacks: DreamWorldCallbacks;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly imageCache = new Map<string, HTMLImageElement>();
  private readonly cracks = buildCrackBranches(9402, 14);

  // Offscreen cloud-feathered vignette scratch buffers + condensation wipe buffer
  private featherCanvas: HTMLCanvasElement | null = null;
  private featherCtx: CanvasRenderingContext2D | null = null;
  private featherMaskCanvas: HTMLCanvasElement | null = null;
  private featherMaskCtx: CanvasRenderingContext2D | null = null;
  private fogCanvas: HTMLCanvasElement | null = null;
  private fogCtx: CanvasRenderingContext2D | null = null;
  private fogW = 0;
  private fogH = 0;
  private fogInitialized = false;

  // Spatial expanse constants (3200 x 2000 logical expanse, camera clamped cleanly inside)
  private readonly CLOUD_WRAP_W = 2400;
  private readonly CLOUD_WRAP_H = 1520;
  private readonly CAM_BOUND_X = 1420;
  private readonly CAM_BOUND_Y = 890;
  private readonly WAKE_THRESHOLD_WX = 0;
  private readonly WAKE_THRESHOLD_WY = -430;

  private readonly clouds: CloudPuff[];
  private readonly rainBeads: RainBead[];
  private readonly ambientSurfaces: AmbientSurfaceEcho[];
  private readonly ripples: AcousticRipple[];
  private rippleCursor = 0;

  private rooms: PersonaRoomNode[] = [];
  private flashes: FlashPocketNode[] = [];
  private activeVignette: ActiveGhostVignette | null = null;

  private config: DreamWorldConfig = {
    shift: 1,
    humanity: 90,
    anomalyBleed: 12,
    activePersonaId: defaultDreamPersonaId,
    cachedPersonaIds: [defaultDreamPersonaId],
    prunedPersonas: [],
    visitedRoomsThisShift: [],
    requiredRoomsBeforeWake: 1,
  };

  // Camera & pointer physics
  private camX = 0;
  private camY = 0;
  private velX = 0;
  private velY = 0;
  private glideTarget: { x: number; y: number } | null = null;
  private dragging = false;
  private pointerActive = false;
  private pointerX = 0.5;
  private pointerY = 0.5;
  private lastNx = 0.5;
  private lastNy = 0.5;
  private downNx = 0.5;
  private downNy = 0.5;
  private dragAccum = 0;
  private lastWakeNx = 0.5;
  private lastWakeNy = 0.5;
  private exploreTravelAccum = 0;
  private firstExploreFired = false;

  // Frame timing & hover/audio cooldowns (start at 0 so first resize() always sizes the canvas backing buffer)
  private width = 0;
  private height = 0;
  private dpr = 1;
  private active = false;
  private disposed = false;
  private rafId = 0;
  private lastFrameMs = 0;
  private elapsedSec = 0;
  private hoveredKey = '';
  private lastHoverSoundAt = -10;
  private lastWipeSoundAt = -10;
  private lastAmbientRippleAt = 0;

  private resizeObserver: ResizeObserver | null = null;
  private readonly onResizeBound: () => void;
  private readonly onPointerDownBound: (e: PointerEvent) => void;
  private readonly onPointerMoveBound: (e: PointerEvent) => void;
  private readonly onPointerUpBound: (e: PointerEvent) => void;
  private readonly onPointerLeaveBound: () => void;
  private readonly onWheelBound: (e: WheelEvent) => void;

  constructor(container: HTMLElement, callbacks: DreamWorldCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    this.canvas = document.createElement('canvas');
    this.canvas.className = 'dream-world-canvas';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.display = 'block';
    this.canvas.style.touchAction = 'none';
    this.container.appendChild(this.canvas);

    const ctx = this.canvas.getContext('2d');
    if (!ctx) {
      throw new Error('DreamWorldScene failed to acquire 2D canvas context');
    }
    this.ctx = ctx;

    const rand = mulberry32(9301);
    this.clouds = Array.from({ length: 40 }, (_, i) => {
      const layer = i < 14 ? 0 : i < 29 ? 1 : 2;
      const depth =
        layer === 0 ? 0.36 + rand() * 0.14 : layer === 1 ? 0.74 + rand() * 0.16 : 1.16 + rand() * 0.2;
      const kind: CloudPuff['kind'] =
        layer === 0 ? 'deep' : layer === 1 ? (i % 5 === 0 ? 'warm' : 'mid') : i % 2 === 0 ? 'wisp' : 'mid';
      return {
        wx: rand() * this.CLOUD_WRAP_W,
        wy: rand() * this.CLOUD_WRAP_H,
        depth,
        radius: layer === 0 ? 300 + rand() * 210 : layer === 1 ? 235 + rand() * 170 : 195 + rand() * 145,
        rot: rand() * Math.PI * 2,
        rotSpeed: (rand() - 0.5) * 0.065,
        driftVx: 6 + rand() * 12 * (layer === 2 ? 1.25 : 0.8),
        driftVy: (rand() - 0.5) * 5,
        kind,
        baseAlpha: layer === 0 ? 0.56 : layer === 1 ? 0.44 : 0.34,
        phase: rand() * Math.PI * 2,
      };
    });

    this.rainBeads = Array.from({ length: 58 }, () => ({
      u: rand(),
      v: rand(),
      speed: 0.022 + rand() * 0.056,
      size: 1.1 + rand() * 2.2,
      wobble: rand() * Math.PI * 2,
    }));

    this.ambientSurfaces = AMBIENT_SURFACE_SLOTS.map((s) => ({
      wx: s.wx,
      wy: s.wy,
      surfaceKind: s.kind,
      radius: s.r,
      phase: rand() * Math.PI * 2,
    }));

    this.ripples = Array.from({ length: 24 }, () => ({
      active: false,
      wx: 0,
      wy: 0,
      age: 0,
      maxAge: 2.6,
      maxRadius: 190,
      strength: 0.5,
      warm: false,
    }));

    this.onResizeBound = () => this.resize();
    this.onPointerDownBound = (e) => this.handlePointerDown(e);
    this.onPointerMoveBound = (e) => this.handlePointerMove(e);
    this.onPointerUpBound = (e) => this.handlePointerUp(e);
    this.onPointerLeaveBound = () => {
      if (!this.dragging) this.pointerActive = false;
    };
    this.onWheelBound = (e) => this.handleWheel(e);

    this.canvas.addEventListener('pointerdown', this.onPointerDownBound);
    this.canvas.addEventListener('pointermove', this.onPointerMoveBound);
    this.canvas.addEventListener('pointerup', this.onPointerUpBound);
    this.canvas.addEventListener('pointercancel', this.onPointerUpBound);
    this.canvas.addEventListener('pointerleave', this.onPointerLeaveBound);
    this.canvas.addEventListener('wheel', this.onWheelBound, { passive: false });

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.container);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this.onResizeBound);
    }

    this.resize();
    this.configure(this.config);
  }

  // -------------------------------------------------------------------------
  // Public Lifecycle & Control API
  // -------------------------------------------------------------------------

  configure(config: DreamWorldConfig): void {
    this.config = {
      ...config,
      cachedPersonaIds: [...config.cachedPersonaIds],
      prunedPersonas: [...config.prunedPersonas],
      visitedRoomsThisShift: [...config.visitedRoomsThisShift],
    };

    const prunedSet = new Set(config.prunedPersonas);
    const visitedSet = new Set(config.visitedRoomsThisShift);
    const roomCatalog = CONTENT.personaRooms ?? {};

    // 1. Place Primary Anchor Room at generous exploration distance (~750px from origin),
    // keeping spatial positions stable even as activePersonaId shifts between cached rooms.
    const shiftIdx = wrapPos(Math.max(0, (config.shift || 1) - 1), PRIMARY_SHIFT_OFFSETS.length);
    const [primX, primY] = PRIMARY_SHIFT_OFFSETS[shiftIdx];
    const rand = mulberry32(9500 + (config.shift || 1) * 31);

    const orderedIds = [...config.cachedPersonaIds];
    if (config.activePersonaId && !orderedIds.includes(config.activePersonaId)) {
      orderedIds.unshift(config.activePersonaId);
    }
    const anchorId = orderedIds[0] ?? config.activePersonaId;

    const newRooms: PersonaRoomNode[] = [];
    const anchorMeta = roomCatalog[anchorId] ?? Object.values(roomCatalog)[0];
    if (anchorMeta) {
      this.preloadImage(anchorMeta.imageKey);
      newRooms.push({
        personaId: anchorId,
        isPrimary: anchorId === config.activePersonaId,
        isPruned: prunedSet.has(anchorId),
        isVisited: visitedSet.has(anchorId),
        roomLabel: anchorMeta.roomLabel,
        objectCue: anchorMeta.objectCue,
        imageKey: anchorMeta.imageKey,
        surfaceKind: anchorMeta.surfaceKind,
        wx: primX,
        wy: primY,
        clarity: anchorId === config.activePersonaId ? 0.18 : 0.14,
        phase: rand() * Math.PI * 2,
      });
    }

    // 2. Place remaining cached rooms >= 1180px apart from other rooms and >= 520px from Wake Threshold
    const others = orderedIds.filter((id) => id !== anchorId);
    for (const pid of others) {
      const meta = roomCatalog[pid];
      if (!meta) continue;
      let chosen: [number, number] | null = null;
      for (const slot of SECONDARY_OUTER_SLOTS) {
        const farFromRooms = newRooms.every((r) => Math.hypot(slot[0] - r.wx, slot[1] - r.wy) >= 1180);
        const farFromWake =
          Math.hypot(slot[0] - this.WAKE_THRESHOLD_WX, slot[1] - this.WAKE_THRESHOLD_WY) >= 520;
        if (farFromRooms && farFromWake) {
          chosen = slot;
          break;
        }
      }
      if (!chosen) continue;
      this.preloadImage(meta.imageKey);
      newRooms.push({
        personaId: pid,
        isPrimary: pid === config.activePersonaId,
        isPruned: prunedSet.has(pid),
        isVisited: visitedSet.has(pid),
        roomLabel: meta.roomLabel,
        objectCue: meta.objectCue,
        imageKey: meta.imageKey,
        surfaceKind: meta.surfaceKind,
        wx: chosen[0],
        wy: chosen[1],
        clarity: pid === config.activePersonaId ? 0.18 : 0.12,
        phase: rand() * Math.PI * 2,
      });
    }
    this.rooms = newRooms;

    // 3. Place 5-6 eerie Memory Flashes loosely across open corridors (550-850px apart)
    const catalogFlashes = CONTENT.memoryFlashes ?? [];
    const flipX = primX < 0 ? -1 : 1;
    const flipY = primY > 0 ? -1 : 1;
    this.flashes = catalogFlashes.slice(0, FLASH_CORRIDOR_SLOTS.length).map((fl, i) => {
      this.preloadImage(fl.imageKey);
      const [fx, fy] = FLASH_CORRIDOR_SLOTS[i];
      // Orient first flash cleanly along the path from origin toward primary Persona
      const wx = fx * flipX;
      const wy = fy * flipY;
      return {
        flash: fl,
        wx,
        wy,
        dwell: 0,
        cooldownUntil: 0,
        phase: rand() * Math.PI * 2,
      };
    });
  }

  setActive(active: boolean): void {
    if (this.disposed) return;
    if (this.active === active) return;
    this.active = active;
    if (active) {
      this.resize();
      this.lastFrameMs = performance.now();
      this.renderFrame(0.016);
      this.rafId = requestAnimationFrame((now) => this.tick(now));
    } else {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
      this.dragging = false;
      this.pointerActive = false;
    }
  }

  resetCamera(): void {
    this.camX = 0;
    this.camY = 0;
    this.velX = 0;
    this.velY = 0;
    this.glideTarget = null;
    this.exploreTravelAccum = 0;
    this.firstExploreFired = false;
    this.activeVignette = null;
    this.fogInitialized = false;
    for (const r of this.rooms) {
      r.clarity = r.isPrimary ? 0.18 : 0.12;
    }
    for (const f of this.flashes) {
      f.dwell = 0;
      f.cooldownUntil = 0;
    }
    for (const rp of this.ripples) rp.active = false;
  }

  getPrimaryPersonaScreenPoint(): { x: number; y: number } | null {
    const primary = this.rooms.find((r) => r.isPrimary && !r.isPruned) ?? this.rooms.find((r) => !r.isPruned);
    if (!primary) return null;
    const sx = this.width * 0.5 + (primary.wx - this.camX);
    const sy = this.height * 0.5 + (primary.wy - this.camY);
    if (sx < 24 || sx > this.width - 24 || sy < 24 || sy > this.height - 24) {
      return null;
    }
    return { x: sx, y: sy };
  }

  panToPrimaryPersona(): void {
    const primary = this.rooms.find((r) => r.isPrimary && !r.isPruned) ?? this.rooms.find((r) => !r.isPruned);
    if (!primary) return;
    this.glideTarget = { x: primary.wx, y: primary.wy };
    this.velX = 0;
    this.velY = 0;
    this.markFirstExplore();
  }

  private isWakeThresholdUnlocked(): boolean {
    const req = this.config.requiredRoomsBeforeWake ?? 1;
    const visitedCount = this.config.visitedRoomsThisShift?.length ?? 0;
    return visitedCount >= req;
  }

  getWakeThresholdScreenPoint(): { x: number; y: number } | null {
    if (!this.isWakeThresholdUnlocked()) return null;
    const sx = this.width * 0.5 + (this.WAKE_THRESHOLD_WX - this.camX);
    const sy = this.height * 0.5 + (this.WAKE_THRESHOLD_WY - this.camY);
    if (sx < 24 || sx > this.width - 24 || sy < 24 || sy > this.height - 24) {
      return null;
    }
    return { x: sx, y: sy };
  }

  panToWakeThreshold(): void {
    if (!this.isWakeThresholdUnlocked()) return;
    this.glideTarget = { x: this.WAKE_THRESHOLD_WX, y: this.WAKE_THRESHOLD_WY };
    this.velX = 0;
    this.velY = 0;
    this.markFirstExplore();
  }

  renderForCapture(): HTMLCanvasElement | null {
    if (this.disposed) return null;
    this.resize();
    this.renderFrame(0.016);
    return this.canvas;
  }

  dispose(): void {
    this.disposed = true;
    this.active = false;
    cancelAnimationFrame(this.rafId);
    this.rafId = 0;

    this.canvas.removeEventListener('pointerdown', this.onPointerDownBound);
    this.canvas.removeEventListener('pointermove', this.onPointerMoveBound);
    this.canvas.removeEventListener('pointerup', this.onPointerUpBound);
    this.canvas.removeEventListener('pointercancel', this.onPointerUpBound);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeaveBound);
    this.canvas.removeEventListener('wheel', this.onWheelBound);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.onResizeBound);
    }

    this.featherCanvas = null;
    this.featherCtx = null;
    this.featherMaskCanvas = null;
    this.featherMaskCtx = null;
    this.fogCanvas = null;
    this.fogCtx = null;
    this.imageCache.clear();
    this.canvas.remove();
  }

  // -------------------------------------------------------------------------
  // Asset Preloading & Offscreen Buffers
  // -------------------------------------------------------------------------

  private preloadImage(imageKey: string): void {
    if (!imageKey || this.imageCache.has(imageKey) || typeof Image === 'undefined') return;
    const url = resolveCharacterUrl(imageKey);
    if (!url) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    this.imageCache.set(imageKey, img);
  }

  private getReadyImage(imageKey: string): HTMLImageElement | null {
    if (!imageKey) return null;
    let img = this.imageCache.get(imageKey);
    if (!img) {
      this.preloadImage(imageKey);
      img = this.imageCache.get(imageKey);
    }
    if (!img || !img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return null;
    return img;
  }

  private resize(): void {
    const w = Math.max(1, Math.round(this.container.clientWidth || window.innerWidth || 1280));
    const h = Math.max(1, Math.round(this.container.clientHeight || window.innerHeight || 720));
    const nextDpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    const bw = Math.max(1, Math.round(w * nextDpr));
    const bh = Math.max(1, Math.round(h * nextDpr));
    if (
      w === this.width &&
      h === this.height &&
      nextDpr === this.dpr &&
      this.canvas.width === bw &&
      this.canvas.height === bh
    ) {
      return;
    }

    this.width = w;
    this.height = h;
    this.dpr = nextDpr;
    this.canvas.width = bw;
    this.canvas.height = bh;
    this.fogInitialized = false;
  }

  private ensureFogBuffer(): void {
    if (typeof document === 'undefined') return;
    const tw = Math.max(240, Math.round(this.width * 0.5));
    const th = Math.max(140, Math.round(this.height * 0.5));
    if (!this.fogCanvas) {
      this.fogCanvas = document.createElement('canvas');
      this.fogCtx = this.fogCanvas.getContext('2d');
    }
    if (this.fogW !== tw || this.fogH !== th) {
      this.fogW = tw;
      this.fogH = th;
      this.fogCanvas.width = tw;
      this.fogCanvas.height = th;
      this.fogInitialized = false;
    }
    if (!this.fogInitialized && this.fogCtx) {
      this.fogCtx.globalCompositeOperation = 'source-over';
      this.fogCtx.fillStyle = rgba(TWILIGHT.mistTint, 0.56);
      this.fogCtx.fillRect(0, 0, this.fogW, this.fogH);
      // Soft initial breathing aperture near center so frame 1 looks alive and inviting
      this.wipeFogAt(0.5, 0.5, 0.18, 0.46);
      this.fogInitialized = true;
    }
  }

  private wipeFogAt(nx: number, ny: number, radiusFrac: number, strength: number): void {
    if (!this.fogCtx || this.fogW <= 0 || this.fogH <= 0) return;
    const fx = nx * this.fogW;
    const fy = ny * this.fogH;
    const fr = Math.min(this.fogW, this.fogH) * radiusFrac;
    this.fogCtx.save();
    this.fogCtx.globalCompositeOperation = 'destination-out';
    const g = this.fogCtx.createRadialGradient(fx, fy, fr * 0.1, fx, fy, fr);
    g.addColorStop(0, `rgba(0,0,0,${clamp(strength, 0, 1).toFixed(3)})`);
    g.addColorStop(0.6, `rgba(0,0,0,${(clamp(strength, 0, 1) * 0.46).toFixed(3)})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    this.fogCtx.fillStyle = g;
    this.fogCtx.beginPath();
    this.fogCtx.arc(fx, fy, fr, 0, Math.PI * 2);
    this.fogCtx.fill();
    this.fogCtx.restore();
  }

  private drawCloudFeatheredImage(
    target: CanvasRenderingContext2D,
    img: HTMLImageElement | null,
    cx: number,
    cy: number,
    drawW: number,
    drawH: number,
    alpha: number,
    warmth: number,
    softness: number,
    phase: number,
    seed: number
  ): void {
    if (alpha <= 0.01 || drawW <= 4 || drawH <= 4) return;
    if (typeof document === 'undefined') return;
    const bw = 360;
    const bh = 240;
    if (!this.featherCanvas) {
      this.featherCanvas = document.createElement('canvas');
      this.featherCanvas.width = bw;
      this.featherCanvas.height = bh;
      this.featherCtx = this.featherCanvas.getContext('2d');
    }
    if (!this.featherMaskCanvas) {
      this.featherMaskCanvas = document.createElement('canvas');
      this.featherMaskCanvas.width = bw;
      this.featherMaskCanvas.height = bh;
      this.featherMaskCtx = this.featherMaskCanvas.getContext('2d');
    }
    const g = this.featherCtx;
    const mCtx = this.featherMaskCtx;
    if (!g || !this.featherCanvas || !mCtx || !this.featherMaskCanvas) return;

    g.save();
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, bw, bh);

    if (img) {
      drawImageCover(g, img, 0, 0, bw, bh, 0.37, 0.46);
      if (softness > 0.08) {
        const off = 3 + softness * 8;
        g.globalAlpha = 0.3 * softness;
        drawImageCover(g, img, -off, -off * 0.4, bw, bh, 0.37, 0.46);
        drawImageCover(g, img, off, off * 0.45, bw, bh, 0.37, 0.46);
        g.globalAlpha = 1;
      }
    } else {
      const grad = g.createRadialGradient(bw * 0.38, bh * 0.42, 12, bw * 0.5, bh * 0.5, bw * 0.55);
      grad.addColorStop(0, rgba(mixRgb(TWILIGHT.ashCool, TWILIGHT.warmOchre, warmth), 0.72));
      grad.addColorStop(1, rgba(TWILIGHT.voidMid, 0.94));
      g.fillStyle = grad;
      g.fillRect(0, 0, bw, bh);
    }

    // Low-humanity cool ash desaturation inside the feathered surface
    const ashAmt = clamp(1 - warmth, 0, 1);
    if (ashAmt > 0.06) {
      g.save();
      g.globalCompositeOperation = 'saturation';
      g.fillStyle = `rgba(128,128,128,${(ashAmt * 0.84).toFixed(3)})`;
      g.fillRect(0, 0, bw, bh);
      g.restore();
      g.fillStyle = `rgba(18, 23, 34, ${(ashAmt * 0.28).toFixed(3)})`;
      g.fillRect(0, 0, bw, bh);
    }

    // Irregular multi-lobe cloud alpha mask (zero hard edges on all 4 sides)
    mCtx.save();
    mCtx.globalCompositeOperation = 'source-over';
    mCtx.clearRect(0, 0, bw, bh);

    // 1) Central soft elliptical core puff + 8 organic perimeter puffs strictly within [0.06..0.94]
    const drawMaskPuff = (px: number, py: number, rx: number, ry: number, peakAlpha: number) => {
      const safeRx = Math.max(4, Math.min(rx, px - bw * 0.06, bw * 0.94 - px));
      const safeRy = Math.max(4, Math.min(ry, py - bh * 0.06, bh * 0.94 - py));
      mCtx.save();
      mCtx.translate(px, py);
      mCtx.scale(safeRx, safeRy);
      const pg = mCtx.createRadialGradient(0, 0, 0.1, 0, 0, 1);
      pg.addColorStop(0, `rgba(255,255,255,${peakAlpha.toFixed(3)})`);
      pg.addColorStop(0.54, `rgba(255,255,255,${(peakAlpha * 0.56).toFixed(3)})`);
      pg.addColorStop(1, 'rgba(255,255,255,0)');
      mCtx.fillStyle = pg;
      mCtx.beginPath();
      mCtx.arc(0, 0, 1, 0, Math.PI * 2);
      mCtx.fill();
      mCtx.restore();
    };

    drawMaskPuff(bw * 0.5, bh * 0.5, bw * 0.34, bh * 0.34, 0.92);
    const puffCount = 8;
    for (let i = 0; i < puffCount; i++) {
      const ang = (i / puffCount) * Math.PI * 2 + (seed % 17) * 0.37 + Math.sin(phase * 0.32 + i * 1.1) * 0.14;
      const reach = 0.15 + ((i * 7 + Math.floor(seed)) % 5) * 0.018;
      const rx = bw * (0.16 + ((i + Math.floor(seed)) % 3) * 0.022);
      const ry = bh * (0.16 + ((i * 3 + Math.floor(seed)) % 3) * 0.022);
      const px = clamp(bw * (0.5 + Math.cos(ang) * reach), bw * 0.06 + rx, bw * 0.94 - rx);
      const py = clamp(bh * (0.5 + Math.sin(ang) * reach), bh * 0.06 + ry, bh * 0.94 - ry);
      drawMaskPuff(px, py, rx, ry, 0.72);
    }

    // 2) Final safety elliptical envelope so mathematically zero non-zero alpha touches the perimeter
    mCtx.save();
    mCtx.globalCompositeOperation = 'destination-in';
    mCtx.translate(bw * 0.5, bh * 0.5);
    mCtx.scale(1, bh / bw);
    const envR = bw * 0.48;
    const envGrad = mCtx.createRadialGradient(0, 0, envR * 0.1, 0, 0, envR);
    envGrad.addColorStop(0, 'rgba(255,255,255,1)');
    envGrad.addColorStop(0.55, 'rgba(255,255,255,0.92)');
    envGrad.addColorStop(0.92, 'rgba(255,255,255,0.12)');
    envGrad.addColorStop(1, 'rgba(255,255,255,0)');
    mCtx.fillStyle = envGrad;
    mCtx.fillRect(-bw, -bw, bw * 2, bw * 2);
    mCtx.restore();
    mCtx.restore();

    g.globalCompositeOperation = 'destination-in';
    g.drawImage(this.featherMaskCanvas, 0, 0);
    g.restore();

    target.save();
    target.globalAlpha = clamp(alpha, 0, 1);
    target.drawImage(this.featherCanvas, cx - drawW * 0.5, cy - drawH * 0.5, drawW, drawH);
    target.restore();
  }

  // -------------------------------------------------------------------------
  // Pointer, Touch & Wheel Interaction
  // -------------------------------------------------------------------------

  private toNormalized(clientX: number, clientY: number): [number, number] {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return [0.5, 0.5];
    return [
      clamp((clientX - rect.left) / rect.width, 0, 1),
      clamp((clientY - rect.top) / rect.height, 0, 1),
    ];
  }

  private spawnRipple(wx: number, wy: number, maxRadius: number, maxAge: number, strength: number, warm: boolean): void {
    const r = this.ripples[this.rippleCursor];
    this.rippleCursor = (this.rippleCursor + 1) % this.ripples.length;
    r.active = true;
    r.wx = wx;
    r.wy = wy;
    r.age = 0;
    r.maxAge = maxAge;
    r.maxRadius = maxRadius;
    r.strength = strength;
    r.warm = warm;
  }

  private markFirstExplore(): void {
    if (this.firstExploreFired) return;
    this.firstExploreFired = true;
    this.callbacks.onFirstExplore?.();
  }

  private handlePointerDown(e: PointerEvent): void {
    const [nx, ny] = this.toNormalized(e.clientX, e.clientY);
    this.dragging = true;
    this.glideTarget = null;
    this.pointerActive = true;
    this.pointerX = nx;
    this.pointerY = ny;
    this.lastNx = nx;
    this.lastNy = ny;
    this.downNx = nx;
    this.downNy = ny;
    this.dragAccum = 0;
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events without active pointerId
    }
    this.wipeFogAt(nx, ny, 0.17, 0.58);
    const wx = this.camX + (nx - 0.5) * this.width;
    const wy = this.camY + (ny - 0.5) * this.height;
    this.spawnRipple(wx, wy, 155, 2.2, 0.62, false);
  }

  private handlePointerMove(e: PointerEvent): void {
    const [nx, ny] = this.toNormalized(e.clientX, e.clientY);
    const dnx = nx - this.lastNx;
    const dny = ny - this.lastNy;
    this.pointerActive = true;
    this.pointerX = nx;
    this.pointerY = ny;

    const moveDist = Math.hypot(dnx, dny);
    if (moveDist > 0.002) {
      this.wipeFogAt(nx, ny, this.dragging ? 0.18 : 0.145, this.dragging ? 0.42 : 0.3);
      if (this.elapsedSec - this.lastWipeSoundAt > 0.45 && moveDist > 0.011) {
        this.callbacks.onAudioCue('dream_wipe', this.dragging ? 0.48 : 0.28);
        this.lastWipeSoundAt = this.elapsedSec;
      }
      if (Math.hypot(nx - this.lastWakeNx, ny - this.lastWakeNy) > 0.055) {
        const wx = this.camX + (nx - 0.5) * this.width;
        const wy = this.camY + (ny - 0.5) * this.height;
        this.spawnRipple(wx, wy, 125, 2.1, 0.42, false);
        this.lastWakeNx = nx;
        this.lastWakeNy = ny;
      }
    }

    if (this.dragging) {
      this.glideTarget = null;
      const dxPx = dnx * this.width;
      const dyPx = dny * this.height;
      this.camX = clamp(this.camX - dxPx * 0.96, -this.CAM_BOUND_X, this.CAM_BOUND_X);
      this.camY = clamp(this.camY - dyPx * 0.96, -this.CAM_BOUND_Y, this.CAM_BOUND_Y);
      this.velX = clamp(-dxPx * 4.5, -420, 420);
      this.velY = clamp(-dyPx * 4.5, -420, 420);
      this.dragAccum += moveDist;
      this.exploreTravelAccum += Math.hypot(dxPx, dyPx);
      if (this.exploreTravelAccum > 42) this.markFirstExplore();
    }

    this.lastNx = nx;
    this.lastNy = ny;
  }

  private handlePointerUp(e: PointerEvent): void {
    const [nx, ny] = this.toNormalized(e.clientX, e.clientY);
    const wasClick = this.dragAccum < 0.036 && Math.hypot(nx - this.downNx, ny - this.downNy) < 0.036;
    this.dragging = false;
    if (!wasClick) return;

    const px = nx * this.width;
    const py = ny * this.height;

    // 1. Check active Persona Room surfaces first
    const roomW = clamp(this.width * 0.34, 240, 420);
    const roomH = roomW * 0.64;
    for (const room of this.rooms) {
      if (room.isPruned) continue;
      const sx = this.width * 0.5 + (room.wx - this.camX);
      const sy = this.height * 0.5 + (room.wy - this.camY);
      if (Math.abs(px - sx) <= roomW * 0.46 && Math.abs(py - sy) <= roomH * 0.48) {
        room.clarity = 1;
        this.wipeFogAt(nx, ny, 0.24, 0.85);
        this.spawnRipple(room.wx, room.wy, 240, 2.4, 0.85, true);
        this.markFirstExplore();
        this.callbacks.onEnterPersona(room.personaId, { x: nx, y: ny });
        return;
      }
    }

    // 2. Check Wake Threshold doorway when required rooms have been visited
    if (this.isWakeThresholdUnlocked()) {
      const wakeSx = this.width * 0.5 + (this.WAKE_THRESHOLD_WX - this.camX);
      const wakeSy = this.height * 0.5 + (this.WAKE_THRESHOLD_WY - this.camY);
      const slitH = clamp(this.height * 0.34, 150, 230);
      if (Math.abs(px - wakeSx) <= 78 && Math.abs(py - wakeSy) <= slitH * 0.56) {
        this.wipeFogAt(nx, ny, 0.24, 0.85);
        this.spawnRipple(this.WAKE_THRESHOLD_WX, this.WAKE_THRESHOLD_WY, 230, 2.4, 0.78, false);
        this.markFirstExplore();
        this.callbacks.onWakeThreshold?.();
        return;
      }
    }

    // 3. Check Memory Flash pockets on click
    const pocketR = clamp(Math.min(this.width, this.height) * 0.095, 42, 68);
    for (const fp of this.flashes) {
      const sx = this.width * 0.5 + (fp.wx - this.camX);
      const sy = this.height * 0.5 + (fp.wy - this.camY);
      if (Math.hypot(px - sx, py - sy) <= pocketR * 1.25) {
        this.triggerFlashPocket(fp);
        return;
      }
    }
  }

  private handleWheel(e: WheelEvent): void {
    e.preventDefault();
    this.glideTarget = null;
    this.velX = clamp(this.velX + e.deltaX * 1.5, -740, 740);
    this.velY = clamp(this.velY + e.deltaY * 1.5, -740, 740);
    this.exploreTravelAccum += Math.hypot(e.deltaX, e.deltaY);
    if (this.exploreTravelAccum > 42) this.markFirstExplore();
  }

  private triggerFlashPocket(fp: FlashPocketNode): void {
    fp.dwell = 0;
    fp.cooldownUntil = this.elapsedSec + 6.0;
    this.activeVignette = {
      flash: fp.flash,
      startedAt: this.elapsedSec,
      duration: 3.1,
      wx: fp.wx,
      wy: fp.wy,
    };
    this.spawnRipple(fp.wx, fp.wy, 210, 2.5, 0.78, true);
    this.markFirstExplore();
    this.callbacks.onAudioCue('dream_flash', 0.85);
    this.callbacks.onMemoryFlash({
      id: fp.flash.id,
      title: fp.flash.title,
      sensoryTag: fp.flash.sensoryTag,
      whisper: fp.flash.whisper,
    });
  }

  // -------------------------------------------------------------------------
  // Main 60fps Render Loop (Twilight Rain-Mist + C2 + C4 + C5 Fusion)
  // -------------------------------------------------------------------------

  private tick(nowMs: number): void {
    if (!this.active || this.disposed) return;
    const dt = clamp((nowMs - this.lastFrameMs) / 1000, 0.001, 0.08);
    this.lastFrameMs = nowMs;
    this.renderFrame(dt);
    this.rafId = requestAnimationFrame((t) => this.tick(t));
  }

  private renderFrame(dt: number): void {
    this.elapsedSec += dt;
    const elapsed = this.elapsedSec;
    const width = this.width;
    const height = this.height;
    const minDim = Math.min(width, height);
    const ctx = this.ctx;

    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    const h01 = this.config.humanity > 1.5 ? clamp(this.config.humanity / 100, 0, 1) : clamp(this.config.humanity, 0, 1);
    const warmth = clamp((h01 - 0.15) / 0.85, 0, 1);
    const bleed = this.config.anomalyBleed > 1.5 ? clamp(this.config.anomalyBleed / 100, 0, 1) : clamp(this.config.anomalyBleed, 0, 1);
    const stamps = getSharedStamps();

    this.ensureFogBuffer();

    // Update smooth poetic glide or inertial drift
    if (this.glideTarget) {
      const dx = this.glideTarget.x - this.camX;
      const dy = this.glideTarget.y - this.camY;
      const dist = Math.hypot(dx, dy);
      const step = Math.min(1, dt * 4.2);
      this.camX += dx * step;
      this.camY += dy * step;
      if (dist < 220) {
        const primary = this.rooms.find((r) => r.isPrimary);
        if (primary) primary.clarity = clamp(primary.clarity + dt * 1.4, 0, 0.92);
        this.wipeFogAt(0.5, 0.5, 0.24, 0.22);
      }
      if (dist < 14) {
        this.camX = this.glideTarget.x;
        this.camY = this.glideTarget.y;
        this.glideTarget = null;
        this.wipeFogAt(0.5, 0.5, 0.3, 0.78);
        const primary = this.rooms.find((r) => r.isPrimary);
        if (primary) primary.clarity = Math.max(primary.clarity, 0.85);
      }
    } else if (!this.dragging) {
      this.camX = clamp(this.camX + this.velX * dt, -this.CAM_BOUND_X, this.CAM_BOUND_X);
      this.camY = clamp(this.camY + this.velY * dt, -this.CAM_BOUND_Y, this.CAM_BOUND_Y);
      this.velX *= Math.exp(-4.2 * dt);
      this.velY *= Math.exp(-4.2 * dt);
    }

    // Gentle acoustic ripple breathing from primary room (and Wake Threshold if unlocked) every ~3.4s
    if (elapsed - this.lastAmbientRippleAt > 3.4) {
      this.lastAmbientRippleAt = elapsed;
      if (this.isWakeThresholdUnlocked()) {
        this.spawnRipple(this.WAKE_THRESHOLD_WX, this.WAKE_THRESHOLD_WY, 240, 3.0, 0.42, false);
      } else {
        const primary =
          this.rooms.find((r) => !r.isPruned && !r.isVisited) ??
          this.rooms.find((r) => r.isPrimary && !r.isPruned);
        if (primary) {
          this.spawnRipple(primary.wx, primary.wy, 290, 3.2, 0.45, true);
        }
      }
    }

    for (const r of this.ripples) {
      if (!r.active) continue;
      r.age += dt;
      if (r.age >= r.maxAge) r.active = false;
    }

    // Re-condense fog gently over ~9 seconds
    if (this.fogCtx && this.fogW > 0 && this.fogH > 0) {
      const mistCol = mixRgb(TWILIGHT.ashDark, TWILIGHT.mistTint, 0.35 + warmth * 0.65);
      this.fogCtx.save();
      this.fogCtx.globalCompositeOperation = 'source-over';
      this.fogCtx.fillStyle = rgba(mistCol, clamp(dt * 0.082, 0.001, 0.024));
      this.fogCtx.fillRect(0, 0, this.fogW, this.fogH);
      this.fogCtx.restore();
    }

    const px = this.pointerX * width;
    const py = this.pointerY * height;

    // 1. Deep Bruised Twilight-Indigo Void Backdrop (Zero Stars!)
    const vTop = mixRgb(TWILIGHT.ashDark, TWILIGHT.voidTop, 0.35 + warmth * 0.65);
    const vMid = mixRgb({ r: 22, g: 26, b: 35 }, TWILIGHT.voidMid, 0.35 + warmth * 0.65);
    const vBot = mixRgb({ r: 9, g: 11, b: 16 }, TWILIGHT.voidBot, 0.35 + warmth * 0.65);
    const bgGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.48,
      minDim * 0.05,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.78
    );
    bgGrad.addColorStop(0, rgba(vMid, 1));
    bgGrad.addColorStop(0.62, rgba(vTop, 1));
    bgGrad.addColorStop(1, rgba(vBot, 1));
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Far Volumetric Twilight Cloud Banks (0.35..0.65 parallax)
    this.drawCloudLayer(ctx, stamps, width, height, warmth, elapsed, px, py, 0, 0.65);

    // 3. Quiet Ambient Tactile Surfaces Drifting Loosely in Open Fog (C4)
    if (stamps) {
      for (const amb of this.ambientSurfaces) {
        const sx = width * 0.5 + (amb.wx - this.camX) + Math.sin(elapsed * 0.28 + amb.phase) * 8;
        const sy = height * 0.5 + (amb.wy - this.camY) + Math.cos(elapsed * 0.24 + amb.phase) * 6;
        if (sx + amb.radius * 2 < 0 || sx - amb.radius * 2 > width || sy + amb.radius * 2 < 0 || sy - amb.radius * 2 > height) {
          continue;
        }
        const prox = this.pointerActive ? clamp(1 - Math.hypot(px - sx, py - sy) / (amb.radius * 1.9), 0, 1) : 0;
        const stamp = stamps.surfaces[amb.surfaceKind];
        ctx.save();
        ctx.globalAlpha = 0.26 + prox * 0.36;
        ctx.drawImage(stamp, sx - amb.radius, sy - amb.radius, amb.radius * 2, amb.radius * 2);
        ctx.restore();
      }
    }

    let nextHoverKey = '';

    // 4. Loosely Spaced Cached Persona Room Surfaces (At Most ONE On Screen!)
    const roomW = clamp(width * 0.36, 255, 435);
    const roomH = roomW * 0.64;
    for (let ri = 0; ri < this.rooms.length; ri++) {
      const room = this.rooms[ri];
      const sx = width * 0.5 + (room.wx - this.camX) + Math.sin(elapsed * 0.3 + room.phase) * 6;
      const sy = height * 0.5 + (room.wy - this.camY) + Math.cos(elapsed * 0.25 + room.phase) * 5;
      if (sx + roomW < -80 || sx - roomW > width + 80 || sy + roomH < -80 || sy - roomH > height + 80) {
        continue;
      }

      const distCenter = Math.hypot((sx - width * 0.5) / (width * 0.55), (sy - height * 0.5) / (height * 0.55));
      const pointerDist = this.pointerActive ? Math.hypot(px - sx, py - sy) : 9999;
      const isHover = !room.isPruned && this.pointerActive && pointerDist < roomW * 0.46;

      if (isHover) {
        nextHoverKey = `room:${room.personaId}`;
        room.clarity = clamp(room.clarity + dt * 0.95, 0, 1);
      } else {
        const proximityClarity = clamp((1 - distCenter * 0.72) * 0.76, 0.16, 0.76);
        room.clarity = lerp(room.clarity, proximityClarity, Math.min(1, dt * 1.6));
      }

      const cl = room.clarity;
      const accent = room.isPruned
        ? TWILIGHT.ashCool
        : mixRgb(TWILIGHT.ashCool, TWILIGHT.warmOchre, (room.isVisited ? 0.38 : 0.92) * (0.28 + warmth * 0.72));

      // Warm twilight hearth-pool glowing deep inside the fog (softer, dimmer halo once visited)
      const glowR = roomW * (room.isVisited ? 0.64 + cl * 0.16 : 0.72 + cl * 0.22);
      const gg = ctx.createRadialGradient(sx, sy, glowR * 0.08, sx, sy, glowR);
      const peakHalo = room.isPruned ? 0.12 : room.isVisited ? 0.11 + cl * 0.13 : 0.22 + cl * 0.28;
      const midHalo = room.isPruned ? 0.04 : room.isVisited ? 0.035 + cl * 0.045 : 0.08 + cl * 0.09;
      gg.addColorStop(0, rgba(accent, peakHalo * (0.4 + warmth * 0.6)));
      gg.addColorStop(0.58, rgba(accent, midHalo * (0.35 + warmth * 0.65)));
      gg.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = gg;
      ctx.beginPath();
      ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
      ctx.fill();

      // Tactile surface texture bed (rain_glass / damp_plaster / worn_wood / fogged_mirror)
      if (stamps) {
        const surf = stamps.surfaces[room.surfaceKind];
        ctx.save();
        ctx.globalAlpha = (room.isVisited ? 0.32 : 0.45) + cl * 0.3;
        ctx.drawImage(surf, sx - roomW * 0.58, sy - roomH * 0.62, roomW * 1.16, roomH * 1.24);
        ctx.restore();
      }

      // Wiped-face impasto oil painting surfacing softly through the tactile mist
      if (!room.isPruned) {
        const img = this.getReadyImage(room.imageKey);
        this.drawCloudFeatheredImage(
          ctx,
          img,
          sx,
          sy,
          roomW * (0.94 + cl * 0.08),
          roomH * (0.94 + cl * 0.08),
          room.isVisited ? 0.19 + cl * 0.48 : 0.26 + cl * 0.72,
          warmth,
          clamp((room.isVisited ? 0.92 : 0.86) - cl * 0.76, 0.08, 0.92),
          elapsed + room.phase,
          ri + 2.3
        );
      } else {
        // Thinned / Pruned cold ash contour silhouette
        ctx.save();
        ctx.strokeStyle = rgba(TWILIGHT.ashCool, 0.24);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(sx, sy, roomW * 0.28, roomH * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 5. Mid-Depth Rolling Indigo Mist Layer (0.65..1.05)
    this.drawCloudLayer(ctx, stamps, width, height, warmth, elapsed, px, py, 0.65, 1.05);

    // 6. Loosely Scattered Memory Flash Pockets
    const pocketR = clamp(minDim * 0.088, 36, 58);
    for (const fp of this.flashes) {
      const sx = width * 0.5 + (fp.wx - this.camX) + Math.cos(elapsed * 0.36 + fp.phase) * 9;
      const sy = height * 0.5 + (fp.wy - this.camY) + Math.sin(elapsed * 0.31 + fp.phase) * 7;
      if (sx + pocketR * 2 < 0 || sx - pocketR * 2 > width || sy + pocketR * 2 < 0 || sy - pocketR * 2 > height) {
        continue;
      }

      const isHover = this.pointerActive && Math.hypot(px - sx, py - sy) < pocketR * 1.28;
      if (isHover && !this.dragging) {
        nextHoverKey = `flash:${fp.flash.id}`;
        if (elapsed >= fp.cooldownUntil) {
          fp.dwell = clamp(fp.dwell + dt * 1.28, 0, 1);
          if (fp.dwell >= 1) {
            this.triggerFlashPocket(fp);
          }
        }
      } else {
        fp.dwell = Math.max(0, fp.dwell - dt * 0.68);
      }

      const fCol = mixRgb(TWILIGHT.ashCool, TWILIGHT.warmOchre, 0.32 + warmth * 0.68);
      const pulse = 0.72 + 0.28 * Math.sin(elapsed * 1.75 + fp.phase);

      const fg = ctx.createRadialGradient(sx, sy, 3, sx, sy, pocketR * 1.48);
      fg.addColorStop(0, rgba(fCol, (0.2 + fp.dwell * 0.34) * pulse));
      fg.addColorStop(0.55, rgba(fCol, 0.07 * pulse));
      fg.addColorStop(1, rgba(fCol, 0));
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(sx, sy, pocketR * 1.48, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(sx, sy);
      ctx.strokeStyle = rgba(TWILIGHT.warmCream, (0.18 + fp.dwell * 0.48) * pulse);
      ctx.lineWidth = 1.05;
      for (let k = 0; k < 2; k++) {
        const rot = elapsed * (0.4 + k * 0.24) * (k === 0 ? 1 : -1) + fp.phase;
        ctx.beginPath();
        ctx.arc(0, 0, pocketR * (0.5 + k * 0.24), rot, rot + Math.PI * 0.9);
        ctx.stroke();
      }
      if (fp.dwell > 0.02) {
        ctx.strokeStyle = rgba(TWILIGHT.warmCream, 0.88);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, pocketR * 0.92, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * fp.dwell);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 7. Live Offscreen Condensation Wipe Layer (C2) + Acoustic Ripples (C5)
    if (this.fogCanvas && this.fogW > 0 && this.fogH > 0) {
      ctx.save();
      ctx.globalAlpha = 0.44 + (1 - warmth) * 0.1;
      ctx.drawImage(this.fogCanvas, 0, 0, width, height);
      ctx.restore();
    }

    // Soft acoustic density ripples spreading through mist
    ctx.save();
    for (const r of this.ripples) {
      if (!r.active) continue;
      const p = clamp(r.age / r.maxAge, 0, 1);
      const ease = 1 - (1 - p) * (1 - p);
      const rad = ease * r.maxRadius;
      const alpha = (1 - p) * (1 - p) * r.strength * 0.52;
      if (alpha <= 0.008 || rad < 2) continue;
      const rx = width * 0.5 + (r.wx - this.camX);
      const ry = height * 0.5 + (r.wy - this.camY);
      const col = r.warm ? mixRgb(TWILIGHT.ashCool, TWILIGHT.warmOchre, warmth) : TWILIGHT.cloudSilver;
      ctx.strokeStyle = rgba(col, alpha);
      ctx.lineWidth = r.warm ? 1.2 : 0.95;
      ctx.beginPath();
      ctx.ellipse(rx, ry, rad, rad * 0.84, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // 8. Delicate Falling Rain Droplets & Glistening Rivulets on Glass
    ctx.save();
    const beadCol = mixRgb(TWILIGHT.cloudSilver, TWILIGHT.warmCream, warmth * 0.45);
    for (const b of this.rainBeads) {
      const vy = wrapPos(b.v + elapsed * b.speed, 1);
      const bx = b.u * width + Math.sin(vy * 16 + b.wobble) * 2.2;
      const by = vy * height;
      ctx.strokeStyle = rgba(beadCol, 0.085);
      ctx.lineWidth = Math.max(0.65, b.size * 0.42);
      ctx.beginPath();
      ctx.moveTo(bx, by - b.size * 5.5);
      ctx.lineTo(bx, by);
      ctx.stroke();
      ctx.fillStyle = rgba(beadCol, 0.24);
      ctx.beginPath();
      ctx.ellipse(bx, by, b.size * 0.72, b.size * 1.08, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 9. Foreground Silken Vapor Tendrils (1.05..2.0)
    this.drawCloudLayer(ctx, stamps, width, height, warmth, elapsed, px, py, 1.05, 2.0);

    // 9.5 Wake Threshold Doorway / Cool Starlight Aperture Slit (unlocked once required rooms visited)
    if (this.isWakeThresholdUnlocked()) {
      const hoveredWake = this.drawWakeThresholdDoorway(ctx, width, height, minDim, elapsed, px, py);
      if (hoveredWake) nextHoverKey = 'wake_threshold';
    }

    // 10. Understated Floating Serif Room Captions (above mist for legibility, zero boxes!)
    const enterPrompt = CONTENT.uiCopy?.enterSurfacePrompt || '';
    const visitedTag = (CONTENT.uiCopy?.roomVisitedTag || 'VISITED').toUpperCase();
    for (const room of this.rooms) {
      const sx = width * 0.5 + (room.wx - this.camX) + Math.sin(elapsed * 0.3 + room.phase) * 6;
      const sy = height * 0.5 + (room.wy - this.camY) + Math.cos(elapsed * 0.25 + room.phase) * 5;
      if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) continue;
      if (room.clarity < 0.24 && !room.isPruned && !room.isVisited) continue;

      const vis = room.isPruned
        ? 0.46
        : room.isVisited
          ? clamp(0.42 + room.clarity * 0.45, 0.42, 0.82)
          : clamp((room.clarity - 0.2) * 1.25, 0, 0.96);
      const labelY = clamp(sy + roomH * 0.43, 86, height - 68);
      const accent = room.isPruned
        ? TWILIGHT.ashCool
        : room.isVisited
          ? mixRgb(TWILIGHT.ashCool, TWILIGHT.warmOchre, 0.42)
          : mixRgb(TWILIGHT.ashCool, TWILIGHT.warmOchre, 0.3 + warmth * 0.7);
      const isHover = hoveredKeyMatches(nextHoverKey, `room:${room.personaId}`);

      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = rgba(TWILIGHT.warmCream, room.isVisited ? vis * 0.78 : vis);
      ctx.font = `${Math.round(clamp(minDim * 0.024, 13, 17))}px Georgia, "Times New Roman", serif`;
      ctx.fillText(room.roomLabel, sx, labelY);

      ctx.fillStyle = rgba(accent, vis * (isHover ? 1.0 : 0.78));
      ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      const subText = room.isPruned
        ? room.objectCue.toUpperCase()
        : room.isVisited
          ? isHover && enterPrompt
            ? `${visitedTag}  ·  ${enterPrompt.toUpperCase()}`
            : `${visitedTag}  ·  ${room.objectCue.toUpperCase()}`
          : isHover && enterPrompt
            ? enterPrompt.toUpperCase()
            : `${room.objectCue.toUpperCase()}${enterPrompt ? `  ·  ${enterPrompt.toUpperCase()}` : ''}`;
      ctx.fillText(subText, sx, labelY + 16);
      ctx.restore();
    }

    // 11. Subtle Poetic Acoustic-Ripple Wayfinding when Primary Persona Room is Off-Screen
    this.drawPoeticWayfinding(ctx, width, height, warmth, elapsed);

    // 12. Active Ghostly Blurred Memory Flash Vignette (`ghost_vignette` inside mist!)
    if (this.activeVignette) {
      const age = elapsed - this.activeVignette.startedAt;
      if (age >= this.activeVignette.duration) {
        this.activeVignette = null;
      } else {
        const p = age / this.activeVignette.duration;
        const env =
          p < 0.14
            ? smoothstep(0, 0.14, p)
            : p < 0.62
              ? 1 - (p - 0.14) * 0.14
              : (1 - smoothstep(0.62, 1, p)) * 0.9;
        const fx = clamp(width * 0.5 + (this.activeVignette.wx - this.camX), width * 0.24, width * 0.76);
        const fy = clamp(height * 0.5 + (this.activeVignette.wy - this.camY), height * 0.28, height * 0.64) + (p - 0.5) * -14;
        const vw = Math.min(width * 0.42, height * 0.64, 410);
        const vh = vw * 0.64;

        const halo = ctx.createRadialGradient(fx, fy, vh * 0.1, fx, fy, vw * 0.66);
        halo.addColorStop(0, rgba(mixRgb(TWILIGHT.ashCool, TWILIGHT.warmOchre, warmth), env * 0.26));
        halo.addColorStop(1, rgba(TWILIGHT.warmOchre, 0));
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(fx, fy, vw * 0.66, 0, Math.PI * 2);
        ctx.fill();

        const fImg = this.getReadyImage(this.activeVignette.flash.imageKey);
        this.drawCloudFeatheredImage(ctx, fImg, fx, fy, vw, vh, env * 0.84, warmth, 0.62, elapsed, 7.3);
      }
    }

    // 13. Low-Humanity Simplex-Ash & Candidate-K Contours + Anomaly Edge Fissures
    this.drawHumanityContours(ctx, width, height, warmth, elapsed);
    this.drawAnomalyFissures(ctx, width, height, bleed, elapsed);

    // Subtle pointer hover audio cue on hover change
    if (nextHoverKey !== this.hoveredKey) {
      this.hoveredKey = nextHoverKey;
      if (this.hoveredKey && elapsed - this.lastHoverSoundAt > 0.26) {
        this.callbacks.onAudioCue('dream_hover', 0.35);
        this.lastHoverSoundAt = elapsed;
      }
    }
  }

  private drawCloudLayer(
    ctx: CanvasRenderingContext2D,
    stamps: VolumetricStampBank | null,
    width: number,
    height: number,
    warmth: number,
    elapsed: number,
    px: number,
    py: number,
    minDepth: number,
    maxDepth: number
  ): void {
    const ashAmt = clamp(1 - warmth, 0, 1);
    for (const c of this.clouds) {
      if (c.depth < minDepth || c.depth >= maxDepth) continue;
      const wx = wrapPos(c.wx + elapsed * c.driftVx, this.CLOUD_WRAP_W);
      const wy = wrapPos(c.wy + elapsed * c.driftVy, this.CLOUD_WRAP_H);
      const relX = wrapDelta(wx - wrapPos(this.camX * c.depth, this.CLOUD_WRAP_W), this.CLOUD_WRAP_W);
      const relY = wrapDelta(wy - wrapPos(this.camY * c.depth, this.CLOUD_WRAP_H), this.CLOUD_WRAP_H);
      let sx = width * 0.5 + relX;
      let sy = height * 0.5 + relY;

      if (sx + c.radius < -60 || sx - c.radius > width + 60 || sy + c.radius < -60 || sy - c.radius > height + 60) {
        continue;
      }

      // Pointer breath fluidly parts foreground & mid-field twilight mist
      let partFade = 1;
      if (this.pointerActive && c.depth >= 0.7) {
        const dx = sx - px;
        const dy = sy - py;
        const dist = Math.hypot(dx, dy);
        const partR = Math.min(width, height) * 0.34;
        if (dist < partR && dist > 1) {
          const push = (1 - dist / partR) * (1 - dist / partR);
          sx += (dx / dist) * push * 74 * c.depth;
          sy += (dy / dist) * push * 56 * c.depth;
          partFade = 1 - push * (c.depth > 1.0 ? 0.62 : 0.34);
        }
      }

      const breath = 0.94 + 0.08 * Math.sin(elapsed * 0.36 + c.phase);
      const r = c.radius * breath;
      const alpha = c.baseAlpha * partFade * (0.86 + 0.14 * Math.sin(elapsed * 0.42 + c.phase));

      if (stamps) {
        const stamp =
          c.kind === 'deep'
            ? stamps.deep
            : c.kind === 'warm'
              ? stamps.warm
              : c.kind === 'wisp'
                ? stamps.wisp
                : stamps.mid;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(c.rot + elapsed * c.rotSpeed);
        ctx.globalAlpha = clamp(alpha * (c.kind === 'warm' ? 0.22 + warmth * 0.44 : 1), 0, 1);
        ctx.drawImage(stamp, -r, -r, r * 2, r * 2);
        if (ashAmt > 0.12 && c.kind !== 'deep') {
          ctx.globalAlpha = clamp(alpha * ashAmt * 0.55, 0, 0.7);
          ctx.drawImage(stamps.ash, -r * 0.96, -r * 0.96, r * 1.92, r * 1.92);
        }
        ctx.restore();
      }
    }
  }

  private drawWakeThresholdDoorway(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    minDim: number,
    elapsed: number,
    px: number,
    py: number
  ): boolean {
    const sx = width * 0.5 + (this.WAKE_THRESHOLD_WX - this.camX);
    const sy = height * 0.5 + (this.WAKE_THRESHOLD_WY - this.camY);
    const slitH = clamp(height * 0.34, 150, 230);
    const slitW = 38;
    if (sx < -140 || sx > width + 140 || sy + slitH < -60 || sy - slitH > height + 60) {
      return false;
    }

    const isHover =
      this.pointerActive && Math.abs(px - sx) <= 78 && Math.abs(py - sy) <= slitH * 0.56;
    const pulse = 0.8 + 0.2 * Math.sin(elapsed * 1.45);
    const ice = TWILIGHT.lunarIce;

    ctx.save();

    // Soft lunar-ice frost halo surrounding the threshold aperture
    const haloR = slitH * 0.85;
    const halo = ctx.createRadialGradient(sx, sy, 6, sx, sy, haloR);
    halo.addColorStop(0, rgba(ice, (isHover ? 0.34 : 0.22) * pulse));
    halo.addColorStop(0.45, rgba(ice, (isHover ? 0.12 : 0.075) * pulse));
    halo.addColorStop(1, rgba(ice, 0));
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.ellipse(sx, sy, haloR * 0.64, haloR, 0, 0, Math.PI * 2);
    ctx.fill();

    // Inward-contracting cool acoustic ripples around the doorway
    for (let i = 0; i < 2; i++) {
      const cycle = 1 - ((elapsed * 0.36 + i * 0.5) % 1);
      const rx = 20 + cycle * 64;
      const ry = slitH * 0.32 + cycle * (slitH * 0.42);
      const alpha = Math.sin(cycle * Math.PI) * (isHover ? 0.42 : 0.26);
      ctx.strokeStyle = rgba(ice, alpha);
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Tall soft vertical frost-rimmed doorway slit
    const slitGrad = ctx.createLinearGradient(sx, sy - slitH * 0.5, sx, sy + slitH * 0.5);
    slitGrad.addColorStop(0, rgba(ice, 0));
    slitGrad.addColorStop(0.2, rgba(ice, isHover ? 0.52 : 0.36));
    slitGrad.addColorStop(0.5, rgba(ice, isHover ? 0.88 : 0.72));
    slitGrad.addColorStop(0.8, rgba(ice, isHover ? 0.52 : 0.36));
    slitGrad.addColorStop(1, rgba(ice, 0));

    ctx.fillStyle = slitGrad;
    ctx.beginPath();
    ctx.ellipse(sx, sy, isHover ? 7.5 : 5.5, slitH * 0.46, 0, 0, Math.PI * 2);
    ctx.fill();

    // Frost-rimmed doorway meniscus arcs
    ctx.strokeStyle = rgba(ice, (isHover ? 0.68 : 0.42) * pulse);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(sx, sy, slitW * 0.55, slitH * 0.5, 0, -Math.PI * 0.42, Math.PI * 0.42);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(sx, sy, slitW * 0.55, slitH * 0.5, 0, Math.PI * 0.58, Math.PI * 1.42);
    ctx.stroke();

    // Understated floating label + optional cue
    const label = CONTENT.uiCopy?.wakeThresholdLabel || 'WAKE THRESHOLD';
    const cue = (CONTENT.uiCopy?.wakeThresholdCue || '').toUpperCase();
    const labelY = clamp(sy + slitH * 0.56, 86, height - 68);
    ctx.textAlign = 'center';
    ctx.fillStyle = rgba(ice, isHover ? 0.98 : 0.84);
    ctx.font = `${Math.round(clamp(minDim * 0.023, 13, 16))}px Georgia, "Times New Roman", serif`;
    ctx.fillText(label, sx, labelY);

    if (cue) {
      ctx.fillStyle = rgba(ice, isHover ? 0.88 : 0.64);
      ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(cue, sx, labelY + 16);
    }

    ctx.restore();
    return isHover;
  }

  /**
   * Ultra-delicate warm acoustic ripple arcs drifting inward from the viewport margin
   * in the direction of the nearest unvisited Persona room (or the Wake Threshold once unlocked).
   */
  private drawPoeticWayfinding(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    warmth: number,
    elapsed: number
  ): void {
    const wakeUnlocked = this.isWakeThresholdUnlocked();
    const targetRoom =
      this.rooms.find((r) => !r.isPruned && !r.isVisited && r.isPrimary) ??
      this.rooms.find((r) => !r.isPruned && !r.isVisited) ??
      this.rooms.find((r) => r.isPrimary && !r.isPruned);
    const targetPos = wakeUnlocked
      ? { wx: this.WAKE_THRESHOLD_WX, wy: this.WAKE_THRESHOLD_WY }
      : targetRoom;
    if (!targetPos) return;

    const dx = targetPos.wx - this.camX;
    const dy = targetPos.wy - this.camY;
    const dist = Math.hypot(dx, dy);
    const onScreenThreshold = Math.min(width, height) * 0.42;
    if (dist <= onScreenThreshold) return;

    const fadeIn = smoothstep(onScreenThreshold, onScreenThreshold * 1.65, dist);
    const ang = Math.atan2(dy, dx);
    const edgeRx = width * 0.46;
    const edgeRy = height * 0.43;
    const ex = width * 0.5 + Math.cos(ang) * edgeRx;
    const ey = height * 0.5 + Math.sin(ang) * edgeRy;
    const col = wakeUnlocked
      ? TWILIGHT.lunarIce
      : mixRgb(TWILIGHT.ashCool, TWILIGHT.warmOchre, 0.35 + warmth * 0.65);

    ctx.save();
    // Soft warm glow breathing from beyond the edge of vision
    const glow = ctx.createRadialGradient(ex, ey, 4, ex, ey, 118);
    glow.addColorStop(0, rgba(col, fadeIn * (0.14 + 0.06 * Math.sin(elapsed * 1.2))));
    glow.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(ex, ey, 118, 0, Math.PI * 2);
    ctx.fill();

    // Two slow-breathing inward acoustic ripple arcs pointing toward the distant warmth
    for (let i = 0; i < 2; i++) {
      const cycle = (elapsed * 0.34 + i * 0.5) % 1;
      const arcR = 26 + cycle * 96;
      const alpha = fadeIn * Math.sin(cycle * Math.PI) * 0.34;
      ctx.strokeStyle = rgba(col, alpha);
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(ex, ey, arcR, ang + Math.PI - 0.58, ang + Math.PI + 0.58);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawHumanityContours(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    warmth: number,
    elapsed: number
  ): void {
    const ashAmt = clamp(1 - warmth, 0, 1);
    if (ashAmt <= 0.04) return;

    ctx.save();
    ctx.fillStyle = `rgba(17, 21, 29, ${(ashAmt * 0.34).toFixed(3)})`;
    ctx.fillRect(0, 0, width, height);

    ctx.lineWidth = 0.95;
    for (let i = 0; i < 6; i++) {
      const baseY = height * (0.16 + (i / 6) * 0.68);
      const alpha = ashAmt * (0.08 + 0.05 * Math.sin(elapsed * 0.45 + i * 1.4));
      ctx.strokeStyle = `rgba(196, 208, 224, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      for (let s = 0; s <= 16; s++) {
        const u = s / 16;
        const x = u * width;
        const y =
          baseY +
          Math.sin(u * 4.8 + elapsed * 0.24 + i * 1.15) * (15 + ashAmt * 20) +
          Math.cos(u * 8.4 - elapsed * 0.16 + i * 2.1) * (6 + ashAmt * 8);
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawAnomalyFissures(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    bleed: number,
    elapsed: number
  ): void {
    if (bleed <= 0.03) return;
    const minDim = Math.min(width, height);
    const pulse = 0.78 + 0.22 * Math.sin(elapsed * 0.85);
    const activeCount = Math.max(2, Math.ceil(this.cracks.length * smoothstep(0, 1, bleed)));

    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < activeCount; i++) {
      const b = this.cracks[i];
      const sx = b.edge === 0 || b.edge === 2 ? b.pos * width : b.edge === 1 ? width : 0;
      const sy = b.edge === 1 || b.edge === 3 ? b.pos * height : b.edge === 2 ? height : 0;
      const reach = b.length * minDim * (0.4 + bleed * 1.1);
      const pts: Array<{ x: number; y: number }> = [{ x: sx, y: sy }];
      let cx = sx;
      let cy = sy;
      let ang = b.angle;
      for (let s = 1; s <= 4; s++) {
        ang += Math.sin(i * 3.1 + s * 2.2) * 0.24;
        cx += Math.cos(ang) * (reach * 0.25);
        cy += Math.sin(ang) * (reach * 0.25);
        pts.push({ x: cx, y: cy });
        if (s * 0.25 > bleed + 0.16) break;
      }

      const alpha = (0.12 + bleed * 0.38) * pulse;
      ctx.strokeStyle = `rgba(218, 232, 248, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();

      for (const sp of b.splits) {
        const idx = Math.min(pts.length - 1, Math.max(1, Math.floor(sp.t * (pts.length - 1))));
        const origin = pts[idx];
        const subAng = b.angle + sp.da;
        const subLen = reach * sp.len * bleed;
        ctx.strokeStyle = `rgba(210, 224, 240, ${(alpha * 0.62).toFixed(3)})`;
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.lineTo(origin.x + Math.cos(subAng) * subLen, origin.y + Math.sin(subAng) * subLen);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

function hoveredKeyMatches(current: string, expected: string): boolean {
  return current.length > 0 && current === expected;
}
