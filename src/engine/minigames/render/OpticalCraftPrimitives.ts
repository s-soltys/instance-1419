import { clamp } from '../tactilePhysics';
export {
  drawBlinkComparatorFrame,
  drawEquipotentialContours,
  drawLabelBacking,
  drawLyotSpiderMount,
  drawMachinedBezelHandle,
  drawOrganicDustCloud,
  drawParamStatusStrip,
  drawPullbackHintCue,
  drawTaperedEchoArc,
  drawZeissBezel,
} from './OpticalBezelWidgets';

const TAU = Math.PI * 2;

export interface SpiralGalaxyOpts {
  radius: number;
  tilt?: number;
  inclination?: number;
  chirality?: 1 | -1;
  tintHex?: string;
  coreHex?: string;
  armCount?: 2 | 3;
  alpha?: number;
  highlightColor?: string | null;
}

export function drawFeatheredGalaxy(c2d: CanvasRenderingContext2D, x: number, y: number, opts: SpiralGalaxyOpts): void {
  const r = Math.max(8, opts.radius);
  const incl = clamp(opts.inclination ?? 0.62, 0.25, 1.0);
  const dir = opts.chirality ?? 1;
  const arms = opts.armCount ?? 2;
  const alpha = clamp(opts.alpha ?? 1, 0, 1);
  const tint = opts.tintHex ?? '#9ecaff';
  const core = opts.coreHex ?? '#ffe4b8';

  c2d.save();
  c2d.translate(x, y);
  c2d.rotate(opts.tilt ?? 0);
  c2d.scale(1, incl);

  if (typeof c2d.createRadialGradient === 'function') {
    const disk = c2d.createRadialGradient(0, 0, r * 0.06, 0, 0, r * 1.18);
    disk.addColorStop(0, `rgba(255, 228, 184, ${(0.34 * alpha).toFixed(3)})`);
    disk.addColorStop(0.32, `rgba(170, 200, 240, ${(0.16 * alpha).toFixed(3)})`);
    disk.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c2d.fillStyle = disk;
    c2d.beginPath();
    c2d.arc(0, 0, r * 1.18, 0, TAU);
    c2d.fill();
  }

  const prevComp = c2d.globalCompositeOperation;
  if ('globalCompositeOperation' in c2d) c2d.globalCompositeOperation = 'lighter';
  const steps = 20;
  for (let a = 0; a < arms; a++) {
    const baseAngle = (a * TAU) / arms;
    for (let pass = 0; pass < 2; pass++) {
      c2d.strokeStyle = pass === 0 ? tint : core;
      c2d.lineCap = 'round';
      for (let i = 1; i < steps; i++) {
        const u0 = (i - 1) / steps;
        const u1 = i / steps;
        const r0 = r * (0.14 + u0 * 0.92);
        const r1 = r * (0.14 + u1 * 0.92);
        const th0 = baseAngle + dir * u0 * 2.55;
        const th1 = baseAngle + dir * u1 * 2.55;
        c2d.globalAlpha = (pass === 0 ? 0.22 : 0.46) * alpha * (1 - u0 * 0.52);
        c2d.lineWidth = Math.max(1.2, r * (pass === 0 ? 0.34 : 0.14) * (0.35 + 0.65 * Math.sin(clamp(u0 * 1.05, 0, 1) * Math.PI * 0.92)));
        c2d.beginPath();
        c2d.moveTo(Math.cos(th0) * r0, Math.sin(th0) * r0);
        c2d.lineTo(Math.cos(th1) * r1, Math.sin(th1) * r1);
        c2d.stroke();
      }
    }
  }
  if (typeof c2d.createRadialGradient === 'function') {
    const bulge = c2d.createRadialGradient(0, 0, 0, 0, 0, r * 0.44);
    bulge.addColorStop(0, `rgba(255, 250, 236, ${(0.95 * alpha).toFixed(3)})`);
    bulge.addColorStop(0.28, `rgba(255, 214, 152, ${(0.72 * alpha).toFixed(3)})`);
    bulge.addColorStop(0.65, `rgba(255, 178, 108, ${(0.22 * alpha).toFixed(3)})`);
    bulge.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c2d.fillStyle = bulge;
    c2d.beginPath();
    c2d.arc(0, 0, r * 0.44, 0, TAU);
    c2d.fill();
  }
  if ('globalCompositeOperation' in c2d) c2d.globalCompositeOperation = prevComp;
  c2d.restore();
}

