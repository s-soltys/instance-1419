type Brush = CanvasRenderingContext2D;
export const gold = '#ffbd68', ice = '#78ddff', pearl = '#fff1c8', blue = '#568aff';
export const tau = Math.PI * 2;

// One hundred local units per instrument radius. The live game owns clipping,
// so the plate follows magnification and each split photometer half exactly.
export function plate(c: Brush, x: number, y: number, r: number) {
  c.save();
  c.translate(x, y);
  c.scale(r / 100, r / 100);
  c.globalCompositeOperation = 'lighter';
  c.lineCap = 'round';
}

export function light(c: Brush, x: number, y: number, w: number, h: number, ink: string, alpha: number) {
  c.save();
  c.translate(x, y);
  c.scale(w, h);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, ink);
  g.addColorStop(.24, ink + '98');
  g.addColorStop(.65, ink + '30');
  g.addColorStop(1, ink + '00');
  c.globalAlpha = alpha;
  c.fillStyle = g;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}

export function trace(c: Brush, color: string, width: number, alpha: number) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.globalAlpha = alpha;
  c.stroke();
}
