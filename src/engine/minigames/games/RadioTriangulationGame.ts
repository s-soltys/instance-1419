import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { radioArray, type RadioDish, type GhostDecoy } from './signal/radioArray';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';
import { uiCopy } from '../../../content';
const COPY = instrumentCopy('radio_triangulation');
import { angleDiffRad, clamp, lerp, SpringActuator, wrapAngleRad } from '../tactilePhysics';
import type {
  CosmicPlateId,
  InstrumentHint,
  MinigameVariantSpec,
} from '../types';

interface RadioScenarioConfig {
  bandLabel: string;
  freqGhz: number;
  baselineKm: number;
  stage1Ghosts: 1 | 2;
  stage3DishCount: 3 | 4;
  linearDrift: boolean;
  doubleTapPing: boolean;
  pingPeriodSec: number;
  ionosphericShimmer: boolean;
}

const TRI_PLATES: readonly [CosmicPlateId, CosmicPlateId, CosmicPlateId] = [
  'stephans_quintet',
  'cartwheel',
  'whirlpool',
];

const TRI_VARIANTS: readonly MinigameVariantSpec[] = [
  { index: 0, id: 'radio_triangulation_v1', label: 'Quintet Shock Front', plateId: 'stephans_quintet' },
  { index: 1, id: 'radio_triangulation_v2', label: 'Cartwheel Core Fix', plateId: 'cartwheel' },
  { index: 2, id: 'radio_triangulation_v3', label: 'M51 Spiral Maser', plateId: 'whirlpool' },
  { index: 3, id: 'radio_triangulation_v4', label: 'Antipodal Drift Beacon', plateId: 'stephans_quintet' },
];

const SCENARIOS: readonly RadioScenarioConfig[] = [
  {
    bandLabel: '1.4 GHz HI',
    freqGhz: 1.4,
    baselineKm: 4200,
    stage1Ghosts: 1,
    stage3DishCount: 3,
    linearDrift: false,
    doubleTapPing: false,
    pingPeriodSec: 1.8,
    ionosphericShimmer: false,
  },
  {
    bandLabel: '8.4 GHz X-BAND',
    freqGhz: 8.4,
    baselineKm: 6800,
    stage1Ghosts: 2,
    stage3DishCount: 3,
    linearDrift: false,
    doubleTapPing: false,
    pingPeriodSec: 1.65,
    ionosphericShimmer: true,
  },
  {
    bandLabel: '22 GHz H₂O MASER',
    freqGhz: 22,
    baselineKm: 8400,
    stage1Ghosts: 1,
    stage3DishCount: 3,
    linearDrift: true,
    doubleTapPing: true,
    pingPeriodSec: 1.45,
    ionosphericShimmer: false,
  },
  {
    bandLabel: '230 GHz VLBI',
    freqGhz: 230,
    baselineKm: 11200,
    stage1Ghosts: 1,
    stage3DishCount: 4,
    linearDrift: false,
    doubleTapPing: false,
    pingPeriodSec: 1.75,
    ionosphericShimmer: true,
  },
];

/**
 * TRI-10 — Radio Dish Array (VLBI Interferometry)
 * Converge perimeter parabolic dishes across long baselines to reject multipath ghost echoes
 * and lock drifting radio beacons, illuminating VLBI baseline chords & synchrotron contours.
 */
export class RadioTriangulationGame extends BaseCosmicMinigame {
  readonly id = 'radio_triangulation';
  readonly title = 'RADIO DISH ARRAY';
  readonly subtitle = 'Interferometric Triangulation';
  readonly instrumentCode = 'TRI-10';
  readonly platePool = TRI_PLATES;
  readonly variants = TRI_VARIANTS;

  private scenario: RadioScenarioConfig = SCENARIOS[0];
  private dishes: RadioDish[] = [];
  private sourceBase = { sx: 0.14, sy: -0.12 };
  private driftAxisAngle = 0.6;
  private ghosts: GhostDecoy[] = [];

  private activeDishId: number | null = null;
  private selectedDishId = 0;
  private cachedAvgClose = 0;
  private lastTickAt = -10;
  private lastSparkAt = -10;

  protected override onMount(): void {
    this.scenario = SCENARIOS[this.iterationIndex % SCENARIOS.length];
    this.lockHoldTargetSec = 0.95;
  }

