import { pacing, uiCopy } from '../../content';
import type { FlowCondition, FlowCue, FlowCueArg, FlowEvent } from '../../engine/flow/flowTypes';
import type { AnomalySpec } from '../../engine/OpticsScene';
import { isFlagOn } from '../../platform/featureFlags';

/** What the cue handlers need from the rest of the UI. Each handler owns its own timer slot. */
export interface FlowCueHost {
  check(cond: FlowCondition | undefined): boolean;
  specById(targetId: string): AnomalySpec | null;
  sky: {
    setDetent(targetId: string | null): void;
    /** The whisper slot: scheduling cancels a pending whisper. */
    scheduleWhisper(delayMs: number, fn: () => void): void;
    showGuidance(voiceId: string, text: string): void;
    /** A one-off line in the whisper slot that hides itself. */
    showLine(voiceId: string, text: string, autoHideMs: number): void;
    showPsycheEcho(spec: AnomalySpec): void;
    setVernierNudge(on: boolean): void;
  };
  comms: {
    /** The comms proactive slot. */
    scheduleProactive(delayMs: number, fn: () => void): void;
    showToast(text: string): void;
    queueSecondCall(): void;
    triggerProactiveFor(spec: AnomalySpec): void;
  };
  story: {
    markStoryletDone(id: string): void;
    setFlag(flag: string): void;
  };
  /** Shell-owned one-shot timer, keyed so a repeat replaces the pending one. */
  after(key: string, delayMs: number, fn: () => void): void;
}

type CueHandler = (cue: FlowCue, event: FlowEvent | null, delayMs: number) => void;

/** A bespoke set piece: takes over the stage and later dispatches `setPiece.result`. */
export type SetPieceStarter = (params: Record<string, FlowCueArg>, event: FlowEvent | null) => void;

/** Read a dotted pacing.json path such as `postScan.siblingToastDelayAfterPullbackMs`. */
export function pacingDelay(path: string | undefined): number | null {
  if (!path) return null;
  let node: unknown = pacing;
  for (const key of path.split('.')) {
    if (!node || typeof node !== 'object') return null;
    node = (node as Record<string, unknown>)[key];
  }
  return typeof node === 'number' ? node : null;
}

function copyFrom(table: Record<string, unknown>, key: unknown): string | null {
  const v = typeof key === 'string' ? table[key] : undefined;
  return typeof v === 'string' ? v : null;
}

/**
 * Carries out the flow's cues in the UI. The flow says what and when; the handlers say how,
 * and re-check the cue's `when` at fire time because the player may have moved on.
 */
export class FlowCueRunner {
  private readonly handlers: Record<string, CueHandler>;
  private readonly setPieces = new Map<string, SetPieceStarter>();

  constructor(h: FlowCueHost) {
    const gated = (cue: FlowCue, fn: () => void) => () => {
      if (h.check(cue.when)) fn();
    };
    const targetSpec = (event: FlowEvent | null): AnomalySpec | null =>
      event?.type === 'instrument.returned' && event.targetId ? h.specById(event.targetId) : null;

    this.handlers = {
      'sky.detent': (cue) => {
        const target = cue.args?.target;
        h.sky.setDetent(typeof target === 'string' && target ? target : null);
      },
      'sky.guidanceWhisper': (cue, _e, delay) => {
        const text = copyFrom(uiCopy.flow, cue.args?.copy);
        const voice = typeof cue.args?.voice === 'string' ? cue.args.voice : 'psyche_clinical';
        if (!text) return;
        h.sky.scheduleWhisper(delay, gated(cue, () => h.sky.showGuidance(voice, text)));
      },
      'sky.psycheWhisper': (cue, event, delay) => {
        const spec = targetSpec(event);
        if (!spec) return;
        h.sky.scheduleWhisper(delay, gated(cue, () => h.sky.showPsycheEcho(spec)));
      },
      'sky.overseerLine': (cue, _e, delay) => {
        const text = copyFrom(uiCopy.flow, cue.args?.copy);
        if (!text) return;
        h.after('flow:overseerLine', delay, gated(cue, () => {
          if (typeof cue.args?.flag === 'string') h.story.setFlag(cue.args.flag);
          h.sky.showLine('overseer', text, pacing.postScan.overseerLineDurationMs);
        }));
      },
      'sky.vernierNudge': () => h.sky.setVernierNudge(true),
      'comms.toast': (cue, _e, delay) => {
        const text = copyFrom(uiCopy.commsToast, cue.args?.copy);
        if (!text) return;
        h.comms.scheduleProactive(delay, gated(cue, () => h.comms.showToast(text)));
      },
      'comms.secondCallToast': (cue, _e, delay) => {
        h.after(
          'flow:secondCall',
          delay,
          gated(cue, () => {
            h.comms.queueSecondCall();
            h.comms.showToast(uiCopy.commsToast.postTarget2);
          })
        );
      },
      'comms.proactiveForTarget': (cue, event, delay) => {
        const spec = targetSpec(event);
        if (!spec) return;
        h.comms.scheduleProactive(delay, gated(cue, () => h.comms.triggerProactiveFor(spec)));
      },
      'story.storyletDone': (cue) => {
        if (typeof cue.args?.id === 'string') h.story.markStoryletDone(cue.args.id);
      },
      'setPiece.start': (cue, event, delay) => {
        const { id, ...params } = cue.args ?? {};
        const start = typeof id === 'string' ? this.setPieces.get(id) : undefined;
        if (!start) {
          console.warn(`[flow] no set piece registered for "${String(id)}"`);
          return;
        }
        if (delay > 0) h.after(`flow:setPiece:${String(id)}`, delay, gated(cue, () => start(params, event)));
        else if (h.check(cue.when)) start(params, event);
      },
    };
  }

  /** A set-piece scene registers here; the flow's `setPiece` beats start it by id. */
  registerSetPiece(id: string, start: SetPieceStarter): void {
    this.setPieces.set(id, start);
  }

  /** Names of the cues this runner knows (the flow test checks the data against it). */
  static readonly cueNames = [
    'sky.detent',
    'sky.guidanceWhisper',
    'sky.psycheWhisper',
    'sky.overseerLine',
    'sky.vernierNudge',
    'comms.toast',
    'comms.secondCallToast',
    'comms.proactiveForTarget',
    'story.storyletDone',
    'setPiece.start',
  ] as const;

  run(cue: FlowCue, event: FlowEvent | null): void {
    // A cue can be a taste experiment: it runs only while its feature flag is on.
    const featureFlag = cue.args?.featureFlag;
    if (typeof featureFlag === 'string' && !isFlagOn(featureFlag)) return;
    const handler = this.handlers[cue.cue];
    if (!handler) {
      console.warn(`[flow] no handler for cue "${cue.cue}"`);
      return;
    }
    handler(cue, event, pacingDelay(cue.delayPacing) ?? cue.delayMs ?? 0);
  }
}
