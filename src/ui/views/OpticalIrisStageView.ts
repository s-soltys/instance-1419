/**
 * Proposal C — Zeiss Iris Stage
 *
 * Pure, unboxed Overseer-inspired thin-hairline circular Zeiss lens stage rendered
 * on a DPR-capped 2D canvas for BOTH Pre-Game Target Entry and Post-Game Minigame
 * Completion (symmetric mirror).
 *
 * Performance & visual hygiene invariants:
 * - Zero `shadowBlur` calls anywhere.
 * - Zero per-frame heap allocations (pre-allocated TypedArrays, constant dash arrays & color strings).
 * - Zero DOM layout reads/writes inside `requestAnimationFrame` (`--iris-r` written only on resize).
 * - Pauses `requestAnimationFrame` automatically whenever hidden or `document.hidden === true`.
 */

export type OpticalIrisMode = 'entry' | 'exit';
export type OpticalIrisPhase = 'locked' | 'diving' | 'fading' | 'exit';
export type OpticalIrisTone = 'warm' | 'cold';

export interface IrisShiftPip {
  required: boolean;
  done: boolean;
  justEarned: boolean;
  grade?: 'clean' | 'partial';
}

export interface OpticalIrisConfig {
  mode: OpticalIrisMode;
  minigameId: string;
  phase: OpticalIrisPhase;
  accentTone?: OpticalIrisTone;
  grade?: 'clean' | 'partial';
  autoDiveProgress?: number;
  shiftPips?: IrisShiftPip[];
}

const TAU = Math.PI * 2;

// Constant color palette (zero per-frame string allocation)
const COL_AMBER = '#e8aa5e';
const COL_AMBER_LIGHT = '#ffe2ad';
const COL_CYAN = '#7ad4e4';
const COL_MINT = '#7ad4b6';
const COL_MINT_BRIGHT = '#b6f6e0';
const COL_ICE = '#aad0ee';
const COL_SLATE = '#9ec6dc';
const COL_WHITE = '#ffffff';
const COL_CREAM = '#fff4da';
const COL_GOLD = '#ffd285';
const COL_SKY = '#92ccff';
const COL_CORAL = '#ff9678';
const COL_ROSE = '#e27880';
const COL_BG_WELL = '#05080f';

// Pre-allocated dash patterns (zero per-frame array allocations)
const DASH_NONE: number[] = [];
const DASH_OUTER: number[] = [2, 8];
const DASH_FINE: number[] = [2, 6];
const DASH_GUIDE: number[] = [3, 5];
const DASH_PIP_OPT: number[] = [2, 2];

