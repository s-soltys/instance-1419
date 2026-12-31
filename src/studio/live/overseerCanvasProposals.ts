import {
  drawEpochsMatrixSmooth,
  type SmoothEpochMatrix,
} from '../../ui/views/wakeupBriefingEffects';

const TAU = Math.PI * 2;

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
 * Phase 2 Proposal A wrapper: paints matching dark schematic backdrop, crosshairs,
 * and lower-left caption around the shared smooth zero-click 1,417-dot matrix with radial breath.
 */
export function drawEpochsBreathProposal(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  elapsedSec: number,
  runAgeSec: number,
  matrix: SmoothEpochMatrix,
): void {
  const { cx, cy, r } = getSchematicFrame(w, h);
  ctx.fillStyle = 'rgba(3, 6, 12, 0.84)';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(170, 206, 236, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - r * 1.42, cy);
  ctx.lineTo(cx + r * 1.42, cy);
  ctx.moveTo(cx, cy - r * 1.32);
  ctx.lineTo(cx, cy + r * 1.32);
  ctx.stroke();

  drawEpochsMatrixSmooth(ctx, cx, cy, r, elapsedSec, runAgeSec, matrix, true);

  const leftPad = Math.max(24, w * 0.035);
  const bottomY = h - Math.max(26, h * 0.05);
  ctx.textAlign = 'left';
  ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(126, 200, 232, 0.85)';
  ctx.fillText('02 // DEEP TIME', leftPad, bottomY - 15);
  ctx.fillStyle = 'rgba(226, 236, 246, 0.92)';
  ctx.fillText('41,802 YEARS ELAPSED · 1,417 PRIOR COPIES', leftPad, bottomY);
}

export type ModernApertureVariant = 'electronic_sweep' | 'sweep_magnifier' | 'sweep_luminous';

export interface ApertureOpticalState {
  sweepR: number;
  outerBlurPx: number;
  outerDim: number;
  featherPx: number;
  innerBrightness: number;
  innerGlow: number;
  centerZoom: number;
}

/**
 * Computes radial masked blur & center zoom optics for Phase 5 (anim_aperture):
 * OUTSIDE circle = noticeably more blurred & darker;
 * INSIDE circle = crisp, lighter, gently magnified toward the center.
 */
export function computeApertureOptics(
  p: number,
  w: number,
  h: number,
  variant: ModernApertureVariant,
  isTransition: boolean,
): ApertureOpticalState {
  const k = clamp01(p);
  const minDim = Math.min(w, h);
  const maxCoverR = Math.hypot(w, h) * 0.62;

  const cfg =
    variant === 'sweep_magnifier'
      ? { baseBlur: 18, baseDim: 0.54, feather: 18, innerBright: 1.34, glow: 0.13, zoom: 1.26, previewFrac: 0.31 }
      : variant === 'sweep_luminous'
        ? { baseBlur: 15, baseDim: 0.42, feather: 56, innerBright: 1.28, glow: 0.11, zoom: 1.15, previewFrac: 0.34 }
        : { baseBlur: 16, baseDim: 0.46, feather: 24, innerBright: 1.26, glow: 0.09, zoom: 1.18, previewFrac: 0.33 };

  if (!isTransition) {
    // Calm breathing static preview clearly demonstrating blurred dark surround vs bright zoomed core
    const breathe = Math.sin(k * TAU);
    return {
      sweepR: minDim * (cfg.previewFrac + breathe * 0.022),
      outerBlurPx: cfg.baseBlur,
      outerDim: cfg.baseDim,
      featherPx: cfg.feather,
      innerBrightness: cfg.innerBright,
      innerGlow: cfg.glow,
      centerZoom: cfg.zoom + breathe * 0.025,
    };
  }

  // Transition into Title: clear circle opens past all viewport corners while zoom settles smoothly to 1.00
  const openEase = smootherstep(0.04, 0.94, k);
  const fadeOut = 1 - smootherstep(0.68, 1.0, k);
  const sweepR = minDim * 0.24 + (maxCoverR - minDim * 0.24) * Math.pow(openEase, 1.18);
  const zoomEase = easeOutCubic(k);

  return {
    sweepR,
    outerBlurPx: cfg.baseBlur * (0.35 + 0.65 * fadeOut),
    outerDim: cfg.baseDim * fadeOut,
    featherPx: cfg.feather + 42 * openEase,
    innerBrightness: 1 + (cfg.innerBright - 1) * fadeOut,
    innerGlow: cfg.glow * fadeOut,
    centerZoom: 1 + (cfg.zoom - 1) * (1 - zoomEase),
  };
}

/**
 * Phase 5 (anim_aperture): Modern 2D Electronic Sweep ring graphics paired directly with
 * the radial masked CSS blur & zoom lens over pure drifting stars (zero black hole).
 */
