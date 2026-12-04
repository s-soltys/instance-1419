import type {
  CloudPaletteId,
  DreamAssetBank,
  DreamPersonaPreview,
  DreamVisualTuning,
  DreamWorldCallbacks,
  DreamWorldInputState,
  DreamWorldInstance,
  FlashStyleId,
  MemoryFlashSpec,
  OverseerStyleId,
} from '../types';

export type WorldPartAId =
  | 'c1_cloud_surfaces'
  | 'c2_mist_windowpanes'
  | 'c3_vapor_curtains';

// ---------------------------------------------------------------------------
// Shared Math, Deterministic PRNG & Palette System
// ---------------------------------------------------------------------------

interface Rgb {
  r: number;
  g: number;
  b: number;
}

interface CloudPaletteTheme {
  voidTop: Rgb;
  voidMid: Rgb;
  voidBot: Rgb;
  cloudShadow: Rgb;
  cloudMid: Rgb;
  cloudHighlight: Rgb;
  warmGlow: Rgb;
  warmCream: Rgb;
  mistCool: Rgb;
}

const DEFAULT_TUNING: DreamVisualTuning = {
  cloudPalette: 'prussian_amber',
  flashStyle: 'ghost_vignette',
  overseerStyle: 'vacuum_caliper',
  roomCadence: 'balanced_soft_6s',
  blurSoftness: 1.15,
};

const PALETTE_THEMES: Record<CloudPaletteId, CloudPaletteTheme> = {
  prussian_amber: {
    voidTop: { r: 6, g: 10, b: 18 },
    voidMid: { r: 12, g: 20, b: 33 },
    voidBot: { r: 5, g: 8, b: 14 },
    cloudShadow: { r: 16, g: 28, b: 46 },
    cloudMid: { r: 34, g: 52, b: 74 },
    cloudHighlight: { r: 98, g: 124, b: 152 },
    warmGlow: { r: 235, g: 176, b: 98 },
    warmCream: { r: 245, g: 229, b: 202 },
    mistCool: { r: 122, g: 152, b: 180 },
  },
  slate_ochre: {
    voidTop: { r: 10, g: 13, b: 17 },
    voidMid: { r: 21, g: 27, b: 33 },
    voidBot: { r: 8, g: 10, b: 14 },
    cloudShadow: { r: 28, g: 36, b: 44 },
    cloudMid: { r: 58, g: 68, b: 78 },
    cloudHighlight: { r: 128, g: 138, b: 146 },
    warmGlow: { r: 212, g: 180, b: 130 },
    warmCream: { r: 236, g: 224, b: 204 },
    mistCool: { r: 148, g: 164, b: 176 },
  },
  velvet_candle: {
    voidTop: { r: 10, g: 8, b: 7 },
    voidMid: { r: 24, g: 17, b: 13 },
    voidBot: { r: 7, g: 5, b: 5 },
    cloudShadow: { r: 36, g: 24, b: 17 },
    cloudMid: { r: 64, g: 44, b: 30 },
    cloudHighlight: { r: 132, g: 98, b: 68 },
    warmGlow: { r: 242, g: 182, b: 94 },
    warmCream: { r: 250, g: 232, b: 196 },
    mistCool: { r: 156, g: 134, b: 112 },
  },
  twilight_indigo: {
    voidTop: { r: 8, g: 8, b: 20 },
    voidMid: { r: 20, g: 18, b: 38 },
    voidBot: { r: 6, g: 6, b: 15 },
    cloudShadow: { r: 28, g: 25, b: 56 },
    cloudMid: { r: 52, g: 48, b: 88 },
    cloudHighlight: { r: 124, g: 128, b: 168 },
    warmGlow: { r: 224, g: 168, b: 122 },
    warmCream: { r: 234, g: 226, b: 238 },
    mistCool: { r: 154, g: 162, b: 202 },
  },
};

