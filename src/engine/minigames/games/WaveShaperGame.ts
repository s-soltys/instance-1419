import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';
import { getWaveLayout, drawOscilloscope, STEPS as WAVE_STEPS, type WaveParamKey } from './signal/oscilloscope';
import {
  circularDist01,
  circularLerp01,
  VARIANT_PROFILES,
  wrap01,
  type WaveVariantProfile,
} from './signal/waveProfiles';
import { WaveRibbon3DStage } from './signal/waveRibbon3DStage';
import { clamp, lerp } from '../tactilePhysics';
import type { CosmicPlateId, MinigameVariantSpec } from '../types';

const COPY = instrumentCopy('wave_shaper');

/**
 * WAV-01 — Carina Wave Tuner
 * Nondispersive Fourier waveform superposition matching across 4 curated nebular scenarios.
 * Zero per-frame ctx.filter, zero shadowBlur, zero per-frame polyline GC allocations.
 */
export class WaveShaperGame extends BaseCosmicMinigame {
  readonly id = 'wave_shaper';
  readonly title = 'CARINA WAVE TUNER';
  readonly subtitle = 'Harmonic Waveform Shaping';
  readonly instrumentCode = 'WAV-01';

  readonly platePool: readonly CosmicPlateId[] = ['carina', 'tarantula', 'rho_ophiuchi'];
  readonly variants: readonly MinigameVariantSpec[] = [
    { index: 0, id: 'wave_shaper_v1', label: 'Carina H-Alpha Cliff', plateId: 'carina', scenarioTag: 'h_alpha' },
    { index: 1, id: 'wave_shaper_v2', label: 'Tarantula O-III Ridge', plateId: 'tarantula', scenarioTag: 'o_iii' },
    { index: 2, id: 'wave_shaper_v3', label: 'Rho Ophiuchi Dust Echo', plateId: 'rho_ophiuchi', scenarioTag: 'dust_echo' },
    { index: 3, id: 'wave_shaper_v4', label: 'Deep Harmonic Cavity', plateId: 'carina', scenarioTag: 'cavity_beat' },
  ];

  private variantCfg: WaveVariantProfile = VARIANT_PROFILES[0];

  private userPhase = 0.2;
  private userFreq = 0.25;
  private userAmp = 0.64;
  private userHarm = 0;

  private targetPhase = 0.68;
  private targetFreq = 0.58;
  private targetAmp = 0.64;
  private targetHarm = 0;

  private activeDrag: 'wave' | WaveParamKey | null = null;
  private selectedStripIdx = -1; // -1 = direct arrows (L/R Phase, U/D Freq); >=0 = selected strip
  private dragStartX = 0;
  private dragStartY = 0;
  private dragStartPhase = 0;
  private dragStartFreq = 0;
  private lockedMask = 0;

  private readonly targetXY = new Float32Array((WAVE_STEPS + 1) * 2);
  private readonly userXY = new Float32Array((WAVE_STEPS + 1) * 2);

  private currentMatch = 0;
  private prevMatch01 = 0;
  private lastTickAt = 0;
  private shimmerCooldown = 0;
  private accSum = 0;
  private accCount = 0;
  private visualMode: 'classic' | '3d_hybrid' = 'classic';
  private stage3d: WaveRibbon3DStage | null = null;

  setVisualMode(mode: 'classic' | '3d_hybrid'): void {
    this.visualMode = mode;
    if (mode === '3d_hybrid' && this.ctx?.container) {
      if (!this.stage3d) this.stage3d = new WaveRibbon3DStage(this.ctx.container);
    } else if (this.stage3d) {
      this.stage3d.dispose();
      this.stage3d = null;
    }
  }

  protected override onDestroy(): void {
    this.stage3d?.dispose();
    this.stage3d = null;
  }

