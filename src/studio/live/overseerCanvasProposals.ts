const TAU = Math.PI * 2;
const TOTAL_PRIOR_COPIES = 1417;
const TOTAL_YEARS = 41802;
const EPOCH_DURATION_SEC = 4.6;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const k = 1 - clamp01(t);
  return 1 - k * k * k;
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(0.0001, edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/** Non-linear timeline curve: deliberate centuries at first, accelerating dramatically into millennia. */
function epochTimelineCurve(u: number): number {
  const t = clamp01(u);
  return 0.14 * t + 0.86 * Math.pow(t, 2.35);
}

export interface EpochDotBuffers {
  gridXY: Float32Array;   // 1417 * 2 normalized offsets (fraction of radius)
  radialXY: Float32Array; // 1417 * 2 normalized offsets (fraction of radius)
}

export function buildEpochDotBuffers(): EpochDotBuffers {
  // 1. Orthogonal circular matrix (exact 1,417 symmetric points in annulus 0.38..0.93)
  const candidates: Array<{ x: number; y: number; r: number; ang: number }> = [];
  const step = 0.0365;
  for (let gx = -26; gx <= 26; gx++) {
    for (let gy = -26; gy <= 26; gy++) {
      const x = gx * step;
      const y = gy * step;
      const r = Math.hypot(x, y);
      // Slight elliptical clearance in the center keeps the numeric counter totally clear
      const ovalR = Math.hypot(x / 1.18, y / 0.86);
      if (r <= 0.935 && ovalR >= 0.345) {
        candidates.push({ x, y, r, ang: Math.atan2(y, x) });
      }
    }
  }
  candidates.sort((a, b) => a.r - b.r || a.ang - b.ang);
  const gridXY = new Float32Array(TOTAL_PRIOR_COPIES * 2);
  // Pick evenly across the ring annulus so the outer matrix boundary looks full & uniform
  for (let i = 0; i < TOTAL_PRIOR_COPIES; i++) {
    const srcIdx = Math.min(
      candidates.length - 1,
      Math.floor((i * candidates.length) / TOTAL_PRIOR_COPIES),
    );
    gridXY[i * 2] = candidates[srcIdx].x;
    gridXY[i * 2 + 1] = candidates[srcIdx].y;
  }

  // 2. Concentric chronological ring matrix spiraling outward (exact 1,417 dots)
  const radialXY = new Float32Array(TOTAL_PRIOR_COPIES * 2);
  const ringCount = 19;
  const rMin = 0.385;
  const rMax = 0.92;
  const weights: number[] = [];
  let wSum = 0;
  for (let ri = 0; ri < ringCount; ri++) {
    const rr = rMin + (rMax - rMin) * (ri / (ringCount - 1));
    weights.push(rr);
    wSum += rr;
  }
  let placed = 0;
  for (let ri = 0; ri < ringCount; ri++) {
    const rr = rMin + (rMax - rMin) * (ri / (ringCount - 1));
    const remainingRings = ringCount - ri;
    const count =
      ri === ringCount - 1
        ? TOTAL_PRIOR_COPIES - placed
        : Math.max(12, Math.round((weights[ri] / wSum) * TOTAL_PRIOR_COPIES));
    const safeCount = Math.min(count, TOTAL_PRIOR_COPIES - placed - (remainingRings - 1));
    const phaseOff = ri * 0.27 - Math.PI * 0.5;
    for (let k = 0; k < safeCount; k++) {
      const a = phaseOff + (k / safeCount) * TAU;
      radialXY[placed * 2] = Math.cos(a) * rr;
      radialXY[placed * 2 + 1] = Math.sin(a) * rr;
      placed++;
    }
  }

  return { gridXY, radialXY };
}

function getSchematicFrame(w: number, h: number) {
  const compact = w < 720 || h < 460;
  return {
    compact,
    cx: compact ? w * 0.36 : w * 0.33,
    cy: h * 0.5,
    r: Math.min(w * (compact ? 0.27 : 0.24), h * 0.34),
  };
}

/**
 * Phase 1 (anim_transfer): Pixel-locked tight harmonic sine strands starting strictly
 * at waveStartX (cx - r * 0.36) and terminating strictly on the outer calibration ring (cx + r * 1.12).
 */
export function drawTransferHarmonics(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  variant: 'ribbon' | 'echo',
): void {
  const { cx, cy, r } = getSchematicFrame(w, h);
  const startX = cx - r * 0.36;
  const waveEndX = cx + r * 0.92;
  const outerEndX = cx + r * 1.12;
  const span = outerEndX - startX;
  const steps = 96;

  // Delicate continuation hairline from WakeupBriefingCanvas waveEndX out to outer circle edge
  ctx.strokeStyle = 'rgba(235, 196, 134, 0.28)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(waveEndX, cy);
  ctx.lineTo(outerEndX, cy);
  ctx.stroke();

  const strands =
    variant === 'ribbon'
      ? [
          { freq: 11, speed: 1.9, phase: 0, amp: 0.11, color: 'rgba(244, 194, 118, 0.62)', width: 1.25 },
          { freq: 13.5, speed: -1.4, phase: 2.09, amp: 0.085, color: 'rgba(126, 206, 238, 0.52)', width: 1.0 },
          { freq: 16, speed: 1.1, phase: 4.18, amp: 0.06, color: 'rgba(255, 232, 192, 0.34)', width: 0.85 },
        ]
      : [
          { freq: 14, speed: 1.65, phase: 0, amp: 0.072, color: 'rgba(126, 208, 240, 0.58)', width: 1.0 },
          { freq: 14, speed: -1.65, phase: Math.PI, amp: 0.056, color: 'rgba(242, 196, 122, 0.44)', width: 0.9 },
        ];

  for (const s of strands) {
    ctx.strokeStyle = s.color;
    ctx.lineWidth = s.width;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const px = startX + u * span;
      const pinch = Math.sin(u * Math.PI);
      const yOff = Math.sin(u * s.freq - t * s.speed + s.phase) * r * s.amp * pinch;
      if (i === 0) ctx.moveTo(px, cy + yOff);
      else ctx.lineTo(px, cy + yOff);
    }
    ctx.stroke();
  }

  // Tiny soft traveling dots locked strictly inside startX..outerEndX
  const dotCount = variant === 'ribbon' ? 3 : 2;
  for (let d = 0; d < dotCount; d++) {
    const s = strands[d % strands.length];
    const u = (t * 0.24 + d / dotCount) % 1;
    const pinch = Math.sin(u * Math.PI);
    const px = startX + u * span;
    const py = cy + Math.sin(u * s.freq - t * s.speed + s.phase) * r * s.amp * pinch;
    ctx.fillStyle = d % 2 === 0
      ? `rgba(255, 224, 168, ${(0.85 * pinch).toFixed(3)})`
      : `rgba(156, 226, 250, ${(0.8 * pinch).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, 2.0, 0, TAU);
    ctx.fill();
  }

  // Shared precision anchor dots at exact start (waveStartX) and exact outer circle end (outerEndX)
  for (const ax of [startX, outerEndX]) {
    ctx.strokeStyle = 'rgba(235, 198, 138, 0.55)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(ax, cy, 4.2, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = '#ffe6b8';
    ctx.beginPath();
    ctx.arc(ax, cy, 1.8, 0, TAU);
    ctx.fill();
  }
}

/**
 * Phase 2 (anim_epochs): 1,417 popping dots filling inside the circle with an exciting
 * accelerating counter up to 41,802 YEARS ELAPSED (zero confusing "WATCHES" wording).
 */
export function drawEpochsMatrix(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  elapsedSec: number,
  runAgeSec: number,
  dots: EpochDotBuffers,
  variant: 'grid' | 'radial',
): void {
  const { cx, cy, r } = getSchematicFrame(w, h);
  // Subtle dark scrim matching WakeupBriefingCanvas
  ctx.fillStyle = 'rgba(3, 6, 12, 0.84)';
  ctx.fillRect(0, 0, w, h);

  // Soft twilight glow halo (from liked Luminous Epoch Strata)
  const halo = ctx.createRadialGradient(cx, cy, r * 0.22, cx, cy, r * 1.48);
  halo.addColorStop(0, 'rgba(235, 186, 118, 0.05)');
  halo.addColorStop(0.55, 'rgba(116, 198, 236, 0.09)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - r * 1.6, cy - r * 1.6, r * 3.2, r * 3.2);

  // Whisper-thin crosshair axes & outer calibration ring
  ctx.strokeStyle = 'rgba(170, 206, 236, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - r * 1.42, cy);
  ctx.lineTo(cx + r * 1.42, cy);
  ctx.moveTo(cx, cy - r * 1.32);
  ctx.lineTo(cx, cy + r * 1.32);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(164, 204, 234, 0.14)';
  ctx.setLineDash([2, 8]);
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.12, 0, TAU);
  ctx.stroke();
  ctx.setLineDash([]);

  // Outer dial rim
  ctx.strokeStyle = 'rgba(164, 204, 234, 0.28)';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.965, 0, TAU);
  ctx.stroke();

  const u = clamp01(runAgeSec / EPOCH_DURATION_SEC);
  const progress = epochTimelineCurve(u);
  const years = Math.round(TOTAL_YEARS * progress);
  const revealed = Math.round(TOTAL_PRIOR_COPIES * progress);

  // Milestone ripple pulses at 10,000, 25,000, and 41,802 years
  const milestones = [0.24, 0.60, 1.0];
  for (const m of milestones) {
    if (progress < m) continue;
    const since = progress < 1 ? (progress - m) * 4.5 : (elapsedSec * 0.22) % 1;
    if (since > 1) continue;
    const rr = r * (0.36 + since * 0.86);
    const a = (1 - since) * (m === 1 ? 0.22 : 0.30);
    ctx.strokeStyle = m === 1
      ? `rgba(244, 198, 122, ${a.toFixed(3)})`
      : `rgba(126, 200, 232, ${a.toFixed(3)})`;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, TAU);
    ctx.stroke();
  }

  // Active outer progress arc + soft sweeping comet tail
  const startAng = -Math.PI * 0.5;
  const endAng = startAng + TAU * Math.max(0.015, progress);
  ctx.strokeStyle = 'rgba(126, 200, 232, 0.72)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.99, startAng, endAng);
  ctx.stroke();

  if (progress >= 0.999) {
    const head = startAng + elapsedSec * 0.36;
    for (let i = 0; i < 18; i++) {
      const f = i / 18;
      ctx.strokeStyle = `rgba(255, 214, 146, ${((1 - f) * 0.36).toFixed(3)})`;
      ctx.lineWidth = 2.0 * (1 - f * 0.6);
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.99, head - (f + 0.055) * 0.95, head - f * 0.95);
      ctx.stroke();
    }
  }

  // Exact 1,417 popping dots filling inside the circle
  const coords = variant === 'grid' ? dots.gridXY : dots.radialXY;
  const popWindow = 58; // recent dots pop warm champagne-gold then settle silver-blue
  const dotBaseR = variant === 'grid' ? Math.max(1.2, r * 0.0086) : Math.max(1.25, r * 0.009);
  for (let i = 0; i < revealed; i++) {
    const px = cx + coords[i * 2] * r;
    const py = cy + coords[i * 2 + 1] * r;
    const age = revealed - 1 - i;
    if (age < popWindow && progress < 1) {
      const fresh = 1 - age / popWindow;
      const rad = dotBaseR * (1 + fresh * 1.15);
      ctx.fillStyle = `rgba(255, 224, 158, ${(0.5 + 0.5 * fresh).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, TAU);
      ctx.fill();
    } else {
      const shimmer = 0.85 + 0.15 * Math.sin(elapsedSec * 1.2 + i * 0.37);
      const alpha = (variant === 'grid' ? 0.44 : 0.48) * shimmer;
      ctx.fillStyle = `rgba(154, 206, 238, ${alpha.toFixed(3)})`;
      ctx.fillRect(px - dotBaseR, py - dotBaseR, dotBaseR * 2, dotBaseR * 2);
    }
  }

  // Faint unlit ghost dot matrix hints ahead so player senses total scale filling up
  if (revealed < TOTAL_PRIOR_COPIES) {
    ctx.fillStyle = 'rgba(130, 174, 208, 0.075)';
    for (let i = revealed; i < TOTAL_PRIOR_COPIES; i += 2) {
      const px = cx + coords[i * 2] * r;
      const py = cy + coords[i * 2 + 1] * r;
      ctx.fillRect(px - 0.85, py - 0.85, 1.7, 1.7);
    }
  }

  // Current copy (#1419) glowing warm gold beacon at the outer arc tip
  const tipX = cx + Math.cos(endAng) * (r * 0.99);
  const tipY = cy + Math.sin(endAng) * (r * 0.99);
  ctx.strokeStyle = 'rgba(244, 198, 122, 0.65)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(tipX, tipY, 7 + Math.sin(elapsedSec * 3) * 1.4, 0, TAU);
  ctx.stroke();
  ctx.fillStyle = '#ffe5b2';
  ctx.beginPath();
  ctx.arc(tipX, tipY, 3.0, 0, TAU);
  ctx.fill();

  // Crisp centered time & copy scale readout
  ctx.textAlign = 'center';
  ctx.font = '500 26px "Iowan Old Style", Georgia, serif';
  ctx.fillStyle = '#f4f8fc';
  ctx.fillText(years.toLocaleString(), cx, cy - 8);

  ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(176, 212, 238, 0.78)';
  ctx.fillText('YEARS ELAPSED', cx, cy + 9);

  ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(244, 198, 122, 0.9)';
  ctx.fillText(`${revealed.toLocaleString()} / 1,417 PRIOR COPIES`, cx, cy + 28);

  // Lower-left caption matching WakeupBriefingCanvas
  const leftPad = Math.max(24, w * 0.035);
  const bottomY = h - Math.max(26, h * 0.05);
  ctx.textAlign = 'left';
  ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(126, 200, 232, 0.85)';
  ctx.fillText('02 // DEEP TIME', leftPad, bottomY - 15);
  ctx.fillStyle = 'rgba(226, 236, 246, 0.92)';
  ctx.fillText('41,802 YEARS ELAPSED · 1,417 PRIOR COPIES', leftPad, bottomY);
}

