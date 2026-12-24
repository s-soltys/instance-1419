import { describe, expect, it } from 'vitest';
import { FlowDirector, type FlowHost, type FlowState } from '../../src/engine/flow/FlowDirector';
import type { FlowCue, FlowDef, FlowEvent } from '../../src/engine/flow/flowTypes';
import { MAIN_FLOW } from '../../src/engine/flow/mainFlow';
import {
  INTRO_TARGET_1_ID,
  INTRO_TARGET_2_ID,
  INTRO_TARGET_CALIB2_ID,
  StateStore,
  type IntroStage,
} from '../../src/engine/StateStore';
import { FlowCueRunner, pacingDelay } from '../../src/ui/flow/FlowCueRunner';

interface Emitted {
  cue: string;
  event: FlowEvent | null;
}

function fakeHost(initial: Partial<FlowState> = {}) {
  const state: FlowState & { storyFlags: Record<string, boolean> } = {
    introStage: 'none',
    mode: 'waking_3d',
    shift: 2,
    decodedMinigameTargets: [],
    storyFlags: {},
    ...initial,
  } as FlowState & { storyFlags: Record<string, boolean> };
  const emitted: Emitted[] = [];
  let instrumentActive = false;
  const host: FlowHost = {
    getState: () => state,
    setStage: (stage) => {
      state.introStage = stage;
    },
    markDone: (flag) => {
      state.storyFlags[flag] = true;
    },
    emit: (cue: FlowCue, event) => emitted.push({ cue: cue.cue, event }),
    isInstrumentActive: () => instrumentActive,
  };
  return {
    state,
    emitted,
    host,
    setInstrumentActive: (v: boolean) => {
      instrumentActive = v;
    },
  };
}

const trigger = (name: string): FlowEvent => ({ type: 'trigger', name });

describe('FlowDirector conditions', () => {
  it('evaluates leaf and composite conditions against state', () => {
    const h = fakeHost({ decodedMinigameTargets: ['a', 'b'], storyFlags: { met: true }, shift: 3 });
    const flow = new FlowDirector([], h.host);
    expect(flow.check({ decoded: ['a', 'b'] })).toBe(true);
    expect(flow.check({ decoded: 'c' })).toBe(false);
    expect(flow.check({ flag: 'met', notFlag: 'other' })).toBe(true);
    expect(flow.check({ shiftAtLeast: 2, shiftAtMost: 3 })).toBe(true);
    expect(flow.check({ shiftAtLeast: 4 })).toBe(false);
    expect(flow.check({ any: [{ flag: 'nope' }, { decoded: 'a' }] })).toBe(true);
    expect(flow.check({ all: [{ flag: 'met' }, { not: { decoded: 'a' } }] })).toBe(false);
    expect(flow.check({ instrumentIdle: true })).toBe(true);
    h.setInstrumentActive(true);
    expect(flow.check({ instrumentIdle: true })).toBe(false);
  });
});

