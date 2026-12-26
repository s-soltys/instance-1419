import { drawInclinedAstrometryRing, type CosmicPalette } from '../../render/OpticalDrawUtils';
import { drawLimbDarkenedStar, drawOpticalStar } from '../../render/StarPSFAtlas';
import { clamp } from '../../tactilePhysics';
import type { SpectralClass } from '../../types';
import { bloom, circle, MONO, rule, surface, TAU } from './optics';

export interface StarKnot {
  idx: number;
  angle: number;
  orbitFrac: number;
  pitchHz: number;
  spectral: SpectralClass;
  catchFlash: number;
  wrongFlash: number;
}

interface Scope {
  cx: number;
  cy: number;
  orbitRx: number;
  orbitRy: number;
  palette: CosmicPalette;
  angle: number;
  dir: number;
  twin: boolean;
  warning: number;
  surge: number;
  core: SpectralClass;
  catches: number;
  needed: number;
  time: number;
  target: StarKnot | null;
  diff: number;
  tolerance: number;
  knots: StarKnot[];
}

const glow = new Map<string, HTMLCanvasElement>();
function jet(rgb: string) {
  const cached = glow.get(rgb);
  if (cached) return cached;
  const [r, g, b] = rgb.split(',').map(Number);
  const texture = surface(512, 192, (p, i, u, v) => {
    const off = (v - .5) * 2 / (.06 + u);
    const spread = Math.max(0, 1 - off * off);
    const grain = .91 + .09 * Math.sin(u * 77 + Math.sin(off * 421 + u * 7) * 11);
    const light = spread ** 4 * (.5 + .4 * Math.exp(-120 * off * off));
    const falloff = Math.min(1, (1 - u) * 4) * (1 - u * .43);
    p[i] = r;
    p[i + 1] = g;
    p[i + 2] = b;
    p[i + 3] = 255 * light * grain * falloff;
  });
  if (texture) glow.set(rgb, texture);
  return texture;
}

/** All beam paths and time gates are drawn in the orbit plane, then projected together. */
function orbit(c: CanvasRenderingContext2D, a: Scope, inZone: boolean) {
  const r = a.orbitRx;
  const rgb = inZone ? a.palette.lockRgb : a.warning ? '255, 162, 85' : a.palette.accentRgb;
  c.save();
  c.scale(1, a.orbitRy / r);
  const knot = a.target;
  if (knot) {
    c.save();
    c.rotate(knot.angle);
    const t = a.tolerance, ring = r * knot.orbitFrac;
    c.lineWidth = inZone ? 3 : 1.8;
    c.strokeStyle = `rgb(${rgb})`;
    c.beginPath();
    c.arc(0, 0, ring, -t, t);
    c.stroke();
    c.lineWidth = 1.3;
    for (const sign of [-1, 1]) {
      const x = Math.cos(t), y = Math.sin(t) * sign;
      rule(c, x * (ring - 6), y * (ring - 6), x * (ring + 6), y * (ring + 6));
    }
    c.restore();
  }

  c.rotate(a.angle);
  c.globalCompositeOperation = 'lighter';
  // Dipole field lines r = L sin²(theta), projected with the same inclination as the jet.
  const path = a.palette.mode === 'warm' ? '151, 196, 255' : '142, 158, 255';
  c.strokeStyle = `rgba(${path}, .34)`;
  c.lineWidth = 1;
  c.beginPath();
  for (let j = 0; j < 5; j++) {
    const size = r * (.13 + j * .045);
    for (const side of [-1, 1]) {
      c.moveTo(0, 0);
      for (let i = 1; i <= 36; i++) {
        const angle = Math.PI * i / 36, s = Math.sin(angle), d = size * s * s;
        c.lineTo(d * Math.cos(angle), d * s * side);
      }
    }
  }
  c.stroke();
  const texture = jet(rgb);
  for (let side = 0; side < (a.twin ? 2 : 1); side++) {
    if (side) c.rotate(Math.PI);
    const length = r * 1.32, width = length * Math.tan(a.tolerance);
    if (texture) c.drawImage(texture, 0, -width, length, width * 2);
    c.lineWidth = 1.4;
    c.strokeStyle = '#fcfcff';
    rule(c, 0, 0, r * 1.015, 0);
    // Fading angular afterimage makes the direction readable before a crossing.
    for (let i = 0; i < 12; i++) {
      const t = -a.dir * i * .027;
      c.globalAlpha = .86 * (1 - i / 12);
      c.strokeStyle = `rgb(${rgb})`;
      c.lineWidth = 3 - i / 6;
      c.beginPath();
      c.arc(0, 0, r, t - .014, t + .014);
      c.stroke();
    }
    c.globalAlpha = 1;
    c.strokeStyle = '#fff6db';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(r - 6, 2 * a.dir);
    c.lineTo(r, 10 * a.dir);
    c.lineTo(r + 5, 2 * a.dir);
    c.stroke();
  }
  c.restore();
}

