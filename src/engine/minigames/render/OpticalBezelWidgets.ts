import { clamp } from '../tactilePhysics';

const TAU = Math.PI * 2;

export function drawZeissBezel(
  c2d: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  colorHex: string,
  opts?: { alpha?: number; tickCount?: number; majorEvery?: number; innerRingOffset?: number; degreeLabels?: boolean; lineWidth?: number; rotOffsetRad?: number }
): void {
  const r = Math.max(12, radius);
  const alpha = clamp(opts?.alpha ?? 0.56, 0, 1);
  const ticks = opts?.tickCount ?? 72;
  const major = opts?.majorEvery ?? 6;
  const innerOff = opts?.innerRingOffset ?? 5;
  const rot = opts?.rotOffsetRad ?? 0;

  c2d.save();
  c2d.strokeStyle = colorHex;
  c2d.globalAlpha = alpha;
  c2d.lineWidth = opts?.lineWidth ?? 1.15;
  c2d.beginPath();
  c2d.arc(cx, cy, r, 0, TAU);
  c2d.stroke();

  if (innerOff > 0) {
    c2d.globalAlpha = alpha * 0.34;
    c2d.lineWidth = 0.75;
    c2d.beginPath();
    c2d.arc(cx, cy, Math.max(6, r - innerOff), 0, TAU);
    c2d.stroke();
  }

  c2d.globalAlpha = alpha * 0.72;
  c2d.beginPath();
  for (let i = 0; i < ticks; i++) {
    const a = rot + (i / ticks) * TAU;
    const len = i % major === 0 ? 7.5 : 3.2;
    c2d.moveTo(cx + Math.cos(a) * (r - len), cy + Math.sin(a) * (r - len));
    c2d.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  c2d.stroke();

  if (opts?.degreeLabels) {
    c2d.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c2d.fillStyle = colorHex;
    c2d.globalAlpha = Math.max(alpha, 0.82);
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    for (const [a, txt] of [[0, '90°'], [Math.PI * 0.5, '180°'], [Math.PI, '270°']] as const) {
      c2d.fillText(txt, cx + Math.cos(a + rot) * (r + 16), cy + Math.sin(a + rot) * (r + 16));
    }
  }
  c2d.restore();
}

export function drawMachinedBezelHandle(
  c2d: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  colorHex: string,
  opts?: { active?: boolean; locked?: boolean; orientation?: 'horizontal' | 'vertical' | 'radial'; label?: string }
): void {
  const active = Boolean(opts?.active);
  const locked = Boolean(opts?.locked);
  const r = Math.max(6, radius);

  c2d.save();
  if (active || locked) {
    c2d.strokeStyle = colorHex;
    c2d.globalAlpha = active ? 0.36 : 0.22;
    c2d.lineWidth = active ? 4 : 2.5;
    c2d.beginPath();
    c2d.arc(x, y, r + (active ? 4 : 2), 0, TAU);
    c2d.stroke();
  }
  c2d.globalAlpha = 0.94;
  c2d.fillStyle = '#070b12';
  c2d.beginPath();
  c2d.arc(x, y, r, 0, TAU);
  c2d.fill();
  c2d.strokeStyle = colorHex;
  c2d.lineWidth = active ? 2 : 1.5;
  c2d.beginPath();
  c2d.arc(x, y, r, 0, TAU);
  c2d.stroke();
  c2d.fillStyle = locked ? '#e8fff5' : colorHex;
  c2d.beginPath();
  c2d.arc(x, y, active ? 3.1 : 2.4, 0, TAU);
  c2d.fill();

  if (opts?.orientation === 'horizontal' || opts?.orientation === 'vertical') {
    c2d.strokeStyle = colorHex;
    c2d.globalAlpha = active ? 0.92 : 0.56;
    c2d.lineWidth = 1.2;
    const off = r + 5.5;
    const sz = 3.4;
    c2d.beginPath();
    if (opts.orientation === 'horizontal') {
      c2d.moveTo(x - off, y); c2d.lineTo(x - off + sz, y - sz); c2d.moveTo(x - off, y); c2d.lineTo(x - off + sz, y + sz);
      c2d.moveTo(x + off, y); c2d.lineTo(x + off - sz, y - sz); c2d.moveTo(x + off, y); c2d.lineTo(x + off - sz, y + sz);
    } else {
      c2d.moveTo(x, y - off); c2d.lineTo(x - sz, y - off + sz); c2d.moveTo(x, y - off); c2d.lineTo(x + sz, y - off + sz);
      c2d.moveTo(x, y + off); c2d.lineTo(x - sz, y + off - sz); c2d.moveTo(x, y + off); c2d.lineTo(x + sz, y + off - sz);
    }
    c2d.stroke();
  }
  if (opts?.label) {
    c2d.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
    c2d.fillStyle = colorHex;
    c2d.globalAlpha = 0.88;
    c2d.textAlign = 'center';
    c2d.fillText(opts.label, x, y - r - 8);
  }
  c2d.restore();
}

export function drawParamStatusStrip(
  c2d: CanvasRenderingContext2D,
  centerX: number,
  y: number,
  items: ReadonlyArray<{ label: string; locked: boolean; deltaText?: string }>,
  accentHex: string,
  lockHex: string
): void {
  if (items.length === 0) return;
  const chipW = 104;
  const gap = 14;
  const startX = centerX - (items.length * chipW + (items.length - 1) * gap) * 0.5;
  c2d.save();
  c2d.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
  c2d.textAlign = 'center';
  c2d.textBaseline = 'middle';
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const cx = startX + i * (chipW + gap) + chipW * 0.5;
    const col = it.locked ? lockHex : accentHex;
    // Borderless etched indicator (zero false-affordance clickable-button boxes!)
    c2d.fillStyle = it.locked ? lockHex : col;
    c2d.globalAlpha = it.locked ? 0.96 : 0.78;
    c2d.fillText(it.locked ? `● ${it.label} LOCK` : `○ ${it.label}${it.deltaText ? ' ' + it.deltaText : ''}`, cx, y);
    c2d.strokeStyle = col;
    c2d.globalAlpha = it.locked ? 0.65 : 0.28;
    c2d.lineWidth = it.locked ? 1.4 : 0.9;
    c2d.beginPath();
    c2d.moveTo(cx - 38, y + 9);
    c2d.lineTo(cx + 38, y + 9);
    c2d.stroke();
  }
  c2d.restore();
}

