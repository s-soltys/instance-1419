import { opticalWash } from './opticalWashes';
import { createSeededRng } from '../../tactilePhysics';

const BEVEL = [[0.06, '#29313b'], [0.2, '#8294a0'], [0.47, '#101925'], [0.83, '#4d6176'], [1, '#061019']] as const;
const FACE = [[0, '#010204'], [0.85, '#050911'], [1, '#131b24']] as const;
const HALO = [[0.48, 'rgba(255,224,172,0.35)'], [0.66, 'rgba(195,216,255,0.07)'], [1, 'rgba(166,214,255,0)']] as const;
const ECLIPSE = [[0.44, 'rgba(255,235,185,0.84)'], ...HALO] as const;
const LEAK = [[0.44, 'rgba(255,178,116,0.54)'], ...HALO] as const;
const TAU = Math.PI * 2;
let belt: HTMLCanvasElement | undefined;

function debrisField() {
  if (typeof document === 'undefined') return;
  const stamp = document.createElement('canvas');
  stamp.width = stamp.height = 768;
  const c = stamp.getContext('2d');
  if (!c) return;
  const rng = createSeededRng('circumstellar-belt');
  c.translate(384, 384);
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14500; i++) {
    const a = TAU * rng();
    const spread = rng() + rng() + rng() - 1.5;
    const r = 282 + spread * 38 + 4 * Math.sin(4 * a) + 2 * Math.cos(13 * a);
    const light = 0.6 + 0.31 * Math.cos(a - 1.2) + 0.1 * Math.sin(a * 6);
    c.strokeStyle = i % 4 === 1 ? '#c1eaff' : '#ffe3b2';
    c.lineWidth = i % 8 ? 0.7 + rng() * 1.4 : 7;
    c.globalAlpha = light * (i % 8 ? 0.15 : 0.025);
    c.beginPath(); c.arc(0, 0, r, a, a + 0.003 + rng() * 0.037); c.stroke();
  }
  belt = stamp;
  return stamp;
}

export function drawDebris(
  c: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, tilt: number, visibility: number
) {
  const sprite = belt ?? debrisField();
  if (!sprite) return;
  c.save();
  c.translate(cx, cy);
  c.rotate(tilt);
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha = 0.45 + visibility * 0.44;
  const x = rx * 384 / 282, y = ry * 384 / 282;
  c.drawImage(sprite, -x, -y, 2 * x, 2 * y);
  c.restore();
}

export function drawStop(
  c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string,
  centered: boolean, correctSize: boolean, dragging: boolean
) {
  c.save();
  c.save();
  c.translate(x, y);
  c.scale(r, r);
  if (centered) {
    c.save();
    c.scale(2.25, 2.25);
    c.fillStyle = opticalWash(c, correctSize ? 'eclipse' : 'leak', 'radial', correctSize ? ECLIPSE : LEAK);
    c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.fill();
    c.restore();
  }
  c.fillStyle = opticalWash(c, 'bevel', 'diagonal', BEVEL);
  c.strokeStyle = color;
  c.lineWidth = (dragging ? 2 : 1.15) / r;
  c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.fill(); c.stroke();
  c.fillStyle = opticalWash(c, 'stop', 'radial', FACE);
  c.beginPath(); c.arc(0, 0, 0.95, 0, TAU); c.fill();
  c.restore();
  c.strokeStyle = color;
  c.globalAlpha = centered ? 0.48 : 0.65;
  c.lineWidth = 1;
  c.beginPath();
  for (let n = 0; n < 60; n++) {
    const a = TAU * n / 60;
    const inner = r * (n % 5 === 0 ? 0.81 : 0.89);
    c.moveTo(x + inner * Math.sin(a), y + inner * Math.cos(a));
    c.lineTo(x + r * 0.93 * Math.sin(a), y + r * 0.93 * Math.cos(a));
  }
  c.stroke();
  c.restore();
}

export function drawResizeGuides(
  c: CanvasRenderingContext2D, x: number, y: number, r: number,
  state: 'too_small' | 'too_wide' | 'ok', color: string, elapsedSec: number
) {
  if (state === 'ok') return;
  const direction = state === 'too_small' ? 1 : -1;
  const pulse = Math.sin(elapsedSec * 4.5);
  c.save();
  c.translate(x, y);
  c.lineWidth = 2;
  c.strokeStyle = color;
  for (let k = 0; k < 4; k++) {
    c.rotate(Math.PI / 2);
    const tip = r + 10 + direction * (3 + 2 * pulse);
    c.beginPath();
    c.moveTo(tip - direction * 5, -5); c.lineTo(tip, 0); c.lineTo(tip - direction * 5, 5);
    c.stroke();
  }
  c.restore();
}
