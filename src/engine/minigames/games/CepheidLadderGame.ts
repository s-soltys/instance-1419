import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';
import { drawSoftGalaxyHalo } from '../render/InstrumentSprites';
import { drawZeissBezel } from '../render/OpticalCraftPrimitives';
import { drawGlowStroke, drawInclinedAstrometryRing } from '../render/OpticalDrawUtils';
import { drawLimbDarkenedStar, drawOpticalStar, drawSoftDustPuff } from '../render/StarPSFAtlas';

const COPY = instrumentCopy('cepheid_ladder');
import { clamp, lerp } from '../tactilePhysics';
import type {
  CosmicPlateId,
  InstrumentFieldGuide,
  MinigameVariantSpec,
  SpectralClass,
} from '../types';

interface ReferenceCepheid {
  idx: number;
  periodDays: number;
  freqHz: number;
  phaseOffset: number;
  pitchHz: number;
  baseRadius: number;
  absMagV: number;
  isOvertone: boolean;
  label: string;
  x: number;
  y: number;
  lastCycle: number;
}

interface PulseRingSlot {
  active: boolean;
  x: number;
  y: number;
  age: number;
  color: string;
}

interface CepheidVariantProfile {
  minMpc: number;
  maxMpc: number;
  periods3: readonly [number, number, number];
  periods4: readonly [number, number, number, number];
  dustRange: readonly [number, number];
  hasOvertoneDecoy: boolean;
  galaxyLabel: string;
}

const CEPHEID_VARIANTS: readonly MinigameVariantSpec[] = [
  { index: 0, id: 'cepheid_ladder_v1', label: 'Local Group Rung', plateId: 'whirlpool' },
  { index: 1, id: 'cepheid_ladder_v2', label: 'Virgo / M51 Core', plateId: 'stephans_quintet' },
  { index: 2, id: 'cepheid_ladder_v3', label: 'Dust-Veiled Starburst', plateId: 'cartwheel' },
  { index: 3, id: 'cepheid_ladder_v4', label: 'Overtone Decoy Rung', plateId: 'whirlpool' },
];

const VARIANT_PROFILES: readonly CepheidVariantProfile[] = [
  {
    minMpc: 0.5,
    maxMpc: 6.5,
    periods3: [3.2, 7.8, 18.5],
    periods4: [3.2, 6.1, 11.4, 21.0],
    dustRange: [0.22, 0.55],
    hasOvertoneDecoy: false,
    galaxyLabel: 'M31 / M33',
  },
  {
    minMpc: 4.0,
    maxMpc: 28.0,
    periods3: [5.4, 12.6, 28.0],
    periods4: [5.0, 9.8, 18.4, 34.0],
    dustRange: [0.28, 0.68],
    hasOvertoneDecoy: false,
    galaxyLabel: 'VIRGO / M100',
  },
  {
    minMpc: 10.0,
    maxMpc: 50.0,
    periods3: [8.5, 19.2, 42.0],
    periods4: [7.4, 14.5, 26.8, 46.5],
    dustRange: [0.42, 0.82],
    hasOvertoneDecoy: false,
    galaxyLabel: 'NGC 1309',
  },
  {
    minMpc: 1.2,
    maxMpc: 36.0,
    periods3: [4.2, 10.5, 24.0],
    periods4: [4.0, 8.6, 15.2, 29.0],
    dustRange: [0.3, 0.7],
    hasOvertoneDecoy: true,
    galaxyLabel: 'HORIZON RUNG',
  },
];

const PULSE_POOL_SIZE = 18;
const R_V = 3.1;

/**
 * Asymmetric kappa-mechanism classical Cepheid light curve (fast rise ~26%, slow decline ~74%),
 * contrasted with symmetric sinusoidal 1st-overtone pulsators in Variant 4.
 * Returns normalized flux in [0, 1].
 */
function evalCepheidWave(cycles: number, isOvertone: boolean): number {
  const theta = cycles * Math.PI * 2;
  if (isOvertone) {
    return 0.5 + 0.5 * Math.sin(theta);
  }
  // Fast-rise sawtooth Fourier series calibrated to peak ~1.0, trough ~0.0
  const raw =
    0.58 * Math.sin(theta) +
    0.27 * Math.sin(2 * theta - 0.55) +
    0.11 * Math.sin(3 * theta - 1.15);
  return clamp((raw + 0.82) / 1.66, 0, 1);
}

/**
 * CEP-15 — Cepheid Distance Ladder
 * Match asymmetric kappa-mechanism Cepheid heartbeat sparklines & pulse cadence across
 * curated megaparsec rungs, then flush-match the Split-Mirror Photometer via inverse-square
 * logarithmic distance (Mpc) & signed R_V=3.1 IR de-reddening.
 */
export class CepheidLadderGame extends BaseCosmicMinigame {
  readonly id = 'cepheid_ladder';
  readonly title = 'CEPHEID DISTANCE LADDER';
  readonly subtitle = 'Heartbeat Photometer & Distance Ruler';
  readonly instrumentCode = 'CEP-15';
  readonly platePool: readonly CosmicPlateId[] = ['whirlpool', 'stephans_quintet', 'cartwheel'];
  readonly variants = CEPHEID_VARIANTS;

  private variantProfile: CepheidVariantProfile = VARIANT_PROFILES[0];
  private refs: ReferenceCepheid[] = [];
  private targetRefIdx = 0;
  private selectedRefIdx: number | null = null;
  private hoveredRefIdx: number | null = null;
  private targetDist = 0.62;
  private userDist = 0.22;
  private targetRedden = 0;
  private userRedden = 0;
  private targetLastCycle = -1;
  private pulsePool: PulseRingSlot[] = [];
  private pulseCursor = 0;

  private activeControl: 'dist_rail' | 'dust_rail' | 'curve_drag' | null = null;
  private hoverControl: 'dist_rail' | 'dust_rail' | 'curve_drag' | null = null;
  private curveDragStartY = 0;
  private curveDragStartDist = 0;
  private keyboardFocusStrip: 'dist' | 'dust' = 'dist';
  private lastShowcaseSig = '';
  private phaseBOpenT = 1;

  protected onMount(): void {
    this.lockHoldTargetSec = 0.9;
    this.variantProfile = VARIANT_PROFILES[this.iterationIndex % VARIANT_PROFILES.length];
    this.pulsePool = Array.from({ length: PULSE_POOL_SIZE }, () => ({
      active: false,
      x: 0,
      y: 0,
      age: 0,
      color: '#ffe6bd',
    }));
  }

  private getActiveTol(): number {
    if (this.profile.vibe === 'warm') return 0.088;
    if (this.profile.vibe === 'cold') return 0.056;
    return 0.072;
  }

  private distMpcFrom01(u: number): number {
    const { minMpc, maxMpc } = this.variantProfile;
    return minMpc * Math.pow(maxMpc / minMpc, clamp(u, 0, 1));
  }

