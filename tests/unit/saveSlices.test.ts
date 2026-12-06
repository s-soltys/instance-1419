import { beforeEach, describe, expect, it } from 'vitest';
import { createInitialState, StateStore, type GameState } from '../../src/engine/StateStore';
import {
  fromSlicedSave,
  isSlicedSave,
  STATE_SLICES,
  toSlicedSave,
} from '../../src/engine/state/savedSlices';

const V8_KEY = 'instance_1419_state_v8';
const V9_KEY = 'instance_1419_state_v9';

function readV9(): Record<string, Record<string, unknown>> {
  return JSON.parse(localStorage.getItem(V9_KEY) ?? 'null') as Record<string, Record<string, unknown>>;
}

describe('Sliced save format (v9)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('assigns every GameState field to exactly one slice', () => {
    const fields = Object.keys(createInitialState(7)).filter((k) => k !== 'saveSchemaVersion');
    const owned = Object.values(STATE_SLICES).flat() as string[];
    expect(new Set(owned).size).toBe(owned.length);
    expect([...owned].sort()).toEqual([...fields].sort());
  });

  it('round-trips a state through the sliced shape without loss', () => {
    const state: GameState = {
      ...createInitialState(99),
      shift: 4,
      humanity: 41,
      maxHumanity: 54,
      scannedAnomalyIds: ['a', 'b'],
      decodedGrades: { a: 'clean' } as GameState['decodedGrades'],
      prunedPersonas: ['phantom_parent'],
      storyFlags: { met_sibling: true },
      composedSignal: null,
    };
    const sliced = toSlicedSave(state);
    expect(isSlicedSave(sliced)).toBe(true);
    expect(sliced.economy.humanity).toBe(41);
    expect(sliced.dream.prunedPersonas).toEqual(['phantom_parent']);
    expect('humanity' in sliced).toBe(false);
    expect({ ...fromSlicedSave(JSON.parse(JSON.stringify(sliced))), saveSchemaVersion: state.saveSchemaVersion })
      .toEqual(state);
  });

  it('treats flat v8 saves as not sliced and ignores keys a slice does not own', () => {
    expect(isSlicedSave({ saveSchemaVersion: 8, shift: 2, humanity: 70 })).toBe(false);
    expect(isSlicedSave(null)).toBe(false);
    const flat = fromSlicedSave({ economy: { humanity: 50, shift: 6 } } as never);
    expect(flat).toEqual({ humanity: 50 });
  });

  it('migrates a v8 save on load, rewrites it as v9 and clears the v8 key', () => {
    localStorage.setItem(
      V8_KEY,
      JSON.stringify({
        ...createInitialState(3),
        saveSchemaVersion: 8,
        shift: 3,
        introStage: 'complete',
        mode: 'waking_3d',
        humanity: 52,
        maxHumanity: 54,
        primarySiblingH: 40,
        scannedAnomalyIds: ['cluster_j1419_a'],
        prunedPersonas: ['phantom_parent'],
        storyFlags: { shift2_seen: true },
      })
    );
    const store = new StateStore();
    const s = store.getState();
    expect(s.saveSchemaVersion).toBe(9);
    expect(s.shift).toBe(3);
    expect(s.humanity).toBe(52);
    expect(s.maxHumanity).toBe(54);
    expect(s.primarySiblingH).toBe(40);
    expect(s.prunedPersonas).toEqual(['phantom_parent']);
    expect(s.storyFlags).toEqual({ shift2_seen: true });
    expect(localStorage.getItem(V8_KEY)).toBeNull();

    const saved = readV9();
    expect(saved.saveSchemaVersion).toBe(9);
    expect(saved.run.shift).toBe(3);
    expect(saved.economy.humanity).toBe(52);
    expect(saved.survey.scannedAnomalyIds).toEqual(['cluster_j1419_a']);
    expect(saved.dream.prunedPersonas).toEqual(['phantom_parent']);
    expect(saved.story.storyFlags).toEqual({ shift2_seen: true });
    store.dispose();

    const reloaded = new StateStore();
    expect(reloaded.getState()).toEqual(s);
    reloaded.dispose();
  });

  it('prefers an existing v9 save over a stale older key', () => {
    const first = new StateStore();
    first.devPatch({ shift: 5, humanity: 36, maxHumanity: 36 });
    first.flushSave();
    first.dispose();
    localStorage.setItem(V8_KEY, JSON.stringify({ saveSchemaVersion: 8, shift: 2 }));
    const store = new StateStore();
    expect(store.getState().shift).toBe(5);
    expect(store.getState().humanity).toBe(36);
    store.dispose();
  });

  it('persists action changes into their slice and reset clears every save key', () => {
    const store = new StateStore();
    store.setStoryFlag('overseer_greeted', true);
    store.setWavelength(910);
    store.flushSave();
    expect(readV9().story.storyFlags).toEqual({ overseer_greeted: true });
    expect(readV9().run.wavelengthNm).toBe(910);

    localStorage.setItem(V8_KEY, JSON.stringify({ shift: 2 }));
    store.reset();
    expect(localStorage.getItem(V8_KEY)).toBeNull();
    expect(readV9().story.storyFlags).toEqual({});
    expect(readV9().run.shift).toBe(1);
    store.dispose();
  });
});
