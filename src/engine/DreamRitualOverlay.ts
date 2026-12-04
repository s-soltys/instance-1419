import dreamWorldData from '../content/dream_world.json';

export interface DreamSleepEntryOptions {
  durationSec?: number;
  humanity: number;
  anomalyBleed: number;
  onLidsClosed: () => void;
  onAudioEnvelope?: (warmth: number, tension: number, submersion: number) => void;
  onComplete?: () => void;
}

export interface DreamSleepExitOptions {
  durationSec?: number;
  yearsSlept: number;
  shiftFrom: number;
  humanity: number;
  anomalyBleed: number;
  onLidsClosed: () => void;
  onAudioEnvelope?: (warmth: number, tension: number, submersion: number) => void;
  onComplete?: () => void;
}

export interface DreamRoomMeltOptions {
  direction: 'enter_room' | 'leave_room';
  durationSec?: number;
  blurSoftness?: number;
  humanity: number;
  anomalyBleed: number;
  personaImageKey: string;
  roomLabel: string;
  originNorm?: { x: number; y: number };
  onMidpoint: () => void;
  onAudioEnvelope?: (warmth: number, tension: number, submersion: number) => void;
  onComplete?: () => void;
}

interface RitualActData {
  startSec: number;
  endSec: number;
  label: string;
  whisper: string;
}

interface FrostBranch {
  edge: 0 | 1 | 2 | 3;
  pos: number;
  reach: number;
  angle: number;
  branches: number;
}

interface PhospheneOrb {
  nx: number;
  ny: number;
  radiusFrac: number;
  phase: number;
  speed: number;
  ring: boolean;
  amberBias: number;
}

interface RainBead {
  nx: number;
  ny: number;
  radius: number;
  slideRate: number;
  phase: number;
}

interface CharcoalContour {
  points: ReadonlyArray<readonly [number, number]>;
  startAt: number;
  endAt: number;
  weight: number;
  isGuide: boolean;
}

type ActiveRitual =
  | {
      kind: 'sleep_entry';
      opts: DreamSleepEntryOptions;
      durationSec: number;
      tSec: number;
      midpointFired: boolean;
    }
  | {
      kind: 'sleep_exit';
      opts: DreamSleepExitOptions;
      durationSec: number;
      tSec: number;
      midpointFired: boolean;
    }
  | {
      kind: 'room_melt';
      opts: DreamRoomMeltOptions;
      durationSec: number;
      blurSoftness: number;
      originX: number;
      originY: number;
      tSec: number;
      midpointFired: boolean;
    };

const FONT_SERIF = "'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif";
const FONT_MONO = "ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace";

