import type {
  FlowBeat,
  FlowCondition,
  FlowCue,
  FlowDef,
  FlowEvent,
  FlowEventMatcher,
  FlowTrack,
} from './flowTypes.ts';

/** The slice of game state the flow reads. */
export interface FlowState {
  introStage: string;
  mode: string;
  shift: number;
  decodedMinigameTargets: readonly string[];
  storyFlags?: Readonly<Record<string, boolean | undefined>>;
}

export interface FlowHost {
  getState(): FlowState;
  /** Write the intro stage of the beat that just became current. */
  setStage(stage: string): void;
  /** Persist that a beat without a stage finished (stored as a story flag). */
  markDone(flagName: string): void;
  /** Carry out a cue; `event` is the event that caused it, if any. */
  emit(cue: FlowCue, event: FlowEvent | null): void;
  /** True while an instrument is open or being dived into. */
  isInstrumentActive?(): boolean;
}

export interface FlowDispatchResult {
  /** The event completed or jumped to a beat. */
  advanced: boolean;
  /** Id of the beat that is current after the event. */
  beatId: string | null;
}

const doneFlag = (flowId: string, path: string): string => `flow.${flowId}.${path}`;

function asList(v: string | string[] | undefined): string[] {
  return v === undefined ? [] : Array.isArray(v) ? v : [v];
}

/**
 * Walks a {@link FlowDef}: finds the current beat from saved state, completes beats on matching
 * events, writes stages, and emits cues. Clock-free and DOM-free; the UI carries cues out and the
 * simulator can drive it headless. Written with erasable TypeScript only (see flowTypes.ts).
 */
export class FlowDirector {
  private readonly flows: FlowDef[];
  private readonly host: FlowHost;

  constructor(flows: FlowDef[], host: FlowHost) {
    this.flows = flows;
    this.host = host;
  }

  /** The flow covering the current shift. */
  activeFlow(): FlowDef | null {
    const shift = this.host.getState().shift;
    return this.flows.find((f) => f.shifts.includes(shift)) ?? null;
  }

  currentBeat(): FlowBeat | null {
    const flow = this.activeFlow();
    if (!flow) return null;
    const i = this.currentIndex(flow);
    return i >= 0 ? flow.beats[i] : null;
  }

  /** Evaluate a data condition against current state. */
  check(cond: FlowCondition | undefined): boolean {
    if (!cond) return true;
    const s = this.host.getState();
    const decoded = new Set(s.decodedMinigameTargets);
    if (cond.decoded !== undefined && !asList(cond.decoded).every((id) => decoded.has(id))) return false;
    if (cond.flag !== undefined && !s.storyFlags?.[cond.flag]) return false;
    if (cond.notFlag !== undefined && s.storyFlags?.[cond.notFlag]) return false;
    if (cond.stage !== undefined && s.introStage !== cond.stage) return false;
    if (cond.stageIn !== undefined && !cond.stageIn.includes(s.introStage)) return false;
    if (cond.mode !== undefined && s.mode !== cond.mode) return false;
    if (cond.shiftAtLeast !== undefined && s.shift < cond.shiftAtLeast) return false;
    if (cond.shiftAtMost !== undefined && s.shift > cond.shiftAtMost) return false;
    if (cond.instrumentIdle !== undefined && Boolean(this.host.isInstrumentActive?.()) === cond.instrumentIdle) return false;
    if (cond.all !== undefined && !cond.all.every((c) => this.check(c))) return false;
    if (cond.any !== undefined && !cond.any.some((c) => this.check(c))) return false;
    if (cond.not !== undefined && this.check(cond.not)) return false;
    return true;
  }

  dispatch(event: FlowEvent): FlowDispatchResult {
    const flow = this.activeFlow();
    if (!flow) return { advanced: false, beatId: null };
    const index = this.currentIndex(flow);
    const beat = index >= 0 ? flow.beats[index] : null;

    // 1. Jumps: a later beat that enters on this event.
    for (let j = Math.max(0, index + 1); j < flow.beats.length; j++) {
      const target = flow.beats[j];
      if (target.enterOn && this.matches(target.enterOn, event)) {
        for (let k = Math.max(0, index); k < j; k++) this.markBeatDone(flow, flow.beats[k]);
        this.enter(flow, j, event);
        return { advanced: true, beatId: target.id };
      }
    }

    if (beat) {
      // 2. Parallel tracks of the current beat.
      if (beat.parallel && beat.parallel.length > 0) {
        const progressed = this.dispatchTracks(flow, beat, event);
        if (progressed && beat.parallel.every((t) => this.trackIndex(flow, beat, t) < 0)) {
          this.complete(flow, index, event, null);
          return { advanced: true, beatId: this.currentBeat()?.id ?? null };
        }
        if (progressed) return { advanced: true, beatId: beat.id };
      }

      // 3. The beat's own completion event.
      if (beat.until && this.matches(beat.until, event)) {
        const branch =
          event.type === 'setPiece.result' && beat.branches ? (beat.branches[event.result] ?? null) : null;
        this.complete(flow, index, event, branch);
        return { advanced: true, beatId: this.currentBeat()?.id ?? null };
      }
    }

    // 4. Reactions: the event did not move the flow.
    for (const reaction of flow.reactions ?? []) {
      if (!this.matches(reaction.on, event)) continue;
      if (reaction.requireTarget && !(event.type === 'instrument.returned' && event.targetId)) continue;
      for (const cue of reaction.cues) this.host.emit(cue, event);
    }
    return { advanced: false, beatId: beat?.id ?? null };
  }

