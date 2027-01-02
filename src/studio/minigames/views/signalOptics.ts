import type { OpticalDetail } from '../../../engine/minigames/types';

export type Brush = CanvasRenderingContext2D;
export const ice = '99,202,255', gold = '255,176,77', white = '212,249,255';
export const tint = (color: string, a: number) => 'rgba(' + color + ',' + a + ')';

type View = (c: Brush, t: number, size: number, a: number, b: number, samples: ArrayLike<number>, originY: number) => void;

// Every study uses local coordinates. The host can already be rotated, magnified
// or clipped (for example inside a single moving segment of the focus ocular).
export function optic(name: string, summary: string, paint: View) {
  const draw: OpticalDetail = (c, t, x, y, size, a = 0, b = 0, samples = []) => {
    c.save();
    c.translate(x, y);
    c.globalCompositeOperation = 'lighter';
    c.globalAlpha = 1;
    paint(c, t, size, a, b, samples, y);
    c.restore();
  };
  return { name, summary, draw };
}

export function clipDisc(c: Brush, r: number) {
  c.beginPath();
  c.arc(0, 0, r, 0, Math.PI * 2);
  c.clip();
}

export function spectrum(c: Brush, x: number, y: number, x2: number, y2: number) {
  const g = c.createLinearGradient(x, y, x2, y2);
  g.addColorStop(0, '#7255ff');
  g.addColorStop(.24, '#268eff');
  g.addColorStop(.42, '#3deecf');
  g.addColorStop(.57, '#ffd88a');
  g.addColorStop(.78, '#ff863d');
  g.addColorStop(1, '#e32838');
  return g;
}

export function light(c: Brush, x: number, y: number, x2: number, y2: number, color: string) {
  const g = c.createLinearGradient(x, y, x2, y2);
  g.addColorStop(0, tint(color, 0));
  g.addColorStop(.5, tint(color, 1));
  g.addColorStop(1, tint(color, 0));
  return g;
}