// Static precomputed coordinates for motifs (zero per-frame object allocations)
// CON-02 4-star asterism (x, y normalized by r)
const CON02_PTS = new Float32Array([-0.66, 0.26, -0.18, -0.42, 0.24, 0.18, 0.68, -0.34]);
// LNS-04 concentric shell radii fractions & asymmetric landmarks (4 shells)
const LNS04_RADII = new Float32Array([0.86, 0.65, 0.45, 0.26]);
const LNS04_MARKS = new Float32Array([0.25, 2.25, 4.48]);
const LNS04_ERRS = new Float32Array([0.75, -1.05, 0.65, -0.5]);
const LNS04_COLS: readonly string[] = [COL_GOLD, COL_SKY, COL_CORAL];
// PRM-09 emission lines (normalized [-0.72..0.72])
const PRM09_LINES = new Float32Array([-0.54, -0.14, 0.22, 0.58]);
const PRM09_COLS: readonly string[] = [COL_CYAN, COL_MINT, COL_AMBER, COL_CORAL];
// BLK-06 4-epoch trajectory (x, y normalized)
const BLK06_PTS = new Float32Array([-0.68, 0.34, -0.24, 0.18, 0.22, -0.04, 0.66, -0.34]);
// PLS-03 orbiting target angles
const PLS03_ANGLES = new Float32Array([-0.62, 1.38, 3.65]);
// TRI-10 3 VLBI dish perimeter angles
const TRI10_ANGLES = new Float32Array([-2.48, -0.66, 1.57]);
// BND-19 hidden multi-band cores (x, y)
const BND19_CORES = new Float32Array([-0.42, -0.24, 0.38, -0.16, 0.04, 0.38]);
const BND19_COLS: readonly string[] = [COL_CYAN, COL_AMBER, COL_MINT];
// MIR-20 4 quasar mirage offsets (x, y, phaseOffset)
const MIR20_NODES = new Float32Array([0, -0.68, 0.0, 0.72, 0, 0.28, 0, 0.68, 0.52, -0.72, 0, 0.76]);
// PRX-21 stars (x, y, depthWeight: 0 = deep horizon, 1 = foreground)
const PRX21_STARS = new Float32Array([
  -0.52, -0.32, 0.0, 0.44, -0.38, 0.0, 0.12, -0.52, 0.0, -0.18, 0.04, 1.0, 0.36, 0.08, 0.85,
  -0.46, 0.14, 0.65,
]);
// SEM-17 paired stars across meridian (dx, y)
const SEM17_STARS = new Float32Array([0.24, -0.38, 0.48, -0.06, 0.28, 0.34]);

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  const k = 1 - clamp01(t);
  return 1 - k * k * k;
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export class OpticalIrisStageView {
  private readonly hostEl: HTMLElement;
  private readonly mountEl: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private resizeObserver: ResizeObserver | null = null;
  private staticPattern: CanvasPattern | null = null;

  private width = 1280;
  private height = 720;
  private dpr = 1;
  private radius = 196;
  private lastWrittenRadius = -1;

  private active = false;
  private rafId = 0;
  private lastTs = 0;
  private elapsedSec = 0;
  private enterElapsedSec = 0;
  private diveElapsedSec = 0;

  private mode: OpticalIrisMode = 'entry';
  private phase: OpticalIrisPhase = 'locked';
  private minigameId = 'constellation_recall';
  private accentTone: OpticalIrisTone = 'warm';
  private grade: 'clean' | 'partial' = 'clean';
  private autoDiveProgress = 0;

  // Fixed-capacity shift pip buffers (max 12 pips, zero per-frame allocations)
  private pipCount = 0;
  private readonly pipReq = new Uint8Array(12);
  private readonly pipDone = new Uint8Array(12);
  private readonly pipJust = new Uint8Array(12);
  private readonly pipPartial = new Uint8Array(12);

  private readonly onVisibilityChange = (): void => {
    if (typeof document === 'undefined') return;
    if (document.hidden) {
      this.stopLoop();
    } else if (this.active) {
      this.lastTs = 0;
      this.startLoop();
    }
  };

  private readonly onWindowResize = (): void => {
    this.resize();
  };

  private readonly onFrame = (ts: number): void => {
    if (!this.active) {
      this.rafId = 0;
      return;
    }
    if (typeof document !== 'undefined' && document.hidden) {
      this.rafId = 0;
      return;
    }
    if (this.lastTs === 0) this.lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
    this.lastTs = ts;
    this.elapsedSec += dt;
    this.enterElapsedSec += dt;
    if (this.phase === 'diving' || this.phase === 'fading') {
      this.diveElapsedSec += dt;
    }
    this.renderFrame();
    this.rafId = window.requestAnimationFrame(this.onFrame);
  };

  constructor(hostEl: HTMLElement, mountEl: HTMLElement) {
    this.hostEl = hostEl;
    this.mountEl = mountEl;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'iris-stage-canvas';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.mountEl.innerHTML = '';
    this.mountEl.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.initStaticNoisePattern();

    this.resize();

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.hostEl);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this.onWindowResize);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.onVisibilityChange);
    }
  }

  static computeRadius(w: number, h: number): number {
    const compact = h < 520 || w < 820;
    if (compact) {
      return clamp(Math.min(h * 0.435, w * 0.295), 140, 178);
    }
    // Generous central aperture on desktop while clearing top telemetry & bottom vernier dock
    return clamp(Math.min(h * 0.36, w * 0.295), 256, 374);
  }

  private initStaticNoisePattern(): void {
    if (typeof document === 'undefined' || !this.ctx || typeof this.ctx.createPattern !== 'function') {
      return;
    }
    const size = 192;
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const octx = off.getContext('2d');
    if (!octx || typeof octx.createImageData !== 'function') return;

    const img = octx.createImageData(size, size);
    const data = img.data;
    let seed = 0x51a71c93;
    for (let i = 0; i < data.length; i += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const v = (seed >>> 24) & 0xff;
      const spike = v > 218 ? 195 : v < 36 ? 24 : Math.round(v * 0.68);
      data[i] = Math.min(255, Math.round(spike * 0.78));
      data[i + 1] = Math.min(255, Math.round(spike * 0.94));
      data[i + 2] = Math.min(255, spike + 24);
      data[i + 3] = v > 196 ? 130 : v < 54 ? 95 : 42;
    }
    octx.putImageData(img, 0, 0);
    this.staticPattern = this.ctx.createPattern(off, 'repeat');
  }

  isActive(): boolean {
    return this.active;
  }

  getRadius(): number {
    return this.radius;
  }

  resize(): void {
    const w = this.hostEl.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 1280) || 1280;
    const h = this.hostEl.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 720) || 720;
    const nextDpr = Math.min((typeof window !== 'undefined' ? window.devicePixelRatio : 1) || 1, 2);

    this.width = Math.max(320, w);
    this.height = Math.max(240, h);
    this.dpr = nextDpr;
    this.radius = OpticalIrisStageView.computeRadius(this.width, this.height);

    const targetW = Math.round(this.width * this.dpr);
    const targetH = Math.round(this.height * this.dpr);
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }

    const roundedR = Math.round(this.radius * 2) / 2;
    if (roundedR !== this.lastWrittenRadius) {
      this.lastWrittenRadius = roundedR;
      this.hostEl.style.setProperty('--iris-r', `${roundedR}px`);
    }

    if (this.active) {
      this.renderFrame();
    }
  }

  show(config: OpticalIrisConfig): void {
    const isFreshShow =
      !this.active ||
      this.mode !== config.mode ||
      this.minigameId !== config.minigameId ||
      (this.phase === 'diving' && config.phase === 'locked');

    this.mode = config.mode;
    this.minigameId = config.minigameId;
    this.phase = config.phase;
    this.accentTone = config.accentTone ?? 'warm';
    this.grade = config.grade ?? 'clean';
    this.autoDiveProgress = clamp01(config.autoDiveProgress ?? 0);

    if (config.shiftPips) {
      const n = Math.min(12, config.shiftPips.length);
      this.pipCount = n;
      for (let i = 0; i < n; i++) {
        const p = config.shiftPips[i];
        this.pipReq[i] = p.required ? 1 : 0;
        this.pipDone[i] = p.done ? 1 : 0;
        this.pipJust[i] = p.justEarned ? 1 : 0;
        this.pipPartial[i] = p.grade === 'partial' ? 1 : 0;
      }
    } else if (config.mode === 'entry') {
      this.pipCount = 0;
    }

    if (isFreshShow) {
      this.enterElapsedSec = 0;
      this.diveElapsedSec = 0;
    }

    this.active = true;
    this.resize();
    this.renderFrame();
    this.startLoop();
  }

  setAutoDiveProgress(progress01: number): void {
    this.autoDiveProgress = clamp01(progress01);
  }

  triggerDive(minigameId?: string): void {
    if (minigameId) this.minigameId = minigameId;
    this.mode = 'entry';
    this.phase = 'diving';
    this.diveElapsedSec = 0;
    this.autoDiveProgress = 0;
    if (!this.active) {
      this.active = true;
      this.resize();
    }
    this.renderFrame();
    this.startLoop();
  }

  setPhase(phase: OpticalIrisPhase): void {
    this.phase = phase;
    if (phase === 'diving') {
      this.diveElapsedSec = 0;
    }
  }

  hide(): void {
    if (!this.active && this.rafId === 0) return;
    this.active = false;
    this.stopLoop();
    if (this.ctx) {
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  dispose(): void {
    this.hide();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.onWindowResize);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
    }
  }

  private startLoop(): void {
    if (this.rafId !== 0) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') return;
    this.lastTs = 0;
    this.rafId = window.requestAnimationFrame(this.onFrame);
  }

  private stopLoop(): void {
    if (this.rafId !== 0 && typeof window !== 'undefined' && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(this.rafId);
    }
    this.rafId = 0;
    this.lastTs = 0;
  }

  private renderFrame(): void {
    const c = this.ctx;
    if (!c) return;

    const w = this.width;
    const h = this.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = this.radius;

    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    if (this.phase === 'diving' || this.phase === 'fading') {
      this.drawShutterDive(c, cx, cy, r);
      return;
    }

    const isExit = this.mode === 'exit';
    const enterEase = easeOutCubic(clamp01(this.enterElapsedSec / 0.64));
    const scaleAnim = isExit ? lerp(1.14, 1.0, enterEase) : lerp(0.87, 1.0, enterEase);
    const curR = r * scaleAnim;
    const tSec = this.elapsedSec;

    this.drawPeripheralStaticDistortion(c, w, h, cx, cy, curR, tSec, enterEase, isExit);

    c.save();
    c.globalAlpha = enterEase;

    // 1. Gossamer full-bleed crosshair axes (WakeupBriefingCanvas / Proposal C signature)
    c.strokeStyle = COL_ICE;
    c.globalAlpha = enterEase * 0.095;
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(cx - curR * 1.54, cy);
    c.lineTo(cx + curR * 1.54, cy);
    c.moveTo(cx, cy - curR * 1.28);
    c.lineTo(cx, cy + curR * 1.28);
    c.stroke();

    // 2. Outer dashed orbital ring
    c.strokeStyle = COL_ICE;
    c.globalAlpha = enterEase * 0.16;
    c.setLineDash(DASH_OUTER);
    c.lineWidth = 1;
    c.beginPath();
    c.arc(cx, cy, curR * 1.115, 0, TAU);
    c.stroke();
    c.setLineDash(DASH_NONE);

    // 3. Subtle 12-interval Zeiss reticle degree ticks on primary ring perimeter
    c.strokeStyle = COL_ICE;
    c.globalAlpha = enterEase * 0.22;
    c.lineWidth = 1;
    c.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12;
      const tickLen = i % 3 === 0 ? 7 : 3.5;
      const cosA = Math.cos(a);
      const sinA = Math.sin(a);
      c.moveTo(cx + cosA * (curR - tickLen), cy + sinA * (curR - tickLen));
      c.lineTo(cx + cosA * curR, cy + sinA * curR);
    }
    c.stroke();

    if (isExit) {
      // EXIT: Animated amber -> mint (or cool cyan for partial) Zeiss lock-seal vector ring!
      const sealProgress = easeOutCubic(clamp01(this.enterElapsedSec / 0.92));
      const sealColor = this.grade === 'partial' ? COL_SLATE : COL_MINT;

      // Base warm amber ring softly yielding to sealed mint
      c.strokeStyle = COL_AMBER;
      c.globalAlpha = enterEase * (0.48 * (1 - sealProgress * 0.72));
      c.lineWidth = 1.25;
      c.beginPath();
      c.arc(cx, cy, curR, 0, TAU);
      c.stroke();

      // Sweeping lock-seal ring from 12 o'clock clockwise around 360°
      c.strokeStyle = sealColor;
      c.globalAlpha = enterEase * 0.68;
      c.lineWidth = 1.55;
      c.beginPath();
      c.arc(cx, cy, curR, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * sealProgress);
      c.stroke();

      // Confirmation echo halo right as seal completes
      if (this.enterElapsedSec > 0.62 && this.enterElapsedSec < 1.55) {
        const echoU = clamp01((this.enterElapsedSec - 0.62) / 0.93);
        const echoEase = easeOutCubic(echoU);
        c.strokeStyle = sealColor;
        c.globalAlpha = enterEase * (1 - echoU) * 0.45;
        c.lineWidth = 1.2;
        c.beginPath();
        c.arc(cx, cy, curR * (1 + echoEase * 0.085), 0, TAU);
        c.stroke();
      }

      // Symmetric illuminated outer meridian arcs (1.055 * curR)
      const arcSpan = Math.PI * (0.4 + 0.03 * Math.sin(tSec * 1.3));
      c.strokeStyle = sealColor;
      c.globalAlpha = enterEase * 0.85;
      c.lineWidth = 2.0;
      c.beginPath();
      c.arc(cx, cy, curR * 1.052, -Math.PI * 0.2, -Math.PI * 0.2 + arcSpan);
      c.stroke();

      c.strokeStyle = COL_CYAN;
      c.globalAlpha = enterEase * 0.36;
      c.lineWidth = 1.3;
      c.beginPath();
      c.arc(cx, cy, curR * 1.052, Math.PI * 0.8, Math.PI * 1.2);
      c.stroke();

      // Top-meridian curved Shift Progress Pips along upper inner arc
      if (this.pipCount > 0) {
        this.drawShiftPipsOnArc(c, cx, cy, curR * 0.875, enterEase);
      }

      // Center sealed mint vector emblem
      c.globalAlpha = enterEase;
      this.drawInstrumentSchematic(c, this.minigameId, cx, cy - curR * 0.025, curR * 0.305, tSec, true, sealColor);
    } else {
      // ENTRY: Crisp amber (or cold cyan) Zeiss perimeter ring + sweeping arc + live looping schematic
      const primaryCol = this.accentTone === 'cold' ? COL_CYAN : COL_AMBER;

      c.strokeStyle = primaryCol;
      c.globalAlpha = enterEase * 0.56;
      c.lineWidth = 1.35;
      c.beginPath();
      c.arc(cx, cy, curR, 0, TAU);
      c.stroke();

      // Sweeping illuminated perimeter arc (echoes WakeupBriefingCanvas.drawBlindClock)
      const hasAutoDive = this.autoDiveProgress > 0.002;
      const arcSpan = hasAutoDive
        ? TAU * this.autoDiveProgress
        : Math.PI * (0.42 + 0.04 * Math.sin(tSec * 1.4));
      const arcStart = hasAutoDive ? -Math.PI * 0.5 : -Math.PI * 0.21;

      c.strokeStyle = hasAutoDive ? COL_CYAN : primaryCol;
      c.globalAlpha = enterEase * 0.88;
      c.lineWidth = 2.1;
      c.beginPath();
      c.arc(cx, cy, curR * 1.052, arcStart, arcStart + arcSpan);
      c.stroke();

      // Opposite counter-arc for optical symmetry
      if (!hasAutoDive) {
        c.strokeStyle = COL_CYAN;
        c.globalAlpha = enterEase * 0.36;
        c.lineWidth = 1.35;
        c.beginPath();
        c.arc(cx, cy, curR * 1.052, Math.PI * 0.79, Math.PI * 1.21);
        c.stroke();
      }

      // Live looping center circular lens vector schematic
      c.globalAlpha = enterEase;
      this.drawInstrumentSchematic(c, this.minigameId, cx, cy - curR * 0.015, curR * 0.315, tSec, false, primaryCol);
    }

    c.restore();
  }

  private drawPeripheralStaticDistortion(
    c: CanvasRenderingContext2D,
    w: number,
    h: number,
    cx: number,
    cy: number,
    curR: number,
    tSec: number,
    enterEase: number,
    isExit: boolean
  ): void {
    c.save();
    // Clip strictly outside the clear inner lens window
    c.beginPath();
    c.rect(0, 0, w, h);
    c.arc(cx, cy, curR + 1.5, 0, TAU, true);
    c.clip?.();

    if (this.staticPattern) {
      const tick = Math.floor(tSec * 16);
      const ox = (tick * 73) % 192;
      const oy = (tick * 137) % 192;
      c.save();
      c.translate(-ox, -oy);
      c.fillStyle = this.staticPattern;
      c.globalAlpha = enterEase * (isExit ? 0.14 : 0.24);
      c.fillRect(ox, oy, w, h);
      c.restore();
    }

    // Subtle sensor scanlines across the exterior veil (single batched path)
    c.strokeStyle = COL_ICE;
    c.globalAlpha = enterEase * (isExit ? 0.03 : 0.055);
    c.lineWidth = 1;
    c.beginPath();
    for (let y = 0; y < h; y += 4) {
      c.moveTo(0, y + 0.5);
      c.lineTo(w, y + 0.5);
    }
    c.stroke();

    // Drifting horizontal RF distortion / chromatic shear bands outside the aperture
    const bandAlpha = enterEase * (isExit ? 0.07 : 0.14);
    for (let b = 0; b < 6; b++) {
      const phase = tSec * (0.35 + (b % 3) * 0.22) + b * 1.73;
      const yNorm = (0.1 + b * 0.15 + Math.sin(phase) * 0.08 + 1) % 1;
      const by = yNorm * h;
      const bh = 1.5 + (b % 3) * 1.2;
      const shimmer = 0.55 + 0.45 * Math.sin(tSec * (2.6 + b * 0.7) + b);
      c.fillStyle = b % 2 === 0 ? COL_CYAN : COL_AMBER;
      c.globalAlpha = bandAlpha * shimmer;
      c.fillRect(0, by, w, bh);
    }
    c.restore();

    // Subtle refractive meniscus fringe hugging the exterior edge of the clear center circle
    c.save();
    c.strokeStyle = COL_CYAN;
    c.globalAlpha = enterEase * 0.18;
    c.lineWidth = 1.1;
    c.beginPath();
    c.arc(cx, cy, curR + 2.2, 0, TAU);
    c.stroke();

    c.strokeStyle = COL_AMBER;
    c.globalAlpha = enterEase * 0.11;
    c.lineWidth = 1;
    c.beginPath();
    c.arc(cx, cy, curR + 5.2, 0, TAU);
    c.stroke();
    c.restore();
  }

  private drawShutterDive(c: CanvasRenderingContext2D, cx: number, cy: number, baseR: number): void {
    // 520ms crisp inward Zeiss shutter collapse + 320ms smooth fade matching optical_dive midpoint
    const totalDur = 0.84;
    const pRaw = clamp01(this.diveElapsedSec / totalDur);
    const p = easeOutCubic(pRaw);
    const fade = this.phase === 'fading'
      ? clamp01(1 - (this.diveElapsedSec - 0.52) / 0.32)
      : Math.min(1, 0.25 + Math.sin(clamp01(this.diveElapsedSec / 0.52) * Math.PI * 0.85));
    const expand = lerp(1.06, 0.34, p);
    const toneHex = this.accentTone === 'cold' ? COL_CYAN : COL_AMBER;

    c.save();

    // Collapsing primary ring
    c.strokeStyle = toneHex;
    c.globalAlpha = 0.82 * fade;
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(cx, cy, baseR * expand, 0, TAU);
    c.stroke();

    // Inner dashed optical guide collapsing faster
    c.strokeStyle = COL_CYAN;
    c.setLineDash(DASH_FINE);
    c.globalAlpha = 0.55 * fade;
    c.lineWidth = 1.1;
    c.beginPath();
    c.arc(cx, cy, baseR * expand * 0.72, 0, TAU);
    c.stroke();
    c.setLineDash(DASH_NONE);

    // 6 counter-rotating Zeiss shutter arcs snapping cleanly inward
    const rot = p * 1.02;
    c.strokeStyle = toneHex;
    c.lineWidth = 1.8;
    c.globalAlpha = 0.88 * fade;
    for (let q = 0; q < 6; q++) {
      const a0 = q * (Math.PI / 3) + 0.14 + (q % 2 === 0 ? rot : -rot);
      c.beginPath();
      c.arc(cx, cy, baseR * (expand * 1.14), a0, a0 + 0.36);
      c.stroke();
    }

    // Subtle converging crosshair flash
    c.strokeStyle = COL_ICE;
    c.globalAlpha = 0.22 * fade;
    c.lineWidth = 1;
    const arm = baseR * expand * 1.35;
    c.beginPath();
    c.moveTo(cx - arm, cy);
    c.lineTo(cx - baseR * expand * 0.4, cy);
    c.moveTo(cx + baseR * expand * 0.4, cy);
    c.lineTo(cx + arm, cy);
    c.moveTo(cx, cy - arm * 0.85);
    c.lineTo(cx, cy - baseR * expand * 0.4);
    c.moveTo(cx, cy + baseR * expand * 0.4);
    c.lineTo(cx, cy + arm * 0.85);
    c.stroke();

    c.restore();
  }

  private drawShiftPipsOnArc(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    masterAlpha: number
  ): void {
    const count = this.pipCount;
    if (count <= 0) return;
    const stepRad = count > 6 ? 0.11 : 0.14;
    const centerAngle = -Math.PI * 0.5;
    const start = centerAngle - ((count - 1) * stepRad) * 0.5;

    c.save();
    if (count > 1) {
      c.strokeStyle = COL_ICE;
      c.globalAlpha = masterAlpha * 0.24;
      c.lineWidth = 1;
      c.beginPath();
      c.arc(cx, cy, r, start, start + (count - 1) * stepRad);
      c.stroke();
    }

    const pulse = 0.72 + 0.28 * Math.sin(this.elapsedSec * 2.6);
    for (let i = 0; i < count; i++) {
      const a = start + i * stepRad;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      const req = this.pipReq[i] === 1;
      const done = this.pipDone[i] === 1;
      const just = this.pipJust[i] === 1;
      const isPartial = this.pipPartial[i] === 1;
      const sz = just ? 4.3 : req ? 3.5 : 3.0;

      c.save();
      c.translate(px, py);
      c.rotate(Math.PI * 0.25);

      if (done) {
        c.fillStyle = just
          ? isPartial
            ? COL_SLATE
            : COL_MINT
          : isPartial
            ? COL_SLATE
            : COL_AMBER;
        c.globalAlpha = masterAlpha * (just ? 0.96 : 0.86);
        c.fillRect(-sz, -sz, sz * 2, sz * 2);
      } else {
        c.fillStyle = COL_BG_WELL;
        c.globalAlpha = masterAlpha * 0.9;
        c.fillRect(-sz, -sz, sz * 2, sz * 2);
        c.strokeStyle = COL_ICE;
        c.globalAlpha = masterAlpha * (req ? 0.64 : 0.36);
        c.lineWidth = 1;
        if (!req) c.setLineDash(DASH_PIP_OPT);
        c.strokeRect(-sz, -sz, sz * 2, sz * 2);
        c.setLineDash(DASH_NONE);
      }
      c.restore();

      if (just) {
        c.strokeStyle = isPartial ? COL_SLATE : COL_MINT;
        c.globalAlpha = masterAlpha * 0.56 * pulse;
        c.lineWidth = 1;
        c.beginPath();
        c.arc(px, py, 9.2, 0, TAU);
        c.stroke();
      }
    }
    c.restore();
  }

  private drawSpikedStar(
    c: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    color: string,
    alpha: number,
    spikes = 6
  ): void {
    const a = clamp01(alpha);
    if (a <= 0.01) return;
    c.save();
    c.fillStyle = color;
    c.globalAlpha = a * 0.18;
    c.beginPath();
    c.arc(x, y, r * 2.6, 0, TAU);
    c.fill();

    c.globalAlpha = a * 0.42;
    c.beginPath();
    c.arc(x, y, r * 1.45, 0, TAU);
    c.fill();

    c.globalAlpha = a;
    c.fillStyle = COL_WHITE;
    c.beginPath();
    c.arc(x, y, Math.max(1.1, r * 0.6), 0, TAU);
    c.fill();

    if (spikes > 0) {
      c.strokeStyle = color;
      c.lineWidth = Math.max(0.75, r * 0.22);
      c.globalAlpha = a * 0.68;
      const axes = spikes === 6 ? 3 : 2;
      const len = r * 3.4;
      c.beginPath();
      for (let k = 0; k < axes; k++) {
        const ang = (k * Math.PI) / axes;
        const dx = Math.cos(ang) * len;
        const dy = Math.sin(ang) * len;
        c.moveTo(x - dx, y - dy);
        c.lineTo(x + dx, y + dy);
      }
      c.stroke();
    }
    c.restore();
  }

  private drawHexCore(c: CanvasRenderingContext2D, cx: number, cy: number, hr: number): void {
    c.beginPath();
    for (let s = 0; s <= 6; s++) {
      const a = (s * Math.PI) / 3 - Math.PI / 6;
      const hx = cx + Math.cos(a) * hr;
      const hy = cy + Math.sin(a) * hr;
      if (s === 0) c.moveTo(hx, hy);
      else c.lineTo(hx, hy);
    }
    c.stroke();
  }

  // ==================== ALL 21 TAILORED ZEISS VECTOR SCHEMATICS ====================
  private drawInstrumentSchematic(
    c: CanvasRenderingContext2D,
    id: string,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    c.save();

    // Subtle circular astrometric inner boundary ring shared by all 21 lenses
    c.strokeStyle = completed ? sealCol : COL_ICE;
    c.globalAlpha = completed ? 0.22 : 0.14;
    c.setLineDash(DASH_FINE);
    c.lineWidth = 1;
    c.beginPath();
    c.arc(cx, cy, r * 0.92, 0, TAU);
    c.stroke();
    c.setLineDash(DASH_NONE);
    c.globalAlpha = 1;

    switch (id) {
      case 'constellation_recall':
        this.drawConstellationRecall(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'lens_focus':
        this.drawLensFocus(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'spectral_prism':
        this.drawSpectralPrism(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'wave_shaper':
        this.drawWaveShaper(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'pulsar_echo':
        this.drawPulsarEcho(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'light_dispersion':
        this.drawLightDispersion(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'blink_spotter':
        this.drawBlinkSpotter(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'gravity_slingshot':
        this.drawGravitySlingshot(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'exoplanet_transit':
        this.drawExoplanetTransit(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'radio_triangulation':
        this.drawRadioTriangulation(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'coronagraph_mask':
        this.drawCoronagraphMask(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'polarization_filter':
        this.drawPolarizationFilter(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'exposure_stacker':
        this.drawExposureStacker(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'binary_mass_scale':
        this.drawBinaryMassScale(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'cepheid_ladder':
        this.drawCepheidLadder(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'supernova_echoes':
        this.drawSupernovaEchoes(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'horizon_seam_stitcher':
        this.drawHorizonSeamStitcher(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'michelson_fringe':
        this.drawMichelsonFringe(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'multiband_loupe':
        this.drawMultibandLoupe(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'einstein_cross':
        this.drawEinsteinCross(c, cx, cy, r, tSec, completed, sealCol);
        break;
      case 'parallax_depth':
        this.drawParallaxDepth(c, cx, cy, r, tSec, completed, sealCol);
        break;
      default:
        this.drawFallbackAperture(c, cx, cy, r, tSec, completed, sealCol);
        break;
    }

    c.restore();
  }

  // 1. CON-02: Constellation Recall (Flagship — matches optics_brief_audition.html Proposal C)
  private drawConstellationRecall(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    if (completed) {
      c.fillStyle = sealCol;
      c.globalAlpha = 0.08;
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const px = cx + CON02_PTS[i * 2] * r;
        const py = cy + CON02_PTS[i * 2 + 1] * r;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.closePath();
      c.fill();

      c.strokeStyle = sealCol;
      c.globalAlpha = 0.88;
      c.lineWidth = 1.55;
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const px = cx + CON02_PTS[i * 2] * r;
        const py = cy + CON02_PTS[i * 2 + 1] * r;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.stroke();

      const pulse = 0.74 + 0.26 * Math.sin(tSec * 2.0);
      for (let i = 0; i < 4; i++) {
        const px = cx + CON02_PTS[i * 2] * r;
        const py = cy + CON02_PTS[i * 2 + 1] * r;
        this.drawSpikedStar(c, px, py, i === 0 ? 4.2 : 3.3, sealCol, 0.92 * pulse, 6);
        c.strokeStyle = sealCol;
        c.globalAlpha = 0.52;
        c.lineWidth = 1;
        c.beginPath();
        c.arc(px, py, 8.5, 0, TAU);
        c.stroke();
      }
      return;
    }

    // Looping 4.2s comet trace across 4 stars
    const cycle = (tSec % 4.2) / 4.2;
    const traceU = clamp01(cycle / 0.68) * 3;
    const fadeEnv = cycle > 0.86 ? 1 - (cycle - 0.86) / 0.14 : clamp01(cycle / 0.06);

    c.strokeStyle = COL_ICE;
    c.globalAlpha = 0.24;
    c.setLineDash(DASH_GUIDE);
    c.lineWidth = 1;
    c.beginPath();
    for (let i = 0; i < 4; i++) {
      const px = cx + CON02_PTS[i * 2] * r;
      const py = cy + CON02_PTS[i * 2 + 1] * r;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.stroke();
    c.setLineDash(DASH_NONE);

    const segIdx = Math.min(2, Math.floor(traceU));
    const segFrac = easeInOutCubic(traceU - segIdx);
    const x0 = cx + CON02_PTS[segIdx * 2] * r;
    const y0 = cy + CON02_PTS[segIdx * 2 + 1] * r;
    const x1 = cx + CON02_PTS[(segIdx + 1) * 2] * r;
    const y1 = cy + CON02_PTS[(segIdx + 1) * 2 + 1] * r;
    const headX = lerp(x0, x1, segFrac);
    const headY = lerp(y0, y1, segFrac);

    c.strokeStyle = COL_AMBER;
    c.globalAlpha = 0.88 * fadeEnv;
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(cx + CON02_PTS[0] * r, cy + CON02_PTS[1] * r);
    for (let i = 1; i <= segIdx; i++) {
      c.lineTo(cx + CON02_PTS[i * 2] * r, cy + CON02_PTS[i * 2 + 1] * r);
    }
    c.lineTo(headX, headY);
    c.stroke();

    for (let i = 0; i < 4; i++) {
      const px = cx + CON02_PTS[i * 2] * r;
      const py = cy + CON02_PTS[i * 2 + 1] * r;
      const reached = traceU >= i - 0.02;
      const arriveAge = reached ? clamp01((traceU - i) / 0.65) : 0;
      const isFinal = i === 3 && traceU >= 2.98;
      const col = isFinal ? COL_MINT : reached ? COL_AMBER_LIGHT : COL_CYAN;
      this.drawSpikedStar(c, px, py, reached ? 3.8 : 2.6, col, (reached ? 0.96 : 0.6) * (0.4 + 0.6 * fadeEnv), 6);

      if (reached && arriveAge < 1) {
        c.strokeStyle = isFinal ? COL_MINT : COL_AMBER;
        c.globalAlpha = (1 - arriveAge) * 0.7 * fadeEnv;
        c.lineWidth = 1.1;
        c.beginPath();
        c.arc(px, py, 6.5 + arriveAge * 13, 0, TAU);
        c.stroke();
      }
    }

    if (traceU < 2.98 && fadeEnv > 0.1) {
      this.drawSpikedStar(c, headX, headY, 3.3, COL_CREAM, 0.95 * fadeEnv, 4);
    }
  }

  // 2. LNS-04: Gravitational Lens Focus (Flagship — 4 concentric adaptive-optics shells)
  private drawLensFocus(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    if (completed) {
      const pulse = 0.76 + 0.24 * Math.sin(tSec * 2.0);
      for (let i = 0; i < 4; i++) {
        c.strokeStyle = sealCol;
        c.globalAlpha = 0.86 - i * 0.1;
        c.lineWidth = 1.25;
        c.beginPath();
        c.arc(cx, cy, LNS04_RADII[i] * r, 0, TAU);
        c.stroke();
      }
      c.strokeStyle = sealCol;
      c.globalAlpha = 0.72 * pulse;
      c.lineWidth = 1.5;
      c.beginPath();
      for (let m = 0; m < 3; m++) {
        const a = LNS04_MARKS[m];
        c.moveTo(cx + Math.cos(a) * r * 0.26, cy + Math.sin(a) * r * 0.26);
        c.lineTo(cx + Math.cos(a) * r * 0.9, cy + Math.sin(a) * r * 0.9);
      }
      c.stroke();

      c.strokeStyle = COL_MINT_BRIGHT;
      c.globalAlpha = 0.9;
      c.lineWidth = 1.2;
      this.drawHexCore(c, cx, cy, r * 0.15);
      return;
    }

    const cyc = (tSec % 4.6) / 4.6;
    const align01 =
      cyc < 0.55
        ? easeInOutCubic(cyc / 0.55)
        : cyc < 0.8
          ? 1
          : 1 - easeInOutCubic((cyc - 0.8) / 0.2);
    const locked = align01 > 0.96;

    for (let m = 0; m < 3; m++) {
      const a = LNS04_MARKS[m];
      c.strokeStyle = locked ? COL_MINT : LNS04_COLS[m];
      c.globalAlpha = 0.9;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * r * 0.87, cy + Math.sin(a) * r * 0.87);
      c.lineTo(cx + Math.cos(a) * r * 0.98, cy + Math.sin(a) * r * 0.98);
      c.stroke();
    }

    for (let idx = 0; idx < 4; idx++) {
      const rr = LNS04_RADII[idx] * r;
      const err = LNS04_ERRS[idx] * (1 - align01);
      c.strokeStyle = locked ? COL_MINT : idx === 0 ? COL_AMBER : COL_CYAN;
      c.globalAlpha = locked ? 0.85 : idx === 0 ? 0.78 : 0.44;
      c.lineWidth = idx === 0 ? 1.5 : 1.1;
      c.beginPath();
      c.arc(cx, cy, rr, 0, TAU);
      c.stroke();

      const rPrev = idx < 3 ? LNS04_RADII[idx + 1] * r : r * 0.14;
      for (let m = 0; m < 3; m++) {
        const ang = LNS04_MARKS[m] + err;
        c.strokeStyle = locked ? COL_MINT : LNS04_COLS[m];
        c.globalAlpha = idx === 0 ? 0.9 : 0.62;
        c.lineWidth = 1.45;
        c.beginPath();
        c.moveTo(cx + Math.cos(ang) * (rPrev + 1.5), cy + Math.sin(ang) * (rPrev + 1.5));
        c.lineTo(cx + Math.cos(ang) * (rr - 1.5), cy + Math.sin(ang) * (rr - 1.5));
        c.stroke();
      }
    }

    c.strokeStyle = COL_MINT;
    c.globalAlpha = 0.2 + 0.7 * align01;
    c.lineWidth = 1.05;
    this.drawHexCore(c, cx, cy, r * 0.12);
  }

  // 3. PRM-09: Spectral Prism (Flagship — dual emission line comparator + Doppler shift lock)
  private drawSpectralPrism(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const bw = r * 1.42;
    const bh = r * 0.24;
    const bx = cx - bw * 0.5;
    const topY = cy - r * 0.34;
    const botY = cy + r * 0.1;

    const cyc = (tSec % 4.4) / 4.4;
    const match01 = completed
      ? 1
      : cyc < 0.52
        ? easeInOutCubic(cyc / 0.52)
        : cyc < 0.8
          ? 1
          : 1 - easeInOutCubic((cyc - 0.8) / 0.2);
    const shiftX = completed ? 0 : (1 - match01) * r * 0.24;
    const locked = completed || match01 > 0.96;

    // Hairline comparator slit rails
    c.strokeStyle = completed ? sealCol : COL_ICE;
    c.globalAlpha = 0.36;
    c.lineWidth = 1;
    c.strokeRect(bx, topY, bw, bh);
    c.strokeStyle = locked ? sealCol : COL_AMBER;
    c.globalAlpha = locked ? 0.55 : 0.44;
    c.strokeRect(bx, botY, bw, bh);

    // Center spectral datum axis
    c.strokeStyle = COL_ICE;
    c.globalAlpha = 0.18;
    c.setLineDash(DASH_FINE);
    c.beginPath();
    c.moveTo(bx - r * 0.08, cy);
    c.lineTo(bx + bw + r * 0.08, cy);
    c.stroke();
    c.setLineDash(DASH_NONE);

    // Emission bars + vertical lock resonance bridges
    for (let i = 0; i < 4; i++) {
      const refX = cx + PRM09_LINES[i] * r * 0.88;
      const curX = clamp(refX + shiftX * (i % 2 === 0 ? 1 : 0.72), bx + 4, bx + bw - 4);
      const col = completed ? sealCol : PRM09_COLS[i];

      // Reference top band emission tick
      c.strokeStyle = col;
      c.globalAlpha = 0.88;
      c.lineWidth = 2.0;
      c.beginPath();
      c.moveTo(refX, topY + 2);
      c.lineTo(refX, topY + bh - 2);
      c.stroke();

      // Tunable bottom band emission tick
      c.strokeStyle = locked ? sealCol : col;
      c.globalAlpha = 0.92;
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(curX, botY + 2);
      c.lineTo(curX, botY + bh - 2);
      c.stroke();

      // Vertical alignment hairline bridging matched bands
      if (match01 > 0.75) {
        c.strokeStyle = sealCol;
        c.globalAlpha = ((match01 - 0.75) / 0.25) * 0.65;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(refX, topY + bh);
        c.lineTo(curX, botY);
        c.stroke();
      }
    }
  }

  // 4. WAV-01: Wave Shaper
  private drawWaveShaper(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const span = r * 1.48;
    const x0 = cx - span * 0.5;
    const cyc = (tSec % 4.0) / 4.0;
    const align = completed ? 1 : cyc < 0.55 ? easeInOutCubic(cyc / 0.55) : cyc < 0.82 ? 1 : 1 - easeInOutCubic((cyc - 0.82) / 0.18);
    const amp = r * 0.34;
    const phaseErr = (1 - align) * 0.95;
    const ampScale = lerp(0.68, 1.0, align);

    // Baseline datum
    c.strokeStyle = COL_ICE;
    c.globalAlpha = 0.2;
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(x0, cy);
    c.lineTo(x0 + span, cy);
    c.stroke();

    // Reference cosmic dashed curve
    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = completed ? 0.45 : 0.75;
    c.setLineDash(DASH_GUIDE);
    c.lineWidth = 1.25;
    c.beginPath();
    for (let i = 0; i <= 32; i++) {
      const u = i / 32;
      const x = x0 + u * span;
      const y = cy - Math.sin(u * TAU * 1.5 + tSec * 0.9) * amp;
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();
    c.setLineDash(DASH_NONE);

    // Live carrier harmonic curve converging into lock
    c.strokeStyle = completed || align > 0.96 ? sealCol : COL_AMBER;
    c.globalAlpha = 0.92;
    c.lineWidth = 1.7;
    c.beginPath();
    for (let i = 0; i <= 32; i++) {
      const u = i / 32;
      const x = x0 + u * span;
      const y = cy - Math.sin(u * TAU * 1.5 + tSec * 0.9 + phaseErr) * amp * ampScale;
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();

    // Resonant zero-crossing nodes
    for (let k = 0; k < 3; k++) {
      const nx = x0 + ((k + 1) / 4) * span;
      c.fillStyle = align > 0.94 ? sealCol : COL_CYAN;
      c.globalAlpha = 0.85;
      c.beginPath();
      c.arc(nx, cy, 2.3, 0, TAU);
      c.fill();
    }
  }

  // 5. PLS-03: Pulsar Echo
  private drawPulsarEcho(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const orbitR = r * 0.68;
    const beamA = tSec * (completed ? 0.55 : 1.55);

    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = 0.38;
    c.lineWidth = 1.1;
    c.beginPath();
    c.arc(cx, cy, orbitR, 0, TAU);
    c.stroke();

    // Dual spinning lighthouse beams
    c.strokeStyle = completed ? sealCol : COL_AMBER;
    c.globalAlpha = 0.86;
    c.lineWidth = 1.65;
    c.beginPath();
    c.moveTo(cx, cy);
    c.lineTo(cx + Math.cos(beamA) * r * 0.88, cy + Math.sin(beamA) * r * 0.88);
    c.stroke();

    c.globalAlpha = 0.38;
    c.setLineDash(DASH_GUIDE);
    c.beginPath();
    c.moveTo(cx, cy);
    c.lineTo(cx - Math.cos(beamA) * r * 0.78, cy - Math.sin(beamA) * r * 0.78);
    c.stroke();
    c.setLineDash(DASH_NONE);

    // Central neutron star core
    this.drawSpikedStar(c, cx, cy, 3.6, completed ? sealCol : COL_AMBER, 0.95, 4);

    // 3 orbiting beacon pips flaring on beam crossing
    for (let i = 0; i < 3; i++) {
      const a = PLS03_ANGLES[i];
      const px = cx + Math.cos(a) * orbitR;
      const py = cy + Math.sin(a) * orbitR;
      const diff = Math.abs(Math.sin(beamA - a));
      const hit = completed ? 1 : clamp01(1 - diff * 3.8);
      this.drawSpikedStar(c, px, py, 2.8 + hit * 1.2, hit > 0.5 ? sealCol : COL_CYAN, 0.7 + hit * 0.3, 4);
      if (hit > 0.25) {
        c.strokeStyle = sealCol;
        c.globalAlpha = hit * 0.72;
        c.lineWidth = 1.1;
        c.beginPath();
        c.arc(px, py, 5.5 + (1 - hit) * 9, 0, TAU);
        c.stroke();
      }
    }
  }

  // 6. DSP-05: Light Dispersion
  private drawLightDispersion(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const sweep = completed ? 0 : Math.sin(tSec * 1.45) * 0.24;

    // Incoming white beam
    c.strokeStyle = COL_WHITE;
    c.globalAlpha = 0.85;
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(cx - r * 0.86, cy + r * 0.04);
    c.lineTo(cx - r * 0.14, cy + r * 0.04);
    c.stroke();

    // Equilateral crystal prism
    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = 0.82;
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(cx, cy - r * 0.42);
    c.lineTo(cx + r * 0.34, cy + r * 0.32);
    c.lineTo(cx - r * 0.34, cy + r * 0.32);
    c.closePath();
    c.stroke();

    // 3 fanning refracted rays (UV / VIS / IR)
    for (let i = 0; i < 3; i++) {
      const targetY = cy + (i - 1) * r * 0.44;
      const curY = targetY + sweep * r * 0.7;
      const rayCol = completed ? sealCol : i === 0 ? COL_CYAN : i === 1 ? COL_MINT : COL_AMBER;
      c.strokeStyle = rayCol;
      c.globalAlpha = 0.86;
      c.lineWidth = 1.45;
      c.beginPath();
      c.moveTo(cx + r * 0.16, cy + (i - 1) * r * 0.1);
      c.lineTo(cx + r * 0.84, curY);
      c.stroke();

      // Collector notch on right rim
      c.strokeStyle = completed ? sealCol : rayCol;
      c.globalAlpha = 0.72;
      c.lineWidth = 1.2;
      c.beginPath();
      c.arc(cx + r * 0.84, targetY, 4.2, 0, TAU);
      c.stroke();
    }
  }

  // 7. BLK-06: Blink Spotter (4-Epoch Astrometric Forecast)
  private drawBlinkSpotter(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = completed ? 0.82 : 0.34;
    c.setLineDash(completed ? DASH_NONE : DASH_GUIDE);
    c.lineWidth = 1.3;
    c.beginPath();
    for (let i = 0; i < 4; i++) {
      const px = cx + BLK06_PTS[i * 2] * r;
      const py = cy + BLK06_PTS[i * 2 + 1] * r;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.stroke();
    c.setLineDash(DASH_NONE);

    const step = completed ? 3 : Math.floor((tSec * 1.15) % 4);
    for (let i = 0; i < 4; i++) {
      const px = cx + BLK06_PTS[i * 2] * r;
      const py = cy + BLK06_PTS[i * 2 + 1] * r;
      const isActive = completed || i === step;
      if (i < 3) {
        this.drawSpikedStar(c, px, py, isActive ? 3.6 : 2.5, completed ? sealCol : i === 2 ? COL_AMBER : COL_CYAN, isActive ? 0.95 : 0.55, 4);
      } else {
        // Forecast E4 target reticle
        const pulse = 0.72 + 0.28 * Math.sin(tSec * 2.8);
        c.strokeStyle = sealCol;
        c.globalAlpha = completed ? 0.92 : 0.65 * pulse;
        c.lineWidth = 1.5;
        c.beginPath();
        c.arc(px, py, 7.5, 0, TAU);
        c.stroke();
        if (completed || step === 3) {
          this.drawSpikedStar(c, px, py, 3.4, sealCol, 0.95, 6);
        }
      }
    }
  }

  // 8. ORB-07: Gravity Slingshot
  private drawGravitySlingshot(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const wellX = cx + r * 0.04;
    const wellY = cy + r * 0.14;

    // Gravity potential contours
    c.strokeStyle = COL_CYAN;
    c.globalAlpha = 0.34;
    c.setLineDash(DASH_FINE);
    c.lineWidth = 1;
    c.beginPath();
    c.arc(wellX, wellY, r * 0.34, 0, TAU);
    c.stroke();
    c.setLineDash(DASH_NONE);

    c.fillStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = 0.85;
    c.beginPath();
    c.arc(wellX, wellY, 4.5, 0, TAU);
    c.fill();

    // Curved caustic trajectory around mass well (sampled smoothly)
    const sx = cx - r * 0.72;
    const sy = cy + r * 0.44;
    const cpx = cx - r * 0.1;
    const cpy = cy - r * 0.62;
    const ex = cx + r * 0.72;
    const ey = cy - r * 0.34;

    c.strokeStyle = completed ? sealCol : COL_AMBER;
    c.globalAlpha = 0.84;
    c.lineWidth = 1.55;
    c.beginPath();
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const invT = 1 - t;
      const qx = invT * invT * sx + 2 * invT * t * cpx + t * t * ex;
      const qy = invT * invT * sy + 2 * invT * t * cpy + t * t * ey;
      if (i === 0) c.moveTo(qx, qy);
      else c.lineTo(qx, qy);
    }
    c.stroke();

    // Capture ring at upper-right
    c.strokeStyle = sealCol;
    c.globalAlpha = 0.9;
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(ex, ey, 7.5, 0, TAU);
    c.stroke();

    // Traveling photon along quadratic curve
    const u = completed ? 1 : (tSec * 0.42) % 1;
    const inv = 1 - u;
    const bx = inv * inv * sx + 2 * inv * u * cpx + u * u * ex;
    const by = inv * inv * sy + 2 * inv * u * cpy + u * u * ey;
    this.drawSpikedStar(c, bx, by, 3.3, completed ? sealCol : COL_CREAM, 0.95, 4);
  }

  // 9. TRN-08: Exoplanet Transit
  private drawExoplanetTransit(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const starY = cy - r * 0.24;
    const starR = r * 0.22;
    const orbitRx = r * 0.66;
    const orbitRy = r * 0.16;

    // Stellar photosphere ring
    c.strokeStyle = completed ? sealCol : COL_AMBER;
    c.globalAlpha = 0.85;
    c.lineWidth = 1.45;
    c.beginPath();
    c.arc(cx, starY, starR, 0, TAU);
    c.stroke();

    // Tilted planetary orbit
    c.strokeStyle = COL_CYAN;
    c.globalAlpha = 0.44;
    c.lineWidth = 1;
    c.beginPath();
    c.ellipse(cx, starY, orbitRx, orbitRy, 0, 0, TAU);
    c.stroke();

    const orbA = completed ? Math.PI * 0.5 : (tSec * 1.35) % TAU;
    const px = cx + Math.cos(orbA) * orbitRx;
    const py = starY + Math.sin(orbA) * orbitRy;
    c.fillStyle = COL_BG_WELL;
    c.strokeStyle = sealCol;
    c.globalAlpha = 0.95;
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(px, py, 4.2, 0, TAU);
    c.fill();
    c.stroke();

    // Lower light-curve dip synchronized with transit
    const baseY = cy + r * 0.26;
    const dip = Math.sin(orbA) > 0 && Math.abs(px - cx) < starR * 1.1 ? r * 0.26 : 0;
    const xL = cx - r * 0.68;
    const xR = cx + r * 0.68;
    c.strokeStyle = completed ? sealCol : COL_AMBER;
    c.globalAlpha = 0.88;
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(xL, baseY);
    c.lineTo(cx - r * 0.22, baseY);
    c.lineTo(cx - r * 0.14, baseY + (completed ? r * 0.26 : dip));
    c.lineTo(cx + r * 0.14, baseY + (completed ? r * 0.26 : dip));
    c.lineTo(cx + r * 0.22, baseY);
    c.lineTo(xR, baseY);
    c.stroke();
  }

  // 10. TRI-10: Radio Triangulation (VLBI)
  private drawRadioTriangulation(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const rimR = r * 0.78;
    const tx = cx + r * 0.16;
    const ty = cy - r * 0.08;
    const cyc = (tSec % 4.2) / 4.2;
    const conv = completed ? 1 : cyc < 0.55 ? easeInOutCubic(cyc / 0.55) : cyc < 0.82 ? 1 : 1 - easeInOutCubic((cyc - 0.82) / 0.18);

    c.strokeStyle = COL_ICE;
    c.globalAlpha = 0.26;
    c.lineWidth = 1;
    c.beginPath();
    c.arc(cx, cy, rimR, 0, TAU);
    c.stroke();

    for (let i = 0; i < 3; i++) {
      const a = TRI10_ANGLES[i];
      const dx = cx + Math.cos(a) * rimR;
      const dy = cy + Math.sin(a) * rimR;
      const aimA = Math.atan2(ty - dy, tx - dx) + (1 - conv) * (i === 0 ? 0.34 : i === 1 ? -0.32 : 0.26);
      const len = rimR * 1.42;

      c.strokeStyle = completed || conv > 0.95 ? sealCol : i === 1 ? COL_AMBER : COL_CYAN;
      c.globalAlpha = 0.78;
      c.setLineDash(completed || conv > 0.95 ? DASH_NONE : DASH_GUIDE);
      c.lineWidth = 1.25;
      c.beginPath();
      c.moveTo(dx, dy);
      c.lineTo(dx + Math.cos(aimA) * len, dy + Math.sin(aimA) * len);
      c.stroke();
      c.setLineDash(DASH_NONE);

      c.fillStyle = COL_WHITE;
      c.globalAlpha = 0.85;
      c.beginPath();
      c.arc(dx, dy, 2.8, 0, TAU);
      c.fill();
    }

    // Triangulated beacon lock ring
    c.strokeStyle = sealCol;
    c.globalAlpha = 0.35 + conv * 0.6;
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(tx, ty, 5 + (1 - conv) * 7, 0, TAU);
    c.stroke();
    if (conv > 0.82) {
      this.drawSpikedStar(c, tx, ty, 3.2, sealCol, 0.95, 4);
    }
  }

  // 11. COR-11: Coronagraph Mask
  private drawCoronagraphMask(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const cyc = (tSec % 4.0) / 4.0;
    const occ = completed ? 1 : cyc < 0.5 ? easeInOutCubic(cyc / 0.5) : cyc < 0.8 ? 1 : 1 - easeInOutCubic((cyc - 0.8) / 0.2);
    const maskX = cx + (1 - occ) * r * 0.32;
    const maskY = cy - (1 - occ) * r * 0.18;

    // Stellar diffraction glare dims cleanly as coronagraph centers
    this.drawSpikedStar(c, cx, cy, lerp(7.5, 3.2, occ), COL_AMBER, lerp(0.95, 0.22, occ), 6);

    // Occulting mask disk
    c.fillStyle = COL_BG_WELL;
    c.strokeStyle = completed || occ > 0.95 ? sealCol : COL_CYAN;
    c.globalAlpha = 0.94;
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(maskX, maskY, r * 0.25, 0, TAU);
    c.fill();
    c.stroke();

    // Two faint exoplanets revealed when glare is occulted
    const revA = clamp01((occ - 0.45) / 0.55);
    if (revA > 0.02) {
      const p1x = cx + r * 0.62;
      const p1y = cy - r * 0.28;
      const p2x = cx - r * 0.56;
      const p2y = cy + r * 0.34;
      this.drawSpikedStar(c, p1x, p1y, 3.2, sealCol, revA * 0.95, 4);
      this.drawSpikedStar(c, p2x, p2y, 2.8, completed ? sealCol : COL_AMBER, revA * 0.9, 4);
      c.strokeStyle = sealCol;
      c.globalAlpha = revA * 0.65;
      c.lineWidth = 1;
      c.beginPath();
      c.arc(p1x, p1y, 7.5, 0, TAU);
      c.stroke();
    }
  }

  // 12. POL-12: Polarization Filter
  private drawPolarizationFilter(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const cyc = (tSec % 4.4) / 4.4;
    const align = completed ? 1 : cyc < 0.55 ? easeInOutCubic(cyc / 0.55) : cyc < 0.82 ? 1 : 1 - easeInOutCubic((cyc - 0.82) / 0.18);
    const rotA = lerp(-0.85, 0.42, align);
    const ringR = r * 0.72;

    c.strokeStyle = completed || align > 0.95 ? sealCol : COL_AMBER;
    c.globalAlpha = 0.82;
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(cx, cy, ringR, 0, TAU);
    c.stroke();

    // Rotating parallel polarizer grating lines (fade glare out as aligned)
    c.save();
    c.translate(cx, cy);
    c.rotate(rotA);
    c.strokeStyle = COL_CYAN;
    c.globalAlpha = lerp(0.52, 0.18, align);
    c.lineWidth = 1;
    c.beginPath();
    for (let k = -2; k <= 2; k++) {
      const off = k * r * 0.22;
      const half = Math.sqrt(Math.max(0, ringR * ringR - off * off));
      c.moveTo(-half, off);
      c.lineTo(half, off);
    }
    c.stroke();
    c.restore();

    // Hidden deep-field arc illuminated crisply as polarization nulls dust
    c.strokeStyle = sealCol;
    c.globalAlpha = 0.2 + align * 0.76;
    c.lineWidth = 2.0;
    c.beginPath();
    c.arc(cx, cy, r * 0.46, -0.75, 0.95);
    c.stroke();
  }

  // 13. EXP-13: Exposure Stacker
  private drawExposureStacker(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const pulse = completed ? 1 : 0.55 + 0.45 * Math.sin(tSec * 1.7);

    // 6-sided optical shutter aperture
    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = 0.82;
    c.lineWidth = 1.45;
    this.drawHexCore(c, cx, cy, r * (0.48 + pulse * 0.24));

    // Concentric stacked photon rings
    for (let i = 1; i <= 3; i++) {
      c.strokeStyle = i === 3 || completed ? sealCol : COL_AMBER;
      c.globalAlpha = (0.28 + pulse * 0.55) * (1 - i * 0.14);
      c.lineWidth = 1.2;
      c.beginPath();
      c.arc(cx, cy, r * (0.18 * i), 0, TAU);
      c.stroke();
    }

    // Transient diagonal cosmic ray streak dodged during entry
    if (!completed) {
      const streakU = (tSec * 0.75) % 1;
      const sx = lerp(cx - r * 0.72, cx + r * 0.72, streakU);
      const sy = lerp(cy + r * 0.58, cy - r * 0.58, streakU);
      c.strokeStyle = COL_ROSE;
      c.globalAlpha = Math.sin(streakU * Math.PI) * 0.75;
      c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(sx - 10, sy + 8);
      c.lineTo(sx + 10, sy - 8);
      c.stroke();
    }
  }

  // 14. BIN-14: Binary Mass Scale
  private drawBinaryMassScale(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const tilt = completed ? 0 : Math.sin(tSec * 1.65) * 0.28;
    const leftR = r * 0.46;
    const rightR = r * 0.68;

    // Fulcrum barycenter triangle
    c.strokeStyle = sealCol;
    c.globalAlpha = 0.86;
    c.lineWidth = 1.35;
    c.beginPath();
    c.moveTo(cx, cy + 2);
    c.lineTo(cx - 7, cy + 16);
    c.lineTo(cx + 7, cy + 16);
    c.closePath();
    c.stroke();

    // Tilting balance lever
    const lx = cx - Math.cos(tilt) * leftR;
    const ly = cy - Math.sin(tilt) * leftR;
    const rx = cx + Math.cos(tilt) * rightR;
    const ry = cy + Math.sin(tilt) * rightR;

    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = 0.8;
    c.lineWidth = 1.45;
    c.beginPath();
    c.moveTo(lx, ly);
    c.lineTo(rx, ry);
    c.stroke();

    // Luminous primary star + dark massive companion
    this.drawSpikedStar(c, lx, ly, 4.8, completed ? sealCol : COL_AMBER, 0.95, 6);
    c.fillStyle = COL_BG_WELL;
    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = 0.94;
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(rx, ry, 5.5, 0, TAU);
    c.fill();
    c.stroke();
  }

  // 15. CEP-15: Cepheid Ladder
  private drawCepheidLadder(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const pulse = 0.5 + 0.5 * Math.sin(tSec * 2.6);
    const mirrorR = r * 0.52;

    // Split photometer circle
    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = 0.78;
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(cx, cy, mirrorR, 0, TAU);
    c.stroke();

    // Vertical split meridian
    c.strokeStyle = completed ? sealCol : COL_AMBER;
    c.globalAlpha = 0.85;
    c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(cx, cy - mirrorR - 6);
    c.lineTo(cx, cy + mirrorR + 6);
    c.stroke();

    // Pulsating left Cepheid arc + matched right reference arc
    c.strokeStyle = completed ? sealCol : COL_AMBER;
    c.globalAlpha = 0.45 + pulse * 0.5;
    c.lineWidth = 2.0;
    c.beginPath();
    c.arc(cx, cy, mirrorR * (0.45 + pulse * 0.28), Math.PI * 0.5, Math.PI * 1.5);
    c.stroke();

    const rightFrac = completed ? 0.45 + pulse * 0.28 : 0.56 + 0.22 * Math.sin(tSec * 1.7);
    c.strokeStyle = sealCol;
    c.globalAlpha = 0.78;
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(cx, cy, mirrorR * rightFrac, -Math.PI * 0.5, Math.PI * 0.5);
    c.stroke();

    // Distance ladder ticks on outer rim
    for (let k = -1; k <= 1; k++) {
      const y = cy + k * r * 0.26;
      c.strokeStyle = COL_ICE;
      c.globalAlpha = 0.48;
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(cx + r * 0.66, y);
      c.lineTo(cx + r * 0.84, y);
      c.stroke();
    }
  }

  // 16. ECH-16: Supernova Echoes
  private drawSupernovaEchoes(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const rewind = completed ? 0 : (tSec * 0.36) % 1;
    for (let i = 0; i < 3; i++) {
      const u = completed ? (i + 1) * 0.26 : ((1 - rewind + i * 0.33) % 1);
      const rr = r * (0.14 + u * 0.72);
      c.strokeStyle = completed || i === 0 ? sealCol : i === 1 ? COL_AMBER : COL_CYAN;
      c.globalAlpha = completed ? 0.75 - i * 0.15 : Math.sin(u * Math.PI) * 0.82;
      c.setLineDash(i === 2 && !completed ? DASH_GUIDE : DASH_NONE);
      c.lineWidth = 1.3;
      c.beginPath();
      c.arc(cx, cy, rr, 0, TAU);
      c.stroke();
    }
    c.setLineDash(DASH_NONE);

    // Tangent sightlines converging to progenitor origin t = 0
    c.strokeStyle = sealCol;
    c.globalAlpha = 0.56;
    c.lineWidth = 1.1;
    c.beginPath();
    c.moveTo(cx - r * 0.62, cy - r * 0.38);
    c.lineTo(cx, cy);
    c.lineTo(cx + r * 0.64, cy - r * 0.3);
    c.stroke();

    this.drawSpikedStar(c, cx, cy, 3.6, sealCol, 0.95, 6);
  }

  // 17. SEM-17: Horizon Seam Stitcher
  private drawHorizonSeamStitcher(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const cyc = (tSec % 4.2) / 4.2;
    const align = completed ? 1 : cyc < 0.55 ? easeInOutCubic(cyc / 0.55) : cyc < 0.82 ? 1 : 1 - easeInOutCubic((cyc - 0.82) / 0.18);
    const gap = (1 - align) * r * 0.24;
    const ySlip = (1 - align) * r * 0.18;
    const hemiR = r * 0.68;

    // Central 180° meridian seam
    c.strokeStyle = sealCol;
    c.globalAlpha = 0.45 + align * 0.5;
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(cx, cy - r * 0.84);
    c.lineTo(cx, cy + r * 0.84);
    c.stroke();

    // Left fixed sky hemisphere
    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = 0.82;
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(cx - gap * 0.5, cy, hemiR, Math.PI * 0.5, Math.PI * 1.5);
    c.stroke();

    // Right sliding antipodal hemisphere
    c.strokeStyle = completed || align > 0.96 ? sealCol : COL_AMBER;
    c.globalAlpha = 0.86;
    c.setLineDash(completed || align > 0.96 ? DASH_NONE : DASH_GUIDE);
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(cx + gap * 0.5, cy + ySlip, hemiR, -Math.PI * 0.5, Math.PI * 0.5);
    c.stroke();
    c.setLineDash(DASH_NONE);

    // Paired matching stars across the seam
    for (let i = 0; i < 3; i++) {
      const dx = SEM17_STARS[i * 2] * r;
      const dy = SEM17_STARS[i * 2 + 1] * r;
      this.drawSpikedStar(c, cx - dx - gap * 0.5, cy + dy, 2.5, completed ? sealCol : COL_CYAN, 0.9, 4);
      this.drawSpikedStar(c, cx + dx + gap * 0.5, cy + dy + ySlip, 2.5, completed || align > 0.96 ? sealCol : COL_AMBER, 0.9, 4);
    }
  }

  // 18. INT-18: Michelson Fringe
  private drawMichelsonFringe(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const cyc = (tSec % 4.0) / 4.0;
    const focus = completed ? 1 : cyc < 0.52 ? easeInOutCubic(cyc / 0.52) : cyc < 0.82 ? 1 : 1 - easeInOutCubic((cyc - 0.82) / 0.18);
    const fy = cy - r * 0.14;

    // Concentric interference bullseye rings sharpening into focus
    for (let i = 1; i <= 4; i++) {
      const wobble = (1 - focus) * Math.sin(tSec * 5 + i) * 3.5;
      const rr = r * (0.14 * i) + wobble;
      c.strokeStyle = completed || focus > 0.94 ? sealCol : i % 2 === 0 ? COL_CYAN : COL_AMBER;
      c.globalAlpha = lerp(0.28, 0.88, focus) * (1 - i * 0.12);
      c.lineWidth = lerp(2.2, 1.25, focus);
      c.beginPath();
      c.arc(cx, fy, Math.max(4, rr), 0, TAU);
      c.stroke();
    }

    // Lower delay mirror rail & sliding carriage
    const railY = cy + r * 0.58;
    const railW = r * 1.1;
    c.strokeStyle = COL_ICE;
    c.globalAlpha = 0.36;
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(cx - railW * 0.5, railY);
    c.lineTo(cx + railW * 0.5, railY);
    c.stroke();

    const carriageX = cx + (1 - focus) * r * 0.34;
    c.strokeStyle = completed || focus > 0.94 ? sealCol : COL_AMBER;
    c.globalAlpha = 0.92;
    c.lineWidth = 1.7;
    c.strokeRect(carriageX - 4, railY - 8, 8, 16);
  }

  // 19. BND-19: Multiband Loupe
  private drawMultibandLoupe(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const orbA = tSec * 1.05;
    const lx = completed ? cx : cx + Math.cos(orbA) * r * 0.34;
    const ly = completed ? cy : cy + Math.sin(orbA) * r * 0.24;
    const loupeR = r * 0.42;

    // 3 hidden stellar cores lighting up as loupe passes over them
    for (let i = 0; i < 3; i++) {
      const sx = cx + BND19_CORES[i * 2] * r;
      const sy = cy + BND19_CORES[i * 2 + 1] * r;
      const dist = Math.hypot(sx - lx, sy - ly);
      const inside = completed || dist < loupeR * 1.05;
      const col = completed ? sealCol : BND19_COLS[i];
      this.drawSpikedStar(c, sx, sy, inside ? 3.8 : 2.1, col, inside ? 0.96 : 0.32, 6);
    }

    // Moving Zeiss inspection loupe ring + handle tick
    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = 0.88;
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(lx, ly, loupeR, 0, TAU);
    c.stroke();

    c.beginPath();
    c.moveTo(lx + loupeR * 0.72, ly + loupeR * 0.72);
    c.lineTo(lx + loupeR * 1.08, ly + loupeR * 1.08);
    c.stroke();
  }

  // 20. MIR-20: Einstein Cross
  private drawEinsteinCross(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    // Central elliptical lensing galaxy
    c.strokeStyle = completed ? sealCol : COL_AMBER;
    c.globalAlpha = 0.82;
    c.lineWidth = 1.4;
    c.beginPath();
    c.ellipse(cx, cy, r * 0.26, r * 0.16, -0.25, 0, TAU);
    c.stroke();

    // Curved lensed light-path bridges linking the quartet
    c.strokeStyle = sealCol;
    c.globalAlpha = completed ? 0.68 : 0.34;
    c.setLineDash(completed ? DASH_NONE : DASH_GUIDE);
    c.lineWidth = 1.1;
    c.beginPath();
    c.arc(cx, cy, r * 0.68, 0, TAU);
    c.stroke();
    c.setLineDash(DASH_NONE);

    // 4 staggered-cadence quasar mirage nodes
    for (let i = 0; i < 4; i++) {
      const nx = cx + MIR20_NODES[i * 3] * r;
      const ny = cy + MIR20_NODES[i * 3 + 1] * r;
      const ph = MIR20_NODES[i * 3 + 2];
      const pulse = completed ? 0.88 : 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(tSec * 2.8 - ph * TAU), 2);
      const col = completed ? sealCol : i % 2 === 0 ? COL_CYAN : COL_MINT;
      this.drawSpikedStar(c, nx, ny, 2.6 + pulse * 1.5, col, 0.45 + pulse * 0.55, 6);
    }
  }

  // 21. PRX-21: Parallax Depth
  private drawParallaxDepth(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const rock = completed ? 0 : Math.sin(tSec * 1.65);

    // Orbital baseline arc at lower rim
    const baseY = cy + r * 0.54;
    c.strokeStyle = completed ? sealCol : COL_AMBER;
    c.globalAlpha = 0.72;
    c.lineWidth = 1.35;
    c.beginPath();
    c.moveTo(cx - r * 0.68, baseY);
    c.lineTo(cx + r * 0.68, baseY);
    c.stroke();

    // Rocking orbital probe dot on baseline
    const probeX = cx + rock * r * 0.52;
    c.fillStyle = completed ? sealCol : COL_AMBER;
    c.globalAlpha = 0.95;
    c.beginPath();
    c.arc(probeX, baseY, 3.6, 0, TAU);
    c.fill();

    // Foreground vs static deep horizon stars
    for (let i = 0; i < 6; i++) {
      const bx = cx + PRX21_STARS[i * 3] * r;
      const by = cy + PRX21_STARS[i * 3 + 1] * r;
      const depth = PRX21_STARS[i * 3 + 2];
      const shift = rock * depth * r * 0.2;

      if (depth > 0.1) {
        c.strokeStyle = COL_CYAN;
        c.globalAlpha = 0.34;
        c.setLineDash(DASH_FINE);
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(bx - depth * r * 0.2, by);
        c.lineTo(bx + depth * r * 0.2, by);
        c.stroke();
        c.setLineDash(DASH_NONE);
      }

      this.drawSpikedStar(
        c,
        bx + shift,
        by,
        depth > 0.1 ? 3.4 : 2.3,
        completed || depth < 0.1 ? sealCol : COL_CYAN,
        depth > 0.1 ? 0.92 : 0.78,
        4
      );
    }
  }

  private drawFallbackAperture(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    tSec: number,
    completed: boolean,
    sealCol: string
  ): void {
    const a = tSec * 0.8;
    c.strokeStyle = completed ? sealCol : COL_CYAN;
    c.globalAlpha = 0.72;
    c.lineWidth = 1.3;
    c.beginPath();
    c.arc(cx, cy, r * 0.62, a, a + Math.PI * 1.35);
    c.stroke();

    c.strokeStyle = completed ? sealCol : COL_AMBER;
    c.globalAlpha = 0.82;
    c.beginPath();
    c.arc(cx, cy, r * 0.34, -a, -a + Math.PI * 1.25);
    c.stroke();
    this.drawSpikedStar(c, cx, cy, 3.2, completed ? sealCol : COL_AMBER, 0.9, 6);
  }
}
