import type { InstrumentVariants } from './instrumentVariants';
import { plate, plume, pen, dust, ice, gold, pearl } from './orbitPlate';

const { sin, cos, PI, abs } = Math;
export const orbitBinary: InstrumentVariants = {
  field: {
    name: 'Tidal exchange',
    summary: 'Two lobes of gas stretch toward the barycentre as you change the mass and separation.',
    draw: plate((c, t, _x, _y, r, phase, incl, p) => {
      c.scale(1, incl);
      c.lineCap = "butt";
      c.rotate(phase);
      for (let j = 0; j < 2; j++) {
        const d = p[j] / r, col = j ? gold : ice;
        plume(c, d, 0, d * 1.5, .67, col, .46);
        for (let i = 0; i < 27; i++) {
          const h = (.08 + i / 39) * (.75 + .2 * sin(t + i * .23));
          pen(c, col, .21 + .13 * sin(i * .6 + t), i % 4 ? .006 : .019);
          c.moveTo(0, 0);
          c.bezierCurveTo(d * .6, h, d + h, h * 1.2, d + h * .54, 0);
          c.bezierCurveTo(d + h * .21, -h, d * .4, -h, 0, 0);
          c.stroke();
        }
        c.rotate(PI);
      }
    }),
  },
  exposure: {
    name: 'Twin spiral negatives',
    summary: 'Two broad swept tails record the different radii of the primary and companion.',
    draw: plate((c, t, _x, _y, r, phase, incl, p) => {
      c.scale(1, incl);
      c.lineCap = "butt";
      for (let j = 0; j < 2; j++) {
        const d = p[j] / r, col = j ? gold : ice;
        for (let i = 0; i < 120; i++) {
          const f = i / 120, a = phase + PI * j - f * 5.2;
          const radius = d + .44 * f * f;
          pen(c, col, .24 * (1 - f), .07 + f * .36);
          c.arc(0, 0, radius, a - .047, a);
          c.stroke();
          const w = radius + .22 * f * sin(39 * i + t);
          dust(c, cos(a) * w, sin(a) * w, .015, pearl, 1 - f);
        }
      }
    }),
  },
  analysis: {
    name: 'Velocity spectrogram',
    summary: 'The two orbital velocities unfold as paired sinusoidal bands. The centre line samples the present phase.',
    draw: plate((c, _t, _x, _y, r, phase, incl, p) => {
      for (let j = 0; j < 2; j++) {
        const col = j ? gold : ice;
        for (let i = -8; i <= 8; i++) {
          pen(c, col, i ? .34 - abs(i) * .032 : .78, i ? .012 : .021);
          for (let k = -60; k <= 60; k++) {
            const a = phase + PI * (j + k / 60);
            c.lineTo(k / 53, incl * p[j] / r * cos(a) + i * .021);
          }
          c.stroke();
        }
        plume(c, 0, incl * p[j] / r * cos(phase + PI * j), .22, .09, col, .95);
      }
      pen(c, pearl, .45, .005);
      c.moveTo(0, -.97);
      c.lineTo(0, .97);
      c.stroke();
    }),
  },
};
