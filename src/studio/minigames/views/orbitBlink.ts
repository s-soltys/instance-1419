import type { InstrumentVariants } from './instrumentVariants';
import { plate, plume, pen, mask, ice, gold, pearl } from './orbitPlate';
const colors = [ice, pearl, gold];

export const orbitBlink: InstrumentVariants = {
  field: {
    name: 'Objective diffraction',
    summary: 'Broad crossed diffraction blades catch the source as each plate enters the comparator.',
    draw: plate((c, _t, x, y, r, epoch, _age, p) => {
      mask(c, (p[0] - x) / r, (p[1] - y) / r, 1);
      c.rotate(-.48);
      for (let j = 0; j < 2; j++) {
        plume(c, 0, 0, .74, .11, colors[epoch], .54);
        plume(c, 0, 0, .58, .019, pearl, .93);
        c.rotate(Math.PI / 2);
      }
    }),
  },
  exposure: {
    name: 'Shutter chronogram',
    summary: 'A moving slit exposes a comb across the plate. Each epoch leaves a different colour along the observed row.',
    draw: plate((c, _t, x, y, r, epoch, age, p) => {
      const cx = (p[0] - x) / r;
      mask(c, cx, (p[1] - y) / r, 1);
      const ink = colors[epoch];
      const stacked = p[2] < 0;
      const sweep = stacked ? 0 : cx - 1 + 2 * Math.min(1, age / .74);
      if (!stacked) {
        plume(c, sweep, 0, .13, 1.7, ink, .52);
        pen(c, pearl, .52, .009);
        c.moveTo(sweep, -2);
        c.lineTo(sweep, 2);
        c.stroke();
      }
      plume(c, 0, 0, 1.8, .18, ink, stacked ? .18 : .46);
      for (let i = -26; i <= 26; i++) {
        const u = cx + i / 26;
        const h = (.04 + .14 * Math.exp(-u * u * 4)) * (i % 4 ? .68 : 1);
        pen(c, ink, (stacked ? .43 : u < sweep ? .84 : .29) * (1 - .6 * Math.abs(u / 2)), .016);
        c.moveTo(u, -h);
        c.lineTo(u, h);
        c.stroke();
      }
    }),
  },
  analysis: {
    name: 'Plate registration',
    summary: 'Ruled projections extend each observed position to both edges of the comparator.',
    draw: plate((c, _t, x, y, r, epoch, _age, p) => {
      mask(c, (p[0] - x) / r, (p[1] - y) / r, 1);
      for (let axis = 0; axis < 2; axis++) {
        // A split ruler leaves the observed star and its marker unobstructed.
        const spacing = r < 150 ? .08 : .05;
        const ink = colors[epoch];
        for (const sign of [-1, 1]) {
          plume(c, sign * .64, 0, .54, .093, ink, .34);
          pen(c, ink, .86, Math.max(.006, 1.15 / r));
          c.moveTo(sign * .105, 0);
          c.lineTo(sign * 2, 0);
          for (let i = 2; i * spacing < 2; i++) {
            const u = sign * i * spacing;
            const size = i % 5 ? .028 : .072;
            c.moveTo(u, -size);
            c.lineTo(u, size);
          }
          c.stroke();
        }
        c.rotate(Math.PI / 2);
      }
    }),
  },
};
