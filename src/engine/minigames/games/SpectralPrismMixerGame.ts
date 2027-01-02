import { uiCopy } from '../../../content';
import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { clamp, lerp } from '../tactilePhysics';
import type {
  InstrumentHint,
  CosmicPlateId,
  InstrumentFieldGuide,
  MinigameVariantSpec,
} from '../types';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';

import {
  DOPPLER_Z_MAX, DOPPLER_Z_MIN, ELEMENTS, prismLayout, drawSpectrograph,
  type ElementId, type ElementSpec, type TileRect,
} from './signal/spectrograph';

const COPY = instrumentCopy('spectral_prism');

interface PrismScenarioConfig {
  absorptionMode: boolean;
  stage3ZRange: readonly [number, number];
  stage3ForceSign: -1 | 0 | 1;
  stage1Pool: readonly [ElementId, ElementId, ElementId, ElementId];
  curatedStage3Triples: readonly (readonly [ElementId, ElementId, ElementId])[];
}

const ELEMENT_BY_ID: Record<ElementId, ElementSpec> = {
  H: ELEMENTS[0],
  He: ELEMENTS[1],
  C: ELEMENTS[2],
  O: ELEMENTS[3],
  Fe: ELEMENTS[4],
  Na: ELEMENTS[5],
};

const PRISM_PLATES: readonly [CosmicPlateId, CosmicPlateId, CosmicPlateId] = [
  'ring_m57',
  'cas_a',
  'southern_ring',
];

const PRISM_VARIANTS: readonly MinigameVariantSpec[] = [
  { index: 0, id: 'spectral_prism_v1', label: 'M57 Ionized Shell', plateId: 'ring_m57' },
  { index: 1, id: 'spectral_prism_v2', label: 'Cas A Oxygen-Sulfur', plateId: 'cas_a' },
  { index: 2, id: 'spectral_prism_v3', label: 'Southern Ring Halo', plateId: 'southern_ring' },
  { index: 3, id: 'spectral_prism_v4', label: 'High-z Doppler Comb', plateId: 'ring_m57' },
];

const SCENARIOS: readonly PrismScenarioConfig[] = [
  {
    absorptionMode: false,
    stage3ZRange: [0.044, 0.078],
    stage3ForceSign: -1, // Approaching ionized shell (Blueshift)
    stage1Pool: ['H', 'O', 'Fe', 'Na'],
    curatedStage3Triples: [
      ['H', 'O', 'Na'],
      ['H', 'C', 'Na'],
      ['O', 'Fe', 'Na'],
    ],
  },
  {
    absorptionMode: false,
    stage3ZRange: [0.048, 0.085],
    stage3ForceSign: 1, // Receding supernova ejecta (Redshift)
    stage1Pool: ['O', 'Fe', 'C', 'Na'],
    curatedStage3Triples: [
      ['O', 'Fe', 'Na'],
      ['H', 'O', 'Fe'],
      ['C', 'O', 'Fe'],
    ],
  },
  {
    absorptionMode: true, // Fraunhofer stellar photosphere dark absorption lines!
    stage3ZRange: [0.042, 0.076],
    stage3ForceSign: 0,
    stage1Pool: ['H', 'He', 'Fe', 'Na'],
    curatedStage3Triples: [
      ['H', 'Fe', 'Na'],
      ['H', 'C', 'Fe'],
      ['He', 'Fe', 'Na'],
    ],
  },
  {
    absorptionMode: false,
    stage3ZRange: [0.078, 0.128],
    stage3ForceSign: 1, // High-z cosmological redshift comb
    stage1Pool: ['H', 'He', 'C', 'O'],
    curatedStage3Triples: [
      ['H', 'O', 'C'],
      ['H', 'O', 'Na'],
      ['H', 'He', 'O'],
    ],
  },
];

/**
 * PRM-09 — Spectral Prism Mixer
 * Authentic atomic emission & Fraunhofer absorption spectroscopy using real visible wavelengths
 * (380–700 nm: H Balmer, Na D-doublet, [O III], He, C, Fe) and multiplicative Doppler redshift
 * λ_obs = λ_rest * (1 + z).
 */
export class SpectralPrismMixerGame extends BaseCosmicMinigame {
  readonly id = 'spectral_prism';
  readonly title = 'SPECTRAL PRISM MIXER';
  readonly subtitle = 'Chemical Barcodes & Doppler Shift';
  readonly instrumentCode = 'PRM-09';
  readonly platePool = PRISM_PLATES;
  readonly variants = PRISM_VARIANTS;

  private scenario: PrismScenarioConfig = SCENARIOS[0];
  private availableElements: ElementSpec[] = [];
  private targetElements = new Set<ElementId>();
  private selectedElements = new Set<ElementId>();
  private targetZ = 0;
  private userZ = 0;

