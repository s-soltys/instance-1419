import type { Direction, InstrumentVariants } from './instrumentVariants';
import { plate, light, trace, ice, gold, pearl, blue, tau } from './deepOptics';

const { sin, cos, exp } = Math;

// The first stage has clear space to either side. Keep the split comparator local.
function wings(c: CanvasRenderingContext2D, kind: Direction, wave: number, cycles: number) {
  for (const sign of [-1, 1]) {
    c.save();
    c.scale(sign, 1);
    const color = sign < 0 ? ice : gold;
    light(c, 360, 0, 410, 110, kind === 'field' ? gold : blue, .38 + wave * .22);
    for (let i = 0; i < 44; i++) {
      const u = i / 44;
      const age = (cycles + u) % 1;
      const x = 225 + 510 * (kind === 'exposure' ? age : u);
      c.beginPath();
      if (kind === 'field') {
        const rise = 98 * sin(i * 3.8 + cycles * tau) * (.6 + wave * .4);
        c.moveTo(98, rise * .28);
        c.bezierCurveTo(350, rise * 2, 410, -rise, 510 + 230 * u, rise * .35);
        trace(c, i % 4 ? gold : pearl, 3, .24);
      } else if (kind === 'exposure') {
        c.moveTo(x - 40, -85);
        c.quadraticCurveTo(x + 40, 0, x - 40, 85);
        trace(c, i % 4 ? ice : pearl, 5, (1 - age) * (.5 + .4 * cos(u * tau * 4)));
      } else {
        const height = 8 + 68 * wave * exp(-u * 2) + 22 * cos((cycles - u) * tau) ** 2;
        c.moveTo(x, -height);
        c.lineTo(x, height);
        trace(c, i % 5 ? color : pearl, 6, .84 - u * .56);
      }
    }
    c.restore();
  }
}

export const pulseVariants: InstrumentVariants = {
  field: {
    name: 'Plasma fountain',
    summary: 'Arches of plasma open around the pulsing star. The same texture expands at each half of the comparator’s own scale.',
    draw(c, t, x, y, r, wave = 0, cycles = 0, scope) {
      if (scope) {
        plate(c, x, y, scope[0] * .48);
        wings(c, 'field', wave, cycles);
        c.restore();
      }
      plate(c, x, y, r);
      light(c, 0, 0, 225, 225, '#ff762a', .86);
      for (let i = 0; i < 87; i++) {
        c.rotate(tau / 87);
        const h = (55 + 58 * wave) * (.27 + .73 * sin(i * .21 + t * .33) ** 4);
        const bend = 20 * sin(i * .31 + t * .43);
        c.beginPath();
        c.moveTo(92, -7);
        c.bezierCurveTo(100 + h, -8 + bend, 87 + h, bend + 32, 90, 34);
        trace(c, gold, 8, .14);
        trace(c, i % 4 ? gold : pearl, 2.8, .65);
      }
      c.restore();
    },
  },
  exposure: {
    name: 'Pulsation echoes',
    summary: 'A new luminous shell leaves the photosphere every cycle. Older shells fade as they travel to the field stop.',
    draw(c, _t, x, y, r, wave = 0, cycles = 0, scope) {
      if (scope) {
        plate(c, x, y, scope[0] * .48);
        wings(c, 'exposure', wave, cycles);
        c.restore();
      }
      plate(c, x, y, r);
      for (let i = 0; i < 4; i++) {
        const age = (cycles % 1 + i) / 4;
        const radius = 101 + age * 110;
        c.beginPath();
        c.arc(0, 0, radius, 0, tau);
        trace(c, blue, 24, .38 * (1 - age));
        trace(c, ice, 4, .94 * (1 - age));
        for (let j = 0; j < 5; j++) {
          const a = j * tau / 5 + age * .28;
          light(c, cos(a) * radius, sin(a) * radius, 18, 12, pearl, .76 * (1 - age));
        }
      }
      light(c, 0, 0, 222, 130, blue, .5 + wave * .42);
      c.restore();
    },
  },
  analysis: {
    name: 'Radial photometer',
    summary: 'A fan of photometer bars rises with luminosity. A bright sweep makes one turn per pulse.',
    draw(c, _t, x, y, r, wave = 0, cycles = 0, scope) {
      if (scope) {
        plate(c, x, y, scope[0] * .48);
        wings(c, 'analysis', wave, cycles);
        c.restore();
      }
      plate(c, x, y, r);
      for (let i = 0; i < 72; i++) {
        const phase = (cycles + 1 - i / 72) % 1;
        const hot = exp(-phase * 9);
        const length = 20 + 48 * wave + hot * 28;
        c.fillStyle = hot > .3 ? pearl : i % 6 ? ice : gold;
        c.globalAlpha = .47 + .5 * hot;
        c.fillRect(107, -2.7, length, 5.4);
        c.fillRect(185, -1.5, i % 6 ? 4 : 12, 3);
        c.rotate(tau / 72);
      }
      c.restore();
    },
  },
};
