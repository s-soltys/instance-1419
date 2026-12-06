/**
 * The run's flow as data (decision D1). A shift is an ordered list of beats; the FlowDirector
 * walks it, writes the intro stage, and emits cues that scenes carry out. Everything here is plain
 * data so the shift factory can author it and the simulator can walk it headless.
 *
 * Written with erasable TypeScript only (no enums, no parameter properties) so Node's type
 * stripping can load it from scripts/sim-playthroughs.mjs.
 */

/** Events the game reports to the flow. */
export type FlowEvent =
  | { type: 'prologue.finished' }
  | { type: 'title.begun' }
  /** Back on the sky after an instrument (targetId is the decoded target, if any). */
  | { type: 'instrument.returned'; targetId: string | null }
  | { type: 'comms.closed'; knot?: string }
  | { type: 'dream.slept' }
  /** A custom trigger: content, a set piece, or a scene names it. */
  | { type: 'trigger'; name: string }
  /** A set piece handed control back with a result. */
  | { type: 'setPiece.result'; id: string; result: string };

export type FlowEventType = FlowEvent['type'];

/** Data conditions over game state (plus what the UI reports). All listed keys must hold. */
export interface FlowCondition {
  /** These targets are decoded. */
  decoded?: string | string[];
  /** Story flag is set (true) / unset. */
  flag?: string;
  notFlag?: string;
  stage?: string;
  stageIn?: string[];
  mode?: string;
  shiftAtLeast?: number;
  shiftAtMost?: number;
  /** No instrument is open or being dived into. */
  instrumentIdle?: boolean;
  all?: FlowCondition[];
  any?: FlowCondition[];
  not?: FlowCondition;
}

export interface FlowEventMatcher {
  on: FlowEventType;
  /** For `trigger` events. */
  name?: string;
  /** For `setPiece.result`. */
  setPiece?: string;
  knot?: string;
  /** Checked against state when the event arrives. */
  when?: FlowCondition;
}

export type FlowCueArg = string | number | boolean;

/**
 * Something a scene should do. The UI registers a handler per cue name; the director never
 * touches the DOM or the clock. `delayMs` and a fire-time `when` are carried out by the UI's
 * cue runner on the Sequencer.
 */
export interface FlowCue {
  cue: string;
  delayMs?: number;
  /** Delay read from pacing.json at run time, as a dotted path (e.g. `postScan.siblingToastDelayAfterPullbackMs`). */
  delayPacing?: string;
  /** Re-checked when the cue fires (after any delay). */
  when?: FlowCondition;
  args?: Record<string, FlowCueArg>;
}

export type FlowBeatKind =
  | 'gate'
  | 'scan'
  | 'instrument'
  | 'comms'
  | 'dream'
  | 'audit'
  | 'hibernation'
  | 'dialogue'
  | 'setPiece';

export interface FlowTrack {
  id: string;
  beats: FlowBeat[];
}

export interface FlowBeat {
  id: string;
  kind: FlowBeatKind;
  /** Intro stage written when the beat becomes current (Shift 1 keeps its saved-stage model). */
  stage?: string;
  target?: string;
  knot?: string;
  /** For `setPiece` beats: the scene module that takes over, and its parameters. */
  setPiece?: { id: string; params?: Record<string, FlowCueArg> };
  /** Skip the beat when this does not hold as it is reached. */
  when?: FlowCondition;
  /** The beat completes on this event. */
  until?: FlowEventMatcher;
  /** Jump straight to this beat when the event arrives, from anywhere earlier in the flow. */
  enterOn?: FlowEventMatcher;
  /** Tracks that run alongside; the beat completes when every track has finished. */
  parallel?: FlowTrack[];
  /** Continue at this beat id when this one completes (a join: ends a branch without running the beats after it). */
  next?: string;
  /** For set pieces: result → id of the beat to continue at. */
  branches?: Record<string, string>;
  onEnter?: FlowCue[];
  onComplete?: FlowCue[];
}

/** Runs when an event did not complete a beat (e.g. after decoding an optional target). */
export interface FlowReaction {
  on: FlowEventMatcher;
  /** Only when the event names a target (instrument.returned with a decode). */
  requireTarget?: boolean;
  cues: FlowCue[];
}

export interface FlowDef {
  id: string;
  /** Shifts this flow covers. */
  shifts: number[];
  beats: FlowBeat[];
  reactions?: FlowReaction[];
}
