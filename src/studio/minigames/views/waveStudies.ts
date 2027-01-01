import type { Study } from './studyTypes';

type Brush = CanvasRenderingContext2D;
const amber = '#ffc17a', ice = '#94dfff', mint = '#98ffd8';
const tau = Math.PI * 2;
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const match = (error: number, slop: number, span: number) => clamp(1 - (Math.abs(error) - slop) / span);

function line(c: Brush, x: number, y: number, u: number, v: number, color: string, width = 1) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(u, v);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

function arc(c: Brush, x: number, y: number, r: number, color: string, w = 1, from = 0, to = tau) {
  c.beginPath();
  c.arc(x, y, r, from, to);
  c.strokeStyle = color;
  c.lineWidth = w;
  c.stroke();
}

function label(c: Brush, text: string, x: number, y: number, color = '#d4e5e9') {
  c.fillStyle = color;
  c.font = '500 16px ui-monospace, monospace';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(text, x, y);
}

function light(c: Brush, x: number, y: number, r: number, color: string, core = false) {
  const bloom = c.createRadialGradient(x, y, 0, x, y, r);
  bloom.addColorStop(0, core ? '#fffdf5' : color + '88');
  bloom.addColorStop(.08, color + (core ? 'ed' : '67'));
  bloom.addColorStop(.32, color + '38');
  bloom.addColorStop(1, color + '00');
  c.fillStyle = bloom;
  c.fillRect(x - r, y - r, r * 2, r * 2);
  if (!core) return;
  for (let a = 0; a < Math.PI - .01; a += Math.PI / 3) {
    const dx = Math.cos(a) * r * .8, dy = Math.sin(a) * r * .8;
    line(c, x - dx, y - dy, x + dx, y + dy, '#ffffff87');
  }
}

function scale(c: Brush, left: number, right: number, y: number, steps: number) {
  for (let j = 0; j <= steps; j++) {
    const x = left + (right - left) * j / steps;
    line(c, x, y, x, y + (j % 5 === 0 ? 10 : 4), j % 5 === 0 ? ice : ice + '77');
  }
}

const wave: Study = {
  name: 'Carina · Null Finder',
  hint: 'Slide the pickup between the two sources until the trace goes flat.',
  draw({ c, x, t }) {
    const px = clamp(x, 135, 865);
    const mid = 572, pitch = 98;
    // Opposed sources cancel fully only when phase and distance attenuation agree.
    const u = (px - mid) / pitch;
    const gain = Math.hypot(Math.sin(u * tau), .33 * u);
    c.save();
    c.beginPath(); c.rect(66, 60, 868, 265); c.clip();
    for (const dir of [-1, 1]) {
      const sx = mid + dir * 266, color = dir < 0 ? amber : ice;
      for (let j = 0; j < 17; j++) {
        const r = (t * 54 + j * pitch + (dir > 0 ? pitch / 2 : 0)) % (17 * pitch);
        arc(c, sx, 197, r, color + '12', 21);
        arc(c, sx, 197, r, color + '42', 4);
        arc(c, sx, 197, r, color + 'bf');
      }
      light(c, sx, 197, 63, color, true);
    }
    const shade = c.createLinearGradient(0, 60, 0, 325);
    shade.addColorStop(0, '#020710f5'); shade.addColorStop(.33, '#02071000');
    shade.addColorStop(.67, '#02071000'); shade.addColorStop(1, '#020710f5');
    c.fillStyle = shade; c.fillRect(66, 60, 868, 265);
    c.restore();
    for (let j = -8; j <= 5; j++) {
      const nx = mid + j * pitch / 2;
      if (nx > 306 && nx < 838) line(c, nx, 286, nx, 300, ice + '98');
    }
    scale(c, 136, 864, 316, 80);
    arc(c, px, 197, 21, amber, 2);
    line(c, px, 147, px, 176, amber); line(c, px, 218, px, 337, amber);
    light(c, px, 317, 19, amber, true);
    line(c, 136, 384, 864, 384, ice + '50');
    c.beginPath();
    for (let i = 0; i <= 364; i++) c.lineTo(136 + i * 2, 384 + 34 * gain * Math.sin(i * .135 - t * 3.45));
    c.strokeStyle = gain < .2 ? mint : ice; c.lineWidth = 2; c.stroke();
    return match(gain, .18, 1.5);
  },
};