function knotReticle(c: CanvasRenderingContext2D, a: Scope, knot: StarKnot, inZone: boolean) {
  const target = a.target === knot;
  const x = Math.cos(knot.angle) * a.orbitRx * knot.orbitFrac;
  const y = Math.sin(knot.angle) * a.orbitRy * knot.orbitFrac;
  c.save();
  c.translate(x, y);
  // A premature tap must not hide the timing gate on the actual crossing.
  if (knot.wrongFlash > 0) {
    c.strokeStyle = `rgba(255, 120, 71, ${knot.wrongFlash})`;
    c.lineWidth = 2;
    circle(c, 0, 0, 20 + 20 * (1 - knot.wrongFlash));
    c.stroke();
  }
  if (target) {
    const close = clamp(1 - (a.diff - a.tolerance) / 1.15, 0, 1);
    const radius = 16 + Math.min(22, a.orbitRx * .095) * (1 - close);
    const rgb = inZone ? a.palette.lockRgb : a.palette.accentRgb;
    c.fillStyle = '#030817c4';
    circle(c, 0, 0, radius);
    c.fill();
    bloom(c, 0, 0, 55, 55, rgb, .21 + .25 * close);
    c.strokeStyle = inZone ? a.palette.lockHex : a.palette.accentHex;
    c.lineWidth = inZone ? 2.5 : 1.4;
    c.stroke();
    if (!inZone) {
      c.strokeStyle = '#fff9e898';
      c.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        const t = TAU * i / 4;
        c.beginPath();
        c.arc(0, 0, 16, t - .32, t + .32);
        c.stroke();
      }
    }
  }
  const locked = target ? inZone : knot.catchFlash > .08;
  drawOpticalStar(c, 0, 0, locked ? 14 : target ? 11 : 5, {
    spectralClass: locked ? 'LOCK' : target ? a.palette.mode === 'cold' ? 'O' : 'G' : knot.spectral,
    spikes: target || locked ? 6 : 4, alpha: target || locked ? 1 : .58, vibeMode: a.palette.mode,
    timeSec: a.time, scintPhase: knot.idx * 1.3,
  });
  c.restore();
}

export function drawPulsar(c: CanvasRenderingContext2D, a: Scope) {
  const r = a.orbitRx, ry = a.orbitRy;
  const inZone = !!a.target && a.diff <= a.tolerance;
  c.save();
  c.translate(a.cx, a.cy);
  drawInclinedAstrometryRing(c, 0, 0, r * .92, ry * .92, 0, a.palette.accentRgb,
    { backAlpha: .24, frontAlpha: .4, lineWidth: 1.1, ticks: 12 });
  drawInclinedAstrometryRing(c, 0, 0, r * .78, ry * .78, 0, a.palette.secondaryRgb,
    { backAlpha: .14, frontAlpha: .26, lineWidth: 1, ticks: 0, dashBack: [3, 5] });
  c.strokeStyle = '#bcdfff66';
  c.lineWidth = 1;
  c.beginPath();
  for (let i = 0; i < 120; i++) {
    const u = i * TAU / 120;
    const x = Math.cos(u), y = Math.sin(u);
    const d = i % 10 === 0 ? 9 : i % 5 === 0 ? 5 : 2;
    c.moveTo(x * r, y * ry);
    c.lineTo(x * (r + d), y * (ry + d));
  }
  c.stroke();
  orbit(c, a, inZone);
  for (const knot of a.knots) knotReticle(c, a, knot, inZone);

  bloom(c, 0, 0, r * .57, ry * .58, '112, 145, 255', .61);
  bloom(c, 0, 0, r * .9, r * .055, '180, 214, 255', .34);
  const core = clamp(r * .06, 10, 23);
  drawLimbDarkenedStar(c, 0, 0, core, a.core, .92);
  drawOpticalStar(c, 0, 0, core * 1.2, {
    spectralClass: inZone ? 'LOCK' : a.warning ? 'ALERT' : a.core,
    spikes: 6, alpha: .98, vibeMode: a.palette.mode,
  });
  for (let i = 0; i < a.needed; i++) {
    const t = -Math.PI / 2 + i * TAU / a.needed;
    c.strokeStyle = i < a.catches ? a.palette.lockHex : '#b5cee065';
    c.lineWidth = i < a.catches ? 2.6 : 1.2;
    c.beginPath();
    c.arc(0, 0, r * .37, t + .06, t + TAU / a.needed - .06);
    c.stroke();
  }
  if (a.warning > 0 || a.surge > 0) {
    const pulse = .5 + .25 * Math.sin(a.time * 17);
    bloom(c, 0, 0, r * .51, r * .51, '255, 115, 59', pulse);
    c.strokeStyle = '#ffae6f';
    c.lineWidth = 2;
    c.setLineDash([6, 4]);
    circle(c, 0, 0, r * .42);
    c.stroke();
  }
  c.restore();
}

export function pulsarReadout(c: CanvasRenderingContext2D, x: number, y: number, text: string, color: string, compact: boolean) {
  c.save();
  c.font = `600 ${compact ? 9 : 11}px ${MONO}`;
  c.fillStyle = color;
  c.textAlign = 'left';
  c.fillText(text, x, y);
  c.restore();
}