  protected override onMount(): void {
    this.lockHoldTargetSec = 0.95;
    this.variantCfg = VARIANT_PROFILES[this.iterationIndex % VARIANT_PROFILES.length];
    this.accSum = 0;
    this.accCount = 0;
    this.lastTickAt = 0;
    this.prevMatch01 = 0;
    this.selectedStripIdx = -1;
    if (this.visualMode === '3d_hybrid' && this.ctx?.container && !this.stage3d) {
      this.stage3d = new WaveRibbon3DStage(this.ctx.container);
    }
  }

  protected override onSetupStage(stage: 1 | 2 | 3 | 4, rng: () => number): void {
    this.activeDrag = null;
    this.lockedMask = 0;
    this.selectedStripIdx = -1;
    this.shimmerCooldown = 0;

    this.targetPhase = 0.16 + rng() * 0.68;
    this.targetFreq = 0.24 + rng() * 0.54;
    this.targetAmp = stage === 1 ? 0.64 : 0.34 + rng() * 0.48;
    this.targetHarm = stage < 3 ? 0 : 0.38 + rng() * 0.46;

    // Guarantee meaningful initial offset so no stage starts near-solved
    const phaseShift = 0.34 + rng() * 0.18;
    this.userPhase = wrap01(this.targetPhase + (rng() > 0.5 ? phaseShift : -phaseShift));
    this.userFreq = clamp(
      this.targetFreq > 0.5 ? this.targetFreq - (0.3 + rng() * 0.12) : this.targetFreq + (0.3 + rng() * 0.12),
      0.08,
      0.92
    );
    this.userAmp =
      stage === 1
        ? this.targetAmp
        : this.targetAmp > 0.56
        ? 0.22 + rng() * 0.12
        : 0.78 + rng() * 0.1;
    this.userHarm = stage < 3 ? 0 : this.targetHarm > 0.56 ? 0.12 : 0.88;

    this.currentMatch = this.computeMatch01();
    this.prevMatch01 = this.currentMatch;
  }

  /**
   * Nondispersive Fourier waveform evaluation.
   * `evalForScore = true` omits time-varying visual breath/wobble so match scoring never jitters.
   */
  private sampleWave(
    u: number,
    phase01: number,
    freq01: number,
    amp01: number,
    harm01: number,
    travelOffset: number,
    wobbleStrength: number,
    evalForScore: boolean
  ): number {
    const cfg = this.variantCfg;
    const cycles = lerp(cfg.freqRange[0], cfg.freqRange[1], freq01);
    const phi = wrap01(phase01) * Math.PI * 2 - Math.PI;
    const baseArg = u * Math.PI * 2 * cycles - travelOffset + phi;

    // Optional soft Gaussian wave-packet envelope for ridge/cavity variants
    let env = 1;
    if (cfg.envelopeDepth > 0) {
      const centered = (u - 0.5) * 2;
      env = 1 - cfg.envelopeDepth * centered * centered;
    }

    const breath = evalForScore ? 1 : 1 + 0.025 * Math.sin(this.elapsedSec * 1.7 + u * 2.1);
    const amp = lerp(0.28, 0.92, amp01) * env * breath;
    let val = amp * Math.sin(baseArg);

    if (this.stage >= 3 && harm01 > 0.001) {
      const hAmp = harm01 * 0.45 * env;
      // Nondispersive harmonic: baseArg * harmOrder keeps phase velocity identical to fundamental
      val += hAmp * Math.sin(baseArg * cfg.harmOrder + cfg.harmPhaseOffset);
    }

    if (!evalForScore && wobbleStrength > 0.005) {
      val +=
        wobbleStrength *
        (0.095 * Math.sin(u * 26 + this.elapsedSec * 9.2) +
          0.05 * Math.cos(u * 41 - this.elapsedSec * 12.6));
    }
    return clamp(val, -1.25, 1.25);
  }

  private getLockThreshold(): number {
    const base = this.stage === 1 ? 0.82 : this.stage === 2 ? 0.8 : 0.78;
    if (this.profile.vibe === 'warm') return base - 0.02;
    if (this.profile.vibe === 'cold') return base + 0.02;
    return base;
  }

