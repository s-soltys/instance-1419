import type { InstrumentVariants } from './instrumentVariants';
import { plate, light, trace, ice, gold, pearl, blue, tau } from './deepOptics';

const { sin, cos, PI } = Math;

export const seamVariants: InstrumentVariants = {
  field: {
    name: 'Folded horizon',
    summary: 'A blue and a gold sheet of starlight bend through the patch. The gap between their crests closes as the fields register.',
    draw(c, t, x, y, r, rotation = 0, correlation = 0) {
      plate(c, x, y, r);
      c.rotate(rotation);
      for (const sign of [-1, 1]) {
        const ink = sign < 0 ? ice : gold;
        const split = 32 * (1 - correlation);
        for (let j = 0; j < 17; j++) {
          c.beginPath();
          for (let u = -84; u <= 84; u += 3) {
            const crest = 17 * sin(.065 * u + .3 * t + j * .038);
            const taper = 1 - (u / 84) ** 2;
            c.lineTo(u, taper * (crest + sign * (split + j * 2.4)));
          }
          trace(c, ink, j ? 1 : 3.2, .54 * (1 - j / 17));
        }
        light(c, sign * 84, 0, 27, 16, pearl, .94);
      }
      c.restore();
    },
  },
  exposure: {
    name: 'Rotary exposure',
    summary: 'A sweeping blue exposure and amber reference leave broken trails at the rim. Their separation tracks registration error.',
    draw(c, t, x, y, r, rotation = 0, correlation = 0) {
      plate(c, x, y, r);
      c.rotate(t * .17);
      for (let i = 0; i < 44; i++) {
        const a = i * 2.4;
        const radius = 53 + i;
        for (const sign of [-1, 1]) {
          const end = a + sign * (.77 * (1 - correlation) + .5 * rotation);
          const ink = sign > 0 ? ice : gold;
          c.beginPath();
          c.arc(0, 0, radius, end - .23 - .7 * sin(i * 3.4) ** 2, end);
          trace(c, ink, 2.8, .14);
          trace(c, ink, .78, .68);
          light(c, cos(end) * radius, sin(end) * radius, 4, 4, ink, .93);
        }
      }
      c.restore();
    },
  },
  analysis: {
    name: 'Moiré comparator',
    summary: 'Two ruled gratings form broad interference bands. As alignment improves they fuse into a single pale comb.',
    draw(c, _t, x, y, r, rotation = 0, correlation = 0) {
      plate(c, x, y, r);
      c.beginPath();
      c.arc(0, 0, 96, 0, tau);
      c.clip();
      for (const sign of [-1, 1]) {
        c.save();
        c.rotate(PI / 6 + sign * (.5 * rotation + .15 * (1 - correlation)));
        c.beginPath();
        const rows = Math.min(16, Math.max(6, Math.floor(r / 8)));
        for (let i = -rows; i <= rows; i++) {
          const h = i * 96 / rows + sign * 1.5 * (1 - correlation);
          c.moveTo(-100, h);
          c.quadraticCurveTo(0, h * 1.68, 100, h);
        }
        trace(c, sign > 0 ? blue : gold, 3.5, .15);
        trace(c, sign > 0 ? ice : gold, Math.max(.86, 90 / r), .47);
        c.restore();
      }
      c.restore();
    },
  },
};
