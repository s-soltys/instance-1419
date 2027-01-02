import type { InstrumentVariants } from './instrumentVariants';
import { plate, light, trace, ice, gold, pearl, blue } from './deepOptics';

const { sin, cos, pow, PI } = Math;

export const stackVariants: InstrumentVariants = {
    field: {
      name: 'Spiral negative',
      summary: 'A faint spiral negative develops over the shutter. The nucleus brightens and the arms resolve into star clusters as exposure builds.',
      draw(c, t, x, y, r, exposure = 0, shutter = 0) {
        plate(c, x, y, r);
        c.rotate(-.53);
        c.scale(1, .61);
        light(c, 0, 0, 118, 100, blue, .38);
        light(c, 0, 0, 54, 46, gold, .68 + .3 * exposure);
        for (let i = 1; i < 820; i++) {
          const u = i / 820;
          const a = 7 * u + i * PI + .28 * sin(i * 72) + .13 * sin(46 * i);
          const d = 8 + 98 * u + 6 * sin(i * 38);
          const px = d * cos(a), py = d * sin(a);
          const size = 2.4 - exposure + .84 * cos(i * 54);
          c.globalAlpha = (.18 + .52 * exposure + .1 * shutter * cos(i + t * 5)) * (1 - u * .58);
          c.fillStyle = i % 5 ? ice : pearl;
          c.fillRect(px, py, size, size);
          if (!(i % 23)) light(c, px, py, 13, 13, ice, .22 + exposure * .23);
        }
        c.restore();
      },
    },
    exposure: {
      name: 'Sidereal drift',
      summary: 'Star trails sweep across the shutter and contract into sharp blue and amber points as the stack accumulates.',
      draw(c, t, x, y, r, exposure = 0, shutter = 0) {
        plate(c, x, y, r);
        c.translate(-48, -54);
        for (let i = 0; i < 117; i++) {
          const a = i * 2.4 + t * .035 * (1 - exposure);
          const rr = 12 + (i * 43.8) % 164;
          const ink = i % 4 ? ice : gold;
          c.beginPath();
          c.arc(0, 0, rr, a - (.36 + .42 * pow(sin(i), 2)) * (1 - exposure), a);
          trace(c, ink, 5, .09);
          trace(c, ink, 1.1 + .6 * sin(i * 24), .6);
          light(c, cos(a) * rr, sin(a) * rr, 5, 5, pearl, .6 + shutter * .39);
        }
        c.restore();
      },
    },
    analysis: {
      name: 'Detector readout',
      summary: 'A rolling CCD scan develops a landscape of photon counts. The trace smooths and its peaks rise with the measured stack.',
      draw(c, t, x, y, r, exposure = 0, shutter = 0) {
        plate(c, x, y, r);
        // Occlude the previous row so the detector stays dark between peaks.
        c.globalCompositeOperation = "source-over";
        for (let j = 0; j < 37; j++) {
          const v = j * 5 - 82;
          c.beginPath();
          c.moveTo(-102, 110);
          for (let i = -102; i <= 102; i += 3) {
            const u = i - 16 * sin(v * .06);
            const peak = Math.exp(-(u * u + v * v * .55) / 1100);
            const noise = sin(i * 29 + j * 35 + t * 3) * 4 * (1 - exposure);
            c.lineTo(i, v - peak * (26 + exposure * 42) + noise);
          }
          c.lineTo(102, 110);
          // Composite each ridge over the previous one so the blue floor never sums to white.
          c.globalCompositeOperation = 'source-over';
          c.fillStyle = '#041229';
          c.globalAlpha = .68;
          c.fill();
          c.globalCompositeOperation = 'lighter';
          trace(c, v < 0 ? ice : gold, 1.1, .84);
        }
        light(c, 0, (t * 44 % 200) - 100, 145, 8, ice, .4 + .45 * shutter);
        c.restore();
      },
    },
  };
