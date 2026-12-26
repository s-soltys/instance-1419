import { drawSpectralPrismFan } from '../../render/InstrumentSprites';
import { drawMachinedBezelHandle, drawZeissBezel } from '../../render/OpticalBezelWidgets';
import { drawOpticalStar } from '../../render/StarPSFAtlas';
import type { CosmicPalette } from '../../render/OpticalDrawUtils';
import { clamp } from '../../tactilePhysics';
import { bloom, circle, MONO, rule, surface, TAU } from './optics';

export interface WavelengthBand {
  key: 'UV' | 'BLU' | 'VIS' | 'HA' | 'IR';
  label: string;
  nm: number;
  refractiveIndex: number;
  color: string;
  rgb: string;
  offsetSign: number;
  piercesDust: boolean;
  targetTx: number;
  targetTy: number;
  hit: boolean;
  blockedByDust: boolean;
  drawDist: number;
  proximity01: number;
}

export interface DustCloud {
  tx: number;
  ty: number;
  radius: number;
  extinctionAv: number;
}

interface Spectrometer {
  box: { left: number; top: number; scale: number; compact: boolean };
  emX: number;
  emY: number;
  prX: number;
  prY: number;
  radius: number;
  caliper: { caliperR: number; a0: number; a1: number };
  bands: WavelengthBand[];
  dust: DustCloud[];
  active: 'prism' | 'spread' | null;
  angle: number;
  spread: number;
  targetSpread: number;
  spreadMax: number;
  tolerance: number;
  spreadLocked: boolean;
  grating: boolean;
  time: number;
  stage: number;
  palette: CosmicPalette;
  height: number;
  width: number;
}

let glass: HTMLCanvasElement | null = null;
function optic(c: CanvasRenderingContext2D, a: Spectrometer) {
  const size = a.box.scale * .078;
  const r = size * 1.28;
  c.save();
  c.translate(a.prX, a.prY);
  drawZeissBezel(c, 0, 0, r, a.palette.secondaryHex, { tickCount: 48, majorEvery: 6, alpha: .68 });
  c.rotate(a.angle);
  const selected = a.active === 'prism';
  c.strokeStyle = selected ? '#ffffff' : a.palette.accentHex;
  c.lineWidth = 2;
  for (const turn of [TAU / 4, -TAU / 4]) {
    c.beginPath();
    c.arc(0, 0, r + 3, turn - .4, turn + .4);
    c.stroke();
  }
  bloom(c, 0, 0, r * 2.2, r * 1.9, '134, 185, 255', selected ? .4 : .18);
  if (a.grating) {
    c.fillStyle = '#80c6ee5c';
    c.fillRect(-10, -size, 20, size * 2);
    c.strokeStyle = '#d4efff';
    c.strokeRect(-10, -size, 20, size * 2);
    c.lineWidth = .85;
    for (let y = -size + 5; y < size; y += 4) rule(c, -8, y, 8, y - 3);
  } else {
    glass ??= surface(256, 256, (p, i, u, v) => {
      const streak = Math.abs((u * 1.6 + v * .55) % 1 - .4);
      const shine = Math.exp(-streak * 8) * .75 + Math.exp(-streak * 48) * .25;
      p[i] = 50 + shine * 180;
      p[i + 1] = 94 + shine * 150;
      p[i + 2] = 146 + shine * 130;
      p[i + 3] = 105 + shine * 66;
    });
    c.save();
    c.beginPath();
    c.moveTo(0, -size);
    c.lineTo(.94 * size, .71 * size);
    c.lineTo(-.94 * size, .71 * size);
    c.closePath();
    c.strokeStyle = '#d7eaff';
    c.lineWidth = 1.7;
    c.stroke();
    c.clip();
    if (glass) c.drawImage(glass, -size, -size, 2 * size, 2 * size);
    c.strokeStyle = '#fff7dfcc';
    c.lineWidth = 1.2;
    rule(c, 0, -size, -.22 * size, .4 * size);
    rule(c, -.94 * size, .71 * size, -.22 * size, .4 * size);
    rule(c, .94 * size, .71 * size, -.22 * size, .4 * size);
    c.fillStyle = '#081a3488';
    c.beginPath();
    c.moveTo(-.94 * size, .71 * size);
    c.lineTo(-.22 * size, .4 * size);
    c.lineTo(.94 * size, .71 * size);
    c.fill();
    c.restore();
  }
  bloom(c, 0, 0, size, size * .5, '180, 214, 254', .7);
  c.restore();
}

