import type { FlowDef } from './flowTypes.ts';

/**
 * The main run flow. Shift 1's guided intro is authored here as beats; Shifts 2-6 are free survey
 * today (stage `complete`) and get their beats, set pieces and parallel tracks as the shift factory
 * builds them. Cue copy lives in ui_copy.json (`flow.*`); delays name a pacing.json path.
 *
 * Target ids repeat the INTRO_TARGET_* constants in StateStore (a unit test keeps them equal) so
 * this file stays importable by scripts/sim-playthroughs.mjs without the runtime graph.
 */
const T1 = 'sol_centauri_bearing';
const CALIB2 = 'fraunhofer_prism_knot';
const T2 = 'cluster_j1419_a';
const S2_REQ_A = 'dust_polarized_veil';
const S2_REQ_B = 'deep_exposure_window';

const onSkyIdle = (stage: string) => ({ mode: 'waking_3d', stage, instrumentIdle: true });

export const MAIN_FLOW: FlowDef = {
  id: 'main',
  shifts: [1, 2, 3, 4, 5, 6],
  beats: [
    { id: 'prologue', kind: 'dialogue', stage: 'prologue', until: { on: 'prologue.finished' } },
    { id: 'title', kind: 'gate', stage: 'title', until: { on: 'title.begun' } },
    {
      id: 'scan_home_bearing',
      kind: 'instrument',
      stage: 'scan_target_1',
      target: T1,
      until: { on: 'instrument.returned', when: { decoded: T1 } },
      onComplete: [
        { cue: 'sky.detent', args: { target: CALIB2 } },
        {
          cue: 'sky.guidanceWhisper',
          delayPacing: 'postScan.introTarget1GuidanceDelayMs',
          when: onSkyIdle('scan_target_calib2'),
          args: { voice: 'psyche_clinical', copy: 'calib2Guidance' },
        },
      ],
    },
    {
      id: 'calibrate_m57',
      kind: 'instrument',
      stage: 'scan_target_calib2',
      target: CALIB2,
      until: { on: 'instrument.returned', when: { decoded: CALIB2 } },
      onComplete: [
        { cue: 'sky.detent', args: { target: '' } },
        {
          cue: 'comms.toast',
          delayPacing: 'postScan.siblingToastDelayAfterPullbackMs',
          when: onSkyIdle('mg_1_done'),
          args: { copy: 'introTeaser' },
        },
      ],
    },
    {
      id: 'sibling_first_call',
      kind: 'comms',
      stage: 'mg_1_done',
      knot: 'intro_sibling_first_call',
      until: { on: 'comms.closed' },
      onComplete: [{ cue: 'story.storyletDone', args: { id: 'sibling_first_contact' } }, { cue: 'sky.vernierNudge' }],
    },
    {
      id: 'scan_j1419a',
      kind: 'instrument',
      stage: 'scan_target_2',
      target: T2,
      until: { on: 'instrument.returned', when: { decoded: T2 } },
      onComplete: [
        {
          cue: 'comms.secondCallToast',
          delayPacing: 'postScan.postRequiredToastDelayAfterPullbackMs',
          when: onSkyIdle('mg_2_done'),
        },
      ],
    },
    { id: 'first_sleep', kind: 'dream', stage: 'mg_2_done', until: { on: 'dream.slept' } },
    // Sleeping from anywhere in the intro lands here (dev jumps and old saves included).
    { id: 'survey', kind: 'gate', stage: 'complete', enterOn: { on: 'dream.slept' } },
  ],
  reactions: [
    {
      // Shift 2, both required targets in: the Overseer notices your readings (flag overseer-focus, off by default).
      on: {
        on: 'instrument.returned',
        when: { shiftAtLeast: 2, shiftAtMost: 2, decoded: [S2_REQ_A, S2_REQ_B], notFlag: 's2_overseer_focus_seen' },
      },
      requireTarget: true,
      cues: [
        {
          cue: 'sky.overseerLine',
          delayPacing: 'postScan.overseerLineDelayAfterPullbackMs',
          when: { mode: 'waking_3d', instrumentIdle: true, notFlag: 's2_overseer_focus_seen' },
          args: { featureFlag: 'overseer-focus', copy: 'overseerFocus', flag: 's2_overseer_focus_seen' },
        },
      ],
    },
    {
      // Decoding an optional (or later-shift) target: psyche whisper, then maybe a sibling nudge.
      on: { on: 'instrument.returned', when: { stageIn: ['complete', 'mg_2_done'] } },
      requireTarget: true,
      cues: [
        {
          cue: 'sky.psycheWhisper',
          delayPacing: 'postScan.psycheWhisperDelayAfterPullbackMs',
          when: { mode: 'waking_3d', instrumentIdle: true },
        },
        {
          cue: 'comms.proactiveForTarget',
          delayPacing: 'postScan.siblingToastDelayAfterPullbackMs',
          when: { mode: 'waking_3d', instrumentIdle: true },
        },
      ],
    },
  ],
};
