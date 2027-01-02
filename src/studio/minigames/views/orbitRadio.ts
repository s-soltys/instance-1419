import type { InstrumentVariants } from './instrumentVariants';
import { plate, plume, pen, mask, ice, gold, pearl, tau } from './orbitPlate';
const { sin, cos } = Math;

export const orbitRadio: InstrumentVariants = {
  field: {
    name: 'Receiver lobes',
    summary: 'Each dish casts a tapered sensitivity pattern that follows its pointing direction.',
    draw: plate((c, _t, x, y, r, _axis, correlation, p) => {
      c.translate((p[0] - x) / r, (p[1] - y) / r);
      mask(c, 0, 0, 1);
      for (let i = 3; i < p.length; i += 2) {
        c.save();
        c.translate(cos(p[i]), sin(p[i]));
        c.rotate(p[i + 1]);
        const color = i === 3 ? gold : ice;
        plume(c, .72, 0, 1.14, .28, color, .49);
        for (let j = 0; j < 11; j++) {
          const h = (.12 + j * .025) * (1 - .5 * correlation);
          pen(c, color, .21, .006);
          c.moveTo(0, 0);
          c.bezierCurveTo(1.86, -h, 1.86, h, 0, 0);
          c.stroke();
        }
        c.restore();
      }
    }),
  },
  exposure: {
    name: 'Wavefront echoes',
    summary: 'Successive pings expand from the beacon and leave concentric exposures across the array.',
    draw: plate((c, _t, x, y, r, _axis, _correlation, p) => {
      mask(c, (p[0] - x) / r, (p[1] - y) / r, 1);
      for (let j = 0; j < 9; j++) {
        const d = (p[2] + j) * .19;
        for (let i = 0; i < 7; i++) {
          pen(c, i ? ice : pearl, (.6 - i * .085) * (1 - d / 1.8), .012);
          c.arc(0, 0, d + i * .013, 0, tau);
          c.stroke();
        }
      }
    }),
  },
  analysis: {
    name: 'Baseline interference',
    summary: 'Crossed fringe bands rotate with the dishes and narrow as the receivers converge.',
    draw: plate((c, _t, x, y, r, _axis, correlation, p) => {
      mask(c, (p[0] - x) / r, (p[1] - y) / r, 1);
      for (let i = 4; i < p.length; i += 2) {
        c.save();
        c.rotate(p[i]);
        for (let j = -16; j <= 16; j++) {
          const d = j * (.185 - .093 * correlation);
          pen(c, i === 4 ? gold : ice, .38 / (1 + Math.abs(d)), j % 3 ? .009 : .039);
          c.moveTo(d, -2);
          c.quadraticCurveTo(d * .53, 0, d, 2);
          c.stroke();
        }
        c.restore();
      }
    }),
  },
};
