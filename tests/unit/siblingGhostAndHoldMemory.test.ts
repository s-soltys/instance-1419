import { describe, expect, it } from 'vitest';
import charactersData from '../../src/content/characters.json';
import {
  computeSiblingGhostOffset,
  resolveSiblingCoPilotProfile,
} from '../../src/engine/minigames/core/siblingCoPilot';
import { DREAM_FRAGMENT } from '../../src/engine/shaders/dreamShaders';

describe('Sibling 1420 Live Co-Pilot Ghost Vector (#2)', () => {
  it('resolves warm_synced luminous mint profile when sibling is warm and synchronized', () => {
    const profile = resolveSiblingCoPilotProfile({
      humanity: 72,
      maxHumanity: 100,
      opticalFidelity: 1,
      primarySiblingH: 74,
      overseerDesynced: false,
    });
    expect(profile.mode).toBe('warm_synced');
    expect(profile.active).toBe(true);
    expect(profile.roboticStep).toBe(false);
    expect(profile.strokeColor).toBe('#78e8c0');
    expect(profile.label).toContain('SYNCED');
    expect(profile.alpha).toBeGreaterThan(0.4);
  });

  it('resolves cold_synced stepped steel-blue profile when primarySiblingH < 45', () => {
    const profile = resolveSiblingCoPilotProfile({
      humanity: 65,
      maxHumanity: 80,
      opticalFidelity: 0.9,
      primarySiblingH: 30,
      overseerDesynced: false,
    });
    expect(profile.mode).toBe('cold_synced');
    expect(profile.active).toBe(true);
    expect(profile.roboticStep).toBe(true);
    expect(profile.strokeColor).toBe('#8eb8d6');
    expect(profile.label).toContain('COLD LOCK');
  });

  it('resolves desynced NO CARRIER profile with zero ghost alpha once Overseer desyncs shifts', () => {
    const profile = resolveSiblingCoPilotProfile({
      humanity: 80,
      maxHumanity: 100,
      opticalFidelity: 1,
      primarySiblingH: 82,
      overseerDesynced: true,
    });
    expect(profile.mode).toBe('desynced');
    expect(profile.active).toBe(false);
    expect(profile.alpha).toBe(0);
    expect(profile.label).toContain('NO CARRIER');
  });

  it('quantizes cold sibling ghost offsets into discrete robotic steps while warm offsets stay smooth', () => {
    const amplitude = 1.0;
    const coldSamples = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((t) =>
      computeSiblingGhostOffset(t, amplitude, true)
    );
    const warmSamples = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((t) =>
      computeSiblingGhostOffset(t, amplitude, false)
    );
    // Cold samples lie on discrete quantized multiples of (amplitude * 0.52) / 3
    const step = (amplitude * 0.52) / 3;
    for (const val of coldSamples) {
      const ratio = val / step;
      expect(Math.abs(ratio - Math.round(ratio))).toBeLessThan(1e-6);
    }
    // Warm samples vary smoothly without collapsing to identical consecutive quantized levels
    const uniqueWarm = new Set(warmSamples.map((v) => v.toFixed(4)));
    expect(uniqueWarm.size).toBe(warmSamples.length);
  });
});

describe('Dream Hold-to-Remember Micro-Mechanic (#9)', () => {
  it('declares uHoldWarmth and honest pruned-face capping inside DREAM_FRAGMENT', () => {
    expect(DREAM_FRAGMENT).toContain('uniform float uHoldWarmth;');
    expect(DREAM_FRAGMENT).toContain('holdBoost');
    expect(DREAM_FRAGMENT).toContain('holdFrostMelt');
    expect(DREAM_FRAGMENT).toContain('hFace');
  });

  it('provides plain-English, canon-safe holdMemoryLine for all 9 Dream Personas', () => {
    const personas = Object.entries(charactersData.characters).filter(
      ([, meta]) => meta.role === 'dream_persona'
    );
    expect(personas.length).toBe(9);
    for (const [id, meta] of personas) {
      const line = (meta as { holdMemoryLine?: string }).holdMemoryLine ?? '';
      expect(line.trim().length, `${id} missing holdMemoryLine`).toBeGreaterThan(20);
      expect(line.length, `${id} holdMemoryLine too verbose`).toBeLessThanOrEqual(140);
      expect(line, `${id} leaks RELATION placeholder`).not.toMatch(/\[RELATION:/i);
      expect(line, `${id} speaks protagonist serial number`).not.toMatch(/\b1419\b/);
    }
  });
});
