import { beforeEach, describe, expect, it } from 'vitest';
import { DialogueRunner } from '../../src/engine/DialogueRunner';
import { StateStore } from '../../src/engine/StateStore';
import { StoryletScheduler } from '../../src/engine/StoryletScheduler';
import { getShiftDef } from '../../src/engine/flow/shiftRules';
import { snapshotRequestsDream } from '../../src/ui/controllers/dialogueHelpers';

describe('Shift 2 · calls with Other Me', () => {
  beforeEach(() => localStorage.clear());

  it('offers the waking call on Shift 2, and the after-survey call once both required targets are decoded', () => {
    const store = new StateStore();
    const scheduler = new StoryletScheduler();
    store.devPatch({ shift: 2, introStage: 'complete', mode: 'waking_3d' });
    expect(scheduler.pickAvailable(store.getState(), 'waking_3d')?.knot).toBe('shift2_wake');

    store.devPatch({ completedStorylets: ['shift2_wake'] });
    expect(scheduler.pickAvailable(store.getState(), 'waking_3d')).toBeNull();

    store.devPatch({ decodedMinigameTargets: [...getShiftDef(2).requiredTargets] });
    expect(scheduler.pickAvailable(store.getState(), 'waking_3d')?.knot).toBe('shift2_post_required');
  });

  it('the waking call names both required targets', () => {
    const store = new StateStore();
    store.devPatch({ shift: 2 });
    const runner = new DialogueRunner(store, () => {});
    let snap = runner.startKnot('shift2_wake');
    snap = runner.choose(0);
    const text = snap.entries.map((e) => e.text).join(' ');
    for (const id of getShiftDef(2).requiredTargets) expect(text).toContain(`target:${id}::`);
  });

  it('the after-survey call can send you to sleep', () => {
    const store = new StateStore();
    store.devPatch({ shift: 2 });
    const runner = new DialogueRunner(store, () => {});
    let snap = runner.startKnot('shift2_post_required');
    snap = runner.choose(0);
    const sleep = snap.choices.findIndex((c) => c.kind === 'action');
    expect(sleep).toBeGreaterThanOrEqual(0);
    snap = runner.choose(sleep);
    expect(snap.ended).toBe(true);
    expect(snapshotRequestsDream(snap)).toBe(true);
  });
});