export function drawEquipotentialContours(
  c2d: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  baseR: number,
  colorRgb: string,
  ringCount = 4,
  pulsePhase = 0
): void {
  c2d.save();
  for (let i = 1; i <= ringCount; i++) {
    const t = i / ringCount;
    const rad = baseR * (1.28 + Math.pow(t, 1.55) * 2.15);
    const wave = 0.85 + 0.15 * Math.sin(pulsePhase * 1.4 - i * 0.9);
    c2d.strokeStyle = `rgba(${colorRgb}, ${((1 - t * 0.74) * 0.24 * wave).toFixed(3)})`;
    c2d.lineWidth = i === 1 ? 1.1 : 0.8;
    c2d.setLineDash(i >= 3 ? [3, 6] : []);
    c2d.beginPath();
    c2d.arc(cx, cy, rad, 0, TAU);
    c2d.stroke();
  }
  c2d.setLineDash([]);
  c2d.restore();
}

export function drawBlinkComparatorFrame(
  c2d: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  lensR: number,
  stripY: number,
  compact: boolean,
  dtYr: number,
  activeEpochIdx: number,
  showAllEpochs: boolean,
  stageLocked: boolean,
  accentHex: string,
  accentRgb: string,
  secondaryHex: string,
  secondaryRgb: string,
  lockHex: string,
  lockRgb: string
): void {
  c2d.save();
  // Subtle optical glass inner contrast feather (NO opaque black doughnut hiding HUDF!)
  if (typeof c2d.createRadialGradient === 'function') {
    const rim = c2d.createRadialGradient(cx, cy, lensR * 0.76, cx, cy, lensR);
    rim.addColorStop(0, 'rgba(0,0,0,0)');
    rim.addColorStop(0.86, 'rgba(18, 34, 52, 0.08)');
    rim.addColorStop(1, 'rgba(188, 224, 248, 0.14)');
    c2d.fillStyle = rim;
    c2d.beginPath();
    c2d.arc(cx, cy, lensR, 0, TAU);
    c2d.fill();
  }
  c2d.strokeStyle = `rgba(${secondaryRgb}, 0.16)`;
  c2d.lineWidth = 0.85;
  c2d.beginPath();
  c2d.moveTo(cx - lensR + 8, cy); c2d.lineTo(cx + lensR - 8, cy);
  c2d.moveTo(cx, cy - lensR + 8); c2d.lineTo(cx, cy + lensR - 8);
  c2d.stroke();
  c2d.restore();
  drawZeissBezel(c2d, cx, cy, lensR, accentHex, { alpha: 0.48, tickCount: 72, majorEvery: 6, innerRingOffset: 5 });

  // Frameless etched horizontal Zeiss epoch rail (replaces rounded HTML pill tab bar!)
  const railW = compact ? 236 : 304;
  const sx = cx - railW * 0.5;
  const cellW = railW / 4;
  const lineY = stripY + (compact ? 17 : 20);
  c2d.save();
  c2d.strokeStyle = `rgba(${secondaryRgb}, 0.28)`;
  c2d.lineWidth = 1;
  c2d.beginPath();
  c2d.moveTo(sx, lineY);
  c2d.lineTo(sx + railW, lineY);
  c2d.stroke();
  c2d.font = compact ? '600 8px ui-monospace, SFMono-Regular, Menlo, monospace' : '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
  c2d.textAlign = 'center';
  c2d.textBaseline = 'middle';
  for (let ep = 0; ep < 4; ep++) {
    const px = sx + ep * cellW;
    const midX = px + cellW * 0.5;
    const isAct = ep < 3 && (showAllEpochs || ep === activeEpochIdx);
    const isTarg = ep === 3;
    c2d.strokeStyle = isTarg ? (stageLocked ? lockHex : `rgba(${secondaryRgb}, 0.48)`) : isAct ? accentHex : `rgba(${secondaryRgb}, 0.3)`;
    c2d.lineWidth = isAct || (isTarg && stageLocked) ? 2 : 1;
    c2d.beginPath();
    c2d.moveTo(midX, lineY - 4);
    c2d.lineTo(midX, lineY + 4);
    c2d.stroke();
    if (isAct || (isTarg && stageLocked)) {
      c2d.fillStyle = isTarg ? `rgba(${lockRgb}, 0.92)` : `rgba(${accentRgb}, 0.92)`;
      c2d.beginPath();
      c2d.moveTo(px + 6, lineY);
      c2d.lineTo(px + cellW - 6, lineY);
      c2d.stroke();
    }
    c2d.fillStyle = isTarg ? (stageLocked ? lockHex : secondaryHex) : isAct ? accentHex : 'rgba(196, 218, 238, 0.52)';
    const yrs = ep * dtYr;
    const yrStr = yrs.toFixed(dtYr < 0.5 ? 2 : dtYr < 1 ? 1 : 0);
    c2d.fillText(isTarg ? (stageLocked ? 'EP 4 ✓' : 'EP 4 ?') : `EP ${ep + 1} +${yrStr}y`, midX, lineY - 9);
  }
  c2d.restore();
}

