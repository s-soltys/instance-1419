import type { InstrumentVariants } from './instrumentVariants';
import { plate, plume, pen, ice, gold, pearl, fire, tau } from './orbitPlate';

const { sin, cos, abs } = Math;
export const orbitTransit: InstrumentVariants = {
  field: {
    name: 'Prominence eruption',
    summary: 'Arches of hot plasma flare above the limb and darken during each transit.',
    draw: plate((c, t, _x, _y, _r, dip) => {
      plume(c, 0, 0, 5, 2.45, fire, .64 - .3 * dip);
      for (let i = 0; i < 17; i++) {
        c.rotate(2.4);
        const size = .22 + 1.14 * (.5 + .5 * cos(i * 19 + t * .46)) ** 3;
        const sway = size * sin(i * 3 + t * .62) * .52;
        plume(c, 0, -1, size, size * 1.8, gold, .32);
        for (let j = 1; j <= 9; j++) {
          const h = size * (.35 + .11 * j);
          pen(c, j === 6 ? pearl : j % 3 ? fire : gold, (.27 + .15 * sin(j * 3 + t)) * (1 - dip * .5), j === 2 ? .11 : .024);
          c.moveTo(-size * .42, -.85);
          c.bezierCurveTo(sway - h, -1 - h, sway + h, -1 - 1.6 * h, size * .5, -.8);
          c.stroke();
        }
      }
    }),
  },
  exposure: {
    name: 'Orbital chronograph',
    summary: 'A time strip below the orbit records projected positions. Shorter periods leave more crossings on the strip.',
    draw: plate((c, _t, _x, _y, r, _dip, stage, p) => {
      for (let k = 0; k < (stage >= 2 ? 8 : 4); k += 4) {
        const color = k ? gold : ice;
        const rx = p[k + 1] / r, ry = p[k + 2] / r, size = p[k + 3] / r;
        // A fixed observation window keeps the true period readable even on short orbits.
        const span = p[8] / r;
        const frequency = p[k ? 10 : 9];
        const centre = 1.94;
        for (let j = 0; j < 5; j++) {
          pen(c, color, j === 0 ? .9 : .16, j === 0 ? .043 : .065);
          for (let i = 0; i <= 192; i++) {
            const u = i / 192;
            const phase = p[k] - (1 - u) * frequency * tau;
            const offset = sin(phase) * (.31 - j * .049);
            c.lineTo((2 * u - 1) * span, centre + offset);
          }
          c.stroke();
        }
        for (let i = 0; i <= 64; i++) {
          const u = i / 64;
          const phase = p[k] - (1 - u) * frequency * tau;
          const x = (2 * u - 1) * span;
          const y = centre + sin(phase) * .31;
          plume(c, x, y, .23, .29, color, .36);
        }
        // Locate conjunctions analytically so narrow transits cannot flicker between samples.
        const turn = p[k] / tau;
        for (let n = Math.floor(turn); n >= turn - frequency; n--) {
          const u = 1 - (turn - n) / frequency;
          plume(c, (2 * u - 1) * span, centre, .083, .46, pearl, .98);
        }
        for (let i = 1; i < 41; i++) {
          const a = p[k] - i * .145;
          const x = sin(a) * rx, y = cos(a) * ry;
          const fade = (1 - i / 45) * (cos(a) > 0 ? 1 : .52);
          plume(c, x, y, .36 + rx * abs(cos(a)) * .2, size * 3, color, .44 * fade);
          pen(c, color, fade * .88, .036);
          c.arc(x, y, size, 0, tau);
          c.stroke();
        }
      }
    }),
  },
  analysis: {
    name: 'Transit shadowgram',
    summary: 'A moving cut through the stellar spectrum shows each planet carving a gap in the light.',
    draw: plate((c, _t, _x, _y, r, dip, stage, p) => {
      const extent = p[8] / r;
      const bins = 160;
      const dx = extent * 2 / bins;
      // Split above and below the equator to leave caliper beads and period tags clear.
      for (let j = 0; j < bins; j++) {
        const x = (j + .5) * dx - extent;
        let depth = 0;
        for (let k = 0; k < (stage >= 2 ? 8 : 4); k += 4) {
          const d = (x - sin(p[k]) * p[k + 1] / r) / (.21 + p[k + 3] / r);
          depth += Math.exp(-d * d) * (.44 + .35 * dip);
        }
        const absorption = Math.min(1, depth);
        const envelope = Math.min(1, abs(x) / 2.4, (extent - abs(x)) / 1.3);
        for (const sign of [-1, 1]) {
          const strength = .68 + .23 * cos(j * .31 + sign) + .09 * cos(j * 2.19);
          const edge = .48 + absorption * .69;
          const height = (.25 + strength * .61) * (1 - absorption * .85);
          c.fillStyle = sign < 0 ? ice : gold;
          c.globalAlpha = envelope * (.24 + strength * .26);
          c.fillRect(x - dx * .37, sign * edge, dx * .74, height * sign);
          c.globalAlpha = envelope * .9;
          c.fillRect(x - dx * .5, sign * edge, dx, sign * .052);
        }
      }
    }),
  },
};
