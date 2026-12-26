import type { CosmicPlateId } from '../types';
import { getCosmicPlateImage } from './BackdropCachePipeline';

export interface GalaxyStampSpec {
  plateId: CosmicPlateId;
  /** Normalized crop box [u0, v0, uSize] inside the source plate. */
  u0: number;
  v0: number;
  uSize: number;
  /** Optional fallback tint when the image hasn't decoded yet (e.g. jsdom). */
  fallbackHex: string;
}

const STAMP_SPECS: readonly GalaxyStampSpec[] = [
  { plateId: 'whirlpool', u0: 0.3, v0: 0.28, uSize: 0.42, fallbackHex: '#9ecaff' },
  { plateId: 'cartwheel', u0: 0.28, v0: 0.25, uSize: 0.44, fallbackHex: '#8ad4ff' },
  { plateId: 'sombrero', u0: 0.26, v0: 0.3, uSize: 0.48, fallbackHex: '#ffdca8' },
  { plateId: 'smacs', u0: 0.36, v0: 0.34, uSize: 0.28, fallbackHex: '#ffcf94' },
  { plateId: 'stephans_quintet', u0: 0.24, v0: 0.26, uSize: 0.3, fallbackHex: '#ffd6a4' },
  { plateId: 'hudf', u0: 0.42, v0: 0.42, uSize: 0.22, fallbackHex: '#cfe0ff' },
  { plateId: 'ring_m57', u0: 0.32, v0: 0.3, uSize: 0.36, fallbackHex: '#88e2d8' },
  { plateId: 'southern_ring', u0: 0.31, v0: 0.29, uSize: 0.38, fallbackHex: '#ffb98a' },
];

const stampCache = new Map<string, HTMLCanvasElement>();

function makeOffscreen(size: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return c;
}

/**
 * Returns a cached circular alpha-feathered real JWST/Hubble galaxy cutout stamp.
 * Zero per-frame allocation, zero MS-Paint vector squiggles, safe fallback in jsdom.
 */
export function getGalaxyStampCanvas(
  stampIdx: number,
  sizePx = 128,
  tintHex?: string
): HTMLCanvasElement | null {
  const spec = STAMP_SPECS[((stampIdx % STAMP_SPECS.length) + STAMP_SPECS.length) % STAMP_SPECS.length];
  const img = getCosmicPlateImage(spec.plateId);
  if (!img) return null;

  const qSize = Math.max(48, Math.min(256, Math.round(sizePx)));
  const key = `${stampIdx % STAMP_SPECS.length}:${qSize}:${tintHex ?? 'raw'}`;
  const hit = stampCache.get(key);
  if (hit) return hit;

  const canvas = makeOffscreen(qSize);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx || typeof ctx.drawImage !== 'function') return null;

  const srcSide = Math.max(32, Math.min(img.naturalWidth, img.naturalHeight) * spec.uSize);
  const sx = Math.max(0, Math.min(img.naturalWidth - srcSide, img.naturalWidth * spec.u0));
  const sy = Math.max(0, Math.min(img.naturalHeight - srcSide, img.naturalHeight * spec.v0));

  ctx.clearRect(0, 0, qSize, qSize);
  ctx.drawImage(img, sx, sy, srcSide, srcSide, 0, 0, qSize, qSize);

  // Boost core contrast slightly so small galaxy stamps read crisply over deep-field plates
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = 0.28;
  ctx.drawImage(canvas, 0, 0);
  ctx.restore();

  if (tintHex) {
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = tintHex;
    ctx.fillRect(0, 0, qSize, qSize);
    ctx.restore();
  }

  // Smooth circular radial feather mask
  if (typeof ctx.createRadialGradient === 'function') {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-in';
    const mask = ctx.createRadialGradient(
      qSize * 0.5,
      qSize * 0.5,
      qSize * 0.06,
      qSize * 0.5,
      qSize * 0.5,
      qSize * 0.46
    );
    mask.addColorStop(0, 'rgba(255,255,255,1)');
    mask.addColorStop(0.38, 'rgba(255,255,255,0.82)');
    mask.addColorStop(0.68, 'rgba(255,255,255,0.22)');
    mask.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, qSize, qSize);
    ctx.restore();
  }

  stampCache.set(key, canvas);
  return canvas;
}

/**
 * Draws a real feathered JWST/Hubble galaxy stamp at (x, y) with arbitrary rotation/scale/mirror.
 * Returns true if the real photographic stamp was drawn, false if not yet decoded.
 */
export function drawRealGalaxyStamp(
  c2d: CanvasRenderingContext2D,
  stampIdx: number,
  x: number,
  y: number,
  radius: number,
  opts?: {
    tilt?: number;
    scaleX?: number;
    scaleY?: number;
    alpha?: number;
    tintHex?: string;
    additive?: boolean;
  }
): boolean {
  const stamp = getGalaxyStampCanvas(stampIdx, 128, opts?.tintHex);
  if (!stamp) return false;
  c2d.save();
  c2d.translate(x, y);
  if (opts?.tilt) c2d.rotate(opts.tilt);
  c2d.scale(opts?.scaleX ?? 1, opts?.scaleY ?? 1);
  if (opts?.additive && 'globalCompositeOperation' in c2d) {
    c2d.globalCompositeOperation = 'lighter';
  }
  c2d.globalAlpha = Math.max(0, Math.min(1, opts?.alpha ?? 1));
  c2d.drawImage(stamp, -radius, -radius, radius * 2, radius * 2);
  c2d.restore();
  return true;
}

/** Preloads the plates backing galaxy stamps so frame 1 is photographic immediately. */
export function preloadGalaxyStamps(): void {
  for (const s of STAMP_SPECS) {
    getCosmicPlateImage(s.plateId);
  }
}

export const GALAXY_STAMP_COUNT = STAMP_SPECS.length;
