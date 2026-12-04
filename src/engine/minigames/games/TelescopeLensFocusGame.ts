import { platform } from '../../../platform/PlatformAdapter';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { getPlateCanvasPair } from '../render/BackdropCachePipeline';
import { drawGlowStroke } from '../render/OpticalDrawUtils';
import { drawOpticalStar } from '../render/StarPSFAtlas';
import { angleDiffRad, clamp, lerp, wrapAngleRad } from '../tactilePhysics';
import type { CosmicPlateId, InstrumentFieldGuide, MinigameStateVector, MinigameVariantSpec, SpectralClass } from '../types';

const TAU = Math.PI * 2;
const COLLAR_START_ANG = Math.PI * 0.68; // lower-left (~122°)
const COLLAR_SPAN_RAD = Math.PI * 1.64; // sweeps ~295° clockwise over top to lower-right (~58°), open gap at bottom for inline Δz etch
const COLLAR_RADIUS_FRAC = 1.155; // tightly hugs the 3 shear rings (channel ~1.085..1.225 * maxR)
const COLLAR_CHANNEL_WIDTH_FRAC = 0.138;
const COLLAR_VISUAL_OUTER_FRAC = 1.28; // full outer visual extent incl. ticks & locked pip brackets
const RING_HIT_INNER_PX = 18;
const RING_HIT_OUTER_FRAC = 1.02;
const COLLAR_HIT_INNER_FRAC = 1.02;
const COLLAR_HIT_OUTER_FRAC = 1.38; // generous outer touch hit-band on mobile

export interface LensFocusLayout {
  cx: number;
  cy: number;
  maxR: number;
  collarR: number;
  visualOuterR: number;
  ringHitInnerPx: number;
  ringHitOuterR: number;
  collarHitInnerR: number;
  collarHitOuterR: number;
  collarStartAng: number;
  collarSpanRad: number;
  topSafe: number;
  bottomSafe: number;
  compact: boolean;
}

interface LensRing {
  idx: number;
  angle: number;
  targetAngle: number;
  rInnerFrac: number;
  rOuterFrac: number;
}

interface CausticLandmark {
  angleRad: number;
  colorHex: string;
  spectral: SpectralClass;
  arcSpan: number;
}

interface LensVariantProfile {
  einsteinArcsec: number;
  shearTag: string;
  landmarks: readonly CausticLandmark[];
  hexSeamCore: boolean;
}

// Asymmetric angular spacings + distinct spectral colors eliminate ALL 3-fold rotational ambiguity!
const VARIANT_PROFILES: readonly LensVariantProfile[] = [
  {
    einsteinArcsec: 18.4,
    shearTag: 'SMACS 0723 · θE 18.4″',
    landmarks: [
      { angleRad: 0.24, colorHex: '#ffd285', spectral: 'G', arcSpan: 0.24 },
      { angleRad: 2.18, colorHex: '#92ccff', spectral: 'B', arcSpan: 0.17 },
      { angleRad: 4.46, colorHex: '#ff9678', spectral: 'M', arcSpan: 0.13 },
    ],
    hexSeamCore: true,
  },
  {
    einsteinArcsec: 24.1,
    shearTag: 'QUINTET SHEAR · θE 24.1″',
    landmarks: [
      { angleRad: 0.58, colorHex: '#9ee8ff', spectral: 'O', arcSpan: 0.22 },
      { angleRad: 2.92, colorHex: '#ffcf86', spectral: 'K', arcSpan: 0.18 },
      { angleRad: 4.74, colorHex: '#d8e9ff', spectral: 'A', arcSpan: 0.14 },
    ],
    hexSeamCore: false,
  },
  {
    einsteinArcsec: 15.8,
    shearTag: 'CARTWHEEL SPOKES · θE 15.8″',
    landmarks: [
      { angleRad: 0.12, colorHex: '#ffe4a8', spectral: 'F', arcSpan: 0.22 },
      { angleRad: 1.88, colorHex: '#8fc5ff', spectral: 'B', arcSpan: 0.16 },
      { angleRad: 3.62, colorHex: '#ffaa76', spectral: 'K', arcSpan: 0.2 },
      { angleRad: 5.18, colorHex: '#c6e5ff', spectral: 'A', arcSpan: 0.12 },
    ],
    hexSeamCore: false,
  },
  {
    einsteinArcsec: 21.0,
    shearTag: 'ENCLOSURE SEAM · θE 21.0″',
    landmarks: [
      { angleRad: 0.42, colorHex: '#ffd890', spectral: 'G', arcSpan: 0.25 },
      { angleRad: 2.54, colorHex: '#95d8ff', spectral: 'O', arcSpan: 0.16 },
      { angleRad: 4.52, colorHex: '#ff9d7a', spectral: 'M', arcSpan: 0.14 },
    ],
    hexSeamCore: true,
  },
];

/**
 * LNS-04 — Gravitational Lens Focus
 * Concentric adaptive-optics de-lensing phase plates with 0ms pre-baked blur crossfade
 * (ZERO per-frame ctx.filter!), seamless 1:1 rotation (zero 72° wrap jump), asymmetric
 * spectral landmarks (zero symmetry trap), and an integrated Zeiss outer diopter focus collar
 * (drag collar, scroll wheel, or ArrowUp/Down / W/S — zero detached focal sliders).
 */
export class TelescopeLensFocusGame extends BaseCosmicMinigame {
  readonly id = 'lens_focus';
  readonly title = 'GRAVITATIONAL LENS FOCUS';
  readonly subtitle = 'Concentric Caustic De-Warping';
  readonly instrumentCode = 'LNS-04';

  readonly platePool: readonly CosmicPlateId[] = ['smacs', 'stephans_quintet', 'cartwheel'];
  readonly variants: readonly MinigameVariantSpec[] = [
    { index: 0, id: 'lens_focus_v1', label: 'SMACS 0723 Arcs', plateId: 'smacs', scenarioTag: 'smacs_caustic' },
    { index: 1, id: 'lens_focus_v2', label: 'Quintet Tidal Shear', plateId: 'stephans_quintet', scenarioTag: 'quintet_shear' },
    { index: 2, id: 'lens_focus_v3', label: 'Cartwheel Ring Caustic', plateId: 'cartwheel', scenarioTag: 'cartwheel_spokes' },
    { index: 3, id: 'lens_focus_v4', label: 'Deep Enclosure Seam', plateId: 'smacs', scenarioTag: 'enclosure_seam' },
  ];

