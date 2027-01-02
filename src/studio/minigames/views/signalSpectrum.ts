import type { InstrumentVariants } from './instrumentVariants';
import { bloom } from '../../../engine/minigames/games/signal/optics';
import { type Brush, optic, tint, gold, ice, white } from './signalOptics';

const { sin, cos, floor } = Math;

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

export const wave: InstrumentVariants = {
  field: optic('Carina plasma curtain', 'The live trace forms the glowing edge of a turbulent emission cloud. The curtain narrows as the waves agree.',
    (c, t, w, match, h, xy, base) => {
      rect(c, w, 2 * h, -h);
      const n = xy.length / 2 - 1;
      for (let j = 0; j <= n; j++) {
        const x = w * j / n;
        const y = xy[2 * j + 1] - base;
        const phase = sin(j * .17 - t) + .42 * cos(j * .39 + t * 1.5) + .22 * sin(j * 3);
        const reach = h * (.82 + phase * .29) * (1 - match * .38);
        const g = c.createLinearGradient(x, y - reach, x, y + reach);
        g.addColorStop(0, tint(ice, 0));
        g.addColorStop(.38, tint(ice, .43));
        g.addColorStop(.5, tint(white, .65));
        g.addColorStop(.62, tint(gold, .34));
        g.addColorStop(1, tint(gold, 0));
        c.fillStyle = g;
        c.fillRect(x, y - reach, w / n, 2 * reach);
      }
    }),
  exposure: optic('Stacked sweep', 'Successive phase offsets form a receding stack of luminous waveform ridges beneath the trace.',
    (c, t, w, match, h, xy, base) => {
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
    (c, t, w, match, h, xy, base) => {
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
