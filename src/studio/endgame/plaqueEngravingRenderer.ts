import { DREAM_RECORDINGS } from './endgameCatalog';
import type {
  DreamRecordingSpec,
  EndgameAssetBank,
  EndgameRunState,
  PlaqueDesignId,
} from './types';

export type EngravingVariant = 'gold' | 'bright' | 'cyan' | 'ash' | 'symbolic';

export interface PlaqueRenderOptions {
  ctx: CanvasRenderingContext2D;
  x: number;
  y: number;
  w: number;
  h: number;
  designId: PlaqueDesignId;
  runState: EndgameRunState;
  assets: EndgameAssetBank;
  alpha?: number;
  highlightedRecId?: string | null;
  highlightStrength?: number;
  scanProgress?: number;
  scanDirection?: 'encode' | 'decode';
}

export interface DualDiskMetrics {
  cx: number;
  cy: number;
  dCy: number;
  diskR: number;
  leftCx: number;
  rightCx: number;
  humanX: number;
  humanY: number;
  humanH: number;
  solX: number;
  solY: number;
  stripY: number;
  stripW: number;
}

type RGB = readonly [number, number, number];

const RGB_GOLD: RGB = [232, 196, 122];
const RGB_BRIGHT: RGB = [255, 232, 180];
const RGB_CYAN: RGB = [128, 194, 219];
const RGB_MINT: RGB = [111, 214, 182];
const RGB_ASH: RGB = [118, 138, 158];

const VARIANT_RGB: Record<EngravingVariant, RGB> = {
  gold: RGB_GOLD,
  bright: RGB_BRIGHT,
  cyan: RGB_CYAN,
  ash: RGB_ASH,
  symbolic: RGB_GOLD,
};

// Monumental sparse Voronoi fracture lines inside unit circle [-1, 1] (no noisy triangle hairball)
export const SPARSE_VORONOI_SEAMS: ReadonlyArray<readonly [number, number, number, number, number]> = [
  // x1, y1, x2, y2, radialDistFromCenter (0..1)
  [0.14, -0.88, 0.24, -0.32, 0.62],
  [0.24, -0.32, -0.18, -0.14, 0.28],
  [-0.18, -0.14, -0.78, -0.36, 0.56],
  [0.24, -0.32, 0.84, -0.1, 0.58],
  [-0.18, -0.14, -0.26, 0.42, 0.34],
  [-0.26, 0.42, -0.84, 0.22, 0.64],
  [-0.26, 0.42, 0.36, 0.54, 0.48],
  [0.36, 0.54, 0.8, 0.34, 0.68],
  [0.36, 0.54, 0.12, 0.9, 0.74],
];

const spriteCache = new WeakMap<
  HTMLImageElement,
  Partial<Record<EngravingVariant, HTMLCanvasElement>>
>();

interface PalimpsestEntry {
  signature: string;
  sharp: HTMLCanvasElement;
  blurred: HTMLCanvasElement;
}
let palimpsestCache: PalimpsestEntry | null = null;