  private variantCfg: LensVariantProfile = VARIANT_PROFILES[0];
  private rings: LensRing[] = [];
  private focalDepth = 0.65;
  private targetFocalDepth = 0.65;

  private dragMode: 'ring' | 'collar' | null = null;
  private hoverZone: 'ring' | 'collar' | null = null;
  private collarFlash = 0;
  private lastPointerAngle = 0;
  private wasAngleLocked = false;
  private wasFocalLocked = false;
  private currentMatch = 0;
  private accSum = 0;
  private accCount = 0;

  private readonly bokehAngle = new Float32Array(12);
  private readonly bokehRadiusFrac = new Float32Array(12);

  protected override getStageCount(_state: MinigameStateVector): 2 | 3 | 4 {
    return 4;
  }

  protected override onMount(): void {
    this.lockHoldTargetSec = 0.9;
    this.variantCfg = VARIANT_PROFILES[this.iterationIndex % VARIANT_PROFILES.length];
    this.accSum = 0;
    this.accCount = 0;

    const rng = this.stageRng(1, 'rings');
    const bands: ReadonlyArray<readonly [number, number]> = [
      [0.79, 0.98], // Outermost (Stage 1)
      [0.58, 0.77], // Outer-Mid (Stage 2)
      [0.38, 0.56], // Inner-Mid (Stage 3)
      [0.19, 0.36], // Core Inner (Stage 4)
    ];

    this.rings = bands.map(([rIn, rOut], idx) => {
      const targetAngle = (rng() - 0.5) * 1.2;
      const offset = (idx % 2 === 0 ? 1 : -1) * (0.9 + rng() * 0.95);
      return {
        idx,
        angle: wrapAngleRad(targetAngle + offset),
        targetAngle: wrapAngleRad(targetAngle),
        rInnerFrac: rIn,
        rOuterFrac: rOut,
      };
    });

    for (let i = 0; i < this.bokehAngle.length; i++) {
      this.bokehAngle[i] = rng() * TAU;
      this.bokehRadiusFrac[i] = 0.23 + rng() * 0.72;
    }
  }

  protected override onSetupStage(stage: 1 | 2 | 3 | 4, rng: () => number): void {
    this.dragMode = null;
    this.hoverZone = null;
    this.collarFlash = 0;
    this.wasAngleLocked = false;
    this.wasFocalLocked = false;
    this.setCanvasCursor('default');

    for (let i = 0; i < this.rings.length; i++) {
      if (i < stage - 1) {
        this.rings[i].angle = this.rings[i].targetAngle;
      }
    }

    if (stage === 1) {
      this.focalDepth = 0.65;
      this.targetFocalDepth = 0.65;
    } else {
      this.targetFocalDepth = 0.24 + rng() * 0.54;
      this.focalDepth =
        this.targetFocalDepth > 0.5 ? 0.14 + rng() * 0.08 : 0.8 + rng() * 0.08;
    }
    this.currentMatch = this.computeMatch01();
  }

  private setCanvasCursor(cursor: 'default' | 'grab' | 'grabbing'): void {
    if (this.canvas?.style) {
      this.canvas.style.cursor = cursor;
    }
  }

  private getAngleLockTol(): number {
    // Warm = forgiving amber bezel snap; Cold = surgical alignment
    if (this.profile.vibe === 'warm') return 0.21;
    if (this.profile.vibe === 'cold') return 0.135;
    return 0.175;
  }

  private getFocalLockTol(): number {
    if (this.profile.vibe === 'warm') return 0.125;
    if (this.profile.vibe === 'cold') return 0.078;
    return 0.1;
  }

  private isAngleAligned(): boolean {
    const active = this.rings[this.stage - 1];
    if (!active) return false;
    return Math.abs(angleDiffRad(active.angle, active.targetAngle)) <= this.getAngleLockTol();
  }

  private isFocalAligned(): boolean {
    if (this.stage === 1) return true;
    return Math.abs(this.focalDepth - this.targetFocalDepth) <= this.getFocalLockTol();
  }

  private isStageAligned(): boolean {
    return this.isAngleAligned() && this.isFocalAligned();
  }

  private computeMatch01(): number {
    const active = this.rings[this.stage - 1];
    if (!active) return 0;
    const angDiff = Math.abs(angleDiffRad(active.angle, active.targetAngle));
    // Proper H% direction: Warm = wider smooth falloff, Cold = sharper curve
    const angScale = this.profile.vibe === 'warm' ? 1.15 : this.profile.vibe === 'cold' ? 0.82 : 0.98;
    const angScore = clamp(1 - angDiff / angScale, 0, 1);

    if (this.stage === 1) return angScore;
    const focalDiff = Math.abs(this.focalDepth - this.targetFocalDepth);
    const focalScale = this.profile.vibe === 'warm' ? 0.54 : this.profile.vibe === 'cold' ? 0.4 : 0.47;
    const focalScore = clamp(1 - focalDiff / focalScale, 0, 1);
    return angScore * 0.62 + focalScore * 0.38;
  }

  /**
   * Computes concentric lens & outer diopter focus collar geometry centered cleanly
   * between the top HUD breadcrumb and bottom hint console across desktop & mobile landscape.
   */
  public getLensLayout(w = this.width, h = this.height): LensFocusLayout {
    const compact = h < 450;
    const topSafe = compact ? 44 : 62;
    const bottomSafe = compact ? 48 : 66;
    const availH = Math.max(120, h - topSafe - bottomSafe);
    const cx = w * 0.5;
    const cy = topSafe + availH * 0.5;
    // Leave comfortable margin so visualOuterR (~1.28 * maxR) stays well inside [topSafe, h - bottomSafe]
    const maxR = Math.min(w * 0.26, (availH * 0.5) / 1.34);
    const collarR = maxR * COLLAR_RADIUS_FRAC;
    const visualOuterR = maxR * COLLAR_VISUAL_OUTER_FRAC;
    return {
      cx,
      cy,
      maxR,
      collarR,
      visualOuterR,
      ringHitInnerPx: RING_HIT_INNER_PX,
      ringHitOuterR: maxR * RING_HIT_OUTER_FRAC,
      collarHitInnerR: maxR * COLLAR_HIT_INNER_FRAC,
      collarHitOuterR: maxR * COLLAR_HIT_OUTER_FRAC,
      collarStartAng: COLLAR_START_ANG,
      collarSpanRad: COLLAR_SPAN_RAD,
      topSafe,
      bottomSafe,
      compact,
    };
  }

