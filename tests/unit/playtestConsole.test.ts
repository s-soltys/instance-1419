import { describe, expect, it } from 'vitest';
import type { SolvabilityDiagnostics, SolvabilityHarness } from '../../src/engine/minigames/types';
import type { StateStore } from '../../src/engine/StateStore';
import { createPlaytestConsole } from '../../src/ui/dev/playtestConsole';
import type { MinigameHostView } from '../../src/ui/views/MinigameHostView';

function fakeStore(): StateStore {
  return {
    getState: () => ({
      mode: 'waking_3d',
      introStage: 'complete',
      shift: 1,
      humanity: 90,
      maxHumanity: 90,
      opticalFidelity: 0.55,
      decodedMinigameTargets: ['sol_centauri_bearing'],
      decodedGrades: { sol_centauri_bearing: 'clean' },
      prunedPersonas: [],
    }),
  } as unknown as StateStore;
}

function fakeGame(stageCount: number, opts: { failOn?: number } = {}) {
  const diag: SolvabilityDiagnostics = {
    stage: 1,
    completed: false,
    stageProgress: 0.2,
    variantIndex: 0,
    variantId: 'spectral_prism_v1',
    stageCount,
  } as SolvabilityDiagnostics;
  const solved: number[] = [];
  const harness: SolvabilityHarness = {
    solveStage: (stage) => {
      if (stage === opts.failOn) throw new Error('invariant');
      solved.push(stage);
      if (stage < stageCount) diag.stage = (stage + 1) as 1 | 2 | 3 | 4;
      else diag.completed = true;
    },
    getDiagnostics: () => ({ ...diag }),
  };
  return { harness, solved };
}

function fakeHost(harness: SolvabilityHarness | null, briefingHold = false): MinigameHostView {
  return {
    getActiveDevHandle: () =>
      harness ? { minigameId: 'spectral_prism', targetId: 'fraunhofer_prism_knot', briefingHold, harness } : null,
  } as unknown as MinigameHostView;
}

describe('dev playtest console (window.__i1419)', () => {
  it('reports run state and the live instrument', () => {
    const { harness } = fakeGame(3);
    const api = createPlaytestConsole({ store: fakeStore(), minigameHost: fakeHost(harness) });
    const s = api.status();
    expect(s.humanity).toBe(90);
    expect(s.decodedGrades).toEqual({ sol_centauri_bearing: 'clean' });
    expect(s.minigame).toMatchObject({ minigameId: 'spectral_prism', stage: 1, stageCount: 3, stageProgress: 0.2 });
    expect(api.help()).toContain('solveMinigame');
  });

  it('solves one stage, then every remaining stage', () => {
    const { harness, solved } = fakeGame(3);
    const api = createPlaytestConsole({ store: fakeStore(), minigameHost: fakeHost(harness) });
    expect(api.solveStage().ok).toBe(true);
    expect(solved).toEqual([1]);
    const r = api.solveMinigame();
    expect(r.ok).toBe(true);
    expect(solved).toEqual([1, 2, 3]);
    expect(api.solveStage().ok).toBe(false);
  });

  it('refuses while no instrument is up or the brief holds input, and surfaces solver failures', () => {
    expect(createPlaytestConsole({ store: fakeStore(), minigameHost: fakeHost(null) }).solveMinigame().ok).toBe(false);
    const held = fakeGame(3);
    const heldApi = createPlaytestConsole({ store: fakeStore(), minigameHost: fakeHost(held.harness, true) });
    expect(heldApi.solveStage().message).toMatch(/brief/);
    expect(held.solved).toEqual([]);
    const failing = fakeGame(3, { failOn: 2 });
    const r = createPlaytestConsole({ store: fakeStore(), minigameHost: fakeHost(failing.harness) }).solveMinigame();
    expect(r.ok).toBe(false);
    expect(r.message).toMatch(/Solved 1 stage\(s\), then: Solve failed on stage 2/);
  });

  it('jumps only to known Shift 1 checkpoints', () => {
    const jumps: string[] = [];
    const api = createPlaytestConsole({
      store: fakeStore(),
      minigameHost: fakeHost(null),
      jumpToIntroStage: (stage) => jumps.push(stage),
    });
    expect(api.jump('mg_1_done').ok).toBe(true);
    expect(api.jump('nope' as never).ok).toBe(false);
    expect(jumps).toEqual(['mg_1_done']);
  });
});