export function drawLyotSpiderMount(
  c2d: CanvasRenderingContext2D,
  apCx: number,
  apCy: number,
  apR: number,
  mx: number,
  my: number,
  mr: number,
  bezelColor: string,
  accentHex: string,
  showHint: boolean
): void {
  drawZeissBezel(c2d, apCx, apCy, apR, bezelColor, { alpha: 0.34, tickCount: 72, majorEvery: 6, innerRingOffset: 4 });
  const ang = Math.atan2(my - apCy, mx - apCx);
  c2d.save();
  c2d.strokeStyle = 'rgba(216, 234, 250, 0.26)';
  c2d.lineWidth = 1.4;
  c2d.beginPath();
  c2d.moveTo(apCx + Math.cos(ang) * apR, apCy + Math.sin(ang) * apR);
  c2d.lineTo(mx, my);
  c2d.stroke();
  for (let ring = 1; ring <= 2; ring++) {
    c2d.strokeStyle = `rgba(180, 208, 236, ${(0.18 - ring * 0.05).toFixed(2)})`;
    c2d.lineWidth = 0.8;
    c2d.beginPath();
    c2d.arc(mx, my, mr * (0.4 + ring * 0.22), 0, TAU);
    c2d.stroke();
  }
  if (showHint) {
    c2d.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
    c2d.fillStyle = accentHex;
    c2d.globalAlpha = 0.84;
    c2d.textAlign = 'center';
    c2d.fillText('DRAG TO STAR', mx, my - mr - 22);
  }
  c2d.restore();
}