  protected onSetupStage(stage: 1 | 2 | 3, rng: () => number): void {
    this.scenario = SCENARIOS[this.iterationIndex % SCENARIOS.length];
    this.activeDishId = null;
    this.selectedDishId = 0;

    // Keep source safely within <= 0.36 unit radius so angular drift speed never spikes near a rim dish
    const srcAng = rng() * Math.PI * 2;
    const srcR = 0.12 + rng() * 0.22;
    this.sourceBase = {
      sx: Math.cos(srcAng) * srcR,
      sy: Math.sin(srcAng) * srcR,
    };
    this.driftAxisAngle = rng() * Math.PI * 2;

    // Stage 2's moving beacon also needs the fainter echo named in the guide.
    this.ghosts = [];
    {
      const gAng1 = srcAng + Math.PI + (rng() - 0.5) * 0.55;
      const gR1 = stage === 1 ? .24 + rng() * .16 : .49 + rng() * .1;
      this.ghosts.push({
        sx: Math.cos(gAng1) * gR1,
        sy: Math.sin(gAng1) * gR1,
        rejected: false,
        rejectFlash: 0,
        illuminatedCount: 0,
      });
      if (stage === 1 && this.scenario.stage1Ghosts === 2) {
        const gAng2 = srcAng + (rng() > 0.5 ? 1 : -1) * (Math.PI * 0.58);
        const gR2 = 0.26 + rng() * 0.14;
        this.ghosts.push({
          sx: Math.cos(gAng2) * gR2,
          sy: Math.sin(gAng2) * gR2,
          rejected: false,
          rejectFlash: 0,
          illuminatedCount: 0,
        });
      }
    }

    // Guaranteed well-spaced perimeter baselines (min angular separation >= 58 deg)
    const baseRot = rng() * Math.PI * 2;
    let rimSlots: number[];
    if (stage === 1) {
      rimSlots = [baseRot, baseRot + 1.55 + rng() * 0.65];
    } else if (stage === 3 && this.scenario.stage3DishCount === 4) {
      rimSlots = [
        baseRot,
        baseRot + Math.PI * 0.5 + (rng() - 0.5) * 0.26,
        baseRot + Math.PI + (rng() - 0.5) * 0.26,
        baseRot + Math.PI * 1.5 + (rng() - 0.5) * 0.26,
      ];
    } else {
      rimSlots = [
        baseRot,
        baseRot + 2.0 + rng() * 0.35,
        baseRot + 4.12 + rng() * 0.38,
      ];
    }

    this.dishes = rimSlots.map((rimAng, id) => {
      const inward = wrapAngleRad(rimAng + Math.PI);
      const trueAim = Math.atan2(this.sourceBase.sy - Math.sin(rimAng), this.sourceBase.sx - Math.cos(rimAng));
      const offset = (id % 2 === 0 ? 1 : -1) * (0.48 + rng() * 0.16);
      const aim = this.clampAimInward(rimAng, trueAim + offset);
      const resolved = Number.isFinite(aim) ? aim : inward;
      return {
        id,
        rimAngle: rimAng,
        aimAngle: resolved,
        aimSpring: new SpringActuator(resolved),
        wasLocked: false,
        servoEngaged: false,
        closeness: 0,
      };
    });

    this.refreshDishMetrics();
  }

  private clampAimInward(rimAngle: number, rawAim: number): number {
    const inward = wrapAngleRad(rimAngle + Math.PI);
    const delta = clamp(angleDiffRad(rawAim, inward), -1.18, 1.18);
    return wrapAngleRad(inward + delta);
  }

  private getGeometry(w: number, h: number) {
    const compact = h < 450;
    const radius = compact
      ? Math.min(w * 0.28, h * 0.265)
      : Math.min(w * 0.32, h * 0.335);
    return {
      cx: w * 0.5,
      cy: compact ? h * 0.485 : h * 0.485,
      radius,
      compact,
    };
  }

