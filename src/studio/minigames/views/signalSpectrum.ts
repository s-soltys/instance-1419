import type { InstrumentVariants } from './instrumentVariants';
import { bloom } from '../../../engine/minigames/games/signal/optics';
import { type Brush, optic, tint, gold, ice, white, spectrum, light } from './signalOptics';

const { sin, cos, exp, floor } = Math;

function rect(c: Brush, w: number, h: number, top = 0) {
  c.beginPath();
  c.rect(0, top, w, h);
  c.clip();
}

// Index by the sample positions in the live scope. The samples retain absolute Y.
function trace(c: Brush, xy: ArrayLike<number>, w: number, shift: number, base: number, gain: number) {
  const n = xy.length / 2 - 1;
  c.beginPath();
  for (let j = 0; j <= n; j += 2) {
    const k = j + shift;
    if (k < 0 || k > n) continue;
    c.lineTo(w * j / n, (xy[2 * k + 1] - base) * gain);
  }
}

// Each waveform sample stretches the same blue-to-amber emissivity profile.
let column: HTMLCanvasElement | undefined;
function plasmaColumn() {
  if (column) return column;
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 256;
  const c = canvas.getContext('2d')!;
  const g = c.createLinearGradient(0, 0, 0, canvas.height);
  g.addColorStop(0, tint(ice, 0));
  g.addColorStop(.38, tint(ice, .43));
  g.addColorStop(.5, tint(white, .65));
  g.addColorStop(.62, tint(gold, .34));
  g.addColorStop(1, tint(gold, 0));
  c.fillStyle = g;
  c.fillRect(0, 0, 1, canvas.height);
  column = canvas;
  return canvas;
}

export const wave: InstrumentVariants = {
  field: optic('Carina plasma curtain', 'The live trace forms the glowing edge of a turbulent emission cloud. The curtain narrows as the waves agree.',
    (c, t, w, match, h, xy, base) => {
      rect(c, w, 2 * h, -h);
      const n = xy.length / 2 - 1;
      const profile = plasmaColumn();
      for (let j = 0; j < n; j++) {
        const x = w * j / n;
        const y = xy[2 * j + 1] - base;
        const phase = sin(j * .17 - t) + .42 * cos(j * .39 + t * 1.5) + .22 * sin(j * 3);
        const reach = h * (.82 + phase * .29) * (1 - match * .38);
        c.drawImage(profile, x, y - reach, w / n, 2 * reach);
      }
    }),
  exposure: optic('Stacked sweep', 'Successive phase offsets form a receding stack of luminous waveform ridges beneath the trace.',
    (c, _t, w, match, h, xy, base) => {
      rect(c, w, 2 * h, -h);
      for (let j = 26; j >= 0; j--) {
        const d = j / 26;
        c.save();
        c.translate(w * .11 * d, h * (1.43 * d - .69));
        c.scale(1 - .22 * d, 1);
        trace(c, xy, w, floor(38 * d), base, .38);
        c.strokeStyle = tint(j % 6 === 0 ? gold : ice, .45 + match * .18);
        c.lineWidth = j % 6 === 0 ? 1.8 : 1;
        c.stroke();
        c.lineTo(w, h);
        c.lineTo(0, h);
        c.globalCompositeOperation = 'source-over';
        c.fillStyle = '#03132865';
        c.fill();
        c.restore();
      }
    }),
  analysis: optic('Phase portrait', 'A gridded delay plot folds the signal against a delayed copy. Adjust spacing and overtone to reshape the lobes.',
    (c, _t, w, _match, h, xy, base) => {
      rect(c, w, 2 * h, -h);
      const n = xy.length / 2 - 1;
      const k = Math.min(.13 * w / h, .92);
      for (let i = 0; i < 3; i++) {
        const x = w * (i + .5) / 3;
        const lag = 9 + 12 * i;
        bloom(c, x, 0, w * .18, h, ice, .24);
        for (let j = -4; j <= 4; j++) {
          const s = j * .21;
          c.fillStyle = tint(ice, .22);
          c.fillRect(x + h * s * k, -.84 * h, 1, 1.68 * h);
          c.fillRect(x - h * .84 * k, h * s, h * 1.68 * k, 1);
        }
        c.beginPath();
        for (let j = lag; j <= n; j++) c.lineTo(x + k * (xy[j * 2 + 1] - base), xy[(j - lag) * 2 + 1] - base);
        c.strokeStyle = tint(i === 1 ? gold : ice, .52);
        c.lineWidth = 1.3;
        c.stroke();
        c.globalAlpha = .15;
        c.lineWidth = 8;
        c.stroke();
        c.globalAlpha = 1;
      }
    }),
};

