/** One browser frame request for the active renderers. A layer can retire itself mid-frame. */
type Tick = (time: number) => void;

export class FrameScheduler {
  // Copy on changes only. A callback can start or retire a layer during dispatch.
  private layers: Tick[] = [];
  private pending: number | null = null;
  private readonly tick = (now: number) => {
    this.pending = null;
    // Schedule first so a thrown frame cannot strand the other renderers.
    this.schedule();
    let failure: unknown;
    for (const layer of this.layers) {
      if (!this.layers.includes(layer)) continue;
      try { layer(now); } catch (error) { failure ??= error; }
    }
    if (failure) throw failure;
  };

  private schedule(): void {
    if (this.pending === null && typeof requestAnimationFrame === 'function') {
      this.pending = requestAnimationFrame(this.tick);
    }
  }

  add(layer: Tick): void {
    if (!this.layers.includes(layer)) this.layers = [...this.layers, layer];
    this.schedule();
  }

  remove(layer: Tick): void {
    if (!this.layers.includes(layer)) return;
    this.layers = this.layers.filter(item => item !== layer);
    if (!this.layers.length && this.pending !== null) {
      cancelAnimationFrame(this.pending);
      this.pending = null;
    }
  }

  reset(): void {
    if (this.pending !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.pending);
    }
    this.pending = null;
    this.layers = [];
  }
}

const frames = new FrameScheduler();

/** Drop queued layers and any pending frame handle (test teardown after fake timers). */
export function resetFrameScheduler(): void {
  frames.reset();
}

/** Adapt only backing resolution. Ignore suspension gaps and require a longer recovery than downgrade. */
export class FrameQuality {
  private last: number | null = null;
  private count = 0;
  private totalMs = 0;
  private pressure = 0;
  private level = 0;
  frameMs = 0;
  changes = 0;

  get scale(): number { return 1 - this.level * 0.2; }

  resetWindow(): void {
    this.last = null;
    this.count = this.totalMs = this.pressure = 0;
  }

  sample(now: number): boolean {
    const gap = this.last === null ? 0 : now - this.last;
    this.last = now;
    if (gap > 250) {
      this.resetWindow();
      return false;
    }
    if (gap <= 0) return false;
    this.count++;
    this.totalMs += gap;
    if (this.totalMs < 1000) return false;
    this.frameMs = this.totalMs / this.count;
    this.totalMs = this.count = 0;
    if (this.frameMs > 24) this.pressure = Math.max(0, this.pressure) + 1;
    else if (this.frameMs < 18.5) this.pressure = Math.min(0, this.pressure) - 1;
    else this.pressure = 0;
    if (this.pressure >= 2 && this.level < 2) this.level++;
    else if (this.pressure <= -6 && this.level > 0) this.level--;
    else return false;
    this.changes++;
    this.pressure = 0;
    return true;
  }
}

export function scaledDpr(cap: number, scale: number, floor = 1): number {
  const full = Math.min(window.devicePixelRatio || 1, cap);
  return Math.min(full, Math.max(floor, full * scale));
}

export class RenderLoop {
  private readonly quality = new FrameQuality();
  private callback: Tick | null = null;
  private adjust: Tick | null = null;
  private readonly tick = (now: number) => {
    if (this.adjust && this.quality.sample(now)) this.adjust(this.scale);
    this.callback?.(now);
  };

  get scale(): number { return this.quality.scale; }

  stats() {
    return {
      frameMs: Number(this.quality.frameMs.toFixed(2)),
      resolutionScale: this.scale,
      qualityChanges: this.quality.changes,
    };
  }

  start(callback: Tick, adjust?: Tick): void {
    if (this.callback) return;
    this.callback = callback;
    this.adjust = adjust ?? null;
    this.quality.resetWindow();
    frames.add(this.tick);
  }

  stop(): void {
    frames.remove(this.tick);
    this.callback = this.adjust = null;
  }
}