  private ebvFrom01(u: number): number {
    // E(B-V) reddening color excess in magnitudes (0.00 .. 0.90 mag)
    return clamp(u, 0, 1) * 0.9;
  }

  private spawnPulseRing(x: number, y: number, color: string): void {
    const slot = this.pulsePool[this.pulseCursor];
    this.pulseCursor = (this.pulseCursor + 1) % PULSE_POOL_SIZE;
    slot.active = true;
    slot.x = x;
    slot.y = y;
    slot.age = 0;
    slot.color = color;
  }

  protected onSetupStage(stage: 1 | 2 | 3, rng: () => number): void {
    this.selectedRefIdx = null;
    this.hoveredRefIdx = null;
    this.activeControl = null;
    this.hoverControl = null;
    this.keyboardFocusStrip = 'dist';
    if (this.canvas?.style) this.canvas.style.cursor = 'default';
    this.targetLastCycle = -1;
    this.phaseBOpenT = 1;
    for (let i = 0; i < this.pulsePool.length; i++) {
      this.pulsePool[i].active = false;
    }

    const periods = stage === 1 ? this.variantProfile.periods3 : this.variantProfile.periods4;
    const count = periods.length;
    const minP = periods[0];
    const maxP = periods[count - 1];

    this.refs = periods.map((pDays, idx) => {
      // Logarithmic period-to-visual-frequency mapping: shorter period pulses briskly, longer slowly
      const logFrac =
        Math.log(pDays / minP) / Math.max(0.01, Math.log(maxP / minP));
      const freqHz = lerp(2.15, 0.58, logFrac);
      const pitchHz = lerp(495, 235, logFrac);
      // Leavitt Period-Luminosity Law: M_V = -2.81 * log10(P) - 1.43
      const absMagV = -2.81 * Math.log10(pDays) - 1.43;
      const baseRadius = lerp(9.5, 15.5, logFrac);
      return {
        idx,
        periodDays: pDays,
        freqHz,
        phaseOffset: stage === 1 ? 0 : idx * 0.37 + rng() * 0.42,
        pitchHz,
        baseRadius,
        absMagV,
        isOvertone: false,
        label: `${pDays.toFixed(pDays < 10 ? 1 : 0)}d CEPHEID`,
        x: 0,
        y: 0,
        lastCycle: -1,
      };
    });

    this.targetRefIdx = Math.floor(rng() * this.refs.length);

    // Variant 4 (Overtone Decoy Rung): on Stages 2–3 convert one non-target into a close-period sinusoidal overtone
    // WITHOUT spoiling it via label text ("CEPHEID" label stays identical so players read the curve shape!)
    if (this.variantProfile.hasOvertoneDecoy && stage >= 2) {
      const decoyIdx = (this.targetRefIdx + 1) % this.refs.length;
      const targetRef = this.refs[this.targetRefIdx];
      const decoy = this.refs[decoyIdx];
      decoy.isOvertone = true;
      decoy.freqHz = clamp(targetRef.freqHz * (rng() > 0.5 ? 1.1 : 0.91), 0.52, 2.35);
      decoy.label = `${decoy.periodDays.toFixed(1)}d CEPHEID`;
    }

    this.targetDist = 0.24 + rng() * 0.58;
    this.userDist = this.targetDist > 0.52 ? 0.14 : 0.86;

    if (stage === 3) {
      const [lo, hi] = this.variantProfile.dustRange;
      this.targetRedden = lo + rng() * (hi - lo);
      this.userRedden = this.targetRedden > 0.5 ? 0.08 : 0.9;
    } else {
      this.targetRedden = 0;
      this.userRedden = 0;
    }

    this.syncShowcaseCoupling(true);
  }

  private isDistMatched(): boolean {
    return Math.abs(this.userDist - this.targetDist) <= this.getActiveTol();
  }

  private isReddenMatched(): boolean {
    return this.stage < 3 || Math.abs(this.userRedden - this.targetRedden) <= this.getActiveTol();
  }

  private isMatchNow(): boolean {
    return this.selectedRefIdx === this.targetRefIdx && this.isDistMatched() && this.isReddenMatched();
  }

  private selectReference(idx: number): void {
    if (idx < 0 || idx >= this.refs.length || this.stageClearTimer > 0) return;
    const r = this.refs[idx];
    const wasMatched = this.selectedRefIdx === this.targetRefIdx;
    this.selectedRefIdx = r.idx;
    const ok = r.idx === this.targetRefIdx;
    if (ok && !wasMatched) {
      this.phaseBOpenT = 0;
    }
    this.ctx.audio?.playTumblerClick(0.85, ok);
    this.ctx.audio?.playStereoSonarEcho?.((r.x / Math.max(1, this.width)) * 2 - 1, 0.35, r.pitchHz);
    haptic(ok ? 'phaseSnapLock' : 'rejectThud', ok ? 0.8 : 0.55);
    if (ok) {
      this.particles.emitPhotonSparks(r.x, r.y, 4, 34, this.palette.lockHex);
      this.particles.emitLockCausticRing(r.x, r.y, 18, this.palette.lockHex);
    }
    this.emitHud(true);
  }

  private getPhaseBLayout(w: number, h: number) {
    const compact = h < 450;
    const bandTop = compact ? 132 : 228;
    const bandBot = compact ? h - 58 : h - 76;
    const bandCy = (bandTop + bandBot) * 0.5;
    const lensCx = w * (compact ? 0.23 : 0.25);
    const lensCy = bandCy - (compact ? 6 : 10);
    const lensR = compact ? 42 : 66;
    const plotLeft = w * (compact ? 0.43 : 0.44);
    const plotW = w * (compact ? 0.43 : 0.43);
    const plotRight = plotLeft + plotW;
    const plotH = Math.min(compact ? 132 : 230, Math.max(96, (bandBot - bandTop) * 0.78));
    const plotTop = bandCy - plotH * 0.5;
    const plotBot = plotTop + plotH;
    return { compact, lensCx, lensCy, lensR, plotLeft, plotRight, plotTop, plotBot, plotW, plotH };
  }

  private valueFromVerticalAxisY(
    py: number,
    plotTop: number,
    plotBot: number,
    target01: number
  ): number {
    const raw = clamp((plotBot - py) / Math.max(1, plotBot - plotTop), 0, 1);
    const magnetTol = 0.055 * this.profile.detentWellScale;
    if (Math.abs(raw - target01) < magnetTol) {
      return lerp(raw, target01, 0.42);
    }
    return raw;
  }

