import type { InstrumentVariants } from './instrumentVariants';
import { bloom, TAU } from '../../../engine/minigames/games/signal/optics';
import { clipDisc, optic, tint, gold, ice, white, light } from './signalOptics';

const { sin, cos, sqrt, exp, PI } = Math;

export const fringe: InstrumentVariants = {
  field: optic('White light fringes', 'Two sets of colored fringes overlap across the mirror. Their separation follows the delay.',
    (c, _t, r, visibility, delay) => {
      clipDisc(c, r * .98);
      for (const sign of [-1, 1]) {
        const x = sign * r * .63 * Math.tanh(delay * 6);
        for (let j = 0; j < 19; j++) {
          const radius = r * sqrt((j + .5) / 7);
          c.beginPath();
          c.arc(x, 0, radius, 0, TAU);
          c.lineWidth = r * .028 / sqrt(radius / r);
          c.strokeStyle = tint(sign > 0 ? ice : gold, .15 + .15 * visibility);
          c.stroke();
          c.lineWidth = 1;
          c.strokeStyle = tint(white, .26);
          c.stroke();
        }
      }
    }),
  exposure: optic('Delay waterfall', 'Parallel traces sample a sweep through the delay. The bright ridge moves across the mirror as coherence returns.',
    (c, t, r, visibility, delay) => {
      clipDisc(c, r * .97);
      for (let k = -18; k <= 18; k++) {
        const y = k * r / 18;
        const x = r * (.63 * Math.tanh(delay * 6) + .27 * sin(k * .13 + t * .6));
        bloom(c, x, y, .43 * r, .078 * r, ice, .45);
        c.strokeStyle = tint(k % 5 ? ice : gold, .57);
        c.lineWidth = k % 5 ? 1 : 2;
        c.beginPath();
        for (let j = -80; j <= 80; j++) {
          const u = j / 80 - x / r;
          c.lineTo(j * r / 80, y - (.04 + .14 * visibility) * r * cos(37 * u) * exp(-12 * u * u));
        }
        c.stroke();
      }
    }),
  analysis: optic('Coherence packet', 'A central interferogram slides between two envelope curves. A narrow amber line marks the sampled delay.',
    (c, _t, r, visibility, delay) => {
      clipDisc(c, .97 * r);
      const x = r * Math.tanh(delay * 4) * .72;
      c.fillStyle = light(c, x, -r, x, r, gold);
      c.fillRect(x - 1, -r, 2, 2 * r);
      for (const sign of [-1, 1, 0]) {
        c.beginPath();
        for (let i = -200; i <= 200; i++) {
          const u = i / 200;
          c.lineTo(u * r, .69 * r * exp(-6 * u * u) * (sign || cos(51 * u + delay * 12)));
        }
        c.lineWidth = sign ? 1.5 : 2;
        c.strokeStyle = tint(sign ? gold : white, .74);
        c.stroke();
        if (!sign) {
          c.lineWidth = r * .044;
          c.strokeStyle = tint(ice, .33);
          c.stroke();
        }
      }
      bloom(c, x, 0, r * .19, r * .85, gold, .2 + visibility * .34);
    }),
};

// The angular transmission pattern is fixed in the analyzer's local coordinates.
// Build its 220 gradient strokes once, then rotate the image with the live lens.
let veilPlate: HTMLCanvasElement | undefined;
function polarizerVeil() {
  if (veilPlate) return veilPlate;
  const canvas = document.createElement('canvas');
  const r = 320;
  canvas.width = canvas.height = 2 * r;
  const c = canvas.getContext('2d')!;
  c.translate(r, r);
  c.globalCompositeOperation = 'lighter';
  c.lineWidth = r * .022;
  for (let j = 0; j < 220; j++) {
    const a = j * TAU / 220;
    const x = r * cos(a), y = r * sin(a);
    c.strokeStyle = light(c, 0, 0, x * 1.45, y * 1.45, sin(2 * a) > 0 ? ice : gold);
    c.globalAlpha = .4 * sin(2 * a) ** 2 * (.82 + .18 * sin(j * .76));
    c.beginPath();
    c.moveTo(.12 * x, .12 * y);
    c.lineTo(x, y);
    c.stroke();
  }
  return veilPlate = canvas;
}

