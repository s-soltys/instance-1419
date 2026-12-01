export type TransitionKind =
  | 'aperture_boot'
  | 'optical_dive'
  | 'optical_pullback'
  | 'dream_submerge'
  | 'dream_wake'
  | 'overseer_slice';

export interface TransitionPlayOptions {
  kind: TransitionKind;
  label: string;
  sublabel?: string;
  eyebrow?: string;
  instrument?: string;
  skippable?: boolean;
  tone?: 'warm' | 'cold';
  fromSelector?: string;
  toSelector?: string;
  onMidpoint: () => void;
  onComplete?: () => void;
}

export interface OverlayPulseOptions {
  midpointMs?: number;
  durationMs?: number;
  onComplete?: () => void;
}

interface TransitionTimings {
  switchMs: number;
  durationMs: number;
  leaveMs: number;
}

/**
 * Tightened meditative GPU-composited timings across major scene seams (2.2s–3.1s).
 * Every transition enforces arriveMs === durationMs - switchMs and leaveMs <= durationMs
 * via CSS custom properties so arriving/leaving layers never hard-cut at finishTransition().
 */
export const TRANSITION_TIMINGS: Record<TransitionKind, TransitionTimings> = {
  aperture_boot: { switchMs: 650, durationMs: 2800, leaveMs: 1750 },
  optical_dive: { switchMs: 850, durationMs: 2600, leaveMs: 1650 },
  optical_pullback: { switchMs: 550, durationMs: 2200, leaveMs: 1350 },
  dream_submerge: { switchMs: 650, durationMs: 3100, leaveMs: 2100 },
  dream_wake: { switchMs: 750, durationMs: 2850, leaveMs: 1850 },
  overseer_slice: { switchMs: 320, durationMs: 1900, leaveMs: 1100 },
};

/**
 * Coordinates seamless, meditative two-layer optical/painterly cross-morphing
 * across every major screen seam—zero opaque interstitial HTML curtains.
 */
export class TransitionDirector {
  private readonly root: HTMLElement;
  private timers: number[] = [];
  private arrivalTimer: number | null = null;
  private activeFromEl: HTMLElement | null = null;
  private activeToEl: HTMLElement | null = null;
  private skipCleanup: (() => void) | null = null;

  constructor(root: HTMLElement) {
    this.root = root;
  }

  private clearTimers(): void {
    for (const id of this.timers) {
      window.clearTimeout(id);
    }
    this.timers = [];
    this.skipCleanup?.();
    this.skipCleanup = null;
  }

  private getStageEl(): HTMLElement | null {
    return this.root.querySelector<HTMLElement>('#transition-stage');
  }

  private clearTimingVars(el: HTMLElement | null): void {
    if (!el) return;
    el.style.removeProperty('--ts-dur');
    el.style.removeProperty('--ts-switch');
    el.style.removeProperty('--ts-leave');
    el.style.removeProperty('--ts-arrive');
  }

  private cleanupInFlightLayers(nextFrom: HTMLElement | null, nextTo: HTMLElement | null): void {
    if (this.activeFromEl) {
      this.activeFromEl.classList.remove('is-leaving');
      delete this.activeFromEl.dataset.leaveKind;
      delete this.activeFromEl.dataset.leaveTone;
      this.clearTimingVars(this.activeFromEl);
      if (this.activeFromEl !== nextFrom && this.activeFromEl !== nextTo) {
        this.activeFromEl.classList.add('hidden');
      }
      this.activeFromEl = null;
    }
    if (this.activeToEl) {
      this.activeToEl.classList.remove('is-arriving', 'is-entering');
      delete this.activeToEl.dataset.arriveKind;
      delete this.activeToEl.dataset.arriveTone;
      this.clearTimingVars(this.activeToEl);
      this.activeToEl = null;
    }
  }

