import type { OpticalDetail } from '../../../engine/minigames/types';

export type Brush = CanvasRenderingContext2D;
export const ice = '#65caff', gold = '#ffae52', pearl = '#dbf5ff', fire = '#fa6030';
export const tau = Math.PI * 2;
type Pass = (c: Brush, t: number, x: number, y: number, r: number, a: number, b: number, data: ArrayLike<number>) => void;

// All passes use the live instrument radius as their coordinate unit.
export function plate(pass: Pass): OpticalDetail {
  return (c, t, x, y, r, a = 0, b = 0, data = []) => {
    if (r <= 0) return;
    c.save();
    c.translate(x, y);
    c.scale(r, r);
    c.globalCompositeOperation = 'lighter';
    c.lineCap = 'round';
    c.setLineDash([]);
    pass(c, t, x, y, r, a, b, data);
    c.restore();
  };
}

export function plume(c: Brush, x: number, y: number, length: number, height: number, color: string, alpha: number) {
  c.save();
  c.translate(x, y);
  c.scale(length, height);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, color);
  g.addColorStop(.33, color + '7a');
  g.addColorStop(1, color + '00');
  c.fillStyle = g;
  c.globalAlpha = alpha;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}

export function pen(c: Brush, color: string, alpha: number, width: number) {
  c.strokeStyle = color;
  c.globalAlpha = alpha;
  c.lineWidth = width;
  c.beginPath();
}

export function mask(c: Brush, x: number, y: number, r: number) {
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.clip();
}

export function dust(c: Brush, x: number, y: number, size: number, color: string, alpha: number) {
  c.fillStyle = color;
  c.globalAlpha = alpha;
  c.fillRect(x - size / 2, y - size / 2, size, size);
}
