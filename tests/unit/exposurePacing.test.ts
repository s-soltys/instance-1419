import { expect, it } from 'vitest';
import { ExposureStackerGame } from '../../src/engine/minigames/games/ExposureStackerGame';
import { installJsdomCanvasAndObservers } from '../integration/domTestHelpers';

class TestStacker extends ExposureStackerGame {
  openFully() {
    this.onWheel(-2000);
    this.onHelperAction('toggle_shutter');
  }

  advance() {
    this.onUpdate(1 / 60);
    return this.getStageProgress01();
  }
}

it.each([18, 54, 90])('gives a wide-open sensor a first hazard before it can finish at H=%i', humanity => {
  installJsdomCanvasAndObservers();
  const container = document.createElement('div');
  Object.defineProperties(container, { clientWidth: { value: 844 }, clientHeight: { value: 390 } });
  document.body.appendChild(container);
  const game = new TestStacker();
  try {
    game.mount({
      container, targetId: 'test', targetName: 'HUDF', minigameId: game.id,
      state: { humanity, maxHumanity: 90, opticalFidelity: .75, chaosDrift: 18, shift: 1, anomalyRole: 'baseline' },
      showcase: null, audio: null, onComplete: () => {},
    });
    game.openFully();
    let progress = 0;
    let firstLoss = 0;
    for (let frame = 1; frame <= 300; frame++) {
      const next = game.advance();
      if (next < progress) {
        firstLoss = frame / 60;
        break;
      }
      progress = next;
    }
    expect(firstLoss).toBeGreaterThan(3);
    expect(progress).toBeLessThan(1 / 3);
    game.onHelperAction('toggle_shutter');
    const protectedProgress = game.advance();
    for (let frame = 0; frame < 60; frame++) game.advance();
    expect(game.advance()).toBe(protectedProgress);
  } finally {
    game.destroy();
    container.remove();
  }
});
