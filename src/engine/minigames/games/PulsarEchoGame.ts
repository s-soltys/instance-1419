import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame } from '../core/BaseCosmicMinigame';
import { drawOpticalStar } from '../render/StarPSFAtlas';
import { drawPulsar, pulsarReadout, type StarKnot } from './signal/pulsar';
import { angleDiffRad, clamp, lerp, wrapAngleRad } from '../tactilePhysics';
import type { CosmicPlateId, InstrumentFieldGuide, MinigameVariantSpec, SpectralClass } from '../types';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';

const COPY = instrumentCopy('pulsar_echo');

interface PulsarVariantProfile {
  periodMs: number;
  bFieldText: string;
  tiltY: number;
  knotDriftRadSec: number;
  baseSpeedMul: number;
  stage3Glitch: 'phase_slip' | 'glitch_surge';
  coreSpectral: SpectralClass;
}

const VARIANT_PROFILES: readonly PulsarVariantProfile[] = [
  {
    periodMs: 33.4,
    bFieldText: '3.8×10¹² G',
    tiltY: 0.96,
    knotDriftRadSec: 0,
    baseSpeedMul: 1.0,
    stage3Glitch: 'phase_slip',
    coreSpectral: 'O',
  },
  {
    periodMs: 18.7,
    bFieldText: '1.2×10¹² G',
    tiltY: 0.8,
    knotDriftRadSec: 0.14,
    baseSpeedMul: 1.04,
    stage3Glitch: 'phase_slip',
    coreSpectral: 'B',
  },
  {
    periodMs: 1.56,
    bFieldText: '4.1×10⁸ G',
    tiltY: 0.74,
    knotDriftRadSec: 0.18,
    baseSpeedMul: 1.1,
    stage3Glitch: 'glitch_surge',
    coreSpectral: 'A',
  },
  {
    periodMs: 89.3,
    bFieldText: '3.4×10¹² G',
    tiltY: 0.86,
    knotDriftRadSec: 0.08,
    baseSpeedMul: 0.97,
    stage3Glitch: 'phase_slip',
    coreSpectral: 'O',
  },
];

/**
 * PLS-03 — Pulsar Beacon Timing
 * Spinning magnetized neutron star sweeping relativistic synchrotron beams across
 * 2.5D orbiting accretion star-knots with fair angular lead, heterodyne crust-glitch
 * telegraphs, aligned beam/hitbox geometry, and zero per-frame gradients/shadowBlur.
 */
export class PulsarEchoGame extends BaseCosmicMinigame {
  readonly id = 'pulsar_echo';
  readonly title = 'PULSAR BEACON TIMING';
  readonly subtitle = 'Synchrotron Ring & Jet Sync';
  readonly instrumentCode = 'PLS-03';

  readonly platePool: readonly CosmicPlateId[] = ['crab', 'cas_a', 'hudf'];
  readonly variants: readonly MinigameVariantSpec[] = [
    { index: 0, id: 'pulsar_echo_v1', label: 'Crab Synchrotron Core', plateId: 'crab', scenarioTag: 'crab_sync' },
    { index: 1, id: 'pulsar_echo_v2', label: 'Cas A Remnant Spin', plateId: 'cas_a', scenarioTag: 'cas_a_remnant' },
    { index: 2, id: 'pulsar_echo_v3', label: 'Millisecond Drift', plateId: 'hudf', scenarioTag: 'msp_drift' },
    { index: 3, id: 'pulsar_echo_v4', label: 'Glitch Recovery Sweep', plateId: 'crab', scenarioTag: 'glitch_sweep' },
  ];

  private variantCfg: PulsarVariantProfile = VARIANT_PROFILES[0];
  private knots: StarKnot[] = [];
  private activeKnotIdx = 0;
  private catches = 0;
  private catchesNeeded = 3;
  private beamAngle = -Math.PI * 0.85;
  private sweepDir: 1 | -1 = 1;
  private reversalTelegraph = 0;
  private surgeTimer = 0;
  private lastCatchAt = -10;
  private lastPhaseErrMs = 0;
  private perfectBannerTimer = 0;
  private perfectBannerText = '';
  private wrongTapCount = 0;
  private lastMiss = -10;
  private lastMeridianHalf = 0;

