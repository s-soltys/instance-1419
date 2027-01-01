import { bracketStar, paintPass, placeStar, travel } from './imaging/parallax';
import { drawParallaxVariantFx } from './horizon/horizonVisualFx';
import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';
import { drawGlowStroke } from '../render/OpticalDrawUtils';
const COPY = instrumentCopy('parallax_depth');
import { drawOpticalStar } from '../render/StarPSFAtlas';
import { clamp } from '../tactilePhysics';
import type {
  CosmicPlateId,
  HudActionButtonSpec,
  MinigameVariantSpec,
  SpectralClass,
} from '../types';

const TRAIL_LEN = 15;
const TRAIL_SAMPLE_INTERVAL = 0.036;
const ARC_START_ANG = Math.PI * 0.84;
const ARC_END_ANG = Math.PI * 0.16;
const ARC_SPAN_RAD = ARC_START_ANG - ARC_END_ANG;

interface ParallaxStar {
  id: number;
  baseNx: number;
  baseNy: number;
  layer: 'near' | 'mid' | 'deep' | 'rogue';
  isTarget: boolean;
  found: boolean;
  rejectFlash: number;
  // Decoupled visual brightness/color (real astrophysics: distant supergiants can outshine near M-dwarfs!)
  apparentRadius: number;
  spectralClass: SpectralClass;
  parallaxMas: number; // Real milliarcseconds (d_pc = 1000 / p_mas)
  properMotionArcsecYr: number;
  // True 2D oblique linear proper motion state for rogue stars
  rogueOffNx: number;
  rogueOffNy: number;
  rogueVx: number;
  rogueVy: number;
  // FPS-independent ring buffer trail (zero Frame-1 streak!)
  trailX: Float32Array;
  trailY: Float32Array;
  trailHead: number;
  trailInitialized: boolean;
}

interface ParallaxVariantProfile {
  elliptical2D: boolean;
  stage3RogueCount: number;
  maxShiftFrac: number;
  surveyLabel: string;
}

const PARALLAX_VARIANTS: readonly MinigameVariantSpec[] = [
  { index: 0, id: 'parallax_depth_v1', label: 'Tarantula Cluster Depth', plateId: 'tarantula' },
  { index: 1, id: 'parallax_depth_v2', label: 'Rho Oph 390ly Foreground', plateId: 'rho_ophiuchi' },
  { index: 2, id: 'parallax_depth_v3', label: 'Horsehead Silhouette Plane', plateId: 'horsehead' },
  { index: 3, id: 'parallax_depth_v4', label: 'Rogue Proper-Motion Sweep', plateId: 'tarantula' },
];

const VARIANT_PROFILES: readonly ParallaxVariantProfile[] = [
  { elliptical2D: false, stage3RogueCount: 1, maxShiftFrac: 0.135, surveyLabel: 'EQUATORIAL ±1 AU' },
  { elliptical2D: true, stage3RogueCount: 1, maxShiftFrac: 0.115, surveyLabel: 'ECLIPTIC 2D ORBIT' },
  { elliptical2D: false, stage3RogueCount: 1, maxShiftFrac: 0.13, surveyLabel: 'HYADES DEPTH PLANE' },
  { elliptical2D: false, stage3RogueCount: 2, maxShiftFrac: 0.135, surveyLabel: 'SOL+10ly PROPER MOTION' },
];

const ALL_SPECTRAL: readonly SpectralClass[] = ['O', 'B', 'A', 'F', 'G', 'K', 'M'];

/**
 * PRX-21 — Orbital Parallax Depth Sorter
 * Rock the ±1.0 AU orbital baseline (1D equatorial OR 2D ecliptic parallactic ellipses) to
 * discriminate NEAR, MID, and DEEP layers purely by angular parallax amplitude (d_pc = 1/p_arcsec) —
 * with apparent size/color realistically decoupled from distance, uniform neutral velocity trails
 * backed by an FPS-independent ring buffer, true 2D oblique linear proper motion for rogue stars,
 * and layered 3D sky parallax across backdrop, ambient stars, and 3D showcase!
 */
export class ParallaxDepthGame extends BaseCosmicMinigame {
  readonly id = 'parallax_depth';
  readonly title = 'ORBITAL PARALLAX DEPTH';
  readonly subtitle = 'Baseline Depth-Layer Sorting';
  readonly instrumentCode = 'PRX-21';
  readonly platePool: readonly CosmicPlateId[] = ['tarantula', 'rho_ophiuchi', 'horsehead'];
  readonly variants = PARALLAX_VARIANTS;

