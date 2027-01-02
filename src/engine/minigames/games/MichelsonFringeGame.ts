import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';
import { drawResolvedTarget, type MichelsonVariantProfile } from './signal/resolvedTarget';
import { delayRail, InterferencePlate, type Bench } from './signal/interferometer';
import { clamp, lerp } from '../tactilePhysics';
import type {
  CosmicPlateId,
  MinigameVariantSpec,
} from '../types';

const COPY = instrumentCopy('michelson_fringe');

const MICHELSON_VARIANTS: readonly MinigameVariantSpec[] = [
  { index: 0, id: 'michelson_fringe_v1', label: 'M57 Narrowband Fringe', plateId: 'ring_m57' },
  { index: 1, id: 'michelson_fringe_v2', label: 'Southern Ring Delay', plateId: 'southern_ring' },
  { index: 2, id: 'michelson_fringe_v3', label: 'Cartwheel Wide Baseline', plateId: 'cartwheel' },
  { index: 3, id: 'michelson_fringe_v4', label: 'Thermal Drift Nulling', plateId: 'ring_m57' },
];

const VARIANT_PROFILES: readonly MichelsonVariantProfile[] = [
  {
    wavelengthNm: 550,
    bandLabel: '550 nm V',
    targetKind: 'binary',
    fringeFreq: 6.2,
    driftAmp: 0.115,
    driftOmega: 0.62,
    starClassA: 'G',
    starClassB: 'B',
  },
  {
    wavelengthNm: 1620,
    bandLabel: '1.62 μm H',
    targetKind: 'supergiant',
    fringeFreq: 4.8,
    driftAmp: 0.105,
    driftOmega: 0.56,
    starClassA: 'M',
    starClassB: 'K',
  },
  {
    wavelengthNm: 3400,
    bandLabel: '3.4 μm L',
    targetKind: 'disk_cavity',
    fringeFreq: 5.4,
    driftAmp: 0.11,
    driftOmega: 0.58,
    starClassA: 'F',
    starClassB: 'K',
  },
  {
    wavelengthNm: 420,
    bandLabel: '420 nm B',
    targetKind: 'quasar_step',
    fringeFreq: 7.4,
    driftAmp: 0.128,
    driftOmega: 0.68,
    starClassA: 'O',
    starClassB: 'A',
  },
];

/**
 * Smooth constant-speed rounded triangle wave in [-1, +1] so thermal mirror drift
 * never pauses long enough at turnaround peaks for stationary camping.
 */
function smoothTriangleWave(phaseRad: number): number {
  return (2 / Math.PI) * Math.asin(0.92 * Math.sin(phaseRad));
}

/**
 * INT-18 — Michelson Fringe Interferometer
 * Real 90° trombone optical delay lines with corner-cube retroreflectors, Gaussian
 * white-light coherence envelope (I(x) = I_0 [1 + V(ΔL) cos(kx+φ)]), decoupled 2D
 * orthogonal visibility in Stage 3, live BeatSynth audio unison, and ZERO per-frame blur.
 */
export class MichelsonFringeGame extends BaseCosmicMinigame {
  readonly id = 'michelson_fringe';
  readonly title = 'MICHELSON FRINGE TUNER';
  readonly subtitle = 'Optical Delay Phase Interference';
  readonly instrumentCode = 'INT-18';
  readonly platePool: readonly CosmicPlateId[] = ['ring_m57', 'southern_ring', 'cartwheel'];
  readonly variants = MICHELSON_VARIANTS;

  private variantProfile: MichelsonVariantProfile = VARIANT_PROFILES[0];
  private readonly plate = new InterferencePlate();
  private lockedArms = 0;
  private targetA = 0.55;
  private targetB = 0.45;
  private delayA = 0.2;
  private delayB = 0.8;
  private driftPhaseOffset = 0;

  private dragMode: 'railA' | 'railB' | null = null;
  private hoverRail: 'railA' | 'railB' | null = null;
  private lastShowcaseSig = '';

  protected onMount(): void {
    this.variantProfile = VARIANT_PROFILES[this.iterationIndex % VARIANT_PROFILES.length];
    this.lockHoldTargetSec = 0.88;
  }

  private getAxisTol(): number {
    if (this.profile.vibe === 'warm') return 0.044;
    if (this.profile.vibe === 'cold') return 0.028;
    return 0.036;
  }