  public focalToCollarAngle(val01: number): number {
    return COLLAR_START_ANG + clamp(val01, 0, 1) * COLLAR_SPAN_RAD;
  }

  public collarAngleToFocal(angRad: number): number {
    let rel = (angRad - COLLAR_START_ANG) % TAU;
    if (rel < 0) rel += TAU;
    if (rel > COLLAR_SPAN_RAD) {
      const gapHalf = (TAU - COLLAR_SPAN_RAD) * 0.5;
      return rel - COLLAR_SPAN_RAD < gapHalf ? 1 : 0;
    }
    return clamp(rel / COLLAR_SPAN_RAD, 0, 1);
  }

  private applyFocalFromCollarAngle(angRad: number): void {
    let nextF = this.collarAngleToFocal(angRad);
    const magnetTol = 0.055 * this.profile.detentWellScale;
    if (Math.abs(nextF - this.targetFocalDepth) < magnetTol) {
      nextF = lerp(nextF, this.targetFocalDepth, 0.35);
    }
    this.focalDepth = clamp(nextF, 0, 1);
  }

  private syncDetentLocks(): void {
    const angOk = this.isAngleAligned();
    const focOk = this.isFocalAligned();
    if (angOk && !this.wasAngleLocked) {
      this.ctx.audio?.playTumblerClick(0.75, true);
      platform.triggerHaptic('vernierTick', 0.65);
    }
    if (this.stage >= 2 && focOk && !this.wasFocalLocked) {
      this.ctx.audio?.playTumblerClick(0.85, true);
      platform.triggerHaptic('vernierTick', 0.65);
      this.collarFlash = Math.max(this.collarFlash, 0.9);
    }
    this.wasAngleLocked = angOk;
    this.wasFocalLocked = focOk;
  }

  protected override onPointerDown(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;

    const layout = this.getLensLayout(ev.w, ev.h);
    const dist = Math.hypot(ev.x - layout.cx, ev.y - layout.cy);

    // Outer concentric focus collar zone (Stages 2–3): zero ring rotation cross-coupling!
    if (this.stage >= 2 && dist > layout.collarHitInnerR && dist <= layout.collarHitOuterR) {
      this.dragMode = 'collar';
      this.hoverZone = 'collar';
      this.collarFlash = 0.9;
      this.setCanvasCursor('grabbing');
      this.applyFocalFromCollarAngle(Math.atan2(ev.y - layout.cy, ev.x - layout.cx));
      this.currentMatch = this.computeMatch01();
      this.syncDetentLocks();
      platform.triggerHaptic('vernierTick', 0.45);
      return;
    }

    // Inner lens ring zone (18px..1.02 * maxR): zero focal depth cross-coupling!
    if (dist < layout.ringHitInnerPx || dist > layout.ringHitOuterR) return;

    this.dragMode = 'ring';
    this.hoverZone = 'ring';
    this.setCanvasCursor('grabbing');
    this.lastPointerAngle = Math.atan2(ev.y - layout.cy, ev.x - layout.cx);
    platform.triggerHaptic('vernierTick', 0.45);
  }

  protected override onPointerMove(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;

    const layout = this.getLensLayout(ev.w, ev.h);
    const dist = Math.hypot(ev.x - layout.cx, ev.y - layout.cy);

    if (!this.dragMode) {
      if (this.stage >= 2 && dist > layout.collarHitInnerR && dist <= layout.collarHitOuterR) {
        this.hoverZone = 'collar';
        this.setCanvasCursor('grab');
      } else if (dist >= layout.ringHitInnerPx && dist <= layout.ringHitOuterR) {
        this.hoverZone = 'ring';
        this.setCanvasCursor('grab');
      } else {
        this.hoverZone = null;
        this.setCanvasCursor('default');
      }
      return;
    }

    this.setCanvasCursor('grabbing');

    if (this.dragMode === 'collar') {
      this.applyFocalFromCollarAngle(Math.atan2(ev.y - layout.cy, ev.x - layout.cx));
      this.collarFlash = 0.7;
      this.currentMatch = this.computeMatch01();
      this.syncDetentLocks();
      return;
    }

    if (dist < 12) return;

    const ang = Math.atan2(ev.y - layout.cy, ev.x - layout.cx);
    const delta = angleDiffRad(ang, this.lastPointerAngle);
    this.lastPointerAngle = ang;

    const active = this.rings[this.stage - 1];
    if (!active) return;
    active.angle = wrapAngleRad(active.angle + delta);

    const diff = angleDiffRad(active.targetAngle, active.angle);
    const pullRadius = 0.13 * this.profile.detentWellScale;
    if (Math.abs(diff) < pullRadius) {
      active.angle = wrapAngleRad(active.angle + diff * 0.18);
    }
    this.currentMatch = this.computeMatch01();
    this.syncDetentLocks();
  }

  protected override onPointerUp(): void {
    this.dragMode = null;
    this.setCanvasCursor(this.hoverZone ? 'grab' : 'default');
  }

  protected override onPointerCancel(): void {
    this.dragMode = null;
    this.hoverZone = null;
    this.setCanvasCursor('default');
  }

  protected override onWheel(deltaY: number): boolean {
    if (this.stage < 2 || this.stageClearTimer > 0) return false;
    if (deltaY === 0) return true;
    const step = deltaY > 0 ? -0.028 : 0.028;
    let nextF = clamp(this.focalDepth + step, 0, 1);
    const magnetTol = 0.045 * this.profile.detentWellScale;
    if (Math.abs(nextF - this.targetFocalDepth) < magnetTol) {
      nextF = lerp(nextF, this.targetFocalDepth, 0.32);
    }
    this.focalDepth = clamp(nextF, 0, 1);
    this.collarFlash = 1;
    this.currentMatch = this.computeMatch01();
    this.syncDetentLocks();
    return true;
  }