  // Pre-seeded accretion dust orbital phases (zero per-frame allocs)
  private readonly dustAngles = new Float32Array(20);
  private readonly dustShells = new Float32Array(20);
  private readonly dustSpeeds = new Float32Array(20);

  protected override onMount(): void {
    this.variantCfg = VARIANT_PROFILES[this.iterationIndex % VARIANT_PROFILES.length];
    this.wrongTapCount = 0;
    const rng = this.stageRng(1, 'dust');
    for (let i = 0; i < this.dustAngles.length; i++) {
      this.dustAngles[i] = rng() * Math.PI * 2;
      this.dustShells[i] = 0.64 + rng() * 0.34;
      this.dustSpeeds[i] = 0.25 + rng() * 0.35;
    }
  }

  protected override onSetupStage(stage: 1 | 2 | 3, rng: () => number): void {
    this.catches = 0;
    this.catchesNeeded = stage === 1 ? 3 : stage === 2 ? 4 : 5;
    this.sweepDir = 1;
    this.reversalTelegraph = 0;
    this.surgeTimer = 0;
    this.lastMiss = -10;
    this.perfectBannerTimer = 0;
    this.lastCatchAt = -10;

    const knotCount = stage === 1 ? 4 : stage === 2 ? 5 : 6;
    const basePitches = [261.6, 329.6, 392.0, 440.0, 523.3, 659.3];
    const spectrals: SpectralClass[] = ['B', 'A', 'F', 'G', 'K', 'O'];
    const span = (Math.PI * 2) / knotCount;
    const baseRot = rng() * 0.65;

    this.knots = [];
    for (let i = 0; i < knotCount; i++) {
      this.knots.push({
        idx: i,
        angle: wrapAngleRad(-Math.PI * 0.5 + baseRot + i * span),
        orbitFrac: i % 2 === 0 ? 0.92 : 0.78,
        pitchHz: basePitches[i % basePitches.length],
        spectral: spectrals[i % spectrals.length],
        catchFlash: 0,
        wrongFlash: 0,
      });
    }

    this.activeKnotIdx = Math.floor(rng() * knotCount);
    const targetKnot = this.knots[this.activeKnotIdx];
    // Guaranteed fair ~1.25s lead-in before first sweep crosses active knot
    this.beamAngle = wrapAngleRad(targetKnot.angle - 1.35 * this.sweepDir);
    this.lastMeridianHalf = Math.floor(this.beamAngle / Math.PI);
  }

  private getCatchToleranceRad(): number {
    if (this.profile.vibe === 'warm') return 0.3;
    if (this.profile.vibe === 'cold') return 0.22;
    return 0.26;
  }

  private getBeamClosestDiff(knot: StarKnot): number {
    const d1 = Math.abs(angleDiffRad(this.beamAngle, knot.angle));
    if (this.stage === 1) return d1;
    const d2 = Math.abs(angleDiffRad(this.beamAngle + Math.PI, knot.angle));
    return Math.min(d1, d2);
  }

  private isBeamOnKnot(knot: StarKnot): boolean {
    return this.getBeamClosestDiff(knot) <= this.getCatchToleranceRad();
  }