export const polarizer: InstrumentVariants = {
  field: optic('Birefringent veil', 'A pair of luminous fans turns with the analyzer, divided by a dark extinction cross.',
    (c, t, r, angle, progress) => {
      clipDisc(c, r * .93);
      c.rotate(angle);
      const veil = polarizerVeil();
      c.globalAlpha = (1 - progress * .45) * (.93 + .07 * sin(t));
      c.drawImage(veil, -r, -r, 2 * r, 2 * r);
    }),
  exposure: optic('Twin light sheets', 'Interleaved blue and amber sheets sweep through the analyzer along its transmission axis.',
    (c, t, r, angle) => {
      clipDisc(c, r * .93);
      c.rotate(angle);
      for (let k = -24; k <= 24; k++) {
        const y = r * k / 24;
        const sign = k % 2 ? 1 : -1;
        const x = r * cos(t * 1.2 + k * .13) * .63 * sign;
        const color = sign > 0 ? ice : gold;
        c.fillStyle = light(c, x - r, y, x + r, y, color);
        c.globalAlpha = .45;
        c.fillRect(x - r, y, 2 * r, .018 * r);
        c.globalAlpha = 1;
        bloom(c, x, y, r * .23, .052 * r, color, .44);
      }
    }),
  analysis: optic('Transmission lobes', 'Two orthogonal transmission curves trace the squared projections of polarized light as the analyzer turns.',
    (c, _t, r, angle) => {
      clipDisc(c, r * .93);
      c.rotate(angle);
      for (const color of [ice, gold]) {
        c.rotate(PI / 2);
        for (let k = 1; k <= 8; k++) {
          c.beginPath();
          for (let j = 0; j <= 120; j++) {
            const a = j * TAU / 120;
            const d = .11 * k * r * cos(a) ** 2;
            c.lineTo(d * cos(a), d * sin(a));
          }
          c.strokeStyle = tint(color, k === 8 ? .84 : .36);
          c.lineWidth = k === 8 ? 2 : 1;
          c.stroke();
          if (k === 8) { c.fillStyle = tint(color, .14); c.fill(); }
        }
      }
    }),
};

// Each ring clips and rotates the same distorted source. Share the plate
// across rings, with a second spacing only for large desktop instruments.
const grids = new Map<number, HTMLCanvasElement>();
function sourceGrid(outer: number) {
  const scale = Math.max(1, Math.min(2, Math.ceil(outer / 320)));
  const cached = grids.get(scale);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  const radius = 320 * scale;
  canvas.width = canvas.height = radius * 2;
  const c = canvas.getContext('2d')!;
  c.translate(radius, radius);
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 2; i++) {
    c.rotate(PI / 2);
    c.strokeStyle = tint(i ? gold : ice, 1);
    const step = scale * 14;
    for (let j = -Math.floor(radius / step); j <= radius / step; j++) {
      c.lineWidth = j % 4 ? 1.35 : 2.2;
      c.beginPath();
      for (let x = -radius; x <= radius; x += 2) {
        const y = j * step;
        const lensing = 1 + 1.6 / (1 + (x * x + y * y) / 1800);
        c.lineTo(x * lensing, y * lensing);
      }
      c.stroke();
    }
  }
  grids.set(scale, canvas);
  return canvas;
}

export const lens: InstrumentVariants = {
  field: optic('Lensed spiral', 'A two-armed galaxy winds through all the moving shells. Fine filaments brighten as the calipers bring it into focus.',
    (c, _t, outer, inner, blur) => {
      for (let j = 0; j < 46; j++) {
        const seed = j * 12.723;
        const offset = (j % 2) * PI + .25 * sin(seed) + .1 * sin(7 * seed);
        c.beginPath();
        for (let k = 0; k <= 58; k++) {
          const d = inner + (outer - inner) * k / 58;
          const a = 1.65 * Math.log(1 + d * .066) + offset + .03 * sin(.21 * d + seed);
          c.lineTo(d * cos(a), d * sin(a));
        }
        c.lineWidth = 1 + 3 * blur;
        c.strokeStyle = tint(j % 3 ? ice : gold, .042 + .12 * (1 - blur));
        c.stroke();
      }
    }),
  exposure: optic('Tracking arcs', 'Starlight draws broken arcs about the optical axis. The trails contract into bright pinpoints at focus.',
    (c, t, outer, inner, blur) => {
      for (let j = 0; j < 38; j++) {
        const d = inner + (outer - inner) * (j + .5) / 38;
        const a = j * 2.4 + sin(j * 7.3) + t * .042;
        const color = j % 4 ? ice : gold;
        c.beginPath();
        c.arc(0, 0, d, a - (.05 + blur * .86) * (.8 + .35 * sin(j * 36)), a);
        c.lineWidth = j % 5 ? .9 : 2;
        c.strokeStyle = tint(color, .19 + .2 * (j % 3) / 2);
        c.stroke();
        bloom(c, d * cos(a), d * sin(a), 4, 4, color, .68);
      }
    }),
  analysis: optic('Bent source grid', 'A warped coordinate grid crosses each independently rotating ring. Misaligned shells interrupt the lines.',
    (c, _t, outer, _inner, blur) => {
      const grid = sourceGrid(outer);
      c.globalAlpha = .79 - .1 * blur;
      const span = Math.max(outer * 2, grid.width);
      c.drawImage(grid, -span / 2, -span / 2, span, span);
    }),
};