  protected override onKeyDown(e: KeyboardEvent): void {
    if (this.stageClearTimer > 0 || e.metaKey || e.ctrlKey || e.altKey) return;
    const active = this.rings[this.stage - 1];
    if (!active) return;
    const angStep = e.shiftKey ? 0.03 : 0.075;
    const focalStep = e.shiftKey ? 0.015 : 0.035;
    const key = e.key;
    const lower = key.length === 1 ? key.toLowerCase() : key;

    if (key === 'ArrowLeft' || lower === 'a') {
      e.preventDefault();
      active.angle = wrapAngleRad(active.angle - angStep);
      this.currentMatch = this.computeMatch01();
      this.syncDetentLocks();
    } else if (key === 'ArrowRight' || lower === 'd') {
      e.preventDefault();
      active.angle = wrapAngleRad(active.angle + angStep);
      this.currentMatch = this.computeMatch01();
      this.syncDetentLocks();
    } else if (this.stage >= 2 && (key === 'ArrowUp' || lower === 'w')) {
      e.preventDefault();
      this.focalDepth = clamp(this.focalDepth + focalStep, 0, 1);
      this.collarFlash = 0.85;
      this.currentMatch = this.computeMatch01();
      this.syncDetentLocks();
    } else if (this.stage >= 2 && (key === 'ArrowDown' || lower === 's')) {
      e.preventDefault();
      this.focalDepth = clamp(this.focalDepth - focalStep, 0, 1);
      this.collarFlash = 0.85;
      this.currentMatch = this.computeMatch01();
      this.syncDetentLocks();
    }
  }

  protected override onUpdate(dt: number): void {
    const match = this.computeMatch01();
    this.currentMatch = match;
    this.accSum += match;
    this.accCount += 1;
    this.collarFlash = Math.max(0, this.collarFlash - dt * 2.4);

    // Independent snap-chime when Angle OR Focal Depth enters alignment on Stages 2–3
    this.syncDetentLocks();
    const angOk = this.isAngleAligned();
    const focOk = this.isFocalAligned();

    this.ctx.audio?.updateBeatSynth({
      beatHz: (1 - match) * 8.6,
      harmonicLock: match,
      warmth: this.profile.harmonicWarmthGain,
      strain: 0,
    });

    this.ctx.showcase?.applyInstrumentPatch({
      progress: clamp((this.stage - 1 + match) / this.maxStages, 0, 1),
      unwarpProgress: match,
      seamReveal:
        this.stage === this.maxStages
          ? match
          : ((this.stage - 1) / Math.max(1, this.maxStages - 1)) * 0.6,
      humanity: this.ctx.state.humanity,
    });

    if (this.stageClearTimer > 0) return;

    if (angOk && focOk) {
      this.lockHoldSec += dt;
      if (this.lockHoldSec >= this.lockHoldTargetSec) {
        const { cx, cy } = this.getLensLayout(this.width, this.height);
        this.particles.emitPhotonSparks(cx, cy, 5, 48, this.palette.lockHex);
        this.triggerStageClear(
          this.stage === this.maxStages
            ? 'GRAVITATIONAL LENS DE-WARPED'
            : `LENS SHELL ${this.stage}/${this.maxStages} LOCKED`,
          this.stage === this.maxStages ? 0 : 0.45,
          cx,
          cy
        );
      }
    } else {
      this.lockHoldSec = Math.max(0, this.lockHoldSec - dt * 1.8);
    }
  }

  protected override onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const match = this.currentMatch;
    const layout = this.getLensLayout(w, h);
    const { cx, cy, maxR } = layout;

    this.drawBackdropAndAmbient(c2d, w, h, {
      blurPx: lerp(9, 2, match),
      alpha: 0.44,
      brightness: 0.78,
      scale: 1.04,
      tintAlpha: 0.52,
      starOpacity: 0.7,
      reticleDuck: { cx, cy, r: maxR * (this.stage >= 2 ? 1.24 : 1.06) },
    });

    const pair = getPlateCanvasPair(this.activePlateId, w, h);
    const focalErr = Math.abs(this.focalDepth - this.targetFocalDepth);
    const zoomScale = 1 + (this.focalDepth - this.targetFocalDepth) * 0.24;
    const landmarks = this.variantCfg.landmarks;

