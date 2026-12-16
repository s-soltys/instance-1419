import { beforeEach, describe, expect, it } from 'vitest';
import { ConstellationRecallGame } from '../../src/engine/minigames/games/ConstellationRecallGame';
import type { MinigameStateVector } from '../../src/engine/minigames/types';
import {
  createMockAudioEngine,
  createMockShowcaseScene,
  installJsdomCanvasAndObservers,
} from '../integration/domTestHelpers';

interface ConInternals {
  mode: 'playback' | 'recall' | 'stage_clear';
  recallIndex: number;
  sequence: number[];
  nodes: Array<{ id: number; isDecoy: boolean }>;
  playbackInterval: number;
  posCacheX: Float32Array;
  posCacheY: Float32Array;
  getPromptText: () => string;
  onUpdate: (dt: number) => void;
  handleStarTap: (node: { id: number; isDecoy: boolean }, sx: number, sy: number) => void;
}

const STATE: MinigameStateVector = {
  humanity: 82,
  maxHumanity: 90,
  opticalFidelity: 0.68,
  chaosDrift: 14,
  wavelengthNm: 560,
  primarySiblingH: 76,
  overseerSuspicion: 0,
  shift: 1,
  prunedPersonas: 0,
  anomalyRole: 'direct_anomaly',
  anomalyBleed: 0.35,
};

function mountGame() {
  const mountEl = document.createElement('div');
  Object.defineProperty(mountEl, 'clientWidth', { configurable: true, value: 1280 });
  Object.defineProperty(mountEl, 'clientHeight', { configurable: true, value: 720 });
  document.body.appendChild(mountEl);
  const game = new ConstellationRecallGame();
  game.mount({
    container: mountEl,
    targetId: 'sol_centauri_bearing',
    targetName: 'SOL–CENTAURI',
    minigameId: 'constellation_recall',
    state: STATE,
    iterationIndex: 0,
    showcase: createMockShowcaseScene()._bridge,
    audio: createMockAudioEngine()._instrumentHandle,
    onComplete: () => {},
  });
  const priv = game as unknown as ConInternals;
  // Run the first playback through so the player is in recall.
  for (let i = 0; i < 200 && priv.mode === 'playback'; i++) priv.onUpdate(0.05);
  return { game, priv };
}

describe('CON-02 counter and replay', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    installJsdomCanvasAndObservers();
  });

  it('keeps the "n of N" count on screen after a wrong tap', () => {
    const { priv } = mountGame();
    expect(priv.mode).toBe('recall');
    const first = priv.nodes[priv.sequence[0]];
    priv.handleStarTap(first, 100, 100);
    expect(priv.recallIndex).toBe(1);

    const wrong = priv.nodes.find((n) => n.id !== priv.sequence[1] && n.id !== priv.sequence[0]);
    expect(wrong).toBeDefined();
    priv.handleStarTap(wrong!, 300, 300);
    expect(priv.recallIndex).toBe(1);
    expect(priv.getPromptText()).toContain(`1 of ${priv.sequence.length}`);
    expect(priv.getPromptText()).not.toMatch(/\{(done|n)\}/);
  });

  it('replay keeps the joined chain and plays slower than the first showing', () => {
    const { game, priv } = mountGame();
    const firstInterval = priv.playbackInterval;
    priv.handleStarTap(priv.nodes[priv.sequence[0]], 100, 100);
    priv.handleStarTap(priv.nodes[priv.sequence[1]], 200, 200);
    expect(priv.recallIndex).toBe(2);

    game.onHelperAction('replay');
    expect(priv.mode).toBe('playback');
    expect(priv.playbackInterval).toBeGreaterThan(firstInterval * 1.3);

    for (let i = 0; i < 300 && priv.mode === 'playback'; i++) priv.onUpdate(0.05);
    expect(priv.mode).toBe('recall');
    expect(priv.recallIndex).toBe(2);
  });
});
