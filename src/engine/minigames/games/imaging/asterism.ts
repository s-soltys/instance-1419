import { lerp } from '../../tactilePhysics';
import { drawGlowPolylineXY } from '../../render/OpticalDrawUtils';
import { drawOpticalStar, drawSoftDustPuff } from '../../render/StarPSFAtlas';

type Brush = CanvasRenderingContext2D;

/** Prefer the star closest to the arrow's bearing. Tab still walks the
 * entire set and remains an escape hatch for irregular constellations. */
export function adjacent(
  key: string, shift: boolean, selected: number, x: Float32Array, y: Float32Array,
  count: number, sequence: number[], done: number,
) {
  const backward = key === 'Tab' && shift;
  const dx = Number(key === 'ArrowRight') - Number(key === 'ArrowLeft');
  const dy = Number(key === 'ArrowDown') - Number(key === 'ArrowUp');
  let score = Infinity;
  let best = -1;
  for (let i = 1; i <= count; i++) {
    const n = (selected < 0 && backward ? count - i : selected + (backward ? -i : i) + count) % count;
    const rank = sequence.indexOf(n);
    if (rank >= 0 && rank < done) continue;
    if (key === 'Tab' || selected < 0) return n;
    const u = x[n] - x[selected], v = y[n] - y[selected];
    const forward = u * dx + v * dy;
    const across = Math.abs(u * dy - v * dx);
    const cost = Math.hypot(u, v) + 2.4 * across;
    if (forward > 0 && cost < score) { best = n; score = cost; }
  }
  return best >= 0 ? best : selected;
}

export function paintGraticule(c: Brush, x: number, y: number, r: number, color: string) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = color;
  c.globalAlpha = 0.18;
  c.lineWidth = 0.85;
  c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();
  c.beginPath();
  for (let i = 0; i < 96; i++) {
    c.moveTo(r - (i % 12 === 0 ? 9 : 3), 0);
    c.lineTo(r, 0);
    c.rotate(Math.PI / 48);
  }
  c.stroke();
  c.restore();
}

export function ordinal(c: Brush, x: number, y: number, radius: number, n: number, ink: string) {
  c.save();
  c.translate(x + radius * 0.79, y - radius * 0.79);
  c.lineWidth = 1;
  c.strokeStyle = ink;
  c.fillStyle = '#061320';
  c.beginPath();
  c.arc(0, 0, 8, 0, 2 * Math.PI);
  c.fill(); c.stroke();
  c.fillStyle = ink;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '600 11px ui-monospace, Menlo, monospace';
  c.fillText(String(n), 0, 1);
  c.restore();
}

/** Small, dark local masks keep the same contrast over a bright
 * nebula and a black deep field without covering the photograph. */
export function shadeNode(c: Brush, x: number, y: number, r: number) {
  drawSoftDustPuff(c, x, y, r * 3.8, '#030b18', 0.82);
}

export function paintTrace(
  c2d: Brush, chainXY: Float32Array, connectedCount: number, lineCol: string, elapsedSec: number,
): void {
  drawGlowPolylineXY(c2d, chainXY, connectedCount, lineCol, 2.0, {
    outerWidthMul: 3.0,
    outerAlpha: 0.24,
    coreAlpha: 0.92,
  });
  // Travel only across links already exposed by playback or the player.
  const phase = (elapsedSec * 1.35) % (connectedCount - 1);
  const i = Math.floor(phase) * 2;
  const t = phase % 1;
  drawOpticalStar(c2d, lerp(chainXY[i], chainXY[i + 2], t),
    lerp(chainXY[i + 1], chainXY[i + 3], t), 5.2, {
      spectralClass: 'A', spikes: 4, alpha: 0.72 * Math.sin(Math.PI * t),
      timeSec: elapsedSec,
    });
}