    // Render all 3 concentric adaptive-optics lens shells using 0ms offscreen pair crossfade (ZERO ctx.filter!)
    for (let i = 0; i < this.rings.length; i++) {
      const ring = this.rings[i];
      const rIn = ring.rInnerFrac * maxR;
      const rOut = ring.rOuterFrac * maxR;
      const isSolved = ring.idx < this.stage - 1;
      const isActive = ring.idx === this.stage - 1;
      const err = isSolved ? 0 : angleDiffRad(ring.angle, ring.targetAngle);
      const blurMix = isSolved
        ? 0
        : isActive
        ? clamp(Math.abs(err) * 0.52 + (this.stage >= 2 ? focalErr * 1.65 : 0), 0, 1)
        : 0.65;

      c2d.save();
      c2d.beginPath();
      c2d.arc(cx, cy, rOut, 0, Math.PI * 2);
      c2d.arc(cx, cy, rIn, 0, Math.PI * 2, true);
      c2d.clip?.();

      c2d.translate(cx, cy);
      // Exact 1.0x angular rotation: seamless 360° wrap, ZERO 72° teleport!
      c2d.rotate(err);
      if (isActive && this.stage >= 2) c2d.scale(zoomScale, zoomScale);
      c2d.translate(-cx, -cy);

      const drawSpan = maxR * 2.24;
      const baseAlpha = isSolved ? 0.96 : isActive ? 0.92 : 0.46;

      if (pair && typeof c2d.drawImage === 'function') {
        const dx = cx - drawSpan * 0.5;
        const dy = cy - drawSpan * 0.5;
        if (blurMix <= 0.03) {
          c2d.globalAlpha = baseAlpha;
          c2d.drawImage(pair.sharp, dx, dy, drawSpan, drawSpan);
        } else if (blurMix >= 0.97) {
          c2d.globalAlpha = baseAlpha;
          c2d.drawImage(pair.blurred, dx, dy, drawSpan, drawSpan);
        } else {
          c2d.globalAlpha = baseAlpha;
          c2d.drawImage(pair.blurred, dx, dy, drawSpan, drawSpan);
          c2d.globalAlpha = baseAlpha * (1 - blurMix);
          c2d.drawImage(pair.sharp, dx, dy, drawSpan, drawSpan);
        }
      } else {
        c2d.fillStyle = isSolved
          ? 'rgba(56, 134, 114, 0.35)'
          : isActive
          ? 'rgba(58, 92, 136, 0.32)'
          : 'rgba(20, 32, 48, 0.35)';
        c2d.fillRect(cx - rOut, cy - rOut, rOut * 2, rOut * 2);
      }

      // Asymmetric, color-distinct lensed galaxy arc filaments + radial caustic bridges
      const rMid = (rIn + rOut) * 0.5;
      for (let l = 0; l < landmarks.length; l++) {
        const lm = landmarks[l];
        const col = isSolved ? this.palette.lockHex : lm.colorHex;
        const lmAlpha = isSolved ? 0.9 : isActive ? 0.85 : 0.28;

        // Tangential curved Einstein galaxy smear along ring midline
        c2d.strokeStyle = col;
        c2d.globalAlpha = lmAlpha * 0.72;
        c2d.lineWidth = isActive ? 2.4 : 1.5;
        c2d.beginPath();
        c2d.arc(cx, cy, rMid, lm.angleRad - lm.arcSpan * 0.5, lm.angleRad + lm.arcSpan * 0.5);
        c2d.stroke();

        // Radial starlight bridge spanning rIn -> rOut so players match across shells cleanly
        c2d.globalAlpha = lmAlpha;
        c2d.lineWidth = isActive ? 2.1 : 1.4;
        c2d.beginPath();
        c2d.moveTo(cx + Math.cos(lm.angleRad) * rIn, cy + Math.sin(lm.angleRad) * rIn);
        c2d.lineTo(cx + Math.cos(lm.angleRad) * rOut, cy + Math.sin(lm.angleRad) * rOut);
        c2d.stroke();

        // Final core stage chromatic aberration split that converges cleanly as error -> 0
        if (isActive && this.stage === this.maxStages && Math.abs(err) > 0.08) {
          c2d.globalAlpha = clamp(Math.abs(err) * 0.35, 0, 0.38);
          c2d.strokeStyle = '#ff7b66';
          c2d.lineWidth = 1.2;
          const offA = lm.angleRad + err * 0.08;
          c2d.beginPath();
          c2d.moveTo(cx + Math.cos(offA) * rIn, cy + Math.sin(offA) * rIn);
          c2d.lineTo(cx + Math.cos(offA) * rOut, cy + Math.sin(offA) * rOut);
          c2d.stroke();
        }

        // Pinpoint lensed star knot at landmark midpoint
        if (isActive || isSolved) {
          drawOpticalStar(
            c2d,
            cx + Math.cos(lm.angleRad) * rMid,
            cy + Math.sin(lm.angleRad) * rMid,
            isSolved ? 4.2 : 3.6,
            { spectralClass: isSolved ? 'LOCK' : lm.spectral, spikes: 4, alpha: lmAlpha, vibeMode: this.palette.mode }
          );
        }
      }

      // Bokeh dust specks inside active ring sharpening as Focal Depth converges (Stages 2–3)
      if (isActive && this.stage >= 2) {
        for (let b = 0; b < this.bokehAngle.length; b++) {
          const rB = this.bokehRadiusFrac[b] * maxR;
          if (rB < rIn + 4 || rB > rOut - 4) continue;
          const bx = cx + Math.cos(this.bokehAngle[b]) * rB;
          const by = cy + Math.sin(this.bokehAngle[b]) * rB;
          const bokehR = lerp(1.5, 9.5, clamp(focalErr * 2.2, 0, 1));
          if (bokehR > 3.2) {
            c2d.strokeStyle = `rgba(${this.palette.secondaryRgb}, ${(0.28 * (1 - focalErr)).toFixed(3)})`;
            c2d.lineWidth = 1.1;
            c2d.beginPath();
            c2d.arc(bx, by, bokehR, 0, Math.PI * 2);
            c2d.stroke();
          } else {
            drawOpticalStar(c2d, bx, by, 2.2, {
              spectralClass: 'A',
              spikes: 0,
              alpha: 0.72,
              vibeMode: this.palette.mode,
            });
          }
        }
      }

      c2d.restore();

      // Clean Zeiss bezel outlines + tactile knurled grip ticks on active shell
      const angOk = isActive && this.isAngleAligned();
      const ringCol = isSolved
        ? this.palette.lockHex
        : isActive
        ? angOk
          ? this.palette.lockHex
          : this.palette.accentHex
        : 'rgba(186, 214, 240, 0.22)';
      c2d.save();
      c2d.strokeStyle = ringCol;
      c2d.lineWidth = isActive
        ? this.dragMode === 'ring' || this.hoverZone === 'ring'
          ? 2.6
          : 2.2
        : isSolved
        ? 1.6
        : 1;
      c2d.beginPath();
      c2d.arc(cx, cy, rOut, 0, TAU);
      c2d.stroke();

      if (isActive) {
        // Subtle tactile knurled bezel ticks communicating rotatable optical barrel
        c2d.strokeStyle = ringCol;
        c2d.globalAlpha = 0.45;
        c2d.lineWidth = 1.1;
        c2d.beginPath();
        for (let t = 0; t < 24; t++) {
          const ta = err + (t / 24) * TAU;
          const len = t % 3 === 0 ? 5.5 : 3;
          c2d.moveTo(cx + Math.cos(ta) * (rOut - len), cy + Math.sin(ta) * (rOut - len));
          c2d.lineTo(cx + Math.cos(ta) * rOut, cy + Math.sin(ta) * rOut);
        }
        c2d.stroke();
      }
      c2d.restore();
    }