  play(opts: TransitionPlayOptions): void {
    this.clearTimers();

    const stageEl = this.getStageEl();
    const fromEl = opts.fromSelector ? this.root.querySelector<HTMLElement>(opts.fromSelector) : null;
    const toEl = opts.toSelector ? this.root.querySelector<HTMLElement>(opts.toSelector) : null;

    this.cleanupInFlightLayers(fromEl, toEl);

    if (!stageEl) {
      opts.onMidpoint();
      opts.onComplete?.();
      return;
    }

    // optical_dive is pure visual iris zoom — the on-map Zeiss schematic already briefed the player.
    const isDiveBrief = false;
    const isSkippable = Boolean(opts.skippable ?? false);
    const labelEl = stageEl.querySelector<HTMLElement>('#transition-label');
    if (labelEl) {
      labelEl.classList.add('sr-only');
      labelEl.textContent = opts.label;
    }

    const timing = TRANSITION_TIMINGS[opts.kind];
    const arriveMs = Math.max(200, timing.durationMs - timing.switchMs);
    const tone = opts.tone ?? 'cold';

    const applyVars = (el: HTMLElement) => {
      el.style.setProperty('--ts-dur', `${timing.durationMs}ms`);
      el.style.setProperty('--ts-switch', `${timing.switchMs}ms`);
      el.style.setProperty('--ts-leave', `${timing.leaveMs}ms`);
      el.style.setProperty('--ts-arrive', `${arriveMs}ms`);
    };

    applyVars(stageEl);

    if (fromEl && !fromEl.classList.contains('hidden') && fromEl !== toEl) {
      this.activeFromEl = fromEl;
      applyVars(fromEl);
      fromEl.dataset.leaveKind = opts.kind;
      fromEl.dataset.leaveTone = tone;
      const wasLeaving = fromEl.classList.contains('is-leaving');
      if (wasLeaving) {
        fromEl.classList.remove('is-leaving');
        void fromEl.offsetWidth;
      }
      fromEl.classList.add('is-leaving');
    }

    const wasActive = stageEl.classList.contains('is-active') || stageEl.classList.contains('is-pulse');
    stageEl.classList.remove('is-active', 'is-pulse', 'is-dive-brief');
    stageEl.dataset.kind = opts.kind;
    stageEl.dataset.tone = tone;
    stageEl.dataset.phase = 'active';
    stageEl.setAttribute('aria-hidden', isDiveBrief ? 'false' : 'true');
    if (isDiveBrief) {
      stageEl.classList.add('is-dive-brief');
    }
    if (wasActive) {
      void stageEl.offsetWidth;
    }
    stageEl.classList.add('is-active');

    let midpointRan = false;
    let finished = false;

    const runMidpoint = () => {
      if (midpointRan) return;
      midpointRan = true;
      opts.onMidpoint();

      if (toEl) {
        this.activeToEl = toEl;
        applyVars(toEl);
        const wasArriving = toEl.classList.contains('is-arriving') || toEl.classList.contains('is-entering');
        toEl.classList.remove('is-leaving', 'hidden', 'is-arriving', 'is-entering');
        delete toEl.dataset.leaveKind;
        delete toEl.dataset.leaveTone;
        if (wasArriving) {
          void toEl.offsetWidth;
        }
        toEl.dataset.arriveKind = opts.kind;
        toEl.dataset.arriveTone = tone;
        toEl.classList.add('is-arriving', 'is-entering');
      }
    };

    const finishTransition = () => {
      if (finished) return;
      finished = true;
      this.clearTimers();
      if (!midpointRan) {
        runMidpoint();
      }

      stageEl.classList.remove('is-active', 'is-pulse', 'is-dive-brief');
      stageEl.setAttribute('aria-hidden', 'true');
      this.clearTimingVars(stageEl);
      if (labelEl) {
        labelEl.classList.add('sr-only');
      }
      delete stageEl.dataset.phase;

      if (this.activeFromEl && this.activeFromEl !== this.activeToEl) {
        this.activeFromEl.classList.remove('is-leaving');
        delete this.activeFromEl.dataset.leaveKind;
        delete this.activeFromEl.dataset.leaveTone;
        this.clearTimingVars(this.activeFromEl);
        if (!this.activeFromEl.classList.contains('is-arriving')) {
          this.activeFromEl.classList.add('hidden');
        }
      }
      this.activeFromEl = null;

      if (this.activeToEl) {
        this.activeToEl.classList.remove('is-arriving', 'is-entering');
        delete this.activeToEl.dataset.arriveKind;
        delete this.activeToEl.dataset.arriveTone;
        this.clearTimingVars(this.activeToEl);
      }
      this.activeToEl = null;

      opts.onComplete?.();
    };

    if (isSkippable) {
      const onSkipClick = (e: Event) => {
        e.preventDefault();
        e.stopPropagation();
        finishTransition();
      };
      const onSkipKey = (e: KeyboardEvent) => {
        if (e.key === ' ' || e.code === 'Space' || e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          finishTransition();
        }
      };
      stageEl.addEventListener('click', onSkipClick);
      window.addEventListener('keydown', onSkipKey, true);
      this.skipCleanup = () => {
        stageEl.removeEventListener('click', onSkipClick);
        window.removeEventListener('keydown', onSkipKey, true);
      };
    }

    const tSwitch = window.setTimeout(runMidpoint, timing.switchMs);
    const tDone = window.setTimeout(finishTransition, timing.durationMs);

    this.timers.push(tSwitch, tDone);
  }

