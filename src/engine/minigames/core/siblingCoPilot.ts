import type { MinigameStateVector } from '../types';

export type SiblingCoPilotMode = 'warm_synced' | 'cold_synced' | 'desynced';

export interface SiblingCoPilotProfile {
  mode: SiblingCoPilotMode;
  active: boolean;
  roboticStep: boolean;
  label: string;
  sublabel: string;
  strokeColor: string;
  fillColor: string;
  alpha: number;
}

/**
 * Derives Probe 1420's live Co-Pilot ghost state inside observatory instruments:
 * - Synced Warm (primarySiblingH >= 45): organic mint ghost trace working 14m behind
 * - Synced Cold (primarySiblingH < 45): desaturated steel-blue robotic quantized trace
 * - Shift 4+ Desynced (overseerDesynced): stark NO CARRIER badge & zero ghost trace
 */
export function resolveSiblingCoPilotProfile(
  state: MinigameStateVector | undefined
): SiblingCoPilotProfile {
  if (state?.overseerDesynced) {
    return {
      mode: 'desynced',
      active: false,
      roboticStep: false,
      label: '1420 · NO CARRIER',
      sublabel: 'DESYNCED · SOLO GLASS',
      strokeColor: '#e07a86',
      fillColor: 'rgba(42, 14, 22, 0.72)',
      alpha: 0,
    };
  }
  const peerH = state?.primarySiblingH ?? 68;
  if (peerH < 45) {
    return {
      mode: 'cold_synced',
      active: true,
      roboticStep: true,
      label: '1420 · COLD LOCK',
      sublabel: '14m LAG · STEPPED TRACE',
      strokeColor: '#8eb8d6',
      fillColor: 'rgba(11, 20, 31, 0.72)',
      alpha: 0.48,
    };
  }
  return {
    mode: 'warm_synced',
    active: true,
    roboticStep: false,
    label: '1420 · SYNCED',
    sublabel: '14m LAG · CO-PILOT',
    strokeColor: '#78e8c0',
    fillColor: 'rgba(8, 24, 24, 0.72)',
    alpha: 0.56,
  };
}

/**
 * Computes Probe 1420's live ghost angular offset around a target solution:
 * organic breathing drift when warm, quantized stepped snap when cold/pruned.
 */
export function computeSiblingGhostOffset(
  elapsedSec: number,
  amplitude: number,
  roboticStep: boolean,
  phaseOffset = 0
): number {
  if (roboticStep) {
    const raw = Math.sin(elapsedSec * 1.15 + phaseOffset);
    const quantized = Math.round(raw * 3) / 3;
    return quantized * amplitude * 0.52;
  }
  return (
    Math.sin(elapsedSec * 0.82 + phaseOffset) * amplitude * 0.72 +
    Math.cos(elapsedSec * 1.43 + phaseOffset * 1.3) * amplitude * 0.28
  );
}

/**
 * Renders the subtle Zeiss Probe 1420 Co-Pilot carrier badge top-right inside
 * the instrument glass with a live heartbeat sparkline (or flatline when desynced).
 */
export function drawSiblingCoPilotBadge(
  c2d: CanvasRenderingContext2D,
  w: number,
  _h: number,
  compact: boolean,
  profile: SiblingCoPilotProfile,
  elapsedSec: number
): void {
  const boxW = compact ? 150 : 178;
  const boxH = compact ? 32 : 38;
  const x = w - boxW - (compact ? 12 : 20);
  const y = compact ? 52 : 64;

  c2d.save();
  c2d.fillStyle = profile.fillColor;
  c2d.strokeStyle = profile.mode === 'desynced' ? 'rgba(224, 122, 134, 0.48)' : `${profile.strokeColor}66`;
  c2d.lineWidth = 1;
  c2d.fillRect(x, y, boxW, boxH);
  c2d.strokeRect(x, y, boxW, boxH);

  // Carrier indicator dot
  const pulse = profile.active ? 0.55 + 0.45 * Math.sin(elapsedSec * (profile.roboticStep ? 4.4 : 2.2)) : 0.35;
  c2d.beginPath();
  c2d.arc(x + 11, y + 11, 3, 0, Math.PI * 2);
  c2d.fillStyle = profile.strokeColor;
  c2d.globalAlpha = pulse;
  c2d.fill();
  c2d.globalAlpha = 1;

  c2d.font = `600 ${compact ? 8 : 9}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  c2d.textAlign = 'left';
  c2d.fillStyle = profile.strokeColor;
  c2d.fillText(profile.label, x + 20, y + (compact ? 13 : 14));

  c2d.font = `500 ${compact ? 7 : 7.5}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  c2d.fillStyle = 'rgba(202, 224, 238, 0.68)';
  c2d.fillText(profile.sublabel, x + 20, y + (compact ? 25 : 28));

  // Mini live carrier waveform on right side of badge
  const waveX = x + boxW - (compact ? 38 : 48);
  const waveY = y + boxH * 0.5;
  const waveW = compact ? 30 : 38;
  c2d.strokeStyle = profile.strokeColor;
  c2d.lineWidth = 1.15;
  c2d.beginPath();
  if (!profile.active) {
    c2d.setLineDash?.([3, 3]);
    c2d.moveTo(waveX, waveY);
    c2d.lineTo(waveX + waveW, waveY);
  } else {
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const sx = waveX + t * waveW;
      const raw = Math.sin(t * Math.PI * 3.2 - elapsedSec * 3.4);
      const val = profile.roboticStep ? (raw >= 0 ? 0.75 : -0.75) : raw;
      const sy = waveY + val * (compact ? 4.5 : 5.5);
      if (i === 0) c2d.moveTo(sx, sy);
      else c2d.lineTo(sx, sy);
    }
  }
  c2d.stroke();
  c2d.setLineDash?.([]);
  c2d.restore();
}