  private variantProfile: ParallaxVariantProfile = VARIANT_PROFILES[0];
  private baseline01 = 0.5;
  private autoRock = true;
  private autoPhase = 0;
  private dragMode: 'arc' | 'sky' | null = null;
  private hoverArc = false;
  private dragStartBaseline = 0.5;
  private dragStartX = 0;

  private stars: ParallaxStar[] = [];
  private trailSampleAccum = 0;
  private wrongTapCount = 0;
  private keyboardStar: ParallaxStar | null = null;
  private hoveredStar: ParallaxStar | null = null;

  protected onMount(): void {
    this.variantProfile = VARIANT_PROFILES[this.iterationIndex % VARIANT_PROFILES.length];
    this.wrongTapCount = 0;
  }

  private getAutoRockSpeed(): number {
    if (this.profile.vibe === 'warm') return 1.05;
    if (this.profile.vibe === 'cold') return 1.38;
    return 1.22;
  }

  protected onSetupStage(stage: 1 | 2 | 3, rng: () => number): void {
    this.baseline01 = 0.5;
    this.autoRock = true;
    this.autoPhase = this.variantProfile.elliptical2D ? Math.PI : 0;
    this.dragMode = null;
    this.hoverArc = false;
    if (this.canvas?.style) this.canvas.style.cursor = 'default';
    this.trailSampleAccum = 0;
    this.stars = [];
    this.keyboardStar = this.hoveredStar = null;

    const specs: Array<{ layer: ParallaxStar['layer']; isTarget: boolean }> = [];
    if (stage === 1) {
      for (let i = 0; i < 3; i++) specs.push({ layer: 'near', isTarget: true });
      for (let i = 0; i < 7; i++) specs.push({ layer: 'deep', isTarget: false });
    } else if (stage === 2) {
      for (let i = 0; i < 3; i++) specs.push({ layer: 'mid', isTarget: true });
      for (let i = 0; i < 4; i++) specs.push({ layer: 'near', isTarget: false });
      for (let i = 0; i < 6; i++) specs.push({ layer: 'deep', isTarget: false });
    } else {
      const rogues = this.variantProfile.stage3RogueCount;
      for (let i = 0; i < rogues; i++) specs.push({ layer: 'rogue', isTarget: true });
      for (let i = 0; i < 3 - rogues; i++) specs.push({ layer: 'mid', isTarget: false });
      for (let i = 0; i < 4; i++) specs.push({ layer: 'near', isTarget: false });
      for (let i = 0; i < 6; i++) specs.push({ layer: 'deep', isTarget: false });
    }

    for (let i = 0; i < specs.length; i++) {
      const sp = specs[i];
      const { baseNx, baseNy } = placeStar(this.stars, sp.layer, this.variantProfile.maxShiftFrac,
        this.variantProfile.elliptical2D, rng);

      // Decouple apparent brightness & color from distance!
      const apparentRadius = 5.0 + rng() * 3.8;
      const spectralClass = ALL_SPECTRAL[Math.floor(rng() * ALL_SPECTRAL.length)];

      // Physical parallax angle p (mas) -> distance d (pc) = 1000 / p_mas
      const parallaxMas =
        sp.layer === 'near'
          ? 125 + rng() * 110
          : sp.layer === 'mid'
          ? 44 + rng() * 18
          : sp.layer === 'rogue'
          ? 38 + rng() * 16
          : 2.2 + rng() * 4.5;

      // True 2D oblique linear proper motion vector for rogue stars (NEVER horizontal sine!)
      const signX = rng() > 0.5 ? 1 : -1;
      const signY = rng() > 0.5 ? 1 : -1;
      const pmAng = (0.42 + rng() * 0.42) * signY; // 24°..48° oblique inclination!
      const pmSpeed = 0.16 + rng() * 0.04; // aperture radii per second

      this.stars.push({
        id: i,
        baseNx,
        baseNy,
        layer: sp.layer,
        isTarget: sp.isTarget,
        found: false,
        rejectFlash: 0,
        apparentRadius,
        spectralClass,
        parallaxMas,
        properMotionArcsecYr: sp.layer === 'rogue' ? 8.6 + rng() * 3.6 : 0.04 + rng() * 0.12,
        rogueOffNx: 0,
        rogueOffNy: 0,
        rogueVx: Math.cos(pmAng) * pmSpeed * signX,
        rogueVy: Math.sin(pmAng) * pmSpeed,
        trailX: new Float32Array(TRAIL_LEN),
        trailY: new Float32Array(TRAIL_LEN),
        trailHead: 0,
        trailInitialized: false,
      });
    }
    // Keyboard traversal follows vertical order, never target status.
    this.stars.sort((a, b) => a.baseNy - b.baseNy);
  }