let dust: HTMLCanvasElement | null = null;
function globule(c: CanvasRenderingContext2D, cloud: DustCloud, a: Spectrometer) {
  dust ??= surface(192, 192, (p, i, u, v) => {
    const x = 2 * u - 1, y = 2 * v - 1, t = Math.atan2(y, x);
    const d = Math.hypot(x, y) + .038 * Math.sin(9 * t + Math.sin(31 * t))
      + .026 * Math.sin(x * 27 + Math.cos(y * 17)) + .019 * Math.sin(y * 49 + Math.cos(x * 71));
    const rim = Math.exp(-Math.abs(d - .69) * 18) * (.58 - .47 * x);
    p[i] = 9 + 246 * rim;
    p[i + 1] = 10 + 140 * rim;
    p[i + 2] = 23 + 78 * rim;
    p[i + 3] = clamp((.97 - d) * 3.9, 0, 1) * 255;
  });
  const x = a.box.left + cloud.tx * a.box.scale, y = a.box.top + cloud.ty * a.box.scale;
  const r = cloud.radius * a.box.scale * 1.42;
  if (dust) c.drawImage(dust, x - r, y - r, r * 2, r * 2);
  c.fillStyle = '#ffd8ad';
  c.font = `500 ${a.box.compact ? 8 : 10}px ${MONO}`;
  c.textAlign = 'center';
  c.fillText(`Aᵥ ${cloud.extinctionAv.toFixed(1)}`, x, y + 3);
}

function caliper(c: CanvasRenderingContext2D, a: Spectrometer) {
  const { caliperR: r, a0, a1 } = a.caliper;
  const color = a.spreadLocked ? a.palette.lockHex : a.palette.accentHex;
  const active = a.active === 'spread';
  c.save();
  c.translate(a.prX, a.prY);
  c.strokeStyle = '#cfeaff66';
  c.lineWidth = 1;
  c.beginPath();
  c.arc(0, 0, r, a.angle - a.spreadMax, a.angle + a.spreadMax);
  c.stroke();
  for (let i = -16; i <= 16; i++) {
    const t = a.angle + a.spreadMax * i / 16;
    const dx = Math.cos(t), dy = Math.sin(t);
    const h = i % 4 === 0 ? 6 : 2;
    rule(c, dx * (r - h), dy * (r - h), dx * (r + h), dy * (r + h));
  }
  c.strokeStyle = color;
  c.lineWidth = active ? 2 : 1.3;
  c.beginPath();
  c.arc(0, 0, r, a0, a1);
  c.stroke();
  for (const side of [-1, 1]) {
    const t = a.angle + side * a.spread;
    const v = a.angle + side * a.targetSpread;
    c.strokeStyle = a.palette.lockHex;
    c.lineWidth = 2;
    rule(c, Math.cos(v) * (r - 8), Math.sin(v) * (r - 8), Math.cos(v) * (r + 8), Math.sin(v) * (r + 8));
    c.save();
    c.rotate(t);
    const band = (side > 0) === a.grating ? a.bands[0] : a.bands[a.bands.length - 1];
    drawMachinedBezelHandle(c, r, 0, a.box.compact ? 7 : 10, a.spreadLocked ? color : band.color,
      { active, locked: a.spreadLocked, orientation: 'vertical' });
    c.restore();
  }
  c.restore();
}

