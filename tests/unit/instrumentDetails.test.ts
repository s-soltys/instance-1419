// @vitest-environment jsdom
import { beforeEach, expect, it, vi } from 'vitest';
import { MinigameRegistry } from '../../src/engine/minigames/MinigameRegistry';
import { directions } from '../../src/studio/minigames/views/instrumentVariants';
import { instrumentDetails } from '../../src/studio/minigames/views/minigameViewCatalog';
import { resolveSceneLook } from '../../src/studio/live/liveGameLooks';
import { createMockAudioEngine, createMockShowcaseScene, installJsdomCanvasAndObservers } from '../integration/domTestHelpers';

const registry = new MinigameRegistry();
beforeEach(() => { installJsdomCanvasAndObservers(); });

const comparisons = [{ width: 1280, height: 720 }, { width: 844, height: 390 }].flatMap(size =>
  registry.listIds().flatMap(id => directions.map(direction => ({ id, direction, ...size }))),
);

it.each(comparisons)('renders $id / $direction at $width × $height and preserves the stage', async ({ id, direction, width, height }) => {
  const game = await registry.createAsync(id);
  expect(game.opticalDetail).toBeUndefined();
  const container = document.createElement('div');
  Object.defineProperties(container, {
    clientWidth: { value: width },
    clientHeight: { value: height },
  });
  document.body.appendChild(container);
  game.mount({
    container, targetId: 'sol_centauri_bearing', targetName: 'SOL', minigameId: id,
    state: { humanity: 76, maxHumanity: 90, opticalFidelity: .55, chaosDrift: 15, shift: 1 },
    iterationIndex: 0, variantSeed: 'optical-preview',
    showcase: createMockShowcaseScene()._bridge, audio: createMockAudioEngine()._instrumentHandle,
    onComplete: () => {},
  });
  try {
    expect(game).toMatchObject({ width, height, compact: height < 450 });
    const draw = vi.fn(instrumentDetails[id][direction].draw);
    const harness = game.getSolvabilityHarness!();
    // The plate draws no links until the second star has been revealed.
    if (id === 'constellation_recall') Object.assign(game, { mode: 'playback', playbackLeadDelay: 0, playbackStep: 2 });
    const before = harness.getDiagnostics();
    const render = () => (game as unknown as { renderFrame(): void }).renderFrame();
    game.opticalDetail = draw;
    render();
    const calls = draw.mock.calls.length;
    expect(calls).toBeGreaterThan(0);
    for (const [, t, x, y, radius] of draw.mock.calls) {
      expect([t, x, y, radius].every(Number.isFinite)).toBe(true);
      expect(radius).toBeGreaterThan(0);
    }
    game.opticalDetail = undefined;
    render();
    expect(draw).toHaveBeenCalledTimes(calls);
    expect(harness.getDiagnostics()).toEqual(before);

    // Re-enable the same proposal, then render and verify every stage with it active.
    game.opticalDetail = draw;
    for (const stage of [1, 2, 3, 4] as const) {
      if (harness.getDiagnostics().completed) break;
      render();
      harness.solveStage(stage);
    }
    expect(harness.getDiagnostics().completed).toBe(true);
  } finally {
    game.destroy();
    container.remove();
  }
});

it.each(['study', 'silver', 'glass', 'detail'])('discards retired %s snapshots and their frame overrides', old => {
  const snapshot = { minigameView: old, minigameShell: 'polar_radar' } as Parameters<typeof resolveSceneLook>[1];
  const restored = resolveSceneLook('minigame', snapshot, undefined, 'lens_focus');
  expect(restored.minigameView).toBe('0');
  expect(restored.minigameShell).toBe('fullbleed');
});
