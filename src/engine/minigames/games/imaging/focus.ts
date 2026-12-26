/** Encode each colour as a different number of aligned registration cuts.
 * The matching fixed cuts stay visible inside the outer focus collar. */
export function witness(
  c: CanvasRenderingContext2D, cx: number, cy: number, angle: number, index: number,
  r: number, ink: string, fixed: boolean,
) {
  c.save();
  c.translate(cx, cy);
  c.rotate(angle);
  const x = r + (fixed ? 6 : -8);
  c.translate(x, 0);
  c.globalAlpha = 1;
  c.strokeStyle = ink;
  c.fillStyle = '#040b16';
  c.lineWidth = 1;
  const half = 4 + 2 * index;
  c.beginPath();
  c.moveTo(-4, -half);
  c.lineTo(4, -half);
  c.lineTo(4, half);
  c.lineTo(-4, half);
  c.closePath();
  c.fill(); c.stroke();
  c.lineWidth = 1.4;
  c.beginPath();
  for (let i = 0; i <= index; i++) {
    const y = 4 * (i - index / 2);
    c.moveTo(-2, y); c.lineTo(2, y);
  }
  c.stroke();
  c.restore();
}

/** Use the same centre crop in every shell. Stretching a 16:9 plate
 * into a square gave elongated galaxy cores and a visible central seam. */
export function drawField(
  c: CanvasRenderingContext2D, source: HTMLCanvasElement,
  cx: number, cy: number, span: number,
) {
  const side = Math.min(source.width, source.height);
  c.drawImage(source, (source.width - side) / 2, (source.height - side) / 2,
    side, side, cx - span / 2, cy - span / 2, span, span);
}