export function drawRingGalaxy(
  c2d: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  tilt = 0,
  alpha = 1,
  ringColor = '#9bd4ff',
  coreColor = '#ffdba2'
): void {
  const r = Math.max(8, radius);
  c2d.save();
  c2d.translate(x, y);
  c2d.rotate(tilt);
  c2d.scale(1, 0.72);
  c2d.strokeStyle = ringColor;
  c2d.globalAlpha = 0.26 * alpha;
  c2d.lineWidth = Math.max(3, r * 0.24);
  c2d.beginPath(); c2d.arc(0, 0, r * 0.84, 0, TAU); c2d.stroke();
  c2d.globalAlpha = 0.7 * alpha;
  c2d.lineWidth = Math.max(1.2, r * 0.08);
  c2d.beginPath(); c2d.arc(0, 0, r * 0.84, 0, TAU); c2d.stroke();
  if (typeof c2d.createRadialGradient === 'function') {
    const g = c2d.createRadialGradient(r * 0.08, -r * 0.04, 0, r * 0.08, -r * 0.04, r * 0.36);
    g.addColorStop(0, `rgba(255, 248, 232, ${(0.95 * alpha).toFixed(3)})`);
    g.addColorStop(0.45, `rgba(255, 208, 146, ${(0.45 * alpha).toFixed(3)})`);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c2d.fillStyle = g;
    c2d.beginPath(); c2d.arc(r * 0.08, -r * 0.04, r * 0.36, 0, TAU); c2d.fill();
  } else {
    c2d.fillStyle = coreColor;
    c2d.beginPath(); c2d.arc(0, 0, r * 0.2, 0, TAU); c2d.fill();
  }
  c2d.restore();
}

export function drawFeatheredSynchrotronBeam(
  c2d: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  angleRad: number,
  length: number,
  halfSpreadRad: number,
  coreColorHex: string,
  rgbStr: string,
  intensity01 = 1
): void {
  const k = clamp(intensity01, 0, 1.4);
  c2d.save();
  c2d.translate(ox, oy);
  c2d.rotate(angleRad);
  if ('globalCompositeOperation' in c2d) c2d.globalCompositeOperation = 'lighter';
  // Smooth 20-slice Gaussian angular envelope (ZERO stepped triangle wedges!)
  const slices = 20;
  for (let i = 0; i < slices; i++) {
    const f0 = -1 + (2 * i) / slices;
    const f1 = -1 + (2 * (i + 1)) / slices;
    const fm = (f0 + f1) * 0.5;
    const gauss = Math.exp(-3.4 * fm * fm);
    const a0 = f0 * halfSpreadRad * 1.45;
    const a1 = f1 * halfSpreadRad * 1.45;
    const peakA = clamp(0.11 * gauss * k, 0, 0.36);
    if (peakA < 0.004) continue;
    if (typeof c2d.createLinearGradient === 'function') {
      const grad = c2d.createLinearGradient(0, 0, length, 0);
      grad.addColorStop(0, `rgba(${rgbStr}, ${clamp(peakA * 1.65, 0, 0.65).toFixed(3)})`);
      grad.addColorStop(0.35, `rgba(${rgbStr}, ${peakA.toFixed(3)})`);
      grad.addColorStop(0.78, `rgba(${rgbStr}, ${(peakA * 0.25).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgbStr}, 0)`);
      c2d.fillStyle = grad;
    } else {
      c2d.fillStyle = `rgba(${rgbStr}, ${peakA.toFixed(3)})`;
    }
    c2d.beginPath();
    c2d.moveTo(0, 0);
    c2d.lineTo(Math.cos(a0) * length, Math.sin(a0) * length);
    c2d.lineTo(Math.cos(a1) * length, Math.sin(a1) * length);
    c2d.closePath();
    c2d.fill();
  }
  c2d.strokeStyle = coreColorHex;
  c2d.lineWidth = 2.0;
  c2d.globalAlpha = clamp(0.88 * k, 0, 1);
  if (typeof c2d.createLinearGradient === 'function') {
    const cg = c2d.createLinearGradient(0, 0, length * 0.96, 0);
    cg.addColorStop(0, 'rgba(255,255,255,0.96)');
    cg.addColorStop(0.35, coreColorHex);
    cg.addColorStop(1, 'rgba(255,255,255,0)');
    c2d.strokeStyle = cg;
  }
  c2d.beginPath(); c2d.moveTo(0, 0); c2d.lineTo(length * 0.96, 0); c2d.stroke();
  c2d.restore();
}

