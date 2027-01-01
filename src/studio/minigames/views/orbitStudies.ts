import type { Study } from './studyTypes';

type Ink = CanvasRenderingContext2D;
type Point = [number, number];
const { PI, sin, cos, abs, exp, hypot } = Math;
const tau = PI * 2;
const cyan = '#97e0f6', amber = '#efb86c', pearl = '#fff3d4', slate = '#5487a990';
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const fit = (error: number, tolerance: number) => clamp(1.05 - abs(error) / tolerance);

function trace(c: Ink, color: string, path: Point[], width = 1.2) {
  c.beginPath();
  path.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

function ring(c: Ink, x: number, y: number, rx: number, ry: number, color: string, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, tau);
  c.strokeStyle = color;
  c.lineWidth = 1;
  c.stroke();
}

function label(c: Ink, s: string, x: number, y: number, color = cyan) {
  c.font = '500 16px ui-monospace, monospace';
  c.textAlign = 'center';
  c.fillStyle = color;
  c.fillText(s, x, y);
}

function glow(c: Ink, x: number, y: number, r: number, color: string) {
  const halo = c.createRadialGradient(x, y, 0, x, y, r);
  halo.addColorStop(0, pearl);
  halo.addColorStop(.1, color);
  halo.addColorStop(.35, color + '54');
  halo.addColorStop(1, color + '00');
  c.fillStyle = halo;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

function star(c: Ink, x: number, y: number, r: number, color: string) {
  glow(c, x, y, r, color);
  for (const [dx, dy] of [[.62, .18], [.18, -.62]]) {
    trace(c, color + '99', [[x - dx * r, y - dy * r], [x + dx * r, y + dy * r]], 1);
  }
  c.fillStyle = pearl;
  c.beginPath();
  c.arc(x, y, Math.max(1.2, .12 * r), 0, tau);
  c.fill();
}

function tap(state: Record<string, number>, down: boolean) {
  const pressed = down && !state.held;
  state.held = Number(down);
  return pressed;
}

// Synthetic light curve from a limb-darkened star. The chord controls duration
// and depth together, so no independent sliders can fake a match.
function flux(u: number, impact: number) {
  const d = hypot(u, impact);
  return clamp((1.12 - d) / .24) * (.48 + .52 * Math.sqrt(Math.max(0, 1 - d * d)));
}

const transit: Study = {
  name: 'Chord photometer',
  hint: 'Slide the planet up or down until the amber dip matches the blue one.',
  draw({ c, y, t }) {
    const b = Math.max(-.99, Math.min(.99, (y - 250) / 152));
    const u = ((t * .38) % 2.64) - 1.32;
    const py = 250 + b * 152;
    const sun = c.createRadialGradient(264, 250, 6, 264, 250, 183);
    sun.addColorStop(0, '#fff1bb');
    sun.addColorStop(.68, '#ffb861');
    sun.addColorStop(.82, '#c56531');
    sun.addColorStop(.83, '#f0804e90');
    sun.addColorStop(1, '#e8601700');
    c.fillStyle = sun;
    c.fillRect(81, 67, 366, 366);
    c.save();
    c.beginPath(); c.arc(264, 250, 152, 0, tau); c.clip();
    for (let i = 0; i < 1800; i++) {
      const px = 264 + sin(i * 42.64) * 152, sy = 250 + cos(i * 8.29) * 152;
      c.fillStyle = i % 2 ? '#ffebbf33' : '#9a301328';
      c.fillRect(px, sy, 3 + sin(i), 2);
    }
    c.restore();
    ring(c, 264, 250, 159, 159, slate);
    trace(c, pearl, [[58, py], [467, py]]);
    c.fillStyle = '#091221';
    c.beginPath(); c.arc(264 + u * 152, py, 18, 0, tau); c.fill();
    ring(c, 264 + u * 152, py, 18, 18, amber);
    for (let i = 0; i < 9; i++) {
      trace(c, slate, [[512 + i * 53, 146], [512 + i * 53, 359]]);
      trace(c, slate, [[512, 146 + i * 26], [936, 146 + i * 26]]);
    }
    const play = 724 + u * 160;
    trace(c, pearl + '88', [[play, 129], [play, 365]]);
    for (const h of [.73, abs(b)]) {
      const path: Point[] = [];
      for (let i = -212; i <= 212; i += 2) path.push([724 + i, 166 + 170 * flux(i / 160, h)]);
      trace(c, h === .73 ? cyan : amber, path, 2.5);
    }
    star(c, play, 166 + 170 * flux(u, b), 13, amber);
    label(c, 'RELATIVE FLUX', 724, 109);
    label(c, 'IMPACT   ' + abs(b).toFixed(2) + ' R★', 724, 400, amber);
    return fit(abs(b) - .73, .64);
  },
};

const binary: Study = {
  name: 'Double-line spectrograph',
  hint: 'Slide both spectra sideways to bring the dark lines onto the gold ticks.',
  draw({ c, x, y, down, t, state }) {
    const tilt = -.51;
    for (let i = 0; i < 2; i++) {
      const sign = i ? -1 : 1, r = i ? 127 : 79;
      const col = i ? amber : cyan;
      const key = i ? 'red' : 'blue';
      if (down && x > 415 && (y > 250) === Boolean(i)) state[key] = clamp((x - 451) / 462);
      const ratio = state[key] ?? (i ? .25 : .76);
      const error = (ratio - (i ? .81 : .31)) * 144;
      const cy = i ? 329 : 156;
      const dx = cos(t * .44) * r * sign, dy = sin(t * .44) * r * sign * .58;
      ring(c, 209, 250, r, r * .58, slate, tilt);
      const sx = 209 + dx * cos(tilt) - dy * sin(tilt), sy = 250 + dy * cos(tilt) + dx * sin(tilt);
      trace(c, col + '59', [[sx, sy], [386, cy], [421, cy]]);
      star(c, sx, sy, i ? 46 : 72, col);
      for (let k = 0; k < 500; k++) {
        const f = .6 + .25 * sin(k / 150) + .09 * cos(k * 3);
        c.fillStyle = col; c.globalAlpha = f;
        c.fillRect(432 + k, cy - 39, 1.1, 78);
      }
      c.globalAlpha = 1;
      for (const d of [505, 546, 623, 635, 726, 757, 849]) {
        c.fillStyle = '#01081dea';
        c.fillRect(d + error - 3, cy - 39, 6, 78);
        trace(c, amber, [[d, cy - 55], [d, cy - 40]], 2);
      }
      trace(c, slate, [[450, cy + 56], [914, cy + 56]]);
      star(c, 451 + ratio * 462, cy + 56, 20, col);
      label(c, i ? 'B   ·   RECEDING' : 'A   ·   APPROACHING', 681, cy - 69, col);
    }
    return (fit((state.red ?? .25) - .81, .48) + fit((state.blue ?? .76) - .31, .48)) / 2;
  },
};

const lens: Study = {
  name: 'Four-image back projection',
  hint: 'Move the source across the left plate. Fit all four images to the crosses.',
  draw({ c, x, y, t }) {
    const dx = clamp((x - 137) / 246) * 2 - 1, dy = clamp((y - 127) / 246) * 2 - 1;
    for (const cx of [260, 740]) {
      ring(c, cx, 250, 176, 176, slate);
      for (let j = -4; j <= 4; j++) {
        for (const vertical of [false, true]) {
          const path: Point[] = [];
          for (let i = -144; i <= 144; i += 3) {
            const r = hypot(i, j * 32);
            if (r > 153) continue;
            const mag = cx === 260 ? 1 : 1 + .85 * exp(-r * r / 4800);
            path.push([cx + (vertical ? i : j * 32) * mag, 250 + (vertical ? j * 32 : i) * mag]);
          }
          trace(c, '#4788ad56', path);
        }
      }
    }
    glow(c, 740, 250, 66, amber);
    star(c, 260 + 123 * dx, 250 + 123 * dy, 38 + 4 * sin(t * 3), cyan);
    ring(c, 740, 250, 122, 102, amber + '94');
    for (let i = 0; i < 4; i++) {
      const a = i * PI / 2;
      const image = (p: number, q: number): Point => [
        740 + cos(a) * 122 + (i % 2 ? -38 : 20) * p,
        250 + sin(a) * 102 + (i % 2 ? 18 : -42) * q,
      ];
      const [tx, ty] = image(-.5, .42);
      const [sx, sy] = image(dx, dy);
      trace(c, amber, [[tx - 11, ty], [tx + 11, ty]], 2);
      trace(c, amber, [[tx, ty - 11], [tx, ty + 11]], 2);
      star(c, sx, sy, 29 + 4 * sin(t * 3 - i * .6), cyan);
    }
    label(c, 'SOURCE', 260, 57);
    label(c, 'LENS', 740, 57, amber);
    return fit(hypot(dx + .5, dy - .42), 1.42);
  },
};

const pulsar: Study = {
  name: 'Pulse gate',
  hint: 'Tap as each crest crosses the gold line. Catch four separate pulses.',
  draw({ c, t, state, down }) {
    const beat = t / 1.65;
    const pass = Math.round(beat);
    const delta = beat - pass;
    const gate = .15;
    if (tap(state, down) && state.last !== pass) {
      state.last = pass;
      state.error = delta;
      if (abs(delta) < gate) state.hits = Math.min(4, (state.hits || 0) + 1);
    }
    const phase = beat * PI;
    c.save();
    c.translate(239, 250);
    for (let k = 1; k < 8; k++) {
      const r = k * 23;
      ring(c, 0, 0, r, r, slate);
      for (const sign of [-1, 1]) ring(c, 0, sign * r * .42, r * .37, r * .55, '#97e0f640');
    }
    c.rotate(phase);
    for (const sign of [-1, 1]) {
      const cone = c.createLinearGradient(0, 0, sign * 180, 0);
      cone.addColorStop(0, '#d6faff');
      cone.addColorStop(1, '#8de8ff00');
      c.fillStyle = cone;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(sign * 180, 28); c.lineTo(sign * 180, -28); c.fill();
    }
    c.restore();
    star(c, 239, 250, 47 + 40 * exp(-delta * delta * 150), cyan);
    trace(c, amber, [[383, 250], [429, 250]], 2);
    for (let i = 0; i < 6; i++) {
      const path: Point[] = [];
      const y = 161 + i * 36;
      for (let px = 455; px <= 927; px += 2) {
        const d = (px - 691) / 154 + beat - i * .013;
        const u = d - Math.round(d);
        path.push([px, y - 59 * exp(-u * u * 150) + sin(u * 68 + i) * 2.2]);
      }
      trace(c, i === 0 ? cyan : '#78bee688', path, 1.8);
    }
    c.fillStyle = '#e5b77218';
    c.fillRect(691 - gate * 154, 85, 308 * gate, 275);
    trace(c, amber, [[691, 78], [691, 365]], 2);
    for (let i = 0; i < 4; i++) {
      ring(c, 625 + i * 44, 394, 10, 10, amber);
      if (i < state.hits) star(c, 625 + i * 44, 394, 23, amber);
    }
    label(c, state.last === pass ? abs(state.error) <= gate ? 'CAPTURED' : state.error < 0 ? 'EARLY' : 'LATE' : '1.65 s', 691, 60, amber);
    return (state.hits || 0) / 4;
  },
};

const figure: Point[] = [[-103, 51], [-72, -52], [30, -101], [86, 37], [9, 20]];
const distractors: Point[] = [[-108, 104], [-19, -128], [92, -98], [65, 98], [-82, -89], [-128, 10], [126, 16], [6, 70]];
const constellation: Study = {
  name: 'Rotated atlas',
  hint: 'Trace the same five stars on the rotated plate. Begin at the gold star.',
  draw({ c, x, y, down, t, state }) {
    const press = tap(state, down);
    for (const right of [false, true]) {
      const cx = right ? 723 : 277;
      const a = right ? 1.21 : 0;
      const pts: Point[] = figure.concat(right ? distractors : []).map(([u, v]) =>
        [cx + u * cos(a) - v * sin(a), 250 + u * sin(a) + v * cos(a)]);
      for (let r = 43; r <= 172; r += 43) ring(c, cx, 250, r, r, slate);
      for (let k = 0; k < 72; k++) {
        const angle = k * tau / 72;
        const r = k % 6 ? 176 : 183;
        trace(c, k === 0 ? amber : slate, [[cx + cos(angle) * 172, 250 + sin(angle) * 172],
          [cx + cos(angle) * r, 250 + sin(angle) * r]]);
      }
      let count = right ? state.count || 0 : 5;
      if (press && right && count < 5) {
        const hit = pts.findIndex(([u, v]) => hypot(u - x, v - y) < 27);
        if (hit === count) state.count = ++count;
        else if (hit >= 0) state.count = count = hit === count - 1 ? count - 1 : 0;
      }
      trace(c, amber, pts.slice(0, count), 2);
      if (right && count && count < 5 && hypot(x - cx, y - 250) < 176) {
        trace(c, '#f4c98580', [pts[count - 1], [x, y]]);
      }
      pts.forEach(([u, v], i) => {
        star(c, u, v, 18 + sin(t + i) * 2, i === 0 || (right && i < count) ? amber : cyan);
        if (!right) label(c, String(i + 1), u + 18, v - 16, pearl);
      });
    }
    label(c, 'ATLAS', 277, 58);
    label(c, 'PLATE   ' + (state.count || 0) + ' / 5', 723, 58, amber);
    return (state.count || 0) / 5;
  },
};

const blink: Study = {
  name: 'Epoch shutter',
  hint: 'Slide the shutter left and right. Tap the star that changes position.',
  draw({ c, x, y, t, down, state }) {
    const press = tap(state, down);
    if (press) state.drag = Number(y >= 370);
    if (down && state.drag) state.cut = clamp((x - 121) / 758);
    const cut = 121 + (state.cut ?? .5) * 758;
    c.fillStyle = '#a0daff0d'; c.fillRect(92, 83, cut - 92, 287);
    c.fillStyle = '#ffc2730e'; c.fillRect(cut, 83, 908 - cut, 287);
    const plates: Point[] = [[576, 238], [649, 184]];
    for (let k = 0; k < 65; k++) {
      const px = 117 + ((k * 211 + k * k * 3) % 760), py = 107 + ((k * 107) % 241);
      if (plates.some(([u, v]) => hypot(u - px, v - py) < 52)) continue;
      star(c, px, py, 7 + 11 * (.5 + .5 * sin(k * 217)), px < cut ? cyan : amber);
    }
    plates.forEach(([u, v], i) => {
      if ((u < cut) !== !i && !state.hit) return;
      star(c, u, v, 18, i ? amber : cyan);
      if (press && !state.drag && hypot(u - x, v - y) < 24) state.hit = 1;
    });
    if (state.hit) trace(c, pearl, plates, 2);
    trace(c, slate, [[121, 411], [879, 411]], 2);
    trace(c, pearl, [[cut, 79], [cut, 411]]);
    glow(c, cut, 411, 28 + sin(3 * t) * 4, cyan);
    ring(c, cut, 411, 16, 16, cyan);
    label(c, 'I   ·   EARLY', 193, 63);
    label(c, 'II   ·   LATE', 807, 63, amber);
    return state.hit || 0;
  },
};

// Isochrones mark stations' measured ranges from a common emission time.
const stations: Point[] = [[213, 147], [266, 360], [616, 318]];
const radio: Study = {
  name: 'Arrival-time map',
  hint: 'Move the source until all three timing marks sit on the gold line.',
  draw({ c, x, y, t }) {
    const sx = 99 + clamp((x - 99) / 563) * 563, sy = 69 + clamp((y - 69) / 362) * 362;
    c.save();
    c.beginPath(); c.rect(66, 54, 628, 392); c.clip();
    for (let i = 0; i <= 16; i++) {
      trace(c, '#86cae526', [[66 + i * 40, 54], [66 + i * 40, 446]]);
      trace(c, '#86cae526', [[66, 54 + i * 40], [694, 54 + i * 40]]);
    }
    ring(c, sx, sy, (t * 93) % 255, (t * 93) % 255, slate);
    const errors = stations.map(([u, v], i) => {
      const r = hypot(u - 458, v - 165);
      ring(c, u, v, r, r, '#efb86c91');
      trace(c, cyan, [[u, v], [sx, sy]]);
      star(c, u, v, 27, amber);
      label(c, 'ABC'[i], u, v - 22, pearl);
      return hypot(u - sx, v - sy) - r;
    });
    star(c, sx, sy, 36, cyan);
    c.restore();
    trace(c, amber, [[832, 98], [832, 402]]);
    let error = 0;
    errors.forEach((v, i) => {
      const cy = 145 + 103 * i;
      const dx = 90 * Math.tanh(v / 115);
      trace(c, slate, [[733, cy], [931, cy]]);
      star(c, 832 + dx, cy, 27, cyan);
      label(c, 'ABC'[i] + '  ' + Math.round(v) + ' ms', 832, cy - 25);
      error += abs(v);
    });
    return fit(error, 365);
  },
};

export const orbitStudies: Record<string, Study> = {
  exoplanet_transit: transit,
  binary_mass_scale: binary,
  einstein_cross: lens,
  pulsar_echo: pulsar,
  constellation_recall: constellation,
  blink_spotter: blink,
  radio_triangulation: radio,
};
