import { drawDustPatch } from './dust';
import { clamp } from '../../tactilePhysics';

/** Scatter light along the tangent to the illuminated dust layer. The second
 * sheet is narrower and displaced, with no decoy-specific color or shape. */
export function drawDustSheet(
  c: CanvasRenderingContext2D, x: number, y: number, radius: number, angle: number,
  offsetX: number, offsetY: number, resonance: number, light: number, compact: boolean
) {
  const scale = compact ? 0.6 : 1;
  const length = clamp(radius * 0.8, 64 * scale, 125 * scale);
  const height = length * 0.38;
  const alpha = clamp(light * 0.45 + 0.46 + resonance * 0.21, 0, 1);
  c.save();
  c.translate(x, y);
  c.rotate(angle + Math.PI * 0.5);
  drawDustPatch(c, 0, 0, length, height, 0, true, alpha);
  drawDustPatch(c, length * 0.21 + offsetX, offsetY, length * 0.7, height * 0.5, 0.23, true, alpha * 0.8);
  c.globalCompositeOperation = 'lighter';
  c.strokeStyle = resonance > 0.35 ? '#85ffe1' : '#cceaff';
  c.lineCap = 'round';
  for (let k = 0; k < 4; k++) {
    c.globalAlpha = alpha * (0.32 - k * 0.058);
    c.lineWidth = scale * (1.45 + k * 2.8);
    c.beginPath();
    c.arc(0, radius, radius, -Math.PI / 2 - 0.23, -Math.PI / 2 + 0.23);
    c.stroke();
  }
  c.restore();
}

/** Show measured normals without drawing the hidden origin. */
export function drawNormal(
  c: CanvasRenderingContext2D, x: number, y: number, r: number, angle: number,
  flash: number, resonance: number, color: string
) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  const len = r * (0.26 + flash * 0.32);
  c.strokeStyle = resonance > 0.35 ? color : '#e3f5ff';
  c.globalAlpha = 0.42 + flash * 0.54;
  c.lineWidth = 1.25;
  c.beginPath();
  c.moveTo(-len + 7, -4); c.lineTo(-len, 0); c.lineTo(-len + 7, 4);
  c.stroke();
  c.setLineDash([5, 4]);
  c.beginPath();
  c.moveTo(-len, 0); c.lineTo(-4, 0);
  c.stroke();
  c.restore();
}