  // ---------- internals ----------

  private usesStages(flow: FlowDef): boolean {
    return flow.beats.some((b) => b.stage !== undefined);
  }

  private currentIndex(flow: FlowDef): number {
    const s = this.host.getState();
    const byStage = this.usesStages(flow) ? flow.beats.findIndex((b) => b.stage === s.introStage) : -1;
    if (byStage >= 0) {
      const gate = flow.beats[byStage];
      // A stage beat that waits for something is current. A pure gate (e.g. "complete") hands on
      // to the first unfinished stage-less beat after it, so later shifts can follow on.
      if (gate.until || gate.parallel?.length || gate.kind === 'setPiece') return byStage;
      for (let i = byStage + 1; i < flow.beats.length; i++) {
        const b = flow.beats[i];
        if (b.stage !== undefined) break;
        if (this.isDone(flow, b) || !this.check(b.when)) continue;
        return i;
      }
      return byStage;
    }
    for (let i = 0; i < flow.beats.length; i++) {
      const b = flow.beats[i];
      if (b.stage !== undefined || this.isDone(flow, b)) continue;
      if (!this.check(b.when)) continue;
      return i;
    }
    return -1;
  }

  private isDone(flow: FlowDef, beat: FlowBeat): boolean {
    return Boolean(this.host.getState().storyFlags?.[doneFlag(flow.id, beat.id)]);
  }

  private markBeatDone(flow: FlowDef, beat: FlowBeat): void {
    if (beat.stage === undefined) this.host.markDone(doneFlag(flow.id, beat.id));
  }

  private nextIndex(flow: FlowDef, from: number): number {
    for (let j = from + 1; j < flow.beats.length; j++) {
      if (this.check(flow.beats[j].when)) return j;
    }
    return -1;
  }

  private complete(flow: FlowDef, index: number, event: FlowEvent, branchTo: string | null): void {
    const beat = flow.beats[index];
    this.markBeatDone(flow, beat);
    let next = branchTo ? flow.beats.findIndex((b) => b.id === branchTo) : this.nextIndex(flow, index);
    if (branchTo && next < 0) next = this.nextIndex(flow, index);
    // Beats skipped by a branch count as done.
    if (branchTo && next > index + 1) {
      for (let k = index + 1; k < next; k++) this.markBeatDone(flow, flow.beats[k]);
    }
    if (next >= 0 && flow.beats[next].stage !== undefined) this.host.setStage(flow.beats[next].stage as string);
    for (const cue of beat.onComplete ?? []) this.host.emit(cue, event);
    if (next >= 0) this.announce(flow.beats[next], event);
  }

  private enter(flow: FlowDef, index: number, event: FlowEvent): void {
    const beat = flow.beats[index];
    if (beat.stage !== undefined) this.host.setStage(beat.stage);
    this.announce(beat, event);
  }

  private announce(beat: FlowBeat, event: FlowEvent): void {
    for (const cue of beat.onEnter ?? []) this.host.emit(cue, event);
    if (beat.kind === 'setPiece' && beat.setPiece) {
      this.host.emit({ cue: 'setPiece.start', args: { id: beat.setPiece.id, ...(beat.setPiece.params ?? {}) } }, event);
    }
  }

  private trackIndex(flow: FlowDef, beat: FlowBeat, track: FlowTrack): number {
    for (let i = 0; i < track.beats.length; i++) {
      const sub = track.beats[i];
      if (this.host.getState().storyFlags?.[doneFlag(flow.id, `${beat.id}/${track.id}/${sub.id}`)]) continue;
      if (!this.check(sub.when)) continue;
      return i;
    }
    return -1;
  }

  private dispatchTracks(flow: FlowDef, beat: FlowBeat, event: FlowEvent): boolean {
    let progressed = false;
    for (const track of beat.parallel ?? []) {
      const i = this.trackIndex(flow, beat, track);
      if (i < 0) continue;
      const sub = track.beats[i];
      if (!sub.until || !this.matches(sub.until, event)) continue;
      this.host.markDone(doneFlag(flow.id, `${beat.id}/${track.id}/${sub.id}`));
      for (const cue of sub.onComplete ?? []) this.host.emit(cue, event);
      const nextSub = this.trackIndex(flow, beat, track);
      if (nextSub >= 0) this.announce(track.beats[nextSub], event);
      progressed = true;
    }
    return progressed;
  }

  private matches(m: FlowEventMatcher, event: FlowEvent): boolean {
    if (m.on !== event.type) return false;
    if (m.name !== undefined && !(event.type === 'trigger' && event.name === m.name)) return false;
    if (m.setPiece !== undefined && !(event.type === 'setPiece.result' && event.id === m.setPiece)) return false;
    if (m.knot !== undefined && !(event.type === 'comms.closed' && event.knot === m.knot)) return false;
    return this.check(m.when);
  }
}
