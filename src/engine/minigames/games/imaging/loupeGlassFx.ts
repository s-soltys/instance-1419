import { drawOpticalStar } from '../../render/StarPSFAtlas';
import { clamp } from '../../tactilePhysics';
import type { Band } from './loupe';

interface LoupeTargetRef {
  nx: number;
  ny: number;
  band: Band;
  found: boolean;
  isDecoy: boolean;
}

interface MicroStar {
  nx: number;
  ny: number;
  r: number;
  phase: number;
  tint: string;
}

const TAU = Math.PI * 2;
const MICRO_STARS: readonly MicroStar[] = (() => {
  let seed = 191941;
  const rand = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const palette = ['#fff6e4', '#d6ebff', '#ffd5a2', '#b8deff', '#ffe9c6'];
  return Array.from({ length: 120 }, () => ({
    nx: 0.04 + rand() * 0.92,
    ny: 0.06 + rand() * 0.88,
    r: 0.9 + Math.pow(rand(), 2.4) * 2.2,
    phase: rand() * TAU,
    tint: palette[Math.floor(rand() * palette.length)],
  }));
})();

/** Rich starfield micro-stars inside the magnified loupe aperture so stars pop cleanly. */
export function drawProminentLoupeStars(
  c: CanvasRenderingContext2D,
  lx: number,
  ly: number,
  loupeR: number,
  band: Band,
  w: number,
  h: number,
  timeSec: number,
): void {
  c.save();
  c.globalCompositeOperation = 'lighter';
  const bandTint = band === 'xray' ? '#98d8ff' : band === 'infrared' ? '#ffb884' : '';
  for (let i = 0; i < MICRO_STARS.length; i++) {
    const s = MICRO_STARS[i];
    const sx = s.nx * w;
    const sy = s.ny * h;
    if (Math.hypot(sx - lx, sy - ly) > loupeR + 6) continue;
    drawOpticalStar(c, sx, sy, s.r * 1.24, {
      colorHex: i % 3 === 0 && bandTint ? bandTint : s.tint,
      spikes: s.r > 2.1 ? 4 : 0, rotationRad: Math.PI / 8,
      alpha: band === 'xray' ? .56 : .73, timeSec, scintPhase: s.phase,
    });
  }
  c.restore();
}

/** A dim spectral wash keeps the white diffraction core legible at magnification. */
export function drawLoupeSourceGlowBoost(
  c: CanvasRenderingContext2D,
  tx: number,
  ty: number,
  band: Band,
  isDecoy: boolean,
  timeSec: number,
): void {
  if (isDecoy) return;
  const col = band === 'xray' ? '#8ce2ff' : band === 'infrared' ? '#ff9f66' : '#ffe9ad';
  const pulse = 0.88 + 0.12 * Math.sin(timeSec * 3.4 + tx * 0.05);
  const rad = 20 * pulse;
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha = 0.17;
  const grad = c.createRadialGradient(tx, ty, 2, tx, ty, rad);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.28, col);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = grad;
  c.beginPath();
  c.arc(tx, ty, rad, 0, TAU);
  c.fill();
  c.restore();
}

/**
 * 360° directional guidance signal hugging the loupe circle.
 * Points toward the nearest unfound real target in the active band; if none remain in this band,
 * returns the next band containing unfound targets so the filter tab lights up as a clear cue.
 */
export function drawDirectionalRimSignal(
  c: CanvasRenderingContext2D,
  band: Band,
  bandCol: string,
  lx: number,
  ly: number,
  loupeR: number,
  targets: readonly LoupeTargetRef[],
  w: number,
  h: number,
  timeSec: number,
): Band | null {
  let nearest: LoupeTargetRef | null = null;
  let nearestDist = Infinity;
  let fallbackBand: Band | null = null;

  for (const t of targets) {
    if (t.found || t.isDecoy) continue;
    if (t.band === band) {
      const d = Math.hypot(t.nx * w - lx, t.ny * h - ly);
      if (d < nearestDist) {
        nearestDist = d;
        nearest = t;
      }
    } else if (!fallbackBand) {
      fallbackBand = t.band;
    }
  }

  c.save();
  c.translate(lx, ly);

  if (!nearest) {
    // Clear pulse prompting player to switch band tab below
    if (fallbackBand) {
      const pulse = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(timeSec * 4.5));
      c.strokeStyle = fallbackBand === 'infrared' ? '#ff9860' : fallbackBand === 'xray' ? '#7fd8ff' : '#ffe29c';
      c.globalAlpha = pulse;
      c.lineWidth = 1.6;
      c.setLineDash([6, 8]);
      c.beginPath();
      c.arc(0, 0, loupeR + 12, 0, TAU);
      c.stroke();
      c.setLineDash([]);
      c.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      c.textAlign = 'center';
      c.fillStyle = c.strokeStyle;
      const tag = fallbackBand === 'infrared' ? '2 · IR ↓' : fallbackBand === 'xray' ? '3 · X-RAY ↓' : '1 · OPT ↓';
      c.fillText(tag, 0, loupeR + 26);
    }
    c.restore();
    return fallbackBand;
  }

  const tx = nearest.nx * w - lx;
  const ty = nearest.ny * h - ly;
  const bearing = Math.atan2(ty, tx);
  const prox = clamp(1 - nearestDist / Math.max(220, Math.min(w, h) * 0.65), 0, 1);
  const inLens = nearestDist < loupeR * 0.85;
  const bars = 64;

  // 360° perimeter equalizer peaking cleanly on the bearing pointing at the hidden target
  c.strokeStyle = inLens ? '#8be9c0' : bandCol;
  c.lineWidth = 1.5;
  c.globalAlpha = 0.55 + prox * 0.42;
  c.beginPath();
  for (let i = 0; i < bars; i++) {
    const a = (i / bars) * TAU;
    let delta = Math.abs(Math.atan2(Math.sin(a - bearing), Math.cos(a - bearing)));
    if (inLens) delta *= 0.25;
    const lobe = Math.exp(-delta * delta * (inLens ? 1.4 : 4.2));
    const ripple = 1.4 + Math.sin(i * 5 + timeSec * 4.2) * 1.1;
    const amp = lobe * (5 + prox * 20) + ripple;
    c.moveTo(Math.cos(a) * (loupeR + 6), Math.sin(a) * (loupeR + 6));
    c.lineTo(Math.cos(a) * (loupeR + 6 + amp), Math.sin(a) * (loupeR + 6 + amp));
  }
  c.stroke();

  // Bearing pointer arc + chevron arrow when source is still outside the circle
  if (!inLens) {
    const glowArc = 0.28;
    c.strokeStyle = bandCol;
    c.globalAlpha = 0.72 + prox * 0.26;
    c.lineWidth = 2.6;
    c.beginPath();
    c.arc(0, 0, loupeR + 10, bearing - glowArc, bearing + glowArc);
    c.stroke();

    const tipR = loupeR + 24 + Math.sin(timeSec * 5.0) * 3;
    const baseR = loupeR + 14;
    c.fillStyle = bandCol;
    c.beginPath();
    c.moveTo(Math.cos(bearing) * tipR, Math.sin(bearing) * tipR);
    c.lineTo(Math.cos(bearing - 0.085) * baseR, Math.sin(bearing - 0.085) * baseR);
    c.lineTo(Math.cos(bearing + 0.085) * baseR, Math.sin(bearing + 0.085) * baseR);
    c.closePath();
    c.fill();
  }
  c.restore();
  return null;
}