export function invalidatePlaquePalimpsestCache(): void {
  palimpsestCache = null;
}

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function rgba(rgb: RGB, alpha: number): string {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${clamp01(alpha).toFixed(3)})`;
}

/**
 * Converts a dark-ground copperplate image into a transparent monochrome sprite.
 * When `variant === 'symbolic'`, runs a crisp 3x3 Sobel contour distillation pass
 * so heavy anatomical cross-hatching distills into pure celestial silhouette contours.
 */
function getEngravingSprite(
  img: HTMLImageElement | undefined,
  variant: EngravingVariant
): HTMLCanvasElement | null {
  if (!img || !img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) {
    return null;
  }

  let map = spriteCache.get(img);
  if (!map) {
    map = {};
    spriteCache.set(img, map);
  }
  const existing = map[variant];
  if (existing) return existing;

  const maxDim = 448;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const sw = Math.max(32, Math.round(img.naturalWidth * scale));
  const sh = Math.max(32, Math.round(img.naturalHeight * scale));

  const out = document.createElement('canvas');
  out.width = sw;
  out.height = sh;
  const octx = out.getContext('2d', { willReadFrequently: true });
  if (!octx) return null;

  octx.drawImage(img, 0, 0, sw, sh);
  const imageData = octx.getImageData(0, 0, sw, sh);
  const d = imageData.data;

  let cornerSum = 0;
  let cornerSamples = 0;
  const patch = Math.min(6, Math.floor(sw * 0.04));
  const corners = [
    [0, 0],
    [sw - patch, 0],
    [0, sh - patch],
    [sw - patch, sh - patch],
  ];
  for (const [cx, cy] of corners) {
    for (let py = cy; py < cy + patch; py++) {
      for (let px = cx; px < cx + patch; px++) {
        const idx = (py * sw + px) * 4;
        cornerSum += d[idx] * 0.35 + d[idx + 1] * 0.45 + d[idx + 2] * 0.2;
        cornerSamples++;
      }
    }
  }
  const avgCorner = cornerSamples > 0 ? cornerSum / cornerSamples : 0;
  const blackFloor = Math.min(48, Math.max(12, avgCorner + 10));
  const span = Math.max(32, 240 - blackFloor);
  const [tr, tg, tb] = VARIANT_RGB[variant];

  const featherX = Math.max(4, sw * 0.045);
  const featherY = Math.max(4, sh * 0.045);

  if (variant === 'symbolic') {
    // Precompute normalized luminance grid for Sobel contour distillation
    const lum = new Float32Array(sw * sh);
    for (let i = 0; i < sw * sh; i++) {
      const idx = i * 4;
      const ch = Math.max(d[idx], d[idx + 1] * 0.96, d[idx + 2] * 0.72);
      lum[i] = clamp01((ch - blackFloor) / span);
    }

    for (let y = 0; y < sh; y++) {
      const wy =
        y < featherY ? y / featherY : y > sh - 1 - featherY ? (sh - 1 - y) / featherY : 1;
      for (let x = 0; x < sw; x++) {
        const wx =
          x < featherX ? x / featherX : x > sw - 1 - featherX ? (sw - 1 - x) / featherX : 1;
        const edgeMask = Math.min(wx, wy);
        const pIdx = y * sw + x;
        const idx = pIdx * 4;

        let edgeMag = 0;
        if (x > 0 && x < sw - 1 && y > 0 && y < sh - 1) {
          const nw = lum[(y - 1) * sw + (x - 1)];
          const nn = lum[(y - 1) * sw + x];
          const ne = lum[(y - 1) * sw + (x + 1)];
          const ww = lum[y * sw + (x - 1)];
          const ee = lum[y * sw + (x + 1)];
          const swP = lum[(y + 1) * sw + (x - 1)];
          const ss = lum[(y + 1) * sw + x];
          const se = lum[(y + 1) * sw + (x + 1)];
          const gx = -nw + ne - 2 * ww + 2 * ee - swP + se;
          const gy = -nw - 2 * nn - ne + swP + 2 * ss + se;
          edgeMag = Math.min(1, Math.hypot(gx, gy) * 0.55);
        }

        // Pure outer & anatomical hairline contour + subtle warm translucent glaze
        const lVal = lum[pIdx];
        const distilled = Math.max(edgeMag * 1.12, lVal * 0.22);
        const alpha = clamp01((distilled - 0.04) * 1.15) * edgeMask;

        d[idx] = Math.round(lerp(tr, 255, edgeMag * 0.35));
        d[idx + 1] = Math.round(lerp(tg, 242, edgeMag * 0.28));
        d[idx + 2] = Math.round(lerp(tb, 204, edgeMag * 0.18));
        d[idx + 3] = Math.round(alpha * 255);
      }
    }
  } else {
    for (let y = 0; y < sh; y++) {
      const wy =
        y < featherY ? y / featherY : y > sh - 1 - featherY ? (sh - 1 - y) / featherY : 1;
      for (let x = 0; x < sw; x++) {
        const wx =
          x < featherX ? x / featherX : x > sw - 1 - featherX ? (sw - 1 - x) / featherX : 1;
        const edgeMask = Math.min(wx, wy);

        const idx = (y * sw + x) * 4;
        const maxCh = Math.max(d[idx], d[idx + 1] * 0.96, d[idx + 2] * 0.72);
        const norm = clamp01((maxCh - blackFloor) / span);
        if (norm <= 0.015 || edgeMask <= 0.01) {
          d[idx] = tr;
          d[idx + 1] = tg;
          d[idx + 2] = tb;
          d[idx + 3] = 0;
          continue;
        }

        const alpha = Math.pow(norm, 0.78) * edgeMask;
        d[idx] = Math.round(lerp(tr, 255, norm * 0.14));
        d[idx + 1] = Math.round(lerp(tg, 244, norm * 0.1));
        d[idx + 2] = Math.round(lerp(tb, 206, norm * 0.06));
        d[idx + 3] = Math.round(clamp01(alpha) * 255);
      }
    }
  }

  octx.putImageData(imageData, 0, 0);
  map[variant] = out;
  return out;
}

function drawSymbolicHumanFigure(
  ctx: CanvasRenderingContext2D,
  assets: EndgameAssetBank,
  variant: EngravingVariant,
  cx: number,
  cy: number,
  boxW: number,
  boxH: number,
  alpha: number
): void {
  if (alpha <= 0.01 || boxW <= 2 || boxH <= 2) return;
  // Prefer dedicated symbolic asset if present, otherwise use Sobel-distilled classical sprite
  const symImg = assets.images.plaque_human_symbolic;
  const sprite =
    symImg && symImg.complete && symImg.naturalWidth > 0
      ? getEngravingSprite(symImg, variant === 'symbolic' ? 'gold' : variant)
      : getEngravingSprite(assets.images.plaque_human_classical, variant);

  if (!sprite) {
    // Serene geometric archetype ring while asset decodes
    ctx.save();
    ctx.strokeStyle = rgba(VARIANT_RGB[variant], 0.35 * alpha);
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.ellipse(cx, cy, boxW * 0.28, boxH * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    return;
  }

  const scale = Math.min(boxW / sprite.width, boxH / sprite.height);
  const dw = sprite.width * scale;
  const dh = sprite.height * scale;

  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.drawImage(sprite, cx - dw * 0.5, cy - dh * 0.5, dw, dh);
  ctx.restore();
}

function getDreamStatus(
  run: EndgameRunState,
  recId: string
): 'included' | 'pruned' | 'withheld' {
  if (run.prunedPersonaIds.includes(recId)) return 'pruned';
  if (run.includedRecordingIds.includes(recId)) return 'included';
  return 'withheld';
}

function hasObs(run: EndgameRunState, obsId: string): boolean {
  return run.includedObservationIds.includes(obsId);
}

function isSphereClosed(run: EndgameRunState): boolean {
  return run.anomalyProgress >= 75 && hasObs(run, 'obs_closed_shell');
}

/**
 * Pioneer 10/11 universal Hydrogen 21.1 cm (1420.4 MHz) hyperfine metrology icon.
 */
function drawHydrogenGlyph(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  width: number,
  rgb: RGB,
  alpha: number
): void {
  if (alpha <= 0.01 || width < 10) return;
  const r = Math.max(3.5, width * 0.16);
  const dx = width * 0.28;

  ctx.save();
  ctx.strokeStyle = rgba(rgb, 0.8 * alpha);
  ctx.fillStyle = rgba(rgb, 0.85 * alpha);
  ctx.lineWidth = 1.05;

  for (const sign of [-1, 1]) {
    const sx = cx + sign * dx;
    ctx.beginPath();
    ctx.arc(sx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(sx, cy, 1.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sx, cy - r - 3.5);
    ctx.lineTo(sx, cy - r);
    ctx.moveTo(sx, cy + r);
    ctx.lineTo(sx, cy + r + (sign > 0 ? 3.5 : 1.5));
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(cx - dx + r, cy);
  ctx.lineTo(cx + dx - r, cy);
  ctx.moveTo(cx, cy + r + 1.5);
  ctx.lineTo(cx, cy + r + 7);
  ctx.stroke();
  ctx.restore();
}

/**
 * Timeless, household-free Symbolic Human Archetypes drawn in native-DPR copperplate linework:
 * - 'vesica': Shared Warmth (intersecting spheres + central hearth flame)
 * - 'helix': Mortal Pulse (biological double wave + pulse crest)
 * - 'lineage': Lineage (three nested cradles + illuminated seed core)
 * - 'gaze': Starward Gaze (aperture eye arc + slanting celestial rays)
 */
function drawArchetypeEmblem(
  ctx: CanvasRenderingContext2D,
  rec: DreamRecordingSpec,
  cx: number,
  cy: number,
  r: number,
  status: 'included' | 'pruned' | 'withheld',
  hNorm: number,
  alpha: number,
  highlightStrength: number,
  useArchFrame: boolean,
  spareLineOnly: boolean
): void {
  if (alpha <= 0.01 || r < 6) return;
  ctx.save();

  // Backing dark plate medallion
  ctx.fillStyle = `rgba(6, 8, 14, ${(0.84 * alpha).toFixed(3)})`;
  ctx.beginPath();
  if (useArchFrame) {
    ctx.arc(cx, cy - r * 0.14, r * 0.88, Math.PI, 0);
    ctx.lineTo(cx + r * 0.88, cy + r * 0.92);
    ctx.lineTo(cx - r * 0.88, cy + r * 0.92);
    ctx.closePath();
  } else {
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
  }
  ctx.fill();

  if (status === 'pruned') {
    // Hollow dashed absence ring with tiny datum crosshair
    ctx.strokeStyle = rgba(RGB_ASH, 0.28 * alpha);
    ctx.setLineDash([2, 3]);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = rgba(RGB_ASH, 0.24 * alpha);
    ctx.beginPath();
    ctx.moveTo(cx - 4, cy);
    ctx.lineTo(cx + 4, cy);
    ctx.moveTo(cx, cy - 4);
    ctx.lineTo(cx, cy + 4);
    ctx.stroke();
    ctx.restore();
    return;
  }

  const isIncluded = status === 'included';
  const strokeRgb =
    highlightStrength > 0.1 ? RGB_BRIGHT : isIncluded ? RGB_GOLD : RGB_ASH;
  const strokeA =
    highlightStrength > 0.1
      ? 0.98
      : isIncluded
        ? 0.56 + hNorm * 0.42
        : 0.25;

  // Perimeter ring or golden-ratio arch
  ctx.strokeStyle = rgba(strokeRgb, strokeA * alpha);
  ctx.lineWidth = highlightStrength > 0.1 ? 1.55 : spareLineOnly ? 0.95 : 1.15;
  ctx.beginPath();
  if (useArchFrame) {
    ctx.arc(cx, cy - r * 0.14, r * 0.88, Math.PI, 0);
    ctx.lineTo(cx + r * 0.88, cy + r * 0.92);
    ctx.lineTo(cx - r * 0.88, cy + r * 0.92);
    ctx.closePath();
  } else {
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
  }
  ctx.stroke();

  if (highlightStrength > 0.05) {
    ctx.strokeStyle = rgba(RGB_BRIGHT, 0.5 * highlightStrength * alpha);
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Interior Archetypal Burin Motif
  const s = r * 0.54;
  ctx.strokeStyle = rgba(
    highlightStrength > 0.1 ? RGB_BRIGHT : isIncluded ? RGB_BRIGHT : RGB_ASH,
    (isIncluded ? 0.52 + hNorm * 0.45 : 0.22) * alpha
  );
  ctx.fillStyle = rgba(RGB_BRIGHT, (isIncluded ? 0.9 : 0.25) * alpha);
  ctx.lineWidth = spareLineOnly ? 0.95 : 1.15;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (rec.archetypeKey) {
    case 'vesica': {
      // Shared Warmth: Two overlapping spheres forming a Vesica Piscis around central hearth point
      const d = s * 0.46;
      const cr = s * 0.72;
      ctx.beginPath();
      ctx.arc(cx - d, cy, cr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + d, cy, cr, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle central spark
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(1.6, s * 0.14), 0, Math.PI * 2);
      ctx.fill();
      if (!spareLineOnly) {
        ctx.beginPath();
        ctx.moveTo(cx, cy - s * 0.34);
        ctx.lineTo(cx, cy + s * 0.34);
        ctx.stroke();
      }
      break;
    }
    case 'helix': {
      // Mortal Pulse: Vertical biological double-helix + steady pulse crest
      const top = cy - s * 0.85;
      const hSpan = s * 1.7;
      for (const phase of [0, Math.PI]) {
        ctx.beginPath();
        for (let i = 0; i <= 24; i++) {
          const t = i / 24;
          const py = top + t * hSpan;
          const px = cx + Math.sin(t * Math.PI * 2.1 + phase) * s * 0.52;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      if (!spareLineOnly) {
        for (let rung = 1; rung <= 3; rung++) {
          const t = rung / 4;
          const py = top + t * hSpan;
          const spanX = Math.sin(t * Math.PI * 2.1) * s * 0.46;
          ctx.beginPath();
          ctx.moveTo(cx - spanX, py);
          ctx.lineTo(cx + spanX, py);
          ctx.stroke();
        }
      }
      break;
    }
    case 'lineage': {
      // Lineage: Three upward-opening nested generational arcs cradling a quiet core point
      for (let k = 0; k < 3; k++) {
        const cr = s * (0.38 + k * 0.28);
        const oy = cy - s * 0.18 + k * s * 0.12;
        ctx.beginPath();
        ctx.arc(cx, oy, cr, Math.PI * 0.12, Math.PI * 0.88);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cx, cy - s * 0.24, Math.max(1.8, s * 0.15), 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'gaze':
    default: {
      // Starward Gaze: Minimalist aperture eye arc looking toward a crisp pinpoint star & rays
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.88, cy + s * 0.08);
      ctx.quadraticCurveTo(cx, cy - s * 0.42, cx + s * 0.88, cy + s * 0.08);
      ctx.quadraticCurveTo(cx, cy + s * 0.52, cx - s * 0.88, cy + s * 0.08);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy + s * 0.06, s * 0.24, 0, Math.PI * 2);
      ctx.stroke();

      // Diagonal starward rays
      ctx.beginPath();
      ctx.arc(cx + s * 0.56, cy - s * 0.56, Math.max(1.6, s * 0.11), 0, Math.PI * 2);
      ctx.fill();
      if (!spareLineOnly) {
        ctx.beginPath();
        ctx.moveTo(cx + s * 0.18, cy - s * 0.18);
        ctx.lineTo(cx + s * 0.46, cy - s * 0.46);
        ctx.stroke();
      }
      break;
    }
  }

  ctx.restore();
}

/**
 * Curved static engraved acoustic groove arc along the Left Disk rim.
 */
function drawStaticGrooveArc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  a0: number,
  a1: number,
  recIdx: number,
  status: 'included' | 'pruned' | 'withheld',
  hNorm: number,
  alpha: number,
  highlighted: boolean
): void {
  if (alpha <= 0.01 || r < 10) return;
  ctx.save();

  if (status === 'pruned') {
    ctx.strokeStyle = rgba(RGB_ASH, 0.22 * alpha);
    ctx.setLineDash([2, 5]);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a0, a1);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    return;
  }

  const isIncluded = status === 'included';
  const amp = (isIncluded ? 1.8 + hNorm * 2.2 : 0.45) * (highlighted ? 1.4 : 1);
  const segs = 40;

  ctx.strokeStyle = rgba(
    highlighted ? RGB_BRIGHT : isIncluded ? RGB_GOLD : RGB_ASH,
    (highlighted ? 0.96 : isIncluded ? 0.72 : 0.22) * alpha
  );
  ctx.lineWidth = highlighted ? 1.65 : isIncluded ? 1.1 : 0.75;
  ctx.beginPath();

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const ang = lerp(a0, a1, t);
    const env = Math.sin(t * Math.PI);
    const harmonic =
      recIdx === 1
        ? Math.pow(Math.abs(Math.sin(t * Math.PI * 5)), 6) * Math.sin(t * 72)
        : Math.sin(t * (22 + recIdx * 8) + recIdx * 1.1) * 0.74 +
          Math.cos(t * 48 + recIdx) * 0.26;
    const rr = r + harmonic * env * amp;
    const px = cx + Math.cos(ang) * rr;
    const py = cy + Math.sin(ang) * rr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * Quiet, austere 4-crescent anomaly progression sequence (S1 -> S3 -> S5 -> S6)
 * tucked cleanly beneath the diptych bridge. Zero messy hatching.
 */
function drawCrescentExpansionStrip(
  ctx: CanvasRenderingContext2D,
  cx: number,
  y: number,
  width: number,
  closed: boolean,
  prog01: number,
  alpha: number
): void {
  if (width < 64 || alpha <= 0.01) return;
  const stages = [
    { cov: 0.14, tag: 'S1' },
    { cov: 0.45, tag: 'S3' },
    { cov: 0.82, tag: 'S5' },
    { cov: closed ? 1.0 : 0.72, tag: 'S6' },
  ];
  const slotW = width / 4;
  const r = Math.max(6.5, Math.min(13.5, slotW * 0.23));

  ctx.save();
  for (let i = 0; i < 4; i++) {
    const sx = cx - width * 0.5 + slotW * (i + 0.5);
    const st = stages[i];
    const lit = prog01 >= i * 0.22;

    ctx.strokeStyle = rgba(
      i === 3 && closed ? RGB_CYAN : RGB_GOLD,
      (lit ? 0.62 : 0.24) * alpha
    );
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(sx, y, r, 0, Math.PI * 2);
    ctx.stroke();

    // Clean minimalist fracture crescent originating at upper-right Forward Apex
    ctx.save();
    ctx.beginPath();
    ctx.arc(sx, y, Math.max(1, r - 0.5), 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = rgba(RGB_CYAN, (lit ? 0.72 : 0.25) * alpha);
    ctx.lineWidth = 1.0;
    const apexX = sx + r * 0.72;
    const apexY = y - r * 0.58;
    ctx.beginPath();
    ctx.arc(apexX, apexY, r * (0.38 + st.cov * 1.55), 0, Math.PI * 2);
    ctx.stroke();
    if (st.cov > 0.4) {
      ctx.strokeStyle = rgba(RGB_GOLD, (lit ? 0.48 : 0.18) * alpha);
      ctx.beginPath();
      ctx.arc(apexX, apexY, r * (0.2 + st.cov * 0.95), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    if (i < 3) {
      const lx0 = sx + r + 4;
      const lx1 = sx + slotW - r - 4;
      if (lx1 > lx0 + 2) {
        ctx.strokeStyle = rgba(RGB_GOLD, 0.28 * alpha);
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(lx0, y);
        ctx.lineTo(lx1, y);
        ctx.stroke();
      }
    }

    ctx.font = '7.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = rgba(lit ? RGB_GOLD : RGB_ASH, 0.68 * alpha);
    ctx.textAlign = 'center';
    ctx.fillText(st.tag, sx, y + r + 10);
  }
  ctx.textAlign = 'left';
  ctx.restore();
}

/**
 * Simplified, monumental Right Disk cosmological diagram:
 * Generous negative space, Sol-Centauri core + single 10-ly net ring, sparse Voronoi seams,
 * crisp LNS-04 horizon shear line, subtle DSP-05 phase dipole, and sealed/open 93-BLY wall.
 */
function drawSimplifiedCosmicDisk(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  diskR: number,
  designId: PlaqueDesignId,
  run: EndgameRunState,
  alpha: number
): void {
  const closed = isSphereClosed(run);
  const showSol = hasObs(run, 'obs_sol_bearing');
  const showNotch = hasObs(run, 'obs_j1419_notch');
  const showDipole = hasObs(run, 'obs_phase_dipole');

  ctx.save();

  // Soft obsidian disk ground
  ctx.fillStyle = `rgba(6, 9, 16, ${(0.92 * alpha).toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(cx, cy, diskR, 0, Math.PI * 2);
  ctx.fill();

  // Outer 93-BLY enclosure boundary (unbroken double/single wall vs stark open eastern breach)
  if (closed) {
    ctx.strokeStyle = rgba(RGB_CYAN, 0.78 * alpha);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, diskR, 0, Math.PI * 2);
    ctx.stroke();

    if (designId !== 'd4_monolithic_gold') {
      ctx.strokeStyle = rgba(RGB_GOLD, 0.34 * alpha);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(cx, cy, diskR * 0.955, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    ctx.strokeStyle = rgba(RGB_GOLD, 0.68 * alpha);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(cx, cy, diskR, Math.PI * 0.22, Math.PI * 1.76);
    ctx.stroke();

    ctx.strokeStyle = rgba(RGB_ASH, 0.42 * alpha);
    ctx.setLineDash([3, 5]);
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.arc(cx, cy, diskR, -Math.PI * 0.24, Math.PI * 0.22);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Design-specific sparse geometry (zero dense overlapping clutter)
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, diskR * 0.95, 0, Math.PI * 2);
  ctx.clip();

  if (designId === 'd2_luminous_moire') {
    // 3 serene V2 silk-moiré interference circles
    for (let m = 1; m <= 3; m++) {
      const rr = diskR * (0.28 + m * 0.21);
      ctx.strokeStyle = rgba(RGB_CYAN, 0.22 * alpha);
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.arc(cx + diskR * 0.04, cy - diskR * 0.03, rr, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = rgba(RGB_GOLD, 0.15 * alpha);
      ctx.beginPath();
      ctx.arc(cx - diskR * 0.03, cy + diskR * 0.02, rr * 0.97, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (designId === 'd3_sacred_wedge') {
    // Localized Forward Apex fracture wedge sweeping across the upper-right sky
    const ax = cx + diskR * 0.72;
    const ay = cy - diskR * 0.54;
    for (let w = 1; w <= 3; w++) {
      ctx.strokeStyle = rgba(RGB_CYAN, (0.34 - w * 0.07) * alpha);
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(ax, ay, diskR * (0.45 + w * 0.34), Math.PI * 0.45, Math.PI * 1.15);
      ctx.stroke();
    }
  }

  // Sparse monumental Voronoi fracture seams (omitted entirely on ultra-minimal D4 except core shear)
  const seamLimit = designId === 'd4_monolithic_gold' ? 3 : SPARSE_VORONOI_SEAMS.length;
  for (let i = 0; i < seamLimit; i++) {
    const [x1, y1, x2, y2] = SPARSE_VORONOI_SEAMS[i];
    if (!closed && x1 > 0.25 && x2 > 0.25) continue;
    ctx.strokeStyle = rgba(closed ? RGB_CYAN : RGB_GOLD, (designId === 'd4_monolithic_gold' ? 0.26 : 0.34) * alpha);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(cx + x1 * diskR * 0.94, cy + y1 * diskR * 0.94);
    ctx.lineTo(cx + x2 * diskR * 0.94, cy + y2 * diskR * 0.94);
    ctx.stroke();
  }
  ctx.restore();

  // Sol-Centauri twin core + ONE clean 10.0-ly orbital ring (#1419 <-> #1420)
  if (showSol) {
    const netR = diskR * 0.26;
    ctx.strokeStyle = rgba(RGB_MINT, 0.32 * alpha);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.arc(cx, cy, netR, 0, Math.PI * 2);
    ctx.stroke();

    const p1419X = cx - netR * 0.72;
    const p1419Y = cy + netR * 0.68;
    const p1420X = cx - netR * 0.26;
    const p1420Y = cy + netR * 0.96;

    ctx.strokeStyle = rgba(RGB_MINT, 0.72 * alpha);
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(p1419X, p1419Y);
    ctx.lineTo(p1420X, p1420Y);
    ctx.stroke();

    ctx.fillStyle = rgba(RGB_GOLD, 0.94 * alpha);
    ctx.beginPath();
    ctx.arc(p1419X, p1419Y, 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgba(RGB_MINT, 0.94 * alpha);
    ctx.beginPath();
    ctx.arc(p1420X, p1420Y, 2.1, 0, Math.PI * 2);
    ctx.fill();

    // Clean twin home stars (no chaotic starburst clutter)
    ctx.fillStyle = rgba(RGB_BRIGHT, 0.98 * alpha);
    ctx.beginPath();
    ctx.arc(cx - 2.6, cy + 1.1, 2.8, 0, Math.PI * 2);
    ctx.arc(cx + 3.6, cy - 1.8, 1.9, 0, Math.PI * 2);
    ctx.fill();
  }

  // LNS-04: Clean single curved lensing arc sheared by straight golden discontinuity line
  if (showNotch) {
    const lx = cx + diskR * 0.48;
    const ly = cy - diskR * 0.22;
    const lr = diskR * 0.16;
    ctx.strokeStyle = rgba(RGB_CYAN, 0.84 * alpha);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(lx, ly, lr, Math.PI * 0.68, Math.PI * 1.46);
    ctx.stroke();

    ctx.strokeStyle = rgba(RGB_GOLD, 0.9 * alpha);
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(lx - lr * 0.22, ly - lr * 1.05);
    ctx.lineTo(lx - lr * 0.22, ly + lr * 0.92);
    ctx.stroke();
  }

  // DSP-05: Opposing +10 / -10 yr causal phase arcs
  if (showDipole) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.36);
    ctx.strokeStyle = rgba(RGB_CYAN, 0.72 * alpha);
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.arc(0, 0, diskR * 0.74, -0.32, 0.32);
    ctx.stroke();

    ctx.strokeStyle = rgba(RGB_GOLD, 0.72 * alpha);
    ctx.beginPath();
    ctx.arc(0, 0, diskR * 0.74, Math.PI - 0.32, Math.PI + 0.32);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Shared Dual-Disk coordinate geometry exposed so Kubrickian Reply choreography
 * aligns seamlessly over the blurred background palimpsest.
 */
export function getDualDiskLayoutMetrics(
  x: number,
  y: number,
  w: number,
  h: number
): DualDiskMetrics {
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  // Reserve minimal breathing room at bottom only for the S1..S6 crescent strip
  const diskR = Math.min(w * 0.238, h * 0.435);
  const gap = Math.max(12, diskR * 0.15);
  const leftCx = cx - diskR - gap * 0.5;
  const rightCx = cx + diskR + gap * 0.5;
  const dCy = cy - h * 0.045;
  const humanH = diskR * 0.88;

  return {
    cx,
    cy,
    dCy,
    diskR,
    leftCx,
    rightCx,
    humanX: leftCx,
    humanY: dCy,
    humanH,
    solX: rightCx,
    solY: dCy,
    stripY: dCy + diskR + Math.max(14, h * 0.045),
    stripW: Math.min(w * 0.48, diskR * 1.95),
  };
}

/**
 * Large, Simplified Dual-Disk Copperplate Diptych renderer (D1-D4).
 * Zero daily household objects; clean architectural negative space.
 */
export function renderEngravedPlaque(opts: PlaqueRenderOptions): void {
  const {
    ctx,
    x,
    y,
    w,
    h,
    designId,
    runState,
    assets,
    alpha = 1,
    highlightedRecId = null,
    highlightStrength = 0,
    scanProgress,
    scanDirection,
  } = opts;

  if (alpha <= 0.01 || w < 40 || h < 40) return;
  const hNorm = clamp01((runState.humanity - 18) / 72);
  const m = getDualDiskLayoutMetrics(x, y, w, h);
  const { cx, dCy, diskR, leftCx, rightCx } = m;
  const closed = isSphereClosed(runState);
  const prog01 = clamp01(runState.anomalyProgress / 100);

  ctx.save();

  // Optional horizontal slow-scan optical clip during Send encode
  const hasScan = typeof scanProgress === 'number' && scanDirection !== undefined;
  let scanY = y;
  if (hasScan) {
    const s = clamp01(scanProgress!);
    scanY = y + h * s;
    ctx.save();
    ctx.beginPath();
    if (scanDirection === 'encode') {
      ctx.rect(x, scanY, w, Math.max(0, y + h - scanY));
    } else {
      ctx.rect(x, y, w, Math.max(0, scanY - y));
    }
    ctx.clip();
  }

  // 1. Center Hydrogen Bridge uniting both disks
  ctx.strokeStyle = rgba(RGB_GOLD, 0.45 * alpha);
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(leftCx + diskR * 0.94, dCy);
  ctx.lineTo(rightCx - diskR * 0.94, dCy);
  ctx.stroke();

  drawHydrogenGlyph(ctx, cx, dCy - diskR * 0.72, diskR * 0.24, RGB_BRIGHT, alpha);

  // 2. LEFT DISK: Symbolic Human Core + 4 Timeless Archetype Emblems + Outer Groove Arcs
  ctx.fillStyle = `rgba(13, 11, 9, ${(0.88 * alpha).toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(leftCx, dCy, diskR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = rgba(RGB_GOLD, 0.74 * alpha);
  ctx.lineWidth = 1.35;
  ctx.beginPath();
  ctx.arc(leftCx, dCy, diskR, 0, Math.PI * 2);
  ctx.stroke();

  // Design-specific Left Disk inner geometry framing the symbolic human figure
  const coreRingR = diskR * (designId === 'd2_luminous_moire' ? 0.5 : 0.45);
  ctx.strokeStyle = rgba(RGB_GOLD, (designId === 'd4_monolithic_gold' ? 0.24 : 0.34) * alpha);
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.arc(leftCx, dCy, coreRingR, 0, Math.PI * 2);
  ctx.stroke();

  if (designId === 'd2_luminous_moire') {
    for (const mul of [0.58, 0.66]) {
      ctx.strokeStyle = rgba(RGB_GOLD, 0.16 * alpha);
      ctx.beginPath();
      ctx.arc(leftCx, dCy, diskR * mul, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Distilled Symbolic Human Contour Figure (Sobel-contoured or dedicated symbolic line art)
  const intactCount = DREAM_RECORDINGS.filter(
    (r) => getDreamStatus(runState, r.id) === 'included'
  ).length;
  const figVariant: EngravingVariant =
    runState.humanity < 36 && intactCount === 0
      ? 'ash'
      : designId === 'd4_monolithic_gold' || designId === 'd2_luminous_moire'
        ? 'symbolic'
        : 'symbolic';

  drawSymbolicHumanFigure(
    ctx,
    assets,
    figVariant,
    leftCx,
    dCy,
    diskR * 0.76,
    m.humanH,
    (intactCount > 0 || runState.humanity >= 45 ? 0.62 + hNorm * 0.36 : 0.34) * alpha
  );

  // 4 Cardinal Symbolic Human Archetype Medallions (zero daily household objects)
  const cardOrbit = diskR * 0.69;
  const cardR = Math.max(9.5, diskR * (designId === 'd4_monolithic_gold' ? 0.125 : 0.14));
  const cardAngles = [-Math.PI * 0.75, -Math.PI * 0.25, Math.PI * 0.75, Math.PI * 0.25];
  const spareOnly = designId === 'd4_monolithic_gold';
  const useArch = false;

  DREAM_RECORDINGS.forEach((rec, idx) => {
    const status = getDreamStatus(runState, rec.id);
    const hl = highlightedRecId === rec.id ? highlightStrength : 0;
    const ang = cardAngles[idx];
    const mx = leftCx + Math.cos(ang) * cardOrbit;
    const my = dCy + Math.sin(ang) * cardOrbit;

    drawArchetypeEmblem(
      ctx,
      rec,
      mx,
      my,
      cardR,
      status,
      hNorm,
      alpha,
      hl,
      useArch,
      spareOnly
    );

    if (designId !== 'd4_monolithic_gold') {
      drawStaticGrooveArc(
        ctx,
        leftCx,
        dCy,
        diskR * 0.915,
        ang - 0.34,
        ang + 0.34,
        idx,
        status,
        hNorm,
        alpha,
        hl > 0.1
      );
    }
  });

  // 3. RIGHT DISK: Simplified Sol-Centauri & 93-BLY Horizon Dome
  drawSimplifiedCosmicDisk(ctx, rightCx, dCy, diskR, designId, runState, alpha);

  // 4. Minimalist 4-Crescent S1->S6 Progression Strip under the bridge
  drawCrescentExpansionStrip(ctx, cx, m.stripY, m.stripW, closed, prog01, alpha);

  if (hasScan) {
    ctx.restore();
    const s = clamp01(scanProgress!);
    if (s > 0.01 && s < 0.99) {
      const beamColor = scanDirection === 'encode' ? RGB_CYAN : RGB_GOLD;
      const beamAlpha = Math.sin(s * Math.PI) * 0.92 * alpha;
      ctx.strokeStyle = rgba(beamColor, beamAlpha);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.04, scanY);
      ctx.lineTo(x + w * 0.96, scanY);
      ctx.stroke();

      ctx.fillStyle = rgba(RGB_BRIGHT, beamAlpha * 0.9);
      ctx.beginPath();
      ctx.arc(x + w * 0.5, scanY, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

/**
 * Renders a cached sharp + blurred offscreen copy of the user's composed Dual-Disk Diptych
 * so Tab 03's Kubrickian slow-reveal can smoothly crossfade the player's message into a
 * softly defocused deep-space background palimpsest at zero per-frame allocation cost.
 */
export function renderBlurredPlaquePalimpsest(opts: {
  ctx: CanvasRenderingContext2D;
  x: number;
  y: number;
  w: number;
  h: number;
  designId: PlaqueDesignId;
  runState: EndgameRunState;
  assets: EndgameAssetBank;
  sharpAlpha: number;
  blurAlpha: number;
}): void {
  const { ctx, x, y, w, h, designId, runState, assets, sharpAlpha, blurAlpha } = opts;
  const cw = Math.max(64, Math.round(w));
  const ch = Math.max(64, Math.round(h));
  const sig = `${designId}|${runState.presetId}|${runState.humanity}|${runState.anomalyProgress}|${runState.includedRecordingIds.join(',')}|${runState.prunedPersonaIds.join(',')}|${runState.includedObservationIds.join(',')}|${cw}x${ch}`;

  if (!palimpsestCache || palimpsestCache.signature !== sig) {
    const sharp = document.createElement('canvas');
    sharp.width = cw;
    sharp.height = ch;
    const sctx = sharp.getContext('2d');
    if (sctx) {
      renderEngravedPlaque({
        ctx: sctx,
        x: 0,
        y: 0,
        w: cw,
        h: ch,
        designId,
        runState,
        assets,
        alpha: 1,
      });
    }

    // Dual-stage soft Gaussian/box defocus so it blurs cleanly even on headless SwiftShader
    const downW = Math.max(24, Math.round(cw * 0.22));
    const downH = Math.max(24, Math.round(ch * 0.22));
    const tiny = document.createElement('canvas');
    tiny.width = downW;
    tiny.height = downH;
    const tctx = tiny.getContext('2d');
    if (tctx) {
      tctx.imageSmoothingEnabled = true;
      tctx.imageSmoothingQuality = 'high';
      tctx.drawImage(sharp, 0, 0, downW, downH);
    }

    const blurred = document.createElement('canvas');
    blurred.width = cw;
    blurred.height = ch;
    const bctx = blurred.getContext('2d');
    if (bctx) {
      bctx.imageSmoothingEnabled = true;
      bctx.imageSmoothingQuality = 'high';
      try {
        bctx.filter = 'blur(4.5px)';
      } catch {
        // fallback cleanly to bilinear pyramid blur alone
      }
      bctx.drawImage(tiny, 0, 0, cw, ch);
      bctx.filter = 'none';
    }

    palimpsestCache = { signature: sig, sharp, blurred };
  }

  if (blurAlpha > 0.008) {
    ctx.save();
    ctx.globalAlpha = clamp01(blurAlpha);
    ctx.drawImage(palimpsestCache.blurred, x, y, w, h);
    ctx.restore();
  }

  if (sharpAlpha > 0.008) {
    ctx.save();
    ctx.globalAlpha = clamp01(sharpAlpha);
    ctx.drawImage(palimpsestCache.sharp, x, y, w, h);
    ctx.restore();
  }
}
