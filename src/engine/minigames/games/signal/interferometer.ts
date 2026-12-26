import { getCosmicPlateImage } from '../../render/BackdropCachePipeline';
import { drawZeissBezel } from '../../render/OpticalBezelWidgets';
import type { CosmicPalette } from '../../render/OpticalDrawUtils';
import { clamp, lerp } from '../../tactilePhysics';
import type { CosmicPlateId } from '../../types';
import { bloom, circle, lens, MONO, rule, lazySurface, surface, TAU } from './optics';

export interface Bench {
  cx: number;
  cy: number;
  plateR: number;
  railTop: number;
  railBot: number;
  rxLeft: number;
  bsLeft: number;
  rxRight: number;
  bsRight: number;
}

export interface Coherence {
  visA: number;
  visB: number;
  combined: number;
  errA: number;
  errB: number;
}

const samples = 6;
const size = 448;
const getBands = lazySurface(12, 432, (p, i, _u, v) => {
  p[i] = 126;
  p[i + 1] = 223;
  p[i + 2] = 255;
  p[i + 3] = 255 * (.5 + .5 * Math.cos(v * TAU * 11)) ** 2;
});

/** Equal-inclination fringe order is quadratic in radius. Compute phase frames
 * once per instrument, then interpolate an arbitrary optical path length. */
export class InterferencePlate {
  private frequency = 0;
  private frames: Array<HTMLCanvasElement | null> = [];

  private bake(frequency: number) {
    this.frequency = frequency;
    const red = new Uint8ClampedArray(1024);
    const green = new Uint8ClampedArray(1024);
    const blue = new Uint8ClampedArray(1024);
    for (let k = 0; k < samples; k++) {
      for (let i = 0; i < red.length; i++) {
        const d2 = i / red.length;
        const q = TAU * (d2 * frequency + k / samples);
        const phase = (.5 + .5 * Math.cos(q));
        // Slight chromatic separation at the limb as the path difference grows.
        const falloff = Math.min(1, (1 - d2) * 5, d2 * 12);
        red[i] = (110 + 140 * (.5 + .5 * Math.cos(q - d2 * 1.8))) * falloff;
        green[i] = (89 + 119 * phase) * falloff;
        blue[i] = (71 + 175 * (.5 + .5 * Math.cos(q + d2 * 2.8))) * falloff;
      }
      this.frames[k] = surface(size, size, (p, i, u, v) => {
        const d2 = 4 * ((u - .5) ** 2 + (v - .5) ** 2);
        if (d2 >= 1) return;
        const ix = Math.floor(d2 * red.length);
        const peak = .5 + .5 * Math.cos(TAU * (d2 * frequency + k / samples));
        p[i] = red[ix];
        p[i + 1] = green[ix];
        p[i + 2] = blue[ix];
        p[i + 3] = 255 * peak * peak;
      });
    }
  }

  draw(
    c: CanvasRenderingContext2D, g: Bench, plate: CosmicPlateId, vis: Coherence, freq: number,
    secondAxis: boolean, t: number, palette: CosmicPalette, locked: boolean
  ) {
    if (freq !== this.frequency) this.bake(freq);
    const { visA, visB, combined, errA, errB } = vis;
    const phase = errA * 14 + (1 - visA) * Math.sin(t * 1.8) * .44;
    const frame = ((phase / TAU % 1 + 1) % 1) * samples;
    const base = Math.floor(frame);
    const r = g.plateR, d = r * 2;
    c.save();
    c.translate(g.cx, g.cy);
    c.save();
    circle(c, 0, 0, r);
    c.clip();
    const sky = getCosmicPlateImage(plate);
    if (sky) {
      const px = Math.min(sky.naturalWidth, sky.naturalHeight);
      c.globalAlpha = .38 - .18 * combined;
      c.drawImage(sky, (sky.naturalWidth - px) / 2, (sky.naturalHeight - px) / 2, px, px, -r, -r, d, d);
      c.globalAlpha = 1;
    }
    lens(c, 0, 0, r);
    c.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 2; k++) {
      const layer = this.frames[(base + k) % samples];
      if (!layer) continue;
      c.globalAlpha = (.18 + .62 * Math.sqrt(visA)) * (k ? frame - base : 1 - (frame - base));
      c.drawImage(layer, -r, -r, d, d);
    }
    const bands = secondAxis && getBands();
    if (bands) {
      c.rotate(errB * .5);
      c.globalAlpha = .045 + .32 * visB;
      c.drawImage(bands, -r, -r * (1.14 + errB * .18), d, d * 1.15);
    }
    c.restore();

