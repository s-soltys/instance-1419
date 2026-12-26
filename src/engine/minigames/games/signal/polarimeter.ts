import { getCosmicPlateImage } from '../../render/BackdropCachePipeline';
import { drawMachinedBezelHandle, drawZeissBezel } from '../../render/OpticalBezelWidgets';
import type { CosmicPalette } from '../../render/OpticalDrawUtils';
import { drawOpticalStar } from '../../render/StarPSFAtlas';
import type { CosmicPlateId, SpectralClass } from '../../types';
import { bloom, circle, lens, MONO, rule, surface, TAU } from './optics';

export interface GlarePlane {
  id: number;
  baseAngle: number;
  tintRgb: string;
  clearedAll: boolean;
}

export interface PolarKnot {
  id: number;
  planeIdx: number;
  angle: number;
  rFrac: number;
  spectralClass: SpectralClass;
  found: boolean;
}

interface Analyzer {
  cx: number;
  cy: number;
  lensR: number;
  compact: boolean;
  palette: CosmicPalette;
  plate: CosmicPlateId;
  pa: number;
  rotation: number;
  tolerance: number;
  planes: GlarePlane[];
  knots: PolarKnot[];
  whiskers: boolean;
  dragging: boolean;
  time: number;
}

// Grain noise seeded solely by the optical surface. An elongated spatial spectrum
// gives the scatter the combed look of dust, without repeated translucent bands.
function hash(x: number, y: number) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  let u = x - xi, v = y - yi;
  u *= u * (3 - 2 * u);
  v *= v * (3 - 2 * v);
  const a = hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u;
  const b = hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u;
  return a * (1 - v) + b * v;
}

const veils = new Map<string, HTMLCanvasElement>();
function veil(rgb: string) {
  const cached = veils.get(rgb);
  if (cached) return cached;
  const [red, green, blue] = rgb.split(',').map(Number);
  const img = surface(384, 512, (p, i, u, v) => {
    const edge = 1 - 4 * ((u - .5) ** 2 + (v - .5) ** 2);
    if (edge < 0) return;
    const seed = red * .17;
    const warp = v + .048 * noise(5 * u, 4 * v + seed) + .008 * noise(9 * u, 26 * v + seed);
    const cloud = noise(3 * u, 8 * warp + seed) * .52 + noise(7 * u, 31 * warp) * .28 +
      noise(15 * u, 100 * warp) * .13 + noise(30 * u, 241 * warp) * .07;
    const filament = Math.max(0, .45 - Math.abs(cloud - .59) * 7) * noise(u * 15, warp * 104);
    const density = Math.max(.05, cloud * cloud * 1.65 + filament - .07 + hash(i, 1) * .12);
    p[i] = red;
    p[i + 1] = green;
    p[i + 2] = blue;
    p[i + 3] = 235 * density * Math.min(1, edge * 4);
  });
  if (img) veils.set(rgb, img);
  return img;
}

function field(c: CanvasRenderingContext2D, a: Analyzer) {
  const r = a.lensR;
  const img = getCosmicPlateImage(a.plate);
  let best = 0;
  for (const plane of a.planes) {
    if (plane.clearedAll) continue;
    const error = a.pa - a.rotation - plane.baseAngle;
    best = Math.max(best, Math.cos(error) ** 12);
  }
  if (img) {
    const d = Math.min(img.naturalWidth, img.naturalHeight);
    c.globalAlpha = .29 + .41 * best;
    c.drawImage(img, (img.naturalWidth - d) / 2, (img.naturalHeight - d) / 2, d, d, -r, -r, 2 * r, 2 * r);
    c.globalAlpha = 1;
  }
  lens(c, 0, 0, r);
  for (const p of a.planes) {
    if (p.clearedAll) continue;
    const angle = p.baseAngle + a.rotation;
    const glare = Math.sin(angle - a.pa) ** 2;
    const layer = veil(p.tintRgb);
    c.save();
    c.rotate(angle);
    c.globalCompositeOperation = 'lighter';
    if (layer && glare > .005) {
      c.globalAlpha = glare * (a.planes.length === 1 ? .91 : .38);
      c.drawImage(layer, -r * 1.04, -r * 1.04, r * 2.08, r * 2.08);
    }
    // Aligned grains shorten as the incident polarized component falls away.
    c.strokeStyle = `rgb(${p.tintRgb})`;
    c.globalAlpha = Math.sqrt(glare) * .72;
    c.lineWidth = 1;
    c.beginPath();
    for (let k = -4; k <= 4; k++) {
      for (let j = -4; j <= 4; j++) {
        const u = k * .2 + (j % 2) * .08, v = j * .2;
        if (u * u + v * v > .80) continue;
        const half = (.5 + hash(j, k)) * (1 + r * glare * .03);
        const x = r * u, y = r * v;
        c.moveTo(x - half, y);
        c.lineTo(x + half, y);
      }
    }
    c.stroke();
    c.restore();
  }
}