  protected onPointerDown(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;

    if (this.selectedRefIdx === this.targetRefIdx) {
      const lay = this.getPhaseBLayout(ev.w, ev.h);
      if (
        Math.abs(ev.x - lay.plotLeft) <= 28 &&
        ev.y >= lay.plotTop - 16 &&
        ev.y <= lay.plotBot + 16
      ) {
        this.activeControl = 'dist_rail';
        this.keyboardFocusStrip = 'dist';
        this.userDist = this.valueFromVerticalAxisY(ev.y, lay.plotTop, lay.plotBot, this.targetDist);
        if (this.canvas?.style) this.canvas.style.cursor = 'ns-resize';
        this.syncShowcaseCoupling(false);
        haptic('vernierTick', 0.45);
        return;
      }
      if (
        this.stage === 3 &&
        Math.abs(ev.x - lay.plotRight) <= 28 &&
        ev.y >= lay.plotTop - 16 &&
        ev.y <= lay.plotBot + 16
      ) {
        this.activeControl = 'dust_rail';
        this.keyboardFocusStrip = 'dust';
        this.userRedden = this.valueFromVerticalAxisY(ev.y, lay.plotTop, lay.plotBot, this.targetRedden);
        if (this.canvas?.style) this.canvas.style.cursor = 'ns-resize';
        this.syncShowcaseCoupling(false);
        haptic('vernierTick', 0.45);
        return;
      }
      if (
        ev.x > lay.plotLeft + 16 &&
        ev.x < (this.stage === 3 ? lay.plotRight - 16 : lay.plotRight + 12) &&
        ev.y >= lay.plotTop - 12 &&
        ev.y <= lay.plotBot + 12
      ) {
        this.activeControl = 'curve_drag';
        this.keyboardFocusStrip = 'dist';
        this.curveDragStartY = ev.y;
        this.curveDragStartDist = this.userDist;
        if (this.canvas?.style) this.canvas.style.cursor = 'grabbing';
        haptic('vernierTick', 0.4);
        return;
      }
    }

    let bestRef: ReferenceCepheid | null = null;
    let bestDist = this.compact ? 44 : 50;
    for (let i = 0; i < this.refs.length; i++) {
      const r = this.refs[i];
      const d = Math.hypot(ev.x - r.x, ev.y - r.y);
      if (d < bestDist) {
        bestDist = d;
        bestRef = r;
      }
    }
    if (bestRef) {
      this.selectReference(bestRef.idx);
    }
  }

  protected onPointerMove(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;

    if (this.activeControl) {
      const lay = this.getPhaseBLayout(ev.w, ev.h);
      if (this.activeControl === 'dist_rail') {
        this.userDist = this.valueFromVerticalAxisY(ev.y, lay.plotTop, lay.plotBot, this.targetDist);
      } else if (this.activeControl === 'dust_rail') {
        this.userRedden = this.valueFromVerticalAxisY(ev.y, lay.plotTop, lay.plotBot, this.targetRedden);
      } else if (this.activeControl === 'curve_drag') {
        const delta = -(ev.y - this.curveDragStartY) / Math.max(40, lay.plotH * 0.58);
        let nextD = clamp(this.curveDragStartDist + delta, 0, 1);
        const magnetTol = 0.05 * this.profile.detentWellScale;
        if (Math.abs(nextD - this.targetDist) < magnetTol) {
          nextD = lerp(nextD, this.targetDist, 0.4);
        }
        this.userDist = nextD;
      }
      this.syncShowcaseCoupling(false);
      return;
    }

    if (this.selectedRefIdx === this.targetRefIdx) {
      const lay = this.getPhaseBLayout(ev.w, ev.h);
      if (Math.abs(ev.x - lay.plotLeft) <= 28 && ev.y >= lay.plotTop - 16 && ev.y <= lay.plotBot + 16) {
        this.hoverControl = 'dist_rail';
        if (this.canvas?.style) this.canvas.style.cursor = 'ns-resize';
      } else if (
        this.stage === 3 &&
        Math.abs(ev.x - lay.plotRight) <= 28 &&
        ev.y >= lay.plotTop - 16 &&
        ev.y <= lay.plotBot + 16
      ) {
        this.hoverControl = 'dust_rail';
        if (this.canvas?.style) this.canvas.style.cursor = 'ns-resize';
      } else if (
        ev.x > lay.plotLeft + 16 &&
        ev.x < (this.stage === 3 ? lay.plotRight - 16 : lay.plotRight + 12) &&
        ev.y >= lay.plotTop - 12 &&
        ev.y <= lay.plotBot + 12
      ) {
        this.hoverControl = 'curve_drag';
        if (this.canvas?.style) this.canvas.style.cursor = 'grab';
      } else {
        this.hoverControl = null;
        if (this.canvas?.style) this.canvas.style.cursor = 'default';
      }
    } else {
      this.hoverControl = null;
      if (this.canvas?.style) this.canvas.style.cursor = 'default';
    }

    // Track subtle hover reticle on reference Cepheids
    let hovered: number | null = null;
    let best = 46;
    for (let i = 0; i < this.refs.length; i++) {
      const d = Math.hypot(ev.x - this.refs[i].x, ev.y - this.refs[i].y);
      if (d < best) {
        best = d;
        hovered = this.refs[i].idx;
      }
    }
    this.hoveredRefIdx = hovered;
  }

  protected onPointerUp(): void {
    this.activeControl = null;
    if (this.canvas?.style) {
      this.canvas.style.cursor =
        this.hoverControl === 'dist_rail' || this.hoverControl === 'dust_rail'
          ? 'ns-resize'
          : this.hoverControl === 'curve_drag'
          ? 'grab'
          : 'default';
    }
  }

  protected override onWheel(deltaY: number): boolean {
    if (this.stageClearTimer > 0 || this.selectedRefIdx !== this.targetRefIdx) return false;
    const dir = deltaY > 0 ? -1 : 1;
    const step = 0.028;
    if (this.stage === 3 && (this.hoverControl === 'dust_rail' || this.keyboardFocusStrip === 'dust')) {
      this.userRedden = clamp(this.userRedden + dir * step, 0, 1);
    } else {
      this.userDist = clamp(this.userDist + dir * step, 0, 1);
    }
    this.syncShowcaseCoupling(false);
    return true;
  }