const dispersion: Study = {
  name: 'Three-line Collector',
  hint: 'Move the three slits together. Catch one beam in each slit.',
  draw({ c, x, y, t }) {
    const px = clamp(x, 365, 878), py = clamp(y, 165, 335);
    const bank = [amber, '#9dfbd8', '#abaaff'];
    const gap = 86;
    line(c, 102, 194, 238, 241, ice + '35', 9);
    line(c, 102, 194, 238, 241, '#fffefa', 2);
    light(c, 102, 194, 44, ice, true);
    c.save(); c.translate(238, 241); c.rotate(.31);
    for (let j = -8; j <= 8; j++) {
      const h = Math.sqrt(100 - j * j) * 7;
      line(c, 3 * j, -h, 3 * j, j === 0 ? h + 18 : h, j % 4 === 0 ? amber : ice + '74');
    }
    c.restore();
    scale(c, 375, 920, 426, 65);
    for (let j = -36; j <= 36; j++) {
      const hue = 34 + 228 * (j + 36) / 72;
      line(c, 238, 241, 922, 241 + (j * gap / 36 + 38) * 684 / 490, `hsla(${hue}, 84%, 73%, .056)`, 3);
    }
    line(c, 922, 137, 922, 430, ice + '75');
    c.fillStyle = '#091b2cb8'; c.fillRect(px - 10, py - 115, 20, 230);
    line(c, px - 10, py - 115, px - 10, py + 115, ice);
    line(c, px + 10, py - 115, px + 10, py + 115, ice + '70');
    let err = 0;
    for (let i = -1; i <= 1; i++) {
      const color = bank[i + 1], dest = py + gap * i;
      const hit = 241 + (px - 238) * (i * gap + 38) / 490;
      const delta = Math.abs(hit - dest);
      err = Math.max(err, delta);
      for (let j = -6; j <= 6; j++)
        line(c, 238, 241, px, hit + j * .9, color + (j === 0 ? 'ff' : '22'), 2);
      const f = (t * .32 + i * .29 + 1) % 1;
      light(c, 238 + (px - 238) * f, 241 + (hit - 241) * f, 12, color);
      light(c, px, hit, 19, color, true);
      for (const dir of [-1, 1]) line(c, px - 18, dest + dir * 12, px + 18, dest + dir * 12, delta <= 12 ? mint : color, 3);
      const terminal = 241 + (i * gap + 38) * 684 / 490;
      line(c, px, hit, 922, terminal, color + (delta <= 12 ? 'ff' : '67'));
      if (delta <= 12) light(c, 922, terminal, 26, color, true);
      else arc(c, 922, terminal, 6, color);
    }
    light(c, 238, 241, 53, ice, true);
    return match(err, 11, 155);
  },
};

const reference = [0.09, .24, .38, .43, .69, .85];
const spectra = [
  [.17, .24, .38, .43, .69, .91],
  [.09, .24, .45, .55, .69, .85],
  reference,
];
function spectrum(c: Brush, x: number, y: number, lines: number[], bright: boolean) {
  const colors = ['#9e94ff', ice, '#8eeed0', '#b8e686', amber, '#ff926b'];
  const g = c.createLinearGradient(x, y, x + 250, y);
  colors.forEach((v, i) => g.addColorStop(i / 5, v + (bright ? '46' : '25')));
  c.fillStyle = g; c.fillRect(x, y - 38, 250, 76);
  lines.forEach((u, j) => {
    const px = x + 250 * u;
    line(c, px, y - 38, px, y + 38, colors[j] + '41', 11);
    line(c, px, y - 38, px, y + 38, colors[j], j === 3 ? 5 : 2);
    line(c, px, y - 38, px, y + 38, '#ffffff98');
    light(c, px, y, 21, colors[j]);
  });
  scale(c, x, x + 250, y + 39, 40);
}
const prism: Study = {
  name: 'M57 · Line Library',
  hint: 'Tap a lower plate to compare its six bright lines with the sample.',
  draw({ c, x, y, t, down, state }) {
    const pick = Math.round((x - 500) / 310) + 1;
    if (down && y >= 270 && y < 440 && pick >= 0 && pick < 3) state.selected = pick;
    const index = state.selected ?? -1;
    label(c, 'M57  /  SAMPLE', 500, 60, amber);
    spectrum(c, 375, 126, reference, true);
    for (let i = 0; i < 3; i++) {
      const cx = 190 + i * 310;
      const active = i === index;
      spectrum(c, cx - 125, 349, spectra[i], active);
      label(c, ['I', 'II', 'III'][i], cx, 427, active ? amber : ice);
      if (active) {
        spectra[i].forEach((v, j) => {
          const color = v === reference[j] ? mint : '#ff8754';
          line(c, cx - 125 + 250 * v, 307, 375 + 250 * v, 184, color + '98', 1.4);
          const f = (t * .64) % 1;
          light(c, cx - 125 + 250 * v + f * (500 - cx), 307 - f * 123, 10, color);
          line(c, 375 + 250 * v, 183, 375 + 250 * v, 165, color, 3);
        });
      }
    }
    return index < 0 ? 0 : spectra[index].filter((v, j) => reference[j] === v).length / reference.length;
  },
};