export type ModernApertureVariant = 'focus_pull' | 'electronic_sweep' | 'horizon_unfold';

export function computeApertureBlurPx(p: number, variant: ModernApertureVariant): number {
  const k = clamp01(p);
  if (variant === 'focus_pull') {
    const base = 12 * Math.pow(1 - k, 1.85);
    const hunt = 2.2 * Math.exp(-Math.pow((k - 0.56) / 0.11, 2));
    return Math.max(0, base + hunt);
  }
  if (variant === 'electronic_sweep') {
    return Math.max(0, 10 * (1 - smootherstep(0.06, 0.92, k)));
  }
  return Math.max(0, 9 * (1 - easeOutCubic(k)));
}

/**
 * Phase 5 (anim_aperture): Modern 2D electronic calibration graphics paired with live CSS blur veil
 * over the pure drifting starfield (zero pretend physical iris, zero black hole behind the transition).
 */
export function drawModernAperture(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  progress: number,
  elapsedSec: number,
  variant: ModernApertureVariant,
): void {
  const p = clamp01(progress);
  const fade = 1 - smootherstep(0.76, 1.0, p);
  if (fade <= 0.01) return;

  const cx = w * 0.5;
  const cy = h * 0.5;
  const r = Math.min(w, h) * 0.34;
  const expand = 0.86 + p * 0.72;

  ctx.save();
  ctx.globalAlpha = fade;

  // Shared evolved original 6 counter-rotating 2D Zeiss shutter arcs
  const arcR = r * 1.04 * expand;
  const rot = p * 0.55;
  ctx.strokeStyle = 'rgba(220, 238, 252, 0.52)';
  ctx.lineWidth = 1.25;
  for (let q = 0; q < 6; q++) {
    const a0 = q * (Math.PI / 3) + 0.18 + (q % 2 === 0 ? rot : -rot);
    ctx.beginPath();
    ctx.arc(cx, cy, arcR, a0, a0 + 0.28);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(182, 220, 246, 0.34)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.86 * expand, 0, TAU);
  ctx.stroke();

  if (variant === 'focus_pull') {
    // Sleek autofocus corner brackets pulling tightly toward focus lock
    const bSpan = r * (0.72 - p * 0.14) * (0.95 + 0.22 * p);
    const arm = 18;
    ctx.strokeStyle = p > 0.7 ? 'rgba(142, 238, 206, 0.82)' : 'rgba(244, 198, 122, 0.78)';
    ctx.lineWidth = 1.3;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bx = cx + sx * bSpan;
        const by = cy + sy * bSpan;
        ctx.beginPath();
        ctx.moveTo(bx - sx * arm, by);
        ctx.lineTo(bx, by);
        ctx.lineTo(bx, by - sy * arm);
        ctx.stroke();
      }
    }
    // Fine electronic gain bars along the bottom horizon
    const barW = 140;
    const barY = cy + r * 0.92;
    ctx.fillStyle = 'rgba(176, 212, 240, 0.18)';
    ctx.fillRect(cx - barW * 0.5, barY, barW, 2);
    ctx.fillStyle = p > 0.72 ? 'rgba(142, 238, 206, 0.88)' : 'rgba(244, 198, 122, 0.84)';
    ctx.fillRect(cx - barW * 0.5, barY, barW * p, 2);

    ctx.textAlign = 'center';
    ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(218, 236, 250, 0.82)';
    ctx.fillText(p > 0.72 ? 'FOCUS LOCKED' : 'FOCUS · ADJUSTING', cx, barY + 18);
  } else if (variant === 'electronic_sweep') {
    // Expanding radial clarity ring + twin phase-alignment ticks
    const sweepR = r * (0.35 + p * 1.15);
    ctx.strokeStyle = 'rgba(138, 224, 248, 0.72)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, sweepR, 0, TAU);
    ctx.stroke();

    // Electronic Vernier tick ring rotating softly
    const tickCount = 48;
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * TAU - elapsedSec * 0.14;
      const major = i % 4 === 0;
      const r0 = sweepR + 5;
      const r1 = r0 + (major ? 10 : 4.5);
      ctx.strokeStyle = major ? 'rgba(244, 200, 126, 0.65)' : 'rgba(164, 212, 240, 0.34)';
      ctx.lineWidth = major ? 1.1 : 0.8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(148, 226, 246, 0.86)';
    ctx.fillText(p > 0.74 ? 'VIEW CLEAR' : 'SIGNAL · TUNING', cx, cy + Math.min(h * 0.42, sweepR + 28));
  } else {
    // Breath blur + sleek horizontal leveling hairline with micro-vernier ticks
    ctx.strokeStyle = 'rgba(244, 202, 134, 0.46)';
    ctx.setLineDash([3, 7]);
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.64 * expand, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);

    const lineHalf = r * (0.65 + p * 0.85);
    ctx.strokeStyle = 'rgba(218, 236, 250, 0.48)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - lineHalf, cy);
    ctx.lineTo(cx - 26, cy);
    ctx.moveTo(cx + 26, cy);
    ctx.lineTo(cx + lineHalf, cy);
    ctx.stroke();

    for (let k = 1; k <= 5; k++) {
      const xOff = k * (lineHalf * 0.16) + 28;
      if (xOff > lineHalf) break;
      ctx.strokeStyle = 'rgba(244, 202, 134, 0.45)';
      ctx.beginPath();
      ctx.moveTo(cx - xOff, cy - 4);
      ctx.lineTo(cx - xOff, cy + 4);
      ctx.moveTo(cx + xOff, cy - 4);
      ctx.lineTo(cx + xOff, cy + 4);
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(235, 212, 174, 0.82)';
    ctx.fillText(p > 0.72 ? 'READY' : 'HORIZON · ADJUSTING', cx, cy + r * 0.94);
  }

  ctx.restore();
}
