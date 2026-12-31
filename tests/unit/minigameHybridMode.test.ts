// @vitest-environment jsdom
import { beforeAll, describe, expect, it } from 'vitest';
import { WaveShaperGame } from '../../src/engine/minigames/games/WaveShaperGame';
import { ExoplanetTransitGame } from '../../src/engine/minigames/games/ExoplanetTransitGame';
import type { MinigameContext } from '../../src/engine/minigames/types';
import { installJsdomCanvasAndObservers } from '../integration/domTestHelpers';

beforeAll(() => {
  installJsdomCanvasAndObservers();
});

function makeContext(container: HTMLElement, minigameId: string): MinigameContext {
  return {
    container,
    targetId: `test_${minigameId}`,
    targetName: 'Test Target',
    minigameId,
    state: {
      humanity: 90,
      opticalFidelity: 1.0,
      chaosDrift: 0,
      shift: 1,
      anomalyRole: 'baseline',
    },
    isFirstRun: true,
    iterationIndex: 0,
    variantSeed: `seed_${minigameId}`,
    showcase: null,
    audio: null,
    onComplete: () => {},
  };
}

describe('Minigame 3d_hybrid visual mode (jsdom no-WebGL fallback)', () => {
  it('WaveShaperGame mounts, toggles 3d_hybrid, solves all 3 stages, toggles back, and destroys cleanly', () => {
    const container = document.createElement('div');
    const game = new WaveShaperGame();
    game.mount(makeContext(container, 'wave_shaper'));
    game.setVisualMode('3d_hybrid');
    const harness = game.getSolvabilityHarness();
    for (const stage of [1, 2, 3] as const) {
      harness.solveStage(stage);
    }
    expect(harness.getDiagnostics().completed).toBe(true);
    game.setVisualMode('classic');
    game.destroy();
  });

  it('ExoplanetTransitGame mounts, toggles 3d_hybrid, solves all 3 stages, toggles back, and destroys cleanly', () => {
    const container = document.createElement('div');
    const game = new ExoplanetTransitGame();
    game.mount(makeContext(container, 'exoplanet_transit'));
    game.setVisualMode('3d_hybrid');
    const harness = game.getSolvabilityHarness();
    for (const stage of [1, 2, 3] as const) {
      harness.solveStage(stage);
    }
    expect(harness.getDiagnostics().completed).toBe(true);
    game.setVisualMode('classic');
    game.destroy();
  });
});
