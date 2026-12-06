import type { TimerApi } from '../../../engine/time/Sequencer';

export interface AutoDiveHooks {
  durationMs: () => number;
  /** Abort the countdown on this tick (instrument opened, overlay up…). */
  shouldAbort: () => boolean;
  onReady: (targetId: string) => void;
  /** Repaint the countdown UI. */
  onChange: () => void;
  now?: () => number;
}

/**
 * The "auto-engage instrument" countdown on a locked target. Holding it marks the target so the
 * countdown does not restart until the player looks away.
 */
export class AutoDiveCountdown {
  targetId: string | null = null;
  heldTargetId: string | null = null;
  private deadlineMs = 0;

  constructor(
    private readonly hooks: AutoDiveHooks,
    private readonly timers: TimerApi
  ) {}

  private now(): number {
    return this.hooks.now?.() ?? this.timers.now();
  }

  isRunning(targetId: string): boolean {
    return this.targetId === targetId && this.timers.isPending('autoDive');
  }

  /** 0..1 progress and whole seconds left, for the UI. */
  progress(): { frac: number; secs: number } {
    const duration = this.hooks.durationMs();
    const rem = Math.max(0, this.deadlineMs - this.now());
    return {
      frac: Math.min(1, Math.max(0, 1 - rem / duration)),
      secs: Math.max(1, Math.ceil(rem / 1000)),
    };
  }

  start(targetId: string): void {
    if (this.isRunning(targetId)) return;
    this.cancel(false);
    this.targetId = targetId;
    this.deadlineMs = this.now() + this.hooks.durationMs();
    this.hooks.onChange();
    this.timers.every('autoDive', 180, () => {
      if (!this.targetId || this.hooks.shouldAbort()) {
        this.cancel(false);
        return;
      }
      if (this.deadlineMs - this.now() <= 0) {
        const ready = this.targetId;
        this.cancel(false);
        this.hooks.onReady(ready);
        return;
      }
      this.hooks.onChange();
    });
  }

  cancel(markHeld = false): void {
    this.timers.cancel('autoDive');
    if (markHeld && this.targetId) this.heldTargetId = this.targetId;
    this.targetId = null;
    this.deadlineMs = 0;
    this.hooks.onChange();
  }
}
