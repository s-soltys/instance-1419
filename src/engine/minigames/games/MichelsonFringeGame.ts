import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';
import { drawGlowStroke, drawInclinedAstrometryRing } from '../render/OpticalDrawUtils';
const COPY = instrumentCopy('michelson_fringe');
import { drawLimbDarkenedStar, drawOpticalStar } from '../render/StarPSFAtlas';
import { clamp, lerp } from '../tactilePhysics';
import type {
  CosmicPlateId,
  InstrumentFieldGuide,
  MinigameVariantSpec,
  SpectralClass,
} from '../types';

type ResolvedTargetKind = 'binary' | 'supergiant' | 'disk_cavity' | 'quasar_step';

interface MichelsonVariantProfile {
  wavelengthNm: number;
  bandLabel: string;
  targetKind: ResolvedTargetKind;
  fringeFreq: number;
  driftAmp: number;
  driftOmega: number;
  starClassA: SpectralClass;
  starClassB: SpectralClass;
}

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

  private opdMicrons(val01: number): number {
    return (val01 - 0.5) * 90; // -45.0 μm .. +45.0 μm
  }

  private getBenchGeometry(w: number, h: number): {
    cx: number;
    cy: number;
    plateR: number;
    railTop: number;
    railBot: number;
    rxLeft: number;
    bsLeft: number;
    rxRight: number;
    bsRight: number;
  } {
    const compact = h < 450;
    const cx = w * 0.5;
    const cy = compact ? h * 0.48 : h * 0.48;
    const plateR = Math.min(w, h) * (compact ? 0.26 : 0.27);
    const railTop = compact ? h * 0.22 : h * 0.24;
    const railBot = compact ? h * 0.72 : h * 0.72;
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
    const step = deltaY > 0 ? 0.025 : -0.025;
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
      physicalPrinciple: 'Michelson Optical Delay Interferometry & Gaussian White-Light Coherence Envelope',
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

  private drawResolvedTarget(
    c2d: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    plateR: number,
    contrast: number
  ): void {
    // Eliminates the ugly "||" vertical railroad-track artifact:
    // Below contrast 0.52, render ONE single soft unspiked blurred star core;
    // above 0.52, cleanly resolve into the curated astrophysical target with rotated delicate spikes!
    const resolveT = clamp((contrast - 0.52) / 0.44, 0, 1);
    const kind = this.variantProfile.targetKind;

    if (resolveT <= 0.02) {
      drawOpticalStar(c2d, cx, cy, lerp(14, 10, contrast), {
        spectralClass: this.variantProfile.starClassA,
        spikes: 0,
        alpha: lerp(0.32, 0.72, contrast),
        vibeMode: this.palette.mode,
      });
      return;
    }

    if (kind === 'supergiant') {
      drawLimbDarkenedStar(c2d, cx, cy, lerp(9, plateR * 0.22, resolveT), 'M', 0.45 + resolveT * 0.52);
      drawInclinedAstrometryRing(
        c2d,
        cx,
        cy,
        plateR * 0.38,
        plateR * 0.24,
        0.28,
        '255, 178, 120',
        { backAlpha: 0.08 * resolveT, frontAlpha: 0.28 * resolveT, ticks: 0 }
      );
      drawOpticalStar(c2d, cx, cy, 7.5, {
        spectralClass: contrast > 0.88 ? 'LOCK' : 'K',
        spikes: 4,
        rotationRad: 0.42,
        alpha: resolveT * 0.85,
        vibeMode: this.palette.mode,
      });
    } else if (kind === 'disk_cavity') {
      drawInclinedAstrometryRing(
        c2d,
        cx,
        cy,
        plateR * 0.4,
        plateR * 0.19,
        -0.34,
        contrast > 0.88 ? this.palette.lockRgb : this.palette.accentRgb,
        { backAlpha: 0.18 * resolveT, frontAlpha: 0.65 * resolveT, lineWidth: 2.2, ticks: 0 }
      );
      drawOpticalStar(c2d, cx, cy, 7.2, {
        spectralClass: this.variantProfile.starClassA,
        spikes: 4,
        rotationRad: 0.38,
        alpha: 0.65 + resolveT * 0.35,
        vibeMode: this.palette.mode,
      });
    } else if (kind === 'quasar_step') {
      drawOpticalStar(c2d, cx, cy, 8.5, {
        spectralClass: contrast > 0.88 ? 'LOCK' : 'O',
        spikes: 4,
        rotationRad: 0.4,
        alpha: 0.7 + resolveT * 0.3,
        vibeMode: this.palette.mode,
      });
      // Subtle anomalous right-angle enclosure step revealed inside coherent quasar core
      c2d.save();
      c2d.strokeStyle = contrast > 0.88 ? this.palette.lockHex : '#9ee8ff';
      c2d.globalAlpha = resolveT * 0.78;
      c2d.lineWidth = 1.4;
      const s = plateR * 0.24;
      c2d.beginPath();
      c2d.moveTo(cx - s, cy + s * 0.5);
      c2d.lineTo(cx, cy + s * 0.5);
      c2d.lineTo(cx, cy - s * 0.5);
      c2d.lineTo(cx + s, cy - s * 0.5);
      c2d.stroke();
      c2d.restore();
    } else {
      // Close Binary Pair cleanly separated diagonally with rotated non-colliding spikes
      const sep = lerp(2.5, plateR * 0.22, resolveT);
      const ang = -0.48; // Diagonal axis prevents spike collision
      const dx = Math.cos(ang) * sep;
      const dy = Math.sin(ang) * sep;
      const useSpikes: 0 | 4 = resolveT > 0.45 ? 4 : 0;
      drawOpticalStar(c2d, cx - dx, cy - dy, lerp(10, 7.8, resolveT), {
        spectralClass: this.isLockedNow() ? 'LOCK' : this.variantProfile.starClassA,
        spikes: useSpikes,
        rotationRad: 0.46,
        alpha: 0.62 + resolveT * 0.38,
        vibeMode: this.palette.mode,
      });
      drawOpticalStar(c2d, cx + dx, cy + dy, lerp(8, 6.6, resolveT), {
        spectralClass: this.variantProfile.starClassB,
        spikes: useSpikes,
        rotationRad: 0.46,
        alpha: 0.54 + resolveT * 0.42,
        vibeMode: this.palette.mode,
      });
    }
  }

  private drawTromboneRail(
    c2d: CanvasRenderingContext2D,
    rx: number,
    bsX: number,
    plateEdgeX: number,
    cy: number,
    railTop: number,
    railBot: number,
    val01: number,
    locked: boolean,
    label: string,
    driftDirSign: number,
    activeOrHover: boolean
  ): void {
    const py = lerp(railTop, railBot, val01);
    const beamCol = locked ? this.palette.lockHex : activeOrHover ? '#ffffff' : this.palette.accentHex;
    const inward = rx < plateEdgeX ? 1 : -1;
    // Folding mirror sits at top of rail so optical path makes a real 90° trombone loop!
    const foldY = cy;
    const railInnerX = rx + inward * 12;

    c2d.save();
    // Mint lock glow along the graduated micrometer rail spine when locked!
    if (locked) {
      drawGlowStroke(
        c2d,
        (ctx) => {
          ctx.moveTo(rx, railTop);
          ctx.lineTo(rx, railBot);
        },
        this.palette.lockHex,
        2.2,
        { outerWidthMul: 3.4, outerAlpha: 0.3, coreAlpha: 0.9 }
      );
    } else {
      c2d.strokeStyle = activeOrHover ? `rgba(${this.palette.accentRgb}, 0.44)` : 'rgba(200, 224, 248, 0.26)';
      c2d.lineWidth = activeOrHover ? 2.2 : 1.8;
      c2d.beginPath();
      c2d.moveTo(rx, railTop);
      c2d.lineTo(rx, railBot);
      c2d.stroke();
    }

    // Graduated micrometer ticks (batched)
    c2d.strokeStyle = locked ? `rgba(${this.palette.lockRgb}, 0.65)` : 'rgba(200, 224, 248, 0.34)';
    c2d.lineWidth = 1.2;
    c2d.beginPath();
    for (let t = 0; t <= 8; t++) {
      const ty = lerp(railTop, railBot, t / 8);
      const tickW = t % 4 === 0 ? 6.5 : 3.2;
      c2d.moveTo(rx - tickW, ty);
      c2d.lineTo(rx + tickW, ty);
    }
    c2d.stroke();

    // Beam-splitter glass prism diamond
    c2d.strokeStyle = this.palette.secondaryHex;
    c2d.globalAlpha = 0.65;
    c2d.lineWidth = 1.3;
    c2d.beginPath();
    c2d.moveTo(bsX, cy - 9);
    c2d.lineTo(bsX + 9, cy);
    c2d.lineTo(bsX, cy + 9);
    c2d.lineTo(bsX - 9, cy);
    c2d.closePath();
    c2d.stroke();
    // Diagonal 45° reflective splitter plane
    c2d.beginPath();
    c2d.moveTo(bsX - 6, cy - 6);
    c2d.lineTo(bsX + 6, cy + 6);
    c2d.stroke();

    // Fixed 45° folding mirror at (railInnerX, foldY)
    c2d.strokeStyle = 'rgba(210, 232, 250, 0.55)';
    c2d.beginPath();
    c2d.moveTo(railInnerX - 5 * inward, foldY - 5);
    c2d.lineTo(railInnerX + 5 * inward, foldY + 5);
    c2d.stroke();

    // True 90° Trombone Optical Delay Path (outbound + parallel return beam)
    c2d.strokeStyle = beamCol;
    c2d.globalAlpha = locked ? 0.85 : 0.6;
    c2d.lineWidth = 1.45;
    if (typeof c2d.setLineDash === 'function') c2d.setLineDash([4, 4]);
    c2d.beginPath();
    c2d.moveTo(plateEdgeX, cy);
    c2d.lineTo(bsX, cy);
    c2d.lineTo(railInnerX, foldY);
    c2d.lineTo(railInnerX, py);
    c2d.lineTo(rx, py);
    c2d.stroke();
    if (typeof c2d.setLineDash === 'function') c2d.setLineDash([]);

    // Movable Corner-Cube Retroreflector Carriage + mint glow + tactile grab chevrons
    c2d.globalAlpha = 1;
    c2d.fillStyle = '#07101c';
    c2d.beginPath();
    c2d.moveTo(rx - 10, py - 9);
    c2d.lineTo(rx + 10, py - 9);
    c2d.lineTo(rx + 10, py + 9);
    c2d.lineTo(rx - 10, py + 9);
    c2d.closePath();
    c2d.fill();

    drawGlowStroke(
      c2d,
      (ctx) => {
        ctx.moveTo(rx - 10, py - 9);
        ctx.lineTo(rx + 10, py - 9);
        ctx.lineTo(rx + 10, py + 9);
        ctx.lineTo(rx - 10, py + 9);
        ctx.closePath();
      },
      locked ? this.palette.lockHex : beamCol,
      locked ? 2.2 : 1.8,
      { outerWidthMul: 2.8, outerAlpha: locked || activeOrHover ? 0.34 : 0.14, coreAlpha: 0.96 }
    );

    // Inner V-prism chevron + tactile top/bottom drag chevrons
    c2d.strokeStyle = locked ? this.palette.lockHex : beamCol;
    c2d.lineWidth = 1.25;
    c2d.beginPath();
    c2d.moveTo(rx - 5, py - 4);
    c2d.lineTo(rx, py + 3);
    c2d.lineTo(rx + 5, py - 4);
    // Up grab chevron above carriage
    c2d.moveTo(rx - 4, py - 13);
    c2d.lineTo(rx, py - 17);
    c2d.lineTo(rx + 4, py - 13);
    // Down grab chevron below carriage
    c2d.moveTo(rx - 4, py + 13);
    c2d.lineTo(rx, py + 17);
    c2d.lineTo(rx + 4, py + 17);
    c2d.stroke();

    // Crisp inline arm position readout (distinct from OPD residual error above plate!)
    const opd = this.opdMicrons(val01);
    const armTag = label === 'DELAY B' ? 'ARM B' : 'ARM A';
    const opdStr = `${armTag} ${opd >= 0 ? '+' : ''}${opd.toFixed(1)} μm`;
    c2d.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c2d.fillStyle = locked ? this.palette.lockHex : activeOrHover ? '#ffffff' : this.palette.accentHex;
    c2d.textAlign = inward > 0 ? 'right' : 'left';
    c2d.fillText(opdStr, rx - inward * 15, py + 3);

    // Rail label + Stage 2 thermal drift direction indicator ONLY (NO answer tick!)
    c2d.fillStyle = locked ? this.palette.lockHex : this.palette.secondaryHex;
    c2d.textAlign = 'center';
    c2d.fillText(locked ? `${label} · LOCK` : label, rx, railTop - 12);
    if (driftDirSign !== 0) {
      c2d.fillStyle = this.palette.accentHex;
      c2d.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
      c2d.fillText(driftDirSign > 0 ? '▼ DRIFT +μm' : '▲ DRIFT -μm', rx, railBot + 16);
    }
    c2d.restore();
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

    // Circular Interferometer Plate with translucent nebula bleed (live optics even at 0% coherence!)
    c2d.save();
    c2d.beginPath();
    c2d.arc(g.cx, g.cy, g.plateR, 0, Math.PI * 2);
    c2d.fillStyle = this.palette.mode === 'cold' ? 'rgba(6, 16, 26, 0.72)' : 'rgba(6, 11, 20, 0.68)';
    c2d.fill();
    c2d.clip?.();

    // Axis A: live low-contrast ghost Haidinger rings even at 0% coherence -> sharpens dramatically as V -> 1!
    const ringCount = 15;
    const phaseA = errA * 22 + this.elapsedSec * (1 - visA) * 3.8;
    const fFreq = this.variantProfile.fringeFreq;
    for (let i = 1; i <= ringCount; i++) {
      const frac = i / ringCount;
      const rr = frac * g.plateR;
      const cosTerm = 0.5 + 0.5 * Math.cos(frac * Math.PI * fFreq + phaseA);
      const col = this.isAxisALocked()
        ? this.palette.lockHex
        : visA > 0.35
        ? this.palette.accentHex
        : this.palette.secondaryHex;
      const baseVis = Math.max(0.24, visA);
      const intensity = clamp(0.2 + baseVis * cosTerm * 0.8, 0.14, 1);
      c2d.strokeStyle = col;
      c2d.globalAlpha = lerp(0.16, 0.88, intensity * clamp(0.32 + visA * 0.68, 0, 1)) * (1 - frac * 0.24);
      c2d.lineWidth = lerp(3.0, 1.5, visA);
      c2d.beginPath();
      c2d.arc(g.cx, g.cy, rr, 0, Math.PI * 2);
      c2d.stroke();

      // Subtle chromatic dispersion halo on inner rings (always hinted, blooms brightly near coherence!)
      if (i <= 6) {
        c2d.strokeStyle = i % 2 === 0 ? '#8ac8ff' : '#ffb07c';
        c2d.globalAlpha = lerp(0.08, 0.38, visA) * (1 - i / 8);
        c2d.lineWidth = 0.9;
        c2d.beginPath();
        c2d.arc(g.cx, g.cy, rr + (i % 2 === 0 ? -1.6 : 1.6), 0, Math.PI * 2);
        c2d.stroke();
      }
    }

    // Axis B (Stage 3): Decoupled orthogonal linear interference bands forming a 2D diamond lattice!
    if (this.stage === 3) {
      const bandCount = 13;
      const phaseB = errB * 22 + this.elapsedSec * (1 - visB) * 3.6;
      const colB = this.isAxisBLocked() ? this.palette.lockHex : this.palette.secondaryHex;
      for (let j = -6; j <= 6; j++) {
        const frac = j / 6;
        const cosB = 0.5 + 0.5 * Math.cos(frac * Math.PI * 4.5 + phaseB);
        const offset = frac * g.plateR * 0.92;
        c2d.strokeStyle = colB;
        c2d.globalAlpha = lerp(0.05, 0.64, cosB * visB) * (1 - Math.abs(frac) * 0.35);
        c2d.lineWidth = lerp(2.8, 1.3, visB);
        c2d.beginPath();
        c2d.moveTo(g.cx - g.plateR, g.cy + offset - errB * 36);
        c2d.lineTo(g.cx + g.plateR, g.cy + offset + errB * 36);
        c2d.stroke();
      }
      void bandCount;
    }

    // Resolved Astrophysical Target at Plate Center (zero "||" railroad artifact!)
    this.drawResolvedTarget(c2d, g.cx, g.cy, g.plateR, combined);

    // Labeled 1D Fringe-Visibility Cross-Section Scope I(r) with live thermal jitter (never a dead flat bar!)
    const oscW = g.plateR * 1.12;
    const oscY = g.cy + g.plateR * 0.66;
    const oscAmp = g.plateR * 0.14;
    c2d.save();
    c2d.strokeStyle = 'rgba(196, 224, 248, 0.24)';
    c2d.lineWidth = 0.75;
    c2d.setLineDash?.([2, 3]);
    c2d.beginPath();
    c2d.moveTo(g.cx - oscW * 0.5, oscY);
    c2d.lineTo(g.cx + oscW * 0.5, oscY);
    c2d.stroke();
    c2d.setLineDash?.([]); c2d.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace'; c2d.textAlign = 'center';
    c2d.fillStyle = 'rgba(4, 9, 17, 0.86)'; c2d.fillRect(g.cx - 34, oscY + 10, 68, 12);
    c2d.globalAlpha = 1; c2d.fillStyle = 'rgba(212, 232, 248, 0.88)'; c2d.fillText('I(r) PACKET', g.cx, oscY + 18.5);
    c2d.strokeStyle = locked ? this.palette.lockHex : this.palette.accentHex;
    c2d.globalAlpha = 0.86;
    c2d.lineWidth = 1.3;
    c2d.beginPath();
    const steps = 44;
    const packetAmp = Math.max(0.16, combined);
    for (let k = 0; k <= steps; k++) {
      const u = k / steps;
      const s = (u - 0.5) * 2;
      const env = Math.exp(-s * s * 4.2);
      const jitter = (1 - combined) * Math.sin(s * 29 + this.elapsedSec * 7.5) * oscAmp * 0.12;
      const yOsc = oscY - env * packetAmp * Math.cos(s * 18 + errA * 24) * oscAmp + jitter;
      const xOsc = g.cx + s * (oscW * 0.5);
      if (k === 0) c2d.moveTo(xOsc, yOsc);
      else c2d.lineTo(xOsc, yOsc);
    }
    c2d.stroke();
    c2d.restore();

    c2d.restore(); // end plate clip

    // Plate Bezel Ring
    const bezelCol = locked ? this.palette.lockHex : this.palette.accentHex;
    drawGlowStroke(
      c2d,
      (ctx) => {
        ctx.arc(g.cx, g.cy, g.plateR, 0, Math.PI * 2);
      },
      bezelCol,
      locked ? 2.2 : 1.5,
      { outerAlpha: locked ? 0.28 : 0.15 }
    );

    // Telemetry header above plate (band + live Visibility V in Cold/Balanced)
    c2d.save();
    c2d.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c2d.textAlign = 'center';
    c2d.fillStyle = locked ? this.palette.lockHex : this.palette.secondaryHex;
    const topTag = this.profile.showNumericDeltas
      ? `${this.variantProfile.bandLabel} · V = ${combined.toFixed(2)} · OPD = ${(errA * 90).toFixed(1)} μm`
      : `${this.variantProfile.bandLabel} · COHERENCE ${Math.round(combined * 100)}%`;
    c2d.fillText(topTag, g.cx, g.cy - g.plateR - 8);
    c2d.restore();

    // 90° Trombone Optical Delay Rails
    this.drawTromboneRail(
      c2d,
      g.rxLeft,
      g.bsLeft,
      g.cx - g.plateR,
      g.cy,
      g.railTop,
      g.railBot,
      this.delayA,
      this.isAxisALocked(),
      'DELAY A',
      this.getDriftVelocitySign(),
      this.dragMode === 'railA' || this.hoverRail === 'railA'
    );

    if (this.stage === 3) {
      this.drawTromboneRail(
        c2d,
        g.rxRight,
        g.bsRight,
        g.cx + g.plateR,
        g.cy,
        g.railTop,
        g.railBot,
        this.delayB,
        this.isAxisBLocked(),
        'DELAY B',
        0,
        this.dragMode === 'railB' || this.hoverRail === 'railB'
      );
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

  getFieldGuide(): InstrumentFieldGuide {
    return {
      title: this.title,
      physicalPrinciple:
        'A Michelson stellar interferometer routes light down 90° trombone delay mirrors; equalizing optical path difference (ΔL → 0 μm) brings starlight inside the Gaussian coherence envelope to resolve sub-milliarcsecond structure.',
      goalSummary:
        'Slide the Delay Mirror carriages until noisy fringes coalesce into high-visibility interference rings and resolve the central target.',
      controlsDesktop:
        'Drag the vertical trombone delay carriages (or scroll wheel); use W/S (or ↑/↓) for Delay A and I/K (or ←/→) for Delay B.',
      controlsTouch:
        'Touch-drag the vertical trombone delay mirror carriages along the interferometer arms.',
      warmthEffect:
        'Warm H% broadens the white-light coherence envelope and harmonic unison synth; Cold H% narrows coherence length and displays μm OPD telemetry.',
    };
  }
}