  protected onKeyDown(e: KeyboardEvent): void {
    if (this.stageClearTimer > 0) return;

    if (e.key >= '1' && e.key <= '4') {
      const idx = Number(e.key) - 1;
      if (idx < this.refs.length) {
        e.preventDefault();
        this.selectReference(idx);
      }
      return;
    }

    if (this.selectedRefIdx !== this.targetRefIdx) return;

    if (e.key === 'Tab' && this.stage === 3) {
      e.preventDefault();
      this.keyboardFocusStrip = this.keyboardFocusStrip === 'dist' ? 'dust' : 'dist';
      return;
    }

    const step = e.shiftKey ? 0.012 : 0.032;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      if (this.keyboardFocusStrip === 'dust' && this.stage === 3) {
        this.userRedden = clamp(this.userRedden - step, 0, 1);
      } else {
        this.userDist = clamp(this.userDist - step, 0, 1);
      }
      this.syncShowcaseCoupling(false);
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      if (this.keyboardFocusStrip === 'dust' && this.stage === 3) {
        this.userRedden = clamp(this.userRedden + step, 0, 1);
      } else {
        this.userDist = clamp(this.userDist + step, 0, 1);
      }
      this.syncShowcaseCoupling(false);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const dir = e.key === 'ArrowUp' ? 1 : -1;
      if (this.stage === 3) {
        this.userRedden = clamp(this.userRedden + dir * step, 0, 1);
        this.keyboardFocusStrip = 'dust';
      } else {
        this.userDist = clamp(this.userDist + dir * step, 0, 1);
        this.keyboardFocusStrip = 'dist';
      }
      this.syncShowcaseCoupling(false);
    }
  }

  private syncShowcaseCoupling(force: boolean): void {
    if (!this.ctx.showcase) return;
    const progress = this.getStageProgress01();
    const dollyDelta = (this.userDist - 0.5) * 0.9;
    const dustPeel = this.stage === 3 ? clamp(this.userRedden / Math.max(0.05, this.targetRedden), 0, 1) : 1;
    const sig = `${Math.round(progress * 40)}:${Math.round(dollyDelta * 40)}:${Math.round(dustPeel * 20)}`;
    if (!force && sig === this.lastShowcaseSig) return;
    this.lastShowcaseSig = sig;
    this.ctx.showcase.applyInstrumentPatch({
      progress,
      dollyDelta,
      dustPeel,
      jetResonance: this.selectedRefIdx === this.targetRefIdx ? 0.65 : 0.25,
    });
  }

  protected onUpdate(dt: number): void {
    const tempoMatched = this.selectedRefIdx === this.targetRefIdx;
    if (this.phaseBOpenT < 1) {
      this.phaseBOpenT = Math.min(1, this.phaseBOpenT + dt / 0.36);
    }

    // Update reference & target heartbeat pulse rings (mute noisy target ping during Phase B photometry!)
    for (let i = 0; i < this.refs.length; i++) {
      const r = this.refs[i];
      const cyc = Math.floor(this.elapsedSec * r.freqHz + r.phaseOffset);
      if (cyc > r.lastCycle) {
        r.lastCycle = cyc;
        if (r.x > 0) {
          this.spawnPulseRing(r.x, r.y, this.palette.secondaryHex);
          if (!tempoMatched && this.selectedRefIdx === r.idx) {
            this.ctx.audio?.playStereoSonarEcho?.((r.x / Math.max(1, this.width)) * 2 - 1, 0.42, r.pitchHz);
          }
        }
      }
    }

    const targ = this.refs[this.targetRefIdx];
    const tCyc = Math.floor(this.elapsedSec * targ.freqHz);
    if (tCyc > this.targetLastCycle) {
      this.targetLastCycle = tCyc;
      if (!tempoMatched) {
        this.spawnPulseRing(
          this.width * 0.5,
          (this.compact ? this.height * 0.52 : this.height * 0.53) - (this.compact ? 14 : 26),
          this.palette.accentHex
        );
        this.ctx.audio?.playStereoSonarEcho?.(0, 0.52, targ.pitchHz);
      }
    }

    for (let i = 0; i < this.pulsePool.length; i++) {
      const p = this.pulsePool[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= 1.0) p.active = false;
    }

    if (this.stageClearTimer > 0) return;

    if (this.isMatchNow()) {
      this.lockHoldSec += dt;
      if (this.lockHoldSec >= this.lockHoldTargetSec) {
        const cx = this.width * 0.5;
        const cy = this.compact ? this.height * 0.51 : this.height * 0.52;
        const dMpc = this.distMpcFrom01(this.targetDist).toFixed(1);
        this.triggerStageClear(
          `CEPHEID RUNG ${this.stage}/${this.maxStages} · ${dMpc} Mpc LOCKED`,
          0.55,
          cx,
          cy
        );
      }
    } else {
      this.lockHoldSec = Math.max(0, this.lockHoldSec - dt * 1.6);
    }
  }

  protected onAllStagesCleared(): void {
    const dMpc = this.distMpcFrom01(this.targetDist).toFixed(1);
    this.finishWithMastery({
      proofFragmentSuffix: 'cepheid',
      dossierSnippet: fillCopy(COPY.dossier, { target: this.ctx.targetName }),
      telemetrySummary: `Distance Rung ${dMpc} Mpc · ${this.elapsedSec.toFixed(1)}s`,
      physicalPrinciple: 'Leavitt Period-Luminosity Law, Kappa-Mechanism Pulsation & Inverse-Square Photometry',
      thresholds: { maxCleanMistakes: 2, mistakePenalty: 0.08 },
    });
  }

  protected getStageProgress01(): number {
    if (this.completed) return 1;
    const tempoOk = this.selectedRefIdx === this.targetRefIdx;
    const dScore = clamp(1 - Math.abs(this.userDist - this.targetDist) / 0.5, 0, 1);
    const rScore = this.stage === 3 ? clamp(1 - Math.abs(this.userRedden - this.targetRedden) / 0.5, 0, 1) : 1;
    const sub = tempoOk ? 0.45 + (dScore * 0.5 + rScore * 0.5) * 0.55 : 0.12;
    return clamp((this.stage - 1 + sub) / 3, 0, 1);
  }

  protected getPromptText(): string {
    if (this.selectedRefIdx !== this.targetRefIdx) {
      return this.stage === 1 ? COPY.s1 : this.stage === 2 ? COPY.s2 : COPY.s3;
    }
    return 'Slide the curve or distance rail until both waves overlap.';
  }

  private drawSparkline(c2d: CanvasRenderingContext2D, cx: number, yTop: number, freqHz: number, phaseOffset: number, isOvertone: boolean, color: string, wSpark: number, hSpark: number): void {
    const x0 = cx - wSpark * 0.5;
    c2d.save();
    c2d.fillStyle = 'rgba(4, 9, 17, 0.72)';
    c2d.strokeStyle = 'rgba(188, 220, 248, 0.2)';
    c2d.lineWidth = 0.9;
    c2d.fillRect(x0 - 8, yTop - 7, wSpark + 16, hSpark + 14);
    c2d.strokeRect(x0 - 8, yTop - 7, wSpark + 16, hSpark + 14);
    c2d.strokeStyle = 'rgba(200, 224, 248, 0.14)';
    c2d.lineWidth = 0.75;
    c2d.beginPath(); c2d.moveTo(x0, yTop + hSpark * 0.5); c2d.lineTo(x0 + wSpark, yTop + hSpark * 0.5); c2d.moveTo(cx, yTop); c2d.lineTo(cx, yTop + hSpark); c2d.stroke();
    c2d.strokeStyle = color; c2d.globalAlpha = 0.92; c2d.lineWidth = this.compact ? 1.3 : 1.7;
    c2d.beginPath();
    let tipX = x0 + wSpark; let tipY = yTop + hSpark * 0.5;
    for (let i = 0; i <= 32; i++) {
      const u = i / 32;
      const val = evalCepheidWave((this.elapsedSec - (1 - u) * 1.45) * freqHz + phaseOffset, isOvertone);
      tipX = x0 + u * wSpark; tipY = yTop + hSpark - val * hSpark;
      if (i === 0) c2d.moveTo(tipX, tipY); else c2d.lineTo(tipX, tipY);
    }
    c2d.stroke();
    c2d.fillStyle = '#fff'; c2d.beginPath(); c2d.arc(tipX, tipY, 2, 0, Math.PI * 2); c2d.fill();
    c2d.restore();
  }

  private drawPhotometricLightCurvePlot(
    c2d: CanvasRenderingContext2D,
    lay: ReturnType<CepheidLadderGame['getPhaseBLayout']>,
    freqHz: number,
    deltaEbv: number,
    openEase: number
  ): void {
    const { plotLeft, plotRight, plotTop, plotBot, plotW, plotH, compact } = lay;
    const distMatched = this.isDistMatched();
    const reddenMatched = this.isReddenMatched();
    const allSynced = this.isMatchNow();
    const distCol = distMatched ? this.palette.lockHex : this.palette.accentHex;
    const dustCol = reddenMatched ? this.palette.lockHex : deltaEbv > 0.04 ? '#ff9875' : '#8ad4ff';

    c2d.save();
    c2d.globalAlpha = openEase;

    // 1. Recessed Zeiss photometric light-curve enclosure
    c2d.fillStyle = 'rgba(4, 9, 17, 0.84)';
    c2d.strokeStyle = allSynced
      ? this.palette.lockHex
      : this.activeControl === 'curve_drag' || this.hoverControl === 'curve_drag'
      ? `rgba(${this.palette.accentRgb}, 0.56)`
      : 'rgba(188, 220, 248, 0.24)';
    c2d.lineWidth = allSynced ? 1.5 : 1;
    c2d.fillRect(plotLeft, plotTop, plotW, plotH);
    c2d.strokeRect(plotLeft, plotTop, plotW, plotH);

    // Subtle internal magnitude & phase gridlines
    c2d.strokeStyle = 'rgba(192, 220, 248, 0.1)';
    c2d.lineWidth = 0.8;
    c2d.beginPath();
    for (let r = 1; r <= 3; r++) {
      const gy = lerp(plotTop, plotBot, r / 4);
      c2d.moveTo(plotLeft, gy);
      c2d.lineTo(plotRight, gy);
    }
    for (let col = 1; col <= 3; col++) {
      const gx = lerp(plotLeft, plotRight, col / 4);
      c2d.moveTo(gx, plotTop);
      c2d.lineTo(gx, plotBot);
    }
    c2d.stroke();

    // 2. Clipped light curves inside plot
    c2d.save();
    c2d.beginPath();
    c2d.rect(plotLeft + 1, plotTop + 1, Math.max(2, plotW - 2), Math.max(2, plotH - 2));
    c2d.clip?.();

    const midY = (plotTop + plotBot) * 0.5;
    const ampPx = plotH * 0.22;
    const yShift = (this.targetDist - this.userDist) * (plotH * 0.56);
    const extAmp =
      this.stage === 3 ? lerp(1, 0.72, clamp(Math.abs(deltaEbv) / 0.55, 0, 1)) : 1;
    const steps = 64;
    const cyclesSpan = 2.15;
    const basePhase = this.elapsedSec * freqHz;

    // Reference template light curve (dashed white-ice)
    c2d.strokeStyle = allSynced ? `rgba(${this.palette.lockRgb}, 0.6)` : 'rgba(226, 242, 255, 0.62)';
    c2d.lineWidth = 1.6;
    c2d.setLineDash?.([5, 4]);
    c2d.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const val = evalCepheidWave(basePhase + u * cyclesSpan, false);
      const px = plotLeft + u * plotW;
      const py = midY + (0.5 - val) * ampPx * 2;
      if (i === 0) c2d.moveTo(px, py);
      else c2d.lineTo(px, py);
    }
    c2d.stroke();
    c2d.setLineDash?.([]);

    // Candidate light curve (slides vertically with userDist & shifts hue/ext with userRedden)
    const candCol = allSynced
      ? this.palette.lockHex
      : this.stage === 3 && !reddenMatched
      ? dustCol
      : this.palette.accentHex;
    drawGlowStroke(
      c2d,
      (ctx) => {
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const val = evalCepheidWave(basePhase + u * cyclesSpan, false);
          const px = plotLeft + u * plotW;
          const py = midY + yShift + (0.5 - val) * ampPx * 2 * extAmp;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      },
      candCol,
      allSynced ? 2.2 : 1.85,
      { outerWidthMul: 2.6, outerAlpha: allSynced ? 0.3 : 0.2, coreAlpha: 0.96 }
    );
    c2d.restore();

    // 3. Left Y-Axis: Welded DISTANCE (Mpc) Vertical Photometric Magnitude Rail
    const distThumbY = lerp(plotBot, plotTop, this.userDist);
    const distActive = this.activeControl === 'dist_rail' || this.hoverControl === 'dist_rail';
    c2d.strokeStyle = distCol;
    c2d.lineWidth = distActive ? 2.6 : 2.0;
    c2d.beginPath();
    c2d.moveTo(plotLeft, plotBot);
    c2d.lineTo(plotLeft, distThumbY);
    c2d.stroke();

    c2d.strokeStyle = distMatched ? `rgba(${this.palette.lockRgb}, 0.65)` : 'rgba(200, 224, 248, 0.36)';
    c2d.lineWidth = 1;
    c2d.beginPath();
    for (let t = 0; t <= 8; t++) {
      const ty = lerp(plotBot, plotTop, t / 8);
      const tw = t % 4 === 0 ? 6 : 3;
      c2d.moveTo(plotLeft - tw, ty);
      c2d.lineTo(plotLeft, ty);
    }
    c2d.stroke();

    // Draggable Distance pip on left Y-axis
    const pipR = compact ? 5.6 : 6.4;
    c2d.fillStyle = 'rgba(5, 10, 18, 0.94)';
    c2d.strokeStyle = distCol;
    c2d.lineWidth = 1.9;
    c2d.beginPath();
    c2d.arc(plotLeft, distThumbY, pipR, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();
    c2d.fillStyle = '#ffffff';
    c2d.beginPath();
    c2d.arc(plotLeft, distThumbY, 1.8, 0, Math.PI * 2);
    c2d.fill();

    // Left axis telemetry labels
    const dUser = this.distMpcFrom01(this.userDist);
    c2d.font = `600 ${compact ? 8 : 8.5}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c2d.textAlign = 'left';
    c2d.fillStyle = distMatched ? this.palette.lockHex : this.palette.secondaryHex;
    c2d.fillText(distMatched ? 'DISTANCE · LOCK' : 'DISTANCE (MPC)', plotLeft, plotTop - 7);

    c2d.textAlign = 'right';
    c2d.fillStyle = 'rgba(186, 214, 240, 0.5)';
    c2d.fillText(`${this.variantProfile.maxMpc.toFixed(0)}`, plotLeft - 9, plotTop + 4);
    c2d.fillText(`${this.variantProfile.minMpc.toFixed(1)}`, plotLeft - 9, plotBot + 2);
    c2d.fillStyle = distCol;
    c2d.fillText(
      `${dUser.toFixed(dUser < 10 ? 2 : 1)} MPC`,
      plotLeft - 10,
      clamp(distThumbY + 3, plotTop + 13, plotBot - 11)
    );

    // 4. Right Y-Axis (Stage 3): Welded IR DE-REDDENING Dust-Extinction Rail
    if (this.stage === 3) {
      const dustThumbY = lerp(plotBot, plotTop, this.userRedden);
      const dustActive = this.activeControl === 'dust_rail' || this.hoverControl === 'dust_rail';
      c2d.strokeStyle = dustCol;
      c2d.lineWidth = dustActive ? 2.6 : 2.0;
      c2d.beginPath();
      c2d.moveTo(plotRight, plotBot);
      c2d.lineTo(plotRight, dustThumbY);
      c2d.stroke();

      for (let t = 0; t <= 8; t++) {
        const ty = lerp(plotBot, plotTop, t / 8);
        const tw = t % 4 === 0 ? 6 : 3;
        c2d.strokeStyle =
          reddenMatched
            ? `rgba(${this.palette.lockRgb}, 0.65)`
            : t >= 6
            ? 'rgba(138, 212, 255, 0.52)'
            : t <= 2
            ? 'rgba(255, 152, 117, 0.52)'
            : 'rgba(200, 224, 248, 0.34)';
        c2d.lineWidth = 1;
        c2d.beginPath();
        c2d.moveTo(plotRight, ty);
        c2d.lineTo(plotRight + tw, ty);
        c2d.stroke();
      }

      c2d.fillStyle = 'rgba(5, 10, 18, 0.94)';
      c2d.strokeStyle = dustCol;
      c2d.lineWidth = 1.9;
      c2d.beginPath();
      c2d.arc(plotRight, dustThumbY, pipR, 0, Math.PI * 2);
      c2d.fill();
      c2d.stroke();
      c2d.fillStyle = '#ffffff';
      c2d.beginPath();
      c2d.arc(plotRight, dustThumbY, 1.8, 0, Math.PI * 2);
      c2d.fill();

      const ebv = this.ebvFrom01(this.userRedden);
      c2d.textAlign = 'right';
      c2d.fillStyle = reddenMatched ? this.palette.lockHex : this.palette.secondaryHex;
      c2d.fillText(reddenMatched ? 'IR DE-RED · LOCK' : 'IR DE-REDDENING', plotRight, plotTop - 7);

      c2d.textAlign = 'left';
      c2d.fillStyle = dustCol;
      c2d.fillText(
        `E(B-V) ${ebv.toFixed(2)}`,
        plotRight + 10,
        clamp(dustThumbY + 3, plotTop + 10, plotBot - 4)
      );
    }

    c2d.restore();
  }

  protected onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const compact = this.compact;
    const tempoMatched = this.selectedRefIdx === this.targetRefIdx;
    const lay = this.getPhaseBLayout(w, h);
    const cx = tempoMatched ? lay.lensCx : w * 0.5;
    const cy = tempoMatched ? lay.lensCy : compact ? h * 0.52 : h * 0.53;
    const lensR = lay.lensR;

    this.drawBackdropAndAmbient(c2d, w, h, {
      blurPx: 4,
      alpha: 0.44,
      brightness: 0.8,
      tintAlpha: 0.46,
      reticleDuck: { cx, cy, r: lensR + 28 },
    });

    // Expanding pooled pulse rings
    c2d.save();
    for (let i = 0; i < this.pulsePool.length; i++) {
      const pr = this.pulsePool[i];
      if (!pr.active) continue;
      c2d.strokeStyle = pr.color;
      c2d.globalAlpha = clamp((1 - pr.age) * 0.46, 0, 0.5);
      c2d.lineWidth = 1.25;
      c2d.beginPath();
      c2d.arc(pr.x, pr.y, 11 + pr.age * (compact ? 32 : 46), 0, Math.PI * 2);
      c2d.stroke();
    }
    c2d.restore();

    // Top Row: Calibrated Zeiss Reference Glass Comparator Plates + Wide Readable Sparklines
    const refY = compact ? Math.max(62, h * 0.17) : h * 0.22;
    const spanW = Math.min(w * 0.84, this.refs.length * (compact ? 176 : 246));
    const startX = (w - spanW) * 0.5 + spanW / (this.refs.length * 2);
    const stepX = spanW / this.refs.length;
    const sparkW = compact ? 74 : 132;
    const sparkH = compact ? 18 : 30;

    for (let i = 0; i < this.refs.length; i++) {
      const r = this.refs[i];
      r.x = startX + i * stepX;
      r.y = refY;
      const wave = evalCepheidWave(this.elapsedSec * r.freqHz + r.phaseOffset, r.isOvertone);
      const pulseScale = 0.74 + 0.34 * wave;
      const selected = this.selectedRefIdx === r.idx;
      const hovered = this.hoveredRefIdx === r.idx;
      const isCorrect = r.idx === this.targetRefIdx;
      const col = selected ? (isCorrect ? this.palette.lockHex : '#ff8b5e') : hovered ? this.palette.accentHex : this.palette.secondaryHex;

      // Glass reference plate backing framing star + wide oscilloscope as one optical unit
      const plateW = sparkW + (compact ? 28 : 42);
      const plateH = compact ? 74 : 118;
      c2d.save();
      c2d.fillStyle = hovered || selected ? 'rgba(12, 20, 32, 0.78)' : 'rgba(6, 11, 20, 0.62)';
      c2d.strokeStyle = selected ? col : hovered ? `rgba(${this.palette.accentRgb}, 0.66)` : 'rgba(186, 218, 244, 0.22)';
      c2d.lineWidth = selected ? 1.5 : 1;
      c2d.beginPath();
      c2d.roundRect?.(r.x - plateW * 0.5, r.y - (compact ? 18 : 30), plateW, plateH, 5);
      if (!c2d.roundRect) c2d.rect(r.x - plateW * 0.5, r.y - (compact ? 18 : 30), plateW, plateH);
      c2d.fill();
      c2d.stroke();
      c2d.restore();

      // Photorealistic PSF Cepheid shifting hotter (F) at peak and warmer (K) at trough!
      const starR = clamp(r.baseRadius * (compact ? 0.48 : 0.66) * pulseScale, 4.2, compact ? 9.5 : 13);
      const peakCls: SpectralClass = selected ? (isCorrect ? 'LOCK' : 'ALERT') : wave > 0.55 ? 'F' : 'K';
      drawOpticalStar(c2d, r.x, r.y, starR, {
        spectralClass: peakCls,
        spikes: 6,
        alpha: 0.72 + wave * 0.28,
        vibeMode: this.palette.mode,
      });

      const labelY = r.y + (compact ? 20 : 28);
      c2d.save();
      c2d.font = compact
        ? '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace'
        : '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      c2d.fillStyle = col;
      c2d.textAlign = 'center';
      c2d.fillText(`${i + 1} · ${r.label}`, r.x, labelY);
      c2d.restore();

      const sparkTop = labelY + (compact ? 6 : 11);
      this.drawSparkline(c2d, r.x, sparkTop, r.freqHz, r.phaseOffset, r.isOvertone, col, sparkW, sparkH);
    }

    // Center: Unknown Distant Cepheid -> Split-Mirror Photometer Comparator + Light-Curve Plot
    const targ = this.refs[this.targetRefIdx];
    const tWave = evalCepheidWave(this.elapsedSec * targ.freqHz, false);
    const tPulse = 0.72 + 0.34 * tWave;

    if (tempoMatched) {
      const openEase = 1 - Math.pow(1 - clamp(this.phaseBOpenT, 0, 1), 3);
      const drawLensR = lensR * lerp(0.68, 1.0, openEase);

      // True inverse-square distance luminosity scaling + signed R_V=3.1 IR de-reddening!
      const dUser = this.distMpcFrom01(this.userDist);
      const dTarg = this.distMpcFrom01(this.targetDist);
      const distFluxRatio = Math.pow(dUser / Math.max(0.05, dTarg), 2);
      const deltaEbv = this.stage === 3 ? this.ebvFrom01(this.targetRedden) - this.ebvFrom01(this.userRedden) : 0;
      const dustFluxMul = Math.pow(10, -0.4 * R_V * deltaEbv);
      const combinedScale = clamp(Math.pow(distFluxRatio * dustFluxMul, 0.24), 0.42, 1.58);

      const refDiscR = drawLensR * (0.44 + 0.12 * tPulse);
      const targDiscR = clamp(refDiscR * combinedScale, 12, drawLensR * 0.96);

      // Subtle inclined astrometry frame behind split-mirror lens
      drawInclinedAstrometryRing(
        c2d,
        cx,
        cy,
        drawLensR * 1.24,
        drawLensR * 0.52,
        -0.18,
        this.palette.accentRgb,
        { backAlpha: 0.08 * openEase, frontAlpha: 0.18 * openEase, ticks: 8 }
      );

      // Dark optical comparator interior
      c2d.save();
      c2d.fillStyle = 'rgba(4, 9, 17, 0.84)';
      c2d.beginPath();
      c2d.arc(cx, cy, drawLensR, 0, Math.PI * 2);
      c2d.fill();
      c2d.restore();

      // LEFT HALF: Reference Standard Candle (intrinsic luminosity)
      c2d.save();
      c2d.beginPath();
      c2d.arc(cx, cy, Math.max(4, drawLensR - 1), Math.PI * 0.5, Math.PI * 1.5);
      c2d.closePath();
      c2d.clip?.();
      drawLimbDarkenedStar(c2d, cx, cy, refDiscR, tWave > 0.55 ? 'F' : 'G', 0.96 * openEase);
      drawOpticalStar(c2d, cx, cy, refDiscR * 0.42, {
        spectralClass: 'F',
        spikes: 0,
        alpha: 0.42 * openEase,
        vibeMode: this.palette.mode,
      });
      c2d.restore();

      // RIGHT HALF: Target Galaxy Cepheid reconstructed @ userDist & IR de-reddening
      c2d.save();
      c2d.beginPath();
      c2d.arc(cx, cy, Math.max(4, drawLensR - 1), -Math.PI * 0.5, Math.PI * 0.5);
      c2d.closePath();
      c2d.clip?.();

      const galScale = clamp(lerp(1.05, 0.34, this.userDist), 0.32, 1.1);
      const galCx = cx + 14 * galScale;
      drawSoftGalaxyHalo(c2d, galCx, cy, drawLensR * 0.86 * galScale, drawLensR * 0.42 * galScale, 0.35, '#9ecbff', 0.38 * openEase);
      drawSoftGalaxyHalo(c2d, galCx, cy, drawLensR * 0.46 * galScale, drawLensR * 0.24 * galScale, 0.35, '#ffe6bd', 0.42 * openEase);

      let rightClass: SpectralClass = tWave > 0.55 ? 'F' : 'G';
      if (deltaEbv > 0.08) rightClass = deltaEbv > 0.24 ? 'M' : 'K';
      else if (deltaEbv < -0.08) rightClass = deltaEbv < -0.24 ? 'O' : 'B';

      drawLimbDarkenedStar(c2d, cx, cy, targDiscR, rightClass, 0.96 * openEase);
      drawOpticalStar(c2d, cx, cy, targDiscR * 0.42, {
        spectralClass: rightClass,
        spikes: 0,
        alpha: 0.42 * openEase,
        vibeMode: this.palette.mode,
      });

      if (this.stage === 3 && deltaEbv > 0.03) {
        drawSoftDustPuff(c2d, cx + drawLensR * 0.25, cy, drawLensR * 0.92, '#4a2114', clamp(deltaEbv * 1.15, 0, 0.68));
      }
      c2d.restore();

      // Machined Zeiss split-prism bezel + degree ticks
      const synced = this.isMatchNow();
      const bezelCol = synced ? this.palette.lockHex : this.palette.accentHex;
      drawGlowStroke(
        c2d,
        (ctx) => {
          ctx.arc(cx, cy, drawLensR, 0, Math.PI * 2);
        },
        bezelCol,
        synced ? 2.2 : 1.5,
        { outerAlpha: (synced ? 0.28 : 0.16) * openEase, coreAlpha: openEase }
      );

      c2d.save();
      c2d.strokeStyle = 'rgba(220, 236, 250, 0.28)';
      c2d.globalAlpha = openEase;
      c2d.lineWidth = 1;
      c2d.beginPath();
      for (let t = 0; t < 12; t++) {
        const a = (t / 12) * Math.PI * 2;
        const inner = drawLensR - (t % 3 === 0 ? 5 : 3);
        c2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        c2d.lineTo(cx + Math.cos(a) * drawLensR, cy + Math.sin(a) * drawLensR);
      }
      c2d.stroke();

      c2d.strokeStyle = synced ? this.palette.lockHex : 'rgba(232, 244, 255, 0.58)';
      if (typeof c2d.setLineDash === 'function') c2d.setLineDash([4, 4]);
      c2d.lineWidth = 1.25;
      c2d.beginPath();
      c2d.moveTo(cx, cy - drawLensR - 7);
      c2d.lineTo(cx, cy + drawLensR + 7);
      c2d.stroke();
      if (typeof c2d.setLineDash === 'function') c2d.setLineDash([]);

      c2d.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      c2d.fillStyle = this.palette.secondaryHex;
      c2d.textAlign = 'right';
      c2d.fillText('REF CANDLE', cx - 10, cy - drawLensR - 8);
      c2d.textAlign = 'left';
      c2d.fillText(this.variantProfile.galaxyLabel, cx + 10, cy - drawLensR - 8);

      // Diegetic center-zero Photometric Balance Needle
      const tol = this.getActiveTol();
      const dustBad = this.stage === 3 && Math.abs(this.userRedden - this.targetRedden) > tol;
      const distBad = Math.abs(this.userDist - this.targetDist) > tol;
      const needleW = compact ? 92 : 124;
      const needleY = cy + drawLensR + (compact ? 11 : 14);
      const balanceFrac = clamp(Math.log2(clamp(combinedScale, 0.35, 2.8)) * 0.85, -1, 1);

      c2d.strokeStyle = 'rgba(200, 224, 248, 0.28)';
      c2d.lineWidth = 1;
      c2d.beginPath();
      c2d.moveTo(cx - needleW * 0.5, needleY);
      c2d.lineTo(cx + needleW * 0.5, needleY);
      c2d.moveTo(cx, needleY - 4);
      c2d.lineTo(cx, needleY + 4);
      c2d.stroke();

      let diagMsg = 'PHOTOMETRIC FLUSH';
      let diagCol = this.palette.lockHex;
      if (dustBad) {
        diagMsg = 'CHROMATIC EXCESS';
        diagCol = deltaEbv > 0 ? '#ff9875' : '#8ad4ff';
      } else if (distBad) {
        diagMsg = 'FLUX MISMATCH';
        diagCol = this.palette.accentHex;
      }

      c2d.fillStyle = diagCol;
      c2d.beginPath();
      c2d.arc(cx + balanceFrac * (needleW * 0.48), needleY, 3.3, 0, Math.PI * 2);
      c2d.fill();

      c2d.textAlign = 'center';
      c2d.fillStyle = diagCol;
      c2d.fillText(diagMsg, cx, needleY + 14);

      if (this.profile.showNumericDeltas && !compact) {
        const mu = 5 * Math.log10(dUser * 1e6) - 5;
        const ebv = this.ebvFrom01(this.userRedden);
        const read =
          this.stage === 3
            ? `μ = ${mu.toFixed(2)} mag · E(B-V) = ${ebv.toFixed(2)} · A_V = ${(ebv * R_V).toFixed(2)}`
            : `μ = m - M = ${mu.toFixed(2)} mag`;
        c2d.fillStyle = 'rgba(186, 224, 248, 0.72)';
        c2d.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        c2d.fillText(read, cx, needleY + 26);
      }
      c2d.restore();

      // Welded Cepheid Light-Curve Photometry Plot with left Y-axis Distance rail & right Y-axis IR rail
      this.drawPhotometricLightCurvePlot(c2d, lay, targ.freqHz, deltaEbv, openEase);
    } else {
      // Phase A: Large Zeiss Photometer Primary Scope + Wide Live Oscilloscope (cleanly separated on mobile!)
      const scopeR = compact ? 28 : 54;
      const scopeY = compact ? h * 0.56 : cy - 26;
      drawZeissBezel(c2d, cx, scopeY, scopeR, this.palette.accentHex, {
        alpha: 0.52,
        tickCount: 36,
        majorEvery: 9,
        innerRingOffset: 4,
      });
      const targetR = clamp(targ.baseRadius * (compact ? 0.52 : 0.85) * tPulse, 5, compact ? 11 : 18);
      drawOpticalStar(c2d, cx, scopeY, targetR, {
        spectralClass: tWave > 0.55 ? 'F' : 'K',
        spikes: 6,
        alpha: 0.84 + tWave * 0.16,
        vibeMode: this.palette.mode,
      });
      const labelY = compact ? h * 0.67 : cy + 42;
      c2d.save();
      c2d.font = `600 ${compact ? 9 : 10.5}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      c2d.fillStyle = this.palette.accentHex;
      c2d.textAlign = 'center';
      c2d.fillText(`UNKNOWN CEPHEID · ${this.variantProfile.galaxyLabel}`, cx, labelY);
      c2d.restore();
      const bigW = compact ? 220 : 340;
      const bigH = compact ? 26 : 46;
      this.drawSparkline(c2d, cx, labelY + (compact ? 8 : 14), targ.freqHz, 0, false, this.palette.accentHex, bigW, bigH);
      // Hover ghost overlay directly on unknown oscilloscope so matching feels optical!
      if (this.hoveredRefIdx !== null) {
        const hr = this.refs[this.hoveredRefIdx];
        if (hr) {
          c2d.save();
          c2d.strokeStyle = 'rgba(220, 240, 255, 0.45)';
          c2d.setLineDash([4, 4]);
          c2d.lineWidth = 1.4;
          c2d.beginPath();
          for (let i = 0; i <= 32; i++) {
            const u = i / 32;
            const v = evalCepheidWave((this.elapsedSec - (1 - u) * 1.45) * hr.freqHz + hr.phaseOffset, hr.isOvertone);
            const px = cx - bigW * 0.5 + u * bigW;
            const py = labelY + (compact ? 8 : 14) + bigH - v * bigH;
            if (i === 0) c2d.moveTo(px, py); else c2d.lineTo(px, py);
          }
          c2d.stroke();
          c2d.restore();
        }
      }
    }

    this.drawSharedOverlays(
      c2d,
      w,
      h,
      this.lockHoldSec > 0.02
        ? {
            cx,
            cy,
            radius: lensR + 10,
            progress01: this.lockHoldSec / this.lockHoldTargetSec,
          }
        : undefined
    );
  }

  protected solveCurrentStage(_stage: 1 | 2 | 3): void {
    this.selectedRefIdx = this.targetRefIdx;
    this.userDist = this.targetDist;
    this.userRedden = this.targetRedden;
  }

  protected override verifySolved(_stage: 1 | 2 | 3): boolean {
    return this.isMatchNow();
  }

  getFieldGuide(): InstrumentFieldGuide {
    return {
      title: this.title,
      physicalPrinciple:
        'Classical Cepheid variables obey Leavitt’s Period–Luminosity Law with sharp fast-rise sawtooth pulsations; matching apparent flux via 1/d² distance scaling & R_V=3.1 IR de-reddening calibrates extragalactic distances.',
      goalSummary:
        'Select the Reference Cepheid sharing the target’s asymmetric heartbeat cadence, then flush-match the Split-Mirror Comparator using Distance (Mpc) and IR De-Reddening.',
      controlsDesktop:
        'Click (or press 1–4) the matching Reference Cepheid above, then drag the light curve or left/right Y-axis rails (or Tab/Arrows/wheel).',
      controlsTouch:
        'Tap the matching Cepheid above, then slide the candidate light curve or Y-axis rails onto the Reference template.',
      warmthEffect:
        'Warm H% provides wider photometric lock margins and softer pulsation cues; Cold H% tightens megaparsec precision and reveals distance modulus μ.',
    };
  }
}
