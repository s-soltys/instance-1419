import type { InstrumentVariants } from './instrumentVariants';
import { plate, light, trace, ice, gold, pearl, blue } from './deepOptics';

const { sin, hypot, atan2, PI } = Math;

// The radius is photometric only. The same optics apply to every depth layer.
export const parallaxVariants: InstrumentVariants = {
  field: {
    name: 'Crossed starbursts',
    summary: 'Six long blades of light rotate with the baseline. The brightest diffraction axis follows the observer.',
    draw(c, t, x, y, r, bx = 0, by = 0) {
      plate(c, x, y, r * 7);
      c.rotate(atan2(by, bx));
      light(c, 0, 0, 84, 48, blue, .46);
      for (let i = 0; i < 3; i++) {
        const length = i ? 88 : 139 + 14 * sin(t + x * .02);
        light(c, 0, 0, length, 8, i === 1 ? gold : ice, .76);
        light(c, 0, 0, length, 2.8, pearl, .97);
        c.rotate(PI / 3);
      }
      c.restore();
    },
  },
  exposure: {
    name: 'Gated star trails',
    summary: 'A shutter divides the baseline into broken streaks. The streaks grow as the observer moves away from centre.',
    draw(c, t, x, y, r, bx = 0, by = 0) {
      plate(c, x, y, r * 7);
      c.rotate(atan2(by, bx));
      const span = 68 + 56 * hypot(bx, by);
      light(c, -span * .43, 0, span, 14, blue, .65);
      for (let i = 0; i < 13; i++) {
        const age = (i + (t * 1.4) % 1) / 13;
        const u = -age * span;
        light(c, u, 0, 7, 4, i % 3 ? ice : pearl, 1 - age * .72);
        if (!(i % 3)) light(c, u, 0, 2, 19, gold, .84 - age * .67);
      }
      c.restore();
    },
  },
  analysis: {
    name: 'Astrometric comb',
    summary: 'Two fine rulers straddle each centroid. The opposing ticks show the direction and length of the baseline.',
    draw(c, _t, x, y, r, bx = 0, by = 0) {
      plate(c, x, y, r * 6);
      c.rotate(atan2(by, bx));
      const offset = 33 * hypot(bx, by);
      for (const sign of [-1, 1]) {
        const ink = sign < 0 ? ice : gold;
        const u = sign * offset;
        const v = sign * 36;
        light(c, u, v, 80, 14, ink, .4);
        c.beginPath();
        c.moveTo(u - 62, v);
        c.lineTo(u + 62, v);
        for (let j = -5; j <= 5; j++) {
          const xx = u + j * 12;
          c.moveTo(xx, v);
          c.lineTo(xx, v + sign * (j ? 8 : 24));
        }
        trace(c, ink, 2.7, .82);
      }
      c.restore();
    },
  },
};