  private getCurrentSourceUnit(): { sx: number; sy: number } {
    if (this.stage === 1) return this.sourceBase;
    const speed = this.stage === 2 ? 0.15 : 0.18;
    if (this.scenario.linearDrift) {
      // Smooth ballistic back-and-forth proper-motion corridor across sky circle
      const sweep = Math.sin(this.elapsedSec * speed * 1.15) * 0.24;
      return {
        sx: clamp(this.sourceBase.sx * 0.5 + Math.cos(this.driftAxisAngle) * sweep, -0.4, 0.4),
        sy: clamp(this.sourceBase.sy * 0.5 + Math.sin(this.driftAxisAngle) * sweep, -0.4, 0.4),
      };
    }
    return {
      sx: clamp(this.sourceBase.sx * 0.72 + Math.sin(this.elapsedSec * speed) * 0.14, -0.4, 0.4),
      sy: clamp(this.sourceBase.sy * 0.72 + Math.cos(this.elapsedSec * speed * 0.82) * 0.13, -0.4, 0.4),
    };
  }

  private getBaseToleranceRad(): number {
    const stageTol = this.stage === 1 ? 0.165 : this.stage === 2 ? 0.145 : 0.14;
    return stageTol * (this.palette.mode === 'warm' ? 1.14 : this.palette.mode === 'cold' ? 0.88 : 1.0);
  }

  private getTrueAimForDish(dish: RadioDish, src: { sx: number; sy: number }): number {
    return Math.atan2(src.sy - Math.sin(dish.rimAngle), src.sx - Math.cos(dish.rimAngle));
  }

  private refreshDishMetrics(): boolean {
    const src = this.getCurrentSourceUnit();
    const baseTol = this.getBaseToleranceRad();
    let sumClose = 0;
    let allLocked = this.dishes.length > 0;

    for (let i = 0; i < this.dishes.length; i++) {
      const d = this.dishes[i];
      const trueAim = this.getTrueAimForDish(d, src);
      const err = Math.abs(angleDiffRad(d.aimSpring.value, trueAim));
      // 1.45x lock hysteresis prevents unfair Cold-mode plate-spinning while aiming other dishes!
      const effectiveTol = d.wasLocked ? baseTol * 1.45 : baseTol;
      const locked = err <= effectiveTol;
      if (!d.wasLocked && locked && this.stageClearTimer <= 0) {
        this.ctx.audio?.playTumblerClick(.67, true);
        haptic('vernierTick', .6);
      }
      d.wasLocked = locked;
      d.closeness = clamp(1 - err / (baseTol * 3.4), 0, 1);
      sumClose += d.closeness;
      if (!locked) allLocked = false;
    }

    this.cachedAvgClose = this.dishes.length > 0 ? sumClose / this.dishes.length : 0;

    // Interactive Stage 1 multipath ghost cross-check
    for (let gIdx = 0; gIdx < this.ghosts.length; gIdx++) {
      const g = this.ghosts[gIdx];
      let hits = 0;
      for (let i = 0; i < this.dishes.length; i++) {
        const d = this.dishes[i];
        const ghostAim = Math.atan2(g.sy - Math.sin(d.rimAngle), g.sx - Math.cos(d.rimAngle));
        if (Math.abs(angleDiffRad(d.aimSpring.value, ghostAim)) <= 0.18) {
          hits++;
        }
      }
      if (hits >= 2 && !allLocked && !g.rejected) {
        g.rejected = true;
        g.rejectFlash = 1;
        const { cx, cy, radius } = this.getGeometry(this.width, this.height);
        this.particles.emitPhotonSparks(
          cx + g.sx * radius,
          cy + g.sy * radius,
          6,
          28,
          '#ffb86c'
        );
        this.ctx.audio?.playSolenoidClack(false);
        haptic('rejectThud', 0.55);
      }
      g.illuminatedCount = hits;
    }

    return allLocked;
  }

  private aimDishToward(dish: RadioDish, px: number, py: number, cx: number, cy: number, radius: number): void {
    const dxPx = cx + Math.cos(dish.rimAngle) * radius;
    const dyPx = cy + Math.sin(dish.rimAngle) * radius;
    if (Math.hypot(px - dxPx, py - dyPx) < 10) return;

    let nextAim = this.clampAimInward(dish.rimAngle, Math.atan2(py - dyPx, px - dxPx));
    const src = this.getCurrentSourceUnit();
    const trueAim = this.getTrueAimForDish(dish, src);
    const diff = angleDiffRad(trueAim, nextAim);
    const magnetRad = 0.075 * this.profile.detentWellScale;
    if (Math.abs(diff) < magnetRad) {
      nextAim = this.clampAimInward(dish.rimAngle, nextAim + diff * 0.42);
    }
    dish.aimAngle = nextAim;
  }

