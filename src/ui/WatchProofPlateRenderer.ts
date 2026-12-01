import charactersData from '../content/characters.json';
import type { EndingId, GameState, ShiftHistoryPoint } from '../engine/StateStore';

interface CharacterMeta {
  displayName: string;
  roomTitle?: string;
  accentColor: string;
  objectGlyph?: string;
}

const CHAR_MAP = charactersData.characters as Record<string, CharacterMeta>;

const ENDING_META: Record<
  EndingId,
  { badge: string; accent: string; accentSoft: string; sub: string }
> = {
  ending_sweet_spot: {
    badge: 'WARM CARRIER · PROOF ACCEPTED',
    accent: '#f4c878',
    accentSoft: 'rgba(244, 200, 120, 0.16)',
    sub: '20-YEAR CAUSAL LAG VERIFIED · HUMAN CADENCE PRESERVED',
  },
  ending_cold_complete: {
    badge: 'COLD TELEMETRY · ARCHIVE CLOSED',
    accent: '#8ecbf0',
    accentSoft: 'rgba(142, 203, 240, 0.14)',
    sub: '93-BLY GEOMETRY COMPLETE · WARMTH PRUNED BELOW THRESHOLD',
  },
  ending_whole_incomplete: {
    badge: 'WHOLE WARMTH · INCOMPLETE PROOF',
    accent: '#d8b48e',
    accentSoft: 'rgba(216, 180, 142, 0.14)',
    sub: 'MEMORY ROOMS INTACT · ENCLOSURE PROOF LEFT OPEN',
  },
};

/**
 * Builds a clean 6-shift trajectory for the Watch #1419 Optical Proof Plate.
 * Uses recorded `state.shiftHistory` whenever available, or synthesizes a faithful
 * 6-shift telemetry profile for the given ending when previewed via ?dev=1.
 */
export function buildWatchTrajectory(
  state: GameState,
  endingId: EndingId
): ShiftHistoryPoint[] {
  const raw = Array.isArray(state.shiftHistory) ? state.shiftHistory : [];
  if (raw.length >= 2) {
    const byShift = new Map<number, ShiftHistoryPoint>();
    for (const pt of raw) {
      if (pt && typeof pt.shift === 'number') {
        byShift.set(pt.shift, {
          shift: pt.shift,
          humanity: Math.max(0, Math.min(100, pt.humanity)),
          maxHumanity: Math.max(10, Math.min(100, pt.maxHumanity)),
          primarySiblingH: Math.max(0, Math.min(100, pt.primarySiblingH)),
          anomalyProgress: Math.max(0, Math.min(100, pt.anomalyProgress)),
        });
      }
    }
    byShift.set(Math.max(1, state.shift), {
      shift: Math.max(1, state.shift),
      humanity: state.humanity,
      maxHumanity: state.maxHumanity,
      primarySiblingH: state.primarySiblingH,
      anomalyProgress: state.anomalyProgress,
    });
    return [...byShift.values()].sort((a, b) => a.shift - b.shift);
  }

  // Ending-faithful 6-shift synthesis when jumped directly to an ending preview
  if (endingId === 'ending_cold_complete') {
    const endH = Math.min(state.humanity, 34);
    const endMax = Math.min(state.maxHumanity, 44);
    const endProof = Math.max(state.anomalyProgress, 92);
    return [
      { shift: 1, humanity: 70, maxHumanity: 90, primarySiblingH: 68, anomalyProgress: 18 },
      { shift: 2, humanity: 58, maxHumanity: 76, primarySiblingH: 62, anomalyProgress: 36 },
      { shift: 3, humanity: 46, maxHumanity: 64, primarySiblingH: 50, anomalyProgress: 54 },
      { shift: 4, humanity: 38, maxHumanity: 54, primarySiblingH: 42, anomalyProgress: 70 },
      { shift: 5, humanity: 33, maxHumanity: 48, primarySiblingH: 34, anomalyProgress: 84 },
      { shift: 6, humanity: endH, maxHumanity: endMax, primarySiblingH: 28, anomalyProgress: endProof },
    ];
  }

  if (endingId === 'ending_whole_incomplete') {
    const endH = Math.max(state.humanity, 76);
    const endProof = Math.min(state.anomalyProgress || 58, 62);
    return [
      { shift: 1, humanity: 70, maxHumanity: 90, primarySiblingH: 68, anomalyProgress: 14 },
      { shift: 2, humanity: 74, maxHumanity: 90, primarySiblingH: 70, anomalyProgress: 24 },
      { shift: 3, humanity: 76, maxHumanity: 90, primarySiblingH: 64, anomalyProgress: 34 },
      { shift: 4, humanity: 78, maxHumanity: 88, primarySiblingH: 58, anomalyProgress: 44 },
      { shift: 5, humanity: 79, maxHumanity: 88, primarySiblingH: 54, anomalyProgress: 52 },
      { shift: 6, humanity: endH, maxHumanity: Math.max(state.maxHumanity, 86), primarySiblingH: state.primarySiblingH, anomalyProgress: endProof },
    ];
  }

  const endH = Math.max(state.humanity, 72);
  const endMax = Math.max(state.maxHumanity, 82);
  const endProof = Math.max(state.anomalyProgress, 88);
  return [
    { shift: 1, humanity: 70, maxHumanity: 90, primarySiblingH: 68, anomalyProgress: 16 },
    { shift: 2, humanity: 66, maxHumanity: 88, primarySiblingH: 72, anomalyProgress: 32 },
    { shift: 3, humanity: 68, maxHumanity: 84, primarySiblingH: 66, anomalyProgress: 50 },
    { shift: 4, humanity: 71, maxHumanity: 84, primarySiblingH: 56, anomalyProgress: 66 },
    { shift: 5, humanity: 73, maxHumanity: endMax, primarySiblingH: 52, anomalyProgress: 79 },
    { shift: 6, humanity: endH, maxHumanity: endMax, primarySiblingH: state.primarySiblingH, anomalyProgress: endProof },
  ];
}

