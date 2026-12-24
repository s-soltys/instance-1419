import { beforeEach, describe, expect, it } from 'vitest';
import { FlowDirector } from '../../src/engine/flow/FlowDirector';
import { MAIN_FLOW } from '../../src/engine/flow/mainFlow';
import type { FlowCue } from '../../src/engine/flow/flowTypes';
import { StateStore, type IntroStage } from '../../src/engine/StateStore';
import { FlowCueRunner } from '../../src/ui/flow/FlowCueRunner';
import { setFlag } from '../../src/platform/featureFlags';
import { uiCopy } from '../../src/content';

function setup() {
  const store = new StateStore();
  store.devPatch({ mode: 'waking_3d', introStage: 'complete', shift: 2 });
  const cues: FlowCue[] = [];
  const flow = new FlowDirector([MAIN_FLOW], {
    getState: () => store.getState(),
    setStage: (stage) => store.setIntroStage(stage as IntroStage),
    markDone: (flag) => store.setStoryFlag(flag, true),
    emit: (cue) => cues.push(cue),
    isInstrumentActive: () => false,
  });
  const lines: string[] = [];
  const runner = new FlowCueRunner({
    check: () => true,
    specById: () => null,
    sky: {
      setDetent() {},
      scheduleWhisper() {},
      showGuidance() {},
      showLine: (voice, text) => lines.push(`${voice}: ${text}`),
      showPsycheEcho() {},
      setVernierNudge() {},
    },
    comms: { scheduleProactive() {}, showToast() {}, queueSecondCall() {}, triggerProactiveFor() {} },
    story: { markStoryletDone() {}, setFlag: (f) => store.setStoryFlag(f, true) },
    after: (_k, _d, fn) => fn(),
  });
  const decode = (id: string) => {
    store.recordMinigameCompletion(id, id);
    flow.dispatch({ type: 'instrument.returned', targetId: id });
  };
  const runAll = () => cues.splice(0).forEach((c) => runner.run(c, null));
  return { store, decode, runAll, lines };
}

describe('flag overseer-focus', () => {
  beforeEach(() => localStorage.clear());

  it('stays silent with the flag off (the dream interrupt is the only Overseer line)', () => {
    const { decode, runAll, lines } = setup();
    decode('dust_polarized_veil');
    decode('deep_exposure_window');
    runAll();
    expect(lines).toEqual([]);
  });

  it('with the flag on, speaks once after both required Shift 2 targets', () => {
    setFlag('overseer-focus', true);
    const { store, decode, runAll, lines } = setup();
    decode('dust_polarized_veil');
    runAll();
    expect(lines).toEqual([]);
    decode('deep_exposure_window');
    runAll();
    expect(lines).toEqual([`overseer: ${uiCopy.flow.overseerFocus}`]);
    expect(store.getState().storyFlags.s2_overseer_focus_seen).toBe(true);
    decode('fomalhaut_glare_well');
    runAll();
    expect(lines).toHaveLength(1);
  });
});