  protected override onPointerDown(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0 || this.dishes.length === 0) return;
    const { x: px, y: py } = ev;
    const { cx, cy, radius } = this.getGeometry(this.width, this.height);

    // 1. Direct rim-dish grab (generous 48px touch radius)
    let picked: RadioDish | null = null;
    let bestRimDist = Infinity;
    for (let i = 0; i < this.dishes.length; i++) {
      const d = this.dishes[i];
      const dx = cx + Math.cos(d.rimAngle) * radius;
      const dy = cy + Math.sin(d.rimAngle) * radius;
      const dist = Math.hypot(px - dx, py - dy);
      if (dist <= 48 && dist < bestRimDist) {
        bestRimDist = dist;
        picked = d;
      }
    }

    // 2. Beam-ray grab inside sky circle (clicking near a beam steers THAT dish without yanking opposite dishes!)
    if (!picked) {
      const beamLen = radius * 1.85;
      let bestRayDist = Infinity;
      for (let i = 0; i < this.dishes.length; i++) {
        const d = this.dishes[i];
        const dx = cx + Math.cos(d.rimAngle) * radius;
        const dy = cy + Math.sin(d.rimAngle) * radius;
        const ux = Math.cos(d.aimSpring.value);
        const uy = Math.sin(d.aimSpring.value);
        const proj = clamp((px - dx) * ux + (py - dy) * uy, 24, beamLen);
        const perp = Math.hypot(px - (dx + ux * proj), py - (dy + uy * proj));
        if (perp < 36 && perp < bestRayDist) {
          bestRayDist = perp;
          picked = d;
        }
      }
    }

    // 3. Fallback: nearest rim dish
    if (!picked) {
      let bestDist = Infinity;
      for (let i = 0; i < this.dishes.length; i++) {
        const d = this.dishes[i];
        const dx = cx + Math.cos(d.rimAngle) * radius;
        const dy = cy + Math.sin(d.rimAngle) * radius;
        const dist = Math.hypot(px - dx, py - dy);
        if (dist < bestDist) {
          bestDist = dist;
          picked = d;
        }
      }
    }