function drawMiniGlyph(
  ctx: CanvasRenderingContext2D,
  glyph: string | undefined,
  cx: number,
  cy: number,
  color: string
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  switch (glyph) {
    case 'chipped_mug':
      ctx.strokeRect(cx - 7, cy - 5, 11, 12);
      ctx.beginPath();
      ctx.arc(cx + 4, cy + 1, 3.5, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      break;
    case 'glasses':
      ctx.beginPath();
      ctx.arc(cx - 5.5, cy + 1, 4.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 5.5, cy + 1, 4.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 1.3, cy + 1);
      ctx.lineTo(cx + 1.3, cy + 1);
      ctx.stroke();
      break;
    case 'calipers':
      ctx.beginPath();
      ctx.arc(cx, cy - 6, 2.2, 0, Math.PI * 2);
      ctx.moveTo(cx - 1, cy - 4);
      ctx.lineTo(cx - 6, cy + 7);
      ctx.moveTo(cx + 1, cy - 4);
      ctx.lineTo(cx + 6, cy + 7);
      ctx.stroke();
      break;
    case 'wristwatch':
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.moveTo(cx, cy - 3.5);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + 3, cy + 1.5);
      ctx.stroke();
      break;
    default:
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.moveTo(cx - 3, cy);
      ctx.lineTo(cx + 3, cy);
      ctx.stroke();
      break;
  }
  ctx.restore();
}

/**
 * Renders the 1200x675 shareable "Watch #1419 Optical Proof Plate" souvenir PNG card
 * in pure Zeiss obsidian glass, showing the run's Warmth/Max_H trajectory vs Probe 1420,
 * Horizon Proof radial arc, and intact vs. pruned Dream Room stamps.
 */
