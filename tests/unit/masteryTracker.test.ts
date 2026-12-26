import { beforeEach, describe, expect, it } from 'vitest';
import { MasteryTracker } from '../../src/engine/minigames/core/masteryTracker';
import { MinigameRegistry } from '../../src/engine/minigames/MinigameRegistry';
import type { MinigameResult } from '../../src/engine/minigames/types';
import {
  createMockAudioEngine,
  createMockShowcaseScene,
  installJsdomCanvasAndObservers,
} from '../integration/domTestHelpers';

describe('MasteryTracker & honest Clean vs Assisted grading', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    installJsdomCanvasAndObservers();
  });

  it('awards clean lock with zero/few mistakes and assisted lock after brute-force misses', () => {
    const t = new MasteryTracker();
    expect(t.compute().grade).toBe('clean');
    expect(t.compute().accuracy).toBe(1);

    t.recordMistake();
    t.recordMistake();
    expect(t.compute({ maxCleanMistakes: 2 }).grade).toBe('clean');

    t.recordMistake();
    t.recordMistake();
    const out = t.compute({ maxCleanMistakes: 2, mistakePenalty: 0.06 });
    expect(out.grade).toBe('partial');
    expect(out.accuracy).toBeLessThan(0.8);
  });

  it('downgrades to partial after repeated helper assists', () => {
    const t = new MasteryTracker();
    t.recordAssist();
    expect(t.compute({ maxCleanAssists: 1 }).grade).toBe('clean');
    t.recordAssist();
    expect(t.compute({ maxCleanAssists: 1 }).grade).toBe('partial');
  });

  it('respects continuous basePrecision01 ceiling when worse than penalty accuracy', () => {
    const t = new MasteryTracker();
    const out = t.compute({ minCleanAccuracy: 0.8 }, 0.72);
    expect(out.accuracy).toBeCloseTo(0.72, 4);
    expect(out.grade).toBe('partial');
  });

  it('CON-02 emits partial (assisted) grade after brute-force misses instead of CLEAN LOCK', async () => {
    const reg = new MinigameRegistry();
    const mg = await reg.createAsync('constellation_recall');
    const mountEl = document.createElement('div');
    document.body.appendChild(mountEl);

    let result: MinigameResult | null = null;
    mg.mount({
      container: mountEl,
      targetId: 'sol_centauri_bearing',
      targetName: 'Sol-Centauri',
      minigameId: 'constellation_recall',
      state: {
        humanity: 82,
        opticalFidelity: 0.72,
        chaosDrift: 14,
        shift: 1,
      },
      showcase: createMockShowcaseScene()._bridge,
      audio: createMockAudioEngine()._instrumentHandle,
      onComplete: (r) => {
        result = r;
      },
    });

    const priv = mg as unknown as {
      mastery: MasteryTracker;
      wrongTapCount: number;
      onAllStagesCleared: () => void;
    };
    for (let i = 0; i < 6; i++) {
      priv.wrongTapCount += 1;
      priv.mastery.recordMistake();
    }
    priv.onAllStagesCleared();

    expect(result).not.toBeNull();
    expect(result!.grade).toBe('partial');
    expect(result!.accuracy).toBeLessThan(0.75);
    mg.destroy();
  });
});