const fringe: Study = {
  name: 'Folded Delay Line',
  hint: 'Hold to extend the lower path. Release when the two pulses arrive together.',
  draw({ c, t, down, dt, state }) {
    state.phase = ((state.phase ?? 0) + (down ? dt * .34 : 0)) % 2;
    const depth = 22 + 143 * (1 - Math.abs(1 - state.phase));
    const delta = depth - 117;
    const left = 177, right = 757;
    line(c, 71, 250, left, 250, '#ffffff', 2);
    light(c, 71, 250, 31, amber, true);
    for (const dir of [-1, 1]) {
      const color = dir < 0 ? ice : amber;
      const d = dir < 0 ? 117 : depth;
      const rail = 250 + dir * d;
      const travel = right - left + d * 2;
      for (const x of [left, right]) {
        line(c, x, 250, x, rail, color, 1.5);
        line(c, x - 14, rail - dir * (x === left ? 14 : -14), x + 14, rail + dir * (x === left ? 14 : -14), color, 4);
        light(c, x, rail, 23, color);
      }
      line(c, left, rail, right, rail, color + '42', 9);
      line(c, left, rail, right, rail, color, 2);
      label(c, Math.round(travel) + '  μm', 467, rail + dir * 28, color);
      for (let j = 0; j < 5; j++) {
        const pos = (t * 165 + j * 220) % 1100;
        if (pos > travel + 118) continue;
        const px = left + clamp(pos - d, 0, right - left) + Math.max(0, pos - travel);
        const py = 250 + dir * clamp(Math.min(pos, travel - pos), 0, d);
        light(c, px, py, 23, color, true);
      }
    }
    const contrast = Math.exp(-delta * delta / 350);
    line(c, right, 250, 881, 250, ice + '70');
    light(c, 876, 250, 82, mint);
    for (let j = -7; j <= 7; j++) {
      const y = Math.sqrt(62 * 62 - (j * 8) ** 2);
      line(c, 876 + j * 8, 250 - y, 876 + j * 8, 250 + y, ice + (contrast > .8 ? 'fd' : '67'), 1 + 4 * contrast);
    }
    return match(delta, 8, 93);
  },
};

const polar: Study = {
  name: 'Horsehead · Three Windows',
  hint: 'Drag up or down on each window until the glare clears in all three.',
  draw({ c, x, y, down, state }) {
    let score = 0;
    for (let j = 0; j < 3; j++) {
      const cx = 203 + 297 * j;
      const angle = [.28, .76, .61][j] * Math.PI;
      if (down && Math.abs(x - cx) <= 144) state[j] = clamp((y - 115) / 270);
      const a = (state[j] ?? .5) * Math.PI;
      const power = Math.sin(a - angle) ** 2;
      c.save();
      c.beginPath(); c.arc(cx, 247, 118, 0, tau); c.clip();
      light(c, cx, 247, 137, '#41628f');
      for (let i = 0; i < 48; i++) {
        const u = cx + 110 * Math.sin(i * 42), v = 247 + 116 * Math.cos(i * 6.85);
        light(c, u, v, 2 + i % 8, ice, true);
      }
      light(c, cx + 24 * Math.sin(j * 3), 246 + 40 * Math.sin(j * 2), 46, amber, true);
      c.translate(cx, 247);
      c.rotate(angle);
      c.globalAlpha = clamp(power * 4);
      for (let k = -24; k < 25; k++) {
        const h = 5 * k;
        c.beginPath(); c.moveTo(-124, h); c.bezierCurveTo(-70, h - 85, 15, h + 79, 124, h * 1.25);
        c.strokeStyle = k % 3 ? '#bddfff65' : '#f9f2d594'; c.lineWidth = 6; c.stroke();
      }
      c.restore();
      for (let k = 0; k < 72; k++) {
        const u = Math.cos(k * tau / 72), v = Math.sin(k * tau / 72);
        line(c, cx + 123 * u, 247 + 123 * v, cx + 130 * u, 247 + 130 * v, k % 6 ? ice + '50' : ice);
      }
      const dx = Math.cos(a) * 114, dy = Math.sin(a) * 114;
      arc(c, cx, 247, 118, power < .02 ? mint : amber);
      line(c, cx - dx, 247 - dy, cx + dx, 247 + dy, amber + 'a4');
      light(c, cx + dx, 247 + dy, 18, amber, true);
      label(c, Math.round(power * 100) + '%', cx, 415, power < .02 ? mint : amber);
      score += match(Math.sqrt(power), .12, .65);
    }
    return score / 3;
  },
};