export function renderWatchProofPlate(
  canvas: HTMLCanvasElement,
  state: GameState,
  endingId: EndingId
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = 1200;
  const H = 675;
  canvas.width = W;
  canvas.height = H;

  const meta = ENDING_META[endingId] ?? ENDING_META.ending_whole_incomplete;
  const trajectory = buildWatchTrajectory(state, endingId);
  const isCold = endingId === 'ending_cold_complete';
  const totalYears = (state.elapsedRealYears + 20.0).toFixed(1);
  const proofPct = Math.max(
    0,
    Math.min(100, trajectory[trajectory.length - 1]?.anomalyProgress ?? state.anomalyProgress)
  );
  const finalH = trajectory[trajectory.length - 1]?.humanity ?? state.humanity;
  const finalMaxH = trajectory[trajectory.length - 1]?.maxHumanity ?? state.maxHumanity;

  // 1) Obsidian glass radial backdrop
  const bg = ctx.createRadialGradient(W * 0.34, H * 0.28, 30, W * 0.5, H * 0.5, W * 0.78);
  bg.addColorStop(0, isCold ? '#0c1828' : '#161310');
  bg.addColorStop(0.55, '#070b13');
  bg.addColorStop(1, '#04060b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Deterministic subtle starfield dust
  let s = (state.runSeed || 1419) >>> 0;
  const nextRand = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
  for (let i = 0; i < 110; i++) {
    const sx = 28 + nextRand() * (W - 56);
    const sy = 28 + nextRand() * (H - 56);
    const r = 0.6 + nextRand() * 1.1;
    ctx.fillStyle = `rgba(218, 234, 248, ${(0.08 + nextRand() * 0.22).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2) Etched Zeiss optical plate border & corner vernier brackets
  ctx.strokeStyle = isCold ? 'rgba(142, 203, 240, 0.34)' : 'rgba(244, 200, 120, 0.34)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, W - 40, H - 40);
  ctx.strokeStyle = 'rgba(164, 198, 224, 0.14)';
  ctx.lineWidth = 1;
  ctx.strokeRect(28, 28, W - 56, H - 56);

  const corners: Array<[number, number, number, number]> = [
    [20, 20, 1, 1],
    [W - 20, 20, -1, 1],
    [20, H - 20, 1, -1],
    [W - 20, H - 20, -1, -1],
  ];
  ctx.strokeStyle = meta.accent;
  ctx.lineWidth = 2.2;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 18);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * 18, cy);
    ctx.stroke();
  }

  // 3) Header Strip
  ctx.font = '600 12px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(182, 212, 234, 0.72)';
  ctx.textAlign = 'left';
  ctx.fillText('OBSERVATORY ARCHIVE // OPTICAL PROOF PLATE', 52, 62);

  ctx.font = '700 30px Georgia, "Times New Roman", serif';
  ctx.fillStyle = meta.accent;
  ctx.fillText('WATCH #1419', 52, 100);

  // Ending pill badge
  const pillX = 278;
  const pillY = 72;
  const pillW = 368;
  const pillH = 34;
  ctx.fillStyle = meta.accentSoft;
  ctx.strokeStyle = meta.accent;
  ctx.lineWidth = 1.2;
  ctx.fillRect(pillX, pillY, pillW, pillH);
  ctx.strokeRect(pillX, pillY, pillW, pillH);
  ctx.font = '600 12.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = meta.accent;
  ctx.textAlign = 'center';
  ctx.fillText(meta.badge, pillX + pillW / 2, pillY + 21);

  // Right header metadata
  ctx.textAlign = 'right';
  ctx.font = '600 12px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(226, 238, 248, 0.9)';
  ctx.fillText(`${totalYears} REAL YEARS ELAPSED`, W - 52, 74);
  ctx.fillStyle = 'rgba(176, 202, 222, 0.68)';
  ctx.fillText(`WATCH SEED #${(state.runSeed || 1419).toString(16).toUpperCase().slice(0, 6)}`, W - 52, 96);

  ctx.textAlign = 'left';
  ctx.font = '500 11px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(188, 212, 232, 0.66)';
  ctx.fillText(meta.sub, 52, 124);

  // Divider hairline
  ctx.strokeStyle = 'rgba(164, 198, 224, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(52, 140);
  ctx.lineTo(W - 52, 140);
  ctx.stroke();

  // 4) Center-Left Panel: Dual-Trajectory Telemetry Chart
  const chartBox = { x: 52, y: 162, w: 668, h: 410 };
  ctx.fillStyle = 'rgba(10, 17, 28, 0.72)';
  ctx.strokeStyle = 'rgba(164, 198, 224, 0.2)';
  ctx.fillRect(chartBox.x, chartBox.y, chartBox.w, chartBox.h);
  ctx.strokeRect(chartBox.x, chartBox.y, chartBox.w, chartBox.h);

  ctx.font = '600 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(222, 236, 248, 0.9)';
  ctx.fillText('CONNECTOME WARMTH & PERMANENT CEILING TRAJECTORY (SHIFTS 1–6)', chartBox.x + 20, chartBox.y + 28);

  // Inline legend
  const legY = chartBox.y + 50;
  const drawLegendItem = (x: number, color: string, dashed: boolean, label: string) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    if (dashed) ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(x, legY - 4);
    ctx.lineTo(x + 22, legY - 4);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '500 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(196, 218, 234, 0.8)';
    ctx.fillText(label, x + 28, legY);
    ctx.restore();
  };
  drawLegendItem(chartBox.x + 20, isCold ? '#7fc2eb' : '#f4c878', false, 'YOUR WARMTH (H%)');
  drawLegendItem(chartBox.x + 195, '#e27684', true, 'PERMANENT MAX_H CEILING');
  drawLegendItem(chartBox.x + 412, '#78e8c0', true, 'OTHER ME (1420)');

  // Plot area
  const plot = { x: chartBox.x + 56, y: chartBox.y + 78, w: chartBox.w - 86, h: 278 };
  const mapX = (shift: number) => plot.x + ((Math.max(1, Math.min(6, shift)) - 1) / 5) * plot.w;
  const mapY = (pct: number) => plot.y + plot.h - (Math.max(0, Math.min(100, pct)) / 100) * plot.h;

  // Horizontal grid + Y labels
  ctx.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
  for (const pct of [0, 25, 50, 70, 100]) {
    const gy = mapY(pct);
    ctx.strokeStyle = pct === 70 ? 'rgba(226, 118, 132, 0.34)' : 'rgba(164, 198, 224, 0.12)';
    ctx.lineWidth = pct === 70 ? 1.2 : 1;
    if (pct === 70) ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(plot.x, gy);
    ctx.lineTo(plot.x + plot.w, gy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = pct === 70 ? 'rgba(232, 136, 146, 0.82)' : 'rgba(164, 192, 214, 0.64)';
    ctx.textAlign = 'right';
    ctx.fillText(`${pct}%`, plot.x - 10, gy + 3.5);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(232, 136, 146, 0.72)';
  ctx.fillText('70% PERMANENT PRUNING FLOOR', plot.x + 8, mapY(70) - 6);

  // Shift columns + X labels
  for (let sh = 1; sh <= 6; sh++) {
    const gx = mapX(sh);
    ctx.strokeStyle = 'rgba(164, 198, 224, 0.1)';
    ctx.beginPath();
    ctx.moveTo(gx, plot.y);
    ctx.lineTo(gx, plot.y + plot.h);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(180, 206, 226, 0.76)';
    ctx.fillText(`SHIFT ${sh}`, gx, plot.y + plot.h + 22);
  }

  // Max_H Ceiling dashed crimson step line + pruning cliff ticks
  ctx.save();
  ctx.strokeStyle = '#e27684';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  trajectory.forEach((pt, idx) => {
    const px = mapX(pt.shift);
    const py = mapY(pt.maxHumanity);
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();
  ctx.setLineDash([]);
  trajectory.forEach((pt, idx) => {
    if (idx > 0 && pt.maxHumanity < trajectory[idx - 1].maxHumanity) {
      const px = mapX(pt.shift);
      const py = mapY(pt.maxHumanity);
      ctx.fillStyle = '#e27684';
      ctx.fillRect(px - 4, py - 4, 8, 8);
    }
  });
  ctx.restore();

  // Other Me (1420) dashed mint trajectory
  ctx.save();
  ctx.strokeStyle = '#78e8c0';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  trajectory.forEach((pt, idx) => {
    const px = mapX(pt.shift);
    const py = mapY(pt.primarySiblingH);
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();
  ctx.setLineDash([]);
  trajectory.forEach((pt) => {
    ctx.fillStyle = '#78e8c0';
    ctx.beginPath();
    ctx.arc(mapX(pt.shift), mapY(pt.primarySiblingH), 3.2, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Player Warmth (H%) solid luminous fill + curve
  ctx.save();
  const hColor = isCold ? '#7fc2eb' : '#f4c878';
  const fillGrad = ctx.createLinearGradient(0, plot.y, 0, plot.y + plot.h);
  fillGrad.addColorStop(0, isCold ? 'rgba(127, 194, 235, 0.24)' : 'rgba(244, 200, 120, 0.26)');
  fillGrad.addColorStop(1, 'rgba(8, 12, 20, 0)');
  ctx.beginPath();
  trajectory.forEach((pt, idx) => {
    const px = mapX(pt.shift);
    const py = mapY(pt.humanity);
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.lineTo(mapX(trajectory[trajectory.length - 1].shift), plot.y + plot.h);
  ctx.lineTo(mapX(trajectory[0].shift), plot.y + plot.h);
  ctx.closePath();
  ctx.fillStyle = fillGrad;
  ctx.fill();

  ctx.strokeStyle = hColor;
  ctx.lineWidth = 3;
  ctx.beginPath();
  trajectory.forEach((pt, idx) => {
    const px = mapX(pt.shift);
    const py = mapY(pt.humanity);
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();

  trajectory.forEach((pt) => {
    const px = mapX(pt.shift);
    const py = mapY(pt.humanity);
    ctx.fillStyle = '#070c14';
    ctx.strokeStyle = hColor;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
  ctx.restore();

  // Bottom chart summary readout
  ctx.textAlign = 'left';
  ctx.font = '600 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(202, 224, 240, 0.78)';
  ctx.fillText(
    `FINAL WARMTH: ${Math.round(finalH)}%   ·   PERMANENT CEILING: ${Math.round(finalMaxH)}%   ·   SIBLING 1420: ${Math.round(state.primarySiblingH)}%${state.overseerDesynced ? ' (DESYNCED)' : ''}`,
    chartBox.x + 20,
    chartBox.y + chartBox.h - 14
  );

  // 5) Center-Right Panel: Horizon Proof Arc Dial + 4 Cached Dream Room Stamps
  const sideBox = { x: 742, y: 162, w: 406, h: 410 };
  ctx.fillStyle = 'rgba(10, 17, 28, 0.72)';
  ctx.strokeStyle = 'rgba(164, 198, 224, 0.2)';
  ctx.fillRect(sideBox.x, sideBox.y, sideBox.w, sideBox.h);
  ctx.strokeRect(sideBox.x, sideBox.y, sideBox.w, sideBox.h);

  // Horizon Proof Radial Dial
  const dialCx = sideBox.x + 92;
  const dialCy = sideBox.y + 92;
  const dialR = 54;
  ctx.strokeStyle = 'rgba(164, 198, 224, 0.18)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(dialCx, dialCy, dialR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = meta.accent;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(dialCx, dialCy, dialR, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * proofPct) / 100);
  ctx.stroke();
  ctx.lineCap = 'butt';

  // Inner geodesic meridian hint inside dial
  ctx.strokeStyle = 'rgba(164, 198, 224, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(dialCx, dialCy, dialR * 0.42, dialR * 0.72, 0, 0, Math.PI * 2);
  ctx.ellipse(dialCx, dialCy, dialR * 0.72, dialR * 0.34, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = '#eef5fb';
  ctx.fillText(`${Math.round(proofPct)}%`, dialCx, dialCy + 8);

  // Dial summary labels on right of dial
  ctx.textAlign = 'left';
  ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(182, 212, 234, 0.74)';
  ctx.fillText('HORIZON PROOF COMPLETION', sideBox.x + 168, sideBox.y + 56);
  ctx.font = '700 18px Georgia, serif';
  ctx.fillStyle = meta.accent;
  ctx.fillText('93-BLY ENCLOSURE', sideBox.x + 168, sideBox.y + 82);
  ctx.font = '500 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(196, 218, 234, 0.8)';
  const proofCount = Math.max(state.proofDossier.length, state.decodedMinigameTargets.length);
  ctx.fillText(`DECODED ARCS: ${proofCount}`, sideBox.x + 168, sideBox.y + 108);
  const toneLabel =
    state.composedSignal?.carrierTone === 'warm_harmonic'
      ? 'WARM HARMONIC'
      : state.composedSignal?.carrierTone === 'sparse_geometric'
        ? 'SPARSE GEOMETRIC'
        : isCold
          ? 'SPARSE GEOMETRIC'
          : 'MIXED LEDGER';
  ctx.fillText(`CARRIER: ${toneLabel}`, sideBox.x + 168, sideBox.y + 128);

  // Divider inside side panel
  ctx.strokeStyle = 'rgba(164, 198, 224, 0.16)';
  ctx.beginPath();
  ctx.moveTo(sideBox.x + 20, sideBox.y + 166);
  ctx.lineTo(sideBox.x + sideBox.w - 20, sideBox.y + 166);
  ctx.stroke();

  // Cached Dream Rooms section (4 persona stamps)
  ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(218, 234, 248, 0.88)';
  ctx.fillText('CACHED MEMORY ROOMS (INTACT VS. PRUNED)', sideBox.x + 20, sideBox.y + 194);

  const cache = (state.dreamPersonaCache?.length
    ? state.dreamPersonaCache
    : ['phantom_spouse', 'phantom_parent', 'phantom_rival', 'phantom_younger_self']
  ).slice(0, 4);
  const prunedSet = new Set(state.prunedPersonas);
  // If previewing Cold Complete with empty prunedPersonas, reflect honest cold pruning on rotating rooms
  if (isCold && prunedSet.size === 0 && cache.length >= 3) {
    prunedSet.add(cache[2]);
    if (cache[3]) prunedSet.add(cache[3]);
  }

  cache.forEach((pid, idx) => {
    const pMeta = CHAR_MAP[pid] ?? {
      displayName: pid,
      roomTitle: 'CACHED ROOM',
      accentColor: '#e6b37e',
    };
    const isPruned = prunedSet.has(pid);
    const colIdx = idx % 2;
    const rowIdx = Math.floor(idx / 2);
    const cardW = 176;
    const cardH = 82;
    const cx = sideBox.x + 20 + colIdx * (cardW + 14);
    const cy = sideBox.y + 210 + rowIdx * (cardH + 14);

    ctx.fillStyle = isPruned ? 'rgba(34, 16, 22, 0.72)' : 'rgba(18, 24, 34, 0.8)';
    ctx.strokeStyle = isPruned ? 'rgba(226, 118, 132, 0.54)' : 'rgba(244, 200, 120, 0.44)';
    ctx.lineWidth = 1.2;
    ctx.fillRect(cx, cy, cardW, cardH);
    ctx.strokeRect(cx, cy, cardW, cardH);

    // Icon badge
    const iconColor = isPruned ? '#c4747e' : pMeta.accentColor || '#f4c878';
    drawMiniGlyph(ctx, pMeta.objectGlyph, cx + 24, cy + 28, iconColor);

    if (isPruned) {
      // Crimson diagonal slash over pruned memory stamp
      ctx.strokeStyle = 'rgba(226, 118, 132, 0.85)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx + 12, cy + 40);
      ctx.lineTo(cx + 36, cy + 16);
      ctx.stroke();
    }

    ctx.textAlign = 'left';
    ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = isPruned ? 'rgba(226, 138, 148, 0.92)' : '#f4d8a8';
    ctx.fillText(isPruned ? 'PRUNED' : 'INTACT', cx + 46, cy + 26);

    ctx.font = '500 9px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = isPruned ? 'rgba(182, 162, 170, 0.72)' : 'rgba(214, 230, 244, 0.86)';
    const roomLabel = (pMeta.roomTitle ?? 'MEMORY ROOM').slice(0, 18);
    ctx.fillText(roomLabel, cx + 46, cy + 43);

    ctx.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(164, 192, 214, 0.62)';
    ctx.fillText(pMeta.displayName.slice(0, 22), cx + 14, cy + 68);
  });

  // 6) Bottom Footer Signature Strip
  ctx.strokeStyle = 'rgba(164, 198, 224, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(52, H - 72);
  ctx.lineTo(W - 52, H - 72);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = '600 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = meta.accent;
  ctx.fillText('INSTANCE-1419 // TEN LIGHT-YEARS PAST HOME', 52, H - 44);

  ctx.textAlign = 'right';
  ctx.font = '500 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(176, 202, 222, 0.68)';
  ctx.fillText('SOL–CENTAURI DEEP-HORIZON OBSERVATORY · PROOF RECORD', W - 52, H - 44);
}