/**
 * Draws a Gaussian-tapered calligraphic supernova light-echo filament arc (0 → peak → 0).
 * Eliminates blunt uniform-width yellow noodle caps completely.
 */
export function drawTaperedEchoArc(
  c2d: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  midAngle: number,
  spanRad: number,
  colorHex: string,
  opts?: { maxWidth?: number; peakAlpha?: number; segments?: number }
): void {
  const segs = Math.max(8, opts?.segments ?? 18);
  const maxW = opts?.maxWidth ?? 3.6;
  const peakA = clamp(opts?.peakAlpha ?? 0.9, 0, 1);
  const a0 = midAngle - spanRad * 0.5;
  c2d.save();
  c2d.strokeStyle = colorHex;
  c2d.lineCap = 'butt';
  const overlap = 0.012;
  for (let i = 0; i < segs; i++) {
    const u0 = i / segs;
    const u1 = (i + 1) / segs;
    const um = (u0 + u1) * 0.5;
    const taper = Math.pow(Math.sin(um * Math.PI), 1.35);
    if (taper < 0.04) continue;
    c2d.globalAlpha = peakA * taper;
    c2d.lineWidth = Math.max(0.6, maxW * taper);
    c2d.beginPath();
    c2d.arc(cx, cy, radius, a0 + u0 * spanRad - overlap * 0.5, a0 + u1 * spanRad + overlap * 0.5);
    c2d.stroke();
  }
  c2d.strokeStyle = '#fff9eb';
  c2d.globalAlpha = peakA * 0.34;
  c2d.lineWidth = 0.85;
  c2d.beginPath();
  c2d.arc(cx, cy, radius, midAngle - spanRad * 0.24, midAngle + spanRad * 0.24);
  c2d.stroke();
  c2d.restore();
}

/**
 * Draws an organic multi-lobed backlit molecular dust cloud (replaces flat dashed circles/blobs).
 */