    const color = locked ? palette.lockHex : palette.accentHex;
    drawZeissBezel(c, 0, 0, r + 7, color, { tickCount: 144, majorEvery: 6, innerRingOffset: 7, alpha: .68 });
    // Keep the visibility packet outside the image so it doesn't cover its subject.
    const y = r * 1.18, half = r * .79;
    c.strokeStyle = '#b7d5f95c';
    c.lineWidth = 1;
    rule(c, -half, y, half, y);
    c.strokeStyle = color;
    c.lineWidth = 1.5;
    c.beginPath();
    for (let i = 0; i <= 144; i++) {
      const u = i / 72 - 1;
      const envelope = Math.exp(-u * u * 5.2);
      const signal = (.2 + .8 * combined) * envelope * Math.cos(u * 30 + phase);
      const noise = (1 - combined) * Math.sin(u * 43 + t * 5) * .08;
      c.lineTo(u * half, y - (signal + noise) * r * .118);
    }
    c.stroke();
    c.restore();
  }
}

export function delayRail(
  c: CanvasRenderingContext2D, g: Bench, palette: CosmicPalette, side: 'A' | 'B',
  delay: number, visibility: number, locked: boolean, drift: number, hot: boolean,
) {
  const { cy, railTop: top, railBot: bottom, plateR: r } = g;
  const left = side === 'A', dir = left ? 1 : -1;
  const x = left ? g.rxLeft : g.rxRight;
  const y = lerp(top, bottom, delay);
  const sx = left ? g.bsLeft : g.bsRight;
  const mx = x + dir * 16;
  const compact = r < 158;
  const rgb = locked ? palette.lockRgb : left ? palette.accentRgb : '139, 217, 255';
  const col = `rgb(${rgb})`;
  c.save();
  c.lineWidth = 1;
  c.strokeStyle = hot ? '#f0f8ff' : '#c8ddf89c';
  rule(c, x, top, x, bottom);
  c.beginPath();
  for (let j = 0; j <= 40; j++) {
    const dy = lerp(top, bottom, j / 40);
    c.moveTo(x, dy);
    c.lineTo(x - dir * (j % 10 === 0 ? 11 : j % 5 === 0 ? 7 : 3.5), dy);
  }
  c.stroke();

  // As the return beam strengthens, its path glows and resolves into two paths.
  const level = Math.sqrt(visibility);
  bloom(c, sx, cy, 38, 38, rgb, .2 + .6 * level);
  c.strokeStyle = col;
  c.lineWidth = 1.4;
  c.globalAlpha = .45 + level * .55;
  for (const sign of [-1, 1]) {
    const offset = sign * (1.5 + level * 2.5);
    c.beginPath();
    c.moveTo(g.cx - r * dir, cy + offset);
    c.lineTo(mx + dir * offset, cy + offset);
    c.lineTo(mx + dir * offset, y + offset);
    c.lineTo(x, y + offset);
    c.stroke();
  }
  c.globalAlpha = 1;
  c.strokeStyle = '#d8efffc4';
  c.fillStyle = '#acd7f339';
  c.beginPath();
  c.moveTo(sx, cy - 10);
  c.lineTo(sx + 10, cy);
  c.lineTo(sx, cy + 10);
  c.lineTo(sx - 10, cy);
  c.closePath();
  c.fill();
  c.stroke();
  rule(c, sx - 6, cy - 6, sx + 6, cy + 6);
  rule(c, mx - 6 * dir, cy - 6, mx + 6 * dir, cy + 6);

  bloom(c, x, y, 56, 42, rgb, hot || locked ? .46 : .23);
  const hw = compact ? 11 : 15;
  c.fillStyle = '#040b16';
  c.fillRect(x - hw, y - 10, hw * 2, 20);
  c.strokeStyle = col;
  c.lineWidth = hot || locked ? 2 : 1.4;
  c.strokeRect(x - hw, y - 10, hw * 2, 20);
  c.lineWidth = 1.2;
  for (const sign of [-1, 1]) {
    c.beginPath();
    c.moveTo(x - 5, y + sign * 15);
    c.lineTo(x, y + sign * 20);
    c.lineTo(x + 5, y + sign * 15);
    c.stroke();
  }
  for (let j = -1; j <= 1; j++) rule(c, x - 6, y + j * 3, x + 6, y + j * 3);
  const microns = (delay - .5) * 90;
  c.textAlign = left ? 'right' : 'left';
  c.font = `600 ${compact ? 9 : 11}px ${MONO}`;
  c.fillStyle = col;
  c.fillText(`${microns < 0 ? '' : '+'}${microns.toFixed(1)} μm`, x - dir * (hw + 11), y + 4);
  c.textAlign = 'center';
  c.fillText(`DELAY ${side}${locked ? ' ✓' : ''}`, x, top - (compact ? 26 : 35));
  if (drift) c.fillText(drift > 0 ? '▼ DRIFT +μm' : '▲ DRIFT -μm', x, bottom + 33);
  // Individual feedback remains readable even when the other arm has no signal.
  const bearing = left ? Math.PI : 0;
  const span = .7 * clamp(level, 0, 1);
  c.strokeStyle = col;
  c.lineWidth = 2.5;
  c.beginPath();
  c.arc(g.cx, cy, r + 13, bearing - span, bearing + span);
  c.stroke();
  c.restore();
}
