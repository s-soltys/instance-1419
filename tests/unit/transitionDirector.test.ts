// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  TRANSITION_TIMINGS,
  TransitionDirector,
  type TransitionKind,
} from '../../src/ui/kit/TransitionDirector';

describe('TransitionDirector timing invariants & CSS custom property sync', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML = `
      <div id="root">
        <div id="transition-stage" class="transition-stage">
          <span id="transition-label"></span>
        </div>
        <section id="optics-layer"></section>
        <section id="dream-layer" class="hidden"></section>
      </div>
    `;
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('guarantees zero CSS-tail hard-cuts across all transition kinds', () => {
    const kinds = Object.keys(TRANSITION_TIMINGS) as TransitionKind[];
    expect(kinds.length).toBeGreaterThanOrEqual(6);

    for (const kind of kinds) {
      const spec = TRANSITION_TIMINGS[kind];
      const arriveMs = spec.durationMs - spec.switchMs;
      expect(spec.switchMs).toBeGreaterThan(0);
      expect(spec.switchMs).toBeLessThan(spec.durationMs);
      expect(spec.leaveMs).toBeGreaterThan(spec.switchMs);
      expect(spec.leaveMs).toBeLessThanOrEqual(spec.durationMs);
      expect(spec.switchMs + arriveMs).toBe(spec.durationMs);
      expect(arriveMs).toBeGreaterThanOrEqual(800);
    }
  });

  it('injects matching --ts-dur/--ts-switch/--ts-leave/--ts-arrive variables and cleans them up on complete', () => {
    const root = document.querySelector<HTMLElement>('#root')!;
    const stage = root.querySelector<HTMLElement>('#transition-stage')!;
    const fromEl = root.querySelector<HTMLElement>('#optics-layer')!;
    const toEl = root.querySelector<HTMLElement>('#dream-layer')!;

    const director = new TransitionDirector(root);
    const onMidpoint = vi.fn();
    const onComplete = vi.fn();

    director.play({
      kind: 'dream_submerge',
      label: 'DRIFTING INTO SLEEP…',
      tone: 'warm',
      fromSelector: '#optics-layer',
      toSelector: '#dream-layer',
      onMidpoint,
      onComplete,
    });

    const spec = TRANSITION_TIMINGS.dream_submerge;
    const expectedArrive = spec.durationMs - spec.switchMs;
    expect(stage.style.getPropertyValue('--ts-dur')).toBe(`${spec.durationMs}ms`);
    expect(stage.style.getPropertyValue('--ts-switch')).toBe(`${spec.switchMs}ms`);
    expect(stage.style.getPropertyValue('--ts-leave')).toBe(`${spec.leaveMs}ms`);
    expect(stage.style.getPropertyValue('--ts-arrive')).toBe(`${expectedArrive}ms`);
    expect(fromEl.style.getPropertyValue('--ts-leave')).toBe(`${spec.leaveMs}ms`);

    vi.advanceTimersByTime(spec.switchMs);
    expect(onMidpoint).toHaveBeenCalledTimes(1);
    expect(toEl.style.getPropertyValue('--ts-arrive')).toBe(`${expectedArrive}ms`);

    vi.advanceTimersByTime(expectedArrive + 10);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(stage.classList.contains('is-active')).toBe(false);
    expect(stage.style.getPropertyValue('--ts-dur')).toBe('');
    expect(fromEl.style.getPropertyValue('--ts-leave')).toBe('');
    expect(toEl.style.getPropertyValue('--ts-arrive')).toBe('');
  });
});
