/**
 * Named, pausable timers and timelines for every timed beat in the UI (decision D5).
 *
 * Replaces scattered `window.setTimeout` chains. Each beat has a name, so starting it again
 * replaces the pending one, and the whole game can pause (settings, codex, feedback overlay,
 * later the Steam overlay), resume with the remaining time intact, or skip a beat to its end.
 * DOM-free; tests drive it with fake timers.
 */
export interface TimerApi {
  /** Run `fn` once after `delayMs`, replacing any pending beat with this name. */
  after(name: string, delayMs: number, fn: () => void): void;
  /** Run `fn` every `intervalMs` until cancelled, replacing any pending beat with this name. */
  every(name: string, intervalMs: number, fn: () => void): void;
  /** Run steps in order; each waits `delayMs` after the previous one. */
  timeline(name: string, steps: readonly TimelineStep[]): void;
  cancel(name: string): void;
  isPending(name: string): boolean;
  /** Run the pending beat's remaining steps now, in order (a repeating beat just fires once and stops). */
  skip(name: string): boolean;
  /** Game time in ms: wall time minus time spent paused. Use it for deadlines and countdowns. */
  now(): number;
}

export interface TimelineStep {
  delayMs: number;
  run: () => void;
}

interface Beat {
  steps: TimelineStep[];
  index: number;
  repeatMs: number | null;
  handle: number | null;
  /** When the current step's wait started (performance clock). */
  startedAt: number;
  /** Wait left for the current step when paused. */
  remainingMs: number;
}

export interface SequencerClock {
  now(): number;
  setTimeout(fn: () => void, ms: number): number;
  clearTimeout(handle: number): void;
}

const browserClock: SequencerClock = {
  now: () => performance.now(),
  setTimeout: (fn, ms) => window.setTimeout(fn, ms),
  clearTimeout: (h) => window.clearTimeout(h),
};

export class Sequencer implements TimerApi {
  private readonly beats = new Map<string, Beat>();
  private paused = false;
  private pausedAt = 0;
  private pausedTotal = 0;

  constructor(private readonly clock: SequencerClock = browserClock) {}

  after(name: string, delayMs: number, fn: () => void): void {
    this.start(name, [{ delayMs, run: fn }], null);
  }

  every(name: string, intervalMs: number, fn: () => void): void {
    this.start(name, [{ delayMs: intervalMs, run: fn }], intervalMs);
  }

  timeline(name: string, steps: readonly TimelineStep[]): void {
    this.start(name, [...steps], null);
  }

  cancel(name: string): void {
    const beat = this.beats.get(name);
    if (!beat) return;
    if (beat.handle !== null) this.clock.clearTimeout(beat.handle);
    this.beats.delete(name);
  }

  /** Cancel every beat whose name starts with `prefix` (all beats when omitted). */
  cancelAll(prefix = ''): void {
    for (const name of [...this.beats.keys()]) {
      if (name.startsWith(prefix)) this.cancel(name);
    }
  }

  isPending(name: string): boolean {
    return this.beats.has(name);
  }

  pendingNames(): string[] {
    return [...this.beats.keys()];
  }

  skip(name: string): boolean {
    const beat = this.beats.get(name);
    if (!beat) return false;
    this.cancel(name);
    const rest = beat.repeatMs !== null ? beat.steps.slice(0, 1) : beat.steps.slice(beat.index);
    for (const step of rest) step.run();
    return true;
  }

  now(): number {
    const t = this.clock.now();
    return t - this.pausedTotal - (this.paused ? t - this.pausedAt : 0);
  }

  isPaused(): boolean {
    return this.paused;
  }

  /** Freeze every beat; remaining wait times are kept. */
  pause(): void {
    if (this.paused) return;
    this.paused = true;
    const now = this.clock.now();
    this.pausedAt = now;
    for (const beat of this.beats.values()) {
      if (beat.handle !== null) {
        this.clock.clearTimeout(beat.handle);
        beat.handle = null;
      }
      beat.remainingMs = Math.max(0, beat.remainingMs - (now - beat.startedAt));
    }
  }

  resume(): void {
    if (!this.paused) return;
    this.paused = false;
    this.pausedTotal += this.clock.now() - this.pausedAt;
    for (const [name, beat] of this.beats) this.arm(name, beat);
  }

  setPaused(paused: boolean): void {
    if (paused) this.pause();
    else this.resume();
  }

  /** A view whose beat names are prefixed, so one owner can cancel just its own beats. */
  scope(prefix: string): TimerScope {
    return new TimerScope(this, `${prefix}:`);
  }

  private start(name: string, steps: TimelineStep[], repeatMs: number | null): void {
    this.cancel(name);
    if (steps.length === 0) return;
    const beat: Beat = { steps, index: 0, repeatMs, handle: null, startedAt: 0, remainingMs: steps[0].delayMs };
    this.beats.set(name, beat);
    if (!this.paused) this.arm(name, beat);
  }

  private arm(name: string, beat: Beat): void {
    beat.startedAt = this.clock.now();
    beat.handle = this.clock.setTimeout(() => this.fire(name, beat), beat.remainingMs);
  }

  private fire(name: string, beat: Beat): void {
    if (this.beats.get(name) !== beat) return;
    beat.handle = null;
    const step = beat.steps[beat.index];
    if (beat.repeatMs !== null) {
      beat.remainingMs = beat.repeatMs;
      if (!this.paused) this.arm(name, beat);
    } else {
      beat.index += 1;
      if (beat.index >= beat.steps.length) {
        this.beats.delete(name);
      } else {
        beat.remainingMs = beat.steps[beat.index].delayMs;
        if (!this.paused) this.arm(name, beat);
      }
    }
    // Run after bookkeeping so a step may restart or cancel its own beat.
    step.run();
  }
}

/** Prefixed view of a {@link Sequencer}. */
export class TimerScope implements TimerApi {
  constructor(
    private readonly seq: Sequencer,
    private readonly prefix: string
  ) {}

  after(name: string, delayMs: number, fn: () => void): void {
    this.seq.after(this.prefix + name, delayMs, fn);
  }
  every(name: string, intervalMs: number, fn: () => void): void {
    this.seq.every(this.prefix + name, intervalMs, fn);
  }
  timeline(name: string, steps: readonly TimelineStep[]): void {
    this.seq.timeline(this.prefix + name, steps);
  }
  cancel(name: string): void {
    this.seq.cancel(this.prefix + name);
  }
  isPending(name: string): boolean {
    return this.seq.isPending(this.prefix + name);
  }
  skip(name: string): boolean {
    return this.seq.skip(this.prefix + name);
  }
  now(): number {
    return this.seq.now();
  }
  /** Cancel every beat in this scope. */
  cancelAll(): void {
    this.seq.cancelAll(this.prefix);
  }
}