    // Matching asymmetric outer bezel index markers (color-coded to each lensed arc, tucked inside collar!)
    c2d.save();
    for (let l = 0; l < landmarks.length; l++) {
      const lm = landmarks[l];
      c2d.strokeStyle = lm.colorHex;
      c2d.globalAlpha = 0.78;
      c2d.lineWidth = 2.2;
      c2d.beginPath();
      c2d.moveTo(cx + Math.cos(lm.angleRad) * (maxR * 1.005), cy + Math.sin(lm.angleRad) * (maxR * 1.005));
      c2d.lineTo(cx + Math.cos(lm.angleRad) * (maxR * 1.055), cy + Math.sin(lm.angleRad) * (maxR * 1.055));
      c2d.stroke();
    }
    c2d.restore();

    // Inner aperture core: reveals crisp 93-BLY hexagonal enclosure seam on final core stage
    const coreR = (this.rings[this.rings.length - 1]?.rInnerFrac ?? 0.19) * maxR - 2;
    c2d.save();
    c2d.beginPath();
    c2d.arc(cx, cy, coreR, 0, TAU);
    c2d.clip?.();
    c2d.fillStyle = 'rgba(4, 10, 18, 0.78)';
    c2d.fillRect(cx - coreR, cy - coreR, coreR * 2, coreR * 2);

    const coreCol = match > 0.85 ? this.palette.lockHex : this.palette.secondaryHex;
    c2d.strokeStyle = coreCol;
    c2d.globalAlpha = 0.24 + match * 0.65;
    c2d.lineWidth = 1;

    if (this.variantCfg.hexSeamCore && this.stage === this.maxStages) {
      // 93-BLY hexagonal enclosure lattice emerging inside core
      const hexR = Math.max(8, coreR * 0.56);
      c2d.beginPath();
      for (let side = 0; side <= 6; side++) {
        const a = (side * Math.PI) / 3 - Math.PI / 6;
        const hx = cx + Math.cos(a) * hexR;
        const hy = cy + Math.sin(a) * hexR;
        if (side === 0) c2d.moveTo(hx, hy);
        else c2d.lineTo(hx, hy);
      }
      c2d.stroke();
    }
    c2d.beginPath();
    for (let g = -coreR; g <= coreR; g += Math.max(10, coreR * 0.42)) {
      c2d.moveTo(cx + g, cy - coreR);
      c2d.lineTo(cx + g, cy + coreR);
      c2d.moveTo(cx - coreR, cy + g);
      c2d.lineTo(cx + coreR, cy + g);
    }
    c2d.stroke();
    c2d.restore();

    // Concentric Outer Diopter Focus Collar (Stages 2–3): replaces both bottom slider & mobile side rack!
    if (this.stage >= 2) {
      this.drawOuterFocusCollar(c2d, layout);
    }

    // Lock progress rendered directly ON the active outer bezel rim (ZERO collision on 844x390!)
    if (this.lockHoldSec > 0.02) {
      const p = clamp(this.lockHoldSec / this.lockHoldTargetSec, 0, 1);
      const activeR = (this.rings[this.stage - 1]?.rOuterFrac ?? 0.98) * maxR;
      const startA = -Math.PI * 0.5;
      drawGlowStroke(
        c2d,
        (ctx) => {
          ctx.arc(cx, cy, activeR + 3, startA, startA + TAU * p);
        },
        this.palette.lockHex,
        2.8,
        { outerWidthMul: 3.0, outerAlpha: 0.3, coreAlpha: 0.96, lineCap: 'round' }
      );
      c2d.save();
      c2d.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      c2d.fillStyle = this.palette.lockHex;
      c2d.textAlign = 'center';
      c2d.fillText(`FOCUSING ${Math.round(p * 100)}%`, cx, cy + 3);
      c2d.restore();
    }

    // Subtle astrophysical Einstein radius + Cold numeric deltas header
    c2d.save();
    c2d.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
    c2d.fillStyle = `rgba(${this.palette.secondaryRgb}, 0.72)`;
    c2d.textAlign = 'left';
    c2d.fillText(this.variantCfg.shearTag, w * 0.06, layout.compact ? 58 : 76);

    if (this.profile.showNumericDeltas) {
      const active = this.rings[this.stage - 1];
      const deg = active ? Math.round((Math.abs(angleDiffRad(active.angle, active.targetAngle)) * 180) / Math.PI) : 0;
      const deltaUm = ((this.focalDepth - this.targetFocalDepth) * 80).toFixed(1);
      c2d.fillStyle = this.isStageAligned() ? this.palette.lockHex : this.palette.accentHex;
      c2d.fillText(
        this.stage >= 2 ? `Δθ ${deg}° · Δz ${Number(deltaUm) >= 0 ? '+' : ''}${deltaUm} μm` : `Δθ ${deg}°`,
        w * 0.06,
        layout.compact ? 72 : 92
      );
    }
    c2d.restore();