export const prism: InstrumentVariants = {
  field: optic('Emission nebula', 'Bright gas gathers around the measured lines in each spectrum. Redshift moves the emission clouds with their source.',
    (c, t, w, h, _z, lines) => {
      rect(c, w, h);
      c.fillStyle = spectrum(c, 0, 0, w, 0);
      c.globalAlpha = .29;
      c.fillRect(0, 0, w, h);
      c.globalAlpha = 1;
      for (let i = 0; i < lines.length; i++) {
        const x = lines[i], color = x > .5 * w ? gold : ice;
        bloom(c, x, h * .5, .87 * h, 1.3 * h, color, .27);
        for (let j = 0; j < 20; j++) {
          const u = j / 20;
          const dx = .22 * h * (sin(8 * u + t * .6 + i) + .51 * sin(18 * u - t));
          bloom(c, x + dx, h * u, h * .52, .15 * h, color, .13);
        }
      }
    }),
  exposure: optic('Drift scan', 'Stacked spectra fan out from the measured wavelengths, exposing how far each line travels under redshift.',
    (c, _t, w, h, z, lines) => {
      rect(c, w, h);
      for (let j = 0; j < 14; j++) {
        const d = j / 13;
        const y = h * d;
        const delta = (.5 - d) * (.13 + z);
        c.fillStyle = spectrum(c, w * delta * .9, 0, w * (1 + 1.9 * delta), 0);
        c.globalAlpha = .22 + d * .24;
        c.fillRect(0, y, w, h / 20);
        c.globalAlpha = 1;
        for (let i = 0; i < lines.length; i++) {
          const x = lines[i] + delta * (lines[i] + .9 * w);
          bloom(c, x, y, w * .041, h / 12, lines[i] < w * .5 ? ice : gold, .7);
          c.fillStyle = '#eefbffa8';
          c.fillRect(x - 1, y - h / 34, 2, h / 17);
        }
      }
    }),
  analysis: optic('Line profiles', 'A continuous intensity profile resolves each plate into peaks. Close wavelengths share a shoulder.',
    (c, _t, w, h, _z, lines) => {
      rect(c, w, h);
      const g = spectrum(c, 0, 0, w, 0);
      c.fillStyle = g;
      c.beginPath();
      for (let j = 0; j <= 420; j++) {
        const x = w * j / 420;
        let v = 0;
        for (let i = 0; i < lines.length; i++) v += 1 / (1 + ((x - lines[i]) * 74 / w) ** 2);
        const y = h * (.84 - .78 * (1 - exp(-2.2 * v)));
        c.lineTo(x, y);
      }
      c.strokeStyle = '#c9f8ff';
      c.lineWidth = 1.5;
      c.stroke();
      c.lineTo(w, h);
      c.lineTo(0, h);
      c.globalAlpha = .65;
      c.fill();
    }),
};

export const dispersion: InstrumentVariants = {
  field: optic('Continuous spectrum', 'A luminous fan fills the space between the outer beams, widening with the prism’s spread.',
    (c, t, r, a, spread) => {
      c.rotate(a);
      const span = r * sin(spread);
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, r, -spread, spread);
      c.closePath();
      c.clip();
      c.fillStyle = spectrum(c, 0, -span, 0, span);
      c.globalAlpha = .42;
      c.fillRect(0, -span, r, span * 2);
      c.strokeStyle = '#d7ffff';
      for (let j = -40; j <= 40; j++) {
        const theta = spread * j / 40;
        c.globalAlpha = .03 + .15 * sin(j * 7.8 + t * .37) ** 6;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(r * cos(theta), r * sin(theta));
        c.stroke();
      }
    }),
  exposure: optic('Wave packet train', 'A succession of curved pulses travels to the detector. The cold and warm edges separate as the optic opens.',
    (c, t, r, a, spread) => {
      c.rotate(a);
      for (let j = 0; j < 11; j++) {
        const d = (j + (t * 1.5) % 1) / 11;
        const span = d * r * sin(spread);
        c.strokeStyle = spectrum(c, 0, -span, 0, span);
        c.globalAlpha = .7 * sin(Math.PI * d);
        c.lineWidth = r * .038;
        c.beginPath();
        c.arc(0, 0, r * d, -spread, spread);
        c.stroke();
        c.lineWidth = 1;
        c.strokeStyle = '#dbffff';
        c.stroke();
      }
    }),
  analysis: optic('Ray transfer lattice', 'A ruled projection shows where equal angular intervals land across the detector.',
    (c, _t, r, a, spread) => {
      c.rotate(a);
      c.strokeStyle = light(c, 0, 0, 1.5 * r, 0, ice);
      for (let i = -10; i <= 10; i++) {
        const theta = spread * i / 10;
        const x = r * cos(theta), y = r * sin(theta);
        c.lineWidth = i % 5 ? .7 : 2;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(x, y);
        c.lineTo(r, y);
        c.stroke();
        bloom(c, x, y, r * .054, 4, gold, .78);
      }
      c.strokeStyle = tint(gold, .53);
      c.lineWidth = 1;
      for (let j = 1; j <= 16; j++) {
        const x = j * r / 16;
        const span = Math.min(x * Math.tan(spread), r * sin(spread));
        c.beginPath();
        c.moveTo(x, -span);
        c.lineTo(x, span);
        c.stroke();
      }
    }),
};
