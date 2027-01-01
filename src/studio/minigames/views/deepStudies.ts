import type { Study } from './studyTypes';

type Ink = CanvasRenderingContext2D;
const tau = 2 * Math.PI;
const gold = '#ffcb82', ice = '#a4e7fc', white = '#fff8e2', mint = '#92ffe2', faint = '#93c8e54a';
const { sin, cos, abs, hypot } = Math;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const frac = (n: number) => n - Math.floor(n);
const noise = (i: number) => frac(sin(53.139 * i + 21.878) * 31782.895);
const emulsion = Float32Array.from({ length: 2600 }, (_, i) => noise(i));

function label(c: Ink, s: string, x: number, y: number, color = ice) {
  c.fillStyle = color;
  c.font = '500 16px ui-monospace, monospace';
  c.textAlign = 'center';
  c.fillText(s, x, y);
}

function line(c: Ink, x: number, y: number, u: number, v: number, color = faint, width = 1) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath(); c.moveTo(x, y); c.lineTo(u, v); c.stroke();
}

function arc(c: Ink, x: number, y: number, r: number, color = faint, a = 0, b = tau, width = 1) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath(); c.arc(x, y, r, a, b); c.stroke();
}

function light(c: Ink, x: number, y: number, r: number, color: string) {
  const halo = c.createRadialGradient(x, y, 0, x, y, r);
  halo.addColorStop(0, color);
  halo.addColorStop(.24, color + '88');
  halo.addColorStop(1, color + '00');
  c.fillStyle = halo;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

function star(c: Ink, x: number, y: number, r: number, color = ice) {
  light(c, x, y, r * 3, color);
  line(c, x - r * 2, y, x + r * 2, y, color + 'af', 1.1);
  line(c, x, y - r * 2, x, y + r * 2, color + 'af', 1.1);
  light(c, x, y, r, white);
}

// Compressed log-spiral dust lanes. The same seed preserves a galaxy's
// identity across the two photographic plates and through an exposure.
function galaxy(c: Ink, x: number, y: number, r: number, id: number, detail = 1) {
  c.save();
  c.translate(x, y);
  c.rotate([-.56, .32, .91][id]);
  c.scale(r / 100, r / 100 * [.47, .83, .3][id]);
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha *= .36;
  light(c, 0, 0, 112, ice);
  const arms = [2, 3, 5][id];
  for (let i = 0; i < 1450 * detail; i++) {
    const d = 8 + frac(i * .618034) * 90;
    const a = i % arms * tau / arms + 3.6 * Math.log(1 + d * .07) + .36 * sin(i * 42);
    const scatter = 12 * sin(i * 95.1);
    c.fillStyle = i % 4 === 0 ? white : i % 5 === 0 ? gold : ice;
    c.fillRect(cos(a) * d + scatter, sin(a) * d + cos(i * 1.49) * 10, 2.7, 2.7);
  }
  c.globalAlpha *= 2.6;
  light(c, 0, 0, 44, gold);
  light(c, 0, 0, 17, white);
  c.restore();
}

function ticks(c: Ink, x: number, y: number, r: number, n: number) {
  for (let i = 0; i < n; i++) {
    const a = i / n * tau, end = r + (i % 5 ? 4 : 11);
    line(c, x + r * cos(a), y + r * sin(a), x + end * cos(a), y + end * sin(a), i % 5 ? faint : gold);
  }
}

export const deepStudies: Record<string, Study> = {
  coronagraph_mask: {
    name: 'Petal eclipse',
    hint: 'Turn the petal mask over the bright rays. Tap the planet when it appears.',
    draw({ c, x, y, down, t, state }) {
      const px = x - 500, py = y - 250;
      const hit = down && !state.pressed;
      state.pressed = Number(down);
      const planetX = 268 * cos(t * .13), planetY = 136 * sin(t * .13);
      const target = .27;
      if (hit && state.visible && hypot(px - planetX, py - planetY) < 33) state.found = 1;
      if (down && !state.found && hypot(px, py) > 24) state.angle = Math.atan2(py, px);
      const angle = state.angle ?? 0;
      const leak = sin((angle - target) * 5) ** 2;
      state.visible = Number(leak < .065);
      c.save();
      c.translate(500, 250);
      c.beginPath(); c.ellipse(0, 0, 268, 136, 0, 0, tau);
      c.strokeStyle = faint; c.stroke();
      light(c, 0, 0, 197, '#ed9440');
      for (let i = 0; i < 640; i++) {
        const a = i / 640 * tau + target;
        const beam = (.5 + .5 * cos((a - target) * 10)) ** 6;
        const r = 95 + (12 + 73 * beam) * (.72 + .19 * noise(i) + .09 * sin(i * .15 + t));
        line(c, 30 * cos(a), 30 * sin(a), r * cos(a), r * sin(a), beam > .35 ? '#ffdd9cbe' : '#ffc87636', 1.6);
      }
      c.rotate(angle);
      c.beginPath();
      for (let i = 0; i <= 500; i++) {
        const a = i * tau / 500;
        const r = 94 + 82 * (.5 + .5 * cos(a * 10)) ** 4;
        c.lineTo(cos(a) * r, sin(a) * r);
      }
      c.fillStyle = '#06111e'; c.fill();
      c.strokeStyle = gold; c.stroke();
      ticks(c, 0, 0, 70, 60);
      arc(c, 0, 0, 67, ice);
      arc(c, 0, 0, 48, gold, -1.6, -1.6 + tau * (1 - leak), 3);
      c.rotate(-angle);
      label(c, Math.round(100 * (1 - leak)) + '%', 0, 6, gold);
      if (leak < .065 || state.found) {
        light(c, planetX, planetY, 24, mint);
        c.beginPath(); c.arc(planetX + 3, planetY - 2, 9, 0, tau);
        c.fillStyle = '#12243b'; c.fill();
        if (state.found) arc(c, planetX, planetY, 24, mint);
      }
      c.restore();
      return state.found ? 1 : .8 * (1 - leak);
    },
  },
  exposure_stacker: {
    name: 'Guide star drift',
    hint: 'Hold the crosshair on the drifting gold star to build a sharp exposure.',
    draw({ c, x, y, t, dt, down, state }) {
      const sx = 305 + 115 * sin(t * .54), sy = 243 + 84 * sin(t * .83 + .6);
      if (down) { state.x = x; state.y = y; }
      const dx = (state.x ?? 245) - sx, dy = (state.y ?? 210) - sy;
      const lock = clamp((45 - hypot(dx, dy)) / 22);
      const integration = state.integration = clamp((state.integration ?? 0) + dt * (down ? lock / 5 : 0));
      arc(c, 305, 243, 163);
      ticks(c, 305, 243, 168, 90);
      c.save();
      c.beginPath(); c.arc(305, 243, 163, 0, tau); c.clip();
      for (let i = 0; i < 95; i++) {
        const u = 305 + 156 * sin(i * 91) + (sx - 305) * .52;
        const v = 243 + 152 * cos(i * 73) + (sy - 243) * .52;
        star(c, u, v, 1 + i % 3);
      }
      star(c, sx, sy, 16, gold);
      const color = lock > .6 ? mint : ice;
      arc(c, sx + dx, sy + dy, 26, color, 0, tau, 2);
      for (const sign of [-1, 1]) {
        line(c, sx + dx + 12 * sign, sy + dy, sx + dx + 52 * sign, sy + dy, color);
        line(c, sx + dx, sy + dy + 12 * sign, sx + dx, sy + dy + 52 * sign, color);
      }
      c.restore();
      c.save();
      c.beginPath(); c.rect(540, 90, 328, 306); c.clip();
      c.fillStyle = '#061123a0'; c.fill();
      c.globalAlpha = .25 + .75 * integration;
      galaxy(c, 704, 243, 160, 0, .1 + integration * .9);
      c.globalAlpha = .6 * (1 - integration);
      c.fillStyle = ice;
      const offset = Math.floor(t * 4) * 337 % emulsion.length;
      for (let i = 0; i < emulsion.length; i += 2) {
        const index = (i + offset) % emulsion.length;
        c.fillRect(540 + emulsion[index] * 328, 90 + emulsion[index ^ 1] * 306, 1, 1);
      }
      c.restore();
      c.strokeStyle = faint; c.strokeRect(540, 90, 328, 306);
      line(c, 540, 405, 540 + integration * 328, 405, mint, 2);
      label(c, 'GUIDE', 305, 445, gold);
      label(c, 'EXPOSURE  ' + (5 * integration).toFixed(1) + ' s', 704, 445);
      return integration;
    },
  },
  cepheid_ladder: {
    name: 'Fold the nights',
    hint: 'Slide the period ruler until the three cycles form one pulse curve.',
    draw({ c, x, t, down, state }) {
      const u = state.u = down ? clamp((x - 126) / 748) : state.u ?? .16;
      const period = 6 + 6 * u;
      const pulse = (a: number) => sin(tau * a) + .28 * sin(tau * 2 * a - .78);
      const colors = [gold, ice, mint];
      const truePeriod = 10;
      const score = clamp(1 - Math.max(0, abs(truePeriod - period) - .08) * .45);
      for (let i = 0; i < 3; i++) {
        const sx = 144, sy = 130 + i * 87;
        star(c, sx, sy, 14 + 5 * pulse(t / 4 + i * period / truePeriod), colors[i]);
        label(c, '0' + (i + 1), sx - 52, sy + 5, colors[i]);
      }
      for (let i = 0; i <= 16; i++) line(c, 234 + i * 41, 90, 234 + i * 41, 333, faint);
      for (let i = 0; i < 5; i++) line(c, 234, 90 + i * 61, 890, 90 + i * 61, faint);
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 42; j++) {
          const day = i * 10 + j * 10 / 42;
          const ax = 234 + 656 * frac(day / period), ay = 227 - 96 * pulse(day / truePeriod);
          c.fillStyle = colors[i]; c.beginPath(); c.arc(ax, ay, 2.8, 0, tau); c.fill();
          if (j % 7 === 0) line(c, ax, ay - 8, ax, ay + 8, colors[i]);
        }
      }
      const cursor = 126 + 748 * u;
      line(c, 126, 398, 874, 398, ice);
      for (let j = 0; j <= 60; j++) {
        const tx = 126 + j * 748 / 60;
        line(c, tx, 396, tx, j % 10 ? 390 : 380, j % 10 ? faint : white);
        if (!(j % 10)) label(c, (6 + j / 10) + ' d', tx, 433);
      }
      star(c, cursor, 398, 10, gold);
      label(c, period.toFixed(2) + ' d', cursor, 366, gold);
      return score;
    },
  },
  horizon_seam_stitcher: {
    name: 'Tie points',
    hint: 'Tap a galaxy, then its twin on the other plate. Tie all three pairs.',
    draw({ c, x, y, t, down, state }) {
      // The second plate reflects the first across a horizontal axis.
      const left = [[210, 135], [367, 217], [237, 343]];
      const right = left.map(([u, v]) => [u + 426, 480 - v]);
      const press = down && !state.pressed;
      state.pressed = Number(down);
      let count = 0;
      for (const [side, points] of [left, right].entries()) {
        const ox = 99 + side * 426;
        c.fillStyle = '#0b244240';
        c.fillRect(ox, 64, 374, 352);
        c.strokeStyle = faint;
        c.strokeRect(ox, 64, 374, 352);
        for (let j = 0; j <= 40; j++) {
          const ax = ox + j * 9.35, len = j % 4 ? 4 : 11;
          line(c, ax, 64, ax, 64 + len);
          line(c, ax, 416, ax, 416 - len);
        }
        for (const [i, [ax, ay]] of points.entries()) {
          if (press && hypot(x - ax, y - ay) < 60 && !state[i]) {
            if (state.pick === i && state.side !== side) {
              state[i] = 1;
              state.pick = -1;
            } else {
              state.pick = i;
              state.side = side;
            }
          }
          c.save();
          c.translate(ax, ay);
          c.scale(1, side ? -1 : 1);
          galaxy(c, 0, 0, 67, i);
          c.restore();
          if (state.pick === i && state.side === side) {
            for (let k = 0; k < 4; k++) arc(c, ax, ay, 66, gold, k * tau / 4, k * tau / 4 + .44, 2);
          }
        }
      }
      for (let i = 0; i < 3; i++) {
        if (!state[i]) continue;
        count++;
        const [u, v] = left[i], [a, b] = right[i];
        line(c, u, v, a, b, mint + 'ad', 1.4);
        const f = frac(t * .22 + i / 3);
        star(c, u + (a - u) * f, v + (b - v) * f, 5, mint);
      }
      label(c, 'SOUTH', 286, 446, gold);
      label(c, 'NORTH', 712, 446);
      return count / 3;
    },
  },
  multiband_loupe: {
    name: 'Absorption atlas',
    hint: 'Drag the line pair onto the same dark pair in the spectrum to reveal the gas.',
    draw({ c, x, down, state }) {
      const cursor = state.cursor = down ? Math.min(780, Math.max(126, x)) : state.cursor ?? 348;
      const match = 1 - clamp((abs(cursor - 624) - 6) / 39);
      c.save();
      c.beginPath(); c.ellipse(500, 177, 334, 115, 0, 0, tau);
      c.clip();
      c.fillStyle = '#081624'; c.fill();
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 580; i++) {
        const ax = 500 + 337 * sin(i * 27.01), ay = 177 + 117 * cos(i * 77.3);
        c.fillStyle = i % 4 === 0 ? white : '#90c4eeaa';
        c.fillRect(ax, ay, 1 + i % 2, 1);
      }
      for (let i = 0; i < 32; i++) {
        const ax = 204 + i * 19;
        const ay = 177 + 50 * sin(i / 5 + .27 * sin(i)) + 12 * cos(i);
        c.globalAlpha = .12 + .22 * match;
        light(c, ax, ay, 78, i % 3 ? '#80503d' : '#636e9b');
        c.globalAlpha = .06 + .57 * match;
        light(c, ax, ay, 34, '#d83d26');
        light(c, ax, ay - 17, 26, gold);
      }
      c.globalAlpha = 1;
      for (let i = 0; i < 12; i++) star(c, 282 + i * 41, 177 + 64 * sin(i * 7), 3 + i % 5);
      c.restore();
      c.strokeStyle = ice; c.beginPath(); c.ellipse(500, 177, 334, 115, 0, 0, tau); c.stroke();
      const band = c.createLinearGradient(94, 0, 906, 0);
      for (const [i, color] of ['#5450ac', '#3885d3', '#39b6bd', '#f3c265', '#e4624a', '#8e243e'].entries()) {
        band.addColorStop(i / 5, color);
      }
      c.fillStyle = band; c.fillRect(94, 349, 812, 53);
      for (let i = 0; i < 812; i++) {
        c.fillStyle = '#030c2033';
        c.fillRect(94 + i, 349, 1, 53 * emulsion[i]);
      }
      for (const u of [154, 212, 333, 359, 455, 574, 624, 713, 829, 872]) {
        c.fillStyle = '#0b0c1ccc';
        c.fillRect(u - 4, 349, 8, 53);
      }
      const col = match === 1 ? mint : white;
      for (const u of [cursor, cursor + 89]) {
        c.strokeStyle = col; c.lineWidth = 2; c.strokeRect(u - 9, 339, 18, 74);
        line(c, u, 339, u, 325, col);
      }
      line(c, cursor, 325, cursor + 89, 325, col);
      label(c, 'BLUE', 119, 441);
      label(c, 'RED', 884, 441, gold);
      return match;
    },
  },
  parallax_depth: {
    name: 'Two sight lines',
    hint: 'Drag each gold sight along its rail until both rays meet at the bright star.',
    draw({ c, x, y, down, state }) {
      const tx = 537, ty = 126;
      for (let i = 0; i < 8; i++) {
        const d = 48 + i * 49;
        c.beginPath(); c.ellipse(500, 412, d, d * .88, 0, Math.PI, tau);
        c.strokeStyle = faint; c.stroke();
      }
      for (let j = 0; j <= 16; j++) {
        const a = Math.PI * j / 16;
        line(c, 500, 412, 500 + 391 * cos(a), 412 - 344 * sin(a));
      }
      star(c, tx, ty, 15, white);
      label(c, 'TARGET', tx, ty - 37, white);
      line(c, 142, 412, 858, 412, ice);
      label(c, '2 AU', 500, 443);
      if (down && !state.pressed) state.side = Number(x > 500);
      state.pressed = Number(down);
      let error = 0;
      for (const side of [0, 1]) {
        const u = 142 + side * 716, a = side ? 510 : 182;
        const desired = u + (tx - u) * (412 - 293) / (412 - ty);
        if (down && state.side === side) {
          const newX = y > 245 ? x : u + (x - u) * (412 - 293) / (412 - y);
          state[side] = a + 308 * clamp((newX - a) / 308);
        }
        const hx = state[side] ?? (side ? 615 : 260);
        const delta = abs(hx - desired);
        error += clamp((delta - 5) / 95);
        const tone = delta <= 5 ? mint : gold;
        const z = Math.min(2.94, 723 / abs(hx - u));
        line(c, u, 412, u + (hx - u) * z, 412 - 119 * z, tone + '38', 7);
        line(c, u, 412, u + (hx - u) * z, 412 - 119 * z, tone, 1.6);
        for (let i = 0; i <= 28; i++) {
          const k = a + i * 11;
          line(c, k, 286, k, i % 4 ? 300 : 308, faint);
        }
        line(c, a, 293, a + 308, 293, ice);
        arc(c, hx, 293, 18, tone, 0, tau, 2);
        light(c, hx, 293, 15, tone);
        star(c, u, 412, 9);
        label(c, side ? 'JUL' : 'JAN', u, 443);
      }
      return 1 - error / 2;
    },
  },
};
