import { opticalWash, paintWash } from './opticalWashes';

const RESIDUAL = [[0.1, 'rgba(255,220,149,0.05)'], [0.65, 'rgba(255,182,101,0.36)'], [1, 'rgba(245,139,77,0.18)']] as const;
const TRACE = [[0, 'rgba(0,6,15,0)'], [0.67, 'rgba(0,6,15,0.58)'], [1, 'rgba(0,6,15,0)']] as const;

/** Fill only the area between measurement and prediction. A perfect fit clears
 * the amber wash, keeping the trace legible without an extra error gauge. */
export function drawDipResiduals(
  ctx: CanvasRenderingContext2D, observation: Float32Array, model: Float32Array, top: number, height: number,
) {
  ctx.save();
  ctx.translate(0, top);
  ctx.scale(1, height);
  ctx.fillStyle = opticalWash(ctx, 'residual', 'vertical', RESIDUAL);
  ctx.beginPath();
  ctx.moveTo(observation[0], (observation[1] - top) / height);
  for (let i = 2; i < observation.length; i += 2) ctx.lineTo(observation[i], (observation[i + 1] - top) / height);
  for (let i = model.length - 2; i >= 0; i -= 2) ctx.lineTo(model[i], (model[i + 1] - top) / height);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawSignalStrip(
  c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number,
  color: string, signal: Float32Array, active: boolean
) {
  const bx = x - w / 2, by = y + h / 2;
  c.save();
  paintWash(c, 'trace', bx - 3, y - h, w + 6, h * 2, TRACE);
  c.strokeStyle = color;
  c.globalAlpha = active ? 0.5 : 0.29;
  c.lineWidth = 1;
  c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + w, by);
  for (let k = 0; k <= 8; k++) {
    const xx = bx + k * w / 8;
    c.moveTo(xx, by + 1); c.lineTo(xx, by + (k % 4 === 0 ? 4 : 2));
  }
  c.stroke();
  c.lineJoin = 'round';
  c.lineWidth = active ? 2 : 1.5;
  c.globalAlpha = 1;
  c.beginPath();
  c.moveTo(bx, by - signal[0] * h);
  for (let i = 1; i < signal.length; i++) c.lineTo(bx + i / (signal.length - 1) * w, by - signal[i] * h);
  c.stroke();
  c.lineTo(bx + w, by); c.lineTo(bx, by); c.closePath();
  c.fillStyle = color;
  c.globalAlpha = active ? 0.24 : 0.12;
  c.fill();
  c.globalAlpha = 1;
  c.beginPath();
  c.arc(bx + w, by - signal[signal.length - 1] * h, active ? 2.8 : 2, 0, Math.PI * 2);
  c.fill();
  c.restore();
}
