import { opticalWash } from './opticalWashes';
import { drawMachinedBezelHandle } from '../../render/OpticalBezelWidgets';
import { clamp } from '../../tactilePhysics';

const ACCRETION = [[0.06, '#ff7647'], [0.53, '#ffc686'], [0.91, '#fffbe6'], [1, '#9181fc']] as const;

type Axis = 'mass' | 'radius';

function geometry(w: number, h: number, key: Axis) {
  const scale = Math.min(1.5, w / 1280, h / 720);
  const reach = Math.min(w * 0.31, h * 0.53);
  const sign = key === 'mass' ? -1 : 1;
  const span = 0.43 * h;
  const centerY = 0.485 * h;
  const x = w / 2 + sign * reach;
  return { scale, sign, span, centerY, x };
}

function curve(t: number) {
  return 0.18 * (t - 0.5) ** 2;
}

export function caliperReading(w: number, h: number, py: number) {
  const g = geometry(w, h, 'mass');
  return clamp(0.5 - (py - g.centerY) / g.span, 0, 1);
}

export function onCaliper(w: number, h: number, px: number, py: number) {
  const key = px < w / 2 ? 'mass' : 'radius';
  const g = geometry(w, h, key);
  const x = g.x - curve(caliperReading(w, h, py)) * g.span * g.sign;
  const hit = Math.abs(py - g.centerY) <= g.span / 2 + 16 && Math.abs(px - x) <= 23;
  return hit ? key : null;
}

export function drawCaliper(
  c: CanvasRenderingContext2D,
  w: number, h: number, key: Axis, value: number, label: string, controls: string,
  col: string, fixed: boolean, active: boolean, seated: boolean
) {
  const g = geometry(w, h, key);
  const x = (t: number) => g.x - curve(t) * g.span * g.sign;
  const y = (t: number) => g.centerY - (t - 0.5) * g.span;
  const size = clamp(g.scale, 0.74, 1.38);
  c.save();
  c.strokeStyle = col;
  c.lineWidth = 1;
  c.globalAlpha = fixed ? 0.18 : 0.62;
  c.beginPath();
  for (let i = 0; i <= 48; i++) {
    const t = i / 48;
    const len = i % 12 === 0 ? 13 : i % 3 === 0 ? 7 : 3;
    c.moveTo(x(t), y(t)); c.lineTo(x(t) + g.sign * len * size, y(t));
  }
  c.stroke();
  c.beginPath();
  c.moveTo(x(0), y(0));
  for (let i = 1; i <= 64; i++) c.lineTo(x(i / 64), y(i / 64));
  c.stroke();
  c.globalAlpha = fixed ? 0.74 : 1;
  c.fillStyle = col;
  c.font = `600 ${Math.round(15 * size)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  c.textAlign = 'center';
  c.fillText(label, g.x, y(1) - 25 * size);
  if (!fixed) {
    c.font = `500 ${Math.round(12 * size)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c.fillText(controls, g.x, y(0) + 32 * size);
    drawMachinedBezelHandle(c, x(value), y(value), 9 * size, col, { active, locked: seated, orientation: 'vertical' });
  } else {
    c.beginPath();
    c.moveTo(x(value) - 6, y(value)); c.lineTo(x(value) + 6, y(value));
    c.lineWidth = 2;
    c.stroke();
  }
  c.restore();
}

export function drawAccretionDisc(c: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  c.save();
  c.translate(cx, cy);
  c.rotate(-0.41);
  c.scale(1, 0.32);
  c.globalCompositeOperation = 'lighter';
  c.scale(r * 2, r * 2);
  c.lineWidth = 1.3 / (r * 2);
  c.strokeStyle = opticalWash(c, 'accretion', 'horizontal', ACCRETION);
  for (let i = 0; i < 16; i++) {
    c.globalAlpha = (1 - i / 16) ** 2 * 0.6;
    c.beginPath();
    c.arc(0, 0, 0.5 * (1.42 + i * 0.095), 0, Math.PI * 2);
    c.stroke();
  }
  c.restore();
}

export function drawOrbitEllipse(
  c: CanvasRenderingContext2D, cx: number, cy: number, radius: number, inclination: number
) {
  c.beginPath();
  c.ellipse(cx, cy, radius, radius * inclination, 0, 0, Math.PI * 2);
  c.stroke();
}
