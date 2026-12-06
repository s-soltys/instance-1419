import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Sequencer, type SequencerClock } from '../../src/engine/time/Sequencer';

const fakeClock: SequencerClock = {
  now: () => Date.now(),
  setTimeout: (fn, ms) => setTimeout(fn, ms) as unknown as number,
  clearTimeout: (h) => clearTimeout(h),
};

describe('Sequencer', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('replaces a pending beat with the same name', () => {
    const seq = new Sequencer(fakeClock);
    const calls: string[] = [];
    seq.after('whisper', 100, () => calls.push('a'));
    seq.after('whisper', 100, () => calls.push('b'));
    vi.advanceTimersByTime(150);
    expect(calls).toEqual(['b']);
    expect(seq.isPending('whisper')).toBe(false);
  });

  it('runs timelines in order and skips to the end', () => {
    const seq = new Sequencer(fakeClock);
    const calls: string[] = [];
    seq.timeline('brief', [
      { delayMs: 520, run: () => calls.push('fade') },
      { delayMs: 320, run: () => calls.push('hide') },
    ]);
    vi.advanceTimersByTime(600);
    expect(calls).toEqual(['fade']);
    expect(seq.skip('brief')).toBe(true);
    expect(calls).toEqual(['fade', 'hide']);
    vi.advanceTimersByTime(1000);
    expect(calls).toEqual(['fade', 'hide']);
  });

  it('pauses with the remaining time intact', () => {
    const seq = new Sequencer(fakeClock);
    const fn = vi.fn();
    seq.after('toast', 1000, fn);
    vi.advanceTimersByTime(600);
    seq.pause();
    vi.advanceTimersByTime(5000);
    expect(fn).not.toHaveBeenCalled();
    seq.resume();
    vi.advanceTimersByTime(399);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('reports game time that stands still while paused', () => {
    const seq = new Sequencer(fakeClock);
    const t0 = seq.now();
    vi.advanceTimersByTime(100);
    seq.pause();
    vi.advanceTimersByTime(1000);
    expect(seq.now() - t0).toBe(100);
    seq.resume();
    vi.advanceTimersByTime(50);
    expect(seq.now() - t0).toBe(150);
  });

  it('repeats until cancelled, and scopes cancel only their own beats', () => {
    const seq = new Sequencer(fakeClock);
    const tick = vi.fn();
    const other = vi.fn();
    const dream = seq.scope('dream');
    dream.every('tick', 100, tick);
    seq.after('sky:hint', 250, other);
    vi.advanceTimersByTime(350);
    expect(tick).toHaveBeenCalledTimes(3);
    dream.cancelAll();
    vi.advanceTimersByTime(500);
    expect(tick).toHaveBeenCalledTimes(3);
    expect(other).toHaveBeenCalledTimes(1);
  });

  it('lets a step restart its own beat', () => {
    const seq = new Sequencer(fakeClock);
    let n = 0;
    const again = () => {
      n += 1;
      if (n < 3) seq.after('loop', 10, again);
    };
    seq.after('loop', 10, again);
    vi.advanceTimersByTime(100);
    expect(n).toBe(3);
  });
});
