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
    name: 'Drift scan',
    summary: 'A shutter comb records the observed source in blue, white and amber for successive epochs.',
    draw: plate((c, _t, x, y, r, epoch, _age, p) => {
      mask(c, (p[0] - x) / r, (p[1] - y) / r, 1);
      plume(c, -.39, 0, .71, .14, colors[epoch], .43);
      for (let i = 1; i <= 21; i++) {
        const u = -i / 23;
        pen(c, colors[epoch], .86 * (1 + u), .022);
        c.moveTo(u, -.061);
        c.lineTo(u, .061);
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