export const slingshot: InstrumentVariants = {
  field: optic('Coronal mass flow', 'Fine streamers spiral out from each stellar limb. More massive wells sustain a broader wind.',
    (c, t, r, gm, index) => {
      const extent = r * (3 + gm * 5);
      bloom(c, 0, 0, extent, extent, gold, .32);
      for (let j = 0; j < 104; j++) {
        const a = j * TAU / 104 + index + t * .075;
        const length = extent * (.76 + .17 * sin(a * 5) + .11 * sin(31 * j));
        c.strokeStyle = light(c, .4 * r * cos(a), .4 * r * sin(a), length * cos(a), length * sin(a), j % 4 ? gold : ice);
        c.globalAlpha = .16 + .28 * sin(j * .76) ** 2;
        c.lineWidth = j % 3 ? 1 : 2;
        c.beginPath();
        for (let k = 0; k <= 16; k++) {
          const u = k / 16;
          const d = r + (length - r) * u;
          const angle = a - u * u * gm + .045 * sin(t + j + u * 5);
          c.lineTo(d * cos(angle), d * sin(angle));
        }
        c.stroke();
      }
    }),
  exposure: optic('Keplerian drift', 'Luminous dust orbits the well in a tilted disk. Inner trails outrun the outer lanes.',
    (c, t, r, gm, index) => {
      c.rotate(index % 2 ? .4 : -.36);
      c.scale(1, .52);
      bloom(c, 0, 0, r * 5, r * 3, ice, .28);
      for (let j = 0; j < 114; j++) {
        const u = j / 114;
        const d = 1.65 + 3.17 * u;
        const speed = 5 * sqrt(gm / d ** 3);
        const a = t * speed + j * 2.4 + sin(j);
        c.beginPath();
        c.arc(0, 0, d * r, a - speed * 1.5, a);
        c.lineWidth = 1 + .9 * cos(j);
        c.strokeStyle = tint(j % 4 ? ice : gold, .56 * sin(PI * u));
        c.stroke();
        bloom(c, d * r * cos(a), d * r * sin(a), 4, 6, white, .63 * sin(PI * u));
      }
    }),
  analysis: optic('Gravity vectors', 'Inward arrows measure the pull of each well. Light pulses accelerate toward the star along the same vectors.',
    (c, t, r, gm) => {
      // Equal steps in d³ give the flow a speed proportional to GM / d².
      for (let lane = 0; lane < 32; lane++) {
        const a = lane * TAU / 32;
        const ink = lane % 4 ? ice : gold;
        const phase = (t * gm * 1.45 + lane * .618) % 1;
        const d = 5.6 * Math.cbrt(1 - phase * .99);
        const intensity = sin(PI * phase) ** .65;
        c.save();
        c.rotate(a);
        const tail = r * (d + .9);
        c.strokeStyle = light(c, r, 0, tail, 0, ink);
        c.lineWidth = Math.max(1.3, r * .085);
        c.globalAlpha = .28 * intensity;
        c.beginPath();
        c.moveTo(r, 0);
        c.lineTo(tail, 0);
        c.stroke();
        c.globalAlpha = intensity;
        bloom(c, r * d, 0, r * .78, r * .13, ink, .78);
        c.restore();
      }
      const step = .65 * r;
      for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) {
        const d = Math.hypot(i, j);
        if (d < 2 || d > 7.5) continue;
        const length = step * Math.min(.84, 36 * gm / d ** 2);
        c.save();
        c.translate(i * step, j * step);
        c.rotate(Math.atan2(-j, -i));
        c.strokeStyle = tint(d < 4 ? gold : ice, .78 * Math.min(1, (7.5 - d) / 2));
        c.lineWidth = Math.max(1.55, r * .05);
        c.beginPath();
        c.moveTo(-length / 2, 0);
        c.lineTo(length / 2, 0);
        c.moveTo(length * .2, -length * .24);
        c.lineTo(length / 2, 0);
        c.lineTo(length * .2, length * .24);
        c.stroke();
        c.restore();
      }
    }),
};
