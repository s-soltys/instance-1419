import { describe, expect, it } from 'vitest';
import { uiCopy } from '../../src/content';
import { defaultHintLadder, HintCoach } from '../../src/engine/minigames/core/hintCoach';
import { SpectralPrismMixerGame } from '../../src/engine/minigames/games/SpectralPrismMixerGame';
import type { InstrumentFieldGuide, InstrumentHint } from '../../src/engine/minigames/types';

function run(coach: HintCoach, stage: number, progress: number, fromSec: number, toSec: number, step = 0.25) {
  let last: InstrumentHint | null = null;
  for (let t = fromSec; t <= toSec + 1e-9; t += step) last = coach.observe(stage, progress, t).hint;
  return last;
}

describe('HintCoach', () => {
  const ladder: InstrumentHint[] = [
    { afterSec: 10, text: 'first' },
    { afterSec: 30, text: 'second' },
  ];

  it('climbs the ladder only while the player is stalled', () => {
    const coach = new HintCoach(() => ladder);
    expect(run(coach, 1, 0.1, 0, 9)).toBeNull();
    expect(run(coach, 1, 0.1, 9.25, 12)?.text).toBe('first');
    expect(run(coach, 1, 0.1, 12.25, 31)?.text).toBe('second');
    // Real progress resets the clock and clears the hint.
    expect(coach.observe(1, 0.5, 31.25).hint).toBeNull();
  });

  it('restarts on a new stage and ignores long gaps (pauses)', () => {
    const coach = new HintCoach(() => ladder);
    run(coach, 1, 0.1, 0, 12);
    expect(coach.observe(2, 0.4, 12.25).hint).toBeNull();
    coach.observe(2, 0.4, 13);
    expect(coach.observe(2, 0.4, 500).hint).toBeNull(); // a 487 s gap counts as at most 0.5 s
  });

  it('skips rungs whose live condition fails and reports changes once', () => {
    let railAtZero = false;
    const coach = new HintCoach(() => [{ afterSec: 5, text: 'rail', applies: () => railAtZero }]);
    expect(run(coach, 3, 0.2, 0, 6)).toBeNull();
    railAtZero = true;
    expect(coach.observe(3, 0.2, 6.25)).toEqual({ hint: expect.objectContaining({ text: 'rail' }), changed: true });
    expect(coach.observe(3, 0.2, 6.5).changed).toBe(false);
  });
});

describe('defaultHintLadder', () => {
  it('builds goal then controls from the field guide', () => {
    const guide = {
      title: 'X',
      physicalPrinciple: '',
      goalSummary: 'Line up the fringes.',
      controlsDesktop: 'Drag the mirror.',
      controlsTouch: 'Swipe the mirror.',
      warmthEffect: '',
    } satisfies InstrumentFieldGuide;
    expect(defaultHintLadder(guide, false).map((h) => h.text)).toEqual([
      'GOAL · Line up the fringes.',
      'CONTROLS · Drag the mirror.',
    ]);
    expect(defaultHintLadder(guide, true)[1].text).toBe('CONTROLS · Swipe the mirror.');
    expect(defaultHintLadder(undefined, false)).toEqual([]);
  });
});

describe('PRM-09 Pass III hints', () => {
  type PrismInternals = {
    stage: number;
    targetElements: Set<string>;
    selectedElements: Set<string>;
    targetZ: number;
    userZ: number;
    palette: { mode: string };
  };

  function prism(): { game: SpectralPrismMixerGame; s: PrismInternals } {
    const game = new SpectralPrismMixerGame();
    const s = game as unknown as PrismInternals;
    s.stage = 3;
    s.targetElements = new Set(['H', 'Na']);
    s.targetZ = 0.06;
    s.palette = { mode: 'neutral' }; // tolerance 0.014, as mounted at mid warmth
    return { game, s };
  }

  const live = (game: SpectralPrismMixerGame) =>
    game
      .getHints(3)
      .filter((h) => !h.applies || h.applies())
      .map((h) => h.text);

  it('has no own ladder for Pass I and II (generic ladder applies)', () => {
    expect(prism().game.getHints(1)).toEqual([]);
  });

  it('says to fix the elements first when the mix is wrong', () => {
    const { game, s } = prism();
    s.selectedElements = new Set(['H']);
    s.userZ = 0;
    expect(live(game)).toEqual([uiCopy.instrumentHints.spectralPrism.compositionFirst]);
  });

  it('points at the slider, and its direction, when the elements are right but the shift is 0', () => {
    const { game, s } = prism();
    s.selectedElements = new Set(['H', 'Na']);
    s.userZ = 0;
    const texts = live(game);
    const copy = uiCopy.instrumentHints.spectralPrism;
    expect(texts[0]).toBe(copy.shiftNext);
    expect(texts[1]).toBe(copy.railAtRest.replace('{direction}', copy.directionRed));
    s.targetZ = -0.05;
    expect(live(game)[1]).toContain(copy.directionBlue);
  });

  it('goes quiet once both halves match', () => {
    const { game, s } = prism();
    s.selectedElements = new Set(['H', 'Na']);
    s.userZ = 0.06;
    expect(live(game)).toEqual([]);
  });
});
