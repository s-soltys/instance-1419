import { drawFeatheredRadioLobe, drawOutwardRadarWavefronts } from '../../render/InstrumentSprites';
import { drawZeissBezel } from '../../render/OpticalBezelWidgets';
import { drawInclinedAstrometryRing, type CosmicPalette } from '../../render/OpticalDrawUtils';
import { drawOpticalStar } from '../../render/StarPSFAtlas';
import { lerp, type SpringActuator } from '../../tactilePhysics';
import { bloom, circle, lens, MONO, rule, TAU } from './optics';

export interface RadioDish {
  id: number;
  rimAngle: number;
  aimAngle: number;
  aimSpring: SpringActuator;
  wasLocked: boolean;
  servoEngaged: boolean;
  closeness: number;
}

export interface GhostDecoy {
  sx: number;
  sy: number;
  rejected: boolean;
  rejectFlash: number;
  illuminatedCount: number;
}

interface ArrayView {
  cx: number;
  cy: number;
  radius: number;
  compact: boolean;
  srcX: number;
  srcY: number;
  dishes: RadioDish[];
  ghosts: GhostDecoy[];
  palette: CosmicPalette;
  selected: number;
  active: number | null;
  time: number;
  shimmer: boolean;
  axis: number;
  boost: number;
  ringFrac: number;
}

function dish(c: CanvasRenderingContext2D, a: ArrayView, d: RadioDish) {
  const x = a.cx + a.radius * Math.cos(d.rimAngle), y = a.cy + a.radius * Math.sin(d.rimAngle);
  const selected = a.selected === d.id, locked = d.wasLocked;
  const r = a.compact ? 19 : 26;
  const col = locked ? a.palette.lockHex : a.palette.accentHex;
  const rgb = locked ? a.palette.lockRgb : a.palette.accentRgb;
  c.save();
  c.translate(x, y);
  bloom(c, 0, 0, r * 2.5, r * 2.5, rgb, a.active === d.id ? .5 : .24);
  circle(c, 0, 0, r);
  c.fillStyle = '#040b17f6';
  c.fill();
  c.strokeStyle = selected ? '#f0f7ff' : '#9ebddb82';
  c.lineWidth = selected ? 1.6 : 1;
  c.stroke();
  const t = d.rimAngle;
  const dist = r + (a.compact ? 11 : 16);
  c.font = `600 ${a.compact ? 10 : 12}px ${MONO}`;
  c.fillStyle = locked ? col : '#e8f4ff';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(locked ? '✓' : `0${d.id + 1}`, Math.cos(t) * dist, Math.sin(t) * dist);
  c.strokeStyle = col;
  c.lineWidth = 2.5;
  c.beginPath();
  const start = t - Math.PI / 2;
  c.arc(0, 0, r + 4, start, start + TAU * (locked ? 1 : d.closeness));
  c.stroke();

  // Mesh reflector and feed move together, leaving the mount on its fixed pivot.
  c.rotate(d.aimSpring.value);
  const scale = r / 26;
  c.scale(scale, scale);
  c.fillStyle = `rgba(${rgb},.16)`;
  c.beginPath();
  c.moveTo(-2, -17);
  c.quadraticCurveTo(-24, 0, -2, 17);
  c.quadraticCurveTo(5, 0, -2, -17);
  c.stroke();
  c.fill();
  c.lineWidth = .9;
  for (let i = -2; i <= 2; i++) {
    c.beginPath();
    c.moveTo(-2, -17);
    c.quadraticCurveTo(-11 + i * 5, 0, -2, 17);
    c.stroke();
  }
  c.strokeStyle = '#dbedffce';
  c.lineWidth = 1.2;
  for (const sign of [-1, 1]) rule(c, -2, sign * 15, 13, 0);
  rule(c, -13, 0, 14, 0);
  bloom(c, 13, 0, 16, 16, rgb, .64);
  c.fillStyle = col;
  circle(c, 13, 0, 3.2);
  c.fill();
  if (d.servoEngaged) {
    c.fillStyle = a.palette.lockHex;
    c.fillRect(-18, -4, 2, 8);
  }
  c.restore();
}

function beams(c: CanvasRenderingContext2D, a: ArrayView) {
  const r = a.radius;
  c.save();
  circle(c, a.cx, a.cy, r - 2);
  c.clip();
  for (const d of a.dishes) {
    const x = a.cx + r * Math.cos(d.rimAngle), y = a.cy + r * Math.sin(d.rimAngle);
    const locked = d.wasLocked;
    const theta = d.aimSpring.value;
    const width = lerp(.24, .085, d.closeness);
    const col = locked ? a.palette.lockHex : a.palette.accentHex;
    const len = r * 1.96;
    const attenuation = a.shimmer ? 1 - .16 * Math.sin(a.time * 4.2 + d.id) : 1;
    drawFeatheredRadioLobe(c, x, y, theta, len, width, col, (.24 + d.closeness * .12) * attenuation);
    drawOutwardRadarWavefronts(c, x, y, theta, len, width * .89, a.time, d.id * .29, col, d.closeness, locked);
    c.strokeStyle = col;
    c.lineWidth = locked || a.active === d.id ? 1.9 : 1.25;
    c.globalAlpha = locked ? .78 : .58;
    rule(c, x, y, x + Math.cos(theta) * len, y + Math.sin(theta) * len);
    c.globalAlpha = 1;
  }
  for (let i = 0; i < a.dishes.length; i++) {
    for (let j = i + 1; j < a.dishes.length; j++) {
      const d = a.dishes[i], e = a.dishes[j];
      const dx = a.cx + r * Math.cos(d.rimAngle), dy = a.cy + r * Math.sin(d.rimAngle);
      const ex = a.cx + r * Math.cos(e.rimAngle), ey = a.cy + r * Math.sin(e.rimAngle);
      const u = d.aimSpring.value, v = e.aimSpring.value;
      const det = Math.sin(v - u);
      if (Math.abs(det) < .08) continue;
      const dist = ((ex - dx) * Math.sin(v) - (ey - dy) * Math.cos(v)) / det;
      const ix = dx + dist * Math.cos(u), iy = dy + dist * Math.sin(u);
      if (Math.hypot(ix - a.cx, iy - a.cy) > r * .93) continue;
      const locked = d.wasLocked && e.wasLocked;
      bloom(c, ix, iy, 20, 20, locked ? a.palette.lockRgb : a.palette.accentRgb, .44);
      c.fillStyle = locked ? a.palette.lockHex : '#ebd6a9';
      circle(c, ix, iy, 2.1);
      c.fill();
    }
  }
  c.restore();
}

