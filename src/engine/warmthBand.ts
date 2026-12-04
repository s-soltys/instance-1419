import balance from '../content/balance.json';

/**
 * Single source for the Warmth (H%) bands used across HUD, dream, codex, comms and minigames.
 * Thresholds live in `balance.json` → `minigames.vibeThresholds` (warm >= warmMinH, cold <= coldMaxH).
 */
export type WarmthBand = 'warm' | 'mid' | 'cold';

export function resolveWarmthBand(humanity: number): WarmthBand {
  const th = balance.minigames.vibeThresholds;
  if (humanity >= th.warmMinH) return 'warm';
  if (humanity <= th.coldMaxH) return 'cold';
  return 'mid';
}

export function isWarmBand(humanity: number): boolean {
  return resolveWarmthBand(humanity) === 'warm';
}

export function isColdBand(humanity: number): boolean {
  return resolveWarmthBand(humanity) === 'cold';
}
