import type { OpticalDetail } from '../../../engine/minigames/types';

type Brush = CanvasRenderingContext2D;
const { PI, sin, cos } = Math;
const ice = '#78ceff', amber = '#ffb867';

function plate(c: Brush, x: number, y: number) {
  c.save();
  c.translate(x, y);
  c.globalCompositeOperation = 'lighter';
  c.lineCap = 'round';
}

// Draw a feathered line of light in the local instrument plane.
function streak(c: Brush, x: number, y: number, length: number, height: number, color: string, alpha: number) {
  c.save();
  c.translate(x, y);
  c.scale(length, height);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, color);
  g.addColorStop(.33, color + '7a');
  g.addColorStop(1, color + '00');
  c.fillStyle = g;
  c.globalAlpha = alpha;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}

export const orbitDetails: Record<string, { name: string; summary: string; draw: OpticalDetail }> = {
  exoplanet_transit: {
    name: 'Chromosphere',
    summary: 'Fine loops of plasma lift off the stellar limb and dim with each dip in the light curve.',
    draw(c, t, x, y, r, dip = 0) {
      plate(c, x, y);
      for (let i = 0; i < 13; i++) {
        c.rotate(2.4);
        const size = r * (.038 + .095 * (.5 + .5 * cos(i * 19 + t * .46)));
        const sway = size * sin(i * 3 + t * .62) * .52;
        streak(c, 0, -r, size * 2.8, size * .72, amber, .43 * (1 - .5 * dip));
        for (let j = 1; j <= 6; j++) {
          const h = size * (.56 + .14 * j);
          c.strokeStyle = j === 4 ? '#ffdb91' : '#ff8244';
          c.globalAlpha = (.12 + .15 * (j === 4 ? 1 : 0)) * (1 - dip * .5);
          c.lineWidth = j === 2 ? 3 : .8;
          c.beginPath();
          c.moveTo(-size * .7, -r + 1);
          c.bezierCurveTo(sway - h, -r - h, sway + h, -r - h, size * .6, -r + 1);
          c.stroke();
        }
      }
      c.restore();
    },
  },
  binary_mass_scale: {
    name: 'Doppler wakes',
    summary: 'Each body leaves a tapered exposure along its orbit, shifting from blue to amber as it turns.',
    draw(c, t, x, y, r, phase = 0, inclination = 1) {
      plate(c, x, y);
      c.scale(1, inclination);
      for (let i = 0; i < 32; i++) {
        const f = i / 32, a = phase - f * 1.42;
        const blue = .5 + .5 * cos(a);
        for (let j = 0; j < 2; j++) {
          c.strokeStyle = j ? ice : amber;
          c.globalAlpha = (j ? blue : 1 - blue) * .38 * (1 - f);
          c.lineWidth = 2 + 9 * (1 - f);
          c.beginPath();
          c.arc(0, 0, r, a - .045, a);
          c.stroke();
        }
        const d = r + sin(i * 42 + t * .6) * (4 + f * 5);
        c.globalAlpha = .8 * (1 - f);
        c.fillStyle = '#d7eaff';
        c.fillRect(d * cos(a), d * sin(a), 1.3, 1.3);
      }
      c.restore();
    },
  },
  einstein_cross: {
    name: 'Counter-images',
    summary: 'Paired slivers of light stretch around the lens and contract as the source resolves.',
    draw(c, t, x, y, r, collapse = 0, tilt = 0) {
      plate(c, x, y);
      c.rotate(tilt);
      c.scale(1, .78);
      const size = r * (1.29 - .65 * collapse);
      for (let i = 0; i < 4; i++) {
        c.rotate(PI / 2);
        const a = .16 * sin(t * .45 + i % 2);
        const d = size * (i % 2 ? .54 : .69);
        for (let j = -11; j <= 11; j++) {
          const u = j / 11, angle = a + u * .43;
          c.globalAlpha = (1 - u * u) * .52 * (1 - collapse);
          c.strokeStyle = i % 2 ? amber : ice;
          c.lineWidth = 1 + (1 - u * u) * 2.6;
          c.beginPath();
          c.arc(0, 0, d, angle, angle + .04);
          c.stroke();
          c.lineWidth = .75;
          c.beginPath();
          c.arc(0, 0, d - 5 - 2 * cos(4 * u), angle, angle + .04);
          c.stroke();
        }
      }
      c.restore();
    },
  },
  pulsar_echo: {
    name: 'Jet knots',
    summary: 'A train of compressed blue-white pulses travels out along the sweeping beam.',
    draw(c, t, x, y, r, ry = r, angle = 0) {
      plate(c, x, y);
      c.scale(1, ry / r);
      c.rotate(angle);
      for (let i = 0; i < 4; i++) {
        const f = (t * .77 + i * .25) % 1;
        const d = r * (.1 + .83 * f), intensity = sin(PI * f);
        streak(c, d, 0, r * .16, 5 + f * 9, ice, intensity * .7);
        streak(c, d, 0, 3, 3 + f * r * .09, '#c6eeff', intensity * .82);
      }
      c.restore();
    },
  },
  constellation_recall: {
    name: 'Woven starlight',
    summary: 'The atlas develops a pair of fine luminous strands around each revealed link.',
    draw(c, t, x, y, r, count = 0, recalled = 0, points) {
      if (!points) return;
      plate(c, x, y);
      for (let i = 2; i < count * 2; i += 2) {
        const dx = points[i] - points[i - 2], dy = points[i + 1] - points[i - 1];
        const len = Math.hypot(dx, dy);
        c.save();
        c.translate(points[i - 2] - x, points[i - 1] - y);
        c.rotate(Math.atan2(dy, dx));
        const col = i < recalled * 2 ? amber : ice;
        const width = Math.min(len * .12, r * .065);
        streak(c, len * .5, 0, len * .52, width, col, .23);
        c.strokeStyle = col;
        for (const sign of [-1, 1]) {
          c.globalAlpha = .52;
          c.lineWidth = .9;
          const h = sign * width * (.72 + .26 * sin(t * 1.3 + i));
          c.beginPath();
          c.moveTo(0, 0);
          c.bezierCurveTo(len * .34, h, len * .66, -h, len, 0);
          c.stroke();
        }
        c.restore();
      }
      c.restore();
    },
  },
  blink_spotter: {
    name: 'Exposure spikes',
    summary: 'Each observed epoch blooms along a fixed diffraction axis as the comparator advances.',
    draw(c, t, x, y, r, epoch = 0, age = 0) {
      plate(c, x, y);
      c.rotate(-.27);
      const fade = Math.exp(-age * 4.5);
      const length = Math.min(94, r * .36) * (.8 + fade * .4);
      const col = epoch === 0 ? amber : epoch === 1 ? '#dbf0ff' : ice;
      streak(c, 0, 0, length, 8, col, .23 + fade * .25);
      streak(c, 0, 0, length * 1.25, 1.6, col, .68 + .08 * sin(t * 2));
      streak(c, 0, 0, 1.3, length * .82, col, .53);
      c.restore();
    },
  },
  radio_triangulation: {
    name: 'Correlation fringes',
    summary: 'Broad interference bands sharpen into a compact fringe pattern as the dishes converge.',
    draw(c, t, x, y, r, axis = 0, correlation = 0) {
      plate(c, x, y);
      c.rotate(axis);
      const gap = r * (.061 - .033 * correlation);
      const shift = (1 - correlation) * .65 * sin(t * 2);
      for (let i = -6; i <= 6; i++) {
        const f = (i + shift) / 7;
        streak(c, gap * (i + shift), 0, gap * .37, r * .24 * (1 - f * f),
          i === 0 ? amber : ice, (.23 + correlation * .33) * (1 - f * f));
      }
      c.restore();
    },
  },
};
