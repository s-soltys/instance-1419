import type { InstrumentVariants } from './instrumentVariants';
import { plate, light, trace, ice, gold, pearl, blue, tau } from './deepOptics';

const { sin, cos, pow, hypot, atan2, PI } = Math;
type Brush = CanvasRenderingContext2D;

function corona(c: Brush, x: number, y: number, r: number, dx: number, dy: number) {
  plate(c, x, y, r);
  c.rotate(atan2(dy, dx));
  const displacement = Math.min(1, hypot(dx, dy) / r);
  light(c, 97, 0, 105, 130, gold, .2 + displacement * .65);
  return displacement;
}

export const coronaVariants: InstrumentVariants = {
    field: {
      name: 'Solar wind',
      summary: 'Wide coronal plumes fan away from the stop. Escaping sunlight gathers on the side facing the star.',
      draw(c, t, x, y, r, dx = 0, dy = 0) {
        const d = corona(c, x, y, r, dx, dy);
        for (let i = 0; i < 180; i++) {
          const a = i * tau / 180;
          const lobe = pow(.5 + .5 * cos(5 * a + .63 * sin(7 * a + t * .3)), 3);
          const len = 42 + (120 + 50 * sin(i * 42)) * lobe + 47 * d * cos(a);
          const bend = 30 * sin(5 * a + t * .32);
          c.beginPath();
          c.moveTo(98, 0);
          c.bezierCurveTo(139, bend, 112 + len * .6, bend, 104 + len, bend * .55);
          trace(c, i % 6 ? gold : pearl, 4 + 8 * lobe, .045);
          trace(c, i % 3 ? gold : pearl, .9 + .55 * sin(i * 17), .26 + .34 * lobe);
          c.rotate(tau / 180);
        }
        c.restore();
      },
    },
    exposure: {
      name: 'Prominence loops',
      summary: 'Nested exposures trace arches above the limb, lengthening on the side where starlight leaks through.',
      draw(c, t, x, y, r, dx = 0, dy = 0) {
        const d = corona(c, x, y, r, dx, dy);
        for (let j = 0; j < 9; j++) {
          const h = 63 + 48 * sin(j * 15 + t * .4) + 71 * d * pow(cos(j * PI / 9), 6);
          for (let i = 0; i < 14; i++) {
            const u = (i / 14 + t * .1) % 1;
            const size = 100 + h * (.5 + u);
            c.beginPath();
            c.moveTo(92, -29);
            c.bezierCurveTo(size, -92 * u, size + 22, 56, 95, 29);
            trace(c, i % 4 ? ice : pearl, 1.8, .48 * (1 - u));
          }
          light(c, 117, 0, h, 42, blue, .32);
          c.rotate(tau / 9);
        }
        c.restore();
      },
    },
    analysis: {
      name: 'Leakage interferogram',
      summary: 'An amber and blue diffraction map bends toward the uncovered star. The bands straighten into symmetric orders at alignment.',
      draw(c, t, x, y, r, dx = 0, dy = 0) {
        const d = corona(c, x, y, r, dx, dy);
        for (let i = 0; i < 20; i++) {
          const rr = 106 + i * (6 + d * 1.6);
          c.beginPath();
          c.ellipse(i * d * 3, 0, rr, rr * (1 - d * .14), 0, 0, tau);
          trace(c, i % 6 < 3 ? ice : gold, i % 3 ? 1 : 5, .52 * (1 - i / 20));
        }
        for (let i = 0; i < 72; i++) {
          const a = tau * i / 72;
          const len = 8 + 48 * d * pow(.5 + .5 * cos(a), 6) + 6 * cos(6 * a + t);
          c.fillStyle = cos(a) > 0 ? gold : ice;
          c.globalAlpha = .68;
          c.fillRect(106, -1.6, len, 3.2);
          c.rotate(tau / 72);
        }
        c.restore();
      },
    },
  };