export function drawOrganicDustCloud(
  c2d: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  seed = 1,
  rimRgb = '196, 118, 68',
  alpha = 0.92
): void {
  const lobes = 7;
  c2d.save();
  c2d.translate(cx, cy);
  // Silky feathered multi-lobe molecular dust cloud (ZERO sharp polygonal corners!)
  if (typeof c2d.createRadialGradient === 'function') {
    const defs = [
      { ox: 0, oy: 0, r: 1.56, c0: `rgba(${rimRgb}, ${(0.42 * alpha).toFixed(3)})`, c1: `rgba(${rimRgb}, ${(0.18 * alpha).toFixed(3)})` },
      { ox: -0.26, oy: -0.18, r: 0.96, c0: `rgba(18, 9, 6, ${(0.88 * alpha).toFixed(3)})`, c1: `rgba(28, 14, 9, ${(0.42 * alpha).toFixed(3)})` },
      { ox: 0.28, oy: 0.16, r: 0.88, c0: `rgba(12, 6, 5, ${(0.9 * alpha).toFixed(3)})`, c1: `rgba(22, 11, 8, ${(0.38 * alpha).toFixed(3)})` },
      { ox: -0.04, oy: 0.28, r: 0.78, c0: `rgba(8, 4, 4, ${(0.84 * alpha).toFixed(3)})`, c1: `rgba(16, 8, 6, ${(0.32 * alpha).toFixed(3)})` },
      { ox: 0.12, oy: -0.24, r: 0.74, c0: `rgba(10, 5, 4, ${(0.82 * alpha).toFixed(3)})`, c1: `rgba(20, 10, 7, ${(0.28 * alpha).toFixed(3)})` },
    ];
    for (let i = 0; i < defs.length; i++) {
      const d = defs[i];
      const ang = seed * 1.3 + i * 0.9;
      const ox = (d.ox * Math.cos(ang) - d.oy * Math.sin(ang)) * radius;
      const oy = (d.ox * Math.sin(ang) + d.oy * Math.cos(ang)) * radius;
      const g = c2d.createRadialGradient(ox, oy, 0, ox, oy, radius * d.r);
      g.addColorStop(0, d.c0);
      g.addColorStop(0.56, d.c1);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c2d.fillStyle = g;
      c2d.beginPath();
      c2d.arc(ox, oy, radius * d.r, 0, TAU);
      c2d.fill();
    }
    void lobes;
  }
  c2d.restore();
}

/** Draws a crisp hairline pill backing behind star/planet labels so text never collides with lines. */
export function drawLabelBacking(
  c2d: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  align: CanvasTextAlign = 'center',
  padX = 4,
  h = 12
): void {
  const tw = typeof c2d.measureText === 'function' ? c2d.measureText(text).width : text.length * 5.6;
  const rx = align === 'center' ? x - tw * 0.5 - padX : align === 'right' ? x - tw - padX : x - padX;
  c2d.save();
  c2d.fillStyle = 'rgba(4, 8, 15, 0.76)';
  c2d.fillRect(rx, y - h * 0.5 - 1, tw + padX * 2, h);
  c2d.restore();
}

export function drawPullbackHintCue(
  c2d: CanvasRenderingContext2D,
  lx: number,
  ly: number,
  elapsedSec: number,
  accentHex: string,
  accentRgb: string,
  secondaryHex: string,
  secondaryRgb: string
): void {
  c2d.save();
  c2d.strokeStyle = `rgba(${accentRgb}, 0.62)`;
  c2d.lineWidth = 1.4;
  c2d.beginPath();
  c2d.arc(lx, ly, 20 + Math.sin(elapsedSec * 3.6) * 5, 0, TAU);
  c2d.stroke();
  const pullOff = 24 + Math.sin(elapsedSec * 2.8) * 6;
  c2d.strokeStyle = `rgba(${secondaryRgb}, 0.54)`;
  c2d.lineWidth = 1.1;
  c2d.setLineDash([3, 3]);
  c2d.beginPath();
  c2d.moveTo(lx, ly);
  c2d.lineTo(lx - pullOff, ly + pullOff * 0.52);
  c2d.stroke();
  c2d.setLineDash([]);
  c2d.fillStyle = accentHex;
  c2d.globalAlpha = 0.78;
  c2d.beginPath();
  c2d.arc(lx - pullOff, ly + pullOff * 0.52, 3.6, 0, TAU);
  c2d.fill();
  c2d.globalAlpha = 0.85;
  c2d.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
  c2d.fillStyle = secondaryHex;
  c2d.textAlign = 'center';
  c2d.fillText('PULL TO LAUNCH', lx, ly - 24);
  c2d.restore();
}
