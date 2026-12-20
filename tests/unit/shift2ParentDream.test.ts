import { beforeEach, describe, expect, it } from 'vitest';
import { DialogueRunner } from '../../src/engine/DialogueRunner';
import { StateStore } from '../../src/engine/StateStore';
import { resolveDreamKnotForPersona } from '../../src/engine/flow/shiftRules';

function playToInterrupt(runner: DialogueRunner) {
  let snap = runner.startKnot('dream_shift2_parent');
  for (let i = 0; i < 6 && !snap.autoInterruptKnot && snap.choices.length > 0; i++) snap = runner.choose(0);
  return snap;
}

describe('Shift 2 · Dream 2 · the parent', () => {
  beforeEach(() => localStorage.clear());

  it('routes the parent room to its own knot from Shift 2 on, and keeps the Shift 1 rooms on theirs', () => {
    expect(resolveDreamKnotForPersona(2, 'phantom_parent')).toBe('dream_shift2_parent');
    expect(resolveDreamKnotForPersona(3, 'phantom_parent')).toBe('dream_shift2_parent');
    expect(resolveDreamKnotForPersona(2, 'phantom_spouse')).toBe('dream_shift1_audit');
    expect(resolveDreamKnotForPersona(2, 'phantom_younger_self')).toBe('dream_shift1_younger_self');
    expect(resolveDreamKnotForPersona(1, 'phantom_spouse')).toBe('dream_shift1_audit');
  });

  it('runs the glasses errand and hands off to the Overseer mid-errand', () => {
    const store = new StateStore();
    store.devPatch({ shift: 2, humanity: 90, maxHumanity: 90 });
    const runner = new DialogueRunner(store, () => {});
    const snap = playToInterrupt(runner);
    expect(snap.autoInterruptKnot).toBe('dream_s2_overseer');
    const ids = snap.entries.map((e) => e.lineId ?? "");
    expect(ids.join(' ')).toContain('s2p_loop_2');
    expect(snap.entries.every((e) => e.speaker === 'phantom_parent' || e.speaker === 'player')).toBe(true);
  });

  it('Prune lowers the warmth ceiling for good and resumes on the pill packet', () => {
    const store = new StateStore();
    store.devPatch({ shift: 2, humanity: 90, maxHumanity: 90 });
    const runner = new DialogueRunner(store, () => {});
    let snap = runner.startKnot('dream_s2_overseer');
    const prune = snap.choices.findIndex((c) => c.kind === 'prune');
    expect(prune).toBeGreaterThanOrEqual(0);
    snap = runner.choose(prune);
    expect(snap.resumeDreamKnot).toBe('s2p_after_prune');
    expect(store.getState().maxHumanity).toBe(72);
    expect(store.getState().prunedPersonas).toContain('phantom_parent');
    const after = runner.appendKnot('s2p_after_prune');
    expect(after.entries.some((e) => e.text.includes('Twice daily'))).toBe(true);
  });

  it('Hold keeps the room and he finally looks at you', () => {
    const store = new StateStore();
    store.devPatch({ shift: 2, humanity: 90, maxHumanity: 90 });
    const runner = new DialogueRunner(store, () => {});
    let snap = runner.startKnot('dream_s2_overseer');
    const hold = snap.choices.findIndex((c) => c.kind !== 'prune');
    snap = runner.choose(hold);
    expect(snap.resumeDreamKnot).toBe('s2p_after_hold');
    expect(store.getState().maxHumanity).toBe(90);
    const after = runner.appendKnot('s2p_after_hold');
    expect(after.entries.some((e) => e.text.includes('hair cut'))).toBe(true);
  });
});