describe('FlowDirector beats', () => {
  const shift2: FlowDef = {
    id: 's2',
    shifts: [2],
    beats: [
      { id: 'arrive', kind: 'gate', until: { on: 'trigger', name: 'arrived' }, onComplete: [{ cue: 'a.done' }] },
      {
        id: 'two_signals',
        kind: 'gate',
        parallel: [
          { id: 'left', beats: [{ id: 'l1', kind: 'instrument', until: { on: 'trigger', name: 'left' } }] },
          {
            id: 'right',
            beats: [
              { id: 'r1', kind: 'instrument', until: { on: 'trigger', name: 'right1' } },
              { id: 'r2', kind: 'instrument', until: { on: 'trigger', name: 'right2' }, onEnter: [{ cue: 'r2.enter' }] },
            ],
          },
        ],
        onComplete: [{ cue: 'both.done' }],
      },
      {
        id: 'eclipse',
        kind: 'setPiece',
        setPiece: { id: 'eclipse_chase', params: { seconds: 40 } },
        until: { on: 'setPiece.result', setPiece: 'eclipse_chase' },
        branches: { failed: 'aftermath_failed' },
      },
      { id: 'aftermath_ok', kind: 'gate', until: { on: 'trigger', name: 'next' } },
      { id: 'aftermath_failed', kind: 'gate', until: { on: 'trigger', name: 'next' } },
      { id: 'night', kind: 'dream', when: { flag: 'night_ready' }, until: { on: 'dream.slept' } },
    ],
    reactions: [{ on: { on: 'trigger', name: 'ping' }, cues: [{ cue: 'pong' }] }],
  };

  it('walks custom triggers, parallel tracks in any order, and set-piece branches', () => {
    const h = fakeHost();
    const flow = new FlowDirector([shift2], h.host);
    expect(flow.currentBeat()?.id).toBe('arrive');

    expect(flow.dispatch(trigger('left')).advanced).toBe(false);
    expect(flow.dispatch(trigger('arrived'))).toEqual({ advanced: true, beatId: 'two_signals' });
    expect(h.emitted.map((e) => e.cue)).toEqual(['a.done']);

    // Tracks progress independently; the beat completes when every track is done.
    expect(flow.dispatch(trigger('right1')).beatId).toBe('two_signals');
    expect(h.emitted.map((e) => e.cue)).toContain('r2.enter');
    expect(flow.dispatch(trigger('left')).beatId).toBe('two_signals');
    const done = flow.dispatch(trigger('right2'));
    expect(done.beatId).toBe('eclipse');
    expect(h.emitted.map((e) => e.cue)).toEqual(['a.done', 'r2.enter', 'both.done', 'setPiece.start']);

    // A set piece's result picks the branch; skipped beats count as done.
    flow.dispatch({ type: 'setPiece.result', id: 'eclipse_chase', result: 'failed' });
    expect(flow.currentBeat()?.id).toBe('aftermath_failed');
    flow.dispatch(trigger('next'));
    // The dream beat waits on its condition.
    expect(flow.currentBeat()).toBeNull();
    h.state.storyFlags.night_ready = true;
    expect(flow.currentBeat()?.id).toBe('night');
  });

  it('runs reactions only when the event did not move the flow', () => {
    const h = fakeHost();
    const flow = new FlowDirector([shift2], h.host);
    flow.dispatch(trigger('ping'));
    expect(h.emitted.map((e) => e.cue)).toEqual(['pong']);
  });

  it('resumes from saved done flags', () => {
    const h = fakeHost({ storyFlags: { 'flow.s2.arrive': true, 'flow.s2.two_signals/left/l1': true } });
    const flow = new FlowDirector([shift2], h.host);
    expect(flow.currentBeat()?.id).toBe('two_signals');
    flow.dispatch(trigger('right1'));
    expect(flow.dispatch(trigger('right2')).beatId).toBe('eclipse');
  });
});