  onHelperAction(actionId: string): void {
    if (actionId === 'toggle_autorock' && !this.completed && this.stageClearTimer <= 0) {
      this.toggleAutoRock();
    }
  }

  protected getHelperActionSpec(): HudActionButtonSpec {
    const keyTag = this.compact ? '' : ' [SPACE]';
    return {
      id: 'toggle_autorock',
      label: this.autoRock ? `PAUSE ORBIT ROCK${keyTag}` : `AUTO-ROCK ORBIT${keyTag}`,
      active: this.autoRock,
    };
  }

  private toggleAutoRock(): void {
    this.autoRock = !this.autoRock;
    if (this.autoRock) {
      if (this.variantProfile.elliptical2D) this.autoPhase = this.baseline01 * Math.PI * 2;
      else {
        const angle = Math.asin((this.baseline01 - 0.5) * 2);
        this.autoPhase = Math.cos(this.autoPhase) < 0 ? Math.PI - angle : angle;
      }
    }
    this.ctx.audio?.playSolenoidClack(false);
    haptic('vernierTick', 0.45);
    this.emitHud(true);
  }

  /**
   * Computes current orbital baseline vector (bx, by) in [-1, +1]:
   * - 1D equatorial: horizontal swing bx ∈ [-1, 1], by = 0
   * - 2D ecliptic (Variant 2): full orbital ellipse bx = sin(θ), by = 0.45 * cos(θ)
   */
  private getBaselineVector(): { bx: number; by: number } {
    if (this.variantProfile.elliptical2D) {
      const theta = (this.baseline01 - 0.5) * Math.PI * 2;
      return { bx: Math.sin(theta), by: Math.cos(theta) * 0.45 };
    }
    return { bx: (this.baseline01 - 0.5) * 2, by: 0 };
  }

  private getStarScreenPos(s: ParallaxStar, w: number, h: number): { x: number; y: number } {
    const { bx, by } = this.getBaselineVector();
    const {cx, cy, apR} = this.getApertureLayout(w, h);
    const amplitude = travel(s.layer, this.variantProfile.maxShiftFrac);
    return {
      x: cx + (s.baseNx + s.rogueOffNx + amplitude * bx) * apR,
      y: cy + (s.baseNy + s.rogueOffNy + amplitude * by) * apR,
    };
  }

  private resetStarTrail(s: ParallaxStar, x: number, y: number): void {
    for (let k = 0; k < TRAIL_LEN; k++) {
      s.trailX[k] = x;
      s.trailY[k] = y;
    }
    s.trailHead = 0;
    s.trailInitialized = true;
  }

  protected onResize(): void {
    // Re-sync ring-buffer trail positions on resize so no fake streaks shoot across screen
    for (let i = 0; i < this.stars.length; i++) {
      this.stars[i].trailInitialized = false;
    }
  }

  private getApertureLayout(w = this.width, h = this.height) {
    const compact = h < 450;
    const cx = w * 0.5;
    const cy = compact ? h * 0.465 : h * 0.48;
    const apR = Math.min(w * 0.4, compact ? h * 0.295 : h * 0.335);
    return { compact, cx, cy, apR };
  }

  private baselineToArcAngle(val01: number): number {
    return ARC_START_ANG - clamp(val01, 0, 1) * ARC_SPAN_RAD;
  }

  private arcAngleToBaseline(px: number, py: number, cx: number, cy: number): number {
    let ang = Math.atan2(py - cy, px - cx);
    if (ang < 0) {
      ang = px < cx ? Math.PI : 0;
    }
    return clamp((ARC_START_ANG - clamp(ang, ARC_END_ANG, ARC_START_ANG)) / ARC_SPAN_RAD, 0, 1);
  }

