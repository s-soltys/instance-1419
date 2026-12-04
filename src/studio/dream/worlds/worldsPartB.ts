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

export type WorldPartBId =
  | 'c4_submerged_surfaces'
  | 'c5_resonant_cloud';

// ---------------------------------------------------------------------------
// Typography, Palettes & Tuning Defaults (Zero Stars, Pure Cloud & Surfaces)
// ---------------------------------------------------------------------------

const FONT_SERIF = "'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif";
const FONT_MONO = "ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace";

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface CloudPaletteSpec {
  voidDeep: RGB;
  voidMid: RGB;
  cloudDeep: RGB;
  cloudMid: RGB;
  vaporLight: RGB;
  warmGlow: RGB;
  warmSecondary: RGB;
  paperText: RGB;
}

const PALETTES: Record<CloudPaletteId, CloudPaletteSpec> = {
  prussian_amber: {
    voidDeep: { r: 6, g: 10, b: 18 },
    voidMid: { r: 14, g: 24, b: 39 },
    cloudDeep: { r: 22, g: 40, b: 64 },
    cloudMid: { r: 41, g: 64, b: 92 },
    vaporLight: { r: 96, g: 122, b: 148 },
    warmGlow: { r: 235, g: 176, b: 98 },
    warmSecondary: { r: 188, g: 108, b: 58 },
    paperText: { r: 244, g: 228, b: 198 },
  },
  slate_ochre: {
    voidDeep: { r: 9, g: 13, b: 18 },
    voidMid: { r: 21, g: 29, b: 38 },
    cloudDeep: { r: 44, g: 58, b: 72 },
    cloudMid: { r: 72, g: 88, b: 104 },
    vaporLight: { r: 130, g: 144, b: 156 },
    warmGlow: { r: 218, g: 192, b: 146 },
    warmSecondary: { r: 162, g: 136, b: 96 },
    paperText: { r: 236, g: 228, b: 212 },
  },
  velvet_candle: {
    voidDeep: { r: 12, g: 8, b: 7 },
    voidMid: { r: 27, g: 19, b: 15 },
    cloudDeep: { r: 54, g: 37, b: 29 },
    cloudMid: { r: 86, g: 58, b: 43 },
    vaporLight: { r: 142, g: 104, b: 80 },
    warmGlow: { r: 244, g: 184, b: 108 },
    warmSecondary: { r: 198, g: 106, b: 58 },
    paperText: { r: 248, g: 232, b: 204 },
  },
  twilight_indigo: {
    voidDeep: { r: 7, g: 8, b: 20 },
    voidMid: { r: 18, g: 21, b: 44 },
    cloudDeep: { r: 39, g: 44, b: 84 },
    cloudMid: { r: 66, g: 74, b: 118 },
    vaporLight: { r: 152, g: 168, b: 196 },
    warmGlow: { r: 216, g: 168, b: 112 },
    warmSecondary: { r: 134, g: 158, b: 194 },
    paperText: { r: 230, g: 236, b: 246 },
  },
};

const COL_ASH: RGB = { r: 158, g: 169, b: 181 };
const COL_ASH_DARK: RGB = { r: 34, g: 40, b: 48 };
const COL_CLINICAL: RGB = { r: 216, g: 236, b: 250 };

const DEFAULT_TUNING: DreamVisualTuning = {
  cloudPalette: 'prussian_amber',
  flashStyle: 'ghost_vignette',
  overseerStyle: 'vacuum_caliper',
  roomCadence: 'balanced_soft_6s',
  blurSoftness: 1.15,
};

// ---------------------------------------------------------------------------
// Math, Color & Normalization Helpers
// ---------------------------------------------------------------------------

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function wrapMod(v: number, span: number): number {
  if (span <= 0) return 0;
  const m = v % span;
  return m < 0 ? m + span : m;
}

function cyclicDelta(a: number, b: number, span: number): number {
  if (span <= 0) return 0;
  let d = wrapMod(a - b, span);
  if (d > span * 0.5) d -= span;
  return d;
}