describe('MAIN_FLOW (Shift 1)', () => {
  const returned = (targetId: string | null): FlowEvent => ({ type: 'instrument.returned', targetId });

  function walk() {
    const store = new StateStore();
    store.devPatch({ mode: 'boot', introStage: 'prologue', shift: 1 });
    const cues: string[] = [];
    const flow = new FlowDirector([MAIN_FLOW], {
      getState: () => store.getState(),
      setStage: (stage) => store.setIntroStage(stage as IntroStage),
      markDone: (flag) => store.setStoryFlag(flag, true),
      emit: (cue) => cues.push(cue.cue),
      isInstrumentActive: () => false,
    });
    return { store, flow, cues };
  }

  it('repeats the StateStore intro target ids', () => {
    const ids = MAIN_FLOW.beats.map((b) => b.target).filter(Boolean);
    expect(ids).toEqual([INTRO_TARGET_1_ID, INTRO_TARGET_CALIB2_ID, INTRO_TARGET_2_ID]);
  });

  it('walks the guided intro to the survey', () => {
    const { store, flow, cues } = walk();
    flow.dispatch({ type: 'prologue.finished' });
    expect(store.getState().introStage).toBe('title');
    store.beginFirstScan();

    // Returning without the decode does not move on.
    flow.dispatch(returned(null));
    expect(store.getState().introStage).toBe('scan_target_1');

    store.recordMinigameCompletion(INTRO_TARGET_1_ID, 'Home');
    flow.dispatch(returned(INTRO_TARGET_1_ID));
    expect(store.getState().introStage).toBe('scan_target_calib2');
    expect(cues).toEqual(['sky.detent', 'sky.guidanceWhisper']);

    store.recordMinigameCompletion(INTRO_TARGET_CALIB2_ID, 'M57');
    flow.dispatch(returned(INTRO_TARGET_CALIB2_ID));
    expect(store.getState().introStage).toBe('mg_1_done');

    flow.dispatch({ type: 'comms.closed', knot: 'intro_sibling_first_call' });
    expect(store.getState().introStage).toBe('scan_target_2');
    expect(cues.slice(-2)).toEqual(['story.storyletDone', 'sky.vernierNudge']);

    store.recordMinigameCompletion(INTRO_TARGET_2_ID, 'J1419-A');
    flow.dispatch(returned(INTRO_TARGET_2_ID));
    expect(store.getState().introStage).toBe('mg_2_done');
    expect(cues.at(-1)).toBe('comms.secondCallToast');

    // An optional decode now reacts instead of advancing.
    cues.length = 0;
    flow.dispatch(returned('carina_rift_nebula'));
    expect(cues).toEqual(['sky.psycheWhisper', 'comms.proactiveForTarget']);

    flow.dispatch({ type: 'dream.slept' });
    expect(store.getState().introStage).toBe('complete');
  });

  it('jumps to the survey when sleep comes early', () => {
    const { store, flow } = walk();
    store.devPatch({ mode: 'waking_3d', introStage: 'scan_target_2' });
    flow.dispatch({ type: 'dream.slept' });
    expect(store.getState().introStage).toBe('complete');
  });

  it('uses only cues the UI runner handles and pacing paths that exist', () => {
    const known = new Set<string>(FlowCueRunner.cueNames);
    const all = [
      ...MAIN_FLOW.beats.flatMap((b) => [...(b.onEnter ?? []), ...(b.onComplete ?? [])]),
      ...(MAIN_FLOW.reactions ?? []).flatMap((r) => r.cues),
    ];
    for (const cue of all) {
      expect(known.has(cue.cue), cue.cue).toBe(true);
      if (cue.delayPacing) expect(pacingDelay(cue.delayPacing), cue.delayPacing).not.toBeNull();
    }
  });
});