  private getCoherenceWidth(): number {
    if (this.profile.vibe === 'warm') return 0.19;
    if (this.profile.vibe === 'cold') return 0.135;
    return 0.16;
  }

  protected onSetupStage(stage: 1 | 2 | 3, rng: () => number): void {
    this.dragMode = null;
    this.lockedArms = 0;
    this.hoverRail = null;
    if (this.canvas?.style) this.canvas.style.cursor = 'default';
    this.lockHoldTargetSec = stage === 2 ? 1.05 : 0.88;
    this.driftPhaseOffset = rng() * Math.PI * 2;
    this.targetA = 0.28 + rng() * 0.44; // Keeps ±0.12 drift cleanly inside [0.12, 0.88]
    this.targetB = 0.24 + rng() * 0.52;
    this.delayA = this.targetA > 0.5 ? 0.12 : 0.88;
    this.delayB = stage < 3 ? this.targetB : this.targetB > 0.5 ? 0.12 : 0.88;
  }

  private getEffectiveTargetA(): number {
    if (this.stage === 2) {
      const wave = smoothTriangleWave(this.elapsedSec * this.variantProfile.driftOmega + this.driftPhaseOffset);
      return clamp(this.targetA + wave * this.variantProfile.driftAmp, 0.1, 0.9);
    }
    return this.targetA;
  }

  private getDriftVelocitySign(): number {
    if (this.stage !== 2) return 0;
    const c = Math.cos(this.elapsedSec * this.variantProfile.driftOmega + this.driftPhaseOffset);
    return c >= 0 ? 1 : -1;
  }

  private computeAxisVis(err: number): number {
    const lc = this.getCoherenceWidth();
    return clamp(Math.exp(-Math.pow(err / lc, 2)), 0, 1);
  }

  private computeVisibilities(): { visA: number; visB: number; combined: number; errA: number; errB: number } {
    const errA = this.delayA - this.getEffectiveTargetA();
    const errB = this.stage === 3 ? this.delayB - this.targetB : 0;
    const visA = this.computeAxisVis(errA);
    const visB = this.stage === 3 ? this.computeAxisVis(errB) : 1;
    const combined = this.stage === 3 ? Math.sqrt(visA * visB) : visA;
    return { visA, visB, combined, errA, errB };
  }

  private isAxisALocked(): boolean {
    return Math.abs(this.delayA - this.getEffectiveTargetA()) <= this.getAxisTol();
  }

  private isAxisBLocked(): boolean {
    return this.stage < 3 || Math.abs(this.delayB - this.targetB) <= this.getAxisTol();
  }

  private isLockedNow(): boolean {
    return this.isAxisALocked() && this.isAxisBLocked();
  }

  private getBenchGeometry(w: number, h: number): Bench {
    const compact = h < 450;
    const cx = w * 0.5;
    const cy = h * 0.48;
    const plateR = Math.min(w * .25, h * (compact ? .26 : .31));
    const railTop = compact ? h * 0.22 : h * 0.24;
    const railBot = h * .72;
    const railOffset = compact ? 58 : 88;
    const bsOffset = compact ? 22 : 36;
    return {
      cx,
      cy,
      plateR,
      railTop,
      railBot,
      rxLeft: cx - plateR - railOffset,
      bsLeft: cx - plateR - bsOffset,
      rxRight: cx + plateR + railOffset,
      bsRight: cx + plateR + bsOffset,
    };
  }

  protected onPointerDown(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;

    // Restrict direct rail drag strictly to |px - rx| <= 56px so tapping center plate never teleports mirrors!
    const g = this.getBenchGeometry(this.width, this.height);
    const mag = 0.045 * this.profile.detentWellScale;
    if (ev.y >= g.railTop - 28 && ev.y <= g.railBot + 28) {
      if (Math.abs(ev.x - g.rxLeft) <= 56) {
        this.dragMode = 'railA';
        this.hoverRail = 'railA';
        if (this.canvas?.style) this.canvas.style.cursor = 'ns-resize';
        const raw = clamp((ev.y - g.railTop) / Math.max(1, g.railBot - g.railTop), 0, 1);
        const tA = this.getEffectiveTargetA();
        this.delayA = Math.abs(raw - tA) < mag ? lerp(raw, tA, 0.42) : raw;
        haptic('vernierTick', 0.45);
        return;
      }
      if (this.stage === 3 && Math.abs(ev.x - g.rxRight) <= 56) {
        this.dragMode = 'railB';
        this.hoverRail = 'railB';
        if (this.canvas?.style) this.canvas.style.cursor = 'ns-resize';
        const raw = clamp((ev.y - g.railTop) / Math.max(1, g.railBot - g.railTop), 0, 1);
        this.delayB = Math.abs(raw - this.targetB) < mag ? lerp(raw, this.targetB, 0.42) : raw;
        haptic('vernierTick', 0.45);
        return;
      }
    }
  }