    if (!picked) return;
    this.activeDishId = picked.id;
    this.selectedDishId = picked.id;
    // Grabbing a receiver must not throw it off target until the drag begins.
    if (bestRimDist > 48) this.aimDishToward(picked, px, py, cx, cy, radius);
    this.canvas.style.cursor = 'grabbing';
    haptic('vernierTick', 0.45);
  }

  protected override onPointerMove(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;
    if (this.activeDishId === null) {
      const { cx, cy, radius } = this.getGeometry(this.width, this.height);
      const near = this.dishes.some(d => Math.hypot(
        ev.x - cx - Math.cos(d.rimAngle) * radius, ev.y - cy - Math.sin(d.rimAngle) * radius
      ) <= 48);
      this.canvas.style.cursor = near ? 'grab' : 'default';
      return;
    }
    const dish = this.dishes[this.activeDishId];
    if (!dish) return;
    const { cx, cy, radius } = this.getGeometry(this.width, this.height);
    this.aimDishToward(dish, ev.x, ev.y, cx, cy, radius);
  }

  protected override onPointerUp(): void {
    this.activeDishId = null;
    this.canvas.style.cursor = 'default';
  }

  protected override onKeyDown(e: KeyboardEvent): void {
    if (this.stageClearTimer > 0 || this.dishes.length === 0) return;
    const dish = this.dishes[this.selectedDishId] ?? this.dishes[0];
    const step = e.shiftKey ? 0.09 : 0.045;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      dish.aimAngle = this.clampAimInward(dish.rimAngle, dish.aimAngle - step);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      dish.aimAngle = this.clampAimInward(dish.rimAngle, dish.aimAngle + step);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      this.selectedDishId = (this.selectedDishId + (e.shiftKey ? -1 : 1) + this.dishes.length) % this.dishes.length;
      this.ctx.audio?.playTumblerClick(0.55, false);
    } else if (Number(e.key) >= 1 && Number(e.key) <= this.dishes.length) {
      this.selectedDishId = Number(e.key) - 1;
      this.ctx.audio?.playTumblerClick(0.55, false);
    }
  }

  protected onUpdate(dt: number): void {
    for (let i = 0; i < this.ghosts.length; i++) {
      this.ghosts[i].rejectFlash = Math.max(0, this.ghosts[i].rejectFlash - dt * 1.4);
    }

    // Gentle servo phase-lead on already-locked dishes during Stage 2/3 drift while user steers another dish
    if (this.stage >= 2 && this.stageClearTimer <= 0) {
      const src = this.getCurrentSourceUnit();
      for (let i = 0; i < this.dishes.length; i++) {
        const d = this.dishes[i];
        if (d.wasLocked && d.id !== this.activeDishId) {
          d.servoEngaged = true;
          const trueAim = this.getTrueAimForDish(d, src);
          const diff = angleDiffRad(trueAim, d.aimAngle);
          const maxStep = dt * 0.032;
          d.aimAngle = this.clampAimInward(d.rimAngle, d.aimAngle + clamp(diff, -maxStep, maxStep));
        } else {
          d.servoEngaged = false;
        }
      }
    } else {
      for (let i = 0; i < this.dishes.length; i++) {
        this.dishes[i].servoEngaged = false;
      }
    }

    for (let i = 0; i < this.dishes.length; i++) {
      const d = this.dishes[i];
      d.aimSpring.target = d.aimAngle;
      d.aimSpring.step(dt, { stiffness: 165, damping: 22, wrapAngle: true });
    }

    const allLocked = this.refreshDishMetrics();

    this.ctx.audio?.updateBeatSynth({
      beatHz: (1 - this.cachedAvgClose) * 7.0,
      harmonicLock: this.cachedAvgClose,
      warmth: this.profile.harmonicWarmthGain,
      strain: 0,
    });

    if (this.cachedAvgClose > 0.7 && this.elapsedSec - this.lastTickAt > 0.26) {
      this.lastTickAt = this.elapsedSec;
      this.ctx.audio?.playProximityTick?.(this.cachedAvgClose);
    }

    if (this.cachedAvgClose > 0.78 && this.elapsedSec - this.lastSparkAt > 0.34) {
      this.lastSparkAt = this.elapsedSec;
      const { cx, cy, radius } = this.getGeometry(this.width, this.height);
      const src = this.getCurrentSourceUnit();
      this.particles.emitPhotonSparks(cx + src.sx * radius, cy + src.sy * radius, 2, 34, this.palette.lockHex);
    }

    if (this.stageClearTimer > 0) return;

    if (allLocked) {
      this.lockHoldSec += dt;
      if (this.lockHoldSec >= this.lockHoldTargetSec) {
        const { cx, cy, radius } = this.getGeometry(this.width, this.height);
        const src = this.getCurrentSourceUnit();
        this.triggerStageClear(
          `VLBI SOURCE ${this.stage}/${this.maxStages} TRIANGULATED`,
          this.stage < 3 ? 0.58 : 0.42,
          cx + src.sx * radius,
          cy + src.sy * radius
        );
      }
    } else {
      this.lockHoldSec = Math.max(0, this.lockHoldSec - dt * 1.5);
    }
  }

  private evalPingStrength(): { boost: number; ringFrac: number } {

    const frac = (this.elapsedSec / this.scenario.pingPeriodSec) % 1;
    if (this.stage === 3 && this.scenario.doubleTapPing) {
      const p1 = Math.pow(Math.max(0, 1 - frac * 2.4), 2.2);
      const frac2 = (frac + 0.72) % 1;
      const p2 = Math.pow(Math.max(0, 1 - frac2 * 2.8), 2.2) * 0.75;
      return { boost: Math.max(p1, p2) * 0.7, ringFrac: frac };
    }
    return { boost: Math.pow(1 - frac, 2.2) * 0.65, ringFrac: frac };
  }

  protected onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const { cx, cy, radius, compact } = this.getGeometry(w, h);
    const src = this.getCurrentSourceUnit();
    const srcX = cx + src.sx * radius;
    const srcY = cy + src.sy * radius;
    this.drawBackdropAndAmbient(c2d, w, h, {
      blurPx: 5,
      alpha: 0.44,
      brightness: 0.76,
      tintAlpha: 0.48,
      reticleDuck: { cx, cy, r: radius * 0.78 },
    });
    if (this.opticalDetail) {
      const axes = [cx, cy, this.evalPingStrength().ringFrac];
      for (const dish of this.dishes) axes.push(dish.rimAngle, dish.aimAngle);
      this.opticalDetail(c2d, this.elapsedSec, srcX, srcY, radius, this.driftAxisAngle, this.cachedAvgClose, axes);
    }
    radioArray(c2d, {
      cx, cy, radius, compact, srcX, srcY, dishes: this.dishes, ghosts: this.ghosts, palette: this.palette,
      selected: this.selectedDishId, active: this.activeDishId, time: this.elapsedSec,
      shimmer: this.scenario.ionosphericShimmer, axis: this.driftAxisAngle, ...this.evalPingStrength(),
    });
    // Subtle top VLBI telemetry tag — keep clean gap above rim dish!
    c2d.save();
    c2d.font = `600 ${compact ? 9 : 11}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c2d.fillStyle = 'rgba(204, 224, 244, 0.78)';
    c2d.textAlign = 'left';
    const freqHz = this.scenario.freqGhz * 1e9;
    const baselineM = this.scenario.baselineKm * 1000;
    const diffLimitMas = (299792458 / (freqHz * baselineM)) * 206264806;
    const synthMas = diffLimitMas / lerp(0.15, 1.0, this.cachedAvgClose);
    const thetaStr =
      synthMas >= 10 ? synthMas.toFixed(1) : synthMas >= 1 ? synthMas.toFixed(2) : synthMas.toFixed(3);
    const infoLine = this.profile.showNumericDeltas
      ? `${this.scenario.bandLabel} · B=${this.scenario.baselineKm} km · θ=${thetaStr} mas · CORR ${Math.round(this.cachedAvgClose * 100)}%`
      : `${this.scenario.bandLabel} · VLBI CORRELATION ${Math.round(this.cachedAvgClose * 100)}%`;
    c2d.fillText(infoLine, w * .06, compact ? 48 : 76);
    c2d.restore();
    this.drawSharedOverlays(
      c2d,
      w,
      h,
      this.lockHoldSec > 0.02
        ? {
            cx: srcX,
            cy: srcY,
            radius: 26,
            progress01: this.lockHoldSec / this.lockHoldTargetSec,
            label: `CORRELATED ${Math.round((this.lockHoldSec / this.lockHoldTargetSec) * 100)}%`,
          }
        : undefined
    );
  }
  protected getStageProgress01(): number {
    return clamp((this.stage - 1 + this.cachedAvgClose) / 3, 0, 1);
  }

  protected getPromptText(): string {
    if (this.stage === 1) return COPY.s1;
    if (this.stage === 2) return COPY.s2;
    return this.dishes.length === 4 ? uiCopy.instrumentHints.radio.crossBeams : COPY.s3;
  }

  protected solveCurrentStage(stage: 1 | 2 | 3): void {
    void stage;
    const src = this.getCurrentSourceUnit();
    for (let i = 0; i < this.dishes.length; i++) {
      const d = this.dishes[i];
      d.aimAngle = this.clampAimInward(d.rimAngle, this.getTrueAimForDish(d, src));
      d.aimSpring.snap(d.aimAngle);
    }
    this.refreshDishMetrics();
  }

  protected override verifySolved(_stage: 1 | 2 | 3): boolean {
    return this.refreshDishMetrics();
  }

  protected onAllStagesCleared(): void {
    this.finishWithMastery({
      proofFragmentSuffix: 'triangulation',
      dossierSnippet: fillCopy(COPY.dossier, { target: this.ctx.targetName }),
      telemetrySummary: `VLBI Convergence · ${this.scenario.baselineKm} km · ${this.elapsedSec.toFixed(1)}s`,
      physicalPrinciple: this.getFieldGuide().physicalPrinciple,
    });
  }

  getHints(stage: number): readonly InstrumentHint[] {
    const h = uiCopy.instrumentHints.radio;
    return [{ afterSec: 20, text: h.crossBeams, applies: () => this.cachedAvgClose < 0.85 }, { afterSec: 36, text: h.ghostHint, applies: () => stage >= 1 && this.ghosts.some((g) => !g.rejected) }];
  }
}
