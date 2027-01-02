import { drawMachinedBezelHandle } from '../../render/OpticalBezelWidgets';
import type { CosmicPalette } from '../../render/OpticalDrawUtils';
import { lerp } from '../../tactilePhysics';
import { bloom, MONO, rule, lazySurface } from './optics';

export type WaveParamKey = 'phase' | 'freq' | 'amp' | 'harm';
export const STEPS = 320;
export function getWaveLayout(w: number, h: number) {
  const compact = h < 450;
  const waveLeft = w * .145;
  const waveRight = w - waveLeft;
  const waveW = waveRight - waveLeft;
  const waveCy = h * .48;
  const halfH = compact ? h * .204 : h * .245;
  const padX = compact ? 12 : 22;
  const frameLeft = waveLeft - padX;
  const frameRight = waveRight + padX;
  const frameTop = waveCy - halfH;
  const frameBottom = waveCy + halfH;
  // A third-pass crest reaches 1.25 units. Keep the trace inside its rails.
  const waveAmpPx = (halfH - 9) / 1.25;
  return { compact, waveLeft, waveRight, waveW, waveCy, waveAmpPx, frameLeft, frameRight, frameTop, frameBottom };
}

type Layout = ReturnType<typeof getWaveLayout>;
interface Scope {
  detail?: import('../../types').OpticalDetail;
  palette: CosmicPalette;
  tag: string;
  delta: string;
  stage: number;
  selected: number;
  active: 'wave' | WaveParamKey | null;
  time: number;
  lock: boolean;
  match: number;
  phase: number;
  freq: number;
  cycles: number;
  amp: number;
  harm: number;
  order: number;
  lockedMask: number;
  plate?: HTMLCanvasElement;
  scale: number;
  w: number;
  h: number;
}

const getGlass = lazySurface(720, 192, (p, i, u, v) => {
  const edge = (2 * v - 1) ** 4;
  const lateral = (2 * u - 1) ** 6;
  p[i] = 4;
  p[i + 1] = 10 + 14 * edge;
  p[i + 2] = 19 + 26 * edge;
  p[i + 3] = 98 + 44 * edge + 48 * lateral + 8 * Math.cos(v * 260);
});

function graduations(c: CanvasRenderingContext2D, l: Layout) {
  const { frameLeft: x, frameTop: y, frameRight: ex, frameBottom: ey, waveCy: cy } = l;
  const glass = getGlass();
  if (glass) c.drawImage(glass, x, y, ex - x, ey - y);
  c.lineWidth = 1;
  c.strokeStyle = '#bde0ff44';
  c.strokeRect(x, y, ex - x, ey - y);
  c.strokeStyle = '#d7eaff66';
  c.beginPath();
  for (let i = 0; i <= 80; i++) {
    const k = lerp(l.waveLeft, l.waveRight, i / 80);
    const dy = i % 10 === 0 ? 6 : i % 5 === 0 ? 4 : 1.1;
    c.moveTo(k, cy - dy);
    c.lineTo(k, cy + dy);
    c.moveTo(k, y - dy);
    c.lineTo(k, y + dy);
    c.moveTo(k, ey - dy);
    c.lineTo(k, ey + dy);
  }
  c.stroke();
  c.strokeStyle = '#bedaf55e';
  c.beginPath();
  for (let j = 0; j <= 30; j++) {
    const yy = lerp(y + 9, ey - 9, j / 30), dx = j % 5 === 0 ? 5 : 2;
    c.moveTo(x - dx, yy);
    c.lineTo(x + dx, yy);
    c.moveTo(ex - dx, yy);
    c.lineTo(ex + dx, yy);
  }
  c.stroke();
}

function trace(c: CanvasRenderingContext2D, user: Float32Array, target: Float32Array, s: Scope) {
  const rgb = s.lock ? s.palette.lockRgb : s.palette.accentRgb;
  c.save();
  c.lineJoin = 'round';
  c.globalCompositeOperation = 'lighter';
  // A bundle of fine interpolated traces collapses as the two signals converge.
  c.strokeStyle = `rgba(${rgb}, .115)`;
  c.lineWidth = .85;
  c.beginPath();
  for (let k = 1; k < 10; k++) {
    const ratio = (k / 10) ** 1.45;
    for (let i = 0; i <= STEPS * 2; i += 2) {
      const y = lerp(user[i + 1], target[i + 1], ratio);
      if (!i) c.moveTo(user[i], y);
      else c.lineTo(user[i], y);
    }
  }
  c.stroke();
  c.strokeStyle = '#e0edffcd';
  c.lineWidth = 2;
  c.setLineDash([6, 6]);
  c.beginPath();
  for (let i = 0; i <= STEPS * 2; i += 2) c.lineTo(target[i], target[i + 1]);
  c.stroke();
  c.setLineDash([]);
  c.strokeStyle = `rgb(${rgb})`;
  c.beginPath();
  for (let i = 0; i <= STEPS * 2; i += 2) c.lineTo(user[i], user[i + 1]);
  for (let i = 3; i >= 0; i--) {
    c.globalAlpha = i ? .23 / (i * i) : .98;
    c.lineWidth = 2.2 * 2 ** i;
    c.stroke();
  }
  c.globalAlpha = 1;
  for (let j = 0; j < 5; j++) {
    const u = (s.time * (.1 + .04 * s.match) + j / 5) % 1;
    const i = Math.floor(u * STEPS) * 2;
    const f = u * STEPS - i / 2;
    const x = lerp(user[i], user[i + 2], f);
    const y = lerp(user[i + 1], user[i + 3], f);
    bloom(c, x, y, 26, 22, rgb, .5);
    bloom(c, x, y, 8, 8, '254, 250, 234', .86);
  }
  c.restore();
}