describe('FlowDirector edge cases (architecture review 2)', () => {
  it("lets the current beat's until win over a later enterOn for the same event", () => {
    const def: FlowDef = {
      id: 'e1',
      shifts: [2],
      beats: [
        { id: 'sleep', kind: 'dream', until: { on: 'dream.slept' }, onComplete: [{ cue: 'slept.done' }] },
        { id: 'survey', kind: 'gate', enterOn: { on: 'dream.slept' } },
      ],
    };
    const h = fakeHost();
    const flow = new FlowDirector([def], h.host);
    expect(flow.dispatch({ type: 'dream.slept' }).beatId).toBe('survey');
    expect(h.emitted.map((e) => e.cue)).toContain('slept.done');
  });

  it('still jumps on enterOn from an earlier beat that does not take the event', () => {
    const def: FlowDef = {
      id: 'e2',
      shifts: [2],
      beats: [
        { id: 'wait', kind: 'gate', until: { on: 'trigger', name: 'go' } },
        { id: 'middle', kind: 'gate', until: { on: 'trigger', name: 'never' } },
        { id: 'survey', kind: 'gate', enterOn: { on: 'dream.slept' }, onEnter: [{ cue: 'survey.enter' }] },
      ],
    };
    const h = fakeHost();
    const flow = new FlowDirector([def], h.host);
    expect(flow.dispatch({ type: 'dream.slept' }).beatId).toBe('survey');
    expect(h.emitted.map((e) => e.cue)).toEqual(['survey.enter']);
  });

  it('joins after a branch with next instead of falling into the other branch', () => {
    const def: FlowDef = {
      id: 'e3',
      shifts: [2],
      beats: [
        {
          id: 'piece',
          kind: 'setPiece',
          setPiece: { id: 'eclipse' },
          until: { on: 'setPiece.result', setPiece: 'eclipse' },
          branches: { ok: 'after_ok', failed: 'after_failed' },
        },
        { id: 'after_ok', kind: 'gate', until: { on: 'trigger', name: 'done' }, next: 'join' },
        { id: 'after_failed', kind: 'gate', until: { on: 'trigger', name: 'done' }, onEnter: [{ cue: 'failed.enter' }] },
        { id: 'join', kind: 'gate', until: { on: 'trigger', name: 'end' }, onEnter: [{ cue: 'join.enter' }] },
      ],
    };
    const h = fakeHost();
    const flow = new FlowDirector([def], h.host);
    expect(flow.dispatch({ type: 'setPiece.result', id: 'eclipse', result: 'ok' }).beatId).toBe('after_ok');
    expect(flow.dispatch(trigger('done')).beatId).toBe('join');
    expect(h.emitted.map((e) => e.cue)).not.toContain('failed.enter');
    expect(h.emitted.map((e) => e.cue)).toContain('join.enter');
  });

  it("announces each parallel track's first beat when the parallel beat is entered", () => {
    const def: FlowDef = {
      id: 'e4',
      shifts: [2],
      beats: [
        { id: 'start', kind: 'gate', until: { on: 'trigger', name: 'go' } },
        {
          id: 'both',
          kind: 'gate',
          parallel: [
            { id: 'a', beats: [{ id: 'a1', kind: 'gate', until: { on: 'trigger', name: 'a' }, onEnter: [{ cue: 'a1.enter' }] }] },
            { id: 'b', beats: [{ id: 'b1', kind: 'gate', until: { on: 'trigger', name: 'b' }, onEnter: [{ cue: 'b1.enter' }] }] },
          ],
        },
      ],
    };
    const h = fakeHost();
    const flow = new FlowDirector([def], h.host);
    flow.dispatch(trigger('go'));
    expect(h.emitted.map((e) => e.cue)).toEqual(['a1.enter', 'b1.enter']);
  });

  it('prefers a per-shift flow over the main flow that also covers the shift', () => {
    const shift3: FlowDef = { id: 'shift3', shifts: [3], beats: [{ id: 'x', kind: 'gate', until: { on: 'trigger', name: 'x' } }] };
    const h = fakeHost({ shift: 3, introStage: 'complete' });
    const flow = new FlowDirector([MAIN_FLOW, shift3], h.host);
    expect(flow.activeFlow()?.id).toBe('shift3');
    h.state.shift = 2;
    expect(flow.activeFlow()?.id).toBe('main');
  });
});

describe('FlowCueRunner set pieces', () => {
  it('starts a registered set piece with its params and warns for an unknown one', () => {
    const runner = new FlowCueRunner({
      check: () => true,
      specById: () => null,
      sky: { setDetent() {}, scheduleWhisper() {}, showGuidance() {}, showLine() {}, showPsycheEcho() {}, setVernierNudge() {} },
      comms: { scheduleProactive() {}, showToast() {}, queueSecondCall() {}, triggerProactiveFor() {} },
      story: { markStoryletDone() {}, setFlag() {} },
      after: (_k, _d, fn) => fn(),
    });
    const started: unknown[] = [];
    runner.registerSetPiece('eclipse', (params) => started.push(params));
    runner.run({ cue: 'setPiece.start', args: { id: 'eclipse', seconds: 30 } }, null);
    expect(started).toEqual([{ seconds: 30 }]);
    const warn = console.warn;
    const warnings: unknown[] = [];
    console.warn = (...a: unknown[]) => warnings.push(a);
    runner.run({ cue: 'setPiece.start', args: { id: 'missing' } }, null);
    console.warn = warn;
    expect(warnings.length).toBe(1);
  });
});