const ASH_COOL: Rgb = { r: 120, g: 130, b: 142 };
const ASH_DARK: Rgb = { r: 20, g: 24, b: 30 };
const OVERSEER_ICE: Rgb = { r: 220, g: 240, b: 252 };
const OVERSEER_CYAN: Rgb = { r: 156, g: 208, b: 234 };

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

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex: string): Rgb {
  const clean = hex.replace('#', '');
  if (clean.length === 3) {
    return {
      r: parseInt(clean[0] + clean[0], 16) || 220,
      g: parseInt(clean[1] + clean[1], 16) || 175,
      b: parseInt(clean[2] + clean[2], 16) || 115,
    };
  }
  const n = parseInt(clean.slice(0, 6), 16);
  if (Number.isNaN(n)) return { r: 230, g: 179, b: 126 };
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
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

function getTuning(input: DreamWorldInputState): DreamVisualTuning {
  return input.tuning ?? DEFAULT_TUNING;
}

function getTheme(paletteId: CloudPaletteId): CloudPaletteTheme {
  return PALETTE_THEMES[paletteId] ?? PALETTE_THEMES.prussian_amber;
}

function getWarmth(input: DreamWorldInputState): number {
  const h01 = input.humanity > 1.5 ? clamp(input.humanity / 100, 0, 1) : clamp(input.humanity, 0, 1);
  return clamp((h01 - 0.15) / 0.85, 0, 1);
}

function getBleed(input: DreamWorldInputState): number {
  return input.anomalyBleed > 1.5 ? clamp(input.anomalyBleed / 100, 0, 1) : clamp(input.anomalyBleed, 0, 1);
}

function getOverseer(input: DreamWorldInputState): number {
  const raw = clamp(input.overseerIntensity, 0, 1);
  return input.overseerActive ? Math.max(raw, 0.01) : raw;
}

function getReadyImage(assets: DreamAssetBank, key: string | undefined): HTMLImageElement | null {
  if (!key) return null;
  const img = assets.images[key];
  if (!img || !img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return null;
  return img;
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  anchorX = 0.38,
  anchorY = 0.48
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
// Pre-Baked Offscreen Volumetric Cloud Puff Stamps & Linen Weave Cache
// ---------------------------------------------------------------------------

interface CloudStampSet {
  deep: HTMLCanvasElement;
  mid: HTMLCanvasElement;
  warm: HTMLCanvasElement;
  wisp: HTMLCanvasElement;
  ash: HTMLCanvasElement;
}

const cloudStampCache = new Map<CloudPaletteId, CloudStampSet>();
let cachedLinenCanvas: HTMLCanvasElement | null = null;

function buildCloudPuffCanvas(
  size: number,
  primary: Rgb,
  secondary: Rgb,
  seed: number,
  elongated: boolean
): HTMLCanvasElement {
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
    const dist = (0.04 + rand() * 0.28) * size;
    const lx = cx + Math.cos(ang) * dist * (elongated ? 1.32 : 1.0);
    const ly = cy + Math.sin(ang) * dist * (elongated ? 0.54 : 0.88);
    const r = size * (elongated ? 0.16 + rand() * 0.2 : 0.18 + rand() * 0.25);
    const col = mixRgb(primary, secondary, t * 0.65 + rand() * 0.25);
    const alpha = elongated ? 0.08 + rand() * 0.09 : 0.085 + rand() * 0.11;

    const grad = g.createRadialGradient(lx, ly, r * 0.06, lx, ly, r);
    grad.addColorStop(0, rgba(col, alpha));
    grad.addColorStop(0.55, rgba(col, alpha * 0.48));
    grad.addColorStop(1, rgba(col, 0));
    g.fillStyle = grad;
    g.beginPath();
    g.arc(lx, ly, r, 0, Math.PI * 2);
    g.fill();
  }

  // Soft painterly brush-stroke grain folded inside the cloud mass
  g.save();
  g.globalCompositeOperation = 'source-atop';
  for (let s = 0; s < 16; s++) {
    const sx = size * (0.15 + rand() * 0.7);
    const sy = size * (0.18 + rand() * 0.64);
    const sl = size * (0.14 + rand() * 0.22);
    const ang = (rand() - 0.5) * 0.7;
    g.save();
    g.translate(sx, sy);
    g.rotate(ang);
    g.fillStyle = rgba(secondary, 0.05 + rand() * 0.05);
    g.fillRect(-sl * 0.5, -3, sl, 6);
    g.restore();
  }
  g.restore();

  return c;
}

function getCloudStamps(paletteId: CloudPaletteId): CloudStampSet | null {
  if (typeof document === 'undefined') return null;
  const cached = cloudStampCache.get(paletteId);
  if (cached) return cached;

  const theme = getTheme(paletteId);
  const seedBase =
    paletteId === 'prussian_amber'
      ? 5101
      : paletteId === 'slate_ochre'
        ? 5201
        : paletteId === 'velvet_candle'
          ? 5301
          : 5401;

  const set: CloudStampSet = {
    deep: buildCloudPuffCanvas(192, theme.cloudShadow, theme.cloudMid, seedBase + 1, false),
    mid: buildCloudPuffCanvas(192, theme.cloudMid, theme.cloudHighlight, seedBase + 11, false),
    warm: buildCloudPuffCanvas(192, theme.warmGlow, theme.warmCream, seedBase + 23, false),
    wisp: buildCloudPuffCanvas(192, theme.mistCool, theme.cloudHighlight, seedBase + 37, true),
    ash: buildCloudPuffCanvas(192, ASH_DARK, ASH_COOL, seedBase + 53, false),
  };
  cloudStampCache.set(paletteId, set);
  return set;
}

function getLinenPattern(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  if (typeof document === 'undefined') return null;
  if (!cachedLinenCanvas) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');
    if (g) {
      const rand = mulberry32(41802);
      for (let y = 0; y < 128; y += 2) {
        const a = 0.022 + rand() * 0.03;
        g.fillStyle = y % 4 === 0 ? `rgba(240,224,198,${a.toFixed(3)})` : `rgba(8,10,14,${(a * 1.1).toFixed(3)})`;
        g.fillRect(0, y, 128, 1);
      }
      for (let x = 0; x < 128; x += 3) {
        g.fillStyle = `rgba(225,205,175,${(0.014 + rand() * 0.022).toFixed(3)})`;
        g.fillRect(x, 0, 1, 128);
      }
    }
    cachedLinenCanvas = c;
  }
  return ctx.createPattern(cachedLinenCanvas, 'repeat');
}

// ---------------------------------------------------------------------------
// Reusable Borderless Cloud-Feathered Painting Compositor (Zero Hard Boxes!)
// ---------------------------------------------------------------------------

class FeatheredSurfaceBuffer {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private readonly w = 360;
  private readonly h = 240;

  private ensure(): CanvasRenderingContext2D | null {
    if (typeof document === 'undefined') return null;
    if (!this.canvas) {
      this.canvas = document.createElement('canvas');
      this.canvas.width = this.w;
      this.canvas.height = this.h;
      this.ctx = this.canvas.getContext('2d');
    }
    return this.ctx;
  }

  /**
   * Renders a painting or fallback softly feathered into an irregular multi-lobe cloud aperture
   * so there are ZERO crisp rectangular edges anywhere on screen.
   */
  drawCloudFeathered(
    target: CanvasRenderingContext2D,
    img: HTMLImageElement | null,
    accentHex: string,
    cx: number,
    cy: number,
    drawW: number,
    drawH: number,
    alpha: number,
    warmth: number,
    softness: number, // 0 = clearer, 1 = dreamier double-pass haze
    phase: number,
    seed: number
  ): void {
    if (alpha <= 0.01 || drawW <= 4 || drawH <= 4) return;
    const g = this.ensure();
    if (!g || !this.canvas) {
      // Fallback when running in headless Node without DOM
      target.save();
      target.globalAlpha = alpha;
      target.beginPath();
      target.ellipse(cx, cy, drawW * 0.45, drawH * 0.45, 0, 0, Math.PI * 2);
      target.clip();
      if (img) {
        drawImageCover(target, img, cx - drawW * 0.5, cy - drawH * 0.5, drawW, drawH, 0.37, 0.46);
      } else {
        drawPainterlyFallback(target, cx - drawW * 0.5, cy - drawH * 0.5, drawW, drawH, accentHex, warmth, phase);
      }
      target.restore();
      return;
    }

    const bw = this.w;
    const bh = this.h;
    g.save();
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, bw, bh);

    if (img) {
      drawImageCover(g, img, 0, 0, bw, bh, 0.37, 0.46);
      if (softness > 0.08) {
        // Painterly soft wet-glaze diffusion passes (faster & smoother than per-frame blur filter)
        const off = 3 + softness * 7;
        g.globalAlpha = 0.28 * softness;
        drawImageCover(g, img, -off, -off * 0.4, bw, bh, 0.37, 0.46);
        drawImageCover(g, img, off, off * 0.45, bw, bh, 0.37, 0.46);
        g.globalAlpha = 1;
      }
    } else {
      drawPainterlyFallback(g, 0, 0, bw, bh, accentHex, warmth, phase);
    }

    // Low-humanity cool ash desaturation directly inside the feathered painting
    const ashAmt = clamp(1 - warmth, 0, 1);
    if (ashAmt > 0.05) {
      g.save();
      g.globalCompositeOperation = 'saturation';
      g.fillStyle = `rgba(128,128,128,${(ashAmt * 0.82).toFixed(3)})`;
      g.fillRect(0, 0, bw, bh);
      g.restore();
      g.fillStyle = `rgba(22,28,36,${(ashAmt * 0.28).toFixed(3)})`;
      g.fillRect(0, 0, bw, bh);
    }

    // Irregular multi-lobe organic cloud alpha mask (zero hard edges!)
    g.globalCompositeOperation = 'destination-in';
    const maskGrad = g.createRadialGradient(bw * 0.5, bh * 0.5, bh * 0.14, bw * 0.5, bh * 0.5, bw * 0.49);
    maskGrad.addColorStop(0, 'rgba(255,255,255,1)');
    maskGrad.addColorStop(0.54, 'rgba(255,255,255,0.88)');
    maskGrad.addColorStop(0.82, 'rgba(255,255,255,0.28)');
    maskGrad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = maskGrad;
    g.fillRect(0, 0, bw, bh);

    // Organic breathing cloud-edge lobe feathering
    const lobeCount = 5;
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < lobeCount; i++) {
      const a = (i / lobeCount) * Math.PI * 2 + seed * 1.3 + Math.sin(phase * 0.4 + i) * 0.16;
      const ex = bw * 0.5 + Math.cos(a) * bw * 0.48;
      const ey = bh * 0.5 + Math.sin(a) * bh * 0.48;
      const er = bh * (0.24 + (i % 2) * 0.08);
      const cut = g.createRadialGradient(ex, ey, 2, ex, ey, er);
      cut.addColorStop(0, 'rgba(0,0,0,0.68)');
      cut.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = cut;
      g.beginPath();
      g.arc(ex, ey, er, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    target.save();
    target.globalAlpha = clamp(alpha, 0, 1);
    target.drawImage(this.canvas, cx - drawW * 0.5, cy - drawH * 0.5, drawW, drawH);
    target.restore();
  }

  dispose(): void {
    this.canvas = null;
    this.ctx = null;
  }
}

function drawPainterlyFallback(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  accentHex: string,
  warmth: number,
  phase: number
): void {
  const accent = mixRgb(ASH_COOL, hexToRgb(accentHex), 0.25 + warmth * 0.75);
  const bg = mixRgb({ r: 14, g: 20, b: 30 }, { r: 30, g: 21, b: 16 }, warmth);
  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  grad.addColorStop(0, rgba(mixRgb(bg, accent, 0.36), 0.96));
  grad.addColorStop(0.55, rgba(bg, 0.96));
  grad.addColorStop(1, 'rgba(8,11,16,0.98)');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  const glow = ctx.createRadialGradient(
    x + w * 0.38,
    y + h * 0.38,
    w * 0.03,
    x + w * 0.38,
    y + h * 0.42,
    w * 0.5
  );
  glow.addColorStop(0, rgba(accent, 0.36 + warmth * 0.24));
  glow.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(x, y, w, h);

  // Soft wiped anonymous impasto silhouette
  ctx.save();
  ctx.fillStyle = rgba(mixRgb({ r: 10, g: 14, b: 22 }, { r: 22, g: 16, b: 13 }, warmth), 0.72);
  ctx.beginPath();
  ctx.ellipse(x + w * 0.38, y + h * 0.38, w * 0.09, h * 0.13, 0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + w * 0.38, y + h * 0.72, w * 0.19, h * 0.24, -0.04, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = rgba(accent, 0.26 + 0.08 * Math.sin(phase));
  ctx.lineWidth = Math.max(2, h * 0.028);
  ctx.beginPath();
  ctx.moveTo(x + w * 0.27, y + h * 0.39);
  ctx.lineTo(x + w * 0.49, y + h * 0.36);
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Shared Low-Humanity Ash Veil, Anomaly Hairline Cracks, Etched Silhouettes
// ---------------------------------------------------------------------------

function drawHumanityAshAndContours(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  warmth: number,
  elapsed: number,
  seedOffset: number
): void {
  const ashAmt = clamp(1 - warmth, 0, 1);
  if (ashAmt <= 0.03) return;

  ctx.save();
  ctx.fillStyle = `rgba(17, 21, 28, ${(ashAmt * 0.36).toFixed(3)})`;
  ctx.fillRect(0, 0, width, height);

  // Flowing organic magnetic contour filaments (Candidate K)
  ctx.lineWidth = 0.95;
  for (let i = 0; i < 6; i++) {
    const baseY = height * (0.16 + (i / 6) * 0.68);
    const alpha = ashAmt * (0.08 + 0.055 * Math.sin(elapsed * 0.48 + i * 1.4));
    ctx.strokeStyle = `rgba(196, 208, 222, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    const steps = 16;
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const px = u * width;
      const w1 = Math.sin(u * 4.8 + elapsed * 0.24 + i * 1.15 + seedOffset) * (16 + ashAmt * 22);
      const w2 = Math.cos(u * 8.6 - elapsed * 0.16 + i * 2.2) * (7 + ashAmt * 9);
      const py = baseY + w1 + w2;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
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
    const angle = baseAngle + (rand() - 0.5) * 0.7;
    const length = 0.11 + rand() * 0.22;
    const splits: Array<{ t: number; da: number; len: number }> = [];
    const sc = 2 + Math.floor(rand() * 3);
    for (let s = 0; s < sc; s++) {
      splits.push({
        t: 0.25 + (s / sc) * 0.56 + rand() * 0.1,
        da: (rand() > 0.5 ? 1 : -1) * (0.4 + rand() * 0.45),
        len: 0.34 + rand() * 0.34,
      });
    }
    branches.push({ edge, pos, angle, length, splits });
  }
  return branches;
}

function drawAnomalyCrackBleed(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  bleed: number,
  elapsed: number,
  branches: CrackBranch[]
): void {
  if (bleed <= 0.02) return;
  const minDim = Math.min(width, height);
  const pulse = 0.78 + 0.22 * Math.sin(elapsed * 0.85);
  ctx.save();
  ctx.lineCap = 'round';
  const activeCount = Math.max(2, Math.ceil(branches.length * smoothstep(0, 1, bleed)));
  for (let i = 0; i < activeCount; i++) {
    const b = branches[i];
    let sx = 0;
    let sy = 0;
    if (b.edge === 0) {
      sx = b.pos * width;
      sy = 0;
    } else if (b.edge === 1) {
      sx = width;
      sy = b.pos * height;
    } else if (b.edge === 2) {
      sx = b.pos * width;
      sy = height;
    } else {
      sx = 0;
      sy = b.pos * height;
    }

    const reach = b.length * minDim * (0.42 + bleed * 1.15);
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

    const alpha = (0.14 + bleed * 0.42) * pulse;
    ctx.strokeStyle = `rgba(6, 9, 14, ${(alpha * 0.8).toFixed(3)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x + 1, p.y + 1) : ctx.lineTo(p.x + 1, p.y + 1)));
    ctx.stroke();

    ctx.strokeStyle = `rgba(222, 236, 248, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();

    for (const sp of b.splits) {
      const idx = Math.min(pts.length - 1, Math.max(1, Math.floor(sp.t * (pts.length - 1))));
      const origin = pts[idx];
      const subAng = b.angle + sp.da;
      const subLen = reach * sp.len * bleed;
      const ex = origin.x + Math.cos(subAng) * subLen;
      const ey = origin.y + Math.sin(subAng) * subLen;
      ctx.strokeStyle = `rgba(216, 228, 240, ${(alpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      ctx.moveTo(origin.x, origin.y);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawOverseerReticle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  elapsed: number,
  alpha: number
): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  const rot = Math.sin(elapsed * 0.55) * 0.14;
  ctx.strokeStyle = rgba(OVERSEER_ICE, alpha * 0.9);
  ctx.lineWidth = 1.1;

  // Eye-less broken caliper outer arcs
  const gap = 0.28;
  for (let i = 0; i < 4; i++) {
    const a0 = rot + i * (Math.PI * 0.5) + gap;
    const a1 = rot + (i + 1) * (Math.PI * 0.5) - gap;
    ctx.beginPath();
    ctx.arc(0, 0, radius, a0, a1);
    ctx.stroke();
  }

  ctx.strokeStyle = rgba(OVERSEER_CYAN, alpha * 0.62);
  ctx.lineWidth = 0.85;
  for (let i = 0; i < 2; i++) {
    const a0 = -rot * 1.4 + i * Math.PI + 0.45;
    const a1 = a0 + Math.PI - 0.9;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.64, a0, a1);
    ctx.stroke();
  }

  const jawIn = radius * 0.84;
  const jawOut = radius * 1.24;
  ctx.strokeStyle = rgba(OVERSEER_ICE, alpha * 0.85);
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI * 0.5);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * jawIn, Math.sin(a) * jawIn);
    ctx.lineTo(Math.cos(a) * jawOut, Math.sin(a) * jawOut);
    ctx.stroke();
  }

  ctx.strokeStyle = rgba(OVERSEER_ICE, alpha * 0.52);
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(2.4, radius * 0.13), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

type FlashObjectKind = 'mug' | 'mirror' | 'cup' | 'radiator' | 'ticket' | 'calipers';

function mapFlashObjectKind(cue: MemoryFlashSpec['audioCue']): FlashObjectKind {
  switch (cue) {
    case 'rain_gutter':
      return 'mug';
    case 'kettle_hum':
      return 'mirror';
    case 'clinic_chime':
      return 'cup';
    case 'radiator_tick':
      return 'radiator';
    case 'train_glass':
      return 'ticket';
    case 'archive_static':
      return 'calipers';
  }
}

function drawObjectSilhouette(
  ctx: CanvasRenderingContext2D,
  kind: FlashObjectKind,
  cx: number,
  cy: number,
  size: number,
  color: string,
  alpha: number,
  elapsed: number
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const r = size * 0.5;
  const sway = Math.sin(elapsed * 1.6) * r * 0.08;

  if (kind === 'mug') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.5, -r * 0.36);
    ctx.lineTo(-r * 0.48, r * 0.52);
    ctx.quadraticCurveTo(0, r * 0.72, r * 0.44, r * 0.52);
    ctx.lineTo(r * 0.46, -r * 0.36);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(r * 0.48, r * 0.08, r * 0.28, -Math.PI * 0.46, Math.PI * 0.46);
    ctx.stroke();
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-r * 0.16, -r * 0.56);
    ctx.quadraticCurveTo(-r * 0.28 + sway, -r * 0.88, -r * 0.1, -r * 1.08);
    ctx.moveTo(r * 0.16, -r * 0.6);
    ctx.quadraticCurveTo(r * 0.28 - sway, -r * 0.9, r * 0.12, -r * 1.12);
    ctx.stroke();
  } else if (kind === 'mirror') {
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.64, r * 0.82, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-r * 0.34, -r * 0.28);
    ctx.lineTo(r * 0.24, r * 0.12);
    ctx.moveTo(-r * 0.22, -r * 0.42);
    ctx.lineTo(r * 0.32, -r * 0.04);
    ctx.stroke();
  } else if (kind === 'cup') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.46, -r * 0.5);
    ctx.lineTo(-r * 0.34, r * 0.56);
    ctx.lineTo(r * 0.34, r * 0.56);
    ctx.lineTo(r * 0.46, -r * 0.5);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.54, -r * 0.5);
    ctx.lineTo(r * 0.54, -r * 0.5);
    ctx.stroke();
  } else if (kind === 'radiator') {
    for (let i = -2; i <= 2; i++) {
      const rx = i * r * 0.28;
      ctx.beginPath();
      ctx.roundRect?.(rx - r * 0.09, -r * 0.54, r * 0.18, r * 1.08, r * 0.08);
      if (!ctx.roundRect) {
        ctx.rect(rx - r * 0.09, -r * 0.54, r * 0.18, r * 1.08);
      }
      ctx.stroke();
    }
  } else if (kind === 'ticket') {
    ctx.beginPath();
    ctx.rect(-r * 0.74, -r * 0.42, r * 1.48, r * 0.84);
    ctx.stroke();
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(r * 0.22, -r * 0.42);
    ctx.lineTo(r * 0.22, r * 0.42);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    ctx.beginPath();
    ctx.arc(0, -r * 0.58, r * 0.18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.08, -r * 0.4);
    ctx.quadraticCurveTo(-r * 0.55, r * 0.1, -r * 0.3, r * 0.7);
    ctx.moveTo(r * 0.08, -r * 0.4);
    ctx.quadraticCurveTo(r * 0.55, r * 0.1, r * 0.3, r * 0.7);
    ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Live 4-Mode Memory Flash Manifestation (Zero Hard Boxes, Zero Duplicate Whisper!)
// ---------------------------------------------------------------------------

interface ActiveFlashOverlay {
  flash: MemoryFlashSpec;
  startedAt: number;
  duration: number;
  anchorX: number; // normalized 0..1
  anchorY: number; // normalized 0..1
}

function drawTunedMemoryFlash(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  assets: DreamAssetBank,
  surfaceBuf: FeatheredSurfaceBuffer,
  active: ActiveFlashOverlay | null,
  elapsed: number,
  warmth: number,
  theme: CloudPaletteTheme,
  flashStyle: FlashStyleId
): ActiveFlashOverlay | null {
  if (!active) return null;
  const age = elapsed - active.startedAt;
  if (age < 0 || age >= active.duration) return null;

  const p = age / active.duration;
  const env =
    p < 0.14
      ? smoothstep(0, 0.14, p)
      : p < 0.64
        ? 1 - (p - 0.14) * 0.14
        : (1 - smoothstep(0.64, 1, p)) * 0.92;

  const img = getReadyImage(assets, active.flash.imageKey);
  const accent = mixRgb(ASH_COOL, mixRgb(hexToRgb(active.flash.accentColor || '#ebb062'), theme.warmGlow, 0.35), 0.3 + warmth * 0.7);

  const drawW = Math.min(width * 0.44, height * 0.68, 430);
  const drawH = drawW * 0.64;
  const cx = clamp(active.anchorX * width, drawW * 0.52, width - drawW * 0.52);
  const minCy = Math.min(height * 0.44, drawH * 0.52 + 72);
  const maxCy = Math.max(minCy, Math.min(height * 0.54, height - drawH * 0.52 - 110));
  const cy = clamp(active.anchorY * height, minCy, maxCy) + (p - 0.5) * -14;

  ctx.save();
  // Subtle onset mist luminescence
  if (p < 0.24) {
    const breath = (1 - p / 0.24) * 0.14;
    ctx.fillStyle = rgba(accent, breath);
    ctx.fillRect(0, 0, width, height);
  }

  // Soft volumetric glow halo behind the manifestation
  const halo = ctx.createRadialGradient(cx, cy, drawH * 0.1, cx, cy, drawW * 0.66);
  halo.addColorStop(0, rgba(accent, env * 0.28));
  halo.addColorStop(0.6, rgba(accent, env * 0.08));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, drawW * 0.66, 0, Math.PI * 2);
  ctx.fill();

  if (flashStyle === 'ghost_vignette') {
    const breathe = 1 + Math.sin(elapsed * 1.8) * 0.025;
    surfaceBuf.drawCloudFeathered(
      ctx,
      img,
      active.flash.accentColor,
      cx,
      cy,
      drawW * breathe,
      drawH * breathe,
      env * 0.84,
      warmth,
      0.58,
      elapsed,
      3.1
    );
  } else if (flashStyle === 'surface_wipe') {
    const openScale = 0.76 + smoothstep(0, 0.35, p) * 0.26 * (1 - smoothstep(0.7, 1, p) * 0.15);
    surfaceBuf.drawCloudFeathered(
      ctx,
      img,
      active.flash.accentColor,
      cx,
      cy,
      drawW * openScale,
      drawH * openScale,
      env * 0.9,
      warmth,
      0.24,
      elapsed,
      5.2
    );
    // Warm glistening condensation rim melting outward
    ctx.strokeStyle = rgba(theme.warmCream, env * 0.34);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, drawW * 0.38 * openScale, drawH * 0.36 * openScale, 0.08, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = rgba(accent, env * 0.2);
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(cx, cy, drawW * 0.43 * openScale, drawH * 0.41 * openScale, -0.06, 0, Math.PI * 2);
    ctx.stroke();
  } else if (flashStyle === 'emulsion_stutter') {
    // Eerie 3-beat double-exposure emulsion stutter breathing in the cloud
    const beat = Math.floor(age * 4.2) % 3;
    const jitter = (beat - 1) * 11;
    const beatPulse = beat === 1 ? 0.94 : 0.72;
    surfaceBuf.drawCloudFeathered(
      ctx,
      img,
      active.flash.accentColor,
      cx + jitter * 0.55,
      cy - jitter * 0.25,
      drawW * 0.96,
      drawH * 0.96,
      env * 0.76 * beatPulse,
      warmth,
      0.42,
      elapsed,
      7.7 + beat
    );
    surfaceBuf.drawCloudFeathered(
      ctx,
      img,
      active.flash.accentColor,
      cx - jitter * 0.85,
      cy + jitter * 0.3,
      drawW * 1.04,
      drawH * 1.04,
      env * 0.32,
      warmth,
      0.75,
      elapsed + 0.5,
      9.4
    );
  } else {
    // object_silhouette: Faint ghostly aura + luminous etched domestic silhouette
    surfaceBuf.drawCloudFeathered(
      ctx,
      img,
      active.flash.accentColor,
      cx,
      cy,
      drawW * 0.84,
      drawH * 0.84,
      env * 0.34,
      warmth,
      0.92,
      elapsed,
      11.1
    );
    const objKind = mapFlashObjectKind(active.flash.audioCue);
    const objSize = clamp(Math.min(width, height) * 0.16, 62, 98);
    drawObjectSilhouette(ctx, objKind, cx, cy, objSize * 1.06, rgba(accent, env * 0.42), env, elapsed);
    drawObjectSilhouette(ctx, objKind, cx, cy, objSize, rgba(theme.warmCream, env * 0.92), env, elapsed);
  }

  // Delicate sensory tag tucked softly inside the upper cloud veil (full quote lives in .ds-flash-toast)
  ctx.textAlign = 'center';
  ctx.fillStyle = rgba(theme.warmCream, env * 0.84);
  ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(active.flash.sensoryTag.toUpperCase(), cx, Math.max(76, cy - drawH * 0.34));

  ctx.restore();
  return active;
}