export function drawEllipticalLensGalaxy(
  c2d: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  tiltRad: number,
  accentRgb = '255, 212, 148'
): void {
  c2d.save();
  c2d.translate(x, y);
  c2d.rotate(tiltRad);
  c2d.scale(1, 0.58);
  if (typeof c2d.createRadialGradient === 'function') {
    const halo = c2d.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx * 2.2);
    halo.addColorStop(0, 'rgba(255, 252, 240, 0.96)');
    halo.addColorStop(0.16, `rgba(${accentRgb}, 0.72)`);
    halo.addColorStop(0.38, `rgba(${accentRgb}, 0.28)`);
    halo.addColorStop(0.7, 'rgba(130, 108, 86, 0.09)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c2d.fillStyle = halo;
    c2d.beginPath(); c2d.arc(0, 0, rx * 2.2, 0, TAU); c2d.fill();
  } else {
    c2d.fillStyle = `rgba(${accentRgb}, 0.85)`;
    c2d.beginPath(); c2d.arc(0, 0, rx, 0, TAU); c2d.fill();
  }
  c2d.restore();
}

export function drawFullSpectrumFan(
  c2d: CanvasRenderingContext2D,
  apexX: number,
  apexY: number,
  uvEndX: number,
  uvEndY: number,
  irEndX: number,
  irEndY: number,
  alpha = 0.24
): void {
  // Smooth 36-band continuous spectrum fading radially to zero alpha (ZERO stripes or hard cutoff!)
  const bands = 36;
  const stops: ReadonlyArray<[number, number, number]> = [
    [152, 92, 255], [76, 152, 255], [64, 224, 214], [136, 236, 114], [255, 210, 82], [255, 114, 70], [234, 64, 92],
  ];
  c2d.save();
  if ('globalCompositeOperation' in c2d) c2d.globalCompositeOperation = 'lighter';
  for (let i = 0; i < bands; i++) {
    const t0 = i / bands;
    const t1 = (i + 1) / bands;
    const mid = (t0 + t1) * 0.5;
    const scaled = mid * (stops.length - 1);
    const sIdx = Math.min(stops.length - 2, Math.floor(scaled));
    const f = scaled - sIdx;
    const r = Math.round(stops[sIdx][0] + (stops[sIdx + 1][0] - stops[sIdx][0]) * f);
    const g = Math.round(stops[sIdx][1] + (stops[sIdx + 1][1] - stops[sIdx][1]) * f);
    const b = Math.round(stops[sIdx][2] + (stops[sIdx + 1][2] - stops[sIdx][2]) * f);
    const ex0 = uvEndX + (irEndX - uvEndX) * t0;
    const ey0 = uvEndY + (irEndY - uvEndY) * t0;
    const ex1 = uvEndX + (irEndX - uvEndX) * t1;
    const ey1 = uvEndY + (irEndY - uvEndY) * t1;
    const mx = (ex0 + ex1) * 0.5;
    const my = (ey0 + ey1) * 0.5;
    const edgeFade = Math.pow(Math.sin(mid * Math.PI), 0.72);
    const peakA = clamp(alpha * (0.28 + 0.72 * edgeFade), 0, 0.55);
    if (typeof c2d.createLinearGradient === 'function') {
      const grad = c2d.createLinearGradient(apexX, apexY, mx, my);
      grad.addColorStop(0, `rgba(${r},${g},${b},${peakA.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(${r},${g},${b},${(peakA * 0.52).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      c2d.fillStyle = grad;
    } else {
      c2d.fillStyle = `rgba(${r},${g},${b},${(peakA * 0.5).toFixed(3)})`;
    }
    c2d.beginPath();
    c2d.moveTo(apexX, apexY);
    c2d.lineTo(ex0, ey0);
    c2d.lineTo(ex1, ey1);
    c2d.closePath();
    c2d.fill();
  }
  c2d.restore();
}