  private forwardLeadRad(beamAng: number, knotAng: number, dir: 1 | -1): number {
    const raw = (knotAng - beamAng) * dir;
    return ((raw % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  }

  /**
   * Selects the next star-knot with a guaranteed fair anticipation window [0.85, 2.55] rad
   * ahead of the nearest sweeping beam in the given travel direction.
   */
  private pickNextTarget(expectedDir: 1 | -1): void {
    const n = this.knots.length;
    if (n <= 1) return;

    let bestIdx = (this.activeKnotIdx + 1) % n;
    let bestScore = Infinity;
    const idealLead = 1.55;

    for (let i = 0; i < n; i++) {
      if (i === this.activeKnotIdx) continue;
      const k = this.knots[i];
      let lead = this.forwardLeadRad(this.beamAngle, k.angle, expectedDir);
      if (this.stage >= 2) {
        const leadOpp = this.forwardLeadRad(this.beamAngle + Math.PI, k.angle, expectedDir);
        lead = Math.min(lead, leadOpp);
      }
      // Penalize anything too close (< 0.85 rad) or too far (> 2.65 rad)
      let score = Math.abs(lead - idealLead);
      if (lead < 0.85) score += 5 + (0.85 - lead) * 4;
      if (lead > 2.65) score += 2 + (lead - 2.65);
      if (score < bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }
    this.activeKnotIdx = bestIdx;
  }

  private getGeometry(w: number, h: number) {
    // Clamped radius on 844x390 so outer knots + shrinking timing halo stay safely within [54px, h-62px]
    const orbitRx = Math.min(w * 0.27, this.compact ? h * 0.285 : h * 0.35);
    const orbitRy = orbitRx * this.variantCfg.tiltY;
    return {
      cx: w * 0.5,
      cy: this.compact ? h * 0.48 : h * 0.5,
      orbitRx,
      orbitRy,
    };
  }

  private knotScreenPos(knot: StarKnot, cx: number, cy: number, orbitRx: number, orbitRy: number) {
    return {
      x: cx + Math.cos(knot.angle) * orbitRx * knot.orbitFrac,
      y: cy + Math.sin(knot.angle) * orbitRy * knot.orbitFrac,
    };
  }

  private triggerCapture(): void {
    if (this.completed || this.stageClearTimer > 0) return;
    // 180ms post-catch debounce prevents accidental double-tap penalties
    if (this.elapsedSec - this.lastCatchAt < 0.18) return;

    const target = this.knots[this.activeKnotIdx];
    if (!target) return;

    const { cx, cy, orbitRx, orbitRy } = this.getGeometry(this.width, this.height);
    const kPos = this.knotScreenPos(target, cx, cy, orbitRx, orbitRy);
    const diff = this.getBeamClosestDiff(target);

    if (diff <= this.getCatchToleranceRad()) {
      target.catchFlash = 1;
      this.catches += 1;
      this.lastCatchAt = this.elapsedSec;
      this.lastMiss = -10;

      const phaseErrMs = Math.round((diff / (Math.PI * 2)) * this.variantCfg.periodMs * 10) / 10;
      this.lastPhaseErrMs = phaseErrMs;
      const isPerfect = diff <= 0.088;

      if (isPerfect) {
        this.perfectBannerTimer = 0.85;
        this.perfectBannerText = this.profile.showNumericDeltas
          ? `PHASE LOCK · ±${phaseErrMs.toFixed(1)} ms`
          : 'PHASE LOCK';
      }

      const pan = clamp(Math.cos(target.angle) * 0.72, -0.8, 0.8);
      this.ctx.audio?.playStereoSonarEcho(pan, 0.14, isPerfect ? target.pitchHz * 1.12 : target.pitchHz);
      this.ctx.audio?.playTumblerClick(isPerfect ? 0.98 : 0.82, true);
      haptic('vernierTick', isPerfect ? 0.92 : 0.78);

      this.particles.emitLockCausticRing(kPos.x, kPos.y, isPerfect ? 20 : 15, this.palette.lockHex);
      this.particles.emitPhotonSparks(kPos.x, kPos.y, isPerfect ? 6 : 4, 42, this.palette.lockHex);
      this.particles.emitLockCausticRing(cx, cy, orbitRx * 0.25, this.palette.lockHex);

      // Stage 3 telegraphed heterodyne phase-slip or crust-glitch surge
      let nextDir: 1 | -1 = this.sweepDir;
      if (this.stage === 3 && this.catches % 2 === 0 && this.catches < this.catchesNeeded) {
        this.reversalTelegraph = 0.85;
        this.ctx.audio?.playSolenoidClack(true);
        if (this.variantCfg.stage3Glitch === 'phase_slip') {
          nextDir = this.sweepDir === 1 ? -1 : 1;
        }
      }

      if (this.catches >= this.catchesNeeded) {
        this.triggerStageClear(
          this.stage === 3 ? 'RELATIVISTIC JETS SYNCHRONIZED' : `BEACON BANK ${this.stage}/${this.maxStages} CAUGHT`,
          0.62,
          cx,
          cy
        );
      } else {
        this.pickNextTarget(nextDir);
        this.emitHud(true);
      }
    } else {
      target.wrongFlash = 1;
      this.wrongTapCount += 1;
      this.mastery.recordMistake();
      this.particles.emitLockCausticRing(kPos.x, kPos.y, 14, '#ff8652');
      this.ctx.audio?.playSolenoidClack(false);
      haptic('rejectThud', 0.62);
      this.lastMiss = this.elapsedSec;
      this.emitHud(true);
    }
  }

  protected override onPointerDown(): void {
    this.triggerCapture();
  }

  protected override onKeyDown(e: KeyboardEvent): void {
    if ((e.code === 'Space' || e.key === 'Enter') && !e.repeat) {
      e.preventDefault();
      this.triggerCapture();
    }
  }

  protected override onUpdate(dt: number): void {
    this.perfectBannerTimer = Math.max(0, this.perfectBannerTimer - dt);
    this.surgeTimer = Math.max(0, this.surgeTimer - dt);

    if (this.reversalTelegraph > 0) {
      this.reversalTelegraph -= dt;
      if (this.reversalTelegraph <= 0) {
        this.reversalTelegraph = 0;
        if (this.variantCfg.stage3Glitch === 'phase_slip') {
          this.sweepDir = this.sweepDir === 1 ? -1 : 1;
        } else {
          this.surgeTimer = 1.65;
        }
      }
    }

    const stageSpeed = this.stage === 1 ? 1.08 : this.stage === 2 ? 1.24 : 1.42;
    const baseSpeed = stageSpeed * this.variantCfg.baseSpeedMul;
    const speedFactor = this.reversalTelegraph > 0 ? 0.28 : this.surgeTimer > 0 ? 1.32 : 1.0;

    if (this.stageClearTimer <= 0) {
      this.beamAngle += dt * baseSpeed * speedFactor * this.sweepDir;
      // Subtle meridian rhythmic heartbeat tick every half-turn
      const curHalf = Math.floor(this.beamAngle / Math.PI);
      if (curHalf !== this.lastMeridianHalf) {
        this.lastMeridianHalf = curHalf;
        this.ctx.audio?.playProximityTick?.(0.32);
      }

      // Optional gentle prograde orbital drift of accretion knots in Stages 2–3
      if (this.stage >= 2 && this.variantCfg.knotDriftRadSec > 0) {
        const drift = this.variantCfg.knotDriftRadSec * dt;
        for (let i = 0; i < this.knots.length; i++) {
          this.knots[i].angle = wrapAngleRad(this.knots[i].angle + drift);
        }
      }
    }

    for (let i = 0; i < this.dustAngles.length; i++) {
      this.dustAngles[i] += dt * this.dustSpeeds[i] * this.sweepDir;
    }

    for (let i = 0; i < this.knots.length; i++) {
      this.knots[i].catchFlash = Math.max(0, this.knots[i].catchFlash - dt * 2.0);
      this.knots[i].wrongFlash = Math.max(0, this.knots[i].wrongFlash - dt * 2.1);
    }

    const total = this.getStageProgress01();
    this.ctx.showcase?.applyInstrumentPatch({
      progress: total,
      jetResonance: clamp(total + (this.perfectBannerTimer > 0 ? 0.25 : 0), 0, 1),
      humanity: this.ctx.state.humanity,
    });
  }

  protected override onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const overall = this.getStageProgress01();
    const { cx, cy, orbitRx, orbitRy } = this.getGeometry(w, h);

    this.drawBackdropAndAmbient(c2d, w, h, {
      blurPx: lerp(5, 0, overall),
      alpha: lerp(.5, .76, overall),
      brightness: lerp(0.84, 1.12, overall),
      scale: 1.03,
      tintAlpha: 0.36,
      starOpacity: 0.84,
      reticleDuck: { cx, cy, r: orbitRx * 1.05 },
    });

    const activeTarget = this.knots[this.activeKnotIdx];
    // Subtle orbiting accretion dust specks (zero gradients!)
    for (let i = 0; i < this.dustAngles.length; i++) {
      const a = this.dustAngles[i];
      const sh = this.dustShells[i];
      const dx = cx + Math.cos(a) * orbitRx * sh;
      const dy = cy + Math.sin(a) * orbitRy * sh;
      const frontBoost = Math.sin(a) > 0 ? 0.42 : 0.2;
      drawOpticalStar(c2d, dx, dy, 1.4, {
        spectralClass: i % 3 === 0 ? 'B' : 'G',
        spikes: 0,
        alpha: frontBoost,
        vibeMode: this.palette.mode,
      });
    }
    this.opticalDetail?.(c2d, this.elapsedSec, cx, cy, orbitRx, orbitRy, this.beamAngle, [this.sweepDir]);
    if (this.stage >= 2) this.opticalDetail?.(c2d, this.elapsedSec, cx, cy, orbitRx, orbitRy, this.beamAngle + Math.PI, [this.sweepDir]);
    drawPulsar(c2d, {
      cx, cy, orbitRx, orbitRy, palette: this.palette,
      angle: this.beamAngle, dir: this.sweepDir, twin: this.stage >= 2,
      warning: this.reversalTelegraph, surge: this.surgeTimer, core: this.variantCfg.coreSpectral,
      catches: this.catches, needed: this.catchesNeeded, time: this.elapsedSec,
      target: this.stageClearTimer > 0 ? null : activeTarget,
      diff: this.getBeamClosestDiff(activeTarget), tolerance: this.getCatchToleranceRad(), knots: this.knots,
    });
    const readoutY = this.compact ? 58 : 78;
    pulsarReadout(c2d, w * .06, readoutY,
      `P ${this.variantCfg.periodMs} ms · B ${this.variantCfg.bFieldText}`, this.palette.secondaryHex, this.compact);
    if (this.reversalTelegraph > 0) {
      pulsarReadout(c2d, w * .06, readoutY + 22,
        this.variantCfg.stage3Glitch === 'phase_slip' ? '⇄ PHASE SLIP' : '↠ SURGE', '#ffbc8c', this.compact);
    } else if (this.perfectBannerTimer > 0) {
      pulsarReadout(c2d, w * .06, readoutY + 22, this.perfectBannerText, this.palette.lockHex, this.compact);
    }
    this.drawSharedOverlays(c2d, w, h);
  }

  protected override getStageProgress01(): number {
    return clamp((this.stage - 1 + this.catches / Math.max(1, this.catchesNeeded)) / 3, 0, 1);
  }

  protected override getPromptText(): string {
    if (this.elapsedSec - this.lastMiss < .7 && !this.isBeamOnKnot(this.knots[this.activeKnotIdx])) return COPY.wait;
    const vars = { done: this.catches, n: this.catchesNeeded };
    if (this.stage === 1) return fillCopy(COPY.catch, vars);
    if (this.stage === 2) return fillCopy(COPY.catchTwin, vars);
    return fillCopy(this.variantCfg.stage3Glitch === 'phase_slip' ? COPY.slip : COPY.surge, vars);
  }

  protected override solveCurrentStage(_stage: 1 | 2 | 3): void {
    const target = this.knots[this.activeKnotIdx];
    if (target) {
      this.beamAngle = target.angle;
    }
    this.catches = this.catchesNeeded;
  }

  protected override verifySolved(): boolean {
    return this.catches >= this.catchesNeeded;
  }

  protected override onAllStagesCleared(): void {
    const acc = clamp(1 - this.wrongTapCount * 0.055, 0.54, 1.0);
    const phaseNote = this.lastPhaseErrMs > 0 ? ` · Δt ±${this.lastPhaseErrMs.toFixed(1)}ms` : '';
    this.finishWithMastery({
      basePrecision01: acc,
      proofFragmentSuffix: 'pulsar',
      dossierSnippet: fillCopy(COPY.dossier, { period: this.variantCfg.periodMs, target: this.ctx.targetName }),
      telemetrySummary: `${this.activeVariant?.label ?? 'Pulsar'} · ${this.wrongTapCount} misses${phaseNote}`,
      physicalPrinciple: COPY.principle,
      thresholds: { maxCleanMistakes: 3, mistakePenalty: 0.06 },
    });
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