function hash1(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function mixRgb(a: RGB, b: RGB, t: number): RGB {
  const k = clamp(t, 0, 1);
  return {
    r: Math.round(lerp(a.r, b.r, k)),
    g: Math.round(lerp(a.g, b.g, k)),
    b: Math.round(lerp(a.b, b.b, k)),
  };
}

function rgba(c: RGB, alpha: number): string {
  return `rgba(${c.r},${c.g},${c.b},${clamp(alpha, 0, 1).toFixed(3)})`;
}

function parseHexColor(hex: string, fallback: RGB): RGB {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return fallback;
  const num = parseInt(m[1], 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

interface NormalizedEnv {
  h01: number;
  ash: number;
  bleed01: number;
  overseer: number;
  px: number;
  py: number;
  pnx: number;
  pny: number;
  tuning: DreamVisualTuning;
  palette: CloudPaletteSpec;
  warmAccent: RGB;
  softMist: RGB;
  paperTone: RGB;
}

function normalizeEnv(
  input: DreamWorldInputState,
  width: number,
  height: number
): NormalizedEnv {
  const isPercentScale = input.humanity > 1.05;
  const h01 = clamp(isPercentScale ? input.humanity / 100 : input.humanity, 0, 1);
  const ash = 1 - smoothstep(0.15, 0.92, h01);
  const bleed01 = clamp(
    isPercentScale || input.anomalyBleed > 1.05
      ? input.anomalyBleed / 100
      : input.anomalyBleed,
    0,
    1
  );
  const rawOverseer = input.overseerIntensity > 1.05
    ? input.overseerIntensity / 100
    : input.overseerIntensity;
  const overseer = clamp(rawOverseer, 0, 1);

  const pnx = input.pointerX > 1.5 && width > 0 ? clamp(input.pointerX / width, 0, 1) : clamp(input.pointerX, 0, 1);
  const pny = input.pointerY > 1.5 && height > 0 ? clamp(input.pointerY / height, 0, 1) : clamp(input.pointerY, 0, 1);

  const tuning = input.tuning ?? DEFAULT_TUNING;
  const palette = PALETTES[tuning.cloudPalette] ?? PALETTES.prussian_amber;

  const warmAccent = mixRgb(mixRgb(palette.warmGlow, COL_ASH, ash * 0.85), COL_CLINICAL, overseer * 0.65);
  const softMist = mixRgb(mixRgb(palette.vaporLight, COL_ASH, ash * 0.72), COL_CLINICAL, overseer * 0.5);
  const paperTone = mixRgb(mixRgb(palette.paperText, COL_ASH, ash * 0.7), COL_CLINICAL, overseer * 0.55);

  return {
    h01,
    ash,
    bleed01,
    overseer,
    px: pnx * width,
    py: pny * height,
    pnx,
    pny,
    tuning,
    palette,
    warmAccent,
    softMist,
    paperTone,
  };
}

class AudioGate {
  private lastTimes = new Map<string, number>();

  emit(
    callbacks: DreamWorldCallbacks,
    kind: 'hover' | 'ripple' | 'wipe' | 'lock' | 'flash' | 'overseer_ping',
    elapsedSec: number,
    minGapSec: number,
    intensity = 0.6
  ): void {
    const prev = this.lastTimes.get(kind) ?? -999;
    if (elapsedSec - prev >= minGapSec) {
      this.lastTimes.set(kind, elapsedSec);
      callbacks.onAudioHint(kind, intensity);
    }
  }

  reset(): void {
    this.lastTimes.clear();
  }
}

class StatusGate {
  private lastText = '';

  update(callbacks: DreamWorldCallbacks, text: string): void {
    if (!callbacks.onStatusUpdate || text === this.lastText) return;
    this.lastText = text;
    callbacks.onStatusUpdate(text);
  }

  reset(): void {
    this.lastText = '';
  }
}

// ---------------------------------------------------------------------------
// Pre-Baked Organic Cloud & Linen Grain Caches (Palette-Reactive, 60fps)
// ---------------------------------------------------------------------------

interface CloudStampBank {
  paletteId: CloudPaletteId | null;
  deepCloud: HTMLCanvasElement | null;
  midVapor: HTMLCanvasElement | null;
  warmBloom: HTMLCanvasElement | null;
  ashCloud: HTMLCanvasElement | null;
  grainCanvas: HTMLCanvasElement | null;
  grainPattern: CanvasPattern | null;
  ensurePalette(paletteId: CloudPaletteId): void;
  dispose(): void;
}

function bakeCloudStamp(
  size: number,
  coreColor: RGB,
  midColor: RGB,
  edgeColor: RGB,
  coreAlpha: number,
  midAlpha: number,
  lobes: number,
  seed: number
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  const half = size * 0.5;
  for (let i = 0; i < lobes; i++) {
    const ang = (i / lobes) * Math.PI * 2 + hash1(seed + i * 3.7) * 0.9;
    const dist = hash1(seed + i * 7.1) * size * 0.16;
    const ox = half + Math.cos(ang) * dist;
    const oy = half + Math.sin(ang) * dist * 0.85;
    const rad = size * (0.24 + hash1(seed + i * 11.3) * 0.18);
    const g = ctx.createRadialGradient(ox, oy, rad * 0.06, ox, oy, rad);
    g.addColorStop(0, rgba(coreColor, coreAlpha));
    g.addColorStop(0.48, rgba(midColor, midAlpha));
    g.addColorStop(1, rgba(edgeColor, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(
      ox,
      oy,
      rad * (0.9 + hash1(seed + i * 5.1) * 0.35),
      rad * (0.68 + hash1(seed + i * 9.7) * 0.34),
      hash1(seed + i * 13.1) * Math.PI,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
  return c;
}

function createCloudStampBank(): CloudStampBank {
  let paletteId: CloudPaletteId | null = null;
  let deepCloud: HTMLCanvasElement | null = null;
  let midVapor: HTMLCanvasElement | null = null;
  let warmBloom: HTMLCanvasElement | null = null;
  let ashCloud: HTMLCanvasElement | null = null;
  let grainCanvas: HTMLCanvasElement | null = null;
  let grainPattern: CanvasPattern | null = null;

  if (typeof document !== 'undefined') {
    // Subtle isotropic linen/oil grain tile
    grainCanvas = document.createElement('canvas');
    grainCanvas.width = 128;
    grainCanvas.height = 128;
    const gctx = grainCanvas.getContext('2d');
    if (gctx) {
      const imgData = gctx.createImageData(128, 128);
      const data = imgData.data;
      for (let i = 0; i < 128 * 128; i++) {
        const n1 = hash1(i * 1.13 + 7.3);
        const n2 = hash1((i >> 1) * 2.71 + 19.1);
        const v = Math.floor((n1 * 0.65 + n2 * 0.35) * 255);
        const idx = i * 4;
        data[idx] = v;
        data[idx + 1] = Math.min(255, Math.floor(v * 0.97));
        data[idx + 2] = Math.floor(v * 0.91);
        data[idx + 3] = 24;
      }
      gctx.putImageData(imgData, 0, 0);
    }

    // Static silver-ash veil cloud stamp
    ashCloud = bakeCloudStamp(176, COL_ASH, COL_ASH_DARK, COL_ASH_DARK, 0.24, 0.12, 7, 301.4);
  }

  function releaseCanvas(c: HTMLCanvasElement | null): null {
    if (c) {
      c.width = 0;
      c.height = 0;
    }
    return null;
  }

  return {
    get paletteId() {
      return paletteId;
    },
    get deepCloud() {
      return deepCloud;
    },
    get midVapor() {
      return midVapor;
    },
    get warmBloom() {
      return warmBloom;
    },
    get ashCloud() {
      return ashCloud;
    },
    get grainCanvas() {
      return grainCanvas;
    },
    get grainPattern() {
      return grainPattern;
    },
    set grainPattern(p: CanvasPattern | null) {
      grainPattern = p;
    },
    ensurePalette(nextId: CloudPaletteId) {
      if (typeof document === 'undefined' || paletteId === nextId) return;
      const pal = PALETTES[nextId] ?? PALETTES.prussian_amber;
      deepCloud = releaseCanvas(deepCloud);
      midVapor = releaseCanvas(midVapor);
      warmBloom = releaseCanvas(warmBloom);

      deepCloud = bakeCloudStamp(192, pal.cloudDeep, pal.voidMid, pal.voidDeep, 0.42, 0.22, 7, 17.3);
      midVapor = bakeCloudStamp(192, pal.vaporLight, pal.cloudMid, pal.cloudDeep, 0.28, 0.15, 8, 63.9);
      warmBloom = bakeCloudStamp(168, pal.warmGlow, pal.warmSecondary, pal.warmSecondary, 0.34, 0.14, 6, 129.1);
      paletteId = nextId;
    },
    dispose() {
      deepCloud = releaseCanvas(deepCloud);
      midVapor = releaseCanvas(midVapor);
      warmBloom = releaseCanvas(warmBloom);
      ashCloud = releaseCanvas(ashCloud);
      grainCanvas = releaseCanvas(grainCanvas);
      grainPattern = null;
      paletteId = null;
    },
  };
}

function drawFilmGrain(
  ctx: CanvasRenderingContext2D,
  bank: CloudStampBank,
  width: number,
  height: number,
  alpha: number,
  elapsedSec: number
): void {
  if (!bank.grainCanvas || alpha <= 0.005) return;
  if (!bank.grainPattern) {
    bank.grainPattern = ctx.createPattern(bank.grainCanvas, 'repeat');
  }
  if (!bank.grainPattern) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 0.32);
  const ox = Math.floor(hash1(Math.floor(elapsedSec * 12)) * 96);
  const oy = Math.floor(hash1(Math.floor(elapsedSec * 12) + 43) * 96);
  ctx.translate(-ox, -oy);
  ctx.fillStyle = bank.grainPattern;
  ctx.fillRect(ox, oy, width + 128, height + 128);
  ctx.restore();
}

function getLoadedImage(assets: DreamAssetBank, key: string): HTMLImageElement | null {
  const img = assets.images[key];
  if (!img || !img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) {
    return null;
  }
  return img;
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  anchorX = 0.38,
  anchorY = 0.44
): void {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (iw <= 0 || ih <= 0 || dw <= 0 || dh <= 0) return;

  const targetAspect = dw / dh;
  const imgAspect = iw / ih;
  let sx = 0;
  let sy = 0;
  let sw = iw;
  let sh = ih;

  if (imgAspect > targetAspect) {
    sw = ih * targetAspect;
    sx = clamp((iw - sw) * anchorX, 0, iw - sw);
  } else {
    sh = iw / targetAspect;
    sy = clamp((ih - sh) * anchorY, 0, ih - sh);
  }

  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function drawImpastoFallback(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  accentHex: string,
  ash: number,
  seed: number
): void {
  const accent = mixRgb(parseHexColor(accentHex, PALETTES.prussian_amber.warmGlow), COL_ASH, ash * 0.8);
  const bgGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  bgGrad.addColorStop(0, rgba(mixRgb({ r: 30, g: 22, b: 18 }, { r: 20, g: 25, b: 32 }, ash), 0.95));
  bgGrad.addColorStop(0.5, rgba(mixRgb(accent, { r: 34, g: 40, b: 48 }, 0.6 + ash * 0.22), 0.9));
  bgGrad.addColorStop(1, 'rgba(10,13,20,0.96)');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(x, y, w, h);

  const cx = x + w * 0.44;
  const cy = y + h * 0.5;
  for (let i = 0; i < 6; i++) {
    const ox = (hash1(seed + i * 3.1) - 0.5) * w * 0.34;
    const oy = (hash1(seed + i * 5.7) - 0.5) * h * 0.34;
    ctx.fillStyle = rgba(accent, 0.14 + (i % 3) * 0.04);
    ctx.beginPath();
    ctx.ellipse(
      cx + ox,
      cy + oy,
      w * (0.14 + hash1(seed + i) * 0.14),
      h * 0.12,
      -0.3 + i * 0.25,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
}

function drawTextCentered(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  font: string,
  fillStyle: string
): void {
  ctx.save();
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = fillStyle;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawEdgeVignette(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  voidDeep: RGB,
  strength: number
): void {
  const cx = width * 0.5;
  const cy = height * 0.5;
  const outer = Math.hypot(cx, cy) * 1.04;
  const grad = ctx.createRadialGradient(cx, cy, outer * 0.32, cx, cy, outer);
  grad.addColorStop(0, rgba(voidDeep, 0));
  grad.addColorStop(0.7, rgba(voidDeep, strength * 0.42));
  grad.addColorStop(1, rgba(voidDeep, clamp(strength * 0.92, 0, 0.95)));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
}

/**
 * Candidate K flowing magnetic contour filaments at low Humanity (15-65%).
 * Organic topographic waves tracing remembered figures/surfaces — never rigid grids.
 */
function drawMagneticContourFilaments(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  ash: number,
  elapsedSec: number,
  seed: number,
  rings = 5
): void {
  if (ash <= 0.1) return;
  const intensity = smoothstep(0.1, 0.95, ash);
  ctx.save();
  ctx.lineWidth = 1.0;
  for (let r = 0; r < rings; r++) {
    const frac = 0.48 + (r / Math.max(1, rings - 1)) * 0.72;
    const alpha = intensity * (0.26 - r * 0.036);
    if (alpha <= 0.01) continue;
    ctx.strokeStyle = rgba(COL_ASH, alpha);
    ctx.beginPath();
    const steps = 38;
    for (let s = 0; s <= steps; s++) {
      const a = (s / steps) * Math.PI * 2;
      const wave =
        Math.sin(a * 3 + elapsedSec * 0.55 + seed + r * 1.2) * 0.09 +
        Math.cos(a * 5 - elapsedSec * 0.38 + seed * 1.7) * 0.05;
      const px = cx + Math.cos(a) * rx * frac * (1 + wave);
      const py = cy + Math.sin(a) * ry * frac * (1 - wave * 0.85);
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Subtle hairline recursive fissures bleeding softly from viewport edges as Anomaly Bleed rises.
 */
function drawAnomalyFissures(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  bleed01: number,
  ash: number,
  elapsedSec: number
): void {
  if (bleed01 <= 0.02) return;
  const reach = Math.min(width, height) * (0.1 + bleed01 * 0.26);
  const pulse = 0.85 + 0.15 * Math.sin(elapsedSec * 1.05);
  const strokeCol = mixRgb({ r: 224, g: 196, b: 148 }, COL_CLINICAL, 0.42 + ash * 0.38);

  ctx.save();
  ctx.strokeStyle = rgba(strokeCol, bleed01 * 0.32 * pulse);
  ctx.lineWidth = 0.85;

  const corners: Array<[number, number, number]> = [
    [0, 0, 0],
    [width, 0, Math.PI * 0.5],
    [width, height, Math.PI],
    [0, height, Math.PI * 1.5],
  ];

  for (let c = 0; c < corners.length; c++) {
    const [ox, oy, baseAngle] = corners[c];
    const arcCount = 2 + Math.floor(bleed01 * 3);
    for (let k = 1; k <= arcCount; k++) {
      const r = reach * (k / (arcCount + 0.35)) * (0.95 + 0.05 * Math.sin(elapsedSec * 0.55 + c + k));
      ctx.beginPath();
      ctx.arc(ox, oy, r, baseAngle + 0.08, baseAngle + Math.PI * 0.5 - 0.08);
      ctx.stroke();
    }

    const branches = 2 + Math.floor(bleed01 * 3);
    for (let b = 0; b < branches; b++) {
      const ang = baseAngle + 0.24 + (b / Math.max(1, branches - 1)) * (Math.PI * 0.5 - 0.48);
      const len = reach * (0.55 + hash1(c * 19 + b * 7) * 0.52);
      const midX = ox + Math.cos(ang) * len * 0.52;
      const midY = oy + Math.sin(ang) * len * 0.52;
      const bend = (hash1(c * 31 + b * 11) - 0.5) * 0.42;
      const endX = midX + Math.cos(ang + bend) * len * 0.48;
      const endY = midY + Math.sin(ang + bend) * len * 0.48;

      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(midX, midY);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      if (bleed01 > 0.35) {
        const forkAng = ang + (b % 2 === 0 ? 1 : -1) * (Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(midX, midY);
        ctx.lineTo(midX + Math.cos(forkAng) * len * 0.22, midY + Math.sin(forkAng) * len * 0.22);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

/**
 * Eye-less broken caliper Overseer sigil (never an eye).
 */
function drawOverseerCaliper(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  alpha: number,
  elapsedSec: number
): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(elapsedSec * 0.32) * 0.07);

  ctx.strokeStyle = rgba(COL_CLINICAL, alpha * 0.88);
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(0, 0, radius, -Math.PI * 0.35, Math.PI * 0.35);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, radius, Math.PI - Math.PI * 0.35, Math.PI + Math.PI * 0.35);
  ctx.stroke();

  ctx.strokeStyle = rgba(COL_CLINICAL, alpha * 0.5);
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.64, Math.PI * 0.18, Math.PI * 0.82);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.64, -Math.PI * 0.82, -Math.PI * 0.18);
  ctx.stroke();

  for (const a of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * radius * 0.82, Math.sin(a) * radius * 0.82);
    ctx.lineTo(Math.cos(a) * radius * 1.18, Math.sin(a) * radius * 1.18);
    ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Reusable Feathered Oil Vignette Offscreen Compositor (Zero Hard Edges!)
// ---------------------------------------------------------------------------

interface FeatheredPlateCompositor {
  prepare(
    img: HTMLImageElement | null,
    accentHex: string,
    ash: number,
    overseerMono: number,
    seed: number,
    softness: number,
    surfaceOverlay?: HTMLCanvasElement | null,
    surfaceOverlayAlpha?: number
  ): HTMLCanvasElement | null;
  dispose(): void;
}

function createFeatheredPlateCompositor(w = 384, h = 256): FeatheredPlateCompositor {
  let canvas: HTMLCanvasElement | null = null;
  let cctx: CanvasRenderingContext2D | null = null;
  if (typeof document !== 'undefined') {
    canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    cctx = canvas.getContext('2d');
  }

  return {
    prepare(img, accentHex, ash, overseerMono, seed, softness, surfaceOverlay, surfaceOverlayAlpha = 0) {
      if (!canvas || !cctx) return null;
      cctx.clearRect(0, 0, w, h);
      cctx.save();
      cctx.globalCompositeOperation = 'source-over';
      if (img) {
        drawImageCover(cctx, img, 0, 0, w, h, 0.38, 0.44);
      } else {
        drawImpastoFallback(cctx, 0, 0, w, h, accentHex, ash, seed);
      }

      // Optional material surface grain baked directly into the painting reveal
      if (surfaceOverlay && surfaceOverlayAlpha > 0.01) {
        cctx.globalCompositeOperation = 'overlay';
        cctx.globalAlpha = clamp(surfaceOverlayAlpha, 0, 0.85);
        cctx.drawImage(surfaceOverlay, 0, 0, w, h);
        cctx.globalAlpha = 1;
        cctx.globalCompositeOperation = 'source-over';
      }

      // Ash / monochrome clinical desaturation
      const desat = clamp(ash * 0.72 + overseerMono * 0.86, 0, 0.95);
      if (desat > 0.06) {
        cctx.globalCompositeOperation = 'saturation';
        cctx.fillStyle = `rgba(128,128,128,${desat.toFixed(3)})`;
        cctx.fillRect(0, 0, w, h);
        cctx.globalCompositeOperation = 'source-over';
        cctx.fillStyle = rgba({ r: 16, g: 22, b: 30 }, ash * 0.24 + overseerMono * 0.14);
        cctx.fillRect(0, 0, w, h);
      }

      // Organic cloud-feathered elliptical radial alpha mask (NEVER a hard rectangle!)
      cctx.globalCompositeOperation = 'destination-in';
      cctx.save();
      cctx.translate(w * 0.5, h * 0.5);
      cctx.scale(1, h / Math.max(1, w));
      const innerR = w * clamp(0.24 - softness * 0.1, 0.06, 0.28);
      const outerR = w * 0.49;
      const mask = cctx.createRadialGradient(0, 0, innerR, 0, 0, outerR);
      mask.addColorStop(0, 'rgba(255,255,255,1)');
      mask.addColorStop(0.56, 'rgba(255,255,255,0.84)');
      mask.addColorStop(0.82, 'rgba(255,255,255,0.28)');
      mask.addColorStop(1, 'rgba(255,255,255,0)');
      cctx.fillStyle = mask;
      cctx.fillRect(-w, -w, w * 2, w * 2);
      cctx.restore();

      cctx.restore();
      return canvas;
    },
    dispose() {
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
        canvas = null;
        cctx = null;
      }
    },
  };
}

// ---------------------------------------------------------------------------
// Shared Live-Tuned Memory Flash Renderer (All 4 FlashStyleId Modes!)
// Zero hard boxes, zero duplicate italic whisper text (lives in .ds-flash-toast)
// ---------------------------------------------------------------------------

interface ActiveFlashState {
  spec: MemoryFlashSpec;
  age: number;
  duration: number;
  nx: number;
  ny: number;
}

function drawObjectSilhouetteGlyph(
  ctx: CanvasRenderingContext2D,
  audioCue: MemoryFlashSpec['audioCue'],
  cx: number,
  cy: number,
  scale: number,
  color: RGB,
  alpha: number,
  elapsedSec: number
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = rgba(color, alpha * 0.88);
  ctx.fillStyle = rgba(color, alpha * 0.14);
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (audioCue === 'kettle_hum') {
    // Steaming chipped mug silhouette + rising vapor curls
    ctx.beginPath();
    ctx.roundRect(-scale * 0.36, -scale * 0.18, scale * 0.64, scale * 0.66, 8);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(scale * 0.28, scale * 0.14, scale * 0.2, -Math.PI * 0.48, Math.PI * 0.48);
    ctx.stroke();
    for (let s = -1; s <= 1; s++) {
      const sx = s * scale * 0.16;
      const sway = Math.sin(elapsedSec * 2.1 + s * 1.4) * scale * 0.08;
      ctx.beginPath();
      ctx.moveTo(sx, -scale * 0.26);
      ctx.quadraticCurveTo(sx + sway, -scale * 0.52, sx - sway * 0.6, -scale * 0.78);
      ctx.stroke();
    }
  } else if (audioCue === 'rain_gutter') {
    // Slanted roof eaves + quiet falling rain beads
    ctx.beginPath();
    ctx.moveTo(-scale * 0.65, -scale * 0.18);
    ctx.lineTo(scale * 0.55, -scale * 0.34);
    ctx.lineTo(scale * 0.58, -scale * 0.14);
    ctx.stroke();
    for (let d = 0; d < 5; d++) {
      const dx = lerp(-scale * 0.42, scale * 0.44, d / 4);
      const dropPhase = wrapMod(elapsedSec * 0.75 + d * 0.27, 1);
      const dy = -scale * 0.12 + dropPhase * scale * 0.82;
      ctx.beginPath();
      ctx.moveTo(dx, dy);
      ctx.lineTo(dx, dy + scale * 0.14);
      ctx.stroke();
    }
  } else if (audioCue === 'train_glass') {
    // Arched rain-streaked transit window pane
    ctx.beginPath();
    ctx.roundRect(-scale * 0.58, -scale * 0.42, scale * 1.16, scale * 0.84, 22);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -scale * 0.42);
    ctx.lineTo(0, scale * 0.42);
    ctx.stroke();
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(k * scale * 0.2, -scale * 0.22);
      ctx.lineTo(k * scale * 0.2 + scale * 0.12, scale * 0.2);
      ctx.stroke();
    }
  } else if (audioCue === 'radiator_tick') {
    // Cast-iron radiator fins + soft rising warmth threads
    for (let f = -2; f <= 2; f++) {
      ctx.beginPath();
      ctx.roundRect(f * scale * 0.2 - scale * 0.06, -scale * 0.22, scale * 0.12, scale * 0.64, 5);
      ctx.fill();
      ctx.stroke();
    }
    for (let w = -1; w <= 1; w++) {
      const sway = Math.sin(elapsedSec * 1.8 + w * 2) * scale * 0.07;
      ctx.beginPath();
      ctx.moveTo(w * scale * 0.28, -scale * 0.32);
      ctx.quadraticCurveTo(w * scale * 0.28 + sway, -scale * 0.54, w * scale * 0.28 - sway, -scale * 0.72);
      ctx.stroke();
    }
  } else if (audioCue === 'clinic_chime') {
    // Frosted hallway transom doorway light
    ctx.beginPath();
    ctx.moveTo(-scale * 0.36, scale * 0.52);
    ctx.lineTo(-scale * 0.36, -scale * 0.48);
    ctx.lineTo(scale * 0.36, -scale * 0.48);
    ctx.lineTo(scale * 0.36, scale * 0.52);
    ctx.stroke();
    ctx.beginPath();
    ctx.rect(-scale * 0.32, -scale * 0.44, scale * 0.64, scale * 0.2);
    ctx.fill();
    ctx.stroke();
  } else {
    // Quiet empty chair / bench silhouette in mist
    ctx.beginPath();
    ctx.moveTo(-scale * 0.34, -scale * 0.44);
    ctx.lineTo(-scale * 0.34, scale * 0.46);
    ctx.moveTo(-scale * 0.34, scale * 0.04);
    ctx.lineTo(scale * 0.38, scale * 0.04);
    ctx.lineTo(scale * 0.38, scale * 0.46);
    ctx.moveTo(-scale * 0.34, -scale * 0.22);
    ctx.lineTo(scale * 0.18, -scale * 0.22);
    ctx.stroke();
  }
  ctx.restore();
}

function renderStyledMemoryFlash(
  ctx: CanvasRenderingContext2D,
  flash: ActiveFlashState,
  assets: DreamAssetBank,
  compositor: FeatheredPlateCompositor,
  bank: CloudStampBank,
  width: number,
  height: number,
  elapsedSec: number,
  env: NormalizedEnv
): void {
  const p = clamp(flash.age / flash.duration, 0, 1);
  const envAlpha = p < 0.16 ? p / 0.16 : Math.pow(1 - (p - 0.16) / 0.84, 1.3);
  const style: FlashStyleId = env.tuning.flashStyle;

  const minDim = Math.min(width, height);
  const fw = Math.min(width * 0.44, minDim * 0.72, 430);
  const fh = fw * 0.66;
  // Keep centered/left-safe so it never collides with bottom-right .ds-flash-toast
  const cx = clamp(flash.nx * width, fw * 0.48, Math.max(fw * 0.48, width - fw * 0.56));
  const cy = clamp(flash.ny * height, Math.max(106, fh * 0.48), height - Math.max(118, fh * 0.52));

  const img = getLoadedImage(assets, flash.spec.imageKey);
  const fCol = mixRgb(parseHexColor(flash.spec.accentColor, env.palette.warmGlow), COL_ASH, env.ash * 0.75);
  const stampY = Math.max(82, cy - fh * 0.44 - 12);

  if (style === 'ghost_vignette') {
    // Ghostly Blurred Vignettes in Mist
    const plate = compositor.prepare(img, flash.spec.accentColor, env.ash, 0, 71, 0.92);
    const breathScale = 0.94 + Math.sin(p * Math.PI) * 0.1;
    const dw = fw * breathScale;
    const dh = fh * breathScale;

    if (bank.warmBloom) {
      ctx.save();
      ctx.globalAlpha = envAlpha * 0.46 * (1 - env.ash * 0.4);
      const puff = dw * 1.15;
      ctx.drawImage(bank.warmBloom, cx - puff * 0.5, cy - puff * 0.5, puff, puff);
      ctx.restore();
    }
    if (plate) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = envAlpha * 0.78;
      ctx.drawImage(plate, cx - dw * 0.5, cy - dh * 0.5, dw, dh);
      ctx.restore();
    }
    drawTextCentered(
      ctx,
      `${flash.spec.title.toUpperCase()}  //  ${flash.spec.sensoryTag.toUpperCase()}`,
      cx,
      stampY,
      `500 9.5px ${FONT_MONO}`,
      rgba(env.paperTone, envAlpha * 0.86)
    );
  } else if (style === 'surface_wipe') {
    // Condensation Surface Reveal: warm cleared dew halo revealing painting behind mist
    const plate = compositor.prepare(img, flash.spec.accentColor, env.ash, 0, 83, 0.48);
    const wipeRad = Math.min(fw, fh) * (0.44 + Math.sin(p * Math.PI) * 0.14);
    if (plate) {
      ctx.save();
      ctx.globalAlpha = envAlpha * 0.88;
      ctx.drawImage(plate, cx - fw * 0.5, cy - fh * 0.5, fw, fh);
      ctx.restore();
    }
    // Wet beaded condensation perimeter ring
    ctx.save();
    ctx.strokeStyle = rgba(env.softMist, envAlpha * 0.42);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(cx, cy, wipeRad * 1.18, wipeRad * 0.82, -0.08, 0, Math.PI * 2);
    ctx.stroke();

    // Subtle moisture beads around the cleared steam rim
    for (let b = 0; b < 14; b++) {
      const a = (b / 14) * Math.PI * 2 + hash1(b * 9.1) * 0.3;
      const bx = cx + Math.cos(a) * wipeRad * (1.06 + hash1(b * 3.3) * 0.18);
      const by = cy + Math.sin(a) * wipeRad * (0.76 + hash1(b * 5.7) * 0.16);
      const br = 1.6 + hash1(b * 7.7) * 2.4;
      ctx.fillStyle = rgba(env.paperTone, envAlpha * 0.46);
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    drawTextCentered(
      ctx,
      `${flash.spec.title.toUpperCase()}  //  CONDENSATION REVEAL`,
      cx,
      stampY,
      `500 9.5px ${FONT_MONO}`,
      rgba(fCol, envAlpha * 0.88)
    );
  } else if (style === 'emulsion_stutter') {
    // Eerie Emulsion Stutter: haunting 3-beat double-exposure pulse (soft feathered, zero hard boxes!)
    const plate = compositor.prepare(img, flash.spec.accentColor, env.ash, 0, 97, 0.76);
    const beat = Math.floor(flash.age * 8.5) % 3;
    const shift = (beat - 1) * 18;
    const pulseBoost = beat === 0 ? 1.0 : 0.68;

    if (plate) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = envAlpha * 0.72 * pulseBoost;
      ctx.drawImage(plate, cx - fw * 0.5 + shift, cy - fh * 0.5, fw, fh);
      ctx.globalAlpha = envAlpha * 0.34;
      ctx.drawImage(plate, cx - fw * 0.5 - shift * 0.85, cy - fh * 0.5 + 4, fw, fh);
      ctx.globalAlpha = envAlpha * 0.18;
      ctx.drawImage(plate, cx - fw * 0.5 + shift * 1.4, cy - fh * 0.5 - 3, fw, fh);
      ctx.restore();
    }

    drawTextCentered(
      ctx,
      `${flash.spec.title.toUpperCase()}  //  EMULSION ECHO`,
      cx,
      stampY,
      `500 9.5px ${FONT_MONO}`,
      rgba(fCol, envAlpha * 0.88)
    );
  } else {
    // object_silhouette — Quiet Object Silhouette Echoes floating out of fog
    const plate = compositor.prepare(img, flash.spec.accentColor, env.ash, 0, 113, 1.05);
    if (plate) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = envAlpha * 0.34;
      ctx.drawImage(plate, cx - fw * 0.46, cy - fh * 0.46, fw * 0.92, fh * 0.92);
      ctx.restore();
    }
    if (bank.warmBloom) {
      ctx.save();
      ctx.globalAlpha = envAlpha * 0.52;
      const glowS = Math.min(fw, fh) * 1.25;
      ctx.drawImage(bank.warmBloom, cx - glowS * 0.5, cy - glowS * 0.5, glowS, glowS);
      ctx.restore();
    }
    drawObjectSilhouetteGlyph(
      ctx,
      flash.spec.audioCue,
      cx,
      cy,
      Math.min(fw, fh) * 0.36,
      env.paperTone,
      envAlpha,
      elapsedSec
    );
    drawTextCentered(
      ctx,
      `${flash.spec.title.toUpperCase()}  //  ${flash.spec.sensoryTag.toUpperCase()}`,
      cx,
      stampY,
      `500 9.5px ${FONT_MONO}`,
      rgba(env.paperTone, envAlpha * 0.88)
    );
  }
}

// ---------------------------------------------------------------------------
// Shared Live-Tuned Overseer Intrusion Renderer (All 4 OverseerStyleId Modes!)
// ---------------------------------------------------------------------------

interface OverseerAuditNode {
  x: number;
  y: number;
  r: number;
  label: string;
}

function renderStyledOverseerIntrusion(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  elapsedSec: number,
  env: NormalizedEnv,
  auditNodes: OverseerAuditNode[]
): void {
  const oi = env.overseer;
  if (oi <= 0.01) return;

  const style: OverseerStyleId = env.tuning.overseerStyle;
  const minDim = Math.min(width, height);
  const topSafeY = Math.max(82, height * 0.13);
  const botSafeY = height - (height < 460 ? 68 : 94);

  if (style === 'vacuum_caliper') {
    // Vertical white-cyan caliper bar sweeping left-to-right, bleaching cloud behind it to cold monochrome
    const sweepT = smoothstep(0, 1, oi);
    const barX = lerp(width * 0.08, width * 0.74, sweepT) + Math.sin(elapsedSec * 0.7) * 14 * oi;

    ctx.save();
    // Cold monochrome bleached vacuum behind the caliper bar
    ctx.globalCompositeOperation = 'saturation';
    ctx.fillStyle = `rgba(128,128,128,${(oi * 0.94).toFixed(3)})`;
    ctx.fillRect(0, 0, barX, height);

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = `rgba(9,15,24,${(oi * 0.44).toFixed(3)})`;
    ctx.fillRect(0, 0, barX, height);

    // Razor surgical white-cyan vertical bar + feather wake
    const wakeGrad = ctx.createLinearGradient(barX - 72, 0, barX + 12, 0);
    wakeGrad.addColorStop(0, rgba(COL_CLINICAL, 0));
    wakeGrad.addColorStop(0.84, rgba(COL_CLINICAL, oi * 0.22));
    wakeGrad.addColorStop(1, rgba(COL_CLINICAL, oi * 0.92));
    ctx.fillStyle = wakeGrad;
    ctx.fillRect(barX - 72, 0, 76, height);

    ctx.strokeStyle = rgba(COL_CLINICAL, oi * 0.95);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(barX, 0);
    ctx.lineTo(barX, height);
    ctx.stroke();

    // Vertical sterile caliper tick scale along the sweep bar
    ctx.strokeStyle = rgba(COL_CLINICAL, oi * 0.62);
    ctx.lineWidth = 0.9;
    for (let ty = topSafeY; ty <= botSafeY; ty += 18) {
      const major = Math.floor(ty / 18) % 4 === 0;
      ctx.beginPath();
      ctx.moveTo(barX - (major ? 14 : 7), ty);
      ctx.lineTo(barX, ty);
      ctx.stroke();
    }

    drawOverseerCaliper(ctx, barX, height * 0.48, 22, oi, elapsedSec);
    drawTextCentered(
      ctx,
      'VACUUM CALIPER SWEEP // CLOUD DRIFT ARRESTED',
      clamp(barX - 150, 170, width - 170),
      topSafeY + 6,
      `600 10px ${FONT_MONO}`,
      rgba(COL_CLINICAL, oi * 0.9)
    );
    ctx.restore();
  } else if (style === 'frost_partition') {
    // Sterile frosted glass panels sliding inward with crisp caliper jaws & frozen frost needles
    const panelW = width * 0.34 * smoothstep(0, 1, oi);

    ctx.save();
    // Subtle cooling desaturation across center seam
    ctx.globalCompositeOperation = 'saturation';
    ctx.fillStyle = `rgba(128,128,128,${(oi * 0.72).toFixed(3)})`;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';

    // Left & right frosted translucent glass partitions
    const leftGrad = ctx.createLinearGradient(0, 0, panelW, 0);
    leftGrad.addColorStop(0, rgba({ r: 196, g: 220, b: 238 }, oi * 0.36));
    leftGrad.addColorStop(0.85, rgba({ r: 170, g: 204, b: 228 }, oi * 0.24));
    leftGrad.addColorStop(1, rgba(COL_CLINICAL, oi * 0.44));
    ctx.fillStyle = leftGrad;
    ctx.fillRect(0, 0, panelW, height);

    const rightGrad = ctx.createLinearGradient(width, 0, width - panelW, 0);
    rightGrad.addColorStop(0, rgba({ r: 196, g: 220, b: 238 }, oi * 0.36));
    rightGrad.addColorStop(0.85, rgba({ r: 170, g: 204, b: 228 }, oi * 0.24));
    rightGrad.addColorStop(1, rgba(COL_CLINICAL, oi * 0.44));
    ctx.fillStyle = rightGrad;
    ctx.fillRect(width - panelW, 0, panelW, height);

    // Crisp partition leading edges + caliper measurement jaws
    ctx.strokeStyle = rgba(COL_CLINICAL, oi * 0.9);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(panelW, 0);
    ctx.lineTo(panelW, height);
    ctx.moveTo(width - panelW, 0);
    ctx.lineTo(width - panelW, height);
    ctx.stroke();

    // Suspended vertical frost needles along the partition edges
    ctx.strokeStyle = rgba(COL_CLINICAL, oi * 0.56);
    ctx.lineWidth = 0.9;
    for (let k = 0; k < 16; k++) {
      const y = lerp(topSafeY, botSafeY, k / 15);
      const len = 10 + (k % 3) * 8;
      ctx.beginPath();
      ctx.moveTo(panelW - len, y);
      ctx.lineTo(panelW + 4, y);
      ctx.moveTo(width - panelW - 4, y);
      ctx.lineTo(width - panelW + len, y);
      ctx.stroke();
    }

    drawOverseerCaliper(ctx, width * 0.5, topSafeY + 14, 18, oi, elapsedSec);
    drawTextCentered(
      ctx,
      'FROST PARTITION // THERMAL HOLD ENGAGED',
      width * 0.5,
      topSafeY + 46,
      `600 10px ${FONT_MONO}`,
      rgba(COL_CLINICAL, oi * 0.92)
    );
    ctx.restore();
  } else if (style === 'closing_aperture') {
    // Thin Zeiss-clinical circular iris aperture steadily compressing the billowing cloud inward
    const cx = width * 0.5;
    const cy = height * 0.49;
    const maxR = Math.hypot(width, height) * 0.58;
    const targetR = minDim * 0.31;
    const apertureR = lerp(maxR, targetR, smoothstep(0, 1, oi));

    ctx.save();
    ctx.globalCompositeOperation = 'saturation';
    ctx.fillStyle = `rgba(128,128,128,${(oi * 0.85).toFixed(3)})`;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';

    // Opaque sterile shadow outside circular aperture
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.arc(cx, cy, apertureR, 0, Math.PI * 2, true);
    ctx.fillStyle = `rgba(5,8,13,${(oi * 0.9).toFixed(3)})`;
    ctx.fill('evenodd');

    // Concentric Zeiss aperture rings + 6 iris chords
    ctx.strokeStyle = rgba(COL_CLINICAL, oi * 0.86);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(cx, cy, apertureR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = rgba(COL_CLINICAL, oi * 0.38);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.arc(cx, cy, apertureR + 10, 0, Math.PI * 2);
    ctx.stroke();

    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2 + oi * 0.42;
      const x1 = cx + Math.cos(a) * apertureR;
      const y1 = cy + Math.sin(a) * apertureR;
      const x2 = x1 + Math.cos(a + 1.15) * maxR;
      const y2 = y1 + Math.sin(a + 1.15) * maxR;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    drawOverseerCaliper(ctx, cx, Math.max(topSafeY + 8, cy - apertureR - 24), 16, oi, elapsedSec);
    drawTextCentered(
      ctx,
      'CLINICAL APERTURE // MEMORY CLOUD COMPRESSED',
      cx,
      Math.min(botSafeY, cy + apertureR + 24),
      `600 10px ${FONT_MONO}`,
      rgba(COL_CLINICAL, oi * 0.92)
    );
    ctx.restore();
  } else {
    // grid_projection — Stark white architectural coordinate grid & [AUDIT] brackets piercing the mist
    ctx.save();
    ctx.fillStyle = `rgba(8,14,22,${(oi * 0.34).toFixed(3)})`;
    ctx.fillRect(0, 0, width, height);

    const gridStep = Math.max(58, Math.min(88, Math.round(minDim * 0.12)));
    ctx.strokeStyle = rgba(COL_CLINICAL, oi * 0.2);
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (let gx = (width * 0.5) % gridStep; gx < width; gx += gridStep) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
    }
    for (let gy = (height * 0.5) % gridStep; gy < height; gy += gridStep) {
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
    }
    ctx.stroke();

    // Fine crosshair marks at grid intersections
    ctx.strokeStyle = rgba(COL_CLINICAL, oi * 0.46);
    for (let gx = (width * 0.5) % gridStep; gx < width; gx += gridStep * 2) {
      for (let gy = (height * 0.5) % gridStep; gy < height; gy += gridStep * 2) {
        ctx.beginPath();
        ctx.moveTo(gx - 4, gy);
        ctx.lineTo(gx + 4, gy);
        ctx.moveTo(gx, gy - 4);
        ctx.lineTo(gx, gy + 4);
        ctx.stroke();
      }
    }

    // [AUDIT] brackets snapping over active Persona surfaces/pockets
    for (let i = 0; i < auditNodes.length; i++) {
      const node = auditNodes[i];
      const half = Math.max(44, node.r * 0.85);
      const arm = Math.min(18, half * 0.35);
      ctx.strokeStyle = rgba(COL_CLINICAL, oi * 0.88);
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(node.x - half, node.y - half + arm);
      ctx.lineTo(node.x - half, node.y - half);
      ctx.lineTo(node.x - half + arm, node.y - half);
      ctx.moveTo(node.x + half - arm, node.y - half);
      ctx.lineTo(node.x + half, node.y - half);
      ctx.lineTo(node.x + half, node.y - half + arm);
      ctx.moveTo(node.x + half, node.y + half - arm);
      ctx.lineTo(node.x + half, node.y + half);
      ctx.lineTo(node.x + half - arm, node.y + half);
      ctx.moveTo(node.x - half + arm, node.y + half);
      ctx.lineTo(node.x - half, node.y + half);
      ctx.lineTo(node.x - half, node.y + half - arm);
      ctx.stroke();

      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillStyle = rgba(COL_CLINICAL, oi * 0.92);
      ctx.fillText(`[AUDIT // 0${i + 1}] ${node.label}`, node.x - half + 4, Math.max(topSafeY, node.y - half - 6));
    }

    drawOverseerCaliper(ctx, width * 0.5, topSafeY + 12, 18, oi, elapsedSec);
    drawTextCentered(
      ctx,
      'COORDINATE GRID PROJECTION // SURFACE AUDIT ACTIVE',
      width * 0.5,
      topSafeY + 42,
      `600 10px ${FONT_MONO}`,
      rgba(COL_CLINICAL, oi * 0.9)
    );
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// Concept C4: c4_submerged_surfaces — Tactile Room Surfaces in Fog
// (Damp Plaster, Rain-Beaded Glass, Worn Kitchen Woodgrain, Fogged Hallway Mirror)
// ---------------------------------------------------------------------------

type SurfaceMaterialKind = 'plaster' | 'rain_glass' | 'wood_table' | 'fog_mirror';

const MATERIAL_LABELS: Record<SurfaceMaterialKind, string> = {
  wood_table: 'WORN KITCHEN TABLETOP',
  rain_glass: 'RAIN-BEADED WINDOW GLASS',
  plaster: 'DAMP HALLWAY PLASTER',
  fog_mirror: 'FOGGED CORRIDOR MIRROR',
};

interface MaterialTextureBank {
  textures: Record<SurfaceMaterialKind, HTMLCanvasElement | null>;
  dispose(): void;
}

function createMaterialTextureBank(): MaterialTextureBank {
  const textures: Record<SurfaceMaterialKind, HTMLCanvasElement | null> = {
    plaster: null,
    rain_glass: null,
    wood_table: null,
    fog_mirror: null,
  };

  if (typeof document !== 'undefined') {
    const size = 256;

    // 1. Damp Plaster Wall: troweled mottled texture + faint hairline settling crack
    const plaster = document.createElement('canvas');
    plaster.width = size;
    plaster.height = size;
    const pctx = plaster.getContext('2d');
    if (pctx) {
      pctx.fillStyle = 'rgba(138,132,124,0.45)';
      pctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 42; i++) {
        const x = hash1(i * 11.3) * size;
        const y = hash1(i * 17.7) * size;
        const r = 18 + hash1(i * 5.9) * 52;
        const light = i % 2 === 0;
        const g = pctx.createRadialGradient(x, y, 2, x, y, r);
        g.addColorStop(0, light ? 'rgba(218,208,192,0.22)' : 'rgba(58,56,60,0.25)');
        g.addColorStop(1, 'rgba(128,128,128,0)');
        pctx.fillStyle = g;
        pctx.beginPath();
        pctx.ellipse(x, y, r * 1.4, r * 0.72, hash1(i * 9.1) * Math.PI, 0, Math.PI * 2);
        pctx.fill();
      }
      // Subtle plaster settling crack
      pctx.strokeStyle = 'rgba(42,38,36,0.34)';
      pctx.lineWidth = 1.0;
      pctx.beginPath();
      pctx.moveTo(size * 0.22, size * 0.12);
      pctx.lineTo(size * 0.34, size * 0.38);
      pctx.lineTo(size * 0.29, size * 0.62);
      pctx.lineTo(size * 0.42, size * 0.88);
      pctx.stroke();
    }
    textures.plaster = plaster;

    // 2. Rain-Beaded Window Glass: vertical misty trails + condensed droplets
    const rainGlass = document.createElement('canvas');
    rainGlass.width = size;
    rainGlass.height = size;
    const rctx = rainGlass.getContext('2d');
    if (rctx) {
      rctx.fillStyle = 'rgba(110,126,144,0.34)';
      rctx.fillRect(0, 0, size, size);
      for (let s = 0; s < 16; s++) {
        const sx = hash1(s * 19.3 + 2) * size;
        const sy = hash1(s * 7.1 + 4) * size * 0.6;
        const len = 40 + hash1(s * 13.7) * 110;
        rctx.strokeStyle = 'rgba(220,234,248,0.22)';
        rctx.lineWidth = 1.2 + hash1(s * 5.3) * 1.4;
        rctx.beginPath();
        rctx.moveTo(sx, sy);
        rctx.lineTo(sx + (hash1(s * 3.1) - 0.5) * 6, sy + len);
        rctx.stroke();
      }
      for (let d = 0; d < 54; d++) {
        const dx = hash1(d * 23.1) * size;
        const dy = hash1(d * 29.7) * size;
        const dr = 1.2 + hash1(d * 8.3) * 3.2;
        rctx.fillStyle = 'rgba(236,242,250,0.32)';
        rctx.beginPath();
        rctx.ellipse(dx, dy, dr, dr * 1.28, 0, 0, Math.PI * 2);
        rctx.fill();
      }
    }
    textures.rain_glass = rainGlass;

    // 3. Worn Kitchen Tabletop Woodgrain: flowing sinuous grain + faint warm mug ring stain
    const wood = document.createElement('canvas');
    wood.width = size;
    wood.height = size;
    const wctx = wood.getContext('2d');
    if (wctx) {
      wctx.fillStyle = 'rgba(124,92,68,0.42)';
      wctx.fillRect(0, 0, size, size);
      for (let g = 0; g < 34; g++) {
        const baseY = (g / 34) * size;
        wctx.strokeStyle = g % 3 === 0 ? 'rgba(64,42,28,0.28)' : 'rgba(196,154,112,0.18)';
        wctx.lineWidth = 1.1 + (g % 2) * 0.8;
        wctx.beginPath();
        for (let x = 0; x <= size; x += 16) {
          const wave = Math.sin(x * 0.025 + g * 0.45) * 7 + Math.cos(x * 0.011 - g * 0.2) * 4;
          if (x === 0) wctx.moveTo(x, baseY + wave);
          else wctx.lineTo(x, baseY + wave);
        }
        wctx.stroke();
      }
      // Subtle ghostly coffee mug ring stain
      wctx.strokeStyle = 'rgba(72,44,24,0.34)';
      wctx.lineWidth = 2.6;
      wctx.beginPath();
      wctx.arc(size * 0.64, size * 0.56, 26, 0.2, Math.PI * 1.85);
      wctx.stroke();
    }
    textures.wood_table = wood;

    // 4. Fogged Hallway Mirror: silvered patina + diagonal reflective sheen
    const mirror = document.createElement('canvas');
    mirror.width = size;
    mirror.height = size;
    const mctx = mirror.getContext('2d');
    if (mctx) {
      const grad = mctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, 'rgba(176,188,200,0.28)');
      grad.addColorStop(0.45, 'rgba(224,232,240,0.18)');
      grad.addColorStop(0.55, 'rgba(92,102,114,0.3)');
      grad.addColorStop(1, 'rgba(154,166,178,0.24)');
      mctx.fillStyle = grad;
      mctx.fillRect(0, 0, size, size);
      for (let k = 0; k < 22; k++) {
        const x = hash1(k * 17.3) * size;
        const y = hash1(k * 13.1) * size;
        const r = 14 + hash1(k * 7.9) * 32;
        const tg = mctx.createRadialGradient(x, y, 2, x, y, r);
        tg.addColorStop(0, 'rgba(52,58,66,0.28)');
        tg.addColorStop(1, 'rgba(52,58,66,0)');
        mctx.fillStyle = tg;
        mctx.beginPath();
        mctx.arc(x, y, r, 0, Math.PI * 2);
        mctx.fill();
      }
    }
    textures.fog_mirror = mirror;
  }

  return {
    textures,
    dispose() {
      for (const k of Object.keys(textures) as SurfaceMaterialKind[]) {
        const c = textures[k];
        if (c) {
          c.width = 0;
          c.height = 0;
          textures[k] = null;
        }
      }
    },
  };
}

interface RollingCloudPuff {
  wx: number;
  wy: number;
  vx: number;
  vy: number;
  size: number;
  layer: 0 | 1 | 2; // 0=deep under, 1=mid veil, 2=foreground drift
  alpha: number;
  phase: number;
}

interface SubmergedSurfaceNode {
  persona: DreamPersonaPreview;
  material: SurfaceMaterialKind;
  wx: number;
  wy: number;
  rx: number;
  ry: number;
  seed: number;
  heat: number;       // 0..1 warmed by tactile gaze
  emergePhase: number;
}

interface SurfaceFlashSpot {
  flash: MemoryFlashSpec;
  wx: number;
  wy: number;
  heat: number;
  cooldown: number;
  seed: number;
}

interface GazeTrailPoint {
  x: number;
  y: number;
  age: number;
}

function createSubmergedSurfacesWorld(
  assets: DreamAssetBank,
  personas: DreamPersonaPreview[],
  flashes: MemoryFlashSpec[],
  callbacks: DreamWorldCallbacks
): DreamWorldInstance {
  const bank = createCloudStampBank();
  const materialBank = createMaterialTextureBank();
  const surfaceCompositor = createFeatheredPlateCompositor(420, 290);
  const flashCompositor = createFeatheredPlateCompositor(384, 256);
  const audioGate = new AudioGate();
  const statusGate = new StatusGate();

  const PLANE_W = 2.4;
  const PLANE_H = 1.7;

  const materialCycle: SurfaceMaterialKind[] = ['wood_table', 'rain_glass', 'plaster', 'fog_mirror'];

  // Place surfaces organically across the dream plane so 2 are immediately inviting on frame 1
  const surfaces: SubmergedSurfaceNode[] = personas.map((persona, idx) => {
    let wx = PLANE_W * 0.5;
    let wy = PLANE_H * 0.5;
    if (idx === 0) {
      // Right-of-center so it clears top-left .ds-plaquette cleanly on frame 1!
      wx = PLANE_W * 0.5 + 0.14;
      wy = PLANE_H * 0.5 - 0.02;
    } else if (idx === 1) {
      wx = PLANE_W * 0.5 - 0.34;
      wy = PLANE_H * 0.5 + 0.16;
    } else {
      const ang = ((idx - 1) / Math.max(1, personas.length - 1)) * Math.PI * 1.85 + 0.55;
      wx = wrapMod(PLANE_W * 0.5 + Math.cos(ang) * (0.58 + (idx % 2) * 0.24), PLANE_W);
      wy = wrapMod(PLANE_H * 0.5 + Math.sin(ang) * (0.34 + ((idx + 1) % 2) * 0.2), PLANE_H);
    }
    return {
      persona,
      material: materialCycle[idx % materialCycle.length],
      wx,
      wy,
      rx: 0.24 + hash1(idx * 7.3) * 0.04,
      ry: 0.2 + hash1(idx * 11.7) * 0.03,
      seed: 31.4 + idx * 17.9,
      heat: idx === 0 ? 0.58 : 0.2,
      emergePhase: idx * 1.45,
    };
  });

  // Hidden eerie memory flash echoes tucked along surface edges & misty intervals
  const flashSpots: SurfaceFlashSpot[] = flashes.map((flash, idx) => {
    const ang = (idx / Math.max(1, flashes.length)) * Math.PI * 2 + 0.42;
    return {
      flash,
      wx: wrapMod(PLANE_W * 0.5 + Math.cos(ang) * (0.38 + (idx % 2) * 0.28), PLANE_W),
      wy: wrapMod(PLANE_H * 0.5 + Math.sin(ang) * (0.24 + (idx % 3) * 0.14), PLANE_H),
      heat: 0,
      cooldown: 0,
      seed: 140 + idx * 19.3,
    };
  });

  // Rolling volumetric cloud puffs across 3 depth layers
  const clouds: RollingCloudPuff[] = Array.from({ length: 34 }, (_, i) => ({
    wx: hash1(i * 19.7 + 3.1) * PLANE_W,
    wy: hash1(i * 23.3 + 5.7) * PLANE_H,
    vx: (0.009 + hash1(i * 7.3) * 0.014) * (i % 3 === 0 ? -1 : 1),
    vy: (hash1(i * 11.9) - 0.5) * 0.008,
    size: 0.26 + hash1(i * 13.7) * 0.34,
    layer: (i < 12 ? 0 : i < 25 ? 1 : 2) as 0 | 1 | 2,
    alpha: i < 12 ? 0.46 : i < 25 ? 0.36 : 0.28,
    phase: hash1(i * 31.1) * Math.PI * 2,
  }));

  let panX = PLANE_W * 0.5;
  let panY = PLANE_H * 0.5;
  let velX = 0;
  let velY = 0;
  let dragging = false;
  let prevNx = 0.5;
  let prevNy = 0.5;
  let dragDist = 0;
  let prevOverseer = 0;
  let externalFlashIndex = 0;
  let activeFlash: ActiveFlashState | null = null;
  let lastWidth = 1280;
  let lastHeight = 720;
  let gazeTrail: GazeTrailPoint[] = [];

  interface SurfaceHit {
    surface: SubmergedSurfaceNode;
    cx: number;
    cy: number;
    rx: number;
    ry: number;
  }
  let surfaceHits: SurfaceHit[] = [];

  interface FlashHit {
    spot: SurfaceFlashSpot;
    x: number;
    y: number;
    r: number;
  }
  let flashHits: FlashHit[] = [];

  function triggerFlash(spec: MemoryFlashSpec, nx: number, ny: number): void {
    activeFlash = {
      spec,
      age: 0,
      duration: 2.65,
      nx,
      ny,
    };
    callbacks.onTriggerFlash(spec);
    callbacks.onAudioHint('flash', 0.88);
  }

  return {
    id: 'c4_submerged_surfaces',

    reset() {
      panX = PLANE_W * 0.5;
      panY = PLANE_H * 0.5;
      velX = 0;
      velY = 0;
      dragging = false;
      dragDist = 0;
      prevOverseer = 0;
      activeFlash = null;
      gazeTrail = [];
      audioGate.reset();
      statusGate.reset();
      for (let i = 0; i < surfaces.length; i++) {
        surfaces[i].heat = i === 0 ? 0.58 : 0.2;
      }
      for (const f of flashSpots) {
        f.heat = 0;
        f.cooldown = 0;
      }
    },

    onWheel(deltaX, deltaY) {
      velX += clamp(deltaX * 0.0009, -0.38, 0.38);
      velY += clamp(deltaY * 0.0009, -0.38, 0.38);
      if (Math.abs(deltaX) < 1 && Math.abs(deltaY) > 1) {
        velX += clamp(deltaY * 0.00065, -0.28, 0.28);
      }
    },

    onPointerDown(nx, ny) {
      dragging = true;
      prevNx = nx;
      prevNy = ny;
      dragDist = 0;
      velX *= 0.25;
      velY *= 0.25;
      gazeTrail.push({ x: nx * lastWidth, y: ny * lastHeight, age: 0 });
    },

    onPointerMove(nx, ny, _dx, _dy, down) {
      const dnx = nx - prevNx;
      const dny = ny - prevNy;
      prevNx = nx;
      prevNy = ny;
      const step = Math.hypot(dnx, dny);
      if (step > 0.003) {
        gazeTrail.push({ x: nx * lastWidth, y: ny * lastHeight, age: 0 });
        if (gazeTrail.length > 20) gazeTrail.shift();
      }
      if (down && dragging) {
        dragDist += step;
        const sx = -dnx * 1.1;
        const sy = -dny * 0.85;
        panX = wrapMod(panX + sx, PLANE_W);
        panY = wrapMod(panY + sy, PLANE_H);
        velX = lerp(velX, sx * 16, 0.32);
        velY = lerp(velY, sy * 16, 0.32);
      }
    },

    onPointerUp(nx, ny) {
      const wasClick = dragging && dragDist < 0.036;
      dragging = false;
      if (!wasClick) return;
      const px = nx * lastWidth;
      const py = ny * lastHeight;

      // Click a crystallized/warmed Persona surface to enter dialogue via Blurred R5!
      for (let i = surfaceHits.length - 1; i >= 0; i--) {
        const h = surfaceHits[i];
        const normD = Math.hypot((px - h.cx) / Math.max(1, h.rx), (py - h.cy) / Math.max(1, h.ry));
        if (normD <= 1.0) {
          h.surface.heat = 1.0;
          callbacks.onAudioHint('lock', 0.9);
          callbacks.onOpenPersona(h.surface.persona);
          return;
        }
      }

      // Click an eerie surface memory flash spot
      for (const fh of flashHits) {
        if (Math.hypot(px - fh.x, py - fh.y) <= fh.r) {
          fh.spot.cooldown = 4.2;
          triggerFlash(fh.spot.flash, nx, ny);
          return;
        }
      }
    },

    triggerExternalFlash() {
      if (flashes.length === 0) return;
      const spec = flashes[externalFlashIndex % flashes.length];
      externalFlashIndex++;
      triggerFlash(spec, 0.52, 0.47);
    },

    render(ctx, width, height, dtSec, elapsedSec, input) {
      lastWidth = width;
      lastHeight = height;
      const dt = clamp(dtSec, 0.001, 0.05);
      const env = normalizeEnv(input, width, height);
      const minDim = Math.min(width, height);

      bank.ensurePalette(env.tuning.cloudPalette);

      if (env.overseer >= 0.24 && prevOverseer < 0.24) {
        audioGate.emit(callbacks, 'overseer_ping', elapsedSec, 1.5, env.overseer);
      }
      prevOverseer = env.overseer;

      // Fluid inertia & slow breathing plane drift (freezes gently under Overseer)
      const motionScale = 1 - env.overseer * 0.85;
      if (!dragging) {
        panX = wrapMod(panX + (velX + 0.0035 * motionScale) * dt, PLANE_W);
        panY = wrapMod(panY + velY * dt, PLANE_H);
        velX *= Math.exp(-dt * 2.9);
        velY *= Math.exp(-dt * 2.9);
      }

      // Age gaze trail
      for (let i = gazeTrail.length - 1; i >= 0; i--) {
        gazeTrail[i].age += dt;
        if (gazeTrail[i].age > 1.35) gazeTrail.splice(i, 1);
      }

      // 1. Deep Atmospheric Midnight Void Backdrop (Palette-Driven, Zero Stars)
      const bg = ctx.createRadialGradient(
        width * 0.52,
        height * 0.46,
        minDim * 0.06,
        width * 0.5,
        height * 0.5,
        Math.hypot(width, height) * 0.68
      );
      bg.addColorStop(0, rgba(mixRgb(env.palette.voidMid, COL_ASH_DARK, env.ash * 0.55), 1));
      bg.addColorStop(0.62, rgba(mixRgb(env.palette.voidDeep, { r: 10, g: 13, b: 18 }, env.ash * 0.5), 1));
      bg.addColorStop(1, '#04060a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      const scaleX = width * 0.94;
      const scaleY = height * 1.1;
      const toScreen = (wx: number, wy: number, parallax = 1.0): { x: number; y: number } => {
        const dx = cyclicDelta(wx, panX * parallax, PLANE_W);
        const dy = cyclicDelta(wy, panY * parallax, PLANE_H);
        return {
          x: width * 0.5 + dx * scaleX,
          y: height * 0.49 + dy * scaleY,
        };
      };

      // Update rolling clouds
      for (const c of clouds) {
        c.wx = wrapMod(c.wx + c.vx * dt * motionScale, PLANE_W);
        c.wy = wrapMod(c.wy + c.vy * dt * motionScale, PLANE_H);
      }

      const drawCloudLayer = (targetLayer: 0 | 1 | 2) => {
        if (!bank.deepCloud || !bank.midVapor) return;
        ctx.save();
        for (const c of clouds) {
          if (c.layer !== targetLayer) continue;
          const parallax = targetLayer === 0 ? 0.55 : targetLayer === 1 ? 0.88 : 1.15;
          const p = toScreen(c.wx, c.wy, parallax);
          const rad = c.size * minDim * (0.94 + 0.08 * Math.sin(elapsedSec * 0.55 + c.phase));
          if (p.x < -rad || p.x > width + rad || p.y < -rad || p.y > height + rad) continue;

          // Foreground mist gently parts away from the user's warm tactile gaze!
          let ox = 0;
          let oy = 0;
          let partFade = 1;
          if (targetLayer >= 1 && input.pointerActive) {
            const pdx = p.x - env.px;
            const pdy = p.y - env.py;
            const pdist = Math.hypot(pdx, pdy);
            const influence = Math.max(0, 1 - pdist / (minDim * 0.36));
            if (influence > 0 && pdist > 1) {
              const push = influence * influence * 46;
              ox = (pdx / pdist) * push;
              oy = (pdy / pdist) * push;
              partFade = 1 - influence * 0.48;
            }
          }

          const sprite =
            env.ash > 0.65 && bank.ashCloud && targetLayer >= 1
              ? bank.ashCloud
              : targetLayer === 0
                ? bank.deepCloud
                : bank.midVapor;

          ctx.globalAlpha = c.alpha * partFade * (1 - env.overseer * 0.45);
          ctx.drawImage(sprite, p.x + ox - rad, p.y + oy - rad, rad * 2, rad * 2);
        }
        ctx.restore();
      };

      // 2. Deep Under-Cloud Layer
      drawCloudLayer(0);

      // 3. Emerging & Sinking Tactile Material Surfaces (Plaster, Glass, Woodgrain, Fogged Mirror)
      surfaceHits = [];
      const auditNodes: OverseerAuditNode[] = [];
      let hoveredSurfaceLabel = '';

      for (const s of surfaces) {
        const p = toScreen(s.wx, s.wy, 1.0);
        const rx = Math.min(width * 0.3, minDim * 0.42);
        const ry = rx * 0.68;

        if (p.x < -rx * 1.2 || p.x > width + rx * 1.2 || p.y < -ry * 1.2 || p.y > height + ry * 1.2) {
          // Soft warm off-screen mist glow along border hinting at submerged surface
          const ang = Math.atan2(p.y - height * 0.5, p.x - width * 0.5);
          const ex = clamp(width * 0.5 + Math.cos(ang) * (width * 0.46), 30, width - 30);
          const ey = clamp(height * 0.5 + Math.sin(ang) * (height * 0.4), 76, height - 96);
          if (bank.warmBloom) {
            ctx.save();
            ctx.globalAlpha = 0.24 * (1 - env.overseer * 0.6);
            ctx.drawImage(bank.warmBloom, ex - 36, ey - 36, 72, 72);
            ctx.restore();
          }
          continue;
        }

        // Slow natural emergence wave + warm tactile gaze heating
        const waveEmerge = 0.44 + 0.2 * Math.sin(elapsedSec * 0.48 + s.emergePhase);
        const gazeDist = input.pointerActive
          ? Math.hypot((env.px - p.x) / rx, (env.py - p.y) / ry)
          : 9;
        const isGazed = gazeDist < 1.15;
        if (isGazed) {
          const warmRate = (1.15 - gazeDist) * (input.pointerDown ? 1.55 : 0.95);
          s.heat = clamp(s.heat + dt * warmRate, 0, 1);
          hoveredSurfaceLabel = `${s.persona.roomLabel} (${MATERIAL_LABELS[s.material].toLowerCase()})`;
          audioGate.emit(callbacks, 'hover', elapsedSec, 1.4, 0.35 + s.heat * 0.35);
        } else {
          // Gentle sink back into baseline breathing emergence
          const centerBonus = Math.exp(-Math.pow(Math.hypot(p.x - width * 0.5, p.y - height * 0.5) / (minDim * 0.52), 2)) * 0.32;
          const restHeat = clamp(0.16 + centerBonus, 0.14, 0.52);
          s.heat = lerp(s.heat, restHeat, 1 - Math.exp(-dt * 0.85));
        }

        const presence = clamp(waveEmerge * 0.42 + s.heat * 0.72, 0.18, 1);
        const pCol = mixRgb(parseHexColor(s.persona.accentColor, env.palette.warmGlow), COL_ASH, env.ash * 0.82);

        // Warm subsurface halo bleeding into surrounding cloud
        if (bank.warmBloom) {
          ctx.save();
          ctx.globalAlpha = (0.28 + presence * 0.5) * (1 - env.ash * 0.45) * (1 - env.overseer * 0.5);
          const haloW = rx * 2.8;
          const haloH = ry * 2.8;
          ctx.drawImage(bank.warmBloom, p.x - haloW * 0.5, p.y - haloH * 0.5, haloW, haloH);
          ctx.restore();
        }

        // Feathered Tactile Material + Crystallizing Persona Room (NEVER a hard rectangle!)
        const img = getLoadedImage(assets, s.persona.imageKey);
        const matTex = materialBank.textures[s.material];
        const matGrainAlpha = lerp(0.76, 0.24, smoothstep(0.25, 0.95, s.heat));
        const plate = surfaceCompositor.prepare(
          img,
          s.persona.accentColor,
          env.ash,
          env.overseer * 0.5,
          s.seed,
          lerp(0.95, 0.32, presence),
          matTex,
          matGrainAlpha
        );

        if (plate) {
          ctx.save();
          const breatheScale = 0.94 + presence * 0.1;
          const dw = rx * 2.15 * breatheScale;
          const dh = ry * 2.15 * breatheScale;
          ctx.globalAlpha = clamp(0.32 + presence * 0.64, 0, 0.96);
          ctx.drawImage(plate, p.x - dw * 0.5, p.y - dh * 0.5, dw, dh);
          ctx.restore();
        }

        // Tactile material specular graze shimmer when warmed by pointer gaze
        if (s.heat > 0.35 && env.overseer < 0.7) {
          ctx.save();
          const sheenAlpha = smoothstep(0.35, 0.95, s.heat) * 0.22 * (1 - env.ash * 0.5);
          const sheenGrad = ctx.createLinearGradient(p.x - rx, p.y - ry * 0.5, p.x + rx, p.y + ry * 0.5);
          sheenGrad.addColorStop(0, rgba(pCol, 0));
          sheenGrad.addColorStop(0.5, rgba(env.paperTone, sheenAlpha));
          sheenGrad.addColorStop(1, rgba(pCol, 0));
          ctx.fillStyle = sheenGrad;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, rx * 0.88, ry * 0.72, -0.18, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Low-humanity magnetic contour filaments tracing the submerged surface
        drawMagneticContourFilaments(ctx, p.x, p.y, rx * 0.88, ry * 0.82, env.ash, elapsedSec, s.seed, 4);

        // Hushed editorial room & material caption safely above .ds-console
        if (presence > 0.42) {
          const capAlpha = smoothstep(0.42, 0.8, presence);
          const maxCapY = height - (height < 460 ? 84 : 118);
          const capY = clamp(p.y + ry * 0.82, 92, maxCapY);
          drawTextCentered(
            ctx,
            s.persona.roomLabel,
            p.x,
            capY,
            `italic ${height < 460 ? 13 : 15.5}px ${FONT_SERIF}`,
            rgba(env.paperTone, capAlpha * 0.92)
          );
          drawTextCentered(
            ctx,
            s.heat > 0.62 ? `${MATERIAL_LABELS[s.material]}  ·  CLICK TO ENTER` : MATERIAL_LABELS[s.material],
            p.x,
            capY + 17,
            `500 9px ${FONT_MONO}`,
            rgba(pCol, capAlpha * 0.78)
          );
        }

        surfaceHits.push({ surface: s, cx: p.x, cy: p.y, rx: rx * 0.88, ry: ry * 0.85 });
        auditNodes.push({ x: p.x, y: p.y, r: Math.min(rx, ry), label: s.persona.tagLabel });
      }

      // 4. Mid-Depth Rolling Cloud Veil
      drawCloudLayer(1);

      // 5. Hidden Surface-Texture Memory Flash Spots (bloom when warmed by tactile gaze)
      flashHits = [];
      for (const spot of flashSpots) {
        if (spot.cooldown > 0) spot.cooldown = Math.max(0, spot.cooldown - dt);
        const p = toScreen(spot.wx, spot.wy, 1.0);
        if (p.x < -60 || p.x > width + 60 || p.y < -60 || p.y > height + 60) continue;

        const d = input.pointerActive ? Math.hypot(env.px - p.x, env.py - p.y) : 9999;
        const near = d < minDim * 0.14;
        if (near && env.overseer < 0.75) {
          spot.heat = clamp(spot.heat + dt * 1.1, 0, 1);
          if (spot.heat >= 0.78 && spot.cooldown <= 0) {
            spot.cooldown = 6.2;
            spot.heat = 0.2;
            triggerFlash(spot.flash, clamp(p.x / width, 0.16, 0.84), clamp(p.y / height, 0.22, 0.72));
          }
        } else {
          spot.heat = Math.max(0, spot.heat - dt * 0.45);
        }

        const fCol = mixRgb(parseHexColor(spot.flash.accentColor, env.palette.warmGlow), COL_ASH, env.ash * 0.78);
        const pulse = 0.65 + 0.35 * Math.sin(elapsedSec * 1.9 + spot.seed);
        const glowR = 26 + spot.heat * 36;
        const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, glowR);
        grad.addColorStop(0, rgba(fCol, (0.28 + spot.heat * 0.48) * pulse * (1 - env.overseer * 0.6)));
        grad.addColorStop(0.55, rgba(fCol, 0.1 * pulse));
        grad.addColorStop(1, rgba(fCol, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Subtle warming progress arc only while actively hovering the texture echo
        if (spot.heat > 0.15 && spot.cooldown <= 0) {
          ctx.save();
          ctx.strokeStyle = rgba(env.paperTone, spot.heat * 0.62);
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 16, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * spot.heat);
          ctx.stroke();
          ctx.restore();
        }

        flashHits.push({ spot, x: p.x, y: p.y, r: 34 });
      }

      // 6. Foreground Silky Mist Drift
      drawCloudLayer(2);

      // 7. Warm Tactile Gaze Halo & Soft Fading Gaze Trail
      if (gazeTrail.length > 1 && env.overseer < 0.85) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (const pt of gazeTrail) {
          const life = 1 - pt.age / 1.35;
          if (life <= 0) continue;
          const r = minDim * (0.045 + (1 - life) * 0.055);
          const g = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, r);
          g.addColorStop(0, rgba(env.warmAccent, life * 0.12 * (1 - env.overseer)));
          g.addColorStop(1, rgba(env.warmAccent, 0));
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (input.pointerActive && env.overseer < 0.85) {
        const gR = minDim * (input.pointerDown ? 0.13 : 0.095);
        const gazeG = ctx.createRadialGradient(env.px, env.py, 2, env.px, env.py, gR);
        gazeG.addColorStop(0, rgba(env.warmAccent, 0.16 * (1 - env.overseer)));
        gazeG.addColorStop(0.6, rgba(env.softMist, 0.06));
        gazeG.addColorStop(1, rgba(env.warmAccent, 0));
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = gazeG;
        ctx.beginPath();
        ctx.arc(env.px, env.py, gR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      statusGate.update(
        callbacks,
        hoveredSurfaceLabel
          ? `Warming surface: ${hoveredSurfaceLabel} — click to enter room.`
          : 'Drag to drift over submerged room surfaces; linger over plaster, wood, glass, or mirror to warm memories.'
      );

      // 8. Active Live-Tuned Memory Flash Overlay
      if (activeFlash) {
        activeFlash.age += dt;
        if (activeFlash.age >= activeFlash.duration) {
          activeFlash = null;
        } else {
          renderStyledMemoryFlash(ctx, activeFlash, assets, flashCompositor, bank, width, height, elapsedSec, env);
        }
      }

      // 9. Anomaly Bleed Edge Fissures
      drawAnomalyFissures(ctx, width, height, env.bleed01, env.ash, elapsedSec);

      // 10. Live-Tuned Overseer Intrusion
      renderStyledOverseerIntrusion(ctx, width, height, elapsedSec, env, auditNodes);

      drawEdgeVignette(ctx, width, height, env.palette.voidDeep, 0.62 + env.ash * 0.18);
      drawFilmGrain(ctx, bank, width, height, 0.05 + env.ash * 0.07, elapsedSec);
    },

    dispose() {
      bank.dispose();
      materialBank.dispose();
      surfaceCompositor.dispose();
      flashCompositor.dispose();
      surfaceHits = [];
      flashHits = [];
      gazeTrail = [];
      activeFlash = null;
    },
  };
}

// ---------------------------------------------------------------------------
// Concept C5: c5_resonant_cloud — The Breathing Fog & Acoustic Ripples
// ---------------------------------------------------------------------------

interface LivingCloudCell {
  wx: number;
  wy: number;
  vx: number;
  vy: number;
  dispX: number; // physical fluid pointer displacement
  dispY: number;
  size: number;
  depth: 0 | 1 | 2;
  alpha: number;
  phase: number;
}

interface AcousticRipple {
  x: number; // screen-relative or world-anchored in px
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
  warm: boolean;
  seed: number;
}

interface WakeNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
}

interface ResonantPersonaPocket {
  persona: DreamPersonaPreview;
  wx: number;
  wy: number;
  resonance: number; // 0..1 pulled up from fog by acoustic ripples / wake
  seed: number;
  breathOffset: number;
}

interface ResonantFlashPocket {
  flash: MemoryFlashSpec;
  wx: number;
  wy: number;
  resonance: number;
  cooldown: number;
  seed: number;
}

function createResonantCloudWorld(
  assets: DreamAssetBank,
  personas: DreamPersonaPreview[],
  flashes: MemoryFlashSpec[],
  callbacks: DreamWorldCallbacks
): DreamWorldInstance {
  const bank = createCloudStampBank();
  const presenceCompositor = createFeatheredPlateCompositor(360, 260);
  const flashCompositor = createFeatheredPlateCompositor(384, 256);
  const audioGate = new AudioGate();
  const statusGate = new StatusGate();

  const CLOUD_W = 2.2;
  const CLOUD_H = 1.6;

  // 38 living breathing vapor cells responding physically to pointer flow
  const cloudCells: LivingCloudCell[] = Array.from({ length: 38 }, (_, i) => ({
    wx: hash1(i * 17.3 + 1.9) * CLOUD_W,
    wy: hash1(i * 23.7 + 4.3) * CLOUD_H,
    vx: (hash1(i * 9.7) - 0.5) * 0.014,
    vy: (hash1(i * 13.1) - 0.5) * 0.011,
    dispX: 0,
    dispY: 0,
    size: 0.24 + hash1(i * 7.9) * 0.34,
    depth: (i < 13 ? 0 : i < 27 ? 1 : 2) as 0 | 1 | 2,
    alpha: i < 13 ? 0.52 : i < 27 ? 0.42 : 0.34,
    phase: hash1(i * 37.3) * Math.PI * 2,
  }));

  // Submerged glossy Persona presences inside the breathing fog
  const personaPockets: ResonantPersonaPocket[] = personas.map((persona, idx) => {
    let wx = CLOUD_W * 0.5;
    let wy = CLOUD_H * 0.5;
    if (idx === 0) {
      // Slightly right of center so frame 1 glows cleanly clear of .ds-plaquette
      wx = CLOUD_W * 0.5 + 0.13;
      wy = CLOUD_H * 0.5 - 0.01;
    } else if (idx === 1) {
      wx = CLOUD_W * 0.5 - 0.32;
      wy = CLOUD_H * 0.5 + 0.14;
    } else {
      const ang = ((idx - 1) / Math.max(1, personas.length - 1)) * Math.PI * 1.9 + 0.6;
      wx = wrapMod(CLOUD_W * 0.5 + Math.cos(ang) * (0.52 + (idx % 2) * 0.22), CLOUD_W);
      wy = wrapMod(CLOUD_H * 0.5 + Math.sin(ang) * (0.3 + ((idx + 1) % 2) * 0.18), CLOUD_H);
    }
    return {
      persona,
      wx,
      wy,
      resonance: idx === 0 ? 0.56 : 0.18,
      seed: 45.2 + idx * 21.7,
      breathOffset: idx * 1.6,
    };
  });

  // Hidden acoustic Memory Flash pockets drifting gently inside the mist
  const flashPockets: ResonantFlashPocket[] = flashes.map((flash, idx) => {
    const ang = (idx / Math.max(1, flashes.length)) * Math.PI * 2 + 0.35;
    return {
      flash,
      wx: wrapMod(CLOUD_W * 0.5 + Math.cos(ang) * (0.34 + (idx % 2) * 0.26), CLOUD_W),
      wy: wrapMod(CLOUD_H * 0.5 + Math.sin(ang) * (0.22 + (idx % 3) * 0.14), CLOUD_H),
      resonance: 0,
      cooldown: 0,
      seed: 210 + idx * 14.3,
    };
  });

  let panX = CLOUD_W * 0.5;
  let panY = CLOUD_H * 0.5;
  let velX = 0;
  let velY = 0;
  let dragging = false;
  let prevNx = 0.5;
  let prevNy = 0.5;
  let dragDist = 0;
  let moveAccum = 0;
  let ambientRippleTimer = 0.4;
  let prevOverseer = 0;
  let externalFlashIndex = 0;
  let activeFlash: ActiveFlashState | null = null;
  let lastWidth = 1280;
  let lastHeight = 720;
  let lastElapsed = 0;

  let ripples: AcousticRipple[] = [];
  let wakes: WakeNode[] = [];

  interface PocketHit {
    pocket: ResonantPersonaPocket;
    x: number;
    y: number;
    r: number;
  }
  let pocketHits: PocketHit[] = [];

  interface FlashPocketHit {
    pocket: ResonantFlashPocket;
    x: number;
    y: number;
    r: number;
  }
  let flashPocketHits: FlashPocketHit[] = [];

  function spawnRipple(x: number, y: number, strength: number, warm: boolean): void {
    const maxR = Math.min(lastWidth, lastHeight) * (0.24 + strength * 0.22);
    ripples.push({
      x,
      y,
      radius: 10,
      maxRadius: maxR,
      strength,
      warm,
      seed: hash1(x * 0.03 + y * 0.05 + lastElapsed * 7.1) * 100,
    });
    if (ripples.length > 20) ripples.shift();
  }

  function triggerFlash(spec: MemoryFlashSpec, nx: number, ny: number): void {
    activeFlash = {
      spec,
      age: 0,
      duration: 2.7,
      nx,
      ny,
    };
    spawnRipple(nx * lastWidth, ny * lastHeight, 1.0, true);
    callbacks.onTriggerFlash(spec);
    callbacks.onAudioHint('flash', 0.9);
  }

  return {
    id: 'c5_resonant_cloud',

    reset() {
      panX = CLOUD_W * 0.5;
      panY = CLOUD_H * 0.5;
      velX = 0;
      velY = 0;
      dragging = false;
      dragDist = 0;
      moveAccum = 0;
      ambientRippleTimer = 0.4;
      prevOverseer = 0;
      activeFlash = null;
      ripples = [];
      wakes = [];
      audioGate.reset();
      statusGate.reset();
      for (const c of cloudCells) {
        c.dispX = 0;
        c.dispY = 0;
      }
      for (let i = 0; i < personaPockets.length; i++) {
        personaPockets[i].resonance = i === 0 ? 0.56 : 0.18;
      }
      for (const f of flashPockets) {
        f.resonance = 0;
        f.cooldown = 0;
      }
    },

    onWheel(deltaX, deltaY) {
      velX += clamp(deltaX * 0.0008, -0.34, 0.34);
      velY += clamp(deltaY * 0.0008, -0.34, 0.34);
      if (Math.abs(deltaX) < 1 && Math.abs(deltaY) > 1) {
        velX += clamp(deltaY * 0.0005, -0.24, 0.24);
      }
      spawnRipple(lastWidth * 0.5, lastHeight * 0.5, 0.62, false);
      audioGate.emit(callbacks, 'ripple', lastElapsed, 0.35, 0.42);
    },

    onPointerDown(nx, ny) {
      dragging = true;
      prevNx = nx;
      prevNy = ny;
      dragDist = 0;
      velX *= 0.3;
      velY *= 0.3;
      spawnRipple(nx * lastWidth, ny * lastHeight, 0.92, true);
      audioGate.emit(callbacks, 'ripple', lastElapsed, 0.25, 0.7);
    },

    onPointerMove(nx, ny, _dx, _dy, down) {
      const dnx = nx - prevNx;
      const dny = ny - prevNy;
      prevNx = nx;
      prevNy = ny;
      const step = Math.hypot(dnx, dny);

      if (step > 0.002) {
        const px = nx * lastWidth;
        const py = ny * lastHeight;
        wakes.push({
          x: px,
          y: py,
          vx: dnx * lastWidth * 0.35,
          vy: dny * lastHeight * 0.35,
          age: 0,
          maxAge: 1.55,
        });
        if (wakes.length > 26) wakes.shift();

        moveAccum += step;
        if (moveAccum >= (down ? 0.048 : 0.072)) {
          moveAccum = 0;
          spawnRipple(px, py, down ? 0.78 : 0.52, down);
          audioGate.emit(callbacks, 'ripple', lastElapsed, 0.34, down ? 0.55 : 0.32);
        }
      }

      if (down && dragging) {
        dragDist += step;
        const sx = -dnx * 1.05;
        const sy = -dny * 0.82;
        panX = wrapMod(panX + sx, CLOUD_W);
        panY = wrapMod(panY + sy, CLOUD_H);
        velX = lerp(velX, sx * 15, 0.3);
        velY = lerp(velY, sy * 15, 0.3);
      }
    },

    onPointerUp(nx, ny) {
      const wasClick = dragging && dragDist < 0.036;
      dragging = false;
      if (!wasClick) return;
      const px = nx * lastWidth;
      const py = ny * lastHeight;

      for (let i = pocketHits.length - 1; i >= 0; i--) {
        const hit = pocketHits[i];
        if (Math.hypot(px - hit.x, py - hit.y) <= hit.r) {
          hit.pocket.resonance = 1.0;
          spawnRipple(hit.x, hit.y, 1.0, true);
          callbacks.onAudioHint('lock', 0.92);
          callbacks.onOpenPersona(hit.pocket.persona);
          return;
        }
      }

      for (const fhit of flashPocketHits) {
        if (Math.hypot(px - fhit.x, py - fhit.y) <= fhit.r) {
          fhit.pocket.cooldown = 4.5;
          triggerFlash(fhit.pocket.flash, nx, ny);
          return;
        }
      }
    },

    triggerExternalFlash() {
      if (flashes.length === 0) return;
      const spec = flashes[externalFlashIndex % flashes.length];
      externalFlashIndex++;
      triggerFlash(spec, 0.5, 0.48);
    },

    render(ctx, width, height, dtSec, elapsedSec, input) {
      lastWidth = width;
      lastHeight = height;
      lastElapsed = elapsedSec;
      const dt = clamp(dtSec, 0.001, 0.05);
      const env = normalizeEnv(input, width, height);
      const minDim = Math.min(width, height);

      bank.ensurePalette(env.tuning.cloudPalette);

      if (env.overseer >= 0.24 && prevOverseer < 0.24) {
        audioGate.emit(callbacks, 'overseer_ping', elapsedSec, 1.5, env.overseer);
      }
      prevOverseer = env.overseer;

      const fluidAlive = 1 - env.overseer * 0.88;
      // Slow meditative 7.5-second lung-like cloud breath cycle
      const globalBreath = Math.sin(elapsedSec * 0.84) * fluidAlive;

      if (!dragging) {
        panX = wrapMod(panX + (velX + 0.003 * fluidAlive) * dt, CLOUD_W);
        panY = wrapMod(panY + velY * dt, CLOUD_H);
        velX *= Math.exp(-dt * 2.5);
        velY *= Math.exp(-dt * 2.5);
      }

      // Gentle ambient breath ripples even when resting so the fog feels alive & eerie
      ambientRippleTimer -= dt * fluidAlive;
      if (ambientRippleTimer <= 0 && ripples.length < 4 && env.overseer < 0.65) {
        ambientRippleTimer = 2.6 + hash1(elapsedSec * 3.7) * 1.8;
        const rx = width * (0.36 + hash1(elapsedSec * 5.3) * 0.34);
        const ry = height * (0.34 + hash1(elapsedSec * 7.9) * 0.3);
        spawnRipple(rx, ry, 0.42, false);
      }

      // 1. Deep Breathing Fog Backdrop (Palette-Reactive, Zero Stars)
      const bg = ctx.createRadialGradient(
        width * 0.5 + globalBreath * 18,
        height * 0.48 - globalBreath * 10,
        minDim * (0.08 + globalBreath * 0.02),
        width * 0.5,
        height * 0.5,
        Math.hypot(width, height) * 0.66
      );
      bg.addColorStop(0, rgba(mixRgb(env.palette.voidMid, COL_ASH_DARK, env.ash * 0.55), 1));
      bg.addColorStop(0.58, rgba(mixRgb(env.palette.voidDeep, { r: 10, g: 13, b: 19 }, env.ash * 0.5), 1));
      bg.addColorStop(1, '#04060a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      const scaleX = width * 0.96;
      const scaleY = height * 1.12;
      const toScreen = (wx: number, wy: number, parallax = 1.0): { x: number; y: number } => {
        const dx = cyclicDelta(wx, panX * parallax, CLOUD_W);
        const dy = cyclicDelta(wy, panY * parallax, CLOUD_H);
        return {
          x: width * 0.5 + dx * scaleX,
          y: height * 0.49 + dy * scaleY,
        };
      };

      // Update wakes
      for (let i = wakes.length - 1; i >= 0; i--) {
        const w = wakes[i];
        w.age += dt;
        w.x += w.vx * dt * 0.65 * fluidAlive;
        w.y += w.vy * dt * 0.65 * fluidAlive;
        w.vx *= Math.exp(-dt * 2.2);
        w.vy *= Math.exp(-dt * 2.2);
        if (w.age >= w.maxAge) wakes.splice(i, 1);
      }

      // Update acoustic ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (72 + r.strength * 56) * dt * (0.2 + fluidAlive * 0.8);
        if (r.radius >= r.maxRadius) ripples.splice(i, 1);
      }

      // Update living breathing cloud cells with physical pointer displacement & spring return
      for (const cell of cloudCells) {
        cell.wx = wrapMod(cell.wx + cell.vx * dt * fluidAlive, CLOUD_W);
        cell.wy = wrapMod(cell.wy + cell.vy * dt * fluidAlive, CLOUD_H);
        const par = cell.depth === 0 ? 0.6 : cell.depth === 1 ? 0.92 : 1.18;
        const p = toScreen(cell.wx, cell.wy, par);

        if (input.pointerActive && env.overseer < 0.8) {
          const dx = p.x + cell.dispX - env.px;
          const dy = p.y + cell.dispY - env.py;
          const d = Math.hypot(dx, dy);
          const pushRadius = minDim * (input.pointerDown ? 0.34 : 0.25);
          if (d < pushRadius && d > 1) {
            const force = Math.pow(1 - d / pushRadius, 1.6) * (input.pointerDown ? 185 : 115);
            cell.dispX += (dx / d) * force * dt;
            cell.dispY += (dy / d) * force * dt;
          }
        }
        // Silky fluid spring-damped return
        const damp = Math.exp(-dt * 1.45);
        cell.dispX *= damp;
        cell.dispY *= damp;
      }

      const drawLivingCloudDepth = (depth: 0 | 1 | 2) => {
        if (!bank.deepCloud || !bank.midVapor) return;
        ctx.save();
        for (const cell of cloudCells) {
          if (cell.depth !== depth) continue;
          const par = depth === 0 ? 0.6 : depth === 1 ? 0.92 : 1.18;
          const p = toScreen(cell.wx, cell.wy, par);
          const cellBreath = 1 + (globalBreath * 0.07 + Math.sin(elapsedSec * 0.72 + cell.phase) * 0.05) * fluidAlive;
          const rad = cell.size * minDim * cellBreath;
          const drawX = p.x + cell.dispX;
          const drawY = p.y + cell.dispY;
          if (drawX < -rad || drawX > width + rad || drawY < -rad || drawY > height + rad) continue;

          const sprite =
            env.ash > 0.62 && bank.ashCloud && depth >= 1
              ? bank.ashCloud
              : depth === 0
                ? bank.deepCloud
                : bank.midVapor;

          ctx.globalAlpha = cell.alpha * (1 - env.overseer * 0.45);
          ctx.drawImage(sprite, drawX - rad, drawY - rad, rad * 2, rad * 2);
        }
        ctx.restore();
      };

      // 2. Deep Breathing Cloud Bed
      drawLivingCloudDepth(0);

      // 3. Submerged Glossy Persona Presences Excited by Acoustic Ripples & Wake
      pocketHits = [];
      const auditNodes: OverseerAuditNode[] = [];
      let resonatedName = '';

      for (const pocket of personaPockets) {
        const p = toScreen(pocket.wx, pocket.wy, 1.0);
        const baseR = Math.min(minDim * 0.24, 168);

        if (p.x < -baseR * 1.3 || p.x > width + baseR * 1.3 || p.y < -baseR * 1.3 || p.y > height + baseR * 1.3) {
          // Soft eerie submerged glow along viewport edge
          const ang = Math.atan2(p.y - height * 0.5, p.x - width * 0.5);
          const ex = clamp(width * 0.5 + Math.cos(ang) * (width * 0.46), 30, width - 30);
          const ey = clamp(height * 0.5 + Math.sin(ang) * (height * 0.4), 76, height - 96);
          if (bank.warmBloom) {
            ctx.save();
            ctx.globalAlpha = 0.24 * (1 - env.overseer * 0.6);
            ctx.drawImage(bank.warmBloom, ex - 34, ey - 34, 68, 68);
            ctx.restore();
          }
          continue;
        }

        // Excite resonance from pointer proximity AND passing acoustic ripple wave-fronts!
        let excitation = 0;
        if (input.pointerActive) {
          const pd = Math.hypot(env.px - p.x, env.py - p.y);
          if (pd < baseR * 1.55) {
            excitation += (1 - pd / (baseR * 1.55)) * 1.35;
          }
        }
        for (const r of ripples) {
          const distToFront = Math.abs(Math.hypot(r.x - p.x, r.y - p.y) - r.radius);
          if (distToFront < 44) {
            const frontHit = (1 - distToFront / 44) * r.strength * (1 - r.radius / r.maxRadius);
            excitation += frontHit * 2.1;
          }
        }

        if (excitation > 0.08) {
          pocket.resonance = clamp(pocket.resonance + dt * excitation * 1.05, 0, 1);
          if (pocket.resonance > 0.55) {
            resonatedName = pocket.persona.roomLabel;
            audioGate.emit(callbacks, 'hover', elapsedSec, 1.5, 0.42);
          }
        } else {
          // Gently melts back into the breathing fog while keeping a faint eerie rest pulse near center
          const centerSoft = Math.exp(-Math.pow(Math.hypot(p.x - width * 0.5, p.y - height * 0.5) / (minDim * 0.46), 2)) * 0.34;
          const rest = clamp(0.14 + centerSoft, 0.12, 0.48);
          pocket.resonance = lerp(pocket.resonance, rest, 1 - Math.exp(-dt * 0.62));
        }

        const res = pocket.resonance;
        const pCol = mixRgb(parseHexColor(pocket.persona.accentColor, env.palette.warmGlow), COL_ASH, env.ash * 0.82);

        // Submerged glossy liquid-vapor surface shimmer beneath the presence
        if (bank.warmBloom) {
          ctx.save();
          ctx.globalAlpha = (0.24 + res * 0.58) * (1 - env.ash * 0.45) * (1 - env.overseer * 0.52);
          const glowS = baseR * (2.2 + res * 0.55);
          ctx.drawImage(bank.warmBloom, p.x - glowS * 0.5, p.y - glowS * 0.5, glowS, glowS);
          ctx.restore();
        }

        // Organic harmonic resonance rings undulating around the submerged surface
        ctx.save();
        for (let ring = 0; ring < 2; ring++) {
          const rRad = baseR * (0.64 + ring * 0.24 + res * 0.14);
          ctx.strokeStyle = rgba(ring === 0 ? pCol : env.softMist, (0.12 + res * 0.32) * (1 - env.overseer * 0.6));
          ctx.lineWidth = ring === 0 ? 1.15 : 0.8;
          ctx.beginPath();
          const segs = 40;
          for (let s = 0; s <= segs; s++) {
            const a = (s / segs) * Math.PI * 2;
            const wobble = Math.sin(a * 4 + elapsedSec * 1.4 + pocket.breathOffset + ring) * (3 + res * 5);
            const rx = p.x + Math.cos(a) * (rRad * 1.18 + wobble);
            const ry = p.y + Math.sin(a) * (rRad * 0.8 + wobble * 0.7);
            if (s === 0) ctx.moveTo(rx, ry);
            else ctx.lineTo(rx, ry);
          }
          ctx.closePath();
          ctx.stroke();
        }
        ctx.restore();

        // Emerging wiped-face Persona silhouette/tableau rising through feathered cloud mist
        if (res > 0.22) {
          const img = getLoadedImage(assets, pocket.persona.imageKey);
          const plate = presenceCompositor.prepare(
            img,
            pocket.persona.accentColor,
            env.ash,
            env.overseer * 0.55,
            pocket.seed,
            lerp(1.05, 0.35, res)
          );
          if (plate) {
            ctx.save();
            const riseY = (1 - res) * 14 + globalBreath * 4;
            const dw = baseR * (1.75 + res * 0.42);
            const dh = dw * 0.72;
            ctx.globalAlpha = smoothstep(0.22, 0.85, res) * 0.92;
            ctx.drawImage(plate, p.x - dw * 0.5, p.y - dh * 0.5 + riseY, dw, dh);
            ctx.restore();
          }
        }

        // Low-H magnetic contour filaments
        drawMagneticContourFilaments(ctx, p.x, p.y, baseR * 0.95, baseR * 0.72, env.ash, elapsedSec, pocket.seed, 4);

        // Hushed caption safely above .ds-console
        if (res > 0.44) {
          const capAlpha = smoothstep(0.44, 0.82, res);
          const maxCapY = height - (height < 460 ? 84 : 118);
          const capY = clamp(p.y + baseR * 0.78, 92, maxCapY);
          drawTextCentered(
            ctx,
            pocket.persona.roomLabel,
            p.x,
            capY,
            `italic ${height < 460 ? 13 : 15.5}px ${FONT_SERIF}`,
            rgba(env.paperTone, capAlpha * 0.92)
          );
          if (res > 0.64) {
            drawTextCentered(
              ctx,
              `${pocket.persona.tagLabel}  ·  CLICK PRESENCE TO ENTER`,
              p.x,
              capY + 17,
              `500 9px ${FONT_MONO}`,
              rgba(pCol, capAlpha * 0.8)
            );
          }
        }

        pocketHits.push({ pocket, x: p.x, y: p.y, r: Math.max(54, baseR * 0.92) });
        auditNodes.push({ x: p.x, y: p.y, r: baseR * 0.78, label: pocket.persona.tagLabel });
      }

      // 4. Mid-Depth Living Cloud Layer
      drawLivingCloudDepth(1);

      // 5. Hidden Acoustic Memory Flash Pockets
      flashPocketHits = [];
      for (const fp of flashPockets) {
        if (fp.cooldown > 0) fp.cooldown = Math.max(0, fp.cooldown - dt);
        const p = toScreen(fp.wx, fp.wy, 1.0);
        if (p.x < -70 || p.x > width + 70 || p.y < -70 || p.y > height + 70) continue;

        let excite = 0;
        if (input.pointerActive) {
          const d = Math.hypot(env.px - p.x, env.py - p.y);
          if (d < minDim * 0.15) excite += (1 - d / (minDim * 0.15)) * 1.45;
        }
        for (const r of ripples) {
          const distToFront = Math.abs(Math.hypot(r.x - p.x, r.y - p.y) - r.radius);
          if (distToFront < 38) {
            excite += (1 - distToFront / 38) * r.strength * 1.5;
          }
        }

        if (excite > 0.12 && env.overseer < 0.75) {
          fp.resonance = clamp(fp.resonance + dt * excite, 0, 1);
          if (fp.resonance >= 0.82 && fp.cooldown <= 0) {
            fp.cooldown = 6.5;
            fp.resonance = 0.2;
            triggerFlash(fp.flash, clamp(p.x / width, 0.16, 0.84), clamp(p.y / height, 0.22, 0.72));
          }
        } else {
          fp.resonance = Math.max(0, fp.resonance - dt * 0.5);
        }

        const fCol = mixRgb(parseHexColor(fp.flash.accentColor, env.palette.warmGlow), COL_ASH, env.ash * 0.78);
        const pulse = 0.65 + 0.35 * Math.sin(elapsedSec * 2.1 + fp.seed);
        const rSize = 24 + fp.resonance * 34;
        const g = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, rSize);
        g.addColorStop(0, rgba(fCol, (0.24 + fp.resonance * 0.5) * pulse * (1 - env.overseer * 0.6)));
        g.addColorStop(0.6, rgba(env.softMist, 0.1 * pulse));
        g.addColorStop(1, rgba(fCol, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rSize, 0, Math.PI * 2);
        ctx.fill();

        flashPocketHits.push({ pocket: fp, x: p.x, y: p.y, r: 34 });
      }

      // 6. Silky Luminous Acoustic Density Ripples & Pointer Wake Trails
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Drifting vapor wake trail behind pointer
      for (const w of wakes) {
        const life = 1 - w.age / w.maxAge;
        const r = minDim * (0.036 + (1 - life) * 0.085);
        const wg = ctx.createRadialGradient(w.x, w.y, 1, w.x, w.y, r);
        wg.addColorStop(0, rgba(env.softMist, life * 0.15 * (1 - env.overseer * 0.6)));
        wg.addColorStop(0.5, rgba(env.warmAccent, life * 0.08 * (1 - env.ash * 0.5)));
        wg.addColorStop(1, rgba(env.softMist, 0));
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Undulating concentric acoustic wave-rings spreading across the fog
      for (const r of ripples) {
        const prog = clamp(r.radius / Math.max(1, r.maxRadius), 0, 1);
        const fade = Math.sin(prog * Math.PI) * (1 - prog * 0.55) * r.strength * (1 - env.overseer * 0.72);
        if (fade <= 0.01) continue;

        const rCol = r.warm ? env.warmAccent : env.softMist;
        // Soft outer luminous wave crest (two harmonic rings, undulating organically)
        for (let ring = 0; ring < 2; ring++) {
          const rad = Math.max(4, r.radius - ring * 14);
          ctx.strokeStyle = rgba(rCol, fade * (ring === 0 ? 0.42 : 0.2));
          ctx.lineWidth = ring === 0 ? 2.2 - prog * 1.2 : 1.0;
          ctx.beginPath();
          const steps = 42;
          for (let s = 0; s <= steps; s++) {
            const a = (s / steps) * Math.PI * 2;
            const undulate =
              Math.sin(a * 5 + elapsedSec * 2.1 + r.seed) * (2.5 + prog * 4.5) +
              Math.cos(a * 3 - elapsedSec * 1.4 + r.seed) * 2.0;
            const px = r.x + Math.cos(a) * (rad + undulate);
            const py = r.y + Math.sin(a) * (rad * 0.84 + undulate * 0.8);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
      ctx.restore();

      // 7. Foreground Wispy Cloud Drift
      drawLivingCloudDepth(2);

      statusGate.update(
        callbacks,
        resonatedName
          ? `Acoustic pocket resonated: ${resonatedName} — click presence to enter.`
          : 'Glide across the breathing fog to send silky acoustic ripples; drag to drift through submerged presences.'
      );

      // 8. Active Live-Tuned Memory Flash Overlay
      if (activeFlash) {
        activeFlash.age += dt;
        if (activeFlash.age >= activeFlash.duration) {
          activeFlash = null;
        } else {
          renderStyledMemoryFlash(ctx, activeFlash, assets, flashCompositor, bank, width, height, elapsedSec, env);
        }
      }

      // 9. Anomaly Bleed Edge Fissures
      drawAnomalyFissures(ctx, width, height, env.bleed01, env.ash, elapsedSec);

      // 10. Live-Tuned Overseer Intrusion
      renderStyledOverseerIntrusion(ctx, width, height, elapsedSec, env, auditNodes);

      drawEdgeVignette(ctx, width, height, env.palette.voidDeep, 0.6 + env.ash * 0.18);
      drawFilmGrain(ctx, bank, width, height, 0.05 + env.ash * 0.07, elapsedSec);
    },

    dispose() {
      bank.dispose();
      presenceCompositor.dispose();
      flashCompositor.dispose();
      ripples = [];
      wakes = [];
      pocketHits = [];
      flashPocketHits = [];
      activeFlash = null;
    },
  };
}

// ---------------------------------------------------------------------------
// Public Factory Export (Round 2: C4 & C5)
// ---------------------------------------------------------------------------

export function createDreamWorldPartB(
  id: WorldPartBId,
  assets: DreamAssetBank,
  personas: DreamPersonaPreview[],
  flashes: MemoryFlashSpec[],
  callbacks: DreamWorldCallbacks
): DreamWorldInstance {
  switch (id) {
    case 'c4_submerged_surfaces':
      return createSubmergedSurfacesWorld(assets, personas, flashes, callbacks);
    case 'c5_resonant_cloud':
      return createResonantCloudWorld(assets, personas, flashes, callbacks);
  }
}
