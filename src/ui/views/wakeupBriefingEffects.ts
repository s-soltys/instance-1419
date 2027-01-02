const TAU = Math.PI * 2;
const TOTAL_PRIOR_COPIES = 1417;
const TOTAL_YEARS = 41802;
const EPOCH_FILL_SEC = 4.6 / 1.2; // 3.833s matching Director's picked 1.2x speed
const DOT_COOL_SEC = 0.95;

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

/**
 * Smooth S-curve with deliberate early centuries, surging mid-epoch acceleration,
 * and zero terminal velocity (f'(1) = 0) so arrival at 41,802 never snaps.
 */
export function smoothEpochCurve(u: number): number {
  const t = clamp01(u);
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const a = Math.pow(t, 1.85);
  const b = Math.pow(1 - t, 1.45);
  return a / (a + b);
}

function solveEpochTimeForFraction(target: number): number {
  if (target <= 0) return 0;
  if (target >= 1) return EPOCH_FILL_SEC;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) * 0.5;
    if (smoothEpochCurve(mid) < target) lo = mid;
    else hi = mid;
  }
  return ((lo + hi) * 0.5) * EPOCH_FILL_SEC;
}

export interface SmoothEpochMatrix {
  gridXY: Float32Array;
  birthSec: Float32Array;
  radialNorm: Float32Array;
  milestoneSec: readonly [number, number, number];
}

export function buildSmoothEpochMatrix(): SmoothEpochMatrix {
  const candidates: Array<{ x: number; y: number; r: number; ang: number }> = [];
  const step = 0.0365;
  for (let gx = -26; gx <= 26; gx++) {
    for (let gy = -26; gy <= 26; gy++) {
      const x = gx * step;
      const y = gy * step;
      const r = Math.hypot(x, y);
      const ovalR = Math.hypot(x / 1.18, y / 0.86);
      if (r <= 0.935 && ovalR >= 0.345) {
        candidates.push({ x, y, r, ang: Math.atan2(y, x) });
      }
    }
  }
  candidates.sort((a, b) => a.r - b.r || a.ang - b.ang);

  const gridXY = new Float32Array(TOTAL_PRIOR_COPIES * 2);
  const birthSec = new Float32Array(TOTAL_PRIOR_COPIES);
  const radialNorm = new Float32Array(TOTAL_PRIOR_COPIES);

  for (let i = 0; i < TOTAL_PRIOR_COPIES; i++) {
    const srcIdx = Math.min(
      candidates.length - 1,
      Math.floor((i * candidates.length) / TOTAL_PRIOR_COPIES),
    );
    const pt = candidates[srcIdx];
    gridXY[i * 2] = pt.x;
    gridXY[i * 2 + 1] = pt.y;
    radialNorm[i] = clamp01((pt.r - 0.34) / 0.6);
    birthSec[i] = solveEpochTimeForFraction((i + 0.5) / TOTAL_PRIOR_COPIES);
  }

  return {
    gridXY,
    birthSec,
    radialNorm,
    milestoneSec: [
      solveEpochTimeForFraction(0.24),
      solveEpochTimeForFraction(0.6),
      EPOCH_FILL_SEC,
    ],
  };
}

/**
 * Phase 1 (anim_transfer) applied effect:
 * Tight Braided Harmonics at 25% opacity and 2.0x speed, anchored strictly
 * from waveStartX (cx - r * 0.36) to the outer calibration circle (cx + r * 1.12).
 */