function detector(c: CanvasRenderingContext2D, a: Spectrometer, b: WavelengthBand) {
  const x = a.box.left + b.targetTx * a.box.scale, y = a.box.top + b.targetTy * a.box.scale;
  const r = Math.max(12, Math.sin(a.tolerance) * a.radius);
  const col = b.hit ? a.palette.lockHex : b.color;
  c.save();
  c.translate(x, y);
  bloom(c, 0, 0, r * 2, r * 2, b.rgb, b.hit ? .68 : .16 + .14 * b.proximity01);
  c.strokeStyle = col;
  c.lineWidth = b.hit ? 2.2 : 1.4;
  circle(c, 0, 0, r);
  c.stroke();
  c.strokeStyle = '#e0edffba';
  c.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    c.rotate(Math.PI / 2);
    rule(c, r - 6, 0, r + 4, 0);
  }
  c.font = `600 ${a.box.compact ? 9 : 12}px ${MONO}`;
  c.textAlign = 'left';
  c.fillStyle = col;
  c.fillText(`${b.label}${b.hit ? ' ✓' : ''}`, r + 13, 4);
  c.restore();
}

export function spectrometer(c: CanvasRenderingContext2D, a: Spectrometer) {
  const { prX, prY, emX, emY, radius, angle, spread } = a;
  c.save();
  c.beginPath();
  c.rect(0, a.box.compact ? 42 : 58, a.width, a.height - (a.box.compact ? 100 : 136));
  c.clip();
  c.strokeStyle = '#beddfd5e';
  c.lineWidth = 1;
  c.beginPath();
  c.arc(prX, prY, radius, -.78, .78);
  c.stroke();
  drawSpectralPrismFan(c, prX, prY, angle - spread, angle + spread, radius, 1, a.grating);
  // Narrow spectral filaments, reversed at the diffraction grating.
  c.save();
  c.translate(prX, prY);
  c.rotate(angle);
  c.globalCompositeOperation = 'lighter';
  for (let i = -32; i <= 32; i++) {
    const t = i / 32 * spread;
    const reach = radius * (.62 + .25 * Math.sin(i * 83.3));
    c.strokeStyle = `hsla(${(32 + (a.grating ? -i : i)) * 4.25},90%,65%,.1)`;
    rule(c, 0, 0, Math.cos(t) * reach, Math.sin(t) * reach);
  }
  c.restore();
  for (const cloud of a.dust) globule(c, cloud, a);
  c.strokeStyle = '#f4f8ff';
  c.lineWidth = 2.4;
  rule(c, emX, emY, prX, prY);
  bloom(c, emX, emY, 88, 88, '111, 178, 248', .55);
  drawOpticalStar(c, emX, emY, a.box.compact ? 12 : 20, {
    spectralClass: 'F', spikes: 6, alpha: .98, vibeMode: a.palette.mode, timeSec: a.time,
  });
  for (const b of a.bands) {
    const t = angle + b.offsetSign * spread;
    const reach = Math.min(b.drawDist * a.box.scale, radius * 1.08);
    c.save();
    c.translate(prX, prY);
    c.rotate(t);
    c.globalCompositeOperation = 'lighter';
    c.strokeStyle = b.color;
    for (let i = 2; i >= 0; i--) {
      c.globalAlpha = i ? .24 / (i * i) : .93;
      c.lineWidth = (b.hit ? 2.8 : 1.9) * 2 ** i;
      rule(c, 0, 0, reach, 0);
    }
    c.globalAlpha = 1;
    const wave = ((a.time * .5 + b.nm * .001) % 1) * reach;
    bloom(c, wave, 0, 46, 5, b.rgb, .69);
    if (b.hit || b.blockedByDust) bloom(c, reach, 0, 25, 21, b.rgb, .95);
    c.restore();
  }
  for (const band of a.bands) detector(c, a, band);
  if (a.stage >= 2) caliper(c, a);
  optic(c, a);
  c.restore();
  // Keep the live readout away from the receivers as the fan turns.
  const text = `θ ${(angle * 360 / TAU).toFixed(1)}°`;
  const width = `Δθ ${(spread * 720 / TAU).toFixed(1)}°`;
  c.save();
  c.font = `600 ${a.box.compact ? 9 : 11}px ${MONO}`;
  c.textAlign = 'center';
  c.fillStyle = a.palette.secondaryHex;
  c.fillText(text, prX, prY + a.box.scale * .16);
  if (a.stage >= 2) {
    c.fillStyle = a.spreadLocked ? a.palette.lockHex : a.palette.accentHex;
    c.fillText(width, prX, prY + a.box.scale * .16 + 17);
  }
  c.restore();
}
