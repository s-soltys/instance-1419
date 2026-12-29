import type { MinigameStateVector } from '../../../engine/minigames/types';

export type LiveFeelMutatorId = 'canonical' | 'zeiss_precision' | 'dream_bleed_s5' | 'syzygy_hyper';

export interface LiveFeelMutatorSpec {
  id: LiveFeelMutatorId;
  badge: string;
  label: string;
  shortDesc: string;
}

export const LIVE_FEEL_MUTATORS: readonly LiveFeelMutatorSpec[] = [
  {
    id: 'canonical',
    badge: 'F0',
    label: 'Feel: Canonical Live',
    shortDesc: 'Production balance & physics exactly as shipped in the live game.',
  },
  {
    id: 'zeiss_precision',
    badge: 'F1',
    label: 'Feel: Zeiss Precision',
    shortDesc: 'Surgical Palomar calm: 98% optical clarity, ultra-low drift, crisp instrument poise.',
  },
  {
    id: 'dream_bleed_s5',
    badge: 'F2',
    label: 'Feel: Shift-5 Dream Bleed',
    shortDesc: 'Late-game reality bleed: 92% anomaly surge, high chaos drift & breathing dream-ink aura.',
  },
  {
    id: 'syzygy_hyper',
    badge: 'F3',
    label: 'Feel: Three-Sun Syzygy',
    shortDesc: 'Chaotic-era harmonic instability oscillating warmth wavelength & turbulence every 4s.',
  },
];

const VALID_MUTATORS = new Set<string>(LIVE_FEEL_MUTATORS.map((m) => m.id));

export function isValidFeelMutator(raw: string | null): raw is LiveFeelMutatorId {
  return Boolean(raw && VALID_MUTATORS.has(raw));
}

export function applyLiveFeelMutator(
  base: MinigameStateVector,
  mutator: LiveFeelMutatorId,
  elapsedSec = 0
): MinigameStateVector {
  if (mutator === 'canonical') return base;
  if (mutator === 'zeiss_precision') {
    return {
      ...base,
      opticalFidelity: Math.max(base.opticalFidelity, 0.98),
      chaosDrift: Math.min(base.chaosDrift, 4),
      anomalyBleed: Math.min(base.anomalyBleed ?? 0, 0.12),
    };
  }
  if (mutator === 'dream_bleed_s5') {
    return {
      ...base,
      shift: Math.max(base.shift, 5),
      fractalStage: 6,
      chaosDrift: Math.max(base.chaosDrift, 56),
      anomalyBleed: 0.92,
      wavelengthNm: 510 + Math.round(70 * Math.sin(elapsedSec * 0.9)),
    };
  }
  // syzygy_hyper: oscillating chaotic-era turbulence & spectral shift
  const wave = 0.5 + 0.5 * Math.sin(elapsedSec * 1.55);
  return {
    ...base,
    shift: Math.max(base.shift, 4),
    chaosDrift: Math.round(28 + wave * 48),
    anomalyBleed: 0.45 + wave * 0.45,
    wavelengthNm: Math.round(445 + wave * 210),
    opticalFidelity: Math.max(0.45, base.opticalFidelity - wave * 0.22),
  };
}

/**
 * Subtle visual atmosphere class & dynamic ticker for Live Playable Feel Mutators (Choices 0 & A)
 * inside ?minigamestudio=1. Zero edits to live game engine files.
 */
export class MinigameFeelMutatorController {
  private mode: LiveFeelMutatorId = 'canonical';
  private timer: number | null = null;
  private startMs = 0;

  constructor(
    private readonly stageFrame: HTMLElement,
    private readonly onPulseState: () => void
  ) {}

  getMode(): LiveFeelMutatorId {
    return this.mode;
  }

  setMode(next: LiveFeelMutatorId): void {
    if (!VALID_MUTATORS.has(next)) return;
    this.mode = next;
    this.stageFrame.dataset.feelMutator = next;
    this.stopTimer();
    if (next === 'dream_bleed_s5' || next === 'syzygy_hyper') {
      this.startMs = performance.now();
      this.timer = window.setInterval(() => this.onPulseState(), 420);
    }
    this.onPulseState();
  }

  transformState(base: MinigameStateVector): MinigameStateVector {
    const elapsedSec = this.startMs ? (performance.now() - this.startMs) / 1000 : 0;
    return applyLiveFeelMutator(base, this.mode, elapsedSec);
  }

  private stopTimer(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  dispose(): void {
    this.stopTimer();
    delete this.stageFrame.dataset.feelMutator;
  }
}