  private dragMode: 'rail' | 'bar' | null = null;
  private dragStartX = 0;
  private dragStartZ = 0;
  private cachedMatch = 0;
  private lastShimmerAt = -10;

  private hover: ElementId | null = null;
  private readonly tileRects: TileRect[] = [];

  protected override onMount(): void {
    this.scenario = SCENARIOS[this.iterationIndex % SCENARIOS.length];
    this.lockHoldTargetSec = 0.9;
  }

  protected onSetupStage(stage: 1 | 2 | 3, rng: () => number): void {
    this.scenario = SCENARIOS[this.iterationIndex % SCENARIOS.length];
    this.selectedElements.clear();
    this.hover = null;
    this.dragMode = null;

    this.availableElements =
      stage === 1
        ? this.scenario.stage1Pool.map((id) => ELEMENT_BY_ID[id])
        : [...ELEMENTS];

    if (stage === 3) {
      const triple =
        this.scenario.curatedStage3Triples[
          Math.floor(rng() * this.scenario.curatedStage3Triples.length)
        ];
      this.targetElements = new Set(triple);
      const sign =
        this.scenario.stage3ForceSign !== 0
          ? this.scenario.stage3ForceSign
          : rng() > 0.45
          ? 1
          : -1;
      const mag = lerp(this.scenario.stage3ZRange[0], this.scenario.stage3ZRange[1], rng());
      this.targetZ = clamp(sign * mag, DOPPLER_Z_MIN + 0.012, DOPPLER_Z_MAX - 0.012);
      this.userZ = 0;
    } else {
      const pickCount = stage === 1 ? 2 : 3;
      const pool = [...this.availableElements];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      this.targetElements = new Set(pool.slice(0, pickCount).map((e) => e.id));
      this.targetZ = 0;
      this.userZ = 0;
    }

    this.cachedMatch = this.computeMatch01();
  }

  /**
   * Single source of truth for Doppler tolerance — shared by lock logic AND per-line visual dots!
   */
  private getDopplerTol(): number {
    return this.palette.mode === 'warm' ? 0.018 : this.palette.mode === 'cold' ? 0.0105 : 0.014;
  }

  private isCompositionExact(): boolean {
    if (this.selectedElements.size !== this.targetElements.size) return false;
    for (const id of this.targetElements) {
      if (!this.selectedElements.has(id)) return false;
    }
    return true;
  }

  private isDopplerMatched(): boolean {
    if (this.stage < 3) return true;
    return Math.abs(this.userZ - this.targetZ) <= this.getDopplerTol();
  }

  private isSolvedNow(): boolean {
    return this.isCompositionExact() && this.isDopplerMatched();
  }

  private computeMatch01(): number {
    let overlap = 0;
    for (const id of this.selectedElements) {
      overlap += this.targetElements.has(id) ? 1 : -0.45;
    }
    const compScore = clamp(overlap / Math.max(1, this.targetElements.size), 0, 1);
    if (this.stage < 3) return compScore;
    const shiftDiff = Math.abs(this.userZ - this.targetZ);
    const shiftScore = clamp(1 - shiftDiff / 0.11, 0, 1);
    return compScore * 0.62 + shiftScore * 0.38;
  }

  private getSpectrumLayout(w: number, h: number) {
    return prismLayout(w, h, this.stage === 3);
  }

  private applyDopplerDetent(rawZ: number): number {
    let nextZ = rawZ;
    const magnetTol = this.getDopplerTol() * 0.9;
    if (Math.abs(nextZ - this.targetZ) < magnetTol) {
      nextZ = lerp(nextZ, this.targetZ, 0.42);
    } else if (Math.abs(nextZ) < 0.004) {
      nextZ = 0;
    }
    return clamp(nextZ, DOPPLER_Z_MIN, DOPPLER_Z_MAX);
  }

  private applyDopplerFromX(px: number, barX: number, barW: number): void {
    const frac = clamp((px - barX) / Math.max(1, barW), 0, 1);
    const rawZ = lerp(DOPPLER_Z_MIN, DOPPLER_Z_MAX, frac);
    this.userZ = this.applyDopplerDetent(rawZ);
  }

  private toggleElement(id: ElementId): void {
    const prevOverlap = this.computeMatch01();
    if (this.selectedElements.has(id)) {
      this.selectedElements.delete(id);
      this.ctx.audio?.playTumblerClick(0.5, false);
      haptic('vernierTick', 0.35);
    } else {
      this.selectedElements.add(id);
      // Score only a completed, incorrect set. Previewing an element is free.
      if (this.selectedElements.size === this.targetElements.size && !this.isCompositionExact()) {
        this.mastery.recordMistake();
      } else {
        this.mastery.recordAction();
      }
      const nextOverlap = this.computeMatch01();
      const improved = nextOverlap > prevOverlap + 0.04;
      this.ctx.audio?.playTumblerClick(0.82, improved);
      haptic('vernierTick', improved ? 0.68 : 0.4);
    }
    this.cachedMatch = this.computeMatch01();
    this.emitHud(true);
  }

