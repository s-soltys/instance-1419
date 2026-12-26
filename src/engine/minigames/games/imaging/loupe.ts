import { clamp } from '../../tactilePhysics';
import { drawSoftDustPuff } from '../../render/StarPSFAtlas';

type Brush = CanvasRenderingContext2D;
export type Band = 'optical' | 'infrared' | 'xray';
interface Source {
  nx: number;
  ny: number;
  band: Band;
  found: boolean;
  isDecoy: boolean;
  jetAngle: number;
}

export const MAG = 1.18;

/** Match the exact plate magnification when testing a tag. */
export function nearestSource<T extends Source>(
  targets: T[], band: Band, w: number, h: number, x: number, y: number, r: number,
  px: number, py: number, pickRadius: number,
) {
  if (Math.hypot(px - x, py - y) > r) return null;
  let best: T | null = null;
  let bestDist = pickRadius;
  for (const t of targets) {
    if (t.found || t.band !== band) continue;
    const dx = (t.nx * w - x) * MAG;
    const dy = (t.ny * h - y) * MAG;
    if (Math.hypot(dx, dy) > r - 2) continue;
    const distance = Math.hypot(px - (x + dx), py - (y + dy));
    if (distance < bestDist) {
      bestDist = distance;
      best = t;
    }
  }
  return best;
}

/** Colourise luminance inside the aperture. The diffuse structure
 * remains registered in all three views, with a much darker X-ray sky. */
export function spectralWash(c: Brush, band: Band, x: number, y: number, r: number) {
  if (band === 'optical') return;
  c.save();
  c.globalCompositeOperation = 'color';
  c.fillStyle = band === 'xray' ? '#3d9cff' : '#f68644';
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.restore();
}

/** Use the same spectrum shape for all unresolved light. It responds
 * to proximity and wavelength without disclosing whether a tag is valid. */
export function drawSpectrum(
  c: Brush, band: Band, color: string, x: number, y: number, r: number,
  targets: Source[], w: number, h: number, time: number,
) {
  const peak = band === 'xray' ? 0.21 : band === 'infrared' ? 0.76 : 0.5;
  let strength = 0;
  for (const t of targets) {
    if (t.found || t.band !== band) continue;
    const d = Math.hypot(t.nx * w - x, t.ny * h - y);
    strength = Math.max(strength, clamp(1 - d / (r * 1.9), 0, 1));
  }
  c.save();
  c.translate(x, y);
  c.strokeStyle = color;
  c.lineWidth = 1.4;
  c.globalAlpha = 0.66 + strength * 0.33;
  c.beginPath();
  const bars = Math.max(32, Math.round(r * 0.5));
  for (let i = 0; i <= bars; i++) {
    const t = i / bars;
    const a = Math.PI * (0.25 + 0.5 * (1 - t));
    const signal = Math.exp(-170 * (t - peak) ** 2) + 0.36 * Math.exp(-500 * (t - peak + 0.12) ** 2);
    const amplitude = signal * (4 + 19 * strength);
    const floor = 1.5 + Math.sin(i * 35 + time * 2.8);
    const outer = r + 8 + floor + amplitude;
    c.moveTo((r + 7) * Math.cos(a), (r + 7) * Math.sin(a));
    c.lineTo(outer * Math.cos(a), outer * Math.sin(a));
  }
  c.stroke();
  c.restore();
}

/** Bipolar jets, pulsar wind, or an ionisation arc. */
export function sourceEnvelope(c: Brush, t: Source, x: number, y: number, time: number) {
  if (t.isDecoy) return;
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.translate(x, y);
  c.rotate(t.jetAngle);
  if (t.band === 'infrared') {
    for (let lobe = 0; lobe < 2; lobe++) {
      for (let j = 0; j < 11; j++) {
        const f = j / 10;
        drawSoftDustPuff(c, 6 + f * 30, Math.sin(f * 9 + lobe) * f * 3, 5 + f * 6,
          '#ff6935', 0.08 + 0.09 * Math.cos(f * 8 - time) ** 2);
      }
      c.rotate(Math.PI);
    }
  } else if (t.band === 'xray') {
    for (let j = 0; j < 20; j++) {
      const a = j * Math.PI / 10;
      const r = 13 + Math.cos(a * 3 + time) * 2;
      drawSoftDustPuff(c, Math.cos(a) * r, Math.sin(a) * r * 0.58, 9.5, '#377ae9', 0.31);
    }
  } else {
    for (let j = -10; j <= 10; j++) {
      const f = j * 0.1;
      drawSoftDustPuff(c, 15 - f * f * 14, f * 19, 7, '#ffd380', (1 - Math.abs(f)) * 0.27);
    }
  }
  c.restore();
}

export function paintRegister(
  c: Brush, x: number, y: number, band: Band, ink: string, targets: Source[],
) {
  let slot = 0;
  for (const t of targets) {
    if (t.band !== band || t.isDecoy) continue;
    c.save();
    c.translate(x - slot++ * 11, y);
    c.rotate(Math.PI / 4);
    c.strokeStyle = t.found ? '#8be9c0' : ink;
    c.fillStyle = '#8be9c0';
    if (t.found) c.fillRect(-2.5, -2.5, 5, 5);
    c.strokeRect(-2.5, -2.5, 5, 5);
    c.restore();
  }
}
