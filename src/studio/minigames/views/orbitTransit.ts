import type { InstrumentVariants } from './instrumentVariants';
import { plate, plume, pen, ice, gold, pearl, fire, tau } from './orbitPlate';

const { sin, cos, abs } = Math;
export const orbitTransit: InstrumentVariants = {
  field: {
    name: 'Prominence eruption',
    summary: 'Arches of hot plasma flare above the limb and darken during each transit.',
    draw: plate((c, t, _x, _y, _r, dip) => {
      plume(c, 0, 0, 5, 2.45, fire, .64 - .3 * dip);
      for (let i = 0; i < 17; i++) {
        c.rotate(2.4);
        const size = .22 + 1.14 * (.5 + .5 * cos(i * 19 + t * .46)) ** 3;
        const sway = size * sin(i * 3 + t * .62) * .52;
        plume(c, 0, -1, size, size * 1.8, gold, .32);
        for (let j = 1; j <= 9; j++) {
          const h = size * (.35 + .11 * j);
          pen(c, j === 6 ? pearl : j % 3 ? fire : gold, (.27 + .15 * sin(j * 3 + t)) * (1 - dip * .5), j === 2 ? .11 : .024);
          c.moveTo(-size * .42, -.85);
          c.bezierCurveTo(sway - h, -1 - h, sway + h, -1 - 1.6 * h, size * .5, -.8);
          c.stroke();
        }
      }
    }),
  },
  exposure: {
    name: 'Orbital chronograph',
    summary: 'A time strip below the orbit records projected positions. Shorter periods leave more crossings on the strip.',
    draw: plate((c, _t, _x, _y, r, _dip, stage, p) => {
      for (let k = 0; k < (stage >= 2 ? 8 : 4); k += 4) {
        const color = k ? gold : ice;
        const rx = p[k + 1] / r, ry = p[k + 2] / r, size = p[k + 3] / r;
        // A fixed observation window keeps the true period readable even on short orbits.
        const span = p[8] / r;
        const frequency = p[k ? 10 : 9];
        const centre = 1.94;
        for (let j = 0; j < 5; j++) {
          pen(c, color, j === 0 ? .9 : .16, j === 0 ? .043 : .065);
          for (let i = 0; i <= 192; i++) {
            const u = i / 192;
            const phase = p[k] - (1 - u) * frequency * tau;
            const offset = sin(phase) * (.31 - j * .049);
            c.lineTo((2 * u - 1) * span, centre + offset);
          }
          c.stroke();
        }
        for (let i = 0; i <= 64; i++) {
          const u = i / 64;
          const phase = p[k] - (1 - u) * frequency * tau;
          const x = (2 * u - 1) * span;
          const y = centre + sin(phase) * .31;
          plume(c, x, y, .23, .29, color, .36);
          if (cos(phase) > 0 && abs(sin(phase)) * rx < 1) plume(c, x, y, .058, .39, pearl, .94);
        }
        for (let i = 1; i < 41; i++) {
          const a = p[k] - i * .145;
          const x = sin(a) * rx, y = cos(a) * ry;
          const fade = (1 - i / 45) * (cos(a) > 0 ? 1 : .52);
          plume(c, x, y, .36 + rx * abs(cos(a)) * .2, size * 3, color, .44 * fade);
          pen(c, color, fade * .88, .036);
          c.arc(x, y, size, 0, tau);
          c.stroke();
        }
      }
    }),
  },
  analysis: {
    name: 'Transit shadowgram',
    summary: 'A moving cut through the stellar spectrum shows each planet carving a gap in the light.',
    draw: plate((c, _t, _x, _y, r, dip, stage, p) => {
      const extent = Math.max(3, p[1] / r, stage >= 2 ? p[5] / r : 0);
      for (let i = -15; i <= 15; i++) {
        const y = i / 11, f = 1 - abs(i) / 17;
        const col = i < 0 ? ice : gold;
        pen(c, col, (.35 + .22 * cos(i * 8)) * f, .056);
        for (let j = -55; j <= 55; j++) {
          const x = j / 55 * extent;
          let depth = 0;
          for (let k = 0; k < (stage >= 2 ? 8 : 4); k += 4) {
            const d = (x - sin(p[k]) * p[k + 1] / r) / (.21 + p[k + 3] / r);
            depth += Math.exp(-d * d) * (.36 + dip * .4);
          }
          c.lineTo(x, y + (i < 0 ? -1 : 1) * depth);
        }
        c.stroke();
      }
    }),
  },
};
