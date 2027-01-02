import { drawGlowStroke } from '../../render/OpticalDrawUtils';
import { drawOpticalStar } from '../../render/StarPSFAtlas';

type Brush = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const step = TAU / 8;
const cos = Math.cos;
const sin = Math.sin;

const paintCache = new WeakMap<Brush, {
  blades: CanvasGradient[];
  glass: CanvasGradient;
  rim: CanvasGradient;
  feather: CanvasGradient;
}>();

/** All gradients are authored at a constant radius in local coordinates.
 * Scale the drawing transform for aperture changes and window resizing. */
function barrelMaterials(c: Brush) {
  const cached = paintCache.get(c);
  if (cached) return cached;
  const radius = 200, r = radius;
  const blades: CanvasGradient[] = [];
  for (let k = 0; k < 8; k++) {
    const a = k * step, b = a + step, reach = 0.96;
    const metal = c.createLinearGradient(
      cos(a + reach) * radius, sin(a + reach) * radius,
      cos(b + reach) * radius, sin(b + reach) * radius,
    );
    metal.addColorStop(0, '#0f1822');
    metal.addColorStop(0.33, '#1a2939');
    metal.addColorStop(0.8, '#27394c');
    metal.addColorStop(1, '#101925');
    blades.push(metal);
  }
  const feather = c.createRadialGradient(0, 0, radius * 0.45, 0, 0, radius);
  feather.addColorStop(0, '#04091600');
  feather.addColorStop(0.8, '#04091622');
  feather.addColorStop(1, '#040916ae');
  const glass = c.createRadialGradient(0, 0, 0, 0, 0, r);
  glass.addColorStop(0, '#131c2c');
  glass.addColorStop(0.74, '#111e2c');
  glass.addColorStop(0.89, '#0c1622');
  glass.addColorStop(0.93, '#050912');
  glass.addColorStop(0.97, '#182533');
  glass.addColorStop(1, '#090e17');
  const rim = c.createLinearGradient(0, -r, 0, r);
  rim.addColorStop(0, '#b7cde4');
  rim.addColorStop(0.28, '#455f76');
  rim.addColorStop(0.66, '#17232f');
  rim.addColorStop(1, '#66849e');
  const materials = { blades, glass, rim, feather };
  paintCache.set(c, materials);
  return materials;
}

/** Each trailing edge coincides with the next
 * leading edge even while the shutter is moving. */
export function drawLeaves(c: Brush, x: number, y: number, radius: number, open: number): void {
  if (open > 0.995) return;
  const materials = barrelMaterials(c);
  const factor = radius / 200;
  radius = 200;
  const r = radius * open;
  const reach = 0.96 - open * 0.62;
  const ctrl = 0.56 * radius + r * 0.44;
  const ctrlAngle = reach * 0.48 - 0.22 * (1 - open);
  c.save();
  c.translate(x, y);
  c.scale(factor, factor);
  for (let k = 0; k < 8; k++) {
    const a = k * step + open * 0.64;
    const b = a + step;
    const roll = 0.5 + 0.5 * sin(a + 0.98);
    const metal = materials.blades[k];
    c.beginPath();
    c.moveTo(r * cos(a), r * sin(a));
    c.quadraticCurveTo(ctrl * cos(a + ctrlAngle), ctrl * sin(a + ctrlAngle),
      radius * cos(a + reach), radius * sin(a + reach));
    c.arc(0, 0, radius, a + reach, b + reach);
    c.quadraticCurveTo(ctrl * cos(b + ctrlAngle), ctrl * sin(b + ctrlAngle), r * cos(b), r * sin(b));
    if (r > 0.01) c.arc(0, 0, r, b, a, true);
    c.closePath();
    c.fillStyle = metal;
    c.fill();
    c.fillStyle = `rgba(2, 9, 17, ${0.12 + roll * 0.44})`;
    c.fill();
  }
  for (let k = 0; k < 8; k++) {
    const a = k * step + open * 0.64;
    c.beginPath();
    c.moveTo(r * cos(a), r * sin(a));
    c.quadraticCurveTo(ctrl * cos(a + ctrlAngle), ctrl * sin(a + ctrlAngle),
      radius * cos(a + reach), radius * sin(a + reach));
    c.lineWidth = 2.8;
    c.strokeStyle = '#010810b3';
    c.stroke();
    c.lineWidth = 0.95;
    c.strokeStyle = `rgba(182, 219, 255, ${0.33 - cos(a) * 0.18})`;
    c.stroke();
  }
  c.globalAlpha = 1 - open;
  c.fillStyle = materials.feather;
  c.fillRect(-radius, -radius, 2 * radius, 2 * radius);
  c.restore();
}

