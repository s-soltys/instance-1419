import type { CosmicPalette } from '../../render/OpticalDrawUtils';
import { drawSoftDustPuff } from '../../render/StarPSFAtlas';

export type Depth = 'near' | 'mid' | 'deep' | 'rogue';
interface Track {
  layer: Depth;
  baseNx: number;
  baseNy: number;
}

/** All lengths are fractions of the lens radius. Keep an empty band
 * inside the brass scale so a star can never steal the slider's input. */
export function travel(layer: Depth, shift: number) {
  if (layer === 'rogue') return 0;
  const amplitude = shift * 3.2;
  return layer === 'near' ? amplitude : layer === 'mid' ? amplitude * 0.44 : amplitude * 0.04;
}

/** Pick a home position with separation from the other orbits across
 * the full baseline. Done once at stage setup, never per frame. */
export function placeStar(
  prior: Track[], layer: Depth, shift: number, ellipse: boolean, rng: () => number,
) {
  const amplitude = travel(layer, shift);
  const reach = 0.82;
  let baseNx = 0, baseNy = 0, best = -1;
  for (let k = 0; k < 64; k++) {
    const y = (rng() * 2 - 1) * (layer === 'rogue' ? 0.45 : 0.68 - amplitude * 0.45);
    const yMax = Math.abs(y) + (ellipse ? amplitude * 0.45 : 0);
    const xMax = Math.max(0, Math.sqrt(reach * reach - yMax * yMax) - amplitude);
    const x = (rng() * 2 - 1) * Math.min(xMax, layer === 'rogue' ? 0.45 : 0.72);
    let margin = 1;
    for (const other of prior) {
      const diff = amplitude - travel(other.layer, shift);
      const dx = x - other.baseNx;
      const dy = y - other.baseNy;
      if (ellipse) {
        for (let t = 0; t < 16; t++) {
          const phase = t * Math.PI / 8;
          margin = Math.min(margin, Math.hypot(dx + diff * Math.sin(phase), dy + diff * Math.cos(phase) * 0.45));
        }
      } else {
        margin = Math.min(margin, Math.hypot(Math.max(0, Math.abs(dx) - Math.abs(diff)), dy));
      }
    }
    if (margin > best) { best = margin; baseNx = x; baseNy = y; }
    if (best >= 0.34) break;
  }
  return { baseNx, baseNy };
}

/** A broken registration circle separates moving candidates from
 * ambient plate stars without giving away their distance. */
export function bracketStar(
  c: CanvasRenderingContext2D, x: number, y: number, selected: boolean, compact: boolean, ink: string,
) {
  const r = compact ? 9 : 13;
  drawSoftDustPuff(c, x, y, r * 2.3, '#040a14', 0.7);
  c.save();
  c.translate(x, y);
  c.strokeStyle = selected ? ink : '#d8edff9e';
  c.lineWidth = selected ? 1.7 : 1;
  for (let n = 0; n < 4; n++) {
    c.beginPath();
    c.arc(0, 0, r, 0.45, Math.PI / 2 - 0.45);
    if (selected) {
      c.moveTo(r + 1, 0); c.lineTo(r + 7, 0);
    }
    c.stroke();
    c.rotate(Math.PI / 2);
  }
  c.restore();
}

export function paintPass(
  c: CanvasRenderingContext2D, palette: CosmicPalette, x: number, y: number,
  compact: boolean, label: string, count: number, found: number,
) {
  c.save();
  c.font = compact ? '600 9px ui-monospace, Menlo, monospace' : '600 11px ui-monospace, Menlo, monospace';
  c.fillStyle = '#d7eaff';
  c.textAlign = 'right';
  c.fillText(label, x + 24, y);
  c.translate(x + 42, y - 4);
  for (let i = 0; i < count; i++) {
    c.strokeStyle = i < found ? palette.lockHex : palette.accentHex;
    c.fillStyle = palette.lockHex;
    c.beginPath();
    c.arc(i * 16, 0, 4, 0, Math.PI * 2);
    if (i < found) c.fill();
    c.stroke();
  }
  c.restore();
}