const lens: Study = {
  name: 'Broken Einstein Ring',
  hint: 'Move the lens center until the four arcs join into one ring.',
  draw({ c, x, y, t }) {
    const dx = clamp(x - 626, -310, 310), dy = clamp(y - 292, -196, 196);
    const error = Math.hypot(dx, dy);
    const cx = 500 + dx * .12, cy = 250 + dy * .12;
    c.save();
    c.translate(cx, cy); c.rotate(-.43);
    for (let j = 0; j < 112; j++) {
      const a = j * 15.352, r = (j * 13) % 288;
      light(c, r * Math.cos(a), r * Math.sin(a) * .52, 2 + (j % 9), j % 3 ? ice : amber);
    }
    c.scale(1.7, .82); light(c, 0, 0, 98, amber); light(c, 0, 0, 46, '#ffdeae', true);
    c.restore();
    for (let j = 0; j < 4; j++) {
      const theta = j * tau / 4;
      const offset = (dx * Math.cos(theta) + dy * Math.sin(theta)) * .2;
      const size = 123 + offset;
      const half = tau / 8 - .45 * clamp(error / 250);
      for (let k = -9; k <= 9; k++) {
        const start = theta - half + .014 * Math.abs(k), end = theta + half - .014 * Math.abs(k);
        arc(c, cx, cy, size + k * 1.34, ice + (Math.abs(k) < 3 ? '93' : '1e'), 2, start, end);
      }
      arc(c, cx, cy, size, '#fffbea', 1.5, theta - half, theta + half);
      const phi = theta + Math.sin(t * .55 + j) * half;
      light(c, cx + size * Math.cos(phi), cy + size * Math.sin(phi), 25, ice);
    }
    const ux = clamp(x, 58, 942), uy = clamp(y, 58, 442);
    line(c, ux - 18, uy, ux + 18, uy, amber); line(c, ux, uy - 18, ux, uy + 18, amber);
    return match(error, 10, 350);
  },
};

const orbit: Study = {
  name: 'M51 · Flyby Corridor',
  hint: 'Slide the entry point up or down. Bend the flight path through the gold gate.',
  draw({ c, y, t }) {
    const start = clamp(y, 95, 205);
    const gate = 265;
    c.save();
    c.translate(470, 250); c.rotate(-.26); c.scale(1, .77);
    for (const dir of [-1, 1]) {
      for (let j = -4; j <= 4; j++) {
        c.beginPath();
        for (let k = 6; k < 150; k += 2) {
          const a = k * .035 + t * .045 + .088 * j;
          c.lineTo(k * dir * Math.cos(a), k * dir * Math.sin(a));
        }
        c.strokeStyle = Math.abs(j) < 3 ? '#6aa6cd1f' : '#f5bc8814'; c.lineWidth = 6; c.stroke();
      }
    }
    for (let j = 0; j < 425; j++) {
      const r = 9 + (j % 143);
      const a = r * .035 + t * .045 + Math.sin(j * 322.54) * .31 + (j % 2) * Math.PI;
      light(c, r * Math.cos(a), r * Math.sin(a), 5 + j % 12, j % 4 ? '#6498c6' : '#ffae69');
    }
    light(c, 0, 0, 96, amber); light(c, 0, 0, 47, amber, true);
    c.restore();
    for (let j = 0; j <= 22; j++) line(c, j % 5 ? 66 : 56, 95 + j * 5, 80, 95 + j * 5, ice);
    light(c, 90, start, 26, amber, true);
    line(c, 90, start, 900, start, ice + '46');
    for (const s of [-1, 1]) {
      line(c, 900, gate + s * 15, 900, gate + s * 75, amber, 1.5);
      light(c, 900, gate + s * 15, 19, amber, true);
    }
    let py = start, v = 0;
    const pulse = 90 + (t * 130) % 810;
    c.beginPath();
    for (let px = 90; px <= 900; px++) {
      const dy = 250 - py;
      v += 13 * dy / Math.pow((px - 470) ** 2 + dy * dy + 350, 1.5);
      py += v;
      c.lineTo(px, py);
      if (Math.floor(pulse) === px) light(c, px, py, 21, ice);
    }
    c.strokeStyle = ice; c.lineWidth = 2; c.stroke();
    light(c, 900, py, 13, ice, true);
    return match(py - gate, 13, 184);
  },
};

export const waveStudies: Record<string, Study> = {
  wave_shaper: wave, light_dispersion: dispersion, spectral_prism: prism,
  michelson_fringe: fringe, polarization_filter: polar, lens_focus: lens, gravity_slingshot: orbit,
};
