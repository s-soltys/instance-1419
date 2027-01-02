import type { InstrumentVariants } from './instrumentVariants';
import { bloom, TAU } from '../../../engine/minigames/games/signal/optics';
import { clipDisc, optic, tint, gold, ice, white, light } from './signalOptics';

const { sin, cos, sqrt, exp, PI } = Math;

export const fringe: InstrumentVariants = {
  field: optic('White light fringes', 'Two sets of colored fringes overlap across the mirror. Their separation follows the delay.',
    (c, t, r, visibility, delay) => {
      clipDisc(c, r * .98);
      for (const sign of [-1, 1]) {
        const x = sign * r * .63 * Math.tanh(delay * 6);
        for (let j = 0; j < 19; j++) {
          const radius = r * sqrt((j + .5) / 7);
          c.beginPath();
          c.arc(x, 0, radius, 0, TAU);
          c.lineWidth = r * .028 / sqrt(radius / r);
          c.strokeStyle = tint(sign > 0 ? ice : gold, .15 + .15 * visibility);
          c.stroke();
          c.lineWidth = 1;
          c.strokeStyle = tint(white, .26);
          c.stroke();
        }
      }
    }),
  exposure: optic('Delay waterfall', 'Parallel traces sample a sweep through the delay. The bright ridge moves across the mirror as coherence returns.',
    (c, t, r, visibility, delay) => {
      clipDisc(c, r * .97);
      for (let k = -18; k <= 18; k++) {
        const y = k * r / 18;
        const x = r * (.63 * Math.tanh(delay * 6) + .27 * sin(k * .13 + t * .6));
        bloom(c, x, y, .43 * r, .078 * r, ice, .45);
        c.strokeStyle = tint(k % 5 ? ice : gold, .57);
        c.lineWidth = k % 5 ? 1 : 2;
        c.beginPath();
        for (let j = -80; j <= 80; j++) {
          const u = j / 80 - x / r;
          c.lineTo(j * r / 80, y - (.04 + .14 * visibility) * r * cos(37 * u) * exp(-12 * u * u));
        }
        c.stroke();
      }
    }),
  analysis: optic('Coherence packet', 'A central interferogram slides between two envelope curves. A narrow amber line marks the sampled delay.',
    (c, t, r, visibility, delay) => {
      clipDisc(c, .97 * r);
      const x = r * Math.tanh(delay * 4) * .72;
      c.fillStyle = light(c, x, -r, x, r, gold);
      c.fillRect(x - 1, -r, 2, 2 * r);
      for (const sign of [-1, 1, 0]) {
        c.beginPath();
        for (let i = -200; i <= 200; i++) {
          const u = i / 200;
          c.lineTo(u * r, .69 * r * exp(-6 * u * u) * (sign || cos(51 * u + delay * 12)));
        }
        c.lineWidth = sign ? 1.5 : 2;
        c.strokeStyle = tint(sign ? gold : white, .74);
        c.stroke();
        if (!sign) {
          c.lineWidth = r * .044;
          c.strokeStyle = tint(ice, .33);
          c.stroke();
        }
      }
      bloom(c, x, 0, r * .19, r * .85, gold, .2 + visibility * .34);
    }),
};
