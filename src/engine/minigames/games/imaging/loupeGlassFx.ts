import type { MinigameVisualMode } from '../../types';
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
  mode: MinigameVisualMode,
): void {
  const boost = mode === 'live_v1' || mode === 'live_v2' ? 1.25 : mode === 'live_v3' ? 1.15 : 1.0;
  c.save();
  c.globalCompositeOperation = 'lighter';
  const bandTint = band === 'xray' ? '#98d8ff' : band === 'infrared' ? '#ffb884' : '';
  for (let i = 0; i < MICRO_STARS.length; i++) {
    const s = MICRO_STARS[i];
    const sx = s.nx * w;
    const sy = s.ny * h;
    if (Math.hypot(sx - lx, sy - ly) > loupeR + 6) continue;
    const tw = 0.62 + 0.38 * Math.sin(timeSec * (1.8 + (i % 5) * 0.45) + s.phase);
    const rad = s.r * boost;
    c.globalAlpha = tw * (band === 'xray' ? 0.58 : 0.72);
    c.fillStyle = i % 3 === 0 && bandTint ? bandTint : s.tint;
    c.beginPath();
    c.arc(sx, sy, rad, 0, TAU);
    c.fill();
    if (rad > 1.85) {
      c.globalAlpha = tw * 0.42;
      c.fillRect(sx - rad * 2.6, sy - 0.5, rad * 5.2, 1);
      c.fillRect(sx - 0.5, sy - rad * 2.6, 1, rad * 5.2);
    }
  }
  c.restore();
}

/** Extra luminous corona halo & optional starburst spikes around real sources inside the loupe. */
export function drawLoupeSourceGlowBoost(
  c: CanvasRenderingContext2D,
  tx: number,
  ty: number,
  band: Band,
  isDecoy: boolean,
  timeSec: number,
  mode: MinigameVisualMode,
): void {
  if (isDecoy) return;
  const col = band === 'xray' ? '#8ce2ff' : band === 'infrared' ? '#ff9f66' : '#ffe9ad';
  const pulse = 0.88 + 0.12 * Math.sin(timeSec * 3.4 + tx * 0.05);
  const rad = (mode === 'live_v2' ? 30 : 24) * pulse;
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha = mode === 'classic' ? 0.24 : 0.38;
  const grad = c.createRadialGradient(tx, ty, 2, tx, ty, rad);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.28, col);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = grad;
  c.beginPath();
  c.arc(tx, ty, rad, 0, TAU);
  c.fill();
  if (mode === 'live_v2' || mode === 'live_v1') {
    const rays = mode === 'live_v2' ? 6 : 4;
    const len = mode === 'live_v2' ? 28 : 20;
    c.strokeStyle = col;
    c.lineWidth = 1.1;
    c.globalAlpha = 0.55;
    c.beginPath();
    for (let k = 0; k < rays; k++) {
      const a = (k / rays) * Math.PI + (mode === 'live_v2' ? Math.PI / 6 : 0);
      c.moveTo(tx - Math.cos(a) * len, ty - Math.sin(a) * len);
      c.lineTo(tx + Math.cos(a) * len, ty + Math.sin(a) * len);
    }
    c.stroke();
  }
  c.restore();
}