  protected onPointerMove(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;
    const g = this.getBenchGeometry(this.width, this.height);

    if (!this.dragMode) {
      let over: 'railA' | 'railB' | null = null;
      if (ev.y >= g.railTop - 28 && ev.y <= g.railBot + 28) {
        if (Math.abs(ev.x - g.rxLeft) <= 56) over = 'railA';
        else if (this.stage === 3 && Math.abs(ev.x - g.rxRight) <= 56) over = 'railB';
      }
      this.hoverRail = over;
      if (this.canvas?.style) this.canvas.style.cursor = over ? 'ns-resize' : 'default';
      return;
    }

    const mag = 0.045 * this.profile.detentWellScale;
    if (this.dragMode === 'railA') {
      const raw = clamp((ev.y - g.railTop) / Math.max(1, g.railBot - g.railTop), 0, 1);
      const tA = this.getEffectiveTargetA();
      this.delayA = Math.abs(raw - tA) < mag ? lerp(raw, tA, 0.42) : raw;
    } else if (this.dragMode === 'railB') {
      const raw = clamp((ev.y - g.railTop) / Math.max(1, g.railBot - g.railTop), 0, 1);
      this.delayB = Math.abs(raw - this.targetB) < mag ? lerp(raw, this.targetB, 0.42) : raw;
    }
  }

  protected onPointerUp(): void {
    this.dragMode = null;
    if (this.canvas?.style) {
      this.canvas.style.cursor = this.hoverRail ? 'ns-resize' : 'default';
    }
  }

  protected override onWheel(deltaY: number): boolean {
    if (this.stageClearTimer > 0) return false;
    const step = clamp(deltaY * .0004, -.035, .035);
    if (this.stage === 3 && (this.hoverRail === 'railB' || this.pointerNormX > 0.15)) {
      this.delayB = clamp(this.delayB + step, 0, 1);
    } else {
      this.delayA = clamp(this.delayA + step, 0, 1);
    }
    return true;
  }