function source(c: CanvasRenderingContext2D, a: ArrayView) {
  const all = a.dishes.every(d => d.wasLocked);
  const col = all ? a.palette.lockHex : '#f6dfbd';
  c.save();
  c.translate(a.srcX, a.srcY);
  c.strokeStyle = col;
  c.lineWidth = 1.35;
  c.globalAlpha = (1 - a.ringFrac) * .75;
  circle(c, 0, 0, 14 + a.ringFrac * 51);
  c.stroke();
  c.globalAlpha = 1;
  c.rotate(a.axis);
  const strength = .42 + a.boost * .48;
  bloom(c, 0, 0, 83, 42, all ? a.palette.lockRgb : '251, 193, 128', strength);
  // Synchrotron isophotes taper in opposite directions from the hot core.
  c.lineWidth = 1;
  for (let i = 1; i < 5; i++) {
    c.globalAlpha = .85 - i * .13;
    c.beginPath();
    for (let j = 0; j <= 56; j++) {
      const t = TAU * j / 56;
      const radius = (8 + 5.2 * i) * (1 + .26 * Math.cos(2 * t + .18 * i) + .08 * Math.sin(3 * t + .32 * i));
      c.lineTo(radius * Math.cos(t), radius * Math.sin(t));
    }
    c.stroke();
  }
  c.globalAlpha = 1;
  drawOpticalStar(c, 0, 0, 15 + a.boost * 8, {
    spectralClass: all ? 'LOCK' : 'F', spikes: 6, alpha: 1, vibeMode: a.palette.mode, timeSec: a.time,
  });
  c.restore();
}

function decoys(c: CanvasRenderingContext2D, a: ArrayView) {
  for (const g of a.ghosts) {
    const x = a.cx + g.sx * a.radius, y = a.cy + g.sy * a.radius;
    const probed = g.illuminatedCount > 0;
    c.save();
    c.translate(x, y);
    c.strokeStyle = g.rejected ? '#ff7a6b' : '#ffbd83';
    c.globalAlpha = g.rejected ? .19 + g.rejectFlash * .7 : probed ? .83 : .48;
    c.lineWidth = 1.4;
    c.setLineDash([3, 3]);
    circle(c, 0, 0, probed && !g.rejected ? 14 : 10);
    c.stroke();
    c.setLineDash([]);
    if (g.rejected) {
      rule(c, -7, -7, 7, 7);
      rule(c, -7, 7, 7, -7);
    } else {
      bloom(c, 0, 0, 31, 31, a.palette.accentRgb, probed ? .7 : .22);
      circle(c, 0, 0, 2.4);
      c.fillStyle = '#ffe4b2';
      c.fill();
    }
    c.restore();
  }
}

export function radioArray(c: CanvasRenderingContext2D, a: ArrayView) {
  const { cx, cy, radius: r } = a;
  lens(c, cx, cy, r);
  drawInclinedAstrometryRing(c, cx, cy, r * .98, r * .36, -.22, a.palette.secondaryRgb,
    { backAlpha: .11, frontAlpha: .21, ticks: 8 });
  drawInclinedAstrometryRing(c, cx, cy, r * .61, r * .61, 0, a.palette.secondaryRgb,
    { backAlpha: .1, frontAlpha: .17, ticks: 8 });
  c.save();
  c.strokeStyle = `rgba(${a.palette.lockRgb}, .46)`;
  c.lineWidth = 1;
  c.setLineDash([2, 6]);
  for (let i = 0; i < a.dishes.length; i++) {
    for (let j = i + 1; j < a.dishes.length; j++) {
      const d = a.dishes[i], e = a.dishes[j];
      if (!d.wasLocked || !e.wasLocked) continue;
      rule(c, cx + r * Math.cos(d.rimAngle), cy + r * Math.sin(d.rimAngle),
        cx + r * Math.cos(e.rimAngle), cy + r * Math.sin(e.rimAngle));
    }
  }
  c.restore();
  beams(c, a);
  decoys(c, a);
  source(c, a);
  drawZeissBezel(c, cx, cy, r, '#c6e1f3', { tickCount: 144, majorEvery: 6, alpha: .56, innerRingOffset: 8 });
  for (const d of a.dishes) dish(c, a, d);
}
