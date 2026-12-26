import { instrumentEntry } from './instrumentCopy';
import { pacing, uiCopy } from '../../../content';
import type { IMinigame, InstrumentFieldGuide, InstrumentHint } from '../types';

/** Progress gains smaller than this do not count as "making progress" (filters jitter). */
const PROGRESS_EPSILON = 0.02;
/** Longest gap between heartbeats that still counts as play time (pauses and tab switches drop out). */
const MAX_HEARTBEAT_GAP_SEC = 0.5;

/** Generic ladder for any instrument without its own: goal first, then controls. */
export function defaultHintLadder(guide: InstrumentFieldGuide | null | undefined, touch: boolean): InstrumentHint[] {
  if (!guide) return [];
  const controls = touch ? guide.controlsTouch : guide.controlsDesktop;
  return [
    { afterSec: 40, text: `${uiCopy.instrumentHints.goalPrefix}${guide.goalSummary}` },
    { afterSec: 80, text: `${uiCopy.instrumentHints.controlsPrefix}${controls}` },
  ].filter((h) => h.text.trim().length > 8);
}

/** Keep live conditional hints where a game can diagnose the exact mistake. */
export function instrumentHintLadder(mg: IMinigame, touch: boolean) {
  const guide = mg.getFieldGuide?.();
  const fallback = defaultHintLadder(guide, touch);
  const controls = touch ? guide?.controlsTouch : guide?.controlsDesktop;
  const passes = instrumentEntry(mg.id)?.passes.map(pass => {
    if (!('tip' in pass) || !controls) return fallback;
    return [
      { afterSec: pacing.minigames.passTipSec, text: pass.tip },
      { afterSec: pacing.minigames.passControlsSec, text: uiCopy.instrumentHints.controlsPrefix + controls },
    ];
  });
  return (stage: number) => {
    const own = mg.getHints?.(stage);
    return own?.length ? own : passes?.[stage - 1] ?? fallback;
  };
}

/**
 * Watches an instrument's heartbeats and decides which hint, if any, to show. DOM-free and
 * clock-free (callers pass time), so it runs the same for all 21 instruments and in tests.
 */
export class HintCoach {
  private stage = -1;
  private best = 0;
  private stalledSec = 0;
  private lastNowSec: number | null = null;
  private shown: InstrumentHint | null = null;

  constructor(private readonly ladderFor: (stage: number) => readonly InstrumentHint[]) {}

  /** Seconds since the last real progress on the current stage. */
  getStalledSec(): number {
    return this.stalledSec;
  }

  /**
   * Feed one heartbeat. Returns the hint to show now (null for none). `changed` is true when the
   * shown hint differs from the previous call, so callers can log or animate once.
   */
  observe(stage: number, progress01: number, nowSec: number): { hint: InstrumentHint | null; changed: boolean } {
    const dt = this.lastNowSec === null ? 0 : Math.min(MAX_HEARTBEAT_GAP_SEC, Math.max(0, nowSec - this.lastNowSec));
    this.lastNowSec = nowSec;
    if (stage !== this.stage) {
      this.stage = stage;
      this.best = progress01;
      this.stalledSec = 0;
    } else if (progress01 > this.best + PROGRESS_EPSILON) {
      this.best = progress01;
      this.stalledSec = 0;
    } else {
      this.stalledSec += dt;
    }

    let next: InstrumentHint | null = null;
    for (const rung of this.ladderFor(stage)) {
      if (rung.afterSec > this.stalledSec) continue;
      if (rung.applies && !rung.applies()) continue;
      if (!next || rung.afterSec >= next.afterSec) next = rung;
    }
    const changed = next?.text !== this.shown?.text;
    this.shown = next;
    return { hint: next, changed };
  }

  /** Forget timing so time spent paused is not counted. */
  pause(): void {
    this.lastNowSec = null;
  }

  reset(): void {
    this.stage = -1;
    this.best = 0;
    this.stalledSec = 0;
    this.lastNowSec = null;
    this.shown = null;
  }
}