  protected override onPointerDown(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;
    const { x: px, y: py } = ev;
    const layout = this.getSpectrumLayout(this.width, this.height);

    if (this.stage === 3 && px >= layout.barX - 14 && px <= layout.barX + layout.barW + 14) {
      if (py >= layout.midY + layout.barH - 2 && py <= layout.railY + 22) {
        this.dragMode = 'rail';
        this.applyDopplerFromX(px, layout.barX, layout.barW);
        haptic('vernierTick', 0.45);
        return;
      }
      if (py >= layout.midY - 4 && py < layout.midY + layout.barH - 2) {
        this.dragMode = 'bar';
        this.dragStartX = px;
        this.dragStartZ = this.userZ;
        haptic('vernierTick', 0.4);
        return;
      }
    }

    for (let i = 0; i < this.tileRects.length; i++) {
      const tile = this.tileRects[i];
      if (px >= tile.x && px <= tile.x + tile.w && py >= tile.y && py <= tile.y + tile.h) {
        this.toggleElement(tile.id);
        return;
      }
    }
  }

  protected override onPointerMove(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;
    if (!this.dragMode) {
      this.hover = null;
      if (ev.pointerType !== 'touch') {
        for (const tile of this.tileRects) {
          if (ev.x >= tile.x && ev.x <= tile.x + tile.w && ev.y >= tile.y && ev.y <= tile.y + tile.h) {
            this.hover = tile.id;
            break;
          }
        }
      }
      return;
    }
    const layout = this.getSpectrumLayout(this.width, this.height);
    if (this.dragMode === 'rail') {
      this.applyDopplerFromX(ev.x, layout.barX, layout.barW);
    } else if (this.dragMode === 'bar') {
      const fracDelta = (ev.x - this.dragStartX) / Math.max(120, layout.barW);
      // Dragging a specific spectral line keeps it under the finger: dλ = λ_rest × dz.
      const startU = clamp((this.dragStartX - layout.barX) / layout.barW, 0, 1);
      const rawZ = this.dragStartZ + fracDelta * 400 * (1 + this.dragStartZ) / (360 + startU * 400);
      this.userZ = this.applyDopplerDetent(rawZ);
    }
  }

  protected override onPointerUp(): void {
    this.dragMode = null;
  }

  protected override onWheel(deltaY: number): boolean {
    if (this.stage !== 3 || this.stageClearTimer > 0) return false;
    // Small trackpad events must be able to leave the rest notch.
    this.userZ = clamp(this.userZ - deltaY * 0.00025, DOPPLER_Z_MIN, DOPPLER_Z_MAX);
    return true;
  }

