import { describe, expect, it } from 'vitest';
import balance from '../../src/content/balance.json';
import { isColdBand, isWarmBand, resolveWarmthBand } from '../../src/engine/warmthBand';
import { resolveVibeMode } from '../../src/engine/minigames/tactilePhysics';

describe('warmthBand single source of truth', () => {
  const { warmMinH, coldMaxH } = balance.minigames.vibeThresholds;

  it('maps H% boundaries from balance.json vibeThresholds', () => {
    expect(resolveWarmthBand(warmMinH)).toBe('warm');
    expect(resolveWarmthBand(warmMinH - 1)).toBe('mid');
    expect(resolveWarmthBand(coldMaxH + 1)).toBe('mid');
    expect(resolveWarmthBand(coldMaxH)).toBe('cold');
    expect(isWarmBand(90)).toBe(true);
    expect(isColdBand(0)).toBe(true);
  });

  it('keeps minigame vibe modes aligned with the shared bands', () => {
    expect(resolveVibeMode(warmMinH)).toBe('warm');
    expect(resolveVibeMode(Math.round((warmMinH + coldMaxH) / 2))).toBe('balanced');
    expect(resolveVibeMode(coldMaxH)).toBe('cold');
  });
});
