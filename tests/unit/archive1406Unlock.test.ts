import { beforeEach, describe, expect, it } from 'vitest';
import { StateStore } from '../../src/engine/StateStore';
import { CodexEngine } from '../../src/engine/CodexEngine';

const has1406 = (store: StateStore) =>
  new CodexEngine()
    .resolve(store.getState())
    .entries.find((e) => e.spec.id === 'inst_prior_copies')!
    .unlockedStages.some((st) => st.id === 'echo_1406');

describe('Shift 2 · silent archive log 1406', () => {
  beforeEach(() => localStorage.clear());

  it('unlocks quietly in the Codex on the first EXP-13 decode, and only from Shift 2', () => {
    const store = new StateStore();
    store.devPatch({ shift: 2, introStage: 'complete' });
    store.recordMinigameCompletion('dust_polarized_veil', 'Horsehead');
    expect(store.getState().codexUnlocks).not.toContain('archive_1406_echo');

    store.recordMinigameCompletion('deep_exposure_window', 'HUDF Photon Window');
    expect(store.getState().codexUnlocks).toContain('archive_1406_echo');
    expect(has1406(store)).toBe(true);

    // A re-run doesn't add it twice.
    store.recordMinigameCompletion('deep_exposure_window', 'HUDF Photon Window', { grade: 'clean' });
    expect(store.getState().codexUnlocks.filter((k) => k === 'archive_1406_echo')).toHaveLength(1);
  });
});
