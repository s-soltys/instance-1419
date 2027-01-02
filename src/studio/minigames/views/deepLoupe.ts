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
    summary: 'Stretched spectra collect at the edges of the loupe. The scan direction and line spacing shift with the passband.',
    draw(c, t, x, y, r, band = 0, settled = 1) {
      plate(c, x, y, r);
      c.rotate(-.36 + .23 * band);
      const ink = dye(band);
      const pitch = 11 + band * 2;
      for (let i = -11; i <= 11; i++) {
        const yy = i * pitch;
        if (Math.abs(yy) > 102 || Math.abs(yy) < 19) continue;
        const xx = ((i * 73 + t * 20 + band * 31 + 1240) % 310) - 155;
        const width = 64 + 46 * sin(i * 35) ** 4;
        const color = i % 3 ? ink : ice;
        light(c, xx, yy, width, 8, color, .62);
        light(c, xx, yy, width, 2.4, pearl, .92);
        for (let j = 0; j < 4; j++) {
          const line = xx - j * (6 + band * 2);
          light(c, line, yy, 2, 13 - j, color, .9);
        }
        light(c, xx, yy, 3, 5, pearl, settled);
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