/** The fixed barrel remains visible at maximum aperture, with a matching
 * undercut behind the movable rim. */
export function drawBarrel(c: Brush, x: number, y: number, outer: number, aperture: number) {
  c.save();
  c.translate(x, y);
  const { glass, rim } = barrelMaterials(c);
  const factor = (outer + 10) / 200;
  const r = 200;
  c.scale(factor, factor);
  aperture /= factor;
  outer /= factor;
  c.fillStyle = glass;
  c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
  c.strokeStyle = rim;
  c.lineWidth = 1.15;
  c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
  c.globalAlpha = 0.44;
  c.beginPath(); c.arc(0, 0, aperture + 10, 0, TAU); c.stroke();
  c.strokeStyle = '#7896b3';
  c.globalAlpha = 0.24;
  c.lineWidth = 0.8;
  c.beginPath();
  for (let t = 0; t < 144; t++) {
    const a = t * TAU / 144;
    const len = t % 6 === 0 ? 8 : 4;
    c.moveTo((outer - 9) * cos(a), (outer - 9) * sin(a));
    c.lineTo((outer - len - 9) * cos(a), (outer - len - 9) * sin(a));
  }
  c.stroke();
  c.restore();
}

export interface HazardTrack {
  offsetScale: number;
  dirX: number;
  dirY: number;
  telegraphSec: number;
  maxTelegraphSec: number;
  progress: number;
  speed: number;
  isFlare: boolean;
  spoiled?: boolean;
}

export function hazardEndpoints(hz: HazardTrack, cx: number, cy: number, scale: number) {
  const x = cx - hz.dirY * hz.offsetScale * scale;
  const y = cy + hz.dirX * hz.offsetScale * scale;
  const span = scale * 0.52;
  return { x0: x - hz.dirX * span, y0: y - hz.dirY * span,
    x1: x + hz.dirX * span, y1: y + hz.dirY * span };
}

/** The two edge gates indicate precisely how much of the hazarded
 * chord the current aperture admits. They converge as the iris closes. */
export function drawHazard(
  c: Brush, hz: HazardTrack, cx: number, cy: number, scale: number, apR: number,
) {
  const { x0, y0, x1, y1 } = hazardEndpoints(hz, cx, cy, scale);
  const d = Math.abs(hz.offsetScale * scale);
  const contact = apR + 2;
  const unsafe = d <= contact;
  const col = hz.isFlare ? '#ff7a73' : unsafe ? '#ffbd6a' : '#89e6c6';
  c.save();
  c.translate(x0, y0);
  c.rotate(Math.atan2(hz.dirY, hz.dirX));
  const span = Math.hypot(x1 - x0, y1 - y0);
  c.strokeStyle = col;
  c.fillStyle = col;
  if (hz.telegraphSec > 0) {
    const urgency = 1 - hz.telegraphSec / hz.maxTelegraphSec;
    c.globalAlpha = 0.58 + 0.3 * urgency;
    c.setLineDash(hz.isFlare ? [8, 4, 2, 4] : [5, 6]);
    c.lineDashOffset = -urgency * 24;
    c.lineWidth = hz.isFlare ? 1.35 : 1;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(span, 0); c.stroke();
    c.setLineDash([]);
    const p = span * (0.26 + 0.08 * urgency);
    c.beginPath();
    c.moveTo(p, 0); c.lineTo(p - 9, -5); c.lineTo(p - 9, 5); c.closePath(); c.fill();
  } else {
    const x = span * hz.progress;
    const end = Math.max(0, x - 0.17 * span);
    c.lineWidth = hz.isFlare ? 2.4 : 1.5;
    const stride = (x - end) / 16;
    for (let k = 0; k < 16; k++) {
      c.globalAlpha = (k + 1) / 16;
      c.beginPath();
      c.moveTo(end + k * stride, 0);
      c.lineTo(end + (k + 1) * stride, 0);
      c.stroke();
    }
    drawOpticalStar(c, x, 0, hz.isFlare ? 6.8 : 4.8, {
      spectralClass: hz.isFlare ? 'K' : 'F', spikes: 6, alpha: 1,
    });
    c.strokeStyle = col;
  }
  const half = Math.sqrt(Math.max(0, contact * contact - d * d));
  const left = span / 2 - half;
  const right = span / 2 + half;
  if (unsafe && hz.progress < right / span + 0.17) {
    c.globalAlpha = 0.9;
    drawGlowStroke(c, ctx => {
      ctx.moveTo(left - 5, -6); ctx.lineTo(left, 0); ctx.lineTo(left - 5, 6);
      ctx.moveTo(right + 5, -6); ctx.lineTo(right, 0); ctx.lineTo(right + 5, 6);
    }, col, 1.7);
  }
  c.restore();
}
