import { opticalWash } from './opticalWashes';
import { drawDustPatch } from './dust';

const TARGET = [[0, 'rgba(0,20,32,0.55)'], [0.82, 'rgba(109,252,205,0.07)'], [1, 'rgba(109,252,205,0.21)']] as const;
const CAPTURE = [TARGET[0], TARGET[1], [1, 'rgba(109,252,205,0.46)']] as const;
const TAU = Math.PI * 2;

export function drawHazard(
  c: CanvasRenderingContext2D, x: number, y: number, r: number, angle: number, danger: boolean
) {
  drawDustPatch(c, x, y, r * 1.44, r * 1.44, angle);
  c.save();
  c.strokeStyle = danger ? '#ff9572' : '#f5bc95';
  c.lineWidth = danger ? 2 : 1;
  c.globalAlpha = danger ? 0.95 : 0.64;
  c.beginPath();
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12;
    const inner = r - (i % 3 === 0 ? 6 : 3);
    c.moveTo(x + inner * Math.cos(a), y + inner * Math.sin(a));
    c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
  }
  c.stroke();
  c.globalAlpha = danger ? 0.86 : 0.38;
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  c.restore();
}

export function drawPullCue(
  c: CanvasRenderingContext2D, x: number, y: number, angle: number, seconds: number,
  color: string, compact: boolean
) {
  const cycle = seconds * 0.58 % 1;
  const pull = (28 + 46 * cycle) * (compact ? 0.8 : 1);
  const dx = Math.cos(angle), dy = Math.sin(angle);
  const px = x - dx * pull, py = y - dy * pull;
  c.save();
  c.strokeStyle = color;
  c.fillStyle = color;
  c.globalAlpha = 0.78;
  c.lineWidth = 1;
  c.beginPath();
  c.arc(x, y, 24 + 6 * cycle, 0, TAU);
  c.stroke();
  c.globalAlpha = 0.95;
  c.font = `600 ${compact ? 9 : 12}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  c.textAlign = 'center';
  c.fillText('PULL TO LAUNCH', x, y + (dy > 0 ? 46 : -38));
  c.globalAlpha = 0.9 * Math.sin(cycle * Math.PI);
  c.setLineDash([3, 5]);
  c.beginPath(); c.moveTo(x, y); c.lineTo(px, py); c.stroke();
  c.beginPath(); c.arc(px, py, 5, 0, TAU); c.fill();
  c.restore();
}

export function drawCaptureLens(
  c: CanvasRenderingContext2D, x: number, y: number, radius: number, time: number,
  rgb: string, ready: boolean
) {
  c.save();
  c.save();
  c.translate(x, y);
  c.scale(radius, radius);
  c.fillStyle = opticalWash(c, ready ? 'capture' : 'target', 'radial', ready ? CAPTURE : TARGET);
  c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.fill();
  c.restore();
  c.strokeStyle = 'rgb(' + rgb + ')';
  c.lineWidth = 1;
  const cycle = (time * 0.53) % 1;
  c.globalAlpha = Math.sin(cycle * Math.PI) * (ready ? 0.88 : 0.42);
  c.beginPath(); c.arc(x, y, radius * (1 - cycle), 0, TAU); c.stroke();
  c.globalAlpha = ready ? 1 : 0.42;
  c.beginPath();
  for (let i = 0; i < 36; i++) {
    const a = i * TAU / 36;
    const r = radius - (i % 3 === 0 ? 6 : 2);
    c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    c.lineTo(x + Math.cos(a) * radius, y + Math.sin(a) * radius);
  }
  c.stroke();
  c.restore();
}

export function drawMassLabel(
  c: CanvasRenderingContext2D, x: number, y: number, mass: number,
  compact: boolean, ink: string, overLight: boolean,
) {
  c.save();
  c.font = `600 ${compact ? 9 : 12}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  c.fillStyle = `rgba(${ink}, 0.8)`;
  c.textAlign = 'center';
  const label = `${mass.toFixed(1)} M☉`;
  if (overLight) {
    c.strokeStyle = '#070e1b';
    c.lineWidth = 3;
    c.lineJoin = 'round';
    c.strokeText(label, x, y);
  }
  c.fillText(label, x, y);
  c.restore();
}