  protected override onKeyDown(e: KeyboardEvent): void {
    if (this.stageClearTimer > 0 || (e.repeat && /^[1-6]$/.test(e.key))) return;
    const num = Number(e.key);
    if (num >= 1 && num <= this.availableElements.length) {
      this.toggleElement(this.availableElements[num - 1].id);
      return;
    }
    if (this.stage === 3) {
      const step = e.shiftKey ? 0.012 : 0.005;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.userZ = clamp(this.userZ - step, DOPPLER_Z_MIN, DOPPLER_Z_MAX);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.userZ = clamp(this.userZ + step, DOPPLER_Z_MIN, DOPPLER_Z_MAX);
      } else if (e.key === '0') {
        this.userZ = 0;
      }
    }
  }

  protected onUpdate(dt: number): void {
    this.cachedMatch = this.computeMatch01();
    const overlap = this.isDopplerMatched() ? this.cachedMatch : 0;

    this.ctx.audio?.updateBeatSynth({
      beatHz: (1 - this.cachedMatch) * 6.5,
      harmonicLock: this.cachedMatch,
      warmth: this.profile.harmonicWarmthGain,
      strain: 0,
    });

    if (overlap > 0.65 && this.elapsedSec - this.lastShimmerAt > 0.42) {
      this.lastShimmerAt = this.elapsedSec;
      this.particles.emitSpectralShimmer(
        this.width * 0.5,
        this.compact ? this.height * 0.31 : this.height * 0.28,
        overlap,
        2
      );
    }

    if (this.stageClearTimer > 0) return;

    if (this.isSolvedNow()) {
      this.lockHoldSec += dt;
      if (this.lockHoldSec >= this.lockHoldTargetSec) {
        const layout = this.getSpectrumLayout(this.width, this.height);
        this.triggerStageClear(`SPECTRUM ${this.stage}/${this.maxStages} DECODED`, {
          delaySec: this.stage < 3 ? 0.58 : 0.42,
          ringCx: this.width * 0.5,
          ringCy: layout.lockCy,
          bannerYFrac: layout.compact ? 0.8 : 0.72,
        });
      }
    } else {
      this.lockHoldSec = Math.max(0, this.lockHoldSec - dt * 1.9);
    }
  }

  protected onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const layout = this.getSpectrumLayout(w, h);
    const { lockCy, lockRadius } = layout;
    this.drawBackdropAndAmbient(c2d, w, h, {
      blurPx: 4,
      alpha: 0.58,
      brightness: 0.88,
      tintAlpha: 0.4,
    });

    drawSpectrograph(c2d, layout, {
      palette: this.palette, detailed: this.profile.showNumericDeltas,
      selected: this.selectedElements, target: this.targetElements, available: this.availableElements,
      userZ: this.userZ, targetZ: this.targetZ, matched: this.isDopplerMatched(),
      exact: this.isCompositionExact(), absorption: this.scenario.absorptionMode,
      hovered: this.hover, dragging: !!this.dragMode, tiles: this.tileRects,
      slider: COPY.sliderLabel, time: this.elapsedSec, detail: this.opticalDetail,
    });
    this.drawSharedOverlays(
      c2d,
      w,
      h,
      this.lockHoldSec > 0.02
        ? {
            cx: w * 0.5,
            cy: lockCy,
            radius: lockRadius,
            progress01: this.lockHoldSec / this.lockHoldTargetSec,
            label: `LOCKED ${Math.min(100, Math.round((this.lockHoldSec / this.lockHoldTargetSec) * 100))}%`,
          }
        : undefined
    );
  }

  protected getStageProgress01(): number {
    return clamp((this.stage - 1 + this.cachedMatch) / 3, 0, 1);
  }

  protected getPromptText(): string {
    const vars = {
      n: this.targetElements.size,
      style: this.scenario.absorptionMode ? COPY.styleAbsorption : COPY.styleEmission,
    };
    if (this.stage === 1) return fillCopy(COPY.pick, vars);
    if (this.stage === 2) return fillCopy(COPY.find, vars);
    return fillCopy(COPY.slide, vars);
  }

  protected solveCurrentStage(stage: 1 | 2 | 3): void {
    void stage;
    this.selectedElements = new Set(this.targetElements);
    this.userZ = this.targetZ;
    this.cachedMatch = this.computeMatch01();
  }

  protected override verifySolved(): boolean {
    return this.isCompositionExact() && this.isDopplerMatched();
  }

  protected onAllStagesCleared(): void {
    this.finishWithMastery({
      proofFragmentSuffix: 'prism',
      dossierSnippet: fillCopy(COPY.dossier, { variant: this.activeVariant?.label ?? 'Spectrograph', target: this.ctx.targetName }),
      telemetrySummary: `Spectrograph Lock · z=${this.targetZ >= 0 ? '+' : ''}${this.targetZ.toFixed(3)} · ${this.elapsedSec.toFixed(1)}s`,
      physicalPrinciple: COPY.principle,
      thresholds: { maxCleanMistakes: 3, mistakePenalty: 0.05 },
    });
  }

  /**
   * Pass III needs both the right elements and the right Doppler shift. Playtests (AI run,
   * 2026-12-05) stalled here by cycling element combos with the rail at z = 0, which can never
   * lock and gave no feedback saying so. This ladder names which half is still wrong.
   */
  getHints(stage: number): readonly InstrumentHint[] {
    if (stage !== 3) return [];
    const copy = uiCopy.instrumentHints.spectralPrism;
    const compositionWrong = () => !this.isCompositionExact();
    const shiftWrong = () => this.isCompositionExact() && !this.isDopplerMatched();
    const railAtRest = () => shiftWrong() && Math.abs(this.userZ) <= this.getDopplerTol();
    const direction = () => (this.targetZ >= 0 ? copy.directionRed : copy.directionBlue);
    return [
      { afterSec: 18, text: copy.compositionFirst, applies: compositionWrong },
      { afterSec: 18, text: copy.shiftNext, applies: shiftWrong },
      {
        afterSec: 35,
        get text() {
          return copy.railAtRest.replace('{direction}', direction());
        },
        applies: railAtRest,
      },
      { afterSec: 60, text: copy.nudge, applies: shiftWrong },
    ];
  }

  getFieldGuide(): InstrumentFieldGuide {
    return {
      title: this.title,
      physicalPrinciple: COPY.principle,
      goalSummary: COPY.goal,
      controlsDesktop: COPY.controlsDesktop,
      controlsTouch: COPY.controlsTouch,
      warmthEffect: COPY.warmth,
    };
  }
}
