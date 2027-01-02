import { blueprintBounds } from '../../../engine/minigames/render/instrumentFrames';
import type { OpticalDetail } from '../../../engine/minigames/types';
import type { InstrumentVariants } from './instrumentVariants';
import { plate, plume, pen, ice, gold, pearl, tau } from './orbitPlate';
const { sin, cos } = Math;

function atlasPlate(pass: Parameters<typeof plate>[0]): OpticalDetail {
  const draw = plate(pass);
  return (c, t, x, y, r, count, links, points) => {
    const { left, right, top, bot } = blueprintBounds(x * 2, y * 2);
    c.save();
    c.beginPath();
    c.rect(left, top, right - left, bot - top);
    c.clip();
    draw(c, t, x, y, r, count, links, points);
    c.restore();
  };
}

export const orbitAtlas: InstrumentVariants = {
  field: {
    name: 'Stellar nursery',
    summary: 'Every atlas star lights a folded cloud of dust. Its filaments brighten as links develop.',
    draw: atlasPlate((c, t, x, y, r, count, links, p) => {
      for (let i = 0; i < count; i++) {
        c.save();
        c.translate((p[i * 2] - x) / r, (p[i * 2 + 1] - y) / r);
        c.rotate(-.63 + sin(i * 42) * .34);
        plume(c, 0, 0, .56, .28, ice, .43);
        for (let j = 0; j < 11; j++) {
          const s = .08 * sin(j * .17 + t * .34 + i);
          pen(c, j % 4 ? ice : gold, .13 + .014 * links, .009);
          c.moveTo(-.36, s);
          c.bezierCurveTo(-.1, s * 3, .11, -s * 2, .4, .11 * cos(j));
          c.stroke();
        }
        c.restore();
      }
    }),
  },
  exposure: {
    name: 'Polar drift',
    summary: 'Sidereal streaks turn about the pole of the plate, terminating at the observed stars.',
    draw: atlasPlate((c, _t, x, y, r, count, _links, p) => {
      c.translate(-.55, -.68);
      for (let i = 0; i < count; i++) {
        const a = (p[i * 2] - x) / r + .55, b = (p[i * 2 + 1] - y) / r + .68;
        const radius = Math.hypot(a, b), angle = Math.atan2(b, a);
        for (let j = 0; j < 31; j++) {
          const end = angle - .021 * j;
          pen(c, gold, (1 - j / 31) * .29, .052);
          c.arc(0, 0, radius, end - .02, end);
          c.stroke();
          pen(c, pearl, (1 - j / 31) * .88, .009);
          c.arc(0, 0, radius, end - .018, end);
          c.stroke();
        }
      }
    }),
  },
  analysis: {
    name: 'Photometric contours',
    summary: 'Elliptical contours map the measured spread of light around every point on the plate.',
    draw: atlasPlate((c, _t, x, y, r, count, _links, p) => {
      for (let i = 0; i < count; i++) {
        const u = (p[i * 2] - x) / r, v = (p[i * 2 + 1] - y) / r;
        for (let j = 1; j <= 9; j++) {
          pen(c, j < 4 ? gold : ice, .68 - j * .045, .005);
          const size = .05 + .019 * j;
          c.ellipse(u, v, size, size * .57, Math.atan2(v, u), 0, tau);
          c.stroke();
        }
      }
    }),
  },
};
