import { afterEach, describe, expect, it } from 'vitest';
import { haptic, setMinigameServices } from '../../src/engine/minigames/core/minigameServices';

describe('minigameServices', () => {
  afterEach(() => setMinigameServices(null));

  it('is a no-op until the shell installs services', () => {
    expect(() => haptic('phaseSnapLock', 0.5)).not.toThrow();
  });

  it('routes haptics to the installed services', () => {
    const calls: unknown[] = [];
    setMinigameServices({ haptic: (pattern, strength) => calls.push([pattern, strength]) });
    haptic('shutterCommit', 1);
    expect(calls).toEqual([['shutterCommit', 1]]);
  });
});