  protected onKeyDown(e: KeyboardEvent): void {
    if (this.stageClearTimer > 0) return;
    const step = e.shiftKey ? 0.01 : 0.025;
    if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
      e.preventDefault();
      this.delayA = clamp(this.delayA - step, 0, 1);
    } else if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') {
      e.preventDefault();
      this.delayA = clamp(this.delayA + step, 0, 1);
    } else if (this.stage === 3 && (e.key === 'i' || e.key === 'I' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      this.delayB = clamp(this.delayB - step, 0, 1);
    } else if (this.stage === 3 && (e.key === 'k' || e.key === 'K' || e.key === 'ArrowRight')) {
      e.preventDefault();
      this.delayB = clamp(this.delayB + step, 0, 1);
    } else if (this.stage < 3 && e.key === 'ArrowLeft') {
      e.preventDefault();
      this.delayA = clamp(this.delayA - step, 0, 1);
    } else if (this.stage < 3 && e.key === 'ArrowRight') {
      e.preventDefault();
      this.delayA = clamp(this.delayA + step, 0, 1);
    }
  }

  protected onUpdate(dt: number): void {
    const { combined, errA } = this.computeVisibilities();

    // Live harmonic audio beating that resolves into pure unison at coherent lock!
    this.ctx.audio?.updateBeatSynth({
      beatHz: (1 - combined) * 12.5,
      harmonicLock: combined,
      warmth: this.profile.harmonicWarmthGain,
      strain: this.stage === 2 ? 0.25 : 0,
      pan: 0,
    });

    // Subtle 3D showcase coupling
    if (this.ctx.showcase) {
      const sig = `${Math.round(combined * 35)}:${Math.round(errA * 40)}`;
      if (sig !== this.lastShowcaseSig) {
        this.lastShowcaseSig = sig;
        this.ctx.showcase.applyInstrumentPatch({
          progress: this.getStageProgress01(),
          fringeContrast: combined,
          fringePhase: errA * 16,
        });
      }
    }

    if (this.stageClearTimer > 0) return;

    const arms = (this.isAxisALocked() ? 1 : 0) | (this.stage === 3 && this.isAxisBLocked() ? 2 : 0);
    if (arms & ~this.lockedArms) {
      this.ctx.audio?.playTumblerClick(.6, true);
      haptic('vernierTick', .6);
    }
    this.lockedArms = arms;
    if (this.isLockedNow()) {
      this.lockHoldSec += dt;
      if (this.lockHoldSec >= this.lockHoldTargetSec) {
        const g = this.getBenchGeometry(this.width, this.height);
        this.triggerStageClear(`FRINGE LOCK ${this.stage}/${this.maxStages} COHERENT`, 0.56, g.cx, g.cy);
      }
    } else {
      this.lockHoldSec = Math.max(0, this.lockHoldSec - dt * 1.45);
    }
  }

  protected onAllStagesCleared(): void {
    this.finishWithMastery({
      proofFragmentSuffix: 'michelson',
      dossierSnippet: fillCopy(COPY.dossier, { target: this.ctx.targetName }),
      telemetrySummary: `Fringe Visibility · ${this.variantProfile.bandLabel} · ${this.elapsedSec.toFixed(1)}s`,
      physicalPrinciple: this.getFieldGuide().physicalPrinciple,
    });
  }

  protected getStageProgress01(): number {
    if (this.completed) return 1;
    const { combined } = this.computeVisibilities();
    return clamp((this.stage - 1 + combined) / 3, 0, 1);
  }

  protected getPromptText(): string {
    return this.stage === 1 ? COPY.s1 : this.stage === 2 ? COPY.s2 : COPY.s3;
  }

  protected onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const g = this.getBenchGeometry(w, h);
    const { visA, visB, combined, errA, errB } = this.computeVisibilities();
    const locked = this.isLockedNow();

    // 0ms offscreen plate crossfade (ZERO per-frame ctx.filter Gaussian blur!)
    this.drawBackdropAndAmbient(c2d, w, h, {
      blurPx: lerp(11, 1, combined),
      alpha: 0.44,
      brightness: lerp(0.72, 1.06, combined),
      tintAlpha: 0.48,
      reticleDuck: { cx: g.cx, cy: g.cy, r: g.plateR + 18 },
    });

    this.plate.draw(c2d, g, this.activePlateId, { visA, visB, combined, errA, errB },
      this.variantProfile.fringeFreq, this.stage === 3, this.elapsedSec, this.palette, locked);
    this.opticalDetail?.(c2d, this.elapsedSec, g.cx, g.cy, g.plateR, combined, errA);
    drawResolvedTarget(this.variantProfile, this.palette, locked, c2d, g.cx, g.cy, g.plateR, combined);

    // Telemetry header above plate (band + live Visibility V in Cold/Balanced)
    c2d.save();
    c2d.font = `600 ${this.compact ? 9 : 11}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c2d.textAlign = 'center';
    c2d.fillStyle = locked ? this.palette.lockHex : this.palette.secondaryHex;
    const topTag = this.profile.showNumericDeltas
      ? `${this.variantProfile.bandLabel} · V = ${combined.toFixed(2)} · OPD = ${(errA * 90).toFixed(1)} μm`
      : `${this.variantProfile.bandLabel} · COHERENCE ${Math.round(combined * 100)}%`;
    c2d.fillText(topTag, g.cx, g.cy - g.plateR - (this.compact ? 16 : 25));
    c2d.restore();

    delayRail(c2d, g, this.palette, 'A', this.delayA, visA, this.isAxisALocked(),
      this.getDriftVelocitySign(), this.dragMode === 'railA' || this.hoverRail === 'railA');
    if (this.stage === 3) {
      delayRail(c2d, g, this.palette, 'B', this.delayB, visB, this.isAxisBLocked(),
        0, this.dragMode === 'railB' || this.hoverRail === 'railB');
    }

    this.drawSharedOverlays(
      c2d,
      w,
      h,
      this.lockHoldSec > 0.02
        ? {
            cx: g.cx,
            cy: g.cy,
            radius: g.plateR + 10,
            progress01: this.lockHoldSec / this.lockHoldTargetSec,
          }
        : undefined
    );
  }

  protected solveCurrentStage(_stage: 1 | 2 | 3): void {
    this.delayA = this.getEffectiveTargetA();
    this.delayB = this.targetB;
  }

  protected override verifySolved(_stage: 1 | 2 | 3): boolean {
    return this.isLockedNow();
  }
}
