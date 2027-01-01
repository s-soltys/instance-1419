import type { OpticalDetail } from '../../../engine/minigames/types';

const gold = '#ffcb82';
const ice = '#9decff';
const turn = Math.PI * 2;

function glint(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  const bloom = c.createRadialGradient(x, y, 0, x, y, r);
  bloom.addColorStop(0, color);
  bloom.addColorStop(.15, color + '88');
  bloom.addColorStop(.45, color + '26');
  bloom.addColorStop(1, color + '00');
  c.fillStyle = bloom;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
}

export const deepDetails: Record<string, { name: string; summary: string; draw: OpticalDetail }> = {
  coronagraph_mask: {
    name: 'Diamond limb',
    summary: 'The bright edge faces the star. As the stop covers it, scattered beads settle into a fine corona.',
    draw(c, t, x, y, r, dx = 0, dy = 0) {
      c.save();
      c.translate(x, y);
      c.globalCompositeOperation = 'lighter';
      const offset = Math.hypot(dx, dy) / r;
      const direction = Math.atan2(dy, dx);
      for (let i = 0; i < 68; i++) {
        const a = i * turn / 68;
        const facing = Math.pow((1 + Math.cos(a - direction)) / 2, 12);
        const intensity = .18 + Math.min(1, offset) * facing * .8;
        c.globalAlpha = intensity * (.7 + .28 * Math.sin(i * 43.1 + t * 1.6));
        const size = r * (.13 + .16 * Math.pow(Math.cos(i * 8.3), 8));
        glint(c, Math.cos(a) * (r + 1), Math.sin(a) * (r + 1), size, gold);
      }
      c.restore();
    },
  },
  exposure_stacker: {
    name: 'Photon accumulation',
    summary: 'Fine grain builds at fixed sites on the sensor while the shutter is open, resolving into a stable exposure.',
    draw(c, t, x, y, r, exposure = 0, shutter = 0) {
      if (shutter < .01) return;
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (let i = 1; i <= 235; i++) {
        const d = r * Math.sqrt(i / 236);
        const a = i * 2.4 + Math.sin(i * 17);
        const px = x + d * Math.cos(a);
        const py = y + d * Math.sin(a);
        const arrival = (t * .48 + i * .618) % 1;
        const flash = Math.exp(-arrival * 18) * (1 - exposure);
        c.globalAlpha = shutter * (.26 * exposure + .84 * flash);
        if (flash > .15) glint(c, px, py, 5, i % 3 ? ice : gold);
        c.fillStyle = i % 3 ? ice : gold;
        c.fillRect(px, py, 1.15, 1.15);
      }
      c.restore();
    },
  },
  cepheid_ladder: {
    name: 'Breathing photosphere',
    summary: 'Gold filaments rise with the measured pulse. Both halves of the photometer carry the same texture at their own scale.',
    draw(c, t, x, y, r, wave = 0) {
      c.save();
      c.translate(x, y);
      c.globalCompositeOperation = 'lighter';
      c.strokeStyle = gold;
      for (let i = 0; i < 94; i++) {
        const a = i * turn / 94;
        const plume = .5 + .32 * Math.sin(a * 7 + t * .6) + .18 * Math.sin(a * 19 - t);
        const reach = r * (.13 + plume * (.14 + .3 * wave));
        c.globalAlpha = (.18 + .4 * wave) * plume;
        c.lineWidth = Math.max(.7, r * .025);
        c.save();
        c.rotate(a);
        c.beginPath();
        c.moveTo(r * .96, 0);
        c.quadraticCurveTo(r + reach, r * .04, r + reach * .66, r * .13);
        c.stroke();
        c.restore();
      }
      c.restore();
    },
  },
  horizon_seam_stitcher: {
    name: 'Contact fringes',
    summary: 'Thin bands of reflected light move along the plate edge with rotation and merge as the two fields register.',
    draw(c, t, x, y, r, rotation = 0, correlation = 0) {
      c.save();
      c.translate(x, y);
      c.rotate(rotation + .04 * Math.sin(t * .7));
      c.globalCompositeOperation = 'lighter';
      const spread = 1 - correlation;
      for (const side of [-1, 1]) {
        c.rotate(Math.PI);
        for (let i = 0; i < 5; i++) {
          const inset = (.018 + i * .036 * spread) * r;
          const feather = c.createLinearGradient(-r * .7, 0, r * .7, 0);
          const ink = i % 2 ? ice : gold;
          feather.addColorStop(0, ink + '00');
          feather.addColorStop(.5 + side * .15, ink);
          feather.addColorStop(1, ink + '00');
          c.strokeStyle = feather;
          c.globalAlpha = (.58 - i * .09) * (i ? spread : 1);
          c.lineWidth = i ? 1 : 2;
          c.beginPath();
          c.ellipse(0, inset * .45, r * .99, r - inset * 1.45, 0, Math.PI, turn);
          c.stroke();
        }
      }
      c.restore();
    },
  },
  multiband_loupe: {
    name: 'Slitless spectrum',
    summary: 'Each source inside the loupe casts a short spectrum with emission lines that change with the selected band.',
    draw(c, _t, x, y, r, band = 0, wipe = 1) {
      c.save();
      c.translate(x, y);
      c.rotate(-.27);
      c.globalCompositeOperation = 'lighter';
      const color = band < 0 ? '#ff9665' : band > 0 ? ice : gold;
      const length = r * .63 * wipe;
      for (let i = 1; i < 50; i++) {
        const u = i / 50;
        const emission = i === 21 + band * 5 || i === 25 + band * 5 || i === 39 - band * 3;
        c.globalAlpha = Math.sin(u * Math.PI) * (emission ? .86 : .22);
        c.fillStyle = color;
        const half = emission ? 2.7 : 1.2;
        c.fillRect(4 + length * u, -half, length / 50, half * 2);
      }
      c.restore();
    },
  },
  parallax_depth: {
    name: 'Split diffraction',
    summary: 'Opposing amber and blue diffraction spikes follow the telescope baseline equally on every star, keeping distances hidden.',
    draw(c, _t, x, y, r, bx = 0, by = 0) {
      c.save();
      c.translate(x, y);
      c.rotate(Math.atan2(by, bx));
      c.globalCompositeOperation = 'lighter';
      const spread = Math.hypot(bx, by);
      c.globalAlpha = .34 + .34 * spread;
      for (const ink of [ice, gold]) {
        const reach = r * (2 + 2.5 * spread);
        const ray = c.createLinearGradient(0, 0, reach, 0);
        ray.addColorStop(0, ink);
        ray.addColorStop(1, ink + '00');
        c.fillStyle = ray;
        c.beginPath();
        c.moveTo(0, -1.65);
        c.lineTo(reach, 0);
        c.lineTo(0, 1.65);
        c.fill();
        c.rotate(Math.PI);
      }
      c.restore();
    },
  },
};