  playOverlayPulse(
    kind: 'overseer_slice',
    label = 'OVERSEER // LIVE AUDIT',
    onMidpoint?: () => void,
    opts?: OverlayPulseOptions
  ): void {
    this.clearTimers();

    const stageEl = this.getStageEl();
    if (!stageEl) {
      onMidpoint?.();
      opts?.onComplete?.();
      return;
    }

    const labelEl = stageEl.querySelector<HTMLElement>('#transition-label');
    if (labelEl) {
      labelEl.classList.add('sr-only');
      labelEl.textContent = label;
    }

    const midpointMs = opts?.midpointMs ?? 240;
    const durationMs = opts?.durationMs ?? 1350;

    const wasActive = stageEl.classList.contains('is-active') || stageEl.classList.contains('is-pulse');
    stageEl.classList.remove('is-active', 'is-dive-brief');
    stageEl.setAttribute('aria-hidden', 'true');
    stageEl.dataset.kind = kind;
    stageEl.dataset.tone = 'cold';
    stageEl.dataset.phase = 'active';
    stageEl.style.setProperty('--ts-dur', `${durationMs}ms`);
    stageEl.style.setProperty('--ts-switch', `${midpointMs}ms`);
    stageEl.style.setProperty('--ts-arrive', `${Math.max(200, durationMs - midpointMs)}ms`);
    if (wasActive) {
      void stageEl.offsetWidth;
    }
    stageEl.classList.add('is-pulse', 'is-active');

    const tMid = window.setTimeout(() => {
      onMidpoint?.();
    }, midpointMs);

    const tDone = window.setTimeout(() => {
      stageEl.classList.remove('is-active', 'is-pulse', 'is-dive-brief');
      delete stageEl.dataset.phase;
      this.clearTimingVars(stageEl);
      opts?.onComplete?.();
    }, durationMs);

    this.timers.push(tMid, tDone);
  }

  triggerLayerArrival(layerSelector: string): void {
    if (this.arrivalTimer !== null) {
      window.clearTimeout(this.arrivalTimer);
      this.arrivalTimer = null;
    }
    this.root.querySelectorAll('.is-entering').forEach((el) => el.classList.remove('is-entering'));

    const layer = this.root.querySelector<HTMLElement>(layerSelector);
    if (!layer) return;

    void layer.offsetWidth;
    layer.classList.add('is-entering');
    this.arrivalTimer = window.setTimeout(() => {
      layer.classList.remove('is-entering');
      this.arrivalTimer = null;
    }, 1500);
  }

  dispose(): void {
    this.clearTimers();
    if (this.arrivalTimer !== null) {
      window.clearTimeout(this.arrivalTimer);
      this.arrivalTimer = null;
    }
    this.cleanupInFlightLayers(null, null);
  }
}
