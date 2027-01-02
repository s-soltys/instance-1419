import type { InstrumentVariants } from './instrumentVariants';
import { plate, plume, pen, dust, ice, gold, pearl, tau } from './orbitPlate';
const { sin, cos } = Math;

export const orbitCross: InstrumentVariants = {
  field: {
    name: 'Critical curves',
    summary: 'Rippling arcs gather into four bright cusps around the lens and tighten as it resolves.',
    draw: plate((c, t, _x, _y, _r, collapse, tilt) => {
      c.rotate(tilt);
      c.scale(1 - .63 * collapse, .8 - .55 * collapse);
      for (let j = 0; j < 4; j++) {
        c.rotate(tau / 4);
        plume(c, .76, 0, .26, .63, ice, .62);
        for (let i = 0; i < 19; i++) {
          const a = .45 + .22 * cos(i * 7 + t * .6);
          pen(c, i % 4 ? ice : pearl, .38, i % 3 ? .008 : .023);
          c.arc(0, 0, .65 + i / 80, -a, .86 * a);
          c.stroke();
        }
      }
    }),
  },
  exposure: {
    name: 'Delayed spiral',
    summary: 'Four braided light paths wind into the galaxy at staggered intervals.',
    draw: plate((c, t, _x, _y, _r, collapse, tilt) => {
      c.rotate(tilt);
      for (let j = 0; j < 4; j++) {
        c.rotate(tau / 4);
        for (let i = 0; i < 100; i++) {
          const f = i / 100, a = f * 2.45;
          const d = (1 - .86 * f) * (1 - collapse * .67);
          const pulse = .5 + .5 * sin(f * 18 - t * 3 + j);
          pen(c, j % 2 ? ice : gold, .24 + .43 * pulse, .014 + .064 * pulse);
          c.arc(0, 0, d, a, a + .028);
          c.stroke();
          dust(c, cos(a) * d, sin(a) * d, .013, pearl, pulse);
        }
      }
    }),
  },
  analysis: {
    name: 'Deflection map',
    summary: 'A tilted coordinate mesh bends around the galaxy and relaxes at convergence.',
    draw: plate((c, _t, _x, _y, _r, collapse, tilt) => {
      c.rotate(tilt);
      for (let j = 0; j < 2; j++) {
        c.rotate(tau / 4);
        for (let i = -14; i <= 14; i++) {
          const y = i / 14;
          pen(c, j ? gold : ice, i % 4 ? .33 : .65, .006);
          for (let k = -60; k <= 60; k++) {
            const x = k / 60;
            const bend = 1 + .21 * (1 - collapse) / (.095 + x * x + y * y);
            c.lineTo(x * bend, y * bend);
          }
          c.stroke();
        }
      }
    }),
  },
};
