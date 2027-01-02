import type { InstrumentVariants } from './instrumentVariants';
import { plate, plume, pen, ice, gold, pearl } from './orbitPlate';
const { sin, cos } = Math;

export const orbitPulsar: InstrumentVariants = {
  field: {
    name: 'Magnetic bottle',
    summary: 'Curled magnetic loops open around a blue plasma jet as the beam sweeps the receiver.',
    draw: plate((c, t, _x, _y, r, ry, angle) => {
      c.scale(1, ry / r);
      c.rotate(angle);
      plume(c, .55, 0, .74, .29, ice, .55);
      for (const sign of [-1, 1]) for (let j = 0; j < 20; j++) {
        const h = sign * (.25 + j * .042 + .06 * sin(t * 2 + j * .4));
        pen(c, j % 4 ? ice : pearl, .16 + .14 * cos(j - t), .012);
        c.moveTo(-.11, 0);
        c.bezierCurveTo(-.56, h, 1.45, h, .09, 0);
        c.stroke();
      }
    }),
  },
  exposure: {
    name: 'Beacon fan',
    summary: 'A sweeping fan fades behind each beam, broken into timed exposures at the rim.',
    draw: plate((c, _t, _x, _y, r, ry, angle, p) => {
      c.scale(1, ry / r);
      c.rotate(angle);
      for (let j = 0; j < 106; j++) {
        const f = j / 106;
        c.rotate(-p[0] * .023);
        pen(c, j % 12 ? gold : pearl, (1 - f) ** 2 * .64, .019);
        c.moveTo(.12 + .26 * f, 0);
        c.lineTo(j % 12 ? .85 : 1, 0);
        c.stroke();
      }
    }),
  },
  analysis: {
    name: 'Pulse train',
    summary: 'A rolling stack of pulse profiles follows the angular phase of the beacon.',
    draw: plate((c, _t, _x, _y, r, ry, angle) => {
      c.scale(1, ry / r);
      for (let j = 0; j < 19; j++) {
        pen(c, j % 5 ? ice : gold, .42, .009);
        for (let i = -65; i <= 65; i++) {
          const phase = i / 17 - angle + j * .11;
          const h = ((1 + cos(phase)) * .5) ** 38;
          c.lineTo(i / 72, j * .074 - .56 - h * .29 + .012 * sin(i + j));
        }
        c.stroke();
      }
    }),
  },
};
