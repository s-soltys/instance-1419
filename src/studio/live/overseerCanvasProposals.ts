import {
  drawEpochsMatrixSmooth,
  type SmoothEpochMatrix,
} from '../../ui/views/wakeupBriefingEffects';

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
