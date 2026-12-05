import { describe, expect, it } from 'vitest';
import {
  anomalies,
  characters,
  codexCategories,
  codexEntries,
  dreamPersonaRooms,
  shifts,
  storylets,
  voiceProfiles,
} from '../../src/content';

// src/content/index.ts casts raw JSON to code-side types. These checks back those casts at test time.

const isStr = (v: unknown) => typeof v === 'string' && v.length > 0;
const isNum = (v: unknown) => typeof v === 'number' && Number.isFinite(v);

describe('typed content layer matches the JSON', () => {
  it('characters have the always-present fields', () => {
    for (const [id, c] of Object.entries(characters)) {
      expect([id, isStr(c.displayName), isStr(c.role), isStr(c.accentColor), isStr(c.avatarKind)]).toEqual([
        id,
        true,
        true,
        true,
        true,
      ]);
    }
  });

  it('anomalies have ids, coordinates, tuning and a known showcase type', () => {
    const showcase = new Set(['einstein_ring', 'horizon_lattice', 'home_reference', 'nebula_cloud']);
    for (const a of anomalies) {
      expect(isStr(a.id) && isStr(a.label) && isStr(a.minigameId), a.id).toBe(true);
      expect([a.raDeg, a.decDeg, a.optimalWavelengthNm, a.wavelengthToleranceNm, a.anomalyGain].every(isNum), a.id).toBe(
        true
      );
      expect(showcase.has(a.kind), `${a.id} kind ${a.kind}`).toBe(true);
    }
  });

  it('shifts are numbered 1..n and list their targets', () => {
    shifts.forEach((s, i) => {
      expect(s.shift).toBe(i + 1);
      expect(Array.isArray(s.requiredTargets) && Array.isArray(s.targetAnomalies)).toBe(true);
    });
  });

  it('storylets have a knot, a known mode and a conditions object', () => {
    const modes = new Set(['boot', 'waking_3d', 'dream_2d', 'ending']);
    for (const s of storylets) {
      expect(isStr(s.id) && isStr(s.knot), s.id).toBe(true);
      expect(modes.has(s.mode), `${s.id} mode ${s.mode}`).toBe(true);
      expect(typeof s.conditions).toBe('object');
    }
  });

  it('codex categories and entries have their required fields', () => {
    const cats = new Set(codexCategories.map((c) => c.id));
    for (const e of codexEntries) {
      expect(cats.has(e.category), `${e.id} category ${e.category}`).toBe(true);
      expect(Array.isArray(e.stages) && typeof e.annotations === 'object', e.id).toBe(true);
    }
  });

  it('voice profiles and dream rooms are keyed objects', () => {
    expect(Object.keys(voiceProfiles).length).toBeGreaterThan(0);
    for (const [id, room] of Object.entries(dreamPersonaRooms)) {
      expect([id, isStr(room.roomLabel), isStr(room.imageKey)]).toEqual([id, true, true]);
    }
  });
});