// ---------------------------------------------------------------------------
// Live 4-Mode Overseer Intrusion Renderer (Honors input.tuning.overseerStyle)
// ---------------------------------------------------------------------------

interface OverseerState {
  caliperX: number;
  caliperDir: number;
  lastPingAt: number;
}

interface OverseerBracketBox {
  x: number;
  y: number;
  w: number;
  h: number;
  code: string;
}

function drawTunedOverseerIntrusion(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  dt: number,
  elapsed: number,
  ov: number,
  style: OverseerStyleId,
  ovState: OverseerState,
  callbacks: DreamWorldCallbacks,
  surfaceBoxes: OverseerBracketBox[]
): void {
  if (ov <= 0.01) return;

  if (ov > 0.22 && elapsed - ovState.lastPingAt > 3.1) {
    callbacks.onAudioHint('overseer_ping', ov);
    ovState.lastPingAt = elapsed;
  }

  const minDim = Math.min(width, height);
  const safeTop = Math.min(height * 0.145, 72);
  const safeBot = Math.max(height * 0.84, height - 102);

  if (style === 'vacuum_caliper') {
    ovState.caliperX += ovState.caliperDir * dt * (0.13 + ov * 0.09);
    if (ovState.caliperX > 0.92) {
      ovState.caliperX = 0.92;
      ovState.caliperDir = -1;
    } else if (ovState.caliperX < 0.08) {
      ovState.caliperX = 0.08;
      ovState.caliperDir = 1;
    }

    const barX = ovState.caliperX * width;
    const sweepW = width * (0.22 + ov * 0.54);
    const startX = ovState.caliperDir > 0 ? Math.max(0, barX - sweepW) : barX;
    const endX = ovState.caliperDir > 0 ? barX : Math.min(width, barX + sweepW);
    const bw = Math.max(0, endX - startX);

    ctx.save();
    ctx.globalCompositeOperation = 'saturation';
    ctx.fillStyle = `rgba(128,128,128,${(ov * 0.98).toFixed(3)})`;
    ctx.fillRect(startX, 0, bw, height);
    ctx.restore();

    ctx.save();
    const trail = ctx.createLinearGradient(ovState.caliperDir > 0 ? startX : endX, 0, barX, 0);
    trail.addColorStop(0, 'rgba(190,220,240,0)');
    trail.addColorStop(0.84, rgba(OVERSEER_CYAN, ov * 0.14));
    trail.addColorStop(1, rgba(OVERSEER_ICE, ov * 0.3));
    ctx.fillStyle = trail;
    ctx.fillRect(startX, 0, bw, height);

    ctx.strokeStyle = rgba(OVERSEER_ICE, ov * 0.62);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, safeTop);
    ctx.lineTo(width, safeTop);
    ctx.moveTo(0, safeBot);
    ctx.lineTo(width, safeBot);
    ctx.stroke();

    ctx.strokeStyle = rgba(OVERSEER_ICE, ov * 0.96);
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.moveTo(barX, 0);
    ctx.lineTo(barX, height);
    ctx.stroke();

    ctx.strokeStyle = rgba(OVERSEER_CYAN, ov * 0.72);
    ctx.lineWidth = 0.85;
    for (let y = Math.round(safeTop) + 8; y < safeBot - 8; y += 14) {
      const tick = y % 70 === 0 ? 12 : 5;
      ctx.beginPath();
      ctx.moveTo(barX - tick * ovState.caliperDir, y);
      ctx.lineTo(barX, y);
      ctx.stroke();
    }

    drawOverseerReticle(
      ctx,
      barX,
      height * (0.48 + Math.sin(elapsed * 0.85) * 0.08),
      clamp(minDim * 0.06, 22, 38),
      elapsed,
      ov
    );

    ctx.fillStyle = rgba(OVERSEER_ICE, ov * 0.92);
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = ovState.caliperX > 0.65 ? 'right' : 'left';
    ctx.fillText(
      'VACUUM CALIPER  ·  CLOUD AUDIT',
      ovState.caliperX > 0.65 ? barX - 16 : barX + 16,
      safeTop + 16
    );
    ctx.restore();
  } else if (style === 'frost_partition') {
    // Sterile frosted glass partition sliding in from the right edge across the cloud
    const edgeX = width * (1 - (0.28 + ov * 0.56));
    const paneW = width - edgeX;

    ctx.save();
    ctx.globalCompositeOperation = 'saturation';
    ctx.fillStyle = `rgba(128,128,128,${(ov * 0.95).toFixed(3)})`;
    ctx.fillRect(edgeX, 0, paneW, height);
    ctx.restore();

    ctx.save();
    const frostGrad = ctx.createLinearGradient(edgeX, 0, width, 0);
    frostGrad.addColorStop(0, rgba(OVERSEER_ICE, ov * 0.24));
    frostGrad.addColorStop(0.12, rgba({ r: 162, g: 196, b: 218 }, ov * 0.22));
    frostGrad.addColorStop(1, rgba({ r: 18, g: 28, b: 38 }, ov * 0.46));
    ctx.fillStyle = frostGrad;
    ctx.fillRect(edgeX, 0, paneW, height);

    // Crystalline frost striations across partition
    ctx.strokeStyle = rgba(OVERSEER_ICE, ov * 0.16);
    ctx.lineWidth = 0.8;
    for (let y = safeTop; y < safeBot; y += 22) {
      ctx.beginPath();
      ctx.moveTo(edgeX + 4, y);
      ctx.lineTo(width, y + ((y % 44 === 0 ? 1 : -1) * 14));
      ctx.stroke();
    }

    // Precision partition glass edge + caliper graduation marks
    ctx.strokeStyle = rgba(OVERSEER_ICE, ov * 0.94);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(edgeX, 0);
    ctx.lineTo(edgeX, height);
    ctx.stroke();

    ctx.strokeStyle = rgba(OVERSEER_CYAN, ov * 0.72);
    ctx.lineWidth = 0.9;
    for (let y = Math.round(safeTop); y < safeBot; y += 16) {
      const len = y % 64 === 0 ? 14 : 6;
      ctx.beginPath();
      ctx.moveTo(edgeX, y);
      ctx.lineTo(edgeX + len, y);
      ctx.stroke();
    }

    drawOverseerReticle(ctx, edgeX, height * 0.48, clamp(minDim * 0.058, 22, 36), elapsed, ov);
    ctx.fillStyle = rgba(OVERSEER_ICE, ov * 0.92);
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('FROST PARTITION  ·  CONTAINMENT', edgeX + 18, safeTop + 16);
    ctx.restore();
  } else if (style === 'closing_aperture') {
    const cx = width * 0.5;
    const cy = height * 0.49;
    const innerR = minDim * (0.46 - ov * 0.17);

    // Bleach & chill everything outside the closing Zeiss ring
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.arc(cx, cy, Math.max(40, innerR), 0, Math.PI * 2, true);
    ctx.clip('evenodd');
    ctx.globalCompositeOperation = 'saturation';
    ctx.fillStyle = `rgba(128,128,128,${(ov * 0.96).toFixed(3)})`;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = `rgba(10, 17, 25, ${(ov * 0.42).toFixed(3)})`;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    ctx.save();
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const rr = innerR * (1 + rIdx * 0.2);
      ctx.strokeStyle = rgba(rIdx === 0 ? OVERSEER_ICE : OVERSEER_CYAN, ov * (0.88 - rIdx * 0.24));
      ctx.lineWidth = rIdx === 0 ? 1.35 : 0.8;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();
    }
    const ticks = 48;
    ctx.strokeStyle = rgba(OVERSEER_ICE, ov * 0.68);
    ctx.lineWidth = 0.85;
    for (let t = 0; t < ticks; t++) {
      const a = (t / ticks) * Math.PI * 2 + elapsed * 0.05;
      const major = t % 6 === 0;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (innerR - (major ? 7 : 3)), cy + Math.sin(a) * (innerR - (major ? 7 : 3)));
      ctx.lineTo(cx + Math.cos(a) * (innerR + (major ? 5 : 2)), cy + Math.sin(a) * (innerR + (major ? 5 : 2)));
      ctx.stroke();
    }

    drawOverseerReticle(ctx, cx, Math.max(safeTop + 14, cy - innerR), clamp(minDim * 0.04, 15, 24), elapsed, ov);
    ctx.textAlign = 'center';
    ctx.fillStyle = rgba(OVERSEER_ICE, ov * 0.94);
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('CLINICAL APERTURE  ·  AUDIT LOCK', cx, Math.max(safeTop + 8, cy - innerR - 20));
    ctx.restore();
  } else {
    // grid_projection: Stark white architectural grid & [AUDIT] quarantine brackets slicing through mist
    ctx.save();
    ctx.fillStyle = `rgba(12, 22, 33, ${(ov * 0.28).toFixed(3)})`;
    ctx.fillRect(0, 0, width, height);

    const step = clamp(minDim * 0.11, 52, 76);
    ctx.strokeStyle = rgba(OVERSEER_CYAN, ov * 0.26);
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    for (let x = step * 0.5; x < width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = step * 0.5; y < height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Quarantine L-brackets around surfaced memory zones
    ctx.strokeStyle = rgba(OVERSEER_ICE, ov * 0.88);
    ctx.lineWidth = 1.3;
    ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'left';
    for (const box of surfaceBoxes) {
      const b = 14;
      ctx.beginPath();
      ctx.moveTo(box.x, box.y + b);
      ctx.lineTo(box.x, box.y);
      ctx.lineTo(box.x + b, box.y);

      ctx.moveTo(box.x + box.w - b, box.y);
      ctx.lineTo(box.x + box.w, box.y);
      ctx.lineTo(box.x + box.w, box.y + b);

      ctx.moveTo(box.x + box.w, box.y + box.h - b);
      ctx.lineTo(box.x + box.w, box.y + box.h);
      ctx.lineTo(box.x + box.w - b, box.y + box.h);

      ctx.moveTo(box.x + b, box.y + box.h);
      ctx.lineTo(box.x, box.y + box.h);
      ctx.lineTo(box.x, box.y + box.h - b);
      ctx.stroke();

      ctx.fillStyle = rgba(OVERSEER_ICE, ov * 0.86);
      ctx.fillText(`[AUDIT] ${box.code}`, box.x + 6, Math.max(safeTop + 12, box.y - 6));
    }

    drawOverseerReticle(ctx, width * 0.5, height * 0.48, clamp(minDim * 0.056, 20, 34), elapsed, ov);
    ctx.textAlign = 'center';
    ctx.fillStyle = rgba(OVERSEER_ICE, ov * 0.92);
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('COORDINATE PROJECTION  ·  FOG AUDIT', width * 0.5, safeTop + 16);
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// Concept C1: c1_cloud_surfaces — Drifting Cloud & Memory Surfaces
// ---------------------------------------------------------------------------

interface CloudPuffActor {
  wx: number;
  wy: number;
  depth: number; // 0.35 back, 0.78 mid, 1.25 fore
  radius: number;
  rot: number;
  rotSpeed: number;
  driftVx: number;
  driftVy: number;
  kind: 'deep' | 'mid' | 'warm' | 'wisp';
  baseAlpha: number;
  phase: number;
}

interface CloudPersonaNode {
  personaIndex: number;
  wx: number;
  wy: number;
  emergence: number;
  phase: number;
}

interface CloudFlashPocket {
  flashIndex: number;
  wx: number;
  wy: number;
  dwell: number;
  cooldownUntil: number;
  phase: number;
}

interface CloudHitTarget {
  kind: 'persona' | 'flash';
  index: number;
  nodeIndex: number;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

function createCloudSurfacesWorld(
  assets: DreamAssetBank,
  personas: DreamPersonaPreview[],
  flashes: MemoryFlashSpec[],
  callbacks: DreamWorldCallbacks
): DreamWorldInstance {
  const WORLD_W = 1600;
  const WORLD_H = 1080;
  const rand = mulberry32(6101);
  const cracks = buildCrackBranches(6102, 14);
  const surfaceBuf = new FeatheredSurfaceBuffer();

  const puffs: CloudPuffActor[] = Array.from({ length: 36 }, (_, i) => {
    const layer = i < 12 ? 0 : i < 26 ? 1 : 2;
    const depth = layer === 0 ? 0.36 + rand() * 0.14 : layer === 1 ? 0.74 + rand() * 0.16 : 1.18 + rand() * 0.2;
    const kind: CloudPuffActor['kind'] =
      layer === 0 ? 'deep' : layer === 1 ? (i % 4 === 0 ? 'warm' : 'mid') : i % 2 === 0 ? 'wisp' : 'mid';
    return {
      wx: rand() * WORLD_W,
      wy: rand() * WORLD_H,
      depth,
      radius: layer === 0 ? 290 + rand() * 190 : layer === 1 ? 220 + rand() * 160 : 190 + rand() * 140,
      rot: rand() * Math.PI * 2,
      rotSpeed: (rand() - 0.5) * 0.08,
      driftVx: 7 + rand() * 14 * (layer === 2 ? 1.3 : 0.8),
      driftVy: (rand() - 0.5) * 6,
      kind,
      baseAlpha: layer === 0 ? 0.52 : layer === 1 ? 0.42 : 0.34,
      phase: rand() * Math.PI * 2,
    };
  });

  const personaAnchors: Array<[number, number]> = [
    [0, -18],
    [470, -175],
    [-450, 170],
    [435, 245],
    [-475, -240],
    [20, 410],
  ];
  const personaNodes: CloudPersonaNode[] = [];
  const pCount = Math.min(personas.length, personaAnchors.length);
  for (let i = 0; i < pCount; i++) {
    personaNodes.push({
      personaIndex: i,
      wx: wrapPos(personaAnchors[i][0] + WORLD_W * 0.5, WORLD_W),
      wy: wrapPos(personaAnchors[i][1] + WORLD_H * 0.5, WORLD_H),
      emergence: i === 0 ? 0.65 : 0.25,
      phase: rand() * Math.PI * 2,
    });
  }

  const flashAnchors: Array<[number, number]> = [
    [265, 35],
    [-265, -75],
    [165, -265],
    [-195, 275],
    [625, 45],
    [-640, -15],
  ];
  const flashPockets: CloudFlashPocket[] = [];
  const fCount = Math.min(flashes.length, flashAnchors.length);
  for (let i = 0; i < fCount; i++) {
    flashPockets.push({
      flashIndex: i,
      wx: wrapPos(flashAnchors[i][0] + WORLD_W * 0.5, WORLD_W),
      wy: wrapPos(flashAnchors[i][1] + WORLD_H * 0.5, WORLD_H),
      dwell: 0,
      cooldownUntil: 0,
      phase: rand() * Math.PI * 2,
    });
  }

  let camX = WORLD_W * 0.5;
  let camY = WORLD_H * 0.5;
  let velX = 0;
  let velY = 0;
  let dragging = false;
  let lastNx = 0.5;
  let lastNy = 0.5;
  let downNx = 0.5;
  let downNy = 0.5;
  let dragAccum = 0;
  let lastWidth = 1280;
  let lastHeight = 720;
  let lastElapsed = 0;
  let hoveredKey = '';
  let lastHoverSoundAt = -10;
  let externalFlashIdx = 0;
  let activeFlash: ActiveFlashOverlay | null = null;
  const ovState: OverseerState = { caliperX: 0.18, caliperDir: 1, lastPingAt: -10 };
  const hitTargets: CloudHitTarget[] = [];

  function triggerFlash(flashIdx: number, anchorX: number, anchorY: number): void {
    if (flashes.length === 0) return;
    const spec = flashes[wrapPos(flashIdx, flashes.length)];
    activeFlash = {
      flash: spec,
      startedAt: lastElapsed,
      duration: 2.85,
      anchorX,
      anchorY,
    };
    callbacks.onTriggerFlash(spec);
    callbacks.onAudioHint('flash', 0.9);
  }

  function drawCloudLayer(
    ctx: CanvasRenderingContext2D,
    stamps: CloudStampSet | null,
    theme: CloudPaletteTheme,
    width: number,
    height: number,
    warmth: number,
    elapsed: number,
    px: number,
    py: number,
    pointerActive: boolean,
    minDepth: number,
    maxDepth: number
  ): void {
    const ashAmt = clamp(1 - warmth, 0, 1);
    for (const p of puffs) {
      if (p.depth < minDepth || p.depth >= maxDepth) continue;
      const wx = wrapPos(p.wx + elapsed * p.driftVx, WORLD_W);
      const wy = wrapPos(p.wy + elapsed * p.driftVy, WORLD_H);
      const relX = wrapDelta(wx - camX * p.depth, WORLD_W);
      const relY = wrapDelta(wy - camY * p.depth, WORLD_H);
      let sx = width * 0.5 + relX;
      let sy = height * 0.5 + relY;

      if (sx + p.radius < -60 || sx - p.radius > width + 60 || sy + p.radius < -60 || sy - p.radius > height + 60) {
        continue;
      }

      // Pointer breath parts foreground & mid-clouds fluidly around the viewer's gaze
      let partFade = 1;
      if (pointerActive && p.depth >= 0.7) {
        const dx = sx - px;
        const dy = sy - py;
        const dist = Math.hypot(dx, dy);
        const partR = Math.min(width, height) * 0.34;
        if (dist < partR && dist > 1) {
          const push = (1 - dist / partR) * (1 - dist / partR);
          sx += (dx / dist) * push * 76 * p.depth;
          sy += (dy / dist) * push * 58 * p.depth;
          partFade = 1 - push * (p.depth > 1.0 ? 0.62 : 0.34);
        }
      }

      const breath = 0.94 + 0.08 * Math.sin(elapsed * 0.38 + p.phase);
      const r = p.radius * breath;
      const alpha = p.baseAlpha * partFade * (0.86 + 0.14 * Math.sin(elapsed * 0.45 + p.phase));

      if (stamps) {
        const stamp =
          p.kind === 'deep'
            ? stamps.deep
            : p.kind === 'warm'
              ? stamps.warm
              : p.kind === 'wisp'
                ? stamps.wisp
                : stamps.mid;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(p.rot + elapsed * p.rotSpeed);
        ctx.globalAlpha = clamp(alpha * (p.kind === 'warm' ? 0.26 + warmth * 0.52 : 1), 0, 1);
        ctx.drawImage(stamp, -r, -r, r * 2, r * 2);
        if (ashAmt > 0.12 && p.kind !== 'deep') {
          ctx.globalAlpha = clamp(alpha * ashAmt * 0.58, 0, 0.7);
          ctx.drawImage(stamps.ash, -r * 0.96, -r * 0.96, r * 1.92, r * 1.92);
        }
        ctx.restore();
      } else {
        const col = p.kind === 'warm' ? theme.warmGlow : p.kind === 'deep' ? theme.cloudShadow : theme.cloudMid;
        const g = ctx.createRadialGradient(sx, sy, r * 0.08, sx, sy, r);
        g.addColorStop(0, rgba(col, alpha * 0.5));
        g.addColorStop(1, rgba(col, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  return {
    id: 'c1_cloud_surfaces',
    reset(): void {
      camX = WORLD_W * 0.5;
      camY = WORLD_H * 0.5;
      velX = 0;
      velY = 0;
      dragging = false;
      dragAccum = 0;
      hoveredKey = '';
      activeFlash = null;
      ovState.caliperX = 0.18;
      ovState.caliperDir = 1;
      for (const n of personaNodes) n.emergence = n.personaIndex === 0 ? 0.65 : 0.25;
      for (const f of flashPockets) {
        f.dwell = 0;
        f.cooldownUntil = 0;
      }
    },
    onWheel(deltaX: number, deltaY: number): void {
      velX = clamp(velX + deltaX * 1.35, -620, 620);
      velY = clamp(velY + deltaY * 1.35, -620, 620);
    },
    onPointerDown(nx: number, ny: number): void {
      dragging = true;
      lastNx = nx;
      lastNy = ny;
      downNx = nx;
      downNy = ny;
      dragAccum = 0;
    },
    onPointerMove(nx: number, ny: number, _dx: number, _dy: number, down: boolean): void {
      if (down || dragging) {
        const dnx = nx - lastNx;
        const dny = ny - lastNy;
        camX = wrapPos(camX - dnx * lastWidth * 0.92, WORLD_W);
        camY = wrapPos(camY - dny * lastHeight * 0.92, WORLD_H);
        velX = clamp(-dnx * lastWidth * 9.5, -660, 660);
        velY = clamp(-dny * lastHeight * 9.5, -660, 660);
        dragAccum += Math.hypot(dnx, dny);
      }
      lastNx = nx;
      lastNy = ny;
    },
    onPointerUp(nx: number, ny: number): void {
      const wasClick = dragAccum < 0.034 && Math.hypot(nx - downNx, ny - downNy) < 0.034;
      dragging = false;
      if (!wasClick) return;
      const px = nx * lastWidth;
      const py = ny * lastHeight;
      for (const ht of hitTargets) {
        if (Math.abs(px - ht.cx) <= ht.rx && Math.abs(py - ht.cy) <= ht.ry) {
          if (ht.kind === 'persona') {
            const p = personas[ht.index];
            if (p) {
              callbacks.onAudioHint('lock', 0.85);
              callbacks.onOpenPersona(p);
              return;
            }
          } else {
            const fp = flashPockets[ht.nodeIndex];
            if (fp) {
              fp.dwell = 0;
              fp.cooldownUntil = lastElapsed + 4.8;
              triggerFlash(fp.flashIndex, nx, ny);
              return;
            }
          }
        }
      }
    },
    triggerExternalFlash(): void {
      triggerFlash(externalFlashIdx++, 0.5, 0.47);
    },
    render(
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      dtSec: number,
      elapsedSec: number,
      input: DreamWorldInputState
    ): void {
      const dt = clamp(dtSec, 0.001, 0.08);
      lastWidth = width;
      lastHeight = height;
      lastElapsed = elapsedSec;
      hitTargets.length = 0;

      const tuning = getTuning(input);
      const theme = getTheme(tuning.cloudPalette);
      const stamps = getCloudStamps(tuning.cloudPalette);
      const warmth = getWarmth(input);
      const bleed = getBleed(input);
      const ov = getOverseer(input);

      if (!dragging) {
        const gentleDriftX = 6.5 * (1 - ov * 0.85);
        const gentleDriftY = Math.sin(elapsedSec * 0.22) * 3.2 * (1 - ov * 0.85);
        camX = wrapPos(camX + (velX + gentleDriftX) * dt, WORLD_W);
        camY = wrapPos(camY + (velY + gentleDriftY) * dt, WORLD_H);
        velX *= Math.exp(-3.4 * dt);
        velY *= Math.exp(-3.4 * dt);
      }

      const px = input.pointerX * width;
      const py = input.pointerY * height;
      const minDim = Math.min(width, height);
      const surfaceBoxes: OverseerBracketBox[] = [];

      // 1. Deep Atmospheric Cloud-Void Backdrop (Zero Stars!)
      const vTop = mixRgb(ASH_DARK, theme.voidTop, 0.35 + warmth * 0.65);
      const vMid = mixRgb({ r: 22, g: 26, b: 33 }, theme.voidMid, 0.35 + warmth * 0.65);
      const vBot = mixRgb({ r: 10, g: 12, b: 16 }, theme.voidBot, 0.35 + warmth * 0.65);
      const bg = ctx.createRadialGradient(width * 0.5, height * 0.48, minDim * 0.05, width * 0.5, height * 0.5, Math.max(width, height) * 0.78);
      bg.addColorStop(0, rgba(vMid, 1));
      bg.addColorStop(0.62, rgba(vTop, 1));
      bg.addColorStop(1, rgba(vBot, 1));
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // 2. Back Volumetric Cloud Banks (0.35..0.6)
      drawCloudLayer(ctx, stamps, theme, width, height, warmth, elapsedSec, px, py, input.pointerActive, 0, 0.65);

      let nextHoverKey = '';
      let nextStatus = '';

      // 3. Soft Borderless Persona Memory Surfaces Emerging Inside the Cloud
      const surfW = clamp(width * 0.31, 220, 385);
      const surfH = surfW * 0.64;
      for (let ni = 0; ni < personaNodes.length; ni++) {
        const node = personaNodes[ni];
        const persona = personas[node.personaIndex];
        if (!persona) continue;

        const relX = wrapDelta(node.wx - camX, WORLD_W);
        const relY = wrapDelta(node.wy - camY, WORLD_H);
        const sx = width * 0.5 + relX + Math.sin(elapsedSec * 0.35 + node.phase) * 9;
        const sy = height * 0.49 + relY + Math.cos(elapsedSec * 0.28 + node.phase) * 7;

        if (sx + surfW < -60 || sx - surfW > width + 60 || sy + surfH < -60 || sy - surfH > height + 60) {
          continue;
        }

        const distCenter = Math.hypot((sx - width * 0.5) / (width * 0.5), (sy - height * 0.49) / (height * 0.5));
        const distPointer = input.pointerActive ? Math.hypot(px - sx, py - sy) : 9999;
        const isHover = input.pointerActive && distPointer < surfW * 0.44;
        const targetEmerge = clamp(
          (1 - distCenter * 0.72) * 0.74 + (distPointer < surfW * 0.7 ? (1 - distPointer / (surfW * 0.7)) * 0.65 : 0),
          0.14,
          1
        );
        node.emergence = lerp(node.emergence, targetEmerge, Math.min(1, dt * 3.2));

        if (isHover) {
          nextHoverKey = `p:${persona.id}`;
          nextStatus = `Click emerging memory surface · ${persona.roomLabel}`;
        }

        const accent = mixRgb(ASH_COOL, mixRgb(hexToRgb(persona.accentColor), theme.warmGlow, 0.38), 0.25 + warmth * 0.75);
        const em = node.emergence;

        // Luminous warm cloud-pool blooming beneath the surface
        const poolR = surfW * (0.68 + em * 0.2);
        const pg = ctx.createRadialGradient(sx, sy, poolR * 0.08, sx, sy, poolR);
        pg.addColorStop(0, rgba(accent, (0.22 + em * 0.28) * (0.4 + warmth * 0.6)));
        pg.addColorStop(0.55, rgba(accent, (0.08 + em * 0.1) * (0.35 + warmth * 0.65)));
        pg.addColorStop(1, rgba(accent, 0));
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(sx, sy, poolR, 0, Math.PI * 2);
        ctx.fill();

        // Borderless cloud-feathered Persona painting (zero sharp edges!)
        const img = getReadyImage(assets, persona.imageKey);
        surfaceBuf.drawCloudFeathered(
          ctx,
          img,
          persona.accentColor,
          sx,
          sy,
          surfW * (0.9 + em * 0.12),
          surfH * (0.9 + em * 0.12),
          0.22 + em * 0.74,
          warmth,
          clamp(1 - em * 0.85, 0.08, 0.92),
          elapsedSec + node.phase,
          ni + 1.5
        );

        // Soft floating room title & cue safely clamped above bottom console
        if (em > 0.35) {
          const labelY = clamp(sy + surfH * 0.42, 92, height - 122);
          ctx.save();
          ctx.textAlign = 'center';
          ctx.fillStyle = rgba(theme.warmCream, (em - 0.25) * 1.15);
          ctx.font = `${Math.round(clamp(minDim * 0.023, 12, 16))}px Georgia, "Times New Roman", serif`;
          ctx.fillText(persona.roomLabel, sx, labelY);

          ctx.fillStyle = rgba(accent, (em - 0.25) * (isHover ? 1.2 : 0.85));
          ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText(
            isHover ? `ENTER MEMORY  ·  ${persona.objectCue.toUpperCase()}` : persona.tagLabel,
            sx,
            labelY + 15
          );
          ctx.restore();
        }

        surfaceBoxes.push({
          x: sx - surfW * 0.4,
          y: sy - surfH * 0.4,
          w: surfW * 0.8,
          h: surfH * 0.8,
          code: `MEM-0${ni + 1}`,
        });

        hitTargets.push({
          kind: 'persona',
          index: node.personaIndex,
          nodeIndex: ni,
          cx: sx,
          cy: sy,
          rx: surfW * 0.42,
          ry: surfH * 0.42,
        });
      }

      // 4. Mid-Depth Rolling Cloud Banks (0.65..1.05) partially veiling distant surfaces
      drawCloudLayer(ctx, stamps, theme, width, height, warmth, elapsedSec, px, py, input.pointerActive, 0.65, 1.05);

      // 5. Eerie Warm Vapor Pockets (Memory Flashes)
      const pocketR = clamp(minDim * 0.09, 36, 58);
      for (let fi = 0; fi < flashPockets.length; fi++) {
        const fp = flashPockets[fi];
        const flashSpec = flashes[fp.flashIndex];
        if (!flashSpec) continue;

        const relX = wrapDelta(fp.wx - camX, WORLD_W);
        const relY = wrapDelta(fp.wy - camY, WORLD_H);
        const sx = width * 0.5 + relX + Math.cos(elapsedSec * 0.42 + fp.phase) * 10;
        const sy = height * 0.49 + relY + Math.sin(elapsedSec * 0.36 + fp.phase) * 8;

        if (sx + pocketR * 2 < 0 || sx - pocketR * 2 > width || sy + pocketR * 2 < 0 || sy - pocketR * 2 > height) {
          continue;
        }

        const isHover = input.pointerActive && Math.hypot(px - sx, py - sy) < pocketR * 1.25;
        if (isHover && !dragging) {
          nextHoverKey = `f:${flashSpec.id}`;
          nextStatus = `Linger or click warm vapor pocket · ${flashSpec.title}`;
          if (elapsedSec >= fp.cooldownUntil) {
            fp.dwell = clamp(fp.dwell + dt * 1.35, 0, 1);
            if (fp.dwell >= 1) {
              fp.dwell = 0;
              fp.cooldownUntil = elapsedSec + 4.8;
              triggerFlash(fp.flashIndex, sx / width, sy / height);
            }
          }
        } else {
          fp.dwell = Math.max(0, fp.dwell - dt * 0.7);
        }

        const fCol = mixRgb(ASH_COOL, mixRgb(hexToRgb(flashSpec.accentColor || '#ebb062'), theme.warmGlow, 0.35), 0.3 + warmth * 0.7);
        const pulse = 0.75 + 0.25 * Math.sin(elapsedSec * 1.85 + fp.phase);

        const fg = ctx.createRadialGradient(sx, sy, 3, sx, sy, pocketR * 1.45);
        fg.addColorStop(0, rgba(fCol, (0.24 + fp.dwell * 0.32) * pulse));
        fg.addColorStop(0.55, rgba(fCol, 0.08 * pulse));
        fg.addColorStop(1, rgba(fCol, 0));
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(sx, sy, pocketR * 1.45, 0, Math.PI * 2);
        ctx.fill();

        // Swirling eerie vapor tendrils around the flash pocket
        ctx.save();
        ctx.translate(sx, sy);
        ctx.strokeStyle = rgba(theme.warmCream, (0.2 + fp.dwell * 0.45) * pulse);
        ctx.lineWidth = 1.1;
        for (let k = 0; k < 2; k++) {
          const rot = elapsedSec * (0.45 + k * 0.25) * (k === 0 ? 1 : -1) + fp.phase;
          ctx.beginPath();
          ctx.arc(0, 0, pocketR * (0.55 + k * 0.24), rot, rot + Math.PI * 0.95);
          ctx.stroke();
        }
        if (fp.dwell > 0.02) {
          ctx.strokeStyle = rgba(theme.warmCream, 0.88);
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(0, 0, pocketR * 0.95, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * fp.dwell);
          ctx.stroke();
        }
        ctx.restore();

        if (isHover || fp.dwell > 0.08) {
          ctx.save();
          ctx.textAlign = 'center';
          ctx.fillStyle = rgba(fCol, 0.92);
          ctx.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText(flashSpec.sensoryTag.toUpperCase(), sx, clamp(sy + pocketR + 14, 86, height - 108));
          ctx.restore();
        }

        hitTargets.push({
          kind: 'flash',
          index: fp.flashIndex,
          nodeIndex: fi,
          cx: sx,
          cy: sy,
          rx: pocketR * 1.15,
          ry: pocketR * 1.15,
        });
      }

      // 6. Foreground Silken Mist Tendrils (1.05..2.0) + Warm Gaze Breath
      drawCloudLayer(ctx, stamps, theme, width, height, warmth, elapsedSec, px, py, input.pointerActive, 1.05, 2.0);

      if (input.pointerActive && ov < 0.7) {
        const breathR = minDim * 0.24;
        const bgGlow = ctx.createRadialGradient(px, py, 4, px, py, breathR);
        bgGlow.addColorStop(0, rgba(theme.warmGlow, 0.09 * warmth));
        bgGlow.addColorStop(1, rgba(theme.warmGlow, 0));
        ctx.fillStyle = bgGlow;
        ctx.beginPath();
        ctx.arc(px, py, breathR, 0, Math.PI * 2);
        ctx.fill();
      }

      const linen = getLinenPattern(ctx);
      if (linen) {
        ctx.save();
        ctx.globalAlpha = 0.32;
        ctx.fillStyle = linen;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      drawHumanityAshAndContours(ctx, width, height, warmth, elapsedSec, 6.1);
      drawAnomalyCrackBleed(ctx, width, height, bleed, elapsedSec, cracks);

      drawTunedOverseerIntrusion(
        ctx,
        width,
        height,
        dt,
        elapsedSec,
        ov,
        tuning.overseerStyle,
        ovState,
        callbacks,
        surfaceBoxes
      );

      activeFlash = drawTunedMemoryFlash(
        ctx,
        width,
        height,
        assets,
        surfaceBuf,
        activeFlash,
        elapsedSec,
        warmth,
        theme,
        tuning.flashStyle
      );

      if (nextHoverKey !== hoveredKey) {
        hoveredKey = nextHoverKey;
        if (hoveredKey && elapsedSec - lastHoverSoundAt > 0.22) {
          callbacks.onAudioHint('hover', 0.35);
          lastHoverSoundAt = elapsedSec;
        }
        callbacks.onStatusUpdate?.(
          nextStatus || 'Drift freely through rolling clouds · part the mist to surface rooms & flashes'
        );
      }
    },
    dispose(): void {
      hitTargets.length = 0;
      activeFlash = null;
      surfaceBuf.dispose();
    },
  };
}

// ---------------------------------------------------------------------------
// Concept C2: c2_mist_windowpanes — Cloud-Veiled Glass Surfaces (#6 + #7 Fusion)
// ---------------------------------------------------------------------------

interface RainBead {
  u: number;
  v: number;
  speed: number;
  size: number;
  wobble: number;
}

interface GlassSurfaceNode {
  kind: 'persona' | 'flash';
  index: number;
  wx: number;
  wy: number;
  cleared: number;
  cooldownUntil: number;
  phase: number;
}

function createMistWindowpanesWorld(
  assets: DreamAssetBank,
  personas: DreamPersonaPreview[],
  flashes: MemoryFlashSpec[],
  callbacks: DreamWorldCallbacks
): DreamWorldInstance {
  const WORLD_W = 1520;
  const WORLD_H = 980;
  const rand = mulberry32(7201);
  const cracks = buildCrackBranches(7202, 14);
  const surfaceBuf = new FeatheredSurfaceBuffer();

  // Live offscreen condensation wipe buffer (re-fogs gently over ~9 seconds!)
  let fogCanvas: HTMLCanvasElement | null = null;
  let fogCtx: CanvasRenderingContext2D | null = null;
  let fogW = 0;
  let fogH = 0;
  let fogInitialized = false;

  const backClouds = Array.from({ length: 22 }, (_, i) => ({
    wx: rand() * WORLD_W,
    wy: rand() * WORLD_H,
    depth: 0.4 + (i % 3) * 0.22,
    radius: 210 + rand() * 170,
    rot: rand() * Math.PI * 2,
    rotSpeed: (rand() - 0.5) * 0.06,
    driftVx: 5 + rand() * 10,
    phase: rand() * Math.PI * 2,
    warm: i % 5 === 0,
  }));

  const rainBeads: RainBead[] = Array.from({ length: 62 }, () => ({
    u: rand(),
    v: rand(),
    speed: 0.025 + rand() * 0.065,
    size: 1.2 + rand() * 2.4,
    wobble: rand() * Math.PI * 2,
  }));

  const nodes: GlassSurfaceNode[] = [];
  const pAnchors: Array<[number, number]> = [
    [-165, -25],
    [255, -75],
    [-255, 225],
    [295, 215],
  ];
  for (let i = 0; i < Math.min(personas.length, pAnchors.length); i++) {
    nodes.push({
      kind: 'persona',
      index: i,
      wx: wrapPos(pAnchors[i][0] + WORLD_W * 0.5, WORLD_W),
      wy: wrapPos(pAnchors[i][1] + WORLD_H * 0.5, WORLD_H),
      cleared: i === 0 ? 0.34 : 0.14,
      cooldownUntil: 0,
      phase: rand() * Math.PI * 2,
    });
  }
  const fAnchors: Array<[number, number]> = [
    [65, 65],
    [-420, 15],
    [495, -5],
    [40, -245],
    [-40, 295],
  ];
  for (let i = 0; i < Math.min(flashes.length, fAnchors.length); i++) {
    nodes.push({
      kind: 'flash',
      index: i,
      wx: wrapPos(fAnchors[i][0] + WORLD_W * 0.5, WORLD_W),
      wy: wrapPos(fAnchors[i][1] + WORLD_H * 0.5, WORLD_H),
      cleared: 0.1,
      cooldownUntil: 0,
      phase: rand() * Math.PI * 2,
    });
  }

  let camX = WORLD_W * 0.5;
  let camY = WORLD_H * 0.5;
  let velX = 0;
  let velY = 0;
  let dragging = false;
  let lastNx = 0.5;
  let lastNy = 0.5;
  let downNx = 0.5;
  let downNy = 0.5;
  let dragAccum = 0;
  let lastWidth = 1280;
  let lastHeight = 720;
  let lastElapsed = 0;
  let hoveredKey = '';
  let lastHoverSoundAt = -10;
  let lastWipeSoundAt = -10;
  let externalFlashIdx = 0;
  let activeFlash: ActiveFlashOverlay | null = null;
  const ovState: OverseerState = { caliperX: 0.22, caliperDir: 1, lastPingAt: -10 };
  const hitTargets: CloudHitTarget[] = [];

  function ensureFogBuffer(width: number, height: number, theme: CloudPaletteTheme): void {
    if (typeof document === 'undefined') return;
    const tw = Math.max(240, Math.round(width * 0.5));
    const th = Math.max(140, Math.round(height * 0.5));
    if (!fogCanvas) {
      fogCanvas = document.createElement('canvas');
      fogCtx = fogCanvas.getContext('2d');
    }
    if (fogW !== tw || fogH !== th) {
      fogW = tw;
      fogH = th;
      fogCanvas.width = tw;
      fogCanvas.height = th;
      fogInitialized = false;
    }
    if (!fogInitialized && fogCtx) {
      fogCtx.globalCompositeOperation = 'source-over';
      const mistCol = mixRgb(theme.cloudMid, theme.mistCool, 0.45);
      fogCtx.fillStyle = rgba(mistCol, 0.72);
      fogCtx.fillRect(0, 0, fogW, fogH);
      // Pre-clear a gentle breathing halo near initial center-left so the surface immediately invites wiping
      wipeFogAt(0.38, 0.46, 0.16, 0.52);
      fogInitialized = true;
    }
  }

  function wipeFogAt(nx: number, ny: number, radiusFrac: number, strength: number): void {
    if (!fogCtx || fogW <= 0 || fogH <= 0) return;
    const fx = nx * fogW;
    const fy = ny * fogH;
    const fr = Math.min(fogW, fogH) * radiusFrac;
    fogCtx.save();
    fogCtx.globalCompositeOperation = 'destination-out';
    const g = fogCtx.createRadialGradient(fx, fy, fr * 0.12, fx, fy, fr);
    g.addColorStop(0, `rgba(0,0,0,${clamp(strength, 0, 1).toFixed(3)})`);
    g.addColorStop(0.62, `rgba(0,0,0,${(clamp(strength, 0, 1) * 0.48).toFixed(3)})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    fogCtx.fillStyle = g;
    fogCtx.beginPath();
    fogCtx.arc(fx, fy, fr, 0, Math.PI * 2);
    fogCtx.fill();
    fogCtx.restore();
  }

  function triggerFlash(flashIdx: number, anchorX: number, anchorY: number): void {
    if (flashes.length === 0) return;
    const spec = flashes[wrapPos(flashIdx, flashes.length)];
    activeFlash = {
      flash: spec,
      startedAt: lastElapsed,
      duration: 2.85,
      anchorX,
      anchorY,
    };
    callbacks.onTriggerFlash(spec);
    callbacks.onAudioHint('flash', 0.9);
  }

  return {
    id: 'c2_mist_windowpanes',
    reset(): void {
      camX = WORLD_W * 0.5;
      camY = WORLD_H * 0.5;
      velX = 0;
      velY = 0;
      dragging = false;
      dragAccum = 0;
      hoveredKey = '';
      activeFlash = null;
      fogInitialized = false;
      for (const n of nodes) {
        n.cleared = n.kind === 'persona' && n.index === 0 ? 0.34 : 0.12;
        n.cooldownUntil = 0;
      }
    },
    onWheel(deltaX: number, deltaY: number): void {
      velX = clamp(velX + deltaX * 1.25, -560, 560);
      velY = clamp(velY + deltaY * 1.25, -560, 560);
    },
    onPointerDown(nx: number, ny: number): void {
      dragging = true;
      lastNx = nx;
      lastNy = ny;
      downNx = nx;
      downNy = ny;
      dragAccum = 0;
      wipeFogAt(nx, ny, 0.18, 0.65);
    },
    onPointerMove(nx: number, ny: number, _dx: number, _dy: number, down: boolean): void {
      const moveD = Math.hypot(nx - lastNx, ny - lastNy);
      if (moveD > 0.002) {
        // Wiping happens fluidly on hover move AND stronger on drag!
        wipeFogAt(nx, ny, down ? 0.19 : 0.15, down ? 0.45 : 0.34);
        if (lastElapsed - lastWipeSoundAt > 0.38 && moveD > 0.009) {
          callbacks.onAudioHint('wipe', down ? 0.5 : 0.3);
          lastWipeSoundAt = lastElapsed;
        }
      }
      if (down || dragging) {
        const dnx = nx - lastNx;
        const dny = ny - lastNy;
        camX = wrapPos(camX - dnx * lastWidth * 0.72, WORLD_W);
        camY = wrapPos(camY - dny * lastHeight * 0.72, WORLD_H);
        velX = clamp(-dnx * lastWidth * 7.5, -540, 540);
        velY = clamp(-dny * lastHeight * 7.5, -540, 540);
        dragAccum += Math.hypot(dnx, dny);
      }
      lastNx = nx;
      lastNy = ny;
    },
    onPointerUp(nx: number, ny: number): void {
      const wasClick = dragAccum < 0.036 && Math.hypot(nx - downNx, ny - downNy) < 0.036;
      dragging = false;
      if (!wasClick) return;
      const px = nx * lastWidth;
      const py = ny * lastHeight;
      for (const ht of hitTargets) {
        if (Math.abs(px - ht.cx) <= ht.rx && Math.abs(py - ht.cy) <= ht.ry) {
          const node = nodes[ht.nodeIndex];
          if (ht.kind === 'persona') {
            const p = personas[ht.index];
            if (p) {
              if (node) node.cleared = 1;
              wipeFogAt(nx, ny, 0.24, 0.85);
              callbacks.onAudioHint('lock', 0.85);
              callbacks.onOpenPersona(p);
              return;
            }
          } else if (node) {
            node.cleared = 0.2;
            node.cooldownUntil = lastElapsed + 4.8;
            wipeFogAt(nx, ny, 0.2, 0.85);
            triggerFlash(node.index, nx, ny);
            return;
          }
        }
      }
    },
    triggerExternalFlash(): void {
      wipeFogAt(0.5, 0.47, 0.22, 0.72);
      triggerFlash(externalFlashIdx++, 0.5, 0.47);
    },
    render(
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      dtSec: number,
      elapsedSec: number,
      input: DreamWorldInputState
    ): void {
      const dt = clamp(dtSec, 0.001, 0.08);
      lastWidth = width;
      lastHeight = height;
      lastElapsed = elapsedSec;
      hitTargets.length = 0;

      const tuning = getTuning(input);
      const theme = getTheme(tuning.cloudPalette);
      const stamps = getCloudStamps(tuning.cloudPalette);
      const warmth = getWarmth(input);
      const bleed = getBleed(input);
      const ov = getOverseer(input);

      ensureFogBuffer(width, height, theme);

      if (!dragging) {
        camX = wrapPos(camX + (velX + 3.8 * (1 - ov * 0.85)) * dt, WORLD_W);
        camY = wrapPos(camY + velY * dt, WORLD_H);
        velX *= Math.exp(-3.8 * dt);
        velY *= Math.exp(-3.8 * dt);
      }

      const px = input.pointerX * width;
      const py = input.pointerY * height;
      const minDim = Math.min(width, height);
      const surfaceBoxes: OverseerBracketBox[] = [];

      // Slowly re-condense mist over ~9 seconds (gentle organic return of fog!)
      if (fogCtx && fogW > 0 && fogH > 0) {
        const mistCol = mixRgb(ASH_DARK, mixRgb(theme.cloudMid, theme.mistCool, 0.42), 0.35 + warmth * 0.65);
        fogCtx.save();
        fogCtx.globalCompositeOperation = 'source-over';
        fogCtx.fillStyle = rgba(mistCol, clamp(dt * 0.088, 0.001, 0.025));
        fogCtx.fillRect(0, 0, fogW, fogH);
        fogCtx.restore();
      }

      // 1. Deep Twilight Mist Base
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, rgba(mixRgb(ASH_DARK, theme.voidTop, 0.4 + warmth * 0.6), 1));
      bgGrad.addColorStop(0.55, rgba(mixRgb({ r: 22, g: 26, b: 33 }, theme.voidMid, 0.4 + warmth * 0.6), 1));
      bgGrad.addColorStop(1, rgba(mixRgb({ r: 9, g: 11, b: 15 }, theme.voidBot, 0.4 + warmth * 0.6), 1));
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Rolling Deep Cloud Veil Behind the Suspended Glass Surfaces
      if (stamps) {
        for (const c of backClouds) {
          const relX = wrapDelta(wrapPos(c.wx + elapsedSec * c.driftVx, WORLD_W) - camX * c.depth, WORLD_W);
          const relY = wrapDelta(c.wy - camY * c.depth, WORLD_H);
          const sx = width * 0.5 + relX;
          const sy = height * 0.5 + relY;
          if (sx + c.radius < -40 || sx - c.radius > width + 40 || sy + c.radius < -40 || sy - c.radius > height + 40) {
            continue;
          }
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(c.rot + elapsedSec * c.rotSpeed);
          ctx.globalAlpha = c.warm ? 0.24 * warmth : 0.42;
          ctx.drawImage(c.warm ? stamps.warm : stamps.deep, -c.radius, -c.radius, c.radius * 2, c.radius * 2);
          ctx.restore();
        }
      }

      let nextHoverKey = '';
      let nextStatus = '';

      // 3. Suspended Borderless Wet-Glass Memory Surfaces (behind the live condensation layer)
      const paneW = clamp(width * 0.32, 230, 395);
      const paneH = paneW * 0.64;

      for (let ni = 0; ni < nodes.length; ni++) {
        const node = nodes[ni];
        const relX = wrapDelta(node.wx - camX, WORLD_W);
        const relY = wrapDelta(node.wy - camY, WORLD_H);
        const sx = width * 0.5 + relX + Math.sin(elapsedSec * 0.3 + node.phase) * 7;
        const sy = height * 0.48 + relY + Math.cos(elapsedSec * 0.25 + node.phase) * 5;

        const radX = node.kind === 'persona' ? paneW * 0.46 : clamp(minDim * 0.11, 44, 72);
        const radY = node.kind === 'persona' ? paneH * 0.46 : radX * 0.85;
        if (sx + radX * 2 < 0 || sx - radX * 2 > width || sy + radY * 2 < 0 || sy - radY * 2 > height) {
          continue;
        }

        const pointerDist = input.pointerActive ? Math.hypot(px - sx, py - sy) : 9999;
        const isHover = input.pointerActive && pointerDist < radX * 1.15;

        // Moving/lingering warms & clears local condensation over this surface
        if (isHover) {
          node.cleared = clamp(node.cleared + dt * 0.92, 0, 1);
          if (node.kind === 'persona') {
            const p = personas[node.index];
            if (p) {
              nextHoverKey = `p:${p.id}`;
              nextStatus = `Wipe mist & click wet-glass surface · ${p.roomLabel}`;
            }
          } else {
            const fl = flashes[node.index];
            if (fl) {
              nextHoverKey = `f:${fl.id}`;
              nextStatus = `Wipe condensation to unveil flash · ${fl.title}`;
              if (node.cleared >= 0.82 && elapsedSec >= node.cooldownUntil) {
                node.cooldownUntil = elapsedSec + 5.0;
                node.cleared = 0.18;
                triggerFlash(node.index, sx / width, sy / height);
              }
            }
          }
        } else {
          // Condensation softly creeps back over ~9 seconds
          node.cleared = lerp(node.cleared, node.kind === 'persona' ? 0.14 : 0.08, Math.min(1, dt * 0.12));
        }

        if (node.kind === 'persona') {
          const persona = personas[node.index];
          if (!persona) continue;
          const accent = mixRgb(ASH_COOL, mixRgb(hexToRgb(persona.accentColor), theme.warmGlow, 0.35), 0.25 + warmth * 0.75);
          const cl = node.cleared;

          // Warm interior lamp glow bleeding through the steamed surface
          const glowR = paneW * 0.68;
          const gg = ctx.createRadialGradient(sx, sy, glowR * 0.08, sx, sy, glowR);
          gg.addColorStop(0, rgba(accent, (0.24 + cl * 0.3) * (0.4 + warmth * 0.6)));
          gg.addColorStop(0.58, rgba(accent, 0.08 * (0.4 + warmth * 0.6)));
          gg.addColorStop(1, rgba(accent, 0));
          ctx.fillStyle = gg;
          ctx.beginPath();
          ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
          ctx.fill();

          const img = getReadyImage(assets, persona.imageKey);
          surfaceBuf.drawCloudFeathered(
            ctx,
            img,
            persona.accentColor,
            sx,
            sy,
            paneW,
            paneH,
            0.34 + cl * 0.64,
            warmth,
            clamp(0.85 - cl * 0.78, 0.06, 0.88),
            elapsedSec + node.phase,
            ni + 4.1
          );

          surfaceBoxes.push({
            x: sx - paneW * 0.38,
            y: sy - paneH * 0.38,
            w: paneW * 0.76,
            h: paneH * 0.76,
            code: `PANE-0${node.index + 1}`,
          });

          hitTargets.push({
            kind: 'persona',
            index: node.index,
            nodeIndex: ni,
            cx: sx,
            cy: sy,
            rx: paneW * 0.44,
            ry: paneH * 0.44,
          });
        } else {
          const fl = flashes[node.index];
          if (!fl) continue;
          const fCol = mixRgb(ASH_COOL, mixRgb(hexToRgb(fl.accentColor || '#ebb062'), theme.warmGlow, 0.35), 0.3 + warmth * 0.7);
          const cl = node.cleared;
          const fg = ctx.createRadialGradient(sx, sy, 4, sx, sy, radX * 1.45);
          fg.addColorStop(0, rgba(fCol, (0.28 + cl * 0.38) * (0.5 + warmth * 0.5)));
          fg.addColorStop(1, rgba(fCol, 0));
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(sx, sy, radX * 1.45, 0, Math.PI * 2);
          ctx.fill();

          const fImg = getReadyImage(assets, fl.imageKey);
          if (fImg) {
            surfaceBuf.drawCloudFeathered(
              ctx,
              fImg,
              fl.accentColor,
              sx,
              sy,
              radX * 2.1,
              radY * 2.1,
              0.24 + cl * 0.66,
              warmth,
              clamp(0.82 - cl * 0.68, 0.14, 0.85),
              elapsedSec + node.phase,
              ni + 9.2
            );
          }

          hitTargets.push({
            kind: 'flash',
            index: node.index,
            nodeIndex: ni,
            cx: sx,
            cy: sy,
            rx: radX * 1.15,
            ry: radY * 1.15,
          });
        }
      }

      // 4. Composite Live Offscreen Condensation Wipe Layer Over the Glass Surfaces
      if (fogCanvas && fogW > 0 && fogH > 0) {
        ctx.save();
        ctx.globalAlpha = 0.74 + (1 - warmth) * 0.14;
        ctx.drawImage(fogCanvas, 0, 0, width, height);
        ctx.restore();
      }

      // 5. Subtle Drifting Wet Glass Beads & Rain Rivulets (freeze into quiet needles under Overseer)
      ctx.save();
      const beadCol = mixRgb(OVERSEER_ICE, theme.warmCream, warmth * 0.65);
      for (const b of rainBeads) {
        const freezeFactor = 1 - ov * 0.92;
        const vy = wrapPos(b.v + elapsedSec * b.speed * freezeFactor, 1);
        const bx = b.u * width + Math.sin(vy * 18 + b.wobble) * 2.5 * freezeFactor;
        const by = vy * height;

        // Delicate rivulet trail behind bead
        ctx.strokeStyle = rgba(beadCol, 0.09 + (1 - ov) * 0.05);
        ctx.lineWidth = Math.max(0.7, b.size * 0.45);
        ctx.beginPath();
        ctx.moveTo(bx, by - b.size * (5 + ov * 10));
        ctx.lineTo(bx, by);
        ctx.stroke();

        // Glistening bead drop
        ctx.fillStyle = rgba(beadCol, 0.24 + warmth * 0.12);
        ctx.beginPath();
        ctx.ellipse(bx, by, b.size * 0.72, b.size * (1.05 + ov * 0.9), 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 6. Floating Surface Labels (rendered softly ABOVE the condensation fog so cleared rooms stay crisp)
      for (let ni = 0; ni < nodes.length; ni++) {
        const node = nodes[ni];
        const relX = wrapDelta(node.wx - camX, WORLD_W);
        const relY = wrapDelta(node.wy - camY, WORLD_H);
        const sx = width * 0.5 + relX + Math.sin(elapsedSec * 0.3 + node.phase) * 7;
        const sy = height * 0.48 + relY + Math.cos(elapsedSec * 0.25 + node.phase) * 5;
        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) continue;

        if (node.kind === 'persona') {
          const persona = personas[node.index];
          if (!persona) continue;
          const cl = node.cleared;
          if (cl < 0.22) continue;
          const accent = mixRgb(ASH_COOL, mixRgb(hexToRgb(persona.accentColor), theme.warmGlow, 0.35), 0.25 + warmth * 0.75);
          const labelY = clamp(sy + paneH * 0.42, 92, height - 122);
          ctx.save();
          ctx.textAlign = 'center';
          ctx.fillStyle = rgba(theme.warmCream, clamp((cl - 0.15) * 1.15, 0, 0.95));
          ctx.font = `${Math.round(clamp(minDim * 0.023, 12, 16))}px Georgia, "Times New Roman", serif`;
          ctx.fillText(persona.roomLabel, sx, labelY);

          ctx.fillStyle = rgba(accent, clamp((cl - 0.15) * 1.05, 0, 0.9));
          ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText(
            cl > 0.52 ? 'CLICK CLEARED SURFACE TO ENTER' : `${persona.tagLabel} · WIPE MIST`,
            sx,
            labelY + 15
          );
          ctx.restore();
        } else if (node.cleared > 0.25) {
          const fl = flashes[node.index];
          if (!fl) continue;
          const rad = clamp(minDim * 0.1, 40, 62);
          ctx.save();
          ctx.strokeStyle = rgba(theme.warmCream, clamp(node.cleared * 0.78, 0, 0.85));
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(sx, sy, rad * 0.78, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * clamp(node.cleared / 0.82, 0, 1));
          ctx.stroke();
          ctx.restore();
        }
      }

      // Soft wisps floating in front of glass
      if (stamps) {
        for (let i = 0; i < 6; i++) {
          const wx = wrapPos(i * 290 + elapsedSec * (11 + i * 2) - camX * 1.15, WORLD_W) - WORLD_W * 0.5 + width * 0.5;
          const wy = height * (0.18 + (i % 3) * 0.3) + Math.sin(elapsedSec * 0.4 + i) * 24;
          ctx.save();
          ctx.translate(wx, wy);
          ctx.globalAlpha = 0.22;
          ctx.drawImage(stamps.wisp, -180, -140, 360, 280);
          ctx.restore();
        }
      }

      drawHumanityAshAndContours(ctx, width, height, warmth, elapsedSec, 7.2);
      drawAnomalyCrackBleed(ctx, width, height, bleed, elapsedSec, cracks);

      drawTunedOverseerIntrusion(
        ctx,
        width,
        height,
        dt,
        elapsedSec,
        ov,
        tuning.overseerStyle,
        ovState,
        callbacks,
        surfaceBoxes
      );

      activeFlash = drawTunedMemoryFlash(
        ctx,
        width,
        height,
        assets,
        surfaceBuf,
        activeFlash,
        elapsedSec,
        warmth,
        theme,
        tuning.flashStyle
      );

      if (nextHoverKey !== hoveredKey) {
        hoveredKey = nextHoverKey;
        if (hoveredKey && elapsedSec - lastHoverSoundAt > 0.22) {
          callbacks.onAudioHint('hover', 0.35);
          lastHoverSoundAt = elapsedSec;
        }
        callbacks.onStatusUpdate?.(
          nextStatus || 'Sweep pointer to wipe warm clearings through condensation · drag to drift across glass mist'
        );
      }
    },
    dispose(): void {
      hitTargets.length = 0;
      activeFlash = null;
      fogCanvas = null;
      fogCtx = null;
      surfaceBuf.dispose();
    },
  };
}

// ---------------------------------------------------------------------------
// Concept C3: c3_vapor_curtains — Silken Vapor Curtains & Eerie Silhouettes
// ---------------------------------------------------------------------------

interface VaporCurtain {
  worldX: number;
  depth: number; // 0.45..1.4
  widthFrac: number;
  slant: number;
  waveFreq: number;
  waveAmp: number;
  phase: number;
  warmBias: number;
}

interface EerieSilhouetteGhost {
  worldX: number;
  yFrac: number;
  depth: number;
  kind: 'chair' | 'kettle' | 'window_shaft' | 'figure_shoulder';
  phase: number;
}

function createVaporCurtainsWorld(
  assets: DreamAssetBank,
  personas: DreamPersonaPreview[],
  flashes: MemoryFlashSpec[],
  callbacks: DreamWorldCallbacks
): DreamWorldInstance {
  const WORLD_SPAN = 4.0;
  const rand = mulberry32(8301);
  const cracks = buildCrackBranches(8302, 14);
  const surfaceBuf = new FeatheredSurfaceBuffer();

  const curtains: VaporCurtain[] = Array.from({ length: 14 }, (_, i) => {
    const layer = i < 5 ? 0 : i < 10 ? 1 : 2;
    const depth = layer === 0 ? 0.46 + rand() * 0.14 : layer === 1 ? 0.85 + rand() * 0.18 : 1.24 + rand() * 0.18;
    return {
      worldX: (i / 14) * WORLD_SPAN + rand() * 0.16,
      depth,
      widthFrac: layer === 0 ? 0.24 + rand() * 0.1 : layer === 1 ? 0.18 + rand() * 0.09 : 0.15 + rand() * 0.08,
      slant: (rand() - 0.5) * 0.18,
      waveFreq: 1.6 + rand() * 1.4,
      waveAmp: 18 + rand() * 26,
      phase: rand() * Math.PI * 2,
      warmBias: rand(),
    };
  });

  const silhouettes: EerieSilhouetteGhost[] = [
    { worldX: 0.34, yFrac: 0.52, depth: 0.78, kind: 'chair', phase: 0.4 },
    { worldX: 1.28, yFrac: 0.46, depth: 0.72, kind: 'kettle', phase: 1.7 },
    { worldX: 2.38, yFrac: 0.44, depth: 0.76, kind: 'window_shaft', phase: 2.9 },
    { worldX: 3.32, yFrac: 0.5, depth: 0.8, kind: 'figure_shoulder', phase: 4.1 },
    { worldX: 0.74, yFrac: 0.45, depth: 0.68, kind: 'window_shaft', phase: 5.2 },
    { worldX: 2.78, yFrac: 0.54, depth: 0.74, kind: 'chair', phase: 3.4 },
  ];

  const personaCount = Math.max(1, personas.length);
  const flashSlots = Array.from({ length: Math.min(6, Math.max(1, flashes.length)) }, (_, i) => ({
    worldX: wrapPos((i + 0.5) * (WORLD_SPAN / Math.min(6, Math.max(1, flashes.length))), WORLD_SPAN),
    yFrac: i % 2 === 0 ? 0.42 : 0.56,
    flashIndex: flashes.length > 0 ? i % flashes.length : 0,
    dwell: 0,
    cooldownUntil: 0,
    phase: rand() * Math.PI * 2,
  }));

  let scrollX = 0.04;
  let scrollVel = 0;
  let windBend = 0;
  let dragging = false;
  let lastNx = 0.5;
  let downNx = 0.5;
  let downNy = 0.5;
  let dragAccum = 0;
  let lastWidth = 1280;
  let lastHeight = 720;
  let lastElapsed = 0;
  let hoveredKey = '';
  let lastHoverSoundAt = -10;
  let externalFlashIdx = 0;
  let activeFlash: ActiveFlashOverlay | null = null;
  const ovState: OverseerState = { caliperX: 0.25, caliperDir: 1, lastPingAt: -10 };
  const hitTargets: CloudHitTarget[] = [];

  function triggerFlash(flashIdx: number, anchorX: number, anchorY: number): void {
    if (flashes.length === 0) return;
    const spec = flashes[wrapPos(flashIdx, flashes.length)];
    activeFlash = {
      flash: spec,
      startedAt: lastElapsed,
      duration: 2.85,
      anchorX,
      anchorY,
    };
    callbacks.onTriggerFlash(spec);
    callbacks.onAudioHint('flash', 0.9);
  }

  function drawSilhouetteGhost(
    ctx: CanvasRenderingContext2D,
    s: EerieSilhouetteGhost,
    sx: number,
    sy: number,
    minDim: number,
    theme: CloudPaletteTheme,
    warmth: number,
    elapsed: number,
    reveal: number
  ): void {
    if (reveal <= 0.04) return;
    const col = mixRgb(ASH_COOL, theme.warmCream, warmth * 0.65);
    const sz = clamp(minDim * 0.14, 52, 92);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.strokeStyle = rgba(col, reveal * 0.24);
    ctx.fillStyle = rgba(theme.voidTop, reveal * 0.34);
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';

    if (s.kind === 'chair') {
      ctx.beginPath();
      ctx.moveTo(-sz * 0.32, -sz * 0.65);
      ctx.lineTo(-sz * 0.26, sz * 0.55);
      ctx.moveTo(-sz * 0.28, sz * 0.05);
      ctx.lineTo(sz * 0.34, sz * 0.08);
      ctx.lineTo(sz * 0.3, sz * 0.56);
      ctx.stroke();
    } else if (s.kind === 'kettle') {
      ctx.beginPath();
      ctx.arc(0, sz * 0.18, sz * 0.28, Math.PI, Math.PI * 2);
      ctx.lineTo(sz * 0.34, sz * 0.42);
      ctx.lineTo(-sz * 0.34, sz * 0.42);
      ctx.closePath();
      ctx.stroke();
      // Rising steam wisp
      const drift = Math.sin(elapsed * 1.2 + s.phase) * 8;
      ctx.beginPath();
      ctx.moveTo(sz * 0.26, sz * 0.06);
      ctx.quadraticCurveTo(sz * 0.42 + drift, -sz * 0.26, sz * 0.22 - drift * 0.5, -sz * 0.64);
      ctx.stroke();
    } else if (s.kind === 'window_shaft') {
      const shaft = ctx.createLinearGradient(-sz * 0.4, -sz, sz * 0.5, sz);
      shaft.addColorStop(0, rgba(theme.warmGlow, reveal * 0.16 * warmth));
      shaft.addColorStop(1, rgba(theme.warmGlow, 0));
      ctx.fillStyle = shaft;
      ctx.beginPath();
      ctx.moveTo(-sz * 0.45, -sz * 1.1);
      ctx.lineTo(sz * 0.15, -sz * 1.1);
      ctx.lineTo(sz * 0.65, sz * 1.1);
      ctx.lineTo(-sz * 0.1, sz * 1.1);
      ctx.closePath();
      ctx.fill();
    } else {
      // Soft shoulder & downcast head silhouette contour
      ctx.beginPath();
      ctx.arc(0, -sz * 0.28, sz * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, sz * 0.34, sz * 0.38, sz * 0.46, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCurtainSlice(
    ctx: CanvasRenderingContext2D,
    c: VaporCurtain,
    width: number,
    height: number,
    theme: CloudPaletteTheme,
    warmth: number,
    elapsed: number,
    px: number,
    pointerActive: boolean,
    ov: number
  ): void {
    const rel = wrapDelta(c.worldX - scrollX * c.depth + elapsed * 0.012 * c.depth, WORLD_SPAN);
    if (Math.abs(rel) > 0.85) return;

    let baseX = width * 0.5 + rel * width;
    const cw = width * c.widthFrac;

    // Pointer parts nearby silken curtains cleanly aside!
    let partAlpha = 1;
    if (pointerActive && c.depth >= 0.78) {
      const dx = baseX - px;
      const partZone = width * 0.26;
      const adx = Math.abs(dx);
      if (adx < partZone) {
        const push = (1 - adx / partZone) * (1 - adx / partZone);
        const dir = dx >= 0 ? 1 : -1;
        baseX += dir * push * width * 0.11 * c.depth;
        partAlpha = 1 - push * (c.depth > 1.1 ? 0.58 : 0.36);
      }
    }

    const colBase = mixRgb(
      ASH_DARK,
      c.warmBias > 0.65 ? mixRgb(theme.cloudMid, theme.warmGlow, 0.28 * warmth) : theme.cloudMid,
      0.35 + warmth * 0.65
    );
    const colRim = mixRgb(ASH_COOL, c.warmBias > 0.65 ? theme.warmGlow : theme.mistCool, 0.35 + warmth * 0.65);

    const steps = 10;
    const leftPts: Array<{ x: number; y: number }> = [];
    const rightPts: Array<{ x: number; y: number }> = [];
    const bend = windBend * 48 * c.depth * (1 - ov * 0.7);

    for (let s = 0; s <= steps; s++) {
      const v = s / steps;
      const y = v * height;
      const sway =
        Math.sin(v * c.waveFreq * Math.PI + elapsed * 0.55 + c.phase) * c.waveAmp * (1 - ov * 0.65) +
        Math.sin(v * Math.PI) * bend +
        (v - 0.5) * height * c.slant;
      const taper = 0.78 + 0.32 * Math.sin(v * Math.PI);
      const halfW = cw * 0.5 * taper;
      leftPts.push({ x: baseX + sway - halfW, y });
      rightPts.push({ x: baseX + sway + halfW, y });
    }

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(leftPts[0].x, leftPts[0].y);
    for (let s = 1; s <= steps; s++) ctx.lineTo(leftPts[s].x, leftPts[s].y);
    for (let s = steps; s >= 0; s--) ctx.lineTo(rightPts[s].x, rightPts[s].y);
    ctx.closePath();

    const grad = ctx.createLinearGradient(baseX - cw * 0.6, 0, baseX + cw * 0.6, 0);
    const alpha = (c.depth < 0.7 ? 0.34 : c.depth < 1.1 ? 0.42 : 0.36) * partAlpha;
    grad.addColorStop(0, rgba(colBase, 0));
    grad.addColorStop(0.28, rgba(colBase, alpha * 0.8));
    grad.addColorStop(0.52, rgba(colRim, alpha * 0.46));
    grad.addColorStop(0.76, rgba(colBase, alpha * 0.76));
    grad.addColorStop(1, rgba(colBase, 0));
    ctx.fillStyle = grad;
    ctx.fill();

    // Silken luminous central fold thread inside the vapor drape
    ctx.strokeStyle = rgba(colRim, alpha * 0.42);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const mx = (leftPts[s].x + rightPts[s].x) * 0.5;
      const my = leftPts[s].y;
      if (s === 0) ctx.moveTo(mx, my);
      else ctx.lineTo(mx, my);
    }
    ctx.stroke();
    ctx.restore();
  }

  return {
    id: 'c3_vapor_curtains',
    reset(): void {
      scrollX = 0.04;
      scrollVel = 0;
      windBend = 0;
      dragging = false;
      dragAccum = 0;
      hoveredKey = '';
      activeFlash = null;
      for (const fs of flashSlots) {
        fs.dwell = 0;
        fs.cooldownUntil = 0;
      }
    },
    onWheel(deltaX: number, deltaY: number): void {
      const imp = (Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY) * 0.00072;
      scrollVel = clamp(scrollVel + imp, -2.0, 2.0);
      windBend = clamp(windBend + imp * 0.9, -1.3, 1.3);
    },
    onPointerDown(nx: number, ny: number): void {
      dragging = true;
      lastNx = nx;
      downNx = nx;
      downNy = ny;
      dragAccum = 0;
    },
    onPointerMove(nx: number, ny: number, _dx: number, _dy: number, down: boolean): void {
      if (down || dragging) {
        const dnx = nx - lastNx;
        scrollX = wrapPos(scrollX - dnx * 1.08, WORLD_SPAN);
        scrollVel = clamp(-dnx * 14, -2.2, 2.2);
        windBend = clamp(windBend + dnx * 5.5, -1.4, 1.4);
        dragAccum += Math.abs(dnx) + Math.hypot(nx - downNx, ny - downNy) * 0.14;
      }
      lastNx = nx;
    },
    onPointerUp(nx: number, ny: number): void {
      const wasClick = dragAccum < 0.034 && Math.hypot(nx - downNx, ny - downNy) < 0.034;
      dragging = false;
      if (!wasClick) return;
      const px = nx * lastWidth;
      const py = ny * lastHeight;
      for (const ht of hitTargets) {
        if (Math.abs(px - ht.cx) <= ht.rx && Math.abs(py - ht.cy) <= ht.ry) {
          if (ht.kind === 'persona') {
            const p = personas[ht.index];
            if (p) {
              callbacks.onAudioHint('lock', 0.85);
              callbacks.onOpenPersona(p);
              return;
            }
          } else {
            const fs = flashSlots[ht.nodeIndex];
            if (fs) {
              fs.dwell = 0;
              fs.cooldownUntil = lastElapsed + 4.8;
              triggerFlash(fs.flashIndex, nx, ny);
              return;
            }
          }
        }
      }
    },
    triggerExternalFlash(): void {
      triggerFlash(externalFlashIdx++, 0.5, 0.47);
    },
    render(
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      dtSec: number,
      elapsedSec: number,
      input: DreamWorldInputState
    ): void {
      const dt = clamp(dtSec, 0.001, 0.08);
      lastWidth = width;
      lastHeight = height;
      lastElapsed = elapsedSec;
      hitTargets.length = 0;

      const tuning = getTuning(input);
      const theme = getTheme(tuning.cloudPalette);
      const stamps = getCloudStamps(tuning.cloudPalette);
      const warmth = getWarmth(input);
      const bleed = getBleed(input);
      const ov = getOverseer(input);

      if (!dragging) {
        scrollX = wrapPos(scrollX + (scrollVel + 0.009 * (1 - ov * 0.85)) * dt, WORLD_SPAN);
        scrollVel *= Math.exp(-3.4 * dt);
        windBend *= Math.exp(-2.2 * dt);
      }

      const px = input.pointerX * width;
      const py = input.pointerY * height;
      const minDim = Math.min(width, height);
      const surfaceBoxes: OverseerBracketBox[] = [];

      // 1. Deep Dark Linen Twilight Chamber Base
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, rgba(mixRgb(ASH_DARK, theme.voidTop, 0.35 + warmth * 0.65), 1));
      bgGrad.addColorStop(0.54, rgba(mixRgb({ r: 22, g: 26, b: 33 }, theme.voidMid, 0.35 + warmth * 0.65), 1));
      bgGrad.addColorStop(1, rgba(mixRgb({ r: 8, g: 10, b: 14 }, theme.voidBot, 0.35 + warmth * 0.65), 1));
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const linen = getLinenPattern(ctx);
      if (linen) {
        ctx.save();
        ctx.globalAlpha = 0.52;
        ctx.fillStyle = linen;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      // Soft ambient rolling cloud floor mist
      if (stamps) {
        for (let i = 0; i < 6; i++) {
          const rx = width * ((i + 0.3) / 6) + Math.sin(elapsedSec * 0.25 + i * 1.4) * 55;
          ctx.save();
          ctx.globalAlpha = 0.3;
          ctx.drawImage(stamps.deep, rx - 210, height * 0.55 - 150, 420, 340);
          ctx.restore();
        }
      }

      // 2. Back Vapor Curtains (0.45..0.7)
      for (const c of curtains) {
        if (c.depth < 0.72) drawCurtainSlice(ctx, c, width, height, theme, warmth, elapsedSec, px, input.pointerActive, ov);
      }

      // 3. Eerie Half-Formed Silhouettes Drifting Between the Curtains
      for (const s of silhouettes) {
        const rel = wrapDelta(s.worldX - scrollX * s.depth, WORLD_SPAN);
        if (Math.abs(rel) > 0.75) continue;
        const sx = width * 0.5 + rel * width;
        const sy = s.yFrac * height + Math.sin(elapsedSec * 0.5 + s.phase) * 8;
        const prox = input.pointerActive ? clamp(1 - Math.abs(px - sx) / (width * 0.28), 0, 1) : 0.35;
        const pulse = 0.45 + 0.55 * Math.sin(elapsedSec * 0.65 + s.phase);
        drawSilhouetteGhost(ctx, s, sx, sy, minDim, theme, warmth, elapsedSec, (0.28 + prox * 0.65) * pulse);
      }

      let nextHoverKey = '';
      let nextStatus = '';

      // 4. Midground Persona Memory Alcoves Waiting Behind the Parting Silken Veils
      const alcW = clamp(width * 0.29, 210, 355);
      const alcH = clamp(height * 0.52, 185, 330);

      for (let i = 0; i < personaCount; i++) {
        const persona = personas[i];
        if (!persona) continue;
        const rel = wrapDelta(i * (WORLD_SPAN / personaCount) - scrollX, WORLD_SPAN);
        if (Math.abs(rel) > 0.9) continue;

        const sx = width * 0.5 + rel * width;
        const sy = height * 0.48;
        const centerFocus = clamp(1 - Math.abs(rel) * 1.45, 0, 1);
        const pointerFocus = input.pointerActive ? clamp(1 - Math.hypot(px - sx, py - sy) / (alcW * 0.9), 0, 1) : 0;
        const reveal = clamp(0.28 + centerFocus * 0.52 + pointerFocus * 0.45, 0.2, 1);
        const isHover = input.pointerActive && Math.abs(px - sx) < alcW * 0.44 && Math.abs(py - sy) < alcH * 0.46;

        if (isHover) {
          nextHoverKey = `p:${persona.id}`;
          nextStatus = `Click parted veil alcove · ${persona.roomLabel}`;
        }

        const accent = mixRgb(ASH_COOL, mixRgb(hexToRgb(persona.accentColor), theme.warmGlow, 0.35), 0.25 + warmth * 0.75);

        // Tall luminous aura behind the veil opening
        const glow = ctx.createRadialGradient(sx, sy, alcW * 0.08, sx, sy, alcH * 0.82);
        glow.addColorStop(0, rgba(accent, (0.24 + reveal * 0.28) * (0.4 + warmth * 0.6)));
        glow.addColorStop(1, rgba(accent, 0));
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, alcH * 0.82, 0, Math.PI * 2);
        ctx.fill();

        const img = getReadyImage(assets, persona.imageKey);
        surfaceBuf.drawCloudFeathered(
          ctx,
          img,
          persona.accentColor,
          sx,
          sy,
          alcW,
          alcH,
          0.26 + reveal * 0.7,
          warmth,
          clamp(0.88 - reveal * 0.75, 0.08, 0.88),
          elapsedSec + i * 1.3,
          i + 7.2
        );

        surfaceBoxes.push({
          x: sx - alcW * 0.38,
          y: sy - alcH * 0.4,
          w: alcW * 0.76,
          h: alcH * 0.8,
          code: `VEIL-0${i + 1}`,
        });

        hitTargets.push({
          kind: 'persona',
          index: i,
          nodeIndex: i,
          cx: sx,
          cy: sy,
          rx: alcW * 0.44,
          ry: alcH * 0.46,
        });
      }

      // 5. Mid & Foreground Silken Vapor Curtains (0.72..1.45) Parting Around Gaze
      for (const c of curtains) {
        if (c.depth >= 0.72 && c.depth < 1.15) {
          drawCurtainSlice(ctx, c, width, height, theme, warmth, elapsedSec, px, input.pointerActive, ov);
        }
      }

      // 6. Luminous Seam Memory Flash Echoes Between Curtains
      const seamR = clamp(minDim * 0.085, 34, 54);
      for (let fi = 0; fi < flashSlots.length; fi++) {
        const fs = flashSlots[fi];
        const flashSpec = flashes[fs.flashIndex];
        if (!flashSpec) continue;

        const rel = wrapDelta(fs.worldX - scrollX, WORLD_SPAN);
        if (Math.abs(rel) > 0.85) continue;

        const sx = width * 0.5 + rel * width;
        const sy = fs.yFrac * height + Math.sin(elapsedSec * 0.65 + fs.phase) * 9;
        const isHover = input.pointerActive && Math.hypot(px - sx, py - sy) < seamR * 1.25;

        if (isHover && !dragging) {
          nextHoverKey = `f:${flashSpec.id}`;
          nextStatus = `Linger or click parted curtain seam · ${flashSpec.title}`;
          if (elapsedSec >= fs.cooldownUntil) {
            fs.dwell = clamp(fs.dwell + dt * 1.38, 0, 1);
            if (fs.dwell >= 1) {
              fs.dwell = 0;
              fs.cooldownUntil = elapsedSec + 4.8;
              triggerFlash(fs.flashIndex, sx / width, sy / height);
            }
          }
        } else {
          fs.dwell = Math.max(0, fs.dwell - dt * 0.72);
        }

        const fCol = mixRgb(ASH_COOL, mixRgb(hexToRgb(flashSpec.accentColor || '#ebb062'), theme.warmGlow, 0.35), 0.3 + warmth * 0.7);
        const pulse = 0.72 + 0.28 * Math.sin(elapsedSec * 2.0 + fs.phase);

        // Tall luminous vertical seam shimmer
        const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, seamR * 1.45);
        sg.addColorStop(0, rgba(fCol, (0.28 + fs.dwell * 0.34) * pulse));
        sg.addColorStop(1, rgba(fCol, 0));
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sx, sy, seamR * 1.45, 0, Math.PI * 2);
        ctx.fill();

        drawObjectSilhouette(
          ctx,
          mapFlashObjectKind(flashSpec.audioCue),
          sx,
          sy,
          seamR * 0.85,
          rgba(theme.warmCream, (0.34 + fs.dwell * 0.55) * pulse),
          1,
          elapsedSec
        );

        if (fs.dwell > 0.02) {
          ctx.save();
          ctx.strokeStyle = rgba(theme.warmCream, 0.9);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(sx, sy, seamR * 0.92, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * fs.dwell);
          ctx.stroke();
          ctx.restore();
        }

        hitTargets.push({
          kind: 'flash',
          index: fs.flashIndex,
          nodeIndex: fi,
          cx: sx,
          cy: sy,
          rx: seamR * 1.15,
          ry: seamR * 1.15,
        });
      }

      // Foreground silky billowing veils
      for (const c of curtains) {
        if (c.depth >= 1.15) {
          drawCurtainSlice(ctx, c, width, height, theme, warmth, elapsedSec, px, input.pointerActive, ov);
        }
      }

      // Clean floating room titles rendered above curtains for crystal legibility
      for (let i = 0; i < personaCount; i++) {
        const persona = personas[i];
        if (!persona) continue;
        const rel = wrapDelta(i * (WORLD_SPAN / personaCount) - scrollX, WORLD_SPAN);
        if (Math.abs(rel) > 0.65) continue;
        const sx = width * 0.5 + rel * width;
        const focus = clamp(1 - Math.abs(rel) * 1.65, 0, 1);
        if (focus < 0.22) continue;
        const accent = mixRgb(ASH_COOL, mixRgb(hexToRgb(persona.accentColor), theme.warmGlow, 0.35), 0.25 + warmth * 0.75);
        const labelY = clamp(height * 0.48 + alcH * 0.44, 96, height - 122);
        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = rgba(theme.warmCream, focus * 0.94);
        ctx.font = `${Math.round(clamp(minDim * 0.023, 12, 16))}px Georgia, "Times New Roman", serif`;
        ctx.fillText(persona.roomLabel, sx, labelY);
        ctx.fillStyle = rgba(accent, focus * 0.84);
        ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(
          hoveredKey === `p:${persona.id}` ? 'CLICK ALCOVE TO ENTER MEMORY' : persona.tagLabel,
          sx,
          labelY + 15
        );
        ctx.restore();
      }

      drawHumanityAshAndContours(ctx, width, height, warmth, elapsedSec, 8.3);
      drawAnomalyCrackBleed(ctx, width, height, bleed, elapsedSec, cracks);

      drawTunedOverseerIntrusion(
        ctx,
        width,
        height,
        dt,
        elapsedSec,
        ov,
        tuning.overseerStyle,
        ovState,
        callbacks,
        surfaceBoxes
      );

      activeFlash = drawTunedMemoryFlash(
        ctx,
        width,
        height,
        assets,
        surfaceBuf,
        activeFlash,
        elapsedSec,
        warmth,
        theme,
        tuning.flashStyle
      );

      if (nextHoverKey !== hoveredKey) {
        hoveredKey = nextHoverKey;
        if (hoveredKey && elapsedSec - lastHoverSoundAt > 0.22) {
          callbacks.onAudioHint('hover', 0.35);
          lastHoverSoundAt = elapsedSec;
        }
        callbacks.onStatusUpdate?.(
          nextStatus || 'Drag to bend air currents · part the hanging vapor curtains to surface hidden rooms'
        );
      }
    },
    dispose(): void {
      hitTargets.length = 0;
      activeFlash = null;
      surfaceBuf.dispose();
    },
  };
}

// ---------------------------------------------------------------------------
// Public Factory Export
// ---------------------------------------------------------------------------

export function createDreamWorldPartA(
  id: WorldPartAId,
  assets: DreamAssetBank,
  personas: DreamPersonaPreview[],
  flashes: MemoryFlashSpec[],
  callbacks: DreamWorldCallbacks
): DreamWorldInstance {
  switch (id) {
    case 'c1_cloud_surfaces':
      return createCloudSurfacesWorld(assets, personas, flashes, callbacks);
    case 'c2_mist_windowpanes':
      return createMistWindowpanesWorld(assets, personas, flashes, callbacks);
    case 'c3_vapor_curtains':
      return createVaporCurtainsWorld(assets, personas, flashes, callbacks);
  }
}