function control(
  c: CanvasRenderingContext2D, l: Layout, s: Scope, axis: number, key: WaveParamKey,
  value: number, title: string, units: string,
) {
  const vertical = axis > 2;
  const end = axis === 1 || axis === 4;
  const dir = end ? 1 : -1;
  const y = vertical ? lerp(l.frameBottom - 9, l.frameTop + 9, value) : end ? l.frameBottom : l.frameTop;
  const x = vertical ? end ? l.frameRight : l.frameLeft : lerp(l.waveLeft, l.waveRight, value);
  const locked = s.lock || !!(s.lockedMask & (1 << (axis - 1)));
  const active = s.active === key || s.selected === axis - 1;
  const color = locked ? s.palette.lockHex : s.palette.accentHex;
  c.save();
  c.lineWidth = active || locked ? 1.8 : 1;
  c.globalAlpha = active || locked ? .85 : .49;
  c.strokeStyle = color;
  if (vertical) rule(c, x, l.frameBottom - 9, x, y);
  else rule(c, l.waveLeft, y, x, y);
  c.globalAlpha = 1;
  bloom(c, x, y, 45, 37, locked ? s.palette.lockRgb : s.palette.accentRgb, active ? .45 : .2);
  drawMachinedBezelHandle(c, x, y, l.compact ? 8 : 11, color,
    { active, locked, orientation: vertical ? 'vertical' : 'horizontal' });
  const a = vertical ? x + dir * 24 : l.waveLeft;
  const b = vertical ? y - 4 : y + dir * (l.compact ? 18 : 26) + 3;
  c.font = `600 ${l.compact ? 9 : 11}px ${MONO}`;
  c.fillStyle = locked || active ? color : '#c6d9ea';
  c.textAlign = vertical && !end ? 'right' : 'left';
  c.fillText(`${axis}  ${title}`, a, b);
  c.textAlign = vertical && end ? 'left' : 'right';
  c.fillStyle = color;
  c.fillText(locked ? `${units} ✓` : units, vertical ? a : l.waveRight, vertical ? b + 16 : b);
  c.restore();
}

export function drawOscilloscope(
  c: CanvasRenderingContext2D, l: Layout, s: Scope, user: Float32Array, target: Float32Array,
) {
  c.save();
  graduations(c, l);
  s.detail?.(c, s.time, l.waveLeft, l.waveCy, l.waveW, s.match, l.waveCy - l.frameTop, user);
  // A travelling slit resolves the same patch of sky beneath the sampled signal.
  const i = Math.floor((s.time * .105 % 1) * STEPS) * 2;
  const x = target[i], y = target[i + 1], slit = l.compact ? 9 : 15;
  c.save();
  if (s.plate) {
    c.beginPath();
    c.rect(x - slit, l.frameTop, slit * 2, l.frameBottom - l.frameTop);
    c.clip();
    c.globalAlpha = .44;
    c.drawImage(s.plate, s.w * (1 - s.scale) / 2, s.h * (1 - s.scale) / 2, s.w * s.scale, s.h * s.scale);
  }
  c.restore();
  c.strokeStyle = '#d5eeff68';
  rule(c, x, l.frameTop, x, l.frameBottom);
  bloom(c, x, y, 13, 9, '175,218,255', .95);
  trace(c, user, target, s);
  const phaseDeg = Math.round(s.phase * 360 - 180);
  control(c, l, s, 2, 'freq', s.freq, 'SPACING', `k ${s.cycles.toFixed(2)}×`);
  control(c, l, s, 1, 'phase', s.phase, 'TIMING', `φ ${phaseDeg >= 0 ? '+' : ''}${phaseDeg}°`);
  if (s.stage > 1) control(c, l, s, 3, 'amp', s.amp, 'HEIGHT', `${Math.round(lerp(18, 96, s.amp))} mJy`);
  if (s.stage > 2) control(c, l, s, 4, 'harm', s.harm, 'OVERTONE', `${s.order}× ${(s.harm * .45).toFixed(2)}`);
  c.font = `500 ${l.compact ? 9 : 11}px ${MONO}`;
  c.fillStyle = s.palette.secondaryHex;
  c.textAlign = 'center';
  c.fillText(s.tag, (l.frameLeft + l.frameRight) / 2, l.frameTop - (l.compact ? 15 : 23));
  const readout = s.active === 'wave' ? '← φ →     ↑ k ↓' : s.delta;
  if (readout) c.fillText(readout, (l.frameLeft + l.frameRight) / 2, l.frameBottom + (l.compact ? 21 : 29));
  c.restore();
}
