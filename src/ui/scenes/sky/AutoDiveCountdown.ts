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
  private tickTimer: number | null = null;

  constructor(private readonly hooks: AutoDiveHooks) {}

  private now(): number {
    return this.hooks.now?.() ?? Date.now();
  }

  isRunning(targetId: string): boolean {
    return this.targetId === targetId && this.tickTimer !== null;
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
    this.tickTimer = window.setInterval(() => {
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
    }, 180);
  }

  cancel(markHeld = false): void {
    if (this.tickTimer !== null) {
      window.clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
    if (markHeld && this.targetId) this.heldTargetId = this.targetId;
    this.targetId = null;
    this.deadlineMs = 0;
    this.hooks.onChange();
  }
}