function knots(c: CanvasRenderingContext2D, a: Analyzer) {
  const r = a.lensR;
  for (const knot of a.knots) {
    const plane = a.planes[knot.planeIdx];
    const d = a.pa - plane.baseAngle - a.rotation;
    const proximity = Math.cos(d) ** 20;
    const clear = Math.abs(Math.sin(d)) <= Math.sin(a.tolerance);
    if (!knot.found && !clear && proximity < .01) continue;
    const x = Math.cos(knot.angle) * knot.rFrac * r, y = Math.sin(knot.angle) * knot.rFrac * r;
    c.save();
    c.translate(x, y);
    const alpha = knot.found ? .5 : clear ? 1 : .6 * proximity;
    const rgb = knot.found ? a.palette.lockRgb : plane.tintRgb;
    // The polarized filaments emerge under each knot, transverse to the E-vector.
    c.save();
    c.rotate(plane.baseAngle + a.rotation + Math.PI / 2);
    c.strokeStyle = `rgba(${rgb}, ${alpha * .54})`;
    c.lineWidth = .85;
    c.beginPath();
    for (let n = -3; n <= 3; n++) {
      const offset = n * r * .12;
      c.moveTo(-2 * r, offset * 3);
      c.bezierCurveTo(-.65 * r, offset - r * .28, -.28 * r, r * .08, 0, offset * .07);
      c.bezierCurveTo(.28 * r, -r * .08, .74 * r, offset - r * .13, 2 * r, offset * 3);
    }
    c.stroke();
    c.restore();
    bloom(c, 0, 0, .35 * r, .31 * r, rgb, .36 * alpha);
    drawOpticalStar(c, 0, 0, knot.found ? 7 : clear ? 11 : 8, {
      spectralClass: knot.found ? 'LOCK' : knot.spectralClass, spikes: 6, alpha,
      vibeMode: a.palette.mode, timeSec: a.time, scintPhase: knot.id * 1.9,
    });
    if (clear || knot.found) {
      const rad = knot.found ? 10 : 21 + 2 * Math.sin(a.time * 4);
      c.strokeStyle = a.palette.lockHex;
      c.lineWidth = 1.6;
      for (let i = 0; i < 4; i++) {
        c.beginPath();
        c.arc(0, 0, rad, i * TAU / 4 + .25, (i + 1) * TAU / 4 - .25);
        c.stroke();
      }
    }
    c.restore();
  }
}

function analyzer(c: CanvasRenderingContext2D, a: Analyzer) {
  const r = a.lensR;
  const rim = r + (a.compact ? 8 : 13);
  c.save();
  drawZeissBezel(c, 0, 0, rim, '#c6e1f3', { tickCount: 180, majorEvery: 5, innerRingOffset: rim - r, alpha: .68 });
  c.font = `600 10px ${MONO}`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  if (!a.compact) {
    for (let deg = 0; deg < 360; deg += 30) {
      if (deg % 180 === 90) continue;
      const t = deg / 360 * TAU;
      c.fillStyle = '#d7e7f2a6';
      c.fillText(`${deg % 180}°`, (rim + 23) * Math.cos(t), (rim + 23) * Math.sin(t));
    }
  }
  let aligned = false;
  for (const p of a.planes) {
    const angle = p.baseAngle + a.rotation;
    const near = Math.cos(angle - a.pa) ** 8;
    const clear = Math.abs(Math.sin(angle - a.pa)) <= Math.sin(a.tolerance);
    aligned ||= clear && !p.clearedAll;
    c.strokeStyle = p.clearedAll || clear ? a.palette.lockHex : `rgb(${p.tintRgb})`;
    c.lineWidth = p.clearedAll ? 3 : clear ? 2 : 1.5;
    c.globalAlpha = p.clearedAll ? .75 : .3 + .7 * near;
    for (let i = 0; i < 2; i++) {
      const t = angle + i * Math.PI;
      const span = p.clearedAll ? .025 : a.tolerance;
      c.beginPath();
      c.arc(0, 0, r - 6, t - span, t + span);
      c.stroke();
    }
  }
  c.globalAlpha = 1;
  c.rotate(a.pa);
  c.lineWidth = 1;
  c.strokeStyle = '#fef6e970';
  c.setLineDash([2, 6]);
  rule(c, -r, 0, r, 0);
  c.setLineDash([]);
  if (a.whiskers) {
    for (let k = 0; k < 8; k++) {
      const x = Math.cos(k * TAU / 8) * r * .83, y = Math.sin(k * TAU / 8) * r * .83;
      rule(c, x - 5, y, x + 5, y);
    }
  }
  const col = aligned ? a.palette.lockHex : a.palette.accentHex;
  for (let side = 0; side < 2; side++) {
    c.rotate(Math.PI);
    bloom(c, rim - 4, 0, 45, 50, aligned ? a.palette.lockRgb : a.palette.accentRgb, .24);
    c.strokeStyle = col;
    c.lineWidth = 1.3;
    c.beginPath();
    c.arc(0, 0, rim + 3, -.11, .11);
    c.stroke();
    drawMachinedBezelHandle(c, rim - 4, 0, a.compact ? 8 : 11, col, { active: a.dragging, locked: aligned, orientation: 'vertical' });
  }
  c.restore();
}

export function polarimeter(c: CanvasRenderingContext2D, a: Analyzer) {
  c.save();
  c.translate(a.cx, a.cy);
  c.save();
  circle(c, 0, 0, a.lensR);
  c.clip();
  field(c, a);
  knots(c, a);
  c.restore();
  analyzer(c, a);
  c.restore();
}
