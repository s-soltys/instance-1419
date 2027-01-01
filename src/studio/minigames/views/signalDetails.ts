import type { OpticalDetail } from '../../../engine/minigames/types';
import { bloom, TAU } from '../../../engine/minigames/games/signal/optics';

const ice = '129,211,255';
const brass = '255,202,127';

// Coordinates arrive in the instrument's own drawing space, including any
// current plate rotation, zoom and clipping. Each exposure ends at restore().
export const signalDetails: Record<string, { name: string; summary: string; draw: OpticalDetail }> = {
  wave_shaper: {
    name: 'Phosphor persistence',
    summary: 'A scanning point leaves a fading exposure along your waveform. Its core warms as the traces agree.',
    draw(c, t, x, y, width, match = 0, steps = 0, xy) {
      if (!xy || !steps) return;
      c.save();
      c.beginPath();
      c.rect(x, 0, width, 2 * y);
      c.clip();
      const head = ((t * .32) % 1) * 1.2;
      for (let i = 0; i <= 56; i++) {
        const u = head - i / 280;
        if (u < 0 || u >= 1) continue;
        const k = Math.floor(u * steps) * 2;
        const py = xy[k + 1] + (xy[k + 3] - xy[k + 1]) * (u * steps % 1);
        const px = x + width * u;
        bloom(c, px, py, 11, 12, ice, .26 * (1 - i / 56) ** 2);
        if (!i) {
          bloom(c, px, py, 3, 29, brass, .3 + match * .55);
          bloom(c, px, py, 32, 4, brass, .56);
        }
      }
      c.restore();
    },
  },
  light_dispersion: {
    name: 'Diffracted wavefronts',
    summary: 'Thin bowed fronts radiate from the optic and open with the live spectrum.',
    draw(c, t, x, y, radius, angle = 0, spread = 0) {
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 4; i++) {
        const phase = (t * .21 + i / 4) % 1;
        const r = radius * (.15 + phase * .66);
        const span = r * Math.sin(spread);
        if (span < 1) continue;
        const light = c.createLinearGradient(0, -span, 0, span);
        light.addColorStop(0, '#84dbff00');
        light.addColorStop(.24, '#84dbff77');
        light.addColorStop(.56, '#f3ffff30');
        light.addColorStop(.8, '#ffce8f80');
        light.addColorStop(1, '#ffce8f00');
        c.strokeStyle = light;
        c.globalAlpha = Math.sin(Math.PI * phase);
        c.lineWidth = 1.2;
        c.beginPath();
        c.arc(0, 0, r, -spread, spread);
        c.stroke();
        bloom(c, r, 0, 12, span, ice, .12);
      }
      c.restore();
    },
  },
  spectral_prism: {
    name: 'Spectral halation',
    summary: 'Each spectral line exposes the glass at its shifted wavelength. Matching lines share a warm glint.',
    draw(c, t, x, y, h, nm = 0, matched = 0) {
      c.save();
      const tint = nm > 560 ? brass : ice;
      const cy = y + h * (.5 + .31 * Math.sin(t * 1.65 + nm * .035));
      bloom(c, x, y + h / 2, 15, h * .7, tint, .47);
      bloom(c, x, cy, matched ? 33 : 18, 3, matched ? brass : tint, matched ? .94 : .62);
      bloom(c, x, cy, 5, h * .34, tint, .54);
      c.restore();
    },
  },
  michelson_fringe: {
    name: 'Coherence envelope',
    summary: 'Two grazing reflections on the plate converge as the delay settles and visibility rises.',
    draw(c, t, x, y, r, visibility = 0, error = 0) {
      c.save();
      c.translate(x, y);
      c.rotate(-.63 + .04 * Math.sin(t * .56));
      for (const sign of [-1, 1]) {
        const dx = sign * r * .38 * Math.tanh(error * 5);
        const tint = sign > 0 ? ice : brass;
        const width = r * (.06 + .2 * (1 - visibility));
        for (const side of [-1, 1]) {
          const dy = side * Math.sqrt(r * r - dx * dx) * .76;
          bloom(c, dx, dy, width, r * .26, tint, .32);
          bloom(c, dx, dy, 2, r * .24, tint, .45);
        }
      }
      c.restore();
    },
  },
  polarization_filter: {
    name: 'Nicol striations',
    summary: 'Fine parallel reflections turn with the analyzer and catch the light along opposite edges.',
    draw(c, t, x, y, r, angle = 0, progress = 0) {
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      for (const side of [-1, 1]) {
        const tint = side > 0 ? ice : brass;
        for (let i = -10; i <= 10; i++) {
          const dy = i * .046 * r;
          const dx = Math.sqrt((r * .82) ** 2 - dy * dy);
          const light = .5 + .45 * Math.sin(t * .85 + angle * 4 + i * .46);
          bloom(c, side * dx, dy, r * (.13 + light * .08), 1.55, tint,
            (.29 + progress * .23) * light * (1 - (i / 11) ** 2));
        }
        bloom(c, side * r * .83, 0, r * .15, r * .41, tint, .18);
      }
      c.restore();
    },
  },
  lens_focus: {
    name: 'Split caustics',
    summary: 'Twin arcs on the active glass sharpen into one fine edge as focus improves.',
    draw(c, t, x, y, outer, inner = 0, blur = 0) {
      c.save();
      c.translate(x, y);
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = .85;
      for (const angle of [-.85, 2.45]) {
        c.save();
        c.rotate(angle);
        const mid = inner + (outer - inner) * .68;
        for (const side of [-1, 1]) {
          const r = mid + side * (outer - inner) * blur * .13;
          const tint = side > 0 ? brass : ice;
          const glint = .24 * Math.sin(t * .8);
          const light = c.createLinearGradient(0, -r * .45, 0, r * .45);
          light.addColorStop(0, 'rgba(' + tint + ',0)');
          light.addColorStop(.5 + glint, 'rgba(' + tint + ',.7)');
          light.addColorStop(1, 'rgba(' + tint + ',0)');
          c.strokeStyle = light;
          c.lineWidth = 1;
          c.beginPath();
          c.arc(0, 0, r, -.5, .5);
          c.stroke();
          bloom(c, r * Math.cos(glint), r * Math.sin(glint), 8, 29, tint, .3);
        }
        c.restore();
      }
      c.restore();
    },
  },
  gravity_slingshot: {
    name: 'Coronal streamers',
    summary: 'Curved filaments drift from each star. More massive wells sustain longer streamers.',
    draw(c, t, x, y, r, gm = 0, index = 0) {
      c.save();
      c.translate(x, y);
      c.rotate(index * 2.4 + t * .065);
      c.globalCompositeOperation = 'lighter';
      const reach = r * (1.7 + gm * 3);
      const light = c.createLinearGradient(r * .5, 0, reach, 0);
      light.addColorStop(0, '#ffbe6e00');
      light.addColorStop(.38, '#ffda965e');
      light.addColorStop(1, '#93d7ff00');
      c.strokeStyle = light;
      c.lineWidth = .85;
      for (let i = 0; i < 9; i++) {
        c.rotate(TAU / 9);
        const sway = .26 * Math.sin(t * .59 + i * 4.7);
        c.globalAlpha = .65 + .3 * Math.cos(i * 3.1 + t * .57);
        c.beginPath();
        for (let j = -2; j <= 2; j++) {
          c.moveTo(r * .53, j * r * .075);
          c.bezierCurveTo(r, r * sway, r * 1.25, j * r * .1, reach, r * (sway + j * .24));
        }
        c.stroke();
      }
      c.restore();
    },
  },
};
