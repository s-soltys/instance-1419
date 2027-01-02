import type { OpticalDetail } from '../../types';
import type { CosmicPalette } from '../../render/OpticalDrawUtils';
import { drawOpticalStar, drawSoftDustPuff } from '../../render/StarPSFAtlas';
import type { comparatorField, EpochPt } from './epochGeometry';

type Field = ReturnType<typeof comparatorField>;
type Brush = CanvasRenderingContext2D;

/** Leave the measurement glyphs and epoch labels clear even on a stacked exposure. */
export function drawEpochDetail(
  c: Brush, draw: OpticalDetail, f: Field, primary: EpochPt[], secondary: EpochPt[],
  active: number, elapsed: number, cycle: number,
) {
  const r = (f.compact ? 10 : 16) + 3;
  const centre = [f.cx, f.cy, active];
  c.save();
  for (const track of [primary, secondary]) {
    for (let i = 0; i < Math.min(track.length, 3); i++) {
      const x = f.left + track[i].tx * f.scale;
      const y = f.top + track[i].ty * f.scale;
      // Intersect separately so overlapping cutouts stay empty.
      c.beginPath();
      c.rect(f.cx - f.radius, f.cy - f.radius, 2 * f.radius, 2 * f.radius);
      c.rect(x - r, y - r, r * 2, r * 2 + 15);
      c.clip('evenodd');
    }
  }
  for (let i = 0; i < 3; i++) {
    if (active >= 0 && active !== i) continue;
    const p = primary[i];
    draw(c, elapsed, f.left + p.tx * f.scale, f.top + p.ty * f.scale, f.radius, i, active < 0 ? 1 : cycle, centre);
  }
  c.restore();
}

function vector(c: Brush, dx: number, dy: number, length: number, startGap: number, endGap: number) {
  const end = length - endGap;
  if (end < startGap + 2) return;
  c.save();
  c.rotate(Math.atan2(dy, dx));
  c.beginPath();
  c.moveTo(startGap, 0);
  c.lineTo(end, 0);
  c.stroke();
  if (end > startGap + 8) {
    c.setLineDash([]);
    c.beginPath();
    c.moveTo(end - 5, -3);
    c.lineTo(end, 0);
    c.lineTo(end - 5, 3);
    c.stroke();
  }
  c.restore();
}

/** Persistent marks remain legible between flashes and make direction
 * unambiguous in the static comparison mode (including right-to-left). */
export function drawEpochTrack(
  c: Brush, track: EpochPt[], f: Field, palette: CosmicPalette, active: number,
  kind: 'primary' | 'companion' | 'decoy', elapsed: number,
) {
  const decoy = kind === 'decoy';
  const main = kind === 'primary';
  const ink = main ? palette.accentHex : decoy ? '#96b4d2' : '#9addff';
  const radius = f.compact ? 10 : 16;
  c.save();
  for (let i = 0; i < 3; i++) {
    const p = track[i];
    const x = f.left + p.tx * f.scale;
    const y = f.top + p.ty * f.scale;
    const lit = active < 0 || i === active;
    c.save();
    c.translate(x, y);
    c.strokeStyle = ink;
    if (i < 2) {
      const dx = (track[i + 1].tx - p.tx) * f.scale;
      const dy = (track[i + 1].ty - p.ty) * f.scale;
      c.globalAlpha = decoy ? 0.37 : 0.78;
      if (decoy) c.setLineDash([2, 4]);
      vector(c, dx, dy, Math.hypot(dx, dy), radius + 3, radius + 4);
      c.setLineDash([]);
    }
    const r = radius * (decoy ? 0.75 : 1);
    drawSoftDustPuff(c, 0, 0, r * 2.4, '#030917', 0.86);
    drawOpticalStar(c, 0, 0, r * (lit ? 0.86 : 0.40), {
      spectralClass: main ? palette.mode === 'cold' ? 'A' : 'G' : 'B',
      spikes: lit ? 6 : 0, alpha: decoy ? 0.62 : lit ? 1 : 0.82, vibeMode: palette.mode,
    });
    c.globalAlpha = decoy ? 0.61 : lit ? 1 : 0.82;
    c.lineWidth = lit ? 1.65 : 1;
    c.beginPath();
    if (main) {
      c.moveTo(0, -r); c.lineTo(r, 0); c.lineTo(0, r); c.lineTo(-r, 0); c.closePath();
    } else {
      if (decoy) c.setLineDash([3, 4]);
      c.arc(0, 0, r, 0, Math.PI * 2);
    }
    c.stroke();
    if (!decoy) {
      c.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      c.textAlign = 'center';
      c.fillStyle = ink;
      c.fillText(`E${i + 1}`, 0, r + 14);
      if (active === i) {
        const rise = elapsed / 0.74;
        c.globalAlpha = 0.65 * (1 - rise);
        c.lineWidth = 1;
        c.beginPath();
        c.arc(0, 0, r * (1.1 + rise * 0.8), 0, Math.PI * 2);
        c.stroke();
      }
    }
    c.restore();
  }
  c.restore();
}

/** Compare the observed stride to the proposed stride without disclosing
 * the fourth epoch. A miss shows bearing, never the missing distance. */
export function drawSight(
  c: Brush, f: Field, palette: CosmicPalette, track: EpochPt[], tx: number, ty: number,
  guess: (EpochPt & {ok: boolean; timer: number}) | null, tolerance: number, numeric: boolean,
) {
  const x = f.left + tx * f.scale;
  const y = f.top + ty * f.scale;
  const ox = f.left + track[2].tx * f.scale;
  const oy = f.top + track[2].ty * f.scale;
  const stride = Math.hypot(track[2].tx - track[1].tx, track[2].ty - track[1].ty);
  const d = Math.hypot(tx - track[2].tx, ty - track[2].ty);
  if (!guess?.ok && Math.hypot(x - f.cx, y - f.cy) <= f.radius) {
    c.save();
    c.translate(ox, oy);
    c.strokeStyle = palette.accentHex;
    c.globalAlpha = 0.65;
    c.setLineDash([4, 4]);
    vector(c, x - ox, y - oy, d * f.scale, 20, 15);
    c.translate(x - ox, y - oy);
    c.setLineDash([]);
    c.beginPath();
    for (let i = 0; i < 4; i++) {
      c.moveTo(4, 0); c.lineTo(13, 0);
      c.moveTo(18 * Math.cos(0.28), -18 * Math.sin(0.28)); c.arc(0, 0, 18, -0.28, 0.28);
      c.rotate(Math.PI / 2);
    }
    c.stroke();
    c.restore();

    c.save();
    c.fillStyle = '#e0edfc';
    c.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.textAlign = 'left';
    const comparison = `${(d / stride).toFixed(2)}×`;
    c.fillText(numeric ? `${comparison} · ${Math.round(d * 320)} mas` : comparison, x + 23, y + 4);
    c.restore();
  }
  if (!guess) return;
  c.save();
  c.translate(f.left + guess.tx * f.scale, f.top + guess.ty * f.scale);
  c.strokeStyle = guess.ok ? palette.lockHex : '#ff9468';
  c.globalAlpha = guess.ok ? 0.85 : Math.min(1, guess.timer * 2.4);
  c.lineWidth = 1.5;
  c.beginPath();
  c.arc(0, 0, guess.ok ? tolerance * f.scale : 12, 0, Math.PI * 2);
  c.stroke();
  if (!guess.ok) vector(c, track[3].tx - guess.tx, track[3].ty - guess.ty, 33, 15, 0);
  c.restore();
}
