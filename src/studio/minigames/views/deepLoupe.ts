import type { InstrumentVariants } from './instrumentVariants';
import { plate, light, trace, ice, gold, pearl, blue } from './deepOptics';

const { sin, cos, exp } = Math;
const dye = (band: number) => band < 0 ? '#ff784c' : band > 0 ? ice : gold;

export const loupeVariants: InstrumentVariants = {
  field: {
    name: 'Emission clouds',
    summary: 'A moving cut through a folded emission cloud. The bright fronts change depth and colour with the passband.',
    draw(c, t, x, y, r, band = 0) {
      plate(c, x, y, r);
      c.rotate(-.53 + .24 * band);
      const ink = dye(band);
      // The glass clips the selected band behind the true source images.
      for (let k = -1; k <= 1; k += 2) {
        light(c, 0, k * 65, 150, 66, k < 0 ? ink : blue, .57);
        for (let j = 0; j < 20; j++) {
          c.beginPath();
          for (let i = -112; i <= 112; i += 4) {
            const u = i * .048 + band + t * .14;
            const fold = 17 * sin(u + .025 * j) + 6 * cos(2.6 * u + k) + 3 * sin(7 * u);
            c.lineTo(i, k * (37 + j * 2.4 + fold) + 8 * band);
          }
          trace(c, j < 2 ? pearl : ink, j < 3 ? 1 : 2, .54 * exp(-j / 8));
        }
      }
      c.restore();
    },
  },
  exposure: {
    name: 'Drift scan',
    summary: 'Long spectral streaks run through the moving glass. Bright knots pass along the streaks as the selected wavelength changes.',
    draw(c, t, x, y, r, band = 0) {
      plate(c, x, y, r);
      c.rotate(-.36);
      for (let i = 0; i < 63; i++) {
        const yy = i * 3.13 - 98;
        const xx = ((i * 73 + t * 11 + band * 31 + 190) % 310) - 155;
        const width = 17 + 65 * sin(i * 35) ** 4;
        const ink = i % 4 ? dye(band) : ice;
        light(c, xx, yy, width, i % 6 ? 1.4 : 4, ink, .72);
        if (!(i % 6)) light(c, xx, yy, 2, 12, pearl, .76);
      }
      c.restore();
    },
  },
  analysis: {
    name: 'Scanning spectrograph',
    summary: 'A spectral strip runs across the glass. The scan head lights up emission lines in the chosen band.',
    draw(c, t, x, y, r, band = 0) {
      plate(c, x, y, r);
      const head = 87 * sin(t * .81);
      for (let i = -96; i <= 96; i++) {
        const u = i + band * 18;
        const v = sin(u * .29) ** 12 * cos(u * .08) ** 2 + sin(u * .069) ** 80;
        const ink = i < -30 ? blue : i < 20 ? ice : i < 55 ? gold : '#ff7546';
        c.globalAlpha = .18 + .52 * Math.min(v, 1);
        c.fillStyle = ink;
        c.fillRect(i, -65, 1, 16 + v * 20);
        c.fillRect(i, 65, 1, -16 - v * 20);
      }
      light(c, head, 0, 15, 107, dye(band), .65);
      light(c, head, 0, 1.45, 122, pearl, 1);
      c.restore();
    },
  },
};