  private isOrbitalArcHit(px: number, py: number, lay: ReturnType<ParallaxDepthGame['getApertureLayout']>): boolean {
    const pipAng = this.baselineToArcAngle(this.baseline01);
    const pipX = lay.cx + Math.cos(pipAng) * lay.apR;
    const pipY = lay.cy + Math.sin(pipAng) * lay.apR;
    if (Math.hypot(px - pipX, py - pipY) <= 30) return true;
    const dist = Math.hypot(px - lay.cx, py - lay.cy);
    const ang = Math.atan2(py - lay.cy, px - lay.cx);
    return Math.abs(dist - lay.apR) <= 26 && ang >= ARC_END_ANG - 0.14 && ang <= ARC_START_ANG + 0.14;
  }

  private pickStar(ev: PointerLocalEvent): ParallaxStar | null {
    const pickR = ev.pointerType === 'touch' ? 28 : 18;
    let bestStar: ParallaxStar | null = null;
    let bestDist = pickR;

    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      if (s.found) continue;
      const pos = this.getStarScreenPos(s, this.width, this.height);
      const d = Math.hypot(ev.x - pos.x, ev.y - pos.y);
      if (d < bestDist) {
        bestDist = d;
        bestStar = s;
      }
    }

    return bestStar;
  }

  private tagStar(bestStar: ParallaxStar): void {
    const pos = this.getStarScreenPos(bestStar, this.width, this.height);
    if (bestStar.isTarget) {
      bestStar.found = true;
      haptic('phaseSnapLock', 0.9);
      this.ctx.audio?.playTumblerClick(0.92, true);
      this.particles.emitPhotonSparks(pos.x, pos.y, 4, 30, this.palette.lockHex);
      this.particles.emitLockCausticRing(pos.x, pos.y, 14, this.palette.lockHex);
      const targs = this.stars.filter((item) => item.isTarget);
      if (targs.every((item) => item.found)) {
        this.triggerStageClear(`PARALLAX DEPTH ${this.stage}/${this.maxStages} SORTED`, 0.62, pos.x, pos.y);
      } else {
        this.emitHud(true);
      }
    } else {
      bestStar.rejectFlash = 1.0;
      this.wrongTapCount++;
      this.mastery.recordMistake();
      haptic('rejectThud', 0.65);
      this.ctx.audio?.playSolenoidClack(false);
    }
  }

  protected onPointerDown(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;
    this.keyboardStar = null;
    const bestStar = this.pickStar(ev);
    if (bestStar) return this.tagStar(bestStar);
    const lay = this.getApertureLayout(ev.w, ev.h);
    if (this.isOrbitalArcHit(ev.x, ev.y, lay)) {
      this.autoRock = false;
      this.dragMode = 'arc';
      this.hoverArc = true;
      if (this.canvas?.style) this.canvas.style.cursor = 'grabbing';
      this.baseline01 = this.arcAngleToBaseline(ev.x, ev.y, lay.cx, lay.cy);
      haptic('vernierTick', 0.4);
      this.emitHud(true);
      return;
    }

    // Direct sky drag scrubs orbital baseline smoothly
    this.autoRock = false;
    this.dragMode = 'sky';
    if (this.canvas?.style) this.canvas.style.cursor = 'grabbing';
    this.dragStartBaseline = this.baseline01;
    this.dragStartX = ev.x;
    this.emitHud(true);
  }

  protected onPointerMove(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;

    const lay = this.getApertureLayout(ev.w, ev.h);
    if (!this.dragMode) {
      this.keyboardStar = null;
      this.hoveredStar = this.pickStar(ev);
      this.hoverArc = this.isOrbitalArcHit(ev.x, ev.y, lay);
      if (this.canvas?.style) this.canvas.style.cursor = this.hoveredStar ? 'pointer' : this.hoverArc ? 'grab' : 'default';
      return;
    }

    if (this.dragMode === 'arc') {
      this.baseline01 = this.arcAngleToBaseline(ev.x, ev.y, lay.cx, lay.cy);
    } else if (this.dragMode === 'sky') {
      const delta = (ev.x - this.dragStartX) / Math.max(120, this.width * 0.48);
      if (this.variantProfile.elliptical2D) {
        const wrapped = (this.dragStartBaseline + delta) % 1;
        this.baseline01 = wrapped < 0 ? wrapped + 1 : wrapped;
      } else {
        this.baseline01 = clamp(this.dragStartBaseline + delta, 0, 1);
      }
    }
  }

  protected onPointerUp(): void {
    this.dragMode = null;
    if (this.canvas?.style) {
      this.canvas.style.cursor = this.hoveredStar ? 'pointer' : this.hoverArc ? 'grab' : 'default';
    }
  }

  protected override onWheel(deltaY: number): boolean {
    if (this.stageClearTimer > 0) return false;
    this.autoRock = false;
    const step = deltaY > 0 ? -0.032 : 0.032;
    if (this.variantProfile.elliptical2D) {
      const wrapped = (this.baseline01 + step) % 1;
      this.baseline01 = wrapped < 0 ? wrapped + 1 : wrapped;
    } else {
      this.baseline01 = clamp(this.baseline01 + step, 0, 1);
    }
    this.emitHud(true);
    return true;
  }

  protected onKeyDown(e: KeyboardEvent): void {
    if (this.stageClearTimer > 0) return;
    if (e.code === 'Space' && !e.repeat) {
      e.preventDefault();
      this.toggleAutoRock();
      return;
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const direction = e.key === 'ArrowUp' ? -1 : 1;
      const candidates = this.stars.filter(s => !s.found);
      const index = this.keyboardStar ? candidates.indexOf(this.keyboardStar) : -1;
      const start = index < 0 && direction < 0 ? 0 : index;
      this.keyboardStar = candidates[(start + direction + candidates.length) % candidates.length];
      this.hoveredStar = null;
      return;
    }
    if (e.key === 'Enter' && this.keyboardStar && !e.repeat && !this.keyboardStar.found) {
      e.preventDefault();
      this.tagStar(this.keyboardStar);
      return;
    }
    const step = e.shiftKey ? 0.015 : 0.036;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      this.autoRock = false;
      this.baseline01 = this.variantProfile.elliptical2D
        ? (this.baseline01 - step + 1) % 1
        : clamp(this.baseline01 - step, 0, 1);
      this.emitHud(true);
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      this.autoRock = false;
      this.baseline01 = this.variantProfile.elliptical2D
        ? (this.baseline01 + step) % 1
        : clamp(this.baseline01 + step, 0, 1);
      this.emitHud(true);
    }
  }

  protected onUpdate(dt: number): void {
    if (this.autoRock && !this.dragMode) {
      this.autoPhase += dt * this.getAutoRockSpeed();
      if (this.variantProfile.elliptical2D) {
        this.baseline01 = (this.autoPhase / (Math.PI * 2)) % 1;
      } else {
        this.baseline01 = 0.5 + Math.sin(this.autoPhase) * 0.5;
      }
    }

    // Advance true 2D oblique linear proper motion on rogue stars (continues even while baseline is paused!)
    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      if (s.rejectFlash > 0) s.rejectFlash = Math.max(0, s.rejectFlash - dt * 2.4);
      if (s.layer !== 'rogue') continue;

      s.rogueOffNx += s.rogueVx * dt;
      s.rogueOffNy += s.rogueVy * dt;

      // Keep drifting stars inside the inscribed square, clear of the vernier.
      const nx = s.baseNx + s.rogueOffNx;
      const ny = s.baseNy + s.rogueOffNy;
      if (Math.abs(nx) > 0.56) {
        s.rogueOffNx -= Math.sign(nx) * 1.12;
        s.trailInitialized = false;
      }
      if (Math.abs(ny) > 0.56) {
        s.rogueOffNy -= Math.sign(ny) * 1.12;
        s.trailInitialized = false;
      }
    }

    // Fixed-interval ring-buffer trail sampling (100% FPS-independent across 30/60/120Hz!)
    this.trailSampleAccum += dt;
    const shouldSample = this.trailSampleAccum >= TRAIL_SAMPLE_INTERVAL;
    if (shouldSample) {
      this.trailSampleAccum -= TRAIL_SAMPLE_INTERVAL;
      if (this.trailSampleAccum > TRAIL_SAMPLE_INTERVAL) this.trailSampleAccum = 0;
    }

    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      const pos = this.getStarScreenPos(s, this.width, this.height);
      if (!s.trailInitialized) {
        this.resetStarTrail(s, pos.x, pos.y);
      } else if (shouldSample) {
        s.trailHead = (s.trailHead + 1) % TRAIL_LEN;
        s.trailX[s.trailHead] = pos.x;
        s.trailY[s.trailHead] = pos.y;
      }
    }

    // Drive layered 3D sky parallax directly from the orbital baseline!
    const { bx, by } = this.getBaselineVector();
    this.pointerNormX = bx * 0.85;
    this.pointerNormY = by * 0.85;
  }

  protected onAllStagesCleared(): void {
    this.finishWithMastery({
      proofFragmentSuffix: 'parallax',
      dossierSnippet: fillCopy(COPY.dossier, { target: this.ctx.targetName }),
      telemetrySummary: `Parallax Layers · ${this.wrongTapCount} misses · ${this.elapsedSec.toFixed(1)}s`,
      physicalPrinciple: this.getFieldGuide().physicalPrinciple,
      thresholds: { maxCleanMistakes: 2, mistakePenalty: 0.07 },
    });
  }

  protected getStageProgress01(): number {
    if (this.completed) return 1;
    let total = 0;
    let done = 0;
    for (let i = 0; i < this.stars.length; i++) {
      if (this.stars[i].isTarget) {
        total++;
        if (this.stars[i].found) done++;
      }
    }
    return clamp((this.stage - 1 + done / Math.max(1, total)) / 3, 0, 1);
  }

  protected getPromptText(): string {
    return this.stage === 1 ? COPY.s1 : this.stage === 2 ? COPY.s2 : COPY.s3;
  }

  private drawApertureAndOrbitalArc(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const lay = this.getApertureLayout(w, h);
    const { compact, cx, cy, apR } = lay;
    const { bx } = this.getBaselineVector();
    const isActive = this.dragMode === 'arc' || this.hoverArc;

    c2d.save();
    let count = 0, found = 0;
    for (const star of this.stars) {
      if (star.isTarget) count++;
      if (star.found) found++;
    }
    paintPass(c2d, this.palette, cx, cy - apR - 18, compact,
      this.stage === 3 ? 'μ' : this.variantProfile.elliptical2D ? '2D ELLIPSE' : '±1.0 AU', count, found);

    // Subtle circular starfield aperture reticle ring
    c2d.strokeStyle = `rgba(${this.palette.secondaryRgb}, 0.42)`;
    c2d.lineWidth = 1;
    c2d.beginPath();
    c2d.arc(cx, cy, apR, 0, Math.PI * 2);
    c2d.stroke();

    // Sleek curved orbital-phase channel along bottom rim of circular starfield aperture
    c2d.strokeStyle = isActive
      ? `rgba(${this.palette.accentRgb}, 0.24)`
      : 'rgba(180, 212, 238, 0.09)';
    c2d.lineWidth = isActive ? 9 : 7;
    c2d.lineCap = 'round';
    c2d.beginPath();
    c2d.arc(cx, cy, apR, ARC_START_ANG, ARC_END_ANG, true);
    c2d.stroke();

    // AU baseline / orbital phase ticks along the bottom rim
    c2d.lineCap = 'butt';
    c2d.strokeStyle = 'rgba(200, 224, 248, 0.34)';
    c2d.lineWidth = 1;
    c2d.beginPath();
    for (let t = 0; t <= 8; t++) {
      const a = this.baselineToArcAngle(t / 8);
      const maj = t % 4 === 0;
      const half = maj ? 5.5 : 2.8;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      c2d.moveTo(cx + ca * (apR - half), cy + sa * (apR - half));
      c2d.lineTo(cx + ca * (apR + half), cy + sa * (apR + half));
    }
    c2d.stroke();

    // Illuminated orbital baseline excursion sweep
    const pipAng = this.baselineToArcAngle(this.baseline01);
    const centerAng = Math.PI * 0.5;
    if (this.variantProfile.elliptical2D) {
      if (pipAng < ARC_START_ANG - 0.005) {
        drawGlowStroke(
          c2d,
          (ctx) => {
            ctx.arc(cx, cy, apR, ARC_START_ANG, pipAng, true);
          },
          this.palette.accentHex,
          isActive ? 2.4 : 1.9,
          { outerWidthMul: 2.6, outerAlpha: isActive ? 0.3 : 0.18, coreAlpha: 0.94, lineCap: 'round' }
        );
      }
    } else if (Math.abs(pipAng - centerAng) > 0.005) {
      drawGlowStroke(
        c2d,
        (ctx) => {
          ctx.arc(cx, cy, apR, centerAng, pipAng, pipAng < centerAng);
        },
        this.palette.accentHex,
        isActive ? 2.4 : 1.9,
        { outerWidthMul: 2.6, outerAlpha: isActive ? 0.3 : 0.18, coreAlpha: 0.94, lineCap: 'round' }
      );
    }

    // Miniature Sol reference dot centered just inside bottom rim
    c2d.fillStyle = '#ffe6bd';
    c2d.beginPath();
    c2d.arc(cx, cy + apR - (compact ? 11 : 14), 2.1, 0, Math.PI * 2);
    c2d.fill();

    // Glowing Earth-orbit pip on the curved bottom-rim arc
    const pipX = cx + Math.cos(pipAng) * apR;
    const pipY = cy + Math.sin(pipAng) * apR;
    const pipR = compact ? (isActive ? 6.8 : 5.6) : isActive ? 7.8 : 6.4;
    const earthCol = '#7ae4ff';

    c2d.fillStyle = earthCol;
    c2d.globalAlpha = isActive ? 0.28 : 0.18;
    c2d.beginPath();
    c2d.arc(pipX, pipY, pipR * 1.85, 0, Math.PI * 2);
    c2d.fill();

    c2d.globalAlpha = 1;
    c2d.fillStyle = 'rgba(5, 10, 18, 0.94)';
    c2d.beginPath();
    c2d.arc(pipX, pipY, pipR, 0, Math.PI * 2);
    c2d.fill();

    drawGlowStroke(
      c2d,
      (ctx) => {
        ctx.arc(pipX, pipY, pipR, 0, Math.PI * 2);
      },
      earthCol,
      1.9,
      { outerWidthMul: 2.5, outerAlpha: isActive ? 0.34 : 0.22, coreAlpha: 0.98 }
    );

    c2d.fillStyle = '#ffffff';
    c2d.beginPath();
    c2d.arc(pipX, pipY, 1.9, 0, Math.PI * 2);
    c2d.fill();

    // Flanking AU / phase labels + inline live readout cleanly below bottom rim
    c2d.font = `600 ${compact ? 8.5 : 11}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c2d.fillStyle = 'rgba(186, 214, 240, 0.86)';
    c2d.textAlign = 'right';
    c2d.fillText(
      this.variantProfile.elliptical2D ? '0°' : '-1.0 AU',
      cx + Math.cos(ARC_START_ANG) * (apR + 8),
      cy + Math.sin(ARC_START_ANG) * (apR + 8) + 4
    );
    c2d.textAlign = 'left';
    c2d.fillText(
      this.variantProfile.elliptical2D ? '360°' : '+1.0 AU',
      cx + Math.cos(ARC_END_ANG) * (apR + 8),
      cy + Math.sin(ARC_END_ANG) * (apR + 8) + 4
    );

    const readoutText = this.variantProfile.elliptical2D
      ? `${Math.round(this.baseline01 * 360)}° ORBIT`
      : `${bx >= 0 ? '+' : ''}${bx.toFixed(2)} AU`;
    c2d.font = `600 ${compact ? 8.5 : 11}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c2d.textAlign = 'center';
    c2d.fillStyle = isActive ? '#ffffff' : this.palette.accentHex;
    c2d.fillText(readoutText, cx, cy + apR + (compact ? 14 : 17));
    c2d.restore();
  }

  protected onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const { bx, by } = this.getBaselineVector();

    // Layered 3D depth parallax across deep-space plate, 3-depth ambient stars & motes!
    this.drawBackdropAndAmbient(c2d, w, h, {
      blurPx: 1.3,
      alpha: 0.64,
      brightness: 0.94,
      tintAlpha: 0.3,
      parallaxX: bx * 0.95,
      parallaxY: by * 0.95,
    });

    const trailBaseCol = this.palette.mode === 'cold' ? '#b8e8ff' : '#dceaff';

    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      const pos = this.getStarScreenPos(s, w, h);

      // Uniform neutral FPS-independent motion wake from ring buffer (ZERO layer color/width spoiler!)
      if (s.trailInitialized) {
        c2d.save();
        c2d.strokeStyle = s.found ? this.palette.lockHex : trailBaseCol;
        c2d.lineWidth = 1.35;
        c2d.lineCap = 'round';
        const trailAlpha = this.profile.vibe === 'warm' ? 0.52 : 0.42;
        for (let step = 0; step < TRAIL_LEN - 1; step++) {
          const i0 = (s.trailHead - step + TRAIL_LEN) % TRAIL_LEN;
          const i1 = (s.trailHead - step - 1 + TRAIL_LEN) % TRAIL_LEN;
          const x0 = step === 0 ? pos.x : s.trailX[i0];
          const y0 = step === 0 ? pos.y : s.trailY[i0];
          const x1 = s.trailX[i1];
          const y1 = s.trailY[i1];
          const segD = Math.hypot(x0 - x1, y0 - y1);
          if (segD < 0.3 || segD > 120) continue; // skip wrap jumps & static noise
          c2d.globalAlpha = trailAlpha * (1 - step / TRAIL_LEN);
          c2d.beginPath();
          c2d.moveTo(x0, y0);
          c2d.lineTo(x1, y1);
          c2d.stroke();
        }
        c2d.restore();
      }

      if (!s.found) {
        bracketStar(c2d, pos.x, pos.y, this.keyboardStar === s || this.hoveredStar === s,
          this.compact, this.palette.accentHex);
      }
      // Multi-spectral PSF Star Sprite (size & color DECOUPLED from distance — zero spoilers!)
      drawOpticalStar(c2d, pos.x, pos.y, s.found ? Math.max(7.8, s.apparentRadius) : s.apparentRadius, {
        spectralClass: s.found ? 'LOCK' : s.spectralClass,
        spikes: s.apparentRadius > 7.4 || s.found ? 6 : 4,
        alpha: s.found ? 0.98 : 0.88,
        timeSec: this.elapsedSec,
        scintPhase: s.id * 1.37,
        vibeMode: this.palette.mode,
      });

      if (s.rejectFlash > 0.02) {
        c2d.save();
        c2d.strokeStyle = '#ff6b6b';
        c2d.globalAlpha = s.rejectFlash;
        c2d.lineWidth = 1.8;
        c2d.beginPath();
        c2d.arc(pos.x, pos.y, 15 + (1 - s.rejectFlash) * 10, 0, Math.PI * 2);
        c2d.stroke();
        c2d.restore();
      }

      if (s.found) {
        c2d.save();
        c2d.strokeStyle = this.palette.lockHex;
        c2d.lineWidth = 1.6;
        c2d.beginPath();
        c2d.arc(pos.x, pos.y, 15, 0, Math.PI * 2);
        c2d.stroke();

        // Real astrometric parsec / proper-motion telemetry upon lock (especially crisp in Cold H%!)
        if (this.profile.showNumericDeltas || s.layer === 'rogue') {
          const dPc = 1000 / Math.max(1, s.parallaxMas);
          const tag =
            s.layer === 'rogue'
              ? `ROGUE · μ ${s.properMotionArcsecYr.toFixed(1)}″/yr`
              : `${dPc.toFixed(1)} pc · ${Math.round(s.parallaxMas)} mas`;
          c2d.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
          c2d.fillStyle = this.palette.lockHex;
          c2d.textAlign = 'center';
          c2d.fillText(tag, pos.x, pos.y + 24);
        }
        c2d.restore();
      }
    }

    // Curved orbital-phase arc integrated along bottom rim of circular starfield aperture
    const layFx = this.getApertureLayout(w, h);
    drawParallaxVariantFx(c2d, this.visualMode, layFx.cx, layFx.cy, layFx.apR, bx, this.stars.map((st) => {
      const p = this.getStarScreenPos(st, w, h);
      const prev = (st.trailHead - 1 + TRAIL_LEN) % TRAIL_LEN;
      return { found: st.found, screenX: p.x, screenY: p.y, velX: st.trailInitialized ? p.x - st.trailX[prev] : 0, velY: st.trailInitialized ? p.y - st.trailY[prev] : 0 };
    }), this.elapsedSec, this.palette);
    this.drawApertureAndOrbitalArc(c2d, w, h);
    this.drawSharedOverlays(c2d, w, h);
  }
  protected solveCurrentStage(_stage: 1 | 2 | 3): void {
    for (let i = 0; i < this.stars.length; i++) { if (this.stars[i].isTarget) this.stars[i].found = true; }
  }
  protected override verifySolved(_stage: 1 | 2 | 3): boolean {
    const targs = this.stars.filter((s) => s.isTarget); return targs.length > 0 && targs.every((s) => s.found);
  }
}