export function drawModernAperture(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  progress: number,
  elapsedSec: number,
  variant: ModernApertureVariant,
  sweepR: number,
): void {
  const p = clamp01(progress);
  const fade = 1 - smootherstep(0.76, 1.0, p);
  if (fade <= 0.01) return;

  const cx = w * 0.5;
  const cy = h * 0.5;
  const labelY = cy + Math.min(h * 0.43, sweepR + 30);

  ctx.save();
  ctx.globalAlpha = fade;

  // Crisp luminous rim separating the clear bright inside from the blurred dark outside
  const rimGlow = ctx.createRadialGradient(cx, cy, Math.max(2, sweepR - 14), cx, cy, sweepR + 18);
  rimGlow.addColorStop(0, 'rgba(164, 228, 255, 0)');
  rimGlow.addColorStop(0.45, variant === 'sweep_luminous' ? 'rgba(190, 236, 255, 0.26)' : 'rgba(150, 224, 248, 0.16)');
  rimGlow.addColorStop(1, 'rgba(164, 228, 255, 0)');
  ctx.fillStyle = rimGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, sweepR + 18, 0, TAU);
  ctx.fill();

  // Main clarity ring edge
  ctx.strokeStyle = variant === 'sweep_luminous' ? 'rgba(202, 240, 255, 0.85)' : 'rgba(148, 226, 250, 0.78)';
  ctx.lineWidth = variant === 'sweep_luminous' ? 1.75 : 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, sweepR, 0, TAU);
  ctx.stroke();

  if (variant === 'electronic_sweep') {
    // Rotating 48-tick electronic vernier ring + delicate inner optical zoom crosshair
    const tickCount = 48;
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * TAU - elapsedSec * 0.15;
      const major = i % 4 === 0;
      const r0 = sweepR + 5;
      const r1 = r0 + (major ? 11 : 5);
      ctx.strokeStyle = major ? 'rgba(244, 200, 126, 0.74)' : 'rgba(164, 214, 242, 0.36)';
      ctx.lineWidth = major ? 1.15 : 0.8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    // Fine 6-segment counter-rotating lens reticle just inside the circle
    ctx.strokeStyle = 'rgba(220, 238, 252, 0.44)';
    ctx.lineWidth = 1.05;
    for (let q = 0; q < 6; q++) {
      const a0 = q * (Math.PI / 3) + 0.18 + (q % 2 === 0 ? elapsedSec * 0.11 : -elapsedSec * 0.11);
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(12, sweepR - 14), a0, a0 + 0.32);
      ctx.stroke();
    }

    drawInnerCrosshair(ctx, cx, cy, sweepR * 0.24, 0.42);
    ctx.textAlign = 'center';
    ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(164, 230, 250, 0.9)';
    ctx.fillText(p > 0.74 ? 'VIEW CLEAR' : 'SIGNAL · TUNING', cx, labelY);
  } else if (variant === 'sweep_magnifier') {
    // Twin counter-rotating diopter rings emphasizing stronger 1.26x center zoom
    const innerR = Math.max(24, sweepR * 0.74);
    ctx.strokeStyle = 'rgba(244, 202, 130, 0.56)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, TAU);
    ctx.stroke();

    // Inward magnification ticks guiding eye to zoomed core
    const ticks = 36;
    for (let i = 0; i < ticks; i++) {
      const a = (i / ticks) * TAU + elapsedSec * 0.12;
      const major = i % 3 === 0;
      const rOuter = sweepR - 3;
      const rInner = rOuter - (major ? 12 : 5);
      ctx.strokeStyle = major ? 'rgba(248, 212, 146, 0.72)' : 'rgba(176, 224, 248, 0.34)';
      ctx.lineWidth = major ? 1.15 : 0.8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
      ctx.lineTo(cx + Math.cos(a) * rInner, cy + Math.sin(a) * rInner);
      ctx.stroke();
    }

    // Counter-rotating outer calibration arcs
    ctx.strokeStyle = 'rgba(156, 224, 248, 0.55)';
    ctx.lineWidth = 1.3;
    for (let q = 0; q < 4; q++) {
      const a0 = q * (Math.PI / 2) + 0.25 - elapsedSec * 0.18;
      ctx.beginPath();
      ctx.arc(cx, cy, sweepR + 10, a0, a0 + 0.58);
      ctx.stroke();
    }

    drawInnerCrosshair(ctx, cx, cy, sweepR * 0.28, 0.52);
    ctx.textAlign = 'center';
    ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(248, 216, 158, 0.9)';
    ctx.fillText(p > 0.74 ? 'VIEW CLEAR' : 'ZOOM · ADJUSTING', cx, labelY);
  } else {
    // Feathered iris with luminous pearl-blue aura and segmented lock arcs
    ctx.strokeStyle = 'rgba(198, 238, 255, 0.28)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, sweepR + 4, 0, TAU);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(244, 206, 144, 0.76)';
    ctx.lineWidth = 1.45;
    for (let q = 0; q < 6; q++) {
      const a0 = q * (Math.PI / 3) + 0.14 + elapsedSec * 0.14;
      ctx.beginPath();
      ctx.arc(cx, cy, sweepR + 16, a0, a0 + 0.42);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(176, 228, 252, 0.34)';
    ctx.setLineDash([2, 8]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, sweepR * 0.84, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);

    drawInnerCrosshair(ctx, cx, cy, sweepR * 0.2, 0.36);
    ctx.textAlign = 'center';
    ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(206, 240, 255, 0.9)';
    ctx.fillText(p > 0.74 ? 'VIEW CLEAR' : 'SIGNAL · TUNING', cx, labelY);
  }

  ctx.restore();
}

function drawInnerCrosshair(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  arm: number,
  alpha: number,
): void {
  const gap = 10;
  ctx.strokeStyle = `rgba(220, 242, 255, ${alpha.toFixed(3)})`;
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.moveTo(cx - arm, cy);
  ctx.lineTo(cx - gap, cy);
  ctx.moveTo(cx + gap, cy);
  ctx.lineTo(cx + arm, cy);
  ctx.moveTo(cx, cy - arm);
  ctx.lineTo(cx, cy - gap);
  ctx.moveTo(cx, cy + gap);
  ctx.lineTo(cx, cy + arm);
  ctx.stroke();
  ctx.fillStyle = `rgba(255, 228, 174, ${(alpha * 1.4).toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(cx, cy, 2.0, 0, TAU);
  ctx.fill();
}