const CHAR_ASSETS = import.meta.glob('../../assets/characters/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const CHAR_URL_BY_KEY = new Map<string, string>();
for (const [globPath, url] of Object.entries(CHAR_ASSETS)) {
  const file = globPath.split('/').pop() ?? '';
  const key = file.replace(/\.webp$/i, '');
  if (key) CHAR_URL_BY_KEY.set(key, url);
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function easeOutCubic(t: number): number {
  const c = 1 - clamp01(t);
  return 1 - c * c * c;
}

function pulseBell(u: number, start: number, peak: number, end: number): number {
  if (u <= start || u >= end) return 0;
  if (u < peak) return smoothstep(start, peak, u);
  return 1 - smoothstep(peak, end, u);
}

function rgba(r: number, g: number, b: number, a: number): string {
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${clamp01(a).toFixed(4)})`;
}

function mulberry32(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildFrostBranches(seed: number): FrostBranch[] {
  const rng = mulberry32(seed);
  const out: FrostBranch[] = [];
  for (let i = 0; i < 32; i++) {
    out.push({
      edge: (i % 4) as 0 | 1 | 2 | 3,
      pos: 0.04 + rng() * 0.92,
      reach: 0.075 + rng() * 0.135,
      angle: (rng() - 0.5) * 0.62,
      branches: 3 + Math.floor(rng() * 3),
    });
  }
  return out;
}

function buildPhosphenes(seed: number): PhospheneOrb[] {
  const rng = mulberry32(seed);
  const out: PhospheneOrb[] = [];
  for (let i = 0; i < 24; i++) {
    out.push({
      nx: 0.14 + rng() * 0.72,
      ny: 0.16 + rng() * 0.68,
      radiusFrac: 0.055 + rng() * 0.14,
      phase: rng() * Math.PI * 2,
      speed: 0.18 + rng() * 0.34,
      ring: i % 3 === 0,
      amberBias: rng(),
    });
  }
  return out;
}

function buildRainBeads(seed: number): RainBead[] {
  const rng = mulberry32(seed);
  const out: RainBead[] = [];
  for (let i = 0; i < 72; i++) {
    out.push({
      nx: 0.03 + rng() * 0.94,
      ny: rng(),
      radius: 1.1 + rng() * 3.1,
      slideRate: 0.014 + rng() * 0.048,
      phase: rng() * Math.PI * 2,
    });
  }
  return out;
}

function buildCharcoalContours(): CharcoalContour[] {
  return [
    { points: [[0.05, 0.45], [0.90, 0.45]], startAt: 0.0, endAt: 0.25, weight: 1.2, isGuide: true },
    { points: [[0.38, 0.08], [0.38, 0.90]], startAt: 0.04, endAt: 0.28, weight: 1.1, isGuide: true },
    { points: [[0.03, 0.04], [0.21, 0.04], [0.21, 0.50], [0.14, 0.52], [0.03, 0.50]], startAt: 0.08, endAt: 0.42, weight: 2.7, isGuide: false },
    { points: [[0.15, 0.04], [0.15, 0.47], [0.24, 0.48]], startAt: 0.14, endAt: 0.46, weight: 2.1, isGuide: false },
    { points: [[0.17, 0.59], [0.60, 0.65], [0.50, 0.84], [0.14, 0.74], [0.17, 0.59]], startAt: 0.20, endAt: 0.58, weight: 2.8, isGuide: false },
    { points: [[0.23, 0.58], [0.28, 0.58], [0.28, 0.70], [0.24, 0.70]], startAt: 0.34, endAt: 0.66, weight: 2.2, isGuide: false },
    { points: [[0.38, 0.56], [0.44, 0.56], [0.44, 0.68], [0.39, 0.68]], startAt: 0.38, endAt: 0.70, weight: 2.2, isGuide: false },
    { points: [[0.35, 0.24], [0.38, 0.15], [0.44, 0.17], [0.45, 0.28], [0.41, 0.35], [0.36, 0.32], [0.35, 0.24]], startAt: 0.40, endAt: 0.76, weight: 3.0, isGuide: false },
    { points: [[0.33, 0.36], [0.28, 0.54], [0.34, 0.62], [0.43, 0.62]], startAt: 0.46, endAt: 0.84, weight: 2.7, isGuide: false },
    { points: [[0.46, 0.34], [0.52, 0.46], [0.50, 0.60], [0.45, 0.63]], startAt: 0.50, endAt: 0.88, weight: 2.7, isGuide: false },
    { points: [[0.02, 0.14], [0.09, 0.17], [0.10, 0.34], [0.18, 0.52], [0.14, 0.74]], startAt: 0.54, endAt: 0.92, weight: 2.4, isGuide: false },
  ];
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  anchorX = 0.36,
  anchorY = 0.5,
  zoom = 1.01
): void {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (iw <= 0 || ih <= 0) return;
  const scale = Math.max(w / iw, h / ih) * zoom;
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.drawImage(img, (w - dw) * anchorX, (h - dh) * anchorY, dw, dh);
}

export class DreamRitualOverlay {
  private readonly stageRoot: HTMLElement;
  private readonly rootEl: HTMLDivElement;
  private readonly blurEl: HTMLDivElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private readonly fastPassBtn: HTMLButtonElement;

  private readonly frostBranches = buildFrostBranches(61403);
  private readonly phosphenes = buildPhosphenes(61409);
  private readonly rainBeads = buildRainBeads(61417);
  private readonly charcoalContours = buildCharcoalContours();
  private readonly imageCache = new Map<string, HTMLImageElement>();

  private width = 1280;
  private height = 720;
  private dpr = 1;
  private resizeObserver: ResizeObserver | null = null;
  private scratchCanvas: HTMLCanvasElement | null = null;
  private scratchCtx: CanvasRenderingContext2D | null = null;
  private blurBuffer: HTMLCanvasElement | null = null;
  private blurBufferCtx: CanvasRenderingContext2D | null = null;

  private active: ActiveRitual | null = null;
  private rafId = 0;
  private lastMs = 0;
  private spaceHeld = false;
  private buttonHeld = false;
  private lastAppliedBlurPx = -1;
  private disposed = false;

  private readonly onResizeBound = () => this.resize();
  private readonly onKeyDownBound = (e: KeyboardEvent) => this.handleKeyDown(e);
  private readonly onKeyUpBound = (e: KeyboardEvent) => this.handleKeyUp(e);
  private readonly onWindowBlurBound = () => {
    this.spaceHeld = false;
    this.buttonHeld = false;
    this.syncFastPassVisual();
  };

  constructor(stageRoot: HTMLElement) {
    this.stageRoot = stageRoot;

    const existing = stageRoot.querySelector<HTMLDivElement>('#dream-ritual-overlay');
    if (existing) {
      existing.remove();
    }

    const rootEl = document.createElement('div');
    rootEl.id = 'dream-ritual-overlay';
    rootEl.className = 'dream-ritual-overlay';
    rootEl.setAttribute('aria-hidden', 'true');
    rootEl.style.position = 'fixed';
    rootEl.style.inset = '0';
    rootEl.style.zIndex = '68';
    rootEl.style.pointerEvents = 'none';
    rootEl.style.visibility = 'hidden';
    rootEl.style.opacity = '0';

    const blurEl = document.createElement('div');
    blurEl.className = 'dream-ritual-blur-layer';
    blurEl.style.position = 'absolute';
    blurEl.style.inset = '0';
    blurEl.style.pointerEvents = 'none';

    const canvas = document.createElement('canvas');
    canvas.className = 'dream-ritual-canvas';
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';

    const fastPassBtn = document.createElement('button');
    fastPassBtn.type = 'button';
    fastPassBtn.className = 'dream-ritual-fastpass';
    fastPassBtn.dataset.ritualFastpass = 'true';
    fastPassBtn.textContent = dreamWorldData.uiCopy.fastPassHint;
    fastPassBtn.style.position = 'absolute';
    fastPassBtn.style.top = 'max(54px, calc(env(safe-area-inset-top, 12px) + 42px))';
    fastPassBtn.style.right = 'max(20px, env(safe-area-inset-right, 20px))';
    fastPassBtn.style.zIndex = '4';
    fastPassBtn.style.opacity = '0';
    fastPassBtn.style.pointerEvents = 'none';
    fastPassBtn.style.border = '1px solid rgba(196, 218, 240, 0.16)';
    fastPassBtn.style.borderRadius = '2px';
    fastPassBtn.style.background = 'rgba(6, 9, 18, 0.56)';
    fastPassBtn.style.color = 'rgba(218, 232, 246, 0.78)';
    fastPassBtn.style.fontFamily = FONT_MONO;
    fastPassBtn.style.fontSize = '10px';
    fastPassBtn.style.letterSpacing = '0.16em';
    fastPassBtn.style.padding = '6px 10px';
    fastPassBtn.style.cursor = 'pointer';
    fastPassBtn.style.transition = 'opacity 0.45s ease, color 0.2s ease, border-color 0.2s ease';

    fastPassBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.buttonHeld = true;
      this.syncFastPassVisual();
    });
    const releaseBtn = () => {
      this.buttonHeld = false;
      this.syncFastPassVisual();
    };
    fastPassBtn.addEventListener('pointerup', releaseBtn);
    fastPassBtn.addEventListener('pointercancel', releaseBtn);
    fastPassBtn.addEventListener('pointerleave', releaseBtn);

    rootEl.appendChild(blurEl);
    rootEl.appendChild(canvas);
    rootEl.appendChild(fastPassBtn);
    this.stageRoot.appendChild(rootEl);

    this.rootEl = rootEl;
    this.blurEl = blurEl;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.fastPassBtn = fastPassBtn;

    this.resize();
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.stageRoot);
    }
    window.addEventListener('resize', this.onResizeBound);
    window.addEventListener('keydown', this.onKeyDownBound, { capture: true });
    window.addEventListener('keyup', this.onKeyUpBound, { capture: true });
    window.addEventListener('blur', this.onWindowBlurBound);
  }

  isActive(): boolean {
    return this.active !== null;
  }

  playSleepEntry(opts: DreamSleepEntryOptions): void {
    if (this.disposed) return;
    this.cancel();
    const durationSec = Math.max(4, opts.durationSec ?? 34);
    this.active = {
      kind: 'sleep_entry',
      opts,
      durationSec,
      tSec: 0,
      midpointFired: false,
    };
    this.activateOverlay('sleep_entry');
  }

  playSleepExit(opts: DreamSleepExitOptions): void {
    if (this.disposed) return;
    this.cancel();
    const durationSec = Math.max(4, opts.durationSec ?? 34);
    this.active = {
      kind: 'sleep_exit',
      opts,
      durationSec,
      tSec: 0,
      midpointFired: false,
    };
    this.activateOverlay('sleep_exit');
  }

  playRoomMelt(opts: DreamRoomMeltOptions): void {
    if (this.disposed) return;
    this.cancel();
    const defaultDur = opts.direction === 'enter_room' ? 6.5 : 4.2;
    const durationSec = Math.max(1.2, opts.durationSec ?? defaultDur);
    this.preloadImage(opts.personaImageKey);
    this.active = {
      kind: 'room_melt',
      opts,
      durationSec,
      blurSoftness: clamp(opts.blurSoftness ?? 1.15, 0.5, 1.8),
      originX: clamp01(opts.originNorm?.x ?? 0.42),
      originY: clamp01(opts.originNorm?.y ?? 0.46),
      tSec: 0,
      midpointFired: false,
    };
    this.activateOverlay('room_melt');
  }

  skipToEnd(): void {
    const cur = this.active;
    if (!cur) return;
    if (!cur.midpointFired) {
      cur.midpointFired = true;
      if (cur.kind === 'room_melt') {
        cur.opts.onMidpoint();
      } else {
        cur.opts.onLidsClosed();
      }
    }
    const onComplete = cur.opts.onComplete;
    const onAudio = cur.opts.onAudioEnvelope;
    this.cancel();
    onAudio?.(0, 0, 0);
    onComplete?.();
  }

  cancel(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    const prev = this.active;
    this.active = null;
    this.spaceHeld = false;
    this.buttonHeld = false;
    this.setBackdropBlur(0);
    this.hideFastPass();
    this.rootEl.classList.remove('is-active', 'is-sleep-entry', 'is-sleep-exit', 'is-room-melt');
    this.rootEl.dataset.ritualKind = '';
    this.rootEl.style.visibility = 'hidden';
    this.rootEl.style.opacity = '0';
    this.rootEl.style.pointerEvents = 'none';
    this.rootEl.setAttribute('aria-hidden', 'true');
    if (this.ctx) {
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
    prev?.opts.onAudioEnvelope?.(0, 0, 0);
  }

  dispose(): void {
    this.disposed = true;
    this.cancel();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    window.removeEventListener('resize', this.onResizeBound);
    window.removeEventListener('keydown', this.onKeyDownBound, { capture: true });
    window.removeEventListener('keyup', this.onKeyUpBound, { capture: true });
    window.removeEventListener('blur', this.onWindowBlurBound);
    if (this.scratchCanvas) {
      this.scratchCanvas.width = 0;
      this.scratchCanvas.height = 0;
      this.scratchCanvas = null;
      this.scratchCtx = null;
    }
    if (this.blurBuffer) {
      this.blurBuffer.width = 0;
      this.blurBuffer.height = 0;
      this.blurBuffer = null;
      this.blurBufferCtx = null;
    }
    this.imageCache.clear();
    this.rootEl.remove();
  }

  private activateOverlay(kind: ActiveRitual['kind']): void {
    // Blur any previously focused button so Space release after fast-pass never triggers it
    if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    this.resize();
    this.spaceHeld = false;
    this.buttonHeld = false;
    this.setBackdropBlur(0);
    this.hideFastPass();

    this.rootEl.classList.add('is-active');
    this.rootEl.classList.toggle('is-sleep-entry', kind === 'sleep_entry');
    this.rootEl.classList.toggle('is-sleep-exit', kind === 'sleep_exit');
    this.rootEl.classList.toggle('is-room-melt', kind === 'room_melt');
    this.rootEl.dataset.ritualKind = kind;
    this.rootEl.style.visibility = 'visible';
    this.rootEl.style.opacity = '1';
    this.rootEl.style.pointerEvents = 'auto';
    this.rootEl.setAttribute('aria-hidden', 'false');

    this.lastMs = performance.now();
    // Render frame 0 immediately (transparent over live scene!)
    this.renderCurrentFrame();
    this.rafId = requestAnimationFrame((now) => this.tick(now));
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (!this.active) return;
    if (e.code === 'Space' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      this.spaceHeld = true;
      this.syncFastPassVisual();
    }
  }

  private handleKeyUp(e: KeyboardEvent): void {
    if (e.code === 'Space' || e.key === ' ') {
      if (this.spaceHeld || this.active) {
        e.preventDefault();
        e.stopPropagation();
        this.spaceHeld = false;
        this.syncFastPassVisual();
      }
    }
  }

  private syncFastPassVisual(): void {
    const accelerating = this.spaceHeld || this.buttonHeld;
    this.fastPassBtn.classList.toggle('is-accelerating', accelerating);
    this.fastPassBtn.style.color = accelerating
      ? 'rgba(244, 210, 148, 0.98)'
      : 'rgba(218, 232, 246, 0.78)';
    this.fastPassBtn.style.borderColor = accelerating
      ? 'rgba(235, 176, 98, 0.56)'
      : 'rgba(196, 218, 240, 0.16)';
  }

  private showFastPass(): void {
    if (this.fastPassBtn.style.opacity !== '1') {
      this.fastPassBtn.style.opacity = '1';
      this.fastPassBtn.style.pointerEvents = 'auto';
    }
  }

  private hideFastPass(): void {
    this.fastPassBtn.style.opacity = '0';
    this.fastPassBtn.style.pointerEvents = 'none';
    this.fastPassBtn.classList.remove('is-accelerating');
  }

  private setBackdropBlur(px: number): void {
    // Quantize to >= 0.75px steps so software GPUs never thrash per-frame backdrop-filter recomposites
    const stepped = px <= 0.35 ? 0 : Math.round(px / 0.75) * 0.75;
    if (Math.abs(stepped - this.lastAppliedBlurPx) < 0.7) return;
    this.lastAppliedBlurPx = stepped;
    const val = stepped >= 0.7 ? `blur(${stepped.toFixed(2)}px)` : 'none';
    this.blurEl.style.backdropFilter = val;
    (this.blurEl.style as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter = val;
  }

  private resize(): void {
    const rect = this.stageRoot.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || window.innerWidth || 1280));
    const h = Math.max(1, Math.round(rect.height || window.innerHeight || 720));
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.width = w;
    this.height = h;
    this.dpr = dpr;
    const bw = Math.round(w * dpr);
    const bh = Math.round(h * dpr);
    if (this.canvas.width !== bw || this.canvas.height !== bh) {
      this.canvas.width = bw;
      this.canvas.height = bh;
    }
  }

  private ensureScratch(w: number, h: number): CanvasRenderingContext2D | null {
    if (typeof document === 'undefined') return null;
    const iw = Math.max(1, Math.round(w));
    const ih = Math.max(1, Math.round(h));
    if (!this.scratchCanvas) {
      this.scratchCanvas = document.createElement('canvas');
      this.scratchCtx = this.scratchCanvas.getContext('2d');
    }
    if (this.scratchCanvas.width !== iw || this.scratchCanvas.height !== ih) {
      this.scratchCanvas.width = iw;
      this.scratchCanvas.height = ih;
    }
    return this.scratchCtx;
  }

  private ensureBlurBuffer(w: number, h: number, divisor: number): CanvasRenderingContext2D | null {
    if (typeof document === 'undefined') return null;
    const bw = Math.max(48, Math.round(w / divisor));
    const bh = Math.max(28, Math.round(h / divisor));
    if (!this.blurBuffer) {
      this.blurBuffer = document.createElement('canvas');
      this.blurBufferCtx = this.blurBuffer.getContext('2d');
    }
    if (this.blurBuffer.width !== bw || this.blurBuffer.height !== bh) {
      this.blurBuffer.width = bw;
      this.blurBuffer.height = bh;
    }
    return this.blurBufferCtx;
  }

  private preloadImage(imageKey: string): HTMLImageElement | null {
    const normalized = imageKey.replace(/^.*\//, '').replace(/\.webp$/i, '');
    const cached = this.imageCache.get(normalized);
    if (cached) return cached;
    const url = CHAR_URL_BY_KEY.get(normalized) ?? CHAR_URL_BY_KEY.get('dream_spouse_impasto');
    if (!url || typeof Image === 'undefined') return null;
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    this.imageCache.set(normalized, img);
    return img;
  }

  private getReadyPersonaImage(imageKey: string): HTMLImageElement | null {
    const img = this.preloadImage(imageKey);
    if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
      return img;
    }
    const fallback = this.preloadImage('dream_spouse_impasto');
    if (fallback && fallback.complete && fallback.naturalWidth > 0 && fallback.naturalHeight > 0) {
      return fallback;
    }
    return null;
  }

  private tick(nowMs: number): void {
    const cur = this.active;
    if (!cur || this.disposed) return;

    const rawDt = Math.min(0.25, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;

    // Gentle 6x fast-pass acceleration when holding Space or fast-pass button (never hard-cuts!)
    const speedMul = this.spaceHeld || this.buttonHeld ? 6.0 : 1.0;
    cur.tSec = Math.min(cur.durationSec, cur.tSec + rawDt * speedMul);

    // Reveal subtle bottom-right fast-pass hint after 2.0s during 34s rituals
    if (cur.kind !== 'room_melt' && cur.tSec >= 2.0 && cur.tSec < cur.durationSec - 1.5) {
      this.showFastPass();
    } else if (cur.kind !== 'room_melt' && cur.tSec >= cur.durationSec - 1.5) {
      this.hideFastPass();
    }

    // Fire guaranteed opaque-midpoint swaps cleanly ONCE!
    if (!cur.midpointFired) {
      if (cur.kind === 'sleep_entry') {
        const swapTime = (16.5 / 34) * cur.durationSec;
        if (cur.tSec >= swapTime) {
          cur.midpointFired = true;
          cur.opts.onLidsClosed();
        }
      } else if (cur.kind === 'sleep_exit') {
        const swapTime = (14.0 / 34) * cur.durationSec;
        if (cur.tSec >= swapTime) {
          cur.midpointFired = true;
          cur.opts.onLidsClosed();
        }
      } else if (cur.kind === 'room_melt') {
        const midFrac = cur.opts.direction === 'enter_room' ? 2.8 / 6.5 : 0.48;
        if (cur.tSec >= midFrac * cur.durationSec) {
          cur.midpointFired = true;
          cur.opts.onMidpoint();
        }
      }
    }

    this.renderCurrentFrame();

    if (cur.tSec >= cur.durationSec) {
      const onComplete = cur.opts.onComplete;
      const onAudio = cur.opts.onAudioEnvelope;
      this.cancel();
      onAudio?.(0, 0, 0);
      onComplete?.();
      return;
    }

    this.rafId = requestAnimationFrame((t) => this.tick(t));
  }

  private renderCurrentFrame(): void {
    const cur = this.active;
    const ctx = this.ctx;
    if (!cur || !ctx) return;

    const w = this.width;
    const h = this.height;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (cur.kind === 'sleep_entry') {
      this.renderSleepEntry(ctx, w, h, cur);
    } else if (cur.kind === 'sleep_exit') {
      this.renderSleepExit(ctx, w, h, cur);
    } else {
      this.renderRoomMelt(ctx, w, h, cur);
    }
  }

  // =========================================================================
  // 1. TRUE ALPHA-MASKED 34s R2-A SLEEP ENTRY (Live 3D Sky -> Live Dream Cloud)
  // =========================================================================
  private renderSleepEntry(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    cur: Extract<ActiveRitual, { kind: 'sleep_entry' }>
  ): void {
    const dur = cur.durationSec;
    const t = cur.tSec;
    const u = clamp01(t / dur);
    // Scaled canonical seconds (0..34) so timing curves stay identical even if durationSec varies
    const canonT = u * 34;

    // Eyelid openness:
    // 0..6.5s: 1.0 (completely transparent over live 3D sky)
    // 6.5..15.5s: droops smoothly shut with gentle half-blink hesitation around 11.8s -> 0.0 at 15.5s!
    // 15.5..20.5s: 0.0 (100% OPAQUE CLOSED — onLidsClosed fires at 16.5s!)
    // 20.5..34.0s: flutters and lifts smoothly open onto LIVE DreamWorldScene -> 1.0 by 33.4s!
    let eyelidOpen: number;
    if (canonT < 6.5) {
      eyelidOpen = 1.0;
    } else if (canonT < 15.5) {
      const closeP = smootherstep(6.5, 15.5, canonT);
      const flutter = pulseBell(canonT, 10.6, 11.8, 13.0) * 0.12;
      eyelidOpen = clamp01(1 - closeP + flutter);
    } else if (canonT < 20.5) {
      eyelidOpen = 0.0;
    } else {
      const openP = smootherstep(20.5, 33.4, canonT);
      const wakeFlutter = -pulseBell(canonT, 22.0, 23.0, 24.2) * 0.05;
      eyelidOpen = clamp01(openP + wakeFlutter);
    }

    // Smooth CSS backdrop-filter blur over the LIVE scene visible through the transparent slit!
    // Skip backdrop-filter entirely while lids are 100% opaque closed to save GPU fillrate.
    let blurPx = 0;
    if (canonT < 15.5) {
      blurPx = smoothstep(5.5, 15.0, canonT) * 14;
    } else if (canonT > 20.5) {
      blurPx = (1 - smoothstep(20.5, 31.8, canonT)) * 12;
    }
    this.setBackdropBlur(blurPx);

    // Subtle drowsy ~2.4 deg head-tilt angle on eyelids
    const tiltEnv = pulseBell(canonT, 6.0, 17.5, 33.0);
    const headTiltRad = Math.sin(t * 0.42) * ((2.4 * Math.PI) / 180) * tiltEnv;

    // 1. Subtle perimeter twilight-indigo dimming & coolant frost mist over LIVE 3D sky (0..16s)
    const rimDim = pulseBell(canonT, 0.4, 14.0, 32.5);
    if (rimDim > 0.01 && eyelidOpen > 0.01) {
      const vg = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.24, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.62);
      vg.addColorStop(0, 'rgba(6, 8, 18, 0)');
      vg.addColorStop(0.7, rgba(8, 11, 24, 0.24 * rimDim));
      vg.addColorStop(1, rgba(5, 7, 16, 0.66 * rimDim));
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);
    }

    const frostA = pulseBell(canonT, 5.5, 11.8, 17.2);
    if (frostA > 0.01) {
      this.drawPerimeterFrost(ctx, w, h, t, frostA);
    }

    // 2. Curved biological eyelids (TRUE ALPHA MASK — transparent slit in middle, opaque indigo-obsidian lids!)
    this.drawBiologicalEyelids(ctx, w, h, eyelidOpen, headTiltRad, smoothstep(14.0, 26.0, canonT));

    // 3. Guaranteed 100% opaque closed-lid velvet dark veil during [15.5s..20.5s] so layer swap is 100% invisible!
    const opaqueSeal =
      canonT >= 15.5 && canonT <= 20.5
        ? 1.0
        : canonT < 15.5
        ? smoothstep(14.9, 15.5, canonT)
        : 1 - smoothstep(20.5, 21.4, canonT);
    if (opaqueSeal > 0.005) {
      ctx.fillStyle = rgba(6, 8, 17, opaqueSeal);
      ctx.fillRect(0, 0, w, h);
    }

    // 4. Soft twilight_indigo + muted amber retinal phosphenes breathing inside closed dark (15.5..24.5s)
    const phosA = pulseBell(canonT, 15.4, 19.6, 25.0);
    if (phosA > 0.01) {
      this.drawTwilightPhosphenes(ctx, w, h, t, phosA, smoothstep(17.5, 23.0, canonT), cur.opts.humanity / 100);
    }

    // Subtle recursive hairline edge fissures in late Shifts 4-6 when anomalyBleed is elevated
    if (cur.opts.anomalyBleed > 20 && opaqueSeal > 0.1) {
      this.drawAnomalyEdgeFissures(ctx, w, h, t, (cur.opts.anomalyBleed / 100) * opaqueSeal * 0.55);
    }

    // 5. Subtle poetic whispers from dream_world.json
    const act = this.resolveAct(dreamWorldData.r2aEnterActs, canonT, 34);
    if (act.whisper && act.alpha > 0.01) {
      this.drawWhisper(ctx, w, h, act.whisper, act.alpha, smoothstep(16.0, 30.0, canonT));
    }

    // Audio envelope synced cleanly with visual immersion
    const warmth = clamp01(lerp(0.08, 0.88, smootherstep(15.5, 31.0, canonT)));
    const tension = clamp01(0.14 + frostA * 0.28 - phosA * 0.08);
    const submersion = clamp01(smootherstep(7.0, 18.0, canonT) * 0.96 - smoothstep(28.0, 34.0, canonT) * 0.14);
    cur.opts.onAudioEnvelope?.(warmth, tension, submersion);
  }

  // =========================================================================
  // 2. TRUE ALPHA-MASKED 34s R2-A SLEEP EXIT (Live Dream -> Live 3D Sky)
  // =========================================================================
  private renderSleepExit(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    cur: Extract<ActiveRitual, { kind: 'sleep_exit' }>
  ): void {
    const dur = cur.durationSec;
    const t = cur.tSec;
    const u = clamp01(t / dur);
    const canonT = u * 34;

    // Eyelid openness:
    // 0..12.0s: smoothly closes over LIVE Dream layer -> 0.0 at 12.0s
    // 12.0..23.0s: 0.0 (100% OPAQUE CLOSED — cryo years tick, onLidsClosed fires at 14.0s!)
    // 23.0..34.0s: crisp optical focus pull opens directly onto LIVE 3D Starfield -> 1.0 by 33.2s
    let eyelidOpen: number;
    if (canonT < 2.2) {
      eyelidOpen = 1.0;
    } else if (canonT < 12.0) {
      eyelidOpen = 1 - smootherstep(2.2, 12.0, canonT);
    } else if (canonT < 23.0) {
      eyelidOpen = 0.0;
    } else {
      eyelidOpen = easeOutCubic((canonT - 23.0) / 9.8);
    }

    let blurPx = 0;
    if (canonT < 12.0) {
      blurPx = smoothstep(2.5, 11.8, canonT) * 13;
    } else if (canonT > 23.0) {
      // Crisp cold optical focus snap onto live 3D stars
      blurPx = (1 - smoothstep(23.2, 29.2, canonT)) * 10;
    }
    this.setBackdropBlur(blurPx);

    const headTiltRad = Math.sin(t * 0.34) * ((1.2 * Math.PI) / 180) * (1 - smoothstep(24.0, 31.0, canonT));

    // Subtle cooling slate mist around edges before closure
    const coolMist = pulseBell(canonT, 0.5, 8.5, 13.0);
    if (coolMist > 0.01 && eyelidOpen > 0.01) {
      const vg = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.24, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.62);
      vg.addColorStop(0, 'rgba(8, 12, 20, 0)');
      vg.addColorStop(1, rgba(6, 10, 18, 0.58 * coolMist));
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);
    }

    // Crisp evaporating wake frost along outer glass rim (23..30s)
    const wakeFrost = pulseBell(canonT, 22.8, 25.4, 30.2) * 0.72;
    if (wakeFrost > 0.01) {
      this.drawPerimeterFrost(ctx, w, h, t, wakeFrost);
    }

    // Curved biological eyelids
    this.drawBiologicalEyelids(ctx, w, h, eyelidOpen, headTiltRad, 1 - smoothstep(9.0, 16.0, canonT));

    // Guaranteed 100% opaque cryo darkness during [12.0s..23.0s]
    const opaqueSeal =
      canonT >= 12.0 && canonT <= 23.0
        ? 1.0
        : canonT < 12.0
        ? smoothstep(11.4, 12.0, canonT)
        : 1 - smoothstep(23.0, 23.9, canonT);
    if (opaqueSeal > 0.005) {
      ctx.fillStyle = rgba(4, 6, 12, opaqueSeal);
      ctx.fillRect(0, 0, w, h);
    }

    // Restrained cryo-hibernation elapsed years drift line inside [12.5s..22.6s]
    const cryoA = pulseBell(canonT, 12.4, 16.8, 22.8);
    if (cryoA > 0.01) {
      const yrProg = smoothstep(13.0, 22.0, canonT);
      this.drawCryoHorizon(ctx, w, h, cryoA, yrProg, cur.opts.yearsSlept, cur.opts.shiftFrom);
    }

    // Poetic whispers from dream_world.json
    const act = this.resolveAct(dreamWorldData.r2aExitActs, canonT, 34);
    if (act.whisper && act.alpha > 0.01) {
      this.drawWhisper(ctx, w, h, act.whisper, act.alpha, 1 - smoothstep(8.0, 24.0, canonT));
    }

    const warmth = clamp01(lerp(0.86, 0.05, smootherstep(3.0, 25.0, canonT)));
    const tension = clamp01(0.14 + cryoA * 0.28 + wakeFrost * 0.24);
    const submersion = clamp01(lerp(0.84, 0.02, smootherstep(10.0, 30.0, canonT)));
    cur.opts.onAudioEnvelope?.(warmth, tension, submersion);
  }

  // =========================================================================
  // 3. TRUE ALPHA-MASKED D2 FROSTED SURFACE MELT -> OIL (6.5s enter / 4.2s leave)
  // =========================================================================
  private renderRoomMelt(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    cur: Extract<ActiveRitual, { kind: 'room_melt' }>
  ): void {
    const dur = cur.durationSec;
    const t = cur.tSec;
    const u = clamp01(t / dur);
    const isEnter = cur.opts.direction === 'enter_room';
    const midFrac = isEnter ? 2.8 / 6.5 : 0.48;
    const blurSoft = cur.blurSoftness;
    const humanityUnit = clamp01(cur.opts.humanity / 100);

    // Phase A (0 -> midFrac): Veil swells from clicked surface point until 100% opaque at midpoint
    // Phase B (midFrac -> 1.0): Veil melts radially outward to 0% alpha revealing the EXACT LIVE layer underneath!
    const inP = smootherstep(0, midFrac, u);
    const outP = smootherstep(midFrac, 1.0, u);
    const veilStrength = u <= midFrac ? inP : 1 - outP;

    // Smooth CSS backdrop-filter softening the LIVE underlying DreamWorldScene / DreamCanvas
    const liveBlur = (u <= midFrac ? smoothstep(0.02, midFrac, u) : 1 - smoothstep(midFrac, 0.92, u)) * 12 * blurSoft;
    this.setBackdropBlur(liveBlur);

    // Center focus migrates organically from clicked point in cloud -> room focal point (0.36, 0.45)
    const cx = lerp(cur.originX, 0.36, smoothstep(0.05, 0.72, u)) * w;
    const cy = lerp(cur.originY, 0.45, smoothstep(0.05, 0.72, u)) * h;
    const maxR = Math.hypot(w, h) * 0.94;

    const sCtx = this.ensureScratch(w, h);
    if (sCtx && this.scratchCanvas) {
      sCtx.clearRect(0, 0, this.scratchCanvas.width, this.scratchCanvas.height);

      // Build the opaque frosted underpainting veil onto scratchCanvas
      // 1) Twilight-indigo frosted mist base
      const baseG = sCtx.createRadialGradient(cx, cy, 8, w * 0.46, h * 0.5, maxR);
      baseG.addColorStop(0, '#1e2138');
      baseG.addColorStop(0.5, '#121529');
      baseG.addColorStop(1, '#080a16');
      sCtx.fillStyle = baseG;
      sCtx.fillRect(0, 0, w, h);

      // 2) Softly blurred wet underpainting preview of the actual persona room!
      const personaImg = this.getReadyPersonaImage(cur.opts.personaImageKey);
      const previewAlpha = isEnter ? smoothstep(0.14, 0.65, u) : 1 - smoothstep(0.35, 0.88, u);
      if (personaImg && previewAlpha > 0.01) {
        const previewBlurPx = lerp(16, 6.5, isEnter ? u : 1 - u) * blurSoft;
        this.drawSoftBlurredInto(sCtx, w, h, previewBlurPx, previewAlpha * 0.92, (bCtx, bw, bh) => {
          drawCoverImage(bCtx, personaImg, bw, bh, 0.36, 0.5, lerp(1.045, 1.01, isEnter ? u : 1 - u));
          // Warm wet umber/ochre underpainting glaze wash
          bCtx.save();
          bCtx.globalCompositeOperation = 'multiply';
          bCtx.fillStyle = rgba(218, 178, 134, lerp(0.55, 0.16, humanityUnit * (isEnter ? u : 1 - u)));
          bCtx.fillRect(0, 0, bw, bh);
          bCtx.restore();
        });
      }

      // 3) Heavily blurred soft charcoal & warm graphite room contours emerging in the middle haze!
      const charcoalA = pulseBell(u, 0.12, midFrac + 0.08, 0.84) * 0.82;
      if (charcoalA > 0.01) {
        const charProgress = isEnter ? smoothstep(0.08, 0.62, u) : 1 - smoothstep(0.34, 0.86, u);
        this.drawBlurredCharcoalInto(sCtx, w, h, charProgress, charcoalA, 9.5 * blurSoft);
      }

      // 4) Frosted condensation shimmer + delicate sliding rain beads along unmelted rim
      const frostSheen = sCtx.createRadialGradient(cx, cy, Math.min(w, h) * 0.08, cx, cy, maxR * 0.72);
      frostSheen.addColorStop(0, rgba(226, 184, 128, 0.20 * veilStrength));
      frostSheen.addColorStop(0.55, rgba(144, 166, 206, 0.16 * veilStrength));
      frostSheen.addColorStop(1, rgba(18, 22, 42, 0.42 * veilStrength));
      sCtx.fillStyle = frostSheen;
      sCtx.fillRect(0, 0, w, h);

      const beadA = pulseBell(u, 0.05, midFrac, 0.92) * 0.48;
      if (beadA > 0.01) {
        sCtx.fillStyle = rgba(206, 222, 242, beadA);
        for (let i = 0; i < this.rainBeads.length; i++) {
          const b = this.rainBeads[i];
          const bx = b.nx * w;
          const by = (((b.ny + t * b.slideRate) % 1.06) + 1.06) % 1.06 * h;
          sCtx.beginPath();
          sCtx.ellipse(bx, by, b.radius * 0.7, b.radius * 1.32, 0, 0, Math.PI * 2);
          sCtx.fill();
        }
      }

      // 5) TRUE ALPHA MASKING:
      //    Phase A (0..midFrac): Soft feathered bloom growing outward from clicked point to 100% opaque coverage!
      //    Phase B (midFrac..1): Soft feathered melt hole expanding outward from focal center -> reveals LIVE DreamCanvas!
      if (u < midFrac) {
        const bloomR = maxR * (0.12 + Math.pow(inP, 0.78) * 1.25);
        const maskA = smoothstep(0.0, 0.25, inP);
        const sealAll = smoothstep(0.76, 0.99, inP); // guarantees 100% solid full-viewport coverage before midpoint!
        sCtx.save();
        sCtx.globalCompositeOperation = 'destination-in';
        const mg = sCtx.createRadialGradient(cx, cy, bloomR * 0.22, cx, cy, bloomR);
        mg.addColorStop(0, rgba(255, 255, 255, clamp01(maskA + sealAll)));
        mg.addColorStop(0.68, rgba(255, 255, 255, clamp01(maskA * 0.88 + sealAll)));
        mg.addColorStop(1, rgba(255, 255, 255, sealAll));
        sCtx.fillStyle = mg;
        sCtx.fillRect(0, 0, w, h);
        sCtx.restore();
      } else {
        // Phase B: Punch an organic feathered melting hole from center outward!
        const holeR = maxR * Math.pow(outP, 0.85) * 1.18;
        const fadeRest = smoothstep(0.76, 0.995, outP);
        sCtx.save();
        sCtx.globalCompositeOperation = 'destination-out';
        const lobes: ReadonlyArray<readonly [number, number, number]> = [
          [0, 0, 1.0],
          [-0.10, -0.05, 0.72],
          [0.12, 0.04, 0.68],
          [-0.04, 0.11, 0.62],
          [0.07, -0.10, 0.58],
        ];
        for (let i = 0; i < lobes.length; i++) {
          const lx = cx + lobes[i][0] * holeR;
          const ly = cy + lobes[i][1] * holeR;
          const lr = Math.max(4, holeR * lobes[i][2]);
          const hg = sCtx.createRadialGradient(lx, ly, lr * 0.14, lx, ly, lr);
          hg.addColorStop(0, 'rgba(0, 0, 0, 1)');
          hg.addColorStop(0.65, 'rgba(0, 0, 0, 0.86)');
          hg.addColorStop(1, 'rgba(0, 0, 0, 0)');
          sCtx.fillStyle = hg;
          sCtx.beginPath();
          sCtx.arc(lx, ly, lr, 0, Math.PI * 2);
          sCtx.fill();
        }
        if (fadeRest > 0.01) {
          sCtx.fillStyle = rgba(0, 0, 0, fadeRest);
          sCtx.fillRect(0, 0, w, h);
        }
        sCtx.restore();
      }

      ctx.drawImage(this.scratchCanvas, 0, 0, w, h);
    }

    if (cur.opts.anomalyBleed > 20 && veilStrength > 0.08) {
      this.drawAnomalyEdgeFissures(ctx, w, h, t, (cur.opts.anomalyBleed / 100) * veilStrength * 0.48);
    }

    // Subtle poetic whisper + crisp room label during enter_room (fades cleanly out well before end so dialogue never overlaps!)
    if (isEnter) {
      const canonT = u * 6.5;
      const act = this.resolveAct(dreamWorldData.d2MeltActs, canonT, 6.5);
      const envFade = pulseBell(u, 0.04, 0.38, 0.86);
      if (envFade > 0.01) {
        this.drawWhisper(
          ctx,
          w,
          h,
          act.whisper,
          clamp01(Math.max(0.62, act.alpha) * envFade),
          smoothstep(0.12, 0.78, u),
          cur.opts.roomLabel,
          envFade
        );
      }
    }

    const warmth = clamp01(isEnter ? lerp(0.58, 0.94, u) : lerp(0.92, 0.58, u));
    const tension = clamp01(0.12 + pulseBell(u, 0.10, midFrac, 0.86) * 0.22);
    const submersion = clamp01(isEnter ? lerp(0.84, 0.68, u) : lerp(0.68, 0.84, u));
    cur.opts.onAudioEnvelope?.(warmth, tension, submersion);
  }

  // =========================================================================
  // PROCEDURAL DRAWING HELPERS
  // =========================================================================
  private drawSoftBlurredInto(
    target: CanvasRenderingContext2D,
    w: number,
    h: number,
    blurPx: number,
    alpha: number,
    drawFn: (bCtx: CanvasRenderingContext2D, bw: number, bh: number) => void
  ): void {
    const a = clamp01(alpha);
    if (a <= 0.005) return;
    const safeBlur = clamp(blurPx, 0, 24);
    // Fast downsampled bilinear softening (avoids expensive software-GPU ctx.filter stalls while staying dreamy & painterly)
    const divisor = clamp(2.4 + safeBlur * 0.52, 2.4, 10.5);
    const bCtx = this.ensureBlurBuffer(w, h, divisor);
    if (!bCtx || !this.blurBuffer) {
      target.save();
      target.globalAlpha = a;
      drawFn(target, w, h);
      target.restore();
      return;
    }

    const bw = this.blurBuffer.width;
    const bh = this.blurBuffer.height;
    bCtx.clearRect(0, 0, bw, bh);
    bCtx.save();
    drawFn(bCtx, bw, bh);
    bCtx.restore();

    target.save();
    target.globalAlpha = a;
    target.imageSmoothingEnabled = true;
    const padX = Math.min(20, safeBlur * 1.1);
    const padY = Math.min(16, safeBlur * 0.9);
    target.drawImage(this.blurBuffer, -padX, -padY, w + padX * 2, h + padY * 2);
    target.restore();
  }

  private drawBlurredCharcoalInto(
    target: CanvasRenderingContext2D,
    w: number,
    h: number,
    progress: number,
    alpha: number,
    blurPx: number
  ): void {
    if (progress <= 0.005 || alpha <= 0.01) return;
    this.drawSoftBlurredInto(target, w, h, blurPx, alpha, (bCtx, bw, bh) => {
      bCtx.lineCap = 'round';
      bCtx.lineJoin = 'round';
      const scaleW = bw / Math.max(1, w);
      for (let i = 0; i < this.charcoalContours.length; i++) {
        const c = this.charcoalContours[i];
        const lp = smoothstep(c.startAt, c.endAt, progress);
        if (lp <= 0.005) continue;
        const pts = c.points;
        const totalSegs = pts.length - 1;
        const segPos = lp * totalSegs;
        const fullSegs = Math.floor(segPos);
        const frac = segPos - fullSegs;
        bCtx.strokeStyle = c.isGuide ? 'rgba(188, 206, 232, 0.36)' : 'rgba(232, 214, 184, 0.78)';
        bCtx.lineWidth = Math.max(1.2, c.weight * 1.8 * scaleW);
        bCtx.beginPath();
        bCtx.moveTo(pts[0][0] * bw, pts[0][1] * bh);
        for (let s = 1; s <= fullSegs && s < pts.length; s++) {
          bCtx.lineTo(pts[s][0] * bw, pts[s][1] * bh);
        }
        if (fullSegs < totalSegs) {
          const p0 = pts[fullSegs];
          const p1 = pts[fullSegs + 1];
          bCtx.lineTo(lerp(p0[0], p1[0], frac) * bw, lerp(p0[1], p1[1], frac) * bh);
        }
        bCtx.stroke();
      }
    });
  }

  private drawBiologicalEyelids(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    openness: number,
    headTiltRad: number,
    warmth: number
  ): void {
    const open = clamp01(openness);
    if (open >= 0.996) return;

    const diag = Math.hypot(w, h);
    const spanW = diag * 0.68;
    const halfGap = lerp(0, h * 0.76, Math.pow(open, 0.9));
    const archCurve = lerp(0.03, 0.22, open) * h;
    const feather = lerp(28, 86, open);

    // Velvet twilight-indigo lid tone (deep obsidian-indigo, zero muddy gray!)
    const lidR = Math.round(lerp(5, 9, warmth));
    const lidG = Math.round(lerp(7, 10, warmth));
    const lidB = Math.round(lerp(14, 20, warmth));

    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.rotate(headTiltRad);

    const upperY = -halfGap;
    const upperGrad = ctx.createLinearGradient(0, upperY - feather, 0, upperY + feather * 0.48);
    upperGrad.addColorStop(0, `rgb(${lidR}, ${lidG}, ${lidB})`);
    upperGrad.addColorStop(0.68, rgba(lidR, lidG, lidB, 0.97));
    upperGrad.addColorStop(1, rgba(lidR, lidG, lidB, 0));

    ctx.fillStyle = `rgb(${lidR}, ${lidG}, ${lidB})`;
    ctx.beginPath();
    ctx.moveTo(-spanW, -diag);
    ctx.lineTo(spanW, -diag);
    ctx.lineTo(spanW, upperY + archCurve * 0.5);
    ctx.quadraticCurveTo(0, upperY - archCurve, -spanW, upperY + archCurve * 0.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = upperGrad;
    ctx.beginPath();
    ctx.moveTo(-spanW, upperY + archCurve * 0.5 - feather);
    ctx.quadraticCurveTo(0, upperY - archCurve - feather, spanW, upperY + archCurve * 0.5 - feather);
    ctx.lineTo(spanW, upperY + archCurve * 0.5 + feather * 0.55);
    ctx.quadraticCurveTo(0, upperY - archCurve + feather * 0.55, -spanW, upperY + archCurve * 0.5 + feather * 0.55);
    ctx.closePath();
    ctx.fill();

    const lowerY = halfGap;
    const lowerGrad = ctx.createLinearGradient(0, lowerY + feather, 0, lowerY - feather * 0.48);
    lowerGrad.addColorStop(0, `rgb(${lidR}, ${lidG}, ${lidB})`);
    lowerGrad.addColorStop(0.68, rgba(lidR, lidG, lidB, 0.97));
    lowerGrad.addColorStop(1, rgba(lidR, lidG, lidB, 0));

    ctx.fillStyle = `rgb(${lidR}, ${lidG}, ${lidB})`;
    ctx.beginPath();
    ctx.moveTo(-spanW, diag);
    ctx.lineTo(spanW, diag);
    ctx.lineTo(spanW, lowerY - archCurve * 0.35);
    ctx.quadraticCurveTo(0, lowerY + archCurve * 0.85, -spanW, lowerY - archCurve * 0.35);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = lowerGrad;
    ctx.beginPath();
    ctx.moveTo(-spanW, lowerY - archCurve * 0.35 + feather);
    ctx.quadraticCurveTo(0, lowerY + archCurve * 0.85 + feather, spanW, lowerY - archCurve * 0.35 + feather);
    ctx.lineTo(spanW, lowerY - archCurve * 0.35 - feather * 0.55);
    ctx.quadraticCurveTo(0, lowerY + archCurve * 0.85 - feather * 0.55, -spanW, lowerY - archCurve * 0.35 - feather * 0.55);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  private drawPerimeterFrost(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    tSec: number,
    intensity: number
  ): void {
    const a = clamp01(intensity);
    if (a <= 0.01) return;

    ctx.save();
    const vg = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.56);
    vg.addColorStop(0, 'rgba(164, 206, 238, 0)');
    vg.addColorStop(0.7, rgba(154, 198, 232, 0.08 * a));
    vg.addColorStop(1, rgba(182, 218, 246, 0.28 * a));
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    const minDim = Math.min(w, h);
    const breath = 0.92 + 0.08 * Math.sin(tSec * 1.4);
    ctx.lineWidth = 0.9;
    for (let i = 0; i < this.frostBranches.length; i++) {
      const f = this.frostBranches[i];
      let sx = 0;
      let sy = 0;
      let baseAngle = 0;
      if (f.edge === 0) {
        sx = f.pos * w;
        sy = 0;
        baseAngle = Math.PI * 0.5 + f.angle;
      } else if (f.edge === 1) {
        sx = w;
        sy = f.pos * h;
        baseAngle = Math.PI + f.angle;
      } else if (f.edge === 2) {
        sx = f.pos * w;
        sy = h;
        baseAngle = -Math.PI * 0.5 + f.angle;
      } else {
        sx = 0;
        sy = f.pos * h;
        baseAngle = f.angle;
      }

      const len = f.reach * minDim * a * breath;
      const ex = sx + Math.cos(baseAngle) * len;
      const ey = sy + Math.sin(baseAngle) * len;

      ctx.strokeStyle = rgba(190, 224, 248, 0.26 * a);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      for (let b = 1; b <= f.branches; b++) {
        const frac = b / (f.branches + 1);
        const bx = lerp(sx, ex, frac);
        const by = lerp(sy, ey, frac);
        const subLen = len * (1 - frac * 0.65) * 0.34;
        ctx.strokeStyle = rgba(176, 214, 242, 0.18 * a);
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(baseAngle + 0.58) * subLen, by + Math.sin(baseAngle + 0.58) * subLen);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(baseAngle - 0.58) * subLen, by + Math.sin(baseAngle - 0.58) * subLen);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  private drawTwilightPhosphenes(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    tSec: number,
    alpha: number,
    warmShift: number,
    humanityUnit: number
  ): void {
    const a = clamp01(alpha);
    if (a <= 0.01) return;
    const minDim = Math.min(w, h);
    const amberScale = clamp01(0.35 + humanityUnit * 0.65);

    ctx.save();
    for (let i = 0; i < this.phosphenes.length; i++) {
      const p = this.phosphenes[i];
      const px = (p.nx + Math.sin(tSec * p.speed + p.phase) * 0.065) * w;
      const py = (p.ny + Math.cos(tSec * p.speed * 0.8 + p.phase) * 0.055) * h;
      const rad = minDim * p.radiusFrac * (0.85 + 0.22 * Math.sin(tSec * 0.65 + p.phase));

      // Twilight-indigo mist phosphenes with subtle muted amber warmth hints
      const r = lerp(74 + p.amberBias * 38, 178 + p.amberBias * 44 * amberScale, warmShift * p.amberBias);
      const g = lerp(84 + p.amberBias * 30, 146 + p.amberBias * 32 * amberScale, warmShift * p.amberBias);
      const b = lerp(148 + p.amberBias * 38, 186 - p.amberBias * 64 * amberScale, warmShift);
      const pa = a * (0.11 + 0.08 * Math.sin(tSec * 0.85 + p.phase));

      if (p.ring) {
        ctx.strokeStyle = rgba(r, g, b, pa * 1.25);
        ctx.lineWidth = Math.max(1.4, rad * 0.07);
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        const pg = ctx.createRadialGradient(px, py, 0, px, py, rad);
        pg.addColorStop(0, rgba(r, g, b, pa * 1.4));
        pg.addColorStop(0.55, rgba(r, g, b, pa * 0.52));
        pg.addColorStop(1, rgba(r, g, b, 0));
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawAnomalyEdgeFissures(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    tSec: number,
    intensity: number
  ): void {
    const a = clamp01(intensity);
    if (a <= 0.02) return;
    ctx.save();
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = Math.hypot(w, h) * 0.54;
    const rot = tSec * 0.14;
    ctx.strokeStyle = rgba(168, 214, 240, 0.22 * a);
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (let s = 0; s <= 6; s++) {
      const ang = rot + (s / 6) * Math.PI * 2;
      const x = cx + Math.cos(ang) * maxR * 0.72;
      const y = cy + Math.sin(ang) * maxR * 0.58;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  private drawCryoHorizon(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    alpha: number,
    yrProgress: number,
    yearsSlept: number,
    shiftFrom: number
  ): void {
    const a = clamp01(alpha);
    if (a <= 0.01) return;
    const cy = h * 0.5;
    const span = w * 0.58 * clamp01(a * 1.35);
    const safeYears = Math.max(0.2, Number.isFinite(yearsSlept) ? yearsSlept : 2.1);
    const curYr = (clamp01(yrProgress) * safeYears).toFixed(1);

    ctx.save();
    const hg = ctx.createLinearGradient(w * 0.5 - span * 0.5, cy, w * 0.5 + span * 0.5, cy);
    hg.addColorStop(0, 'rgba(184, 218, 242, 0)');
    hg.addColorStop(0.22, rgba(184, 218, 242, 0.36 * a));
    hg.addColorStop(0.5, rgba(224, 240, 255, 0.72 * a));
    hg.addColorStop(0.78, rgba(184, 218, 242, 0.36 * a));
    hg.addColorStop(1, 'rgba(184, 218, 242, 0)');
    ctx.strokeStyle = hg;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - span * 0.5, cy);
    ctx.lineTo(w * 0.5 + span * 0.5, cy);
    ctx.stroke();

    const tickCount = 20;
    const scroll = yrProgress * 3.6;
    for (let i = 0; i < tickCount; i++) {
      const frac = ((i / tickCount + scroll) % 1 + 1) % 1;
      const tx = w * 0.5 - span * 0.44 + frac * span * 0.88;
      const edgeFade = Math.sin(frac * Math.PI);
      const major = i % 4 === 0;
      const th = major ? 7 : 3;
      ctx.strokeStyle = rgba(196, 228, 248, (major ? 0.44 : 0.20) * a * edgeFade);
      ctx.beginPath();
      ctx.moveTo(tx, cy - th);
      ctx.lineTo(tx, cy + th);
      ctx.stroke();
    }

    ctx.font = `11px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = rgba(212, 234, 248, 0.76 * a);
    ctx.fillText(`${dreamWorldData.uiCopy.cryoLabel}  ·  +${curYr} YR`, w * 0.5, cy - 22);

    if (shiftFrom > 0 && shiftFrom < 6) {
      ctx.font = `10px ${FONT_MONO}`;
      ctx.fillStyle = rgba(164, 198, 224, 0.42 * a);
      ctx.fillText(`SHIFT 0${shiftFrom}  ->  0${shiftFrom + 1}`, w * 0.5, cy + 20);
    }
    ctx.restore();
  }

  private resolveAct(
    acts: readonly RitualActData[],
    tSec: number,
    durationSec: number
  ): { whisper: string; alpha: number } {
    if (!acts.length) return { whisper: '', alpha: 0 };
    let idx = acts.length - 1;
    for (let i = 0; i < acts.length; i++) {
      if (tSec >= acts[i].startSec && tSec < acts[i].endSec) {
        idx = i;
        break;
      }
      if (tSec < acts[i].startSec) {
        idx = Math.max(0, i - 1);
        break;
      }
    }
    const act = acts[idx] ?? { startSec: 0, endSec: durationSec, label: '', whisper: '' };
    const len = Math.max(0.5, act.endSec - act.startSec);
    const localT = clamp(tSec - act.startSec, 0, len);
    const fadeW = Math.min(0.85, len * 0.24);
    const alpha = clamp01(smoothstep(0, fadeW, localT) * (1 - smoothstep(len - fadeW, len, localT)));
    return { whisper: act.whisper, alpha };
  }

  private drawWhisper(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    whisper: string,
    alpha: number,
    warmth: number,
    microCaption?: string,
    microCaptionAlpha?: number
  ): void {
    const a = clamp01(alpha);
    const capA = clamp01(microCaptionAlpha ?? a);
    const haloA = Math.max(a, capA);
    if (haloA <= 0.01 || (!whisper && !microCaption)) return;

    const compact = h < 460;
    const y = compact ? h * 0.78 : h * 0.80;
    const fontSize = clamp(Math.round(w * 0.016), compact ? 13 : 16, 21);

    ctx.save();
    ctx.font = `italic ${fontSize}px ${FONT_SERIF}`;

    const maxLineW = Math.min(w * 0.74, 680);
    const lines: string[] = [];
    if (whisper) {
      if (ctx.measureText(whisper).width <= maxLineW) {
        lines.push(whisper);
      } else {
        const words = whisper.split(/\s+/);
        let cur = '';
        for (const word of words) {
          const next = cur ? `${cur} ${word}` : word;
          if (ctx.measureText(next).width > maxLineW && cur) {
            lines.push(cur);
            cur = word;
          } else {
            cur = next;
          }
        }
        if (cur) lines.push(cur);
      }
    }

    const lineGap = fontSize * 1.32;
    const totalH = Math.max(1, lines.length) * lineGap;
    const washW = Math.min(w * 0.80, 700);
    // Rich soft feathered dark halo for effortless legibility over twilight indigo mist
    const wash = ctx.createRadialGradient(w * 0.5, y - 6, 10, w * 0.5, y - 6, washW * 0.54);
    wash.addColorStop(0, `rgba(4, 6, 13, ${(0.78 * haloA).toFixed(4)})`);
    wash.addColorStop(0.55, `rgba(4, 6, 13, ${(0.42 * haloA).toFixed(4)})`);
    wash.addColorStop(1, 'rgba(4, 6, 13, 0)');
    ctx.fillStyle = wash;
    ctx.fillRect(w * 0.5 - washW * 0.58, y - totalH * 0.8 - 34, washW * 1.16, totalH * 1.6 + 64);

    const ruleY = y - (Math.max(1, lines.length) - 1) * lineGap * 0.5 - fontSize * 1.05;
    ctx.strokeStyle = rgba(lerp(186, 244, warmth), lerp(214, 202, warmth), lerp(242, 144, warmth), 0.58 * haloA);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - 26, ruleY);
    ctx.lineTo(w * 0.5 + 26, ruleY);
    ctx.stroke();

    if (microCaption && capA > 0.01) {
      ctx.font = `11px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = rgba(5, 7, 14, 0.72 * capA);
      ctx.fillText(microCaption.toUpperCase(), w * 0.5 + 1, ruleY - 13);
      ctx.fillStyle = rgba(lerp(228, 246, warmth), lerp(234, 236, warmth), lerp(244, 214, warmth), 0.90 * capA);
      ctx.fillText(microCaption.toUpperCase(), w * 0.5, ruleY - 14);
    }

    if (lines.length > 0 && a > 0.01) {
      ctx.font = `italic ${fontSize}px ${FONT_SERIF}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < lines.length; i++) {
        const ly = y + (i - (lines.length - 1) * 0.5) * lineGap;
        ctx.fillStyle = rgba(4, 6, 13, 0.76 * a);
        ctx.fillText(lines[i], w * 0.5 + 1, ly + 1);
        ctx.fillStyle = rgba(lerp(236, 250, warmth), lerp(240, 244, warmth), lerp(248, 232, warmth), 0.96 * a);
        ctx.fillText(lines[i], w * 0.5, ly);
      }
    }
    ctx.restore();
  }
}