  private getRmsTolerance(): number {
    // Warm H% = generous amber resonance margin; Cold H% = tighter surgical tolerance
    const vibeTol =
      this.profile.vibe === 'warm' ? 0.62 : this.profile.vibe === 'cold' ? 0.48 : 0.55;
    // Slight fidelity grace without inverting H%
    return vibeTol + (1 - this.ctx.state.opticalFidelity) * 0.03;
  }

  private computeMatch01(): number {
    const samples = 48;
    let errSq = 0;
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const yT = this.sampleWave(u, this.targetPhase, this.targetFreq, this.targetAmp, this.targetHarm, 0, 0, true);
      const yU = this.sampleWave(u, this.userPhase, this.userFreq, this.userAmp, this.userHarm, 0, 0, true);
      const d = yT - yU;
      errSq += d * d;
    }
    const rms = Math.sqrt(errSq / (samples + 1));
    return clamp(1 - rms / this.getRmsTolerance(), 0, 1);
  }

  private getStripKeys(): WaveParamKey[] {
    if (this.stage === 1) return ['phase', 'freq'];
    if (this.stage === 2) return ['phase', 'freq', 'amp'];
    return ['phase', 'freq', 'amp', 'harm'];
  }

  private isParamLocked(key: WaveParamKey): boolean {
    const mode = this.profile.vibe;
    if (key === 'phase') {
      const tol = mode === 'warm' ? 0.034 : mode === 'cold' ? 0.02 : 0.026;
      return circularDist01(this.userPhase, this.targetPhase) <= tol;
    }
    if (key === 'freq') {
      const tol = mode === 'warm' ? 0.038 : mode === 'cold' ? 0.022 : 0.03;
      return Math.abs(this.userFreq - this.targetFreq) <= tol;
    }
    if (key === 'amp') {
      const tol = mode === 'warm' ? 0.055 : mode === 'cold' ? 0.034 : 0.044;
      return Math.abs(this.userAmp - this.targetAmp) <= tol;
    }
    const tol = mode === 'warm' ? 0.065 : mode === 'cold' ? 0.04 : 0.052;
    return Math.abs(this.userHarm - this.targetHarm) <= tol;
  }

  private readonly getWaveLayout = getWaveLayout;

  private applyAxisValue(key: WaveParamKey, raw01: number): void {
    const magnetTol = 0.055 * this.profile.detentWellScale;
    const clamped = clamp(raw01, 0, 1);
    if (key === 'phase') {
      const d = circularDist01(clamped, this.targetPhase);
      this.userPhase = d < magnetTol ? circularLerp01(clamped, this.targetPhase, 0.45) : wrap01(clamped);
    } else if (key === 'freq') {
      this.userFreq = Math.abs(clamped - this.targetFreq) < magnetTol ? lerp(clamped, this.targetFreq, 0.42) : clamped;
    } else if (key === 'amp') {
      this.userAmp = Math.abs(clamped - this.targetAmp) < magnetTol ? lerp(clamped, this.targetAmp, 0.42) : clamped;
    } else if (key === 'harm') {
      this.userHarm = Math.abs(clamped - this.targetHarm) < magnetTol ? lerp(clamped, this.targetHarm, 0.42) : clamped;
    }
  }

  private applyFrameDrag(key: WaveParamKey, px: number, py: number): void {
    const layout = this.getWaveLayout(this.width, this.height);
    if (key === 'phase' || key === 'freq') {
      const raw = (px - layout.waveLeft) / Math.max(1, layout.waveW);
      this.applyAxisValue(key, raw);
    } else {
      const raw = 1 - (py - layout.frameTop - 9) / Math.max(1, layout.frameBottom - layout.frameTop - 18);
      this.applyAxisValue(key, raw);
    }
  }

  protected override onPointerDown(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;
    const { x: px, y: py } = ev;
    const layout = this.getWaveLayout(this.width, this.height);

    // 1. Top oscilloscope frame horizontal vernier rail (Wavenumber k)
    if (
      px >= layout.waveLeft - 8 &&
      px <= layout.waveRight + 8 &&
      Math.abs(py - layout.frameTop) <= 15
    ) {
      this.activeDrag = 'freq';
      this.selectedStripIdx = 1;
      this.applyFrameDrag('freq', px, py);
      haptic('vernierTick', 0.45);
      return;
    }

    // 2. Bottom oscilloscope frame horizontal vernier rail (Phase φ)
    if (
      px >= layout.waveLeft - 8 &&
      px <= layout.waveRight + 8 &&
      Math.abs(py - layout.frameBottom) <= 15
    ) {
      this.activeDrag = 'phase';
      this.selectedStripIdx = 0;
      this.applyFrameDrag('phase', px, py);
      haptic('vernierTick', 0.45);
      return;
    }

    // 3. Stage 2+ Left Y-axis vertical caliper rail (Flux Amplitude)
    if (
      this.stage >= 2 &&
      Math.abs(px - layout.frameLeft) <= 22 &&
      py >= layout.frameTop - 10 &&
      py <= layout.frameBottom + 10
    ) {
      this.activeDrag = 'amp';
      this.selectedStripIdx = 2;
      this.applyFrameDrag('amp', px, py);
      haptic('vernierTick', 0.45);
      return;
    }

    // 4. Stage 3 Right Y-axis vertical caliper rail (Harmonic Overtone)
    if (
      this.stage >= 3 &&
      Math.abs(px - layout.frameRight) <= 22 &&
      py >= layout.frameTop - 10 &&
      py <= layout.frameBottom + 10
    ) {
      this.activeDrag = 'harm';
      this.selectedStripIdx = 3;
      this.applyFrameDrag('harm', px, py);
      haptic('vernierTick', 0.45);
      return;
    }

    // 5. Direct wave aperture drag (X = Phase, Y = Wavenumber)
    if (px < layout.frameLeft || px > layout.frameRight || py < layout.frameTop || py > layout.frameBottom) return;
    this.activeDrag = 'wave';
    this.selectedStripIdx = -1;
    this.dragStartX = px;
    this.dragStartY = py;
    this.dragStartPhase = this.userPhase;
    this.dragStartFreq = this.userFreq;
  }

  protected override onPointerMove(ev: PointerLocalEvent): void {
    if (!this.activeDrag || this.stageClearTimer > 0) return;
    if (this.activeDrag !== 'wave') {
      this.applyFrameDrag(this.activeDrag, ev.x, ev.y);
      return;
    }

    const range = this.variantCfg.freqRange;
    const dx = (ev.x - this.dragStartX) * lerp(range[0], range[1], this.dragStartFreq)
      / this.getWaveLayout(this.width, this.height).waveW;
    const dy = (this.dragStartY - ev.y) / Math.max(130, ev.h * 0.4);
    const magnetTol = 0.055 * this.profile.detentWellScale;

    let nextPhase = wrap01(this.dragStartPhase - dx);
    if (circularDist01(nextPhase, this.targetPhase) < magnetTol) {
      nextPhase = circularLerp01(nextPhase, this.targetPhase, 0.38);
    }
    this.userPhase = nextPhase;

    let nextFreq = clamp(this.dragStartFreq + dy, 0, 1);
    if (Math.abs(nextFreq - this.targetFreq) < magnetTol) {
      nextFreq = lerp(nextFreq, this.targetFreq, 0.38);
    }
    this.userFreq = nextFreq;
  }

  protected override onPointerUp(): void {
    this.activeDrag = null;
  }

  protected override onWheel(deltaY: number): boolean {
    if (this.stageClearTimer > 0) return false;
    const keys = this.getStripKeys();
    const targetParam: WaveParamKey =
      this.selectedStripIdx >= 0 && this.selectedStripIdx < keys.length ? keys[this.selectedStripIdx] : 'freq';
    const delta = clamp(-deltaY * .00055, -.038, .038);
    if (targetParam === 'phase') {
      this.applyAxisValue('phase', wrap01(this.userPhase + delta));
    } else if (targetParam === 'freq') {
      this.applyAxisValue('freq', this.userFreq + delta);
    } else if (targetParam === 'amp') {
      this.applyAxisValue('amp', this.userAmp + delta);
    } else {
      this.applyAxisValue('harm', this.userHarm + delta);
    }
    return true;
  }

  protected override onKeyDown(e: KeyboardEvent): void {
    if (this.stageClearTimer > 0) return;
    const keys = this.getStripKeys();

    if (e.key === 'Tab') {
      e.preventDefault();
      const dir = e.shiftKey ? -1 : 1;
      this.selectedStripIdx = this.selectedStripIdx < 0
        ? dir < 0 ? keys.length - 1 : 0
        : (this.selectedStripIdx + dir + keys.length) % keys.length;
      haptic('vernierTick', 0.35);
      return;
    }
    if (e.key >= '1' && e.key <= '4') {
      const idx = Number(e.key) - 1;
      if (idx < keys.length) {
        this.selectedStripIdx = idx;
        haptic('vernierTick', 0.35);
      }
      return;
    }

    const step = e.shiftKey ? 0.005 : 0.025;
    const adjustParam = (param: WaveParamKey, delta: number) => {
      if (param === 'phase') this.userPhase = wrap01(this.userPhase + delta);
      else if (param === 'freq') this.userFreq = clamp(this.userFreq + delta, 0, 1);
      else if (param === 'amp') this.userAmp = clamp(this.userAmp + delta, 0, 1);
      else if (param === 'harm') this.userHarm = clamp(this.userHarm + delta, 0, 1);
    };

    if (this.selectedStripIdx >= 0 && this.selectedStripIdx < keys.length) {
      const param = keys[this.selectedStripIdx];
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        adjustParam(param, -step);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        adjustParam(param, step);
      }
      return;
    }

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      adjustParam('phase', -step);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      adjustParam('phase', step);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      adjustParam('freq', step);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      adjustParam('freq', -step);
    }
  }

  protected override onUpdate(dt: number): void {
    this.shimmerCooldown = Math.max(0, this.shimmerCooldown - dt);

    const match = this.computeMatch01();
    this.currentMatch = match;
    const mask = (this.isParamLocked('phase') ? 1 : 0) | (this.isParamLocked('freq') ? 2 : 0)
      | (this.stage > 1 && this.isParamLocked('amp') ? 4 : 0)
      | (this.stage > 2 && this.isParamLocked('harm') ? 8 : 0);
    if (mask & ~this.lockedMask) {
      this.ctx.audio?.playTumblerClick(.6, true);
      haptic('vernierTick', .6);
    }
    this.lockedMask = mask;
    // The four individual detents and whole-wave capture must agree. Settle
    // inside all wells to remove accumulated phase error across the aperture.
    if (mask === (1 << (this.stage + 1)) - 1 && match < this.getLockThreshold()) {
      this.userFreq = this.targetFreq;
      this.userPhase = this.targetPhase;
    }

    if (match > 0.76 && this.elapsedSec - this.lastTickAt > 0.16 && Math.abs(match - this.prevMatch01) > 0.012) {
      this.lastTickAt = this.elapsedSec;
      this.ctx.audio?.playProximityTick?.(match);
      haptic('proximityPulse', match * 0.55);
    }
    this.prevMatch01 = match;

    const beatHz = (1 - match) * 10.2;
    this.ctx.audio?.updateBeatSynth({
      beatHz,
      harmonicLock: match,
      warmth: this.profile.harmonicWarmthGain,
      strain: 0,
    });

    this.ctx.showcase?.applyInstrumentPatch({
      progress: (this.stage - 1 + match) / this.maxStages,
      dustPeel: match,
      jetResonance: match,
      humanity: this.ctx.state.humanity,
    });

    // Restrained spectral shimmer particles along the wave as resonance builds
    const layout = this.getWaveLayout(this.width, this.height);
    if (this.shimmerCooldown <= 0 && match > 0.55) {
      this.shimmerCooldown = 0.24;
      const u = (this.elapsedSec * 0.37) % 1;
      const y =
        layout.waveCy -
        this.sampleWave(u, this.userPhase, this.userFreq, this.userAmp, this.userHarm, this.elapsedSec * this.variantCfg.travelSpeed, 0, false) *
          layout.waveAmpPx;
      this.particles.emitSpectralShimmer(layout.waveLeft + u * layout.waveW, y, match, 1);
    }

    if (this.stageClearTimer > 0) return;

    const lockThreshold = this.getLockThreshold();
    if (match >= lockThreshold) {
      // Score the acquired signal. Looking at the instrument before tuning
      // used to lower accuracy, even for an otherwise perfect sweep.
      this.accSum += match * dt;
      this.accCount += dt;
      this.lockHoldSec += dt;
      if (this.lockHoldSec >= this.lockHoldTargetSec) {
        this.particles.emitPhotonSparks(this.width * 0.5, layout.waveCy, 5, 52, this.palette.lockHex);
        this.triggerStageClear(
          this.stage === this.maxStages ? 'HARMONIC SPECTRUM LOCKED' : `STAGE ${this.stage}/${this.maxStages} HARMONIC LOCKED`,
          this.stage === this.maxStages ? 0 : 0.42,
          this.width * 0.5,
          layout.waveCy
        );
      }
    } else {
      if (this.lockHoldSec > .22 && this.lockHoldSec - dt * 1.6 <= .22) this.mastery.recordMistake();
      this.lockHoldSec = Math.max(0, this.lockHoldSec - dt * 1.6);
    }
  }

  protected override onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const match = this.currentMatch;
    const overallClr = clamp((this.stage - 1) * 0.22 + match * 0.78, 0, 1);
    const layout = this.getWaveLayout(w, h);
    const { compact, waveLeft, waveW, waveCy, waveAmpPx } = layout;
    const travel = this.elapsedSec * this.variantCfg.travelSpeed;
    const fidelityJitter = this.profile.jitterAmplitude * 0.035;
    const wobble = clamp((1 - match) * .52 + fidelityJitter, 0, .6);
    const range = this.variantCfg.freqRange;
    const useHybrid3d = this.visualMode === '3d_hybrid' && Boolean(this.stage3d?.isReady());

    if (useHybrid3d && this.stage3d) {
      c2d.clearRect(0, 0, w, h);
      this.stage3d.render({
        width: w, height: h, elapsedSec: this.elapsedSec, travel, stage: this.stage,
        match, locked: match >= this.getLockThreshold(), warmth01: this.profile.warmth01, wobble,
        userCycles: lerp(range[0], range[1], this.userFreq),
        userPhi: wrap01(this.userPhase) * Math.PI * 2 - Math.PI,
        userAmp: this.userAmp, userHarm: this.userHarm,
        targetCycles: lerp(range[0], range[1], this.targetFreq),
        targetPhi: wrap01(this.targetPhase) * Math.PI * 2 - Math.PI,
        targetAmp: this.targetAmp, targetHarm: this.targetHarm,
        harmOrder: this.variantCfg.harmOrder,
        harmPhaseOffset: this.variantCfg.harmPhaseOffset,
        envelopeDepth: this.variantCfg.envelopeDepth,
        pointerX: this.pointerNormX, pointerY: this.pointerNormY,
      });
      this.particles.render(c2d, { parallaxX: this.pointerNormX, parallaxY: this.pointerNormY });
    } else {
      const reactivePulse = 0.012 * match * Math.sin(this.elapsedSec * 2.1);
      this.drawBackdropAndAmbient(c2d, w, h, {
        blurPx: lerp(11, 0, overallClr),
        alpha: lerp(0.54, 0.94, overallClr),
        brightness: lerp(0.68, 1.15, overallClr) + match * 0.05 * Math.sin(this.elapsedSec * 2.4),
        scale: lerp(1.08, 1.02, overallClr) + reactivePulse,
        tintAlpha: lerp(0.46, 0.18, overallClr),
        starOpacity: 0.72 + match * 0.26,
        reticleDuck: { cx: w * 0.5, cy: waveCy, r: waveAmpPx * 1.25 },
      });

      for (let i = 0; i <= WAVE_STEPS; i++) {
        const u = i / WAVE_STEPS;
        const x = waveLeft + u * waveW;
        const idx = i * 2;
        this.targetXY[idx] = x;
        this.targetXY[idx + 1] = waveCy - this.sampleWave(u, this.targetPhase, this.targetFreq, this.targetAmp, this.targetHarm, travel, 0, false) * waveAmpPx;
        this.userXY[idx] = x;
        this.userXY[idx + 1] = waveCy - this.sampleWave(u, this.userPhase, this.userFreq, this.userAmp, this.userHarm, travel, wobble, false) * waveAmpPx;
      }
    }

    const dPhi = Math.round(circularDist01(this.userPhase, this.targetPhase) * 360);
    const dNu = Math.abs(this.userFreq - this.targetFreq) * (range[1] - range[0]);
    drawOscilloscope(c2d, layout, {
      palette: this.palette, tag: this.variantCfg.lineLabel,
      delta: this.profile.showNumericDeltas ? `Δφ ${dPhi}° · Δk ${dNu.toFixed(2)}` : '',
      stage: this.stage, selected: this.selectedStripIdx, active: this.activeDrag,
      time: this.elapsedSec, lock: match >= this.getLockThreshold(), match,
      phase: this.userPhase, freq: this.userFreq, cycles: lerp(range[0], range[1], this.userFreq),
      amp: this.userAmp, harm: this.userHarm, order: this.variantCfg.harmOrder, lockedMask: this.lockedMask,
      hybrid3d: useHybrid3d,
    }, this.userXY, this.targetXY);

    this.drawSharedOverlays(
      c2d,
      w,
      h,
      this.lockHoldSec > 0.02
        ? {
            cx: w * 0.5,
            cy: waveCy,
            radius: compact ? 36 : 50,
            progress01: Math.min(1, this.lockHoldSec / this.lockHoldTargetSec),
            label: `LOCKING ${Math.min(100, Math.round((this.lockHoldSec / this.lockHoldTargetSec) * 100))}%`,
          }
        : undefined
    );
  }

  protected override getStageProgress01(): number {
    return clamp((this.stage - 1 + this.currentMatch) / this.maxStages, 0, 1);
  }

  protected override getPromptText(): string {
    if (this.lockHoldSec > 0.05) return COPY.lock;
    if (this.stage === 1) return COPY.s1;
    if (this.stage === 2) return COPY.s2;
    return COPY.s3;
  }

  protected override solveCurrentStage(_stage: 1 | 2 | 3 | 4): void {
    this.userPhase = this.targetPhase;
    this.userFreq = this.targetFreq;
    this.userAmp = this.targetAmp;
    this.userHarm = this.targetHarm;
    this.currentMatch = this.computeMatch01();
  }

  protected override verifySolved(): boolean {
    return this.currentMatch >= this.getLockThreshold();
  }

  protected override onAllStagesCleared(): void {
    const avgAcc = clamp(this.accCount > 0 ? this.accSum / this.accCount : 0.94, 0.74, 1.0);
    this.finishWithMastery({
      basePrecision01: avgAcc,
      proofFragmentSuffix: 'wave',
      dossierSnippet: fillCopy(COPY.dossier, { target: this.ctx.targetName }),
      telemetrySummary: `${this.activeVariant?.label ?? 'Wave'} · Match ${(avgAcc * 100).toFixed(0)}%`,
      physicalPrinciple: this.getFieldGuide().physicalPrinciple,
    });
  }
}