export function drawTransferBraidedHarmonics(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  elapsedSec: number,
  rampAlpha = 1,
): void {
  const effAlpha = 0.25 * clamp01(rampAlpha);
  if (effAlpha <= 0.002) return;

  const t = elapsedSec * 2.0;
  const startX = cx - r * 0.36;
  const waveEndX = cx + r * 0.92;
  const outerEndX = cx + r * 1.12;
  const span = outerEndX - startX;
  const steps = 96;

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= effAlpha;

  // Delicate continuation hairline from waveEndX out to outer circle edge
  ctx.strokeStyle = 'rgba(235, 196, 134, 0.45)';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.moveTo(waveEndX, cy);
  ctx.lineTo(outerEndX, cy);
  ctx.stroke();

  const strands = [
    { freq: 11, speed: 1.9, phase: 0, amp: 0.11, color: 'rgba(244, 194, 118, 0.9)', width: 1.35 },
    { freq: 13.5, speed: -1.4, phase: 2.09, amp: 0.085, color: 'rgba(126, 206, 238, 0.8)', width: 1.1 },
    { freq: 16, speed: 1.1, phase: 4.18, amp: 0.06, color: 'rgba(255, 232, 192, 0.58)', width: 0.9 },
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

  for (let d = 0; d < 3; d++) {
    const s = strands[d];
    const u = (t * 0.24 + d / 3) % 1;
    const pinch = Math.sin(u * Math.PI);
    const px = startX + u * span;
    const py = cy + Math.sin(u * s.freq - t * s.speed + s.phase) * r * s.amp * pinch;
    ctx.fillStyle = d % 2 === 0
      ? `rgba(255, 224, 168, ${(0.95 * pinch).toFixed(3)})`
      : `rgba(156, 226, 250, ${(0.9 * pinch).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, 2.1, 0, TAU);
    ctx.fill();
  }

  for (const ax of [startX, outerEndX]) {
    ctx.strokeStyle = 'rgba(235, 198, 138, 0.72)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(ax, cy, 4.2, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = '#ffe6b8';
    ctx.beginPath();
    ctx.arc(ax, cy, 1.85, 0, TAU);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Phase 2 (anim_epochs) applied effect:
 * Seamless zero-click 1,417-dot matrix cascade decelerating smoothly into 41,802 YEARS ELAPSED.
 * Every dot cools continuously from warm champagne-gold to archival silver-blue using ctx.arc,
 * eliminating shape-swap pops, abrupt milestone resets, and comet spawn clicks.
 */
export function drawEpochsMatrixSmooth(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  elapsedSec: number,
  runAgeSec: number,
  matrix: SmoothEpochMatrix,
  breathingWave = false,
): void {
  const safeAge = Math.max(0, runAgeSec);
  const u = clamp01(safeAge / EPOCH_FILL_SEC);
  const progress = smoothEpochCurve(u);
  const postAge = Math.max(0, safeAge - EPOCH_FILL_SEC);
  const settleBlend = smootherstep(EPOCH_FILL_SEC, EPOCH_FILL_SEC + 2.2, safeAge);

  const years = Math.round(TOTAL_YEARS * progress);
  const revealed = Math.round(TOTAL_PRIOR_COPIES * progress);

  // Soft twilight glow halo
  const halo = ctx.createRadialGradient(cx, cy, r * 0.22, cx, cy, r * 1.48);
  halo.addColorStop(0, 'rgba(235, 186, 118, 0.05)');
  halo.addColorStop(0.55, 'rgba(116, 198, 236, 0.09)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - r * 1.6, cy - r * 1.6, r * 3.2, r * 3.2);

  // Subtle dashed outer calibration ring & solid dial rim
  ctx.strokeStyle = 'rgba(164, 204, 234, 0.14)';
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 8]);
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.12, 0, TAU);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = 'rgba(164, 204, 234, 0.28)';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.965, 0, TAU);
  ctx.stroke();

  // Single-fire continuous milestone ripples (never jump/loop when progress reaches 1)
  for (let mi = 0; mi < matrix.milestoneSec.length; mi++) {
    const mTime = matrix.milestoneSec[mi];
    if (safeAge < mTime) continue;
    const since = (safeAge - mTime) / 1.45;
    if (since > 1) continue;
    const rr = r * (0.36 + easeOutCubic(since) * 0.86);
    const a = (1 - since) * (mi === 2 ? 0.24 : 0.30);
    ctx.strokeStyle = mi === 2
      ? `rgba(244, 198, 122, ${a.toFixed(3)})`
      : `rgba(126, 200, 232, ${a.toFixed(3)})`;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, TAU);
    ctx.stroke();
  }

  // Gentle ambient breath ring fading in smoothly after settlement
  if (settleBlend > 0.01) {
    const breathPhase = (postAge * 0.16) % 1;
    const rr = r * (0.38 + breathPhase * 0.82);
    const a = Math.sin(breathPhase * Math.PI) * (breathingWave ? 0.2 : 0.11) * settleBlend;
    ctx.strokeStyle = `rgba(244, 198, 122, ${a.toFixed(3)})`;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, TAU);
    ctx.stroke();
  }

  // Active outer progress arc
  const startAng = -Math.PI * 0.5;
  const endAng = startAng + TAU * Math.max(0.012, progress);
  ctx.strokeStyle = 'rgba(126, 200, 232, 0.72)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.99, startAng, endAng);
  ctx.stroke();

  // Seamless comet handoff starting directly from the -PI/2 arrival angle
  const cometAlpha = smootherstep(0, 1.8, postAge);
  if (cometAlpha > 0.005) {
    const head = startAng + postAge * 0.38;
    for (let i = 0; i < 18; i++) {
      const f = i / 18;
      ctx.strokeStyle = `rgba(255, 214, 146, ${((1 - f) * 0.34 * cometAlpha).toFixed(3)})`;
      ctx.lineWidth = 2.0 * (1 - f * 0.6);
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.99, head - (f + 0.055) * 0.95, head - f * 0.95);
      ctx.stroke();
    }
  }

  // Exact 1,417 circular dots with continuous birth-age cool-down (never swaps arc <-> fillRect)
  const { gridXY, birthSec, radialNorm } = matrix;
  const dotBaseR = Math.max(1.22, r * 0.0086);
  const waveBand = breathingWave ? (postAge * 0.24) % 1.35 : -10;

  for (let i = 0; i < TOTAL_PRIOR_COPIES; i++) {
    const born = birthSec[i];
    if (safeAge < born) {
      // Faint unlit ghost dot hint so the full matrix scale is legible
      if (i % 2 === 0) {
        const px = cx + gridXY[i * 2] * r;
        const py = cy + gridXY[i * 2 + 1] * r;
        ctx.fillStyle = 'rgba(130, 174, 208, 0.075)';
        ctx.fillRect(px - 0.8, py - 0.8, 1.6, 1.6);
      }
      continue;
    }

    const dotAge = safeAge - born;
    const fresh = Math.max(0, 1 - easeOutCubic(clamp01(dotAge / DOT_COOL_SEC)));
    const px = cx + gridXY[i * 2] * r;
    const py = cy + gridXY[i * 2 + 1] * r;

    let shimmer = 0.86 + 0.14 * Math.sin(elapsedSec * 1.15 + i * 0.37);
    let breathGlow = 0;
    if (breathingWave && settleBlend > 0.01) {
      const dist = Math.abs(radialNorm[i] - waveBand);
      breathGlow = Math.exp(-dist * dist * 42) * settleBlend;
      shimmer += breathGlow * 0.42;
    }

    const warmMix = clamp01(fresh + breathGlow * 0.55);
    const cr = Math.round(154 + (255 - 154) * warmMix);
    const cg = Math.round(206 + (224 - 206) * warmMix);
    const cb = Math.round(238 + (158 - 238) * warmMix);
    const alpha = Math.min(1, (0.44 * shimmer) + fresh * 0.54 + breathGlow * 0.34);
    const rad = dotBaseR * (1 + fresh * 1.05 + breathGlow * 0.42);

    ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, TAU);
    ctx.fill();
  }

  // Glowing beacon smoothly traveling from sweep tip into the orbiting comet head
  const beaconAng = postAge <= 0 ? endAng : startAng + postAge * 0.38;
  const tipX = cx + Math.cos(beaconAng) * (r * 0.99);
  const tipY = cy + Math.sin(beaconAng) * (r * 0.99);
  ctx.strokeStyle = 'rgba(244, 198, 122, 0.65)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(tipX, tipY, 7 + Math.sin(elapsedSec * 2.8) * 1.3, 0, TAU);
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
  ctx.fillText(`${revealed.toLocaleString()} PRIOR COPIES · #1419`, cx, cy + 28);
  ctx.textAlign = 'left';
}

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
 * Phase 5 (anim_aperture) applied effect: Feathered Iris + Luminous Lock
 * with softer outer fade (Director note: "Make the outside a bit less faded out").
 */
export function computeLuminousApertureOptics(
  p: number,
  w: number,
  h: number,
  isTransition: boolean,
): ApertureOpticalState {
  const k = clamp01(p);
  const minDim = Math.min(w, h);
  const maxCoverR = Math.hypot(w, h) * 0.62;
  const baseBlur = 2.1;
  const baseDim = 0.075;
  const feather = 56;
  const innerBright = 1.22;
  const glow = 0.1;
  const zoom = 1.15;
  const previewFrac = 0.34;

  if (!isTransition) {
    const breathe = Math.sin(k * TAU);
    return {
      sweepR: minDim * (previewFrac + breathe * 0.022),
      outerBlurPx: baseBlur,
      outerDim: baseDim,
      featherPx: feather,
      innerBrightness: innerBright,
      innerGlow: glow,
      centerZoom: zoom + breathe * 0.025,
    };
  }

  const openEase = smootherstep(0.04, 0.94, k);
  const fadeOut = 1 - smootherstep(0.68, 1.0, k);
  return {
    sweepR: minDim * previewFrac + (maxCoverR - minDim * previewFrac) * Math.pow(openEase, 1.18),
    outerBlurPx: baseBlur * (0.35 + 0.65 * fadeOut),
    outerDim: baseDim * fadeOut,
    featherPx: feather + 42 * openEase,
    innerBrightness: 1 + (innerBright - 1) * fadeOut,
    innerGlow: glow * fadeOut,
    centerZoom: 1 + (zoom - 1) * (1 - easeOutCubic(k)),
  };
}

/**
 * Draws the Feathered Iris + Luminous Lock reticle ring over the unsealing starfield.
 * Motion speed runs at 1.2× (lock arcs at 0.168 rad/s). Zero shadowBlur.
 */
export function drawFeatheredLuminousAperture(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  progress: number,
  elapsedSec: number,
  sweepR: number,
  cx = w * 0.5, rimOnly = false,
): void {
  const p = clamp01(progress);
  const fade = 1 - smootherstep(0.76, 1.0, p);
  if (fade <= 0.01) return;

  const cy = h * 0.5;
  const labelY = cy + Math.min(h * 0.43, sweepR + 30);

  ctx.save();
  ctx.globalAlpha *= fade;

  const rimGlow = ctx.createRadialGradient(cx, cy, Math.max(2, sweepR - 14), cx, cy, sweepR + 18);
  rimGlow.addColorStop(0, 'rgba(164, 228, 255, 0)');
  rimGlow.addColorStop(0.45, 'rgba(190, 236, 255, 0.26)');
  rimGlow.addColorStop(1, 'rgba(164, 228, 255, 0)');
  ctx.fillStyle = rimGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, sweepR + 18, 0, TAU);
  ctx.fill();

  ctx.strokeStyle = 'rgba(202, 240, 255, 0.85)';
  ctx.lineWidth = 1.75;
  ctx.beginPath();
  ctx.arc(cx, cy, sweepR, 0, TAU);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(198, 238, 255, 0.28)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, sweepR + 4, 0, TAU);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(244, 206, 144, 0.76)';
  ctx.lineWidth = 1.45;
  for (let q = 0; q < 6; q++) {
    const a0 = q * (Math.PI / 3) + 0.14 + elapsedSec * 0.168;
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

  if (rimOnly) { ctx.restore(); return; }
  const arm = sweepR * 0.2;
  const gap = 10;
  ctx.strokeStyle = 'rgba(220, 242, 255, 0.36)';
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
  ctx.fillStyle = 'rgba(255, 228, 174, 0.504)';
  ctx.beginPath();
  ctx.arc(cx, cy, 2.0, 0, TAU);
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(206, 240, 255, 0.9)';
  ctx.fillText(p > 0.74 ? 'VIEW CLEAR' : 'SIGNAL · TUNING', cx, labelY);
  ctx.restore();
}