/** Liquid-glass optical meniscus, drifting caustic ribbons, and chromatic prism bevels inside the loupe. */
export function drawLiquidGlassFilter(
  c: CanvasRenderingContext2D,
  lx: number,
  ly: number,
  loupeR: number,
  bandCol: string,
  timeSec: number,
  mode: MinigameVisualMode,
): void {
  c.save();
  // 1. Curved barrel-lens glass depth meniscus
  const meniscus = c.createRadialGradient(
    lx - loupeR * 0.14,
    ly - loupeR * 0.18,
    loupeR * 0.54,
    lx,
    ly,
    loupeR,
  );
  meniscus.addColorStop(0, 'rgba(255,255,255,0)');
  meniscus.addColorStop(0.76, mode === 'live_v3' ? 'rgba(130,205,255,0.06)' : 'rgba(160,218,255,0.05)');
  meniscus.addColorStop(0.92, mode === 'live_v2' ? 'rgba(255,176,120,0.18)' : 'rgba(130,210,255,0.16)');
  meniscus.addColorStop(1, 'rgba(220,244,255,0.34)');
  c.fillStyle = meniscus;
  c.beginPath();
  c.arc(lx, ly, loupeR, 0, TAU);
  c.fill();

  // 2. Organic liquid-glass refraction caustic ribbons orbiting gently inside the bevel
  const ribbons = mode === 'live_v1' || mode === 'live_v3' ? 3 : 2;
  c.globalCompositeOperation = 'screen';
  for (let r = 0; r < ribbons; r++) {
    c.strokeStyle = r === 0 ? 'rgba(128, 224, 255, 0.24)' : r === 1 ? 'rgba(255, 206, 148, 0.20)' : bandCol;
    c.lineWidth = r === 0 ? 4.5 : 2.6;
    c.beginPath();
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * TAU;
      const wave =
        Math.sin(a * (3 + r) + timeSec * (0.9 + r * 0.35)) * (loupeR * 0.028) +
        Math.cos(a * 5 - timeSec * 0.7 + r) * (loupeR * 0.014);
      const rad = loupeR * (0.91 - r * 0.032) + wave;
      const px = lx + Math.cos(a) * rad;
      const py = ly + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.stroke();
  }

  // 3. Crown/flint chromatic aberration rim split (cyan upper-left vs amber/rose lower-right)
  c.lineWidth = mode === 'live_v1' ? 3.2 : 2.2;
  c.strokeStyle = 'rgba(98, 222, 255, 0.42)';
  c.beginPath();
  c.arc(lx - 1.5, ly - 1.5, loupeR - 2.2, Math.PI * 0.85, Math.PI * 1.62);
  c.stroke();
  c.strokeStyle = mode === 'live_v2' ? 'rgba(255, 140, 198, 0.42)' : 'rgba(255, 186, 114, 0.38)';
  c.beginPath();
  c.arc(lx + 1.5, ly + 1.5, loupeR - 2.2, -Math.PI * 0.15, Math.PI * 0.62);
  c.stroke();

  // 4. Sweeping curved wet-glass specular sheen
  const drift = Math.sin(timeSec * 0.42) * 0.12;
  c.strokeStyle = 'rgba(240, 250, 255, 0.36)';
  c.lineWidth = 3.2;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(lx, ly, loupeR * 0.86, -Math.PI * 0.78 + drift, -Math.PI * 0.40 + drift);
  c.stroke();
  c.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  c.lineWidth = 1.4;
  c.beginPath();
  c.arc(lx, ly, loupeR * 0.81, -Math.PI * 0.72 + drift, -Math.PI * 0.50 + drift);
  c.stroke();

  // 5. Variant extra glass geometry
  if (mode === 'live_v3') {
    c.strokeStyle = 'rgba(186, 232, 255, 0.14)';
    c.lineWidth = 1;
    for (let k = 0; k < 2; k++) {
      const rp = ((timeSec * 0.26 + k * 0.5) % 1) * loupeR * 0.96;
      c.globalAlpha = (1 - rp / loupeR) * 0.5;
      c.beginPath();
      c.arc(lx, ly, Math.max(8, rp), 0, TAU);
      c.stroke();
    }
  } else if (mode === 'live_v2') {
    c.strokeStyle = 'rgba(255, 212, 168, 0.14)';
    c.lineWidth = 1;
    c.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU + timeSec * 0.08;
      const hx = lx + Math.cos(a) * loupeR * 0.74;
      const hy = ly + Math.sin(a) * loupeR * 0.74;
      if (k === 0) c.moveTo(hx, hy);
      else c.lineTo(hx, hy);
    }
    c.closePath();
    c.stroke();
  }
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
  mode: MinigameVisualMode,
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
  c.lineWidth = mode === 'live_v1' ? 2.0 : 1.5;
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
    const glowArc = mode === 'classic' ? 0.28 : 0.36;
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