    this.drawSharedOverlays(c2d, w, h);
  }

  /**
   * Renders the Zeiss concentric outer diopter focus collar hugging the 3 shear rings
   * (Stages 2–3), with calibrated micrometer ticks, optimal focus zone bracket, glowing
   * amber->mint focus pip (0 shadowBlur!), and inline Δz numeric etch in the bottom gap.
   */
  private drawOuterFocusCollar(c2d: CanvasRenderingContext2D, layout: LensFocusLayout): void {
    const { cx, cy, maxR, collarR, compact } = layout;
    const collarEndAng = COLLAR_START_ANG + COLLAR_SPAN_RAD;
    const focOk = this.isFocalAligned();
    const focErr = Math.abs(this.focalDepth - this.targetFocalDepth);
    const focProx = clamp(1 - focErr / 0.35, 0, 1);
    const isCollarActive =
      this.dragMode === 'collar' || this.hoverZone === 'collar' || this.collarFlash > 0.05;

    // Glowing amber (or vibe accent) -> mint transition when optimal focal plane locks
    const colHex = focOk ? this.palette.lockHex : this.palette.accentHex;
    const colRgb = focOk ? this.palette.lockRgb : this.palette.accentRgb;
    const channelW = Math.max(10, maxR * COLLAR_CHANNEL_WIDTH_FRAC);

    c2d.save();

    // 1. Subtle translucent Zeiss diopter barrel channel
    c2d.strokeStyle = isCollarActive
      ? `rgba(${colRgb}, 0.14)`
      : focOk
      ? `rgba(${this.palette.lockRgb}, 0.09)`
      : 'rgba(180, 212, 238, 0.06)';
    c2d.lineWidth = channelW;
    c2d.lineCap = 'round';
    c2d.beginPath();
    c2d.arc(cx, cy, collarR, COLLAR_START_ANG, collarEndAng);
    c2d.stroke();

    // Inner & outer machined hairline rims flanking the collar barrel
    c2d.lineCap = 'butt';
    c2d.strokeStyle = isCollarActive
      ? `rgba(${colRgb}, 0.28)`
      : 'rgba(186, 218, 244, 0.13)';
    c2d.lineWidth = 0.85;
    c2d.beginPath();
    c2d.arc(cx, cy, collarR - channelW * 0.48, COLLAR_START_ANG, collarEndAng);
    c2d.stroke();
    c2d.beginPath();
    c2d.arc(cx, cy, collarR + channelW * 0.48, COLLAR_START_ANG, collarEndAng);
    c2d.stroke();

    // 2. Calibrated micrometer tick graduations (batched into 1 stroke call)
    c2d.strokeStyle = focOk
      ? `rgba(${this.palette.lockRgb}, 0.45)`
      : isCollarActive
      ? `rgba(${this.palette.secondaryRgb}, 0.44)`
      : 'rgba(190, 222, 246, 0.28)';
    c2d.lineWidth = 1;
    c2d.beginPath();
    const numTicks = 32;
    for (let t = 0; t <= numTicks; t++) {
      const a = COLLAR_START_ANG + (t / numTicks) * COLLAR_SPAN_RAD;
      const maj = t % 8 === 0;
      const med = t % 4 === 0;
      const half = compact ? (maj ? 5.2 : med ? 3.2 : 1.8) : maj ? 6.5 : med ? 4.0 : 2.2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      c2d.moveTo(cx + ca * (collarR - half), cy + sa * (collarR - half));
      c2d.lineTo(cx + ca * (collarR + half), cy + sa * (collarR + half));
    }
    c2d.stroke();

    // 3. Hairline base track arc
    c2d.strokeStyle = 'rgba(200, 226, 246, 0.24)';
    c2d.lineWidth = 1.15;
    c2d.beginPath();
    c2d.arc(cx, cy, collarR, COLLAR_START_ANG, collarEndAng);
    c2d.stroke();

    // 4. Calibrated Zeiss optimal focus zone marker (depth-of-field bracket around targetFocalDepth)
    const targetAng = this.focalToCollarAngle(this.targetFocalDepth);
    const tolRad = this.getFocalLockTol() * COLLAR_SPAN_RAD;
    const zoneA0 = Math.max(COLLAR_START_ANG, targetAng - tolRad);
    const zoneA1 = Math.min(collarEndAng, targetAng + tolRad);
    if (focOk) {
      drawGlowStroke(
        c2d,
        (ctx) => {
          ctx.arc(cx, cy, collarR, zoneA0, zoneA1);
        },
        this.palette.lockHex,
        2.3,
        { outerWidthMul: 2.8, outerAlpha: 0.26, coreAlpha: 0.9, lineCap: 'round' }
      );
    } else {
      c2d.strokeStyle = `rgba(${this.palette.lockRgb}, ${(0.24 + focProx * 0.34).toFixed(3)})`;
      c2d.lineWidth = 2.0;
      c2d.beginPath();
      c2d.arc(cx, cy, collarR, zoneA0, zoneA1);
      c2d.stroke();
    }

    const witnessHalf = compact ? 5.2 : 6.6;
    c2d.strokeStyle = focOk
      ? this.palette.lockHex
      : `rgba(${this.palette.lockRgb}, ${(0.42 + focProx * 0.4).toFixed(3)})`;
    c2d.lineWidth = focOk ? 1.5 : 1.15;
    c2d.beginPath();
    // Zone end brackets
    c2d.moveTo(cx + Math.cos(zoneA0) * (collarR - witnessHalf), cy + Math.sin(zoneA0) * (collarR - witnessHalf));
    c2d.lineTo(cx + Math.cos(zoneA0) * (collarR + witnessHalf), cy + Math.sin(zoneA0) * (collarR + witnessHalf));
    c2d.moveTo(cx + Math.cos(zoneA1) * (collarR - witnessHalf), cy + Math.sin(zoneA1) * (collarR - witnessHalf));
    c2d.lineTo(cx + Math.cos(zoneA1) * (collarR + witnessHalf), cy + Math.sin(zoneA1) * (collarR + witnessHalf));
    // Center optimal focus witness notch on outer edge
    const notchIn = collarR + witnessHalf * 0.55;
    const notchOut = collarR + witnessHalf + (compact ? 3.2 : 4.2);
    c2d.moveTo(cx + Math.cos(targetAng) * notchIn, cy + Math.sin(targetAng) * notchIn);
    c2d.lineTo(cx + Math.cos(targetAng) * notchOut, cy + Math.sin(targetAng) * notchOut);
    c2d.stroke();

    // 5. Active illuminated collar arc up to current focus pip
    const knobAng = this.focalToCollarAngle(this.focalDepth);
    if (knobAng > COLLAR_START_ANG + 0.004) {
      drawGlowStroke(
        c2d,
        (ctx) => {
          ctx.arc(cx, cy, collarR, COLLAR_START_ANG, knobAng);
        },
        colHex,
        isCollarActive ? 2.4 : 1.85,
        {
          outerWidthMul: 2.8,
          outerAlpha: isCollarActive ? 0.3 : 0.2,
          coreAlpha: 0.95,
          lineCap: 'round',
        }
      );
    }

    // 6. Machined glowing amber->mint focus pip + white specular core (ZERO shadowBlur!)
    const kx = cx + Math.cos(knobAng) * collarR;
    const ky = cy + Math.sin(knobAng) * collarR;
    const pipR = compact ? (isCollarActive ? 7.2 : 6.0) : isCollarActive ? 8.5 : 7.0;

    c2d.fillStyle = colHex;
    c2d.globalAlpha = isCollarActive || focOk ? 0.24 : 0.14;
    c2d.beginPath();
    c2d.arc(kx, ky, pipR * 1.85, 0, TAU);
    c2d.fill();

    c2d.globalAlpha = 1;
    c2d.fillStyle = 'rgba(5, 10, 18, 0.94)';
    c2d.beginPath();
    c2d.arc(kx, ky, pipR, 0, TAU);
    c2d.fill();

    drawGlowStroke(
      c2d,
      (ctx) => {
        ctx.arc(kx, ky, pipR, 0, TAU);
      },
      colHex,
      2.0,
      {
        outerWidthMul: 2.6,
        outerAlpha: isCollarActive || focOk ? 0.32 : 0.2,
        coreAlpha: 0.98,
      }
    );

    c2d.fillStyle = '#ffffff';
    c2d.beginPath();
    c2d.arc(kx, ky, 2.1, 0, TAU);
    c2d.fill();

    // Twin curved lock resonance brackets around pip when locked into optimal focus zone
    if (focOk) {
      const brR = pipR + (compact ? 4.0 : 4.8);
      c2d.strokeStyle = this.palette.lockHex;
      c2d.lineWidth = 1.2;
      c2d.globalAlpha = 0.78;
      c2d.beginPath();
      c2d.arc(kx, ky, brR, knobAng - 0.52, knobAng + 0.52);
      c2d.stroke();
      c2d.beginPath();
      c2d.arc(kx, ky, brR, knobAng + Math.PI - 0.52, knobAng + Math.PI + 0.52);
      c2d.stroke();
      c2d.globalAlpha = 1;
    }

    // 7. Inline Δz numeric etch nestled neatly in the open bottom gap of the bezel
    const pistonUm = (this.focalDepth - 0.5) * 80;
    const umText = `${pistonUm >= 0 ? '+' : ''}${pistonUm.toFixed(0)} μm`;
    const minusAng = COLLAR_START_ANG - 0.09;
    const plusAng = collarEndAng + 0.09;
    c2d.font = `600 ${compact ? 8.5 : 9.5}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c2d.textAlign = 'center';
    c2d.fillStyle = 'rgba(196, 222, 244, 0.48)';
    c2d.fillText('−', cx + Math.cos(minusAng) * collarR, cy + Math.sin(minusAng) * collarR + 3);
    c2d.fillText('+', cx + Math.cos(plusAng) * collarR, cy + Math.sin(plusAng) * collarR + 3);

    c2d.font = `600 ${compact ? 9 : 10}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c2d.fillStyle = focOk ? this.palette.lockHex : isCollarActive ? '#ffffff' : colHex;
    c2d.fillText(focOk ? `Δz ${umText} · LOCK` : `Δz ${umText}`, cx, cy + collarR * 0.96);

    c2d.restore();
  }

  protected override getStageProgress01(): number {
    return clamp((this.stage - 1 + this.currentMatch) / this.maxStages, 0, 1);
  }

  protected override getPromptText(): string {
    if (this.stage === 1) {
      return 'DRAG OUTERMOST RING TO ALIGN COLORED ARCS WITH RIM TICKS';
    }
    if (this.stage === 2) {
      return this.compact
        ? 'DRAG OUTER-MID RING TO ALIGN · TWIST OUTER FOCUS RING'
        : 'DRAG OUTER-MID RING TO ALIGN · TWIST OUTER FOCUS RING OR SCROLL';
    }
    if (this.stage === 3) {
      return this.compact
        ? 'DRAG INNER-MID RING TO ALIGN · TWIST OUTER FOCUS RING'
        : 'DRAG INNER-MID RING TO ALIGN · TWIST OUTER FOCUS RING OR SCROLL';
    }
    if (this.variantCfg.hexSeamCore) {
      return this.compact
        ? 'ALIGN CORE RING · TWIST OUTER FOCUS RING FOR 93-BLY HEX LATTICE'
        : 'ALIGN CORE RING · TWIST OUTER FOCUS RING OR SCROLL FOR 93-BLY HEX LATTICE';
    }
    return this.compact
      ? 'ALIGN CORE RING · TWIST OUTER FOCUS RING TO SHARPEN CORE'
      : 'ALIGN CORE RING · TWIST OUTER FOCUS RING OR SCROLL TO SHARPEN CORE';
  }

  protected override solveCurrentStage(stage: 1 | 2 | 3 | 4): void {
    const ring = this.rings[stage - 1];
    if (ring) {
      ring.angle = ring.targetAngle;
    }
    this.focalDepth = this.targetFocalDepth;
    this.currentMatch = this.computeMatch01();
  }

  protected override verifySolved(_stage: 1 | 2 | 3 | 4): boolean {
    return this.isStageAligned();
  }

  protected override onAllStagesCleared(): void {
    const avgAcc = clamp(this.accCount > 0 ? this.accSum / this.accCount : 0.94, 0.74, 1.0);
    const totalSec = Math.max(this.elapsedSec, (performance.now() - this.startedAt) / 1000);
    this.finishSuccess({
      accuracy: avgAcc,
      proofFragmentSuffix: 'lens',
      dossierSnippet: `All 4 concentric gravitational lens shells & secondary-mirror piston calibrated (${this.variantCfg.shearTag}) on ${this.ctx.targetName}.`,
      telemetrySummary: `${this.activeVariant?.label ?? 'Lens'} · Clarity ${(avgAcc * 100).toFixed(0)}% · ${totalSec.toFixed(1)}s`,
      physicalPrinciple: 'Gravitational Lensing Tangential Shear & Adaptive-Optics Focal Piston Calibration',
    });
  }

  getFieldGuide(): InstrumentFieldGuide {
    return {
      title: this.title,
      physicalPrinciple:
        'Foreground galaxy clusters warp distant starlight along asymmetric Einstein arcs; adaptive-optics phase plates correct tangential shear while secondary-mirror piston (Δz μm) removes defocus.',
      goalSummary:
        'Unlock Outer → Outer-Mid (+ Outer Focus Ring) → Inner-Mid (+ Outer Focus Ring) → Core (+ Outer Focus Ring) by bridging the color-distinct lensed arcs to their outer bezel markers.',
      controlsDesktop:
        'Drag inner rings to align the active shell; twist the outer focus collar, scroll wheel, or press Arrow / WASD keys.',
      controlsTouch:
        'Drag inner rings to rotate the active shell; twist the outer diopter focus collar on Stages 2–4.',
      warmthEffect: 'Warm H% gives forgiving amber bezel detents; Cold H% tightens tolerances and shows exact Δθ° / Δz μm readouts.',
    };
  }
}
