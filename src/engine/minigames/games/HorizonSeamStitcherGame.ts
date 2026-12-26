import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';
import { uiCopy } from '../../../content';
import { getPlateCanvasPair } from '../render/BackdropCachePipeline';
import { drawRealGalaxyStamp, preloadGalaxyStamps } from '../render/GalaxyStampAtlas';
import { drawZeissBezel } from '../render/OpticalCraftPrimitives';
import { drawGlowStroke } from '../render/OpticalDrawUtils';
import { drawOpticalStar } from '../render/StarPSFAtlas';

const COPY = instrumentCopy('horizon_seam_stitcher');
import { angleDiffRad, clamp, lerp } from '../tactilePhysics';
import type {
  CosmicPlateId,
  HudActionButtonSpec,
  InstrumentFieldGuide,
  InstrumentHint,
  MinigameVariantSpec,
  SpectralClass,
} from '../types';

type GalaxyMorph = 'spiral' | 'lenticular' | 'ring' | 'pair';

interface HorizonGalaxy {
  rx: number; // local normalized offset relative to patch center
  ry: number;
  morph: GalaxyMorph;
  tilt: number;
  spiralChirality: 1 | -1;
  size: number;
  spectralClass: SpectralClass;
  tintHex: string;
  isForegroundDecoy?: boolean;
}

interface SeamVariantProfile {
  flipAxis: 'horizontal' | 'vertical';
  hasScaleDriftStage3: boolean;
  hasForegroundDecoys: boolean;
  raLabelNorth: string;
  raLabelSouth: string;
}

const SEAM_VARIANTS: readonly MinigameVariantSpec[] = [
  { index: 0, id: 'horizon_seam_stitcher_v1', label: 'HUDF Mosaic Rift', plateId: 'hudf' },
  { index: 1, id: 'horizon_seam_stitcher_v2', label: 'SMACS Facet Join', plateId: 'smacs' },
  { index: 2, id: 'horizon_seam_stitcher_v3', label: 'M57 Polar Seam', plateId: 'ring_m57' },
  { index: 3, id: 'horizon_seam_stitcher_v4', label: '93-BLY Horizon Stitch', plateId: 'hudf' },
];

const VARIANT_PROFILES: readonly SeamVariantProfile[] = [
  {
    flipAxis: 'horizontal',
    hasScaleDriftStage3: false,
    hasForegroundDecoys: false,
    raLabelNorth: 'N-POLE · RA 03h32m +27°',
    raLabelSouth: 'S-ANTIPODE · RA 15h32m -27°',
  },
  {
    flipAxis: 'horizontal',
    hasScaleDriftStage3: false,
    hasForegroundDecoys: true,
    raLabelNorth: 'SMACS-N · RA 07h23m +73°',
    raLabelSouth: 'ANTIPODE · RA 19h23m -73°',
  },
  {
    flipAxis: 'vertical',
    hasScaleDriftStage3: false,
    hasForegroundDecoys: false,
    raLabelNorth: 'LYRA-N · RA 18h53m +33°',
    raLabelSouth: 'ANTIPODE · RA 06h53m -33°',
  },
  {
    flipAxis: 'horizontal',
    hasScaleDriftStage3: true,
    hasForegroundDecoys: false,
    raLabelNorth: 'SOL+10ly N · 93.0 Gly',
    raLabelSouth: 'ANTIPODE · Δ=180.0°',
  },
];

/**
 * SEM-17 — Horizon Seam Stitcher (Lore Signature Instrument)
 * Translate, rotate to non-zero galactic skew, mirror-flip chiral galaxies, and match
 * subtle 10-ly Sol–Centauri off-center scale drift across antipodal 93-BLY sky tiles —
 * proving the synthetic spherical enclosure seam.
 */
export class HorizonSeamStitcherGame extends BaseCosmicMinigame {
  readonly id = 'horizon_seam_stitcher';
  readonly title = 'HORIZON SEAM STITCHER';
  readonly subtitle = 'Antipodal 93-BLY Sky Overlap';
  readonly instrumentCode = 'SEM-17';
  readonly platePool: readonly CosmicPlateId[] = ['hudf', 'smacs', 'ring_m57'];
  readonly variants = SEAM_VARIANTS;

  private variantProfile: SeamVariantProfile = VARIANT_PROFILES[0];
  private galaxies: HorizonGalaxy[] = [];
  private northNx = 0.56;
  private northNy = 0.43;
  private patchNx = 0.28;
  private patchNy = 0.48;
  private targetRot = 0;
  private patchRot = 0;
  private targetScale = 1.0;
  private patchScale = 1.0;
  private targetFlipped = false;
  private patchFlipped = false;

  private dragMode: 'patch' | 'bezel_rot' | 'scale' | null = null;
  private hoverZone: 'patch' | 'bezel_rot' | 'scale' | null = null;
  private dragOffsetX = 0;
  private dragOffsetY = 0;
  private rotDragStartAng = 0;
  private rotDragStartVal = 0;
  private scaleDragStartDist = 0;
  private scaleDragStartVal = 1.0;
  private lastShowcaseSig = '';
  private lastOverlapCount = 0;
  private flipAnimT = 1;

  protected onMount(): void {
    this.lockHoldTargetSec = 0.92;
    this.variantProfile = VARIANT_PROFILES[this.iterationIndex % VARIANT_PROFILES.length];
    preloadGalaxyStamps();
  }

  private getPosTolPx(): number {
    const base = Math.min(this.width, this.height);
    if (this.profile.vibe === 'warm') return base * 0.038;
    if (this.profile.vibe === 'cold') return base * 0.022;
    return base * 0.029;
  }

  private getRotTolRad(): number {
    if (this.profile.vibe === 'warm') return 0.145;
    if (this.profile.vibe === 'cold') return 0.088;
    return 0.115;
  }

  private getScaleTol(): number {
    if (this.profile.vibe === 'warm') return 0.068;
    if (this.profile.vibe === 'cold') return 0.042;
    return 0.054;
  }

  private isScaleActive(): boolean {
    return this.stage === 3 && this.variantProfile.hasScaleDriftStage3;
  }

  protected onSetupStage(stage: 1 | 2 | 3, rng: () => number): void {
    this.dragMode = null;
    this.hoverZone = null;
    this.lastOverlapCount = 0;
    this.flipAnimT = 1;
    if (this.canvas?.style) this.canvas.style.cursor = 'default';

    this.northNx = 0.54 + (rng() - 0.5) * 0.1;
    this.northNy = 0.41 + (rng() - 0.5) * 0.07;
    this.patchNx = 0.27 + rng() * 0.07;
    this.patchNy = 0.44 + (rng() - 0.5) * 0.08;

    // Non-zero randomized target rotation on Stages 2–3 (never hardcoded 0°!)
    if (stage === 1) {
      this.targetRot = 0;
      this.patchRot = 0;
    } else {
      const sign = rng() > 0.5 ? 1 : -1;
      this.targetRot = sign * (0.32 + rng() * 0.72); // +-18°..+-60°
      // Place initial rotation at least 0.52 rad (~30°) away inside [-pi/2, pi/2]
      let startRot = this.targetRot - sign * (0.58 + rng() * 0.42);
      if (Math.abs(startRot) > Math.PI * 0.47) {
        startRot = clamp(-this.targetRot * 0.85, -Math.PI * 0.45, Math.PI * 0.45);
      }
      this.patchRot = startRot;
    }

    this.targetFlipped = stage === 3;
    this.patchFlipped = false;

    if (stage === 3 && this.variantProfile.hasScaleDriftStage3) {
      this.targetScale = rng() > 0.5 ? 1.14 : 0.86;
      this.patchScale = this.targetScale > 1 ? 0.82 : 1.18;
    } else {
      this.targetScale = 1.0;
      this.patchScale = 1.0;
    }

    const morphPool: readonly GalaxyMorph[] = ['spiral', 'lenticular', 'ring', 'pair'];
    const specPool: readonly { cls: SpectralClass; hex: string }[] = [
      { cls: 'G', hex: '#ffe2ad' },
      { cls: 'B', hex: '#9ed6ff' },
      { cls: 'K', hex: '#ffba7d' },
      { cls: 'A', hex: '#dceeff' },
      { cls: 'M', hex: '#ff966e' },
      { cls: 'F', hex: '#fff4de' },
    ];

    const repeatingCount = stage === 1 ? 4 : stage === 2 ? 5 : 6;
    this.galaxies = [];
    // Asymmetric constellation so handedness & rotation are unmistakably distinct
    for (let i = 0; i < repeatingCount; i++) {
      const a = (i * Math.PI * 2) / repeatingCount + (i % 2 === 0 ? 0.14 : -0.22) + rng() * 0.25;
      const r = 0.048 + (i === 0 ? 0.105 : 0.03 + rng() * 0.095);
      const sp = specPool[i % specPool.length];
      this.galaxies.push({
        rx: Math.cos(a) * r,
        ry: Math.sin(a) * r,
        morph: morphPool[i % morphPool.length],
        tilt: (rng() - 0.5) * Math.PI,
        spiralChirality: i % 2 === 0 ? 1 : -1,
        size: 7.5 + (i % 3) * 2.2,
        spectralClass: sp.cls,
        tintHex: sp.hex,
      });
    }

    // Variant 2 (SMACS Facet Join): Stage 3 adds 2 non-repeating foreground stars on North template
    if (stage === 3 && this.variantProfile.hasForegroundDecoys) {
      for (let d = 0; d < 2; d++) {
        const a = d * Math.PI + 0.65 + rng() * 0.4;
        const r = 0.16 + rng() * 0.035;
        this.galaxies.push({
          rx: Math.cos(a) * r,
          ry: Math.sin(a) * r,
          morph: 'ring',
          tilt: 0,
          spiralChirality: 1,
          size: 5.5,
          spectralClass: 'O',
          tintHex: '#a8ccff',
          isForegroundDecoy: true,
        });
      }
    }

    this.syncShowcaseCoupling(true);
  }

  onHelperAction(actionId: string): void {
    if (actionId === 'mirror_flip' && this.stage === 3 && !this.completed && this.stageClearTimer <= 0) {
      this.toggleMirrorFlip();
    }
  }

  protected getHelperActionSpec(): HudActionButtonSpec | null {
    if (this.stage !== 3) return null;
    const axisTag = this.variantProfile.flipAxis === 'vertical' ? 'V-MIRROR' : 'H-MIRROR';
    return {
      id: 'mirror_flip',
      label: this.patchFlipped ? `${axisTag} FLIPPED ✓` : `MIRROR FLIP [M]`,
      active: this.patchFlipped,
    };
  }

  private toggleMirrorFlip(): void {
    this.patchFlipped = !this.patchFlipped;
    this.flipAnimT = 0;
    this.ctx.audio?.playSolenoidClack(true);
    haptic('vernierTick', 0.72);
    this.particles.emitPhotonSparks(
      this.patchNx * this.width,
      this.patchNy * this.height,
      3,
      34,
      this.palette.secondaryHex
    );
    this.emitHud(true);
  }

  private isFlipMatched(): boolean {
    return this.patchFlipped === this.targetFlipped;
  }

  private isRotMatched(): boolean {
    return Math.abs(angleDiffRad(this.patchRot, this.targetRot)) <= this.getRotTolRad();
  }

  private isScaleMatched(): boolean {
    return !this.isScaleActive() || Math.abs(this.patchScale - this.targetScale) <= this.getScaleTol();
  }

  private getPosErrorPx(): number {
    const dx = (this.patchNx - this.northNx) * this.width;
    const dy = (this.patchNy - this.northNy) * this.height;
    return Math.hypot(dx, dy);
  }

  private isAlignedNow(): boolean {
    return (
      this.isFlipMatched() &&
      this.isRotMatched() &&
      this.isScaleMatched() &&
      this.getPosErrorPx() <= this.getPosTolPx()
    );
  }

  private computeCorrelation01(): number {
    const scale = Math.max(1, Math.min(this.width, this.height));
    const posScore = clamp(1 - this.getPosErrorPx() / (scale * 0.34), 0, 1);
    const rotScore = this.stage === 1 ? 1 : clamp(1 - Math.abs(angleDiffRad(this.patchRot, this.targetRot)) / 1.2, 0, 1);
    const flipScore = this.isFlipMatched() ? 1 : 0.35;
    const scaleScore = this.isScaleActive() ? clamp(1 - Math.abs(this.patchScale - this.targetScale) / 0.35, 0, 1) : 1;
    return clamp(posScore * 0.48 + rotScore * 0.28 + scaleScore * 0.14 + flipScore * 0.1, 0, 1);
  }

  private getPatchRadiusPx(): number {
    return Math.min(this.width, this.height) * (this.compact ? 0.22 : 0.21);
  }

  private classifyPatchRingHit(px: number, py: number): 'scale' | 'bezel_rot' | 'patch' {
    const pCx = this.patchNx * this.width;
    const pCy = this.patchNy * this.height;
    const patchR = this.getPatchRadiusPx();
    const distFromPatch = Math.hypot(px - pCx, py - pCy);

    if (this.isScaleActive() && distFromPatch >= patchR + 12 && distFromPatch <= patchR + 36) {
      return 'scale';
    }
    const rotBandHalf = this.isScaleActive() ? 12 : 16;
    if (this.stage >= 2 && Math.abs(distFromPatch - patchR) <= rotBandHalf) {
      return 'bezel_rot';
    }
    return 'patch';
  }

  protected onPointerDown(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;

    const pCx = this.patchNx * this.width;
    const pCy = this.patchNy * this.height;
    const distFromPatch = Math.hypot(ev.x - pCx, ev.y - pCy);
    const zone = this.classifyPatchRingHit(ev.x, ev.y);

    if (zone === 'scale') {
      this.dragMode = 'scale';
      this.hoverZone = 'scale';
      this.scaleDragStartDist = distFromPatch;
      this.scaleDragStartVal = this.patchScale;
      if (this.canvas?.style) this.canvas.style.cursor = 'ew-resize';
      haptic('vernierTick', 0.48);
      return;
    }

    if (zone === 'bezel_rot') {
      this.dragMode = 'bezel_rot';
      this.hoverZone = 'bezel_rot';
      this.rotDragStartAng = Math.atan2(ev.y - pCy, ev.x - pCx);
      this.rotDragStartVal = this.patchRot;
      if (this.canvas?.style) this.canvas.style.cursor = 'grabbing';
      haptic('vernierTick', 0.5);
      return;
    }

    this.dragMode = 'patch';
    this.hoverZone = 'patch';
    this.dragOffsetX = ev.x / Math.max(1, this.width) - this.patchNx;
    this.dragOffsetY = ev.y / Math.max(1, this.height) - this.patchNy;
    if (this.canvas?.style) this.canvas.style.cursor = 'grabbing';
  }

  protected onPointerMove(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;

    const pCx = this.patchNx * this.width;
    const pCy = this.patchNy * this.height;

    if (!this.dragMode) {
      const distFromPatch = Math.hypot(ev.x - pCx, ev.y - pCy);
      const patchR = this.getPatchRadiusPx();
      const zone = this.classifyPatchRingHit(ev.x, ev.y);
      if (zone === 'scale') {
        this.hoverZone = 'scale';
        if (this.canvas?.style) this.canvas.style.cursor = 'ew-resize';
      } else if (zone === 'bezel_rot') {
        this.hoverZone = 'bezel_rot';
        if (this.canvas?.style) this.canvas.style.cursor = 'grab';
      } else if (distFromPatch < patchR) {
        this.hoverZone = 'patch';
        if (this.canvas?.style) this.canvas.style.cursor = 'grab';
      } else {
        this.hoverZone = null;
        if (this.canvas?.style) this.canvas.style.cursor = 'default';
      }
      return;
    }

    if (this.dragMode === 'scale') {
      const curDist = Math.hypot(ev.x - pCx, ev.y - pCy);
      let nextScale = clamp(this.scaleDragStartVal + (curDist - this.scaleDragStartDist) / 68, 0.72, 1.28);
      const snapTol = 0.025 * this.profile.detentWellScale;
      if (Math.abs(nextScale - this.targetScale) < snapTol) {
        nextScale = lerp(nextScale, this.targetScale, 0.42);
      }
      this.patchScale = nextScale;
      return;
    }

    if (this.dragMode === 'bezel_rot') {
      const curAng = Math.atan2(ev.y - pCy, ev.x - pCx);
      const delta = angleDiffRad(curAng, this.rotDragStartAng);
      let nextRot = clamp(this.rotDragStartVal + delta, -Math.PI * 0.5, Math.PI * 0.5);
      const snapTol = 0.09 * this.profile.detentWellScale;
      if (Math.abs(angleDiffRad(nextRot, this.targetRot)) < snapTol) {
        nextRot = lerp(nextRot, this.targetRot, 0.42);
      }
      this.patchRot = nextRot;
      return;
    }

    if (this.dragMode === 'patch') {
      let nx = clamp(ev.x / Math.max(1, this.width) - this.dragOffsetX, 0.14, 0.86);
      let ny = clamp(ev.y / Math.max(1, this.height) - this.dragOffsetY, 0.2, 0.68);
      // ONLY apply magnetic position snap if mirror flip & rotation are already matched!
      if (this.isFlipMatched() && Math.abs(angleDiffRad(this.patchRot, this.targetRot)) <= this.getRotTolRad() * 1.4) {
        const snapPx = this.getPosTolPx() * 1.35 * this.profile.detentWellScale;
        const dPx = Math.hypot((nx - this.northNx) * this.width, (ny - this.northNy) * this.height);
        if (dPx < snapPx) {
          nx = lerp(nx, this.northNx, 0.42);
          ny = lerp(ny, this.northNy, 0.42);
        }
      }
      this.patchNx = nx;
      this.patchNy = ny;
    }
  }

  protected onPointerUp(): void {
    this.dragMode = null;
    if (this.canvas?.style) {
      this.canvas.style.cursor =
        this.hoverZone === 'scale'
          ? 'ew-resize'
          : this.hoverZone === 'bezel_rot' || this.hoverZone === 'patch'
          ? 'grab'
          : 'default';
    }
  }

  protected onWheel(deltaY: number): boolean {
    if (this.stage < 2 || this.stageClearTimer > 0) return false;
    if (this.isScaleActive() && this.hoverZone === 'scale') {
      const dir = deltaY > 0 ? -1 : 1;
      this.patchScale = clamp(this.patchScale + dir * 0.032, 0.72, 1.28);
      return true;
    }
    const dir = deltaY > 0 ? 1 : -1;
    this.patchRot = clamp(this.patchRot + dir * 0.06, -Math.PI * 0.5, Math.PI * 0.5);
    return true;
  }

  protected onKeyDown(e: KeyboardEvent): void {
    if (this.stageClearTimer > 0) return;
    if ((e.key === 'm' || e.key === 'M' || e.code === 'Space') && this.stage === 3 && !e.repeat) {
      e.preventDefault();
      this.toggleMirrorFlip();
      return;
    }
    const rotStep = e.shiftKey ? 0.03 : 0.075;
    if (this.stage >= 2 && (e.key === 'q' || e.key === 'Q')) {
      e.preventDefault();
      this.patchRot = clamp(this.patchRot - rotStep, -Math.PI * 0.5, Math.PI * 0.5);
      return;
    }
    if (this.stage >= 2 && (e.key === 'e' || e.key === 'E')) {
      e.preventDefault();
      this.patchRot = clamp(this.patchRot + rotStep, -Math.PI * 0.5, Math.PI * 0.5);
      return;
    }
    if (this.isScaleActive() && (e.key === '-' || e.key === '_' || e.key === '[' || e.key === 'z' || e.key === 'Z')) {
      e.preventDefault();
      const scStep = e.shiftKey ? 0.015 : 0.035;
      this.patchScale = clamp(this.patchScale - scStep, 0.72, 1.28);
      return;
    }
    if (this.isScaleActive() && (e.key === '=' || e.key === '+' || e.key === ']' || e.key === 'x' || e.key === 'X')) {
      e.preventDefault();
      const scStep = e.shiftKey ? 0.015 : 0.035;
      this.patchScale = clamp(this.patchScale + scStep, 0.72, 1.28);
      return;
    }
    const moveStep = e.shiftKey ? 0.008 : 0.018;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      this.patchNx = clamp(this.patchNx - moveStep, 0.14, 0.86);
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      this.patchNx = clamp(this.patchNx + moveStep, 0.14, 0.86);
    } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      this.patchNy = clamp(this.patchNy - moveStep, 0.2, 0.68);
    } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      e.preventDefault();
      this.patchNy = clamp(this.patchNy + moveStep, 0.2, 0.68);
    }
  }

  private transformPatchGalaxy(
    g: HorizonGalaxy,
    scalePx: number
  ): { x: number; y: number } {
    const flipMismatch = this.patchFlipped !== this.targetFlipped;
    const fx = flipMismatch && this.variantProfile.flipAxis === 'horizontal' ? -g.rx : g.rx;
    const fy = flipMismatch && this.variantProfile.flipAxis === 'vertical' ? -g.ry : g.ry;
    const relRot = this.patchRot - this.targetRot;
    const relScale = this.patchScale / Math.max(0.5, this.targetScale);
    const sx = fx * scalePx * relScale;
    const sy = fy * scalePx * relScale;
    return {
      x: sx * Math.cos(relRot) - sy * Math.sin(relRot),
      y: sx * Math.sin(relRot) + sy * Math.cos(relRot),
    };
  }

  private syncShowcaseCoupling(force: boolean): void {
    if (!this.ctx.showcase) return;
    const corr = this.computeCorrelation01();
    const sig = `${Math.round(corr * 30)}:${this.stage}`;
    if (!force && sig === this.lastShowcaseSig) return;
    this.lastShowcaseSig = sig;
    this.ctx.showcase.applyInstrumentPatch({
      progress: this.getStageProgress01(),
      seamReveal: clamp((corr - 0.35) / 0.65, 0, 1),
    });
  }

  protected onUpdate(dt: number): void {
    if (this.flipAnimT < 1) {
      this.flipAnimT = Math.min(1, this.flipAnimT + dt / 0.28);
    }
    if (this.stageClearTimer > 0) return;

    // Count individual galaxy overlaps for tactile micro-feedback chimes
    const scalePx = Math.min(this.width, this.height);
    const nCx = this.northNx * this.width;
    const nCy = this.northNy * this.height;
    const pCx = this.patchNx * this.width;
    const pCy = this.patchNy * this.height;
    let overlaps = 0;
    for (let i = 0; i < this.galaxies.length; i++) {
      const g = this.galaxies[i];
      if (g.isForegroundDecoy) continue;
      const off = this.transformPatchGalaxy(g, scalePx);
      const d = Math.hypot(pCx + off.x - (nCx + g.rx * scalePx), pCy + off.y - (nCy + g.ry * scalePx));
      if (d <= 14) overlaps++;
    }
    if (overlaps > this.lastOverlapCount) {
      this.ctx.audio?.playProximityTick?.(overlaps / Math.max(1, this.galaxies.length), 0);
    }
    this.lastOverlapCount = overlaps;

    this.syncShowcaseCoupling(false);

    if (this.isAlignedNow()) {
      this.lockHoldSec += dt;
      if (this.lockHoldSec >= this.lockHoldTargetSec) {
        this.triggerStageClear(
          `93-BLY ANTIPODAL SEAM ${this.stage}/${this.maxStages} PROVEN`,
          0.6,
          nCx,
          nCy
        );
      }
    } else {
      this.lockHoldSec = Math.max(0, this.lockHoldSec - dt * 1.6);
    }
  }

  protected onAllStagesCleared(): void {
    this.finishWithMastery({
      proofFragmentSuffix: 'horizonseam',
      dossierSnippet: fillCopy(COPY.dossier, { target: this.ctx.targetName }),
      telemetrySummary: `Antipodal Seam · ${this.elapsedSec.toFixed(1)}s`,
      physicalPrinciple: 'Antipodal Spherical Enclosure Projection Symmetry (Δ = 180.0° · 93.0 Gly)',
      thresholds: { maxCleanMistakes: 2, maxCleanAssists: 2 },
    });
  }

  protected getStageProgress01(): number {
    if (this.completed) return 1;
    return clamp((this.stage - 1 + this.computeCorrelation01()) / 3, 0, 1);
  }

  protected getPromptText(): string {
    if (this.stage === 1) return COPY.s1;
    if (this.stage === 2) return COPY.s2;
    return COPY.s3;
  }

  /**
   * Renders a real feathered JWST/Hubble galaxy cutout stamp layered with subtle
   * chiral spiral / ring optical structure so orientation & mirror flips stay crystal-clear
   * while completely replacing cartoon wireframe squiggles.
   */
  private drawMiniGalaxy(
    c2d: CanvasRenderingContext2D,
    x: number,
    y: number,
    g: HorizonGalaxy,
    rotRad: number,
    scaleMul: number,
    flipSignX: number,
    flipSignY: number,
    tintHex: string,
    alpha: number,
    isOverlayPlate: boolean
  ): void {
    // 100% real feathered JWST/Hubble photographic galaxy cutouts (natural aspect, zero marbles!)
    const r = Math.max(20, g.size * scaleMul * 1.9);
    const stampIdx = g.morph === 'spiral' ? (g.spiralChirality > 0 ? 0 : 4) : g.morph === 'ring' ? 1 : g.morph === 'lenticular' ? 2 : 3;
    const aspectY = g.morph === 'lenticular' ? 0.48 : g.morph === 'ring' ? 0.78 : g.morph === 'pair' ? 0.68 : 0.74;
    c2d.save();
    c2d.translate(x, y);
    c2d.rotate(rotRad + g.tilt);
    c2d.scale(flipSignX, flipSignY * aspectY);
    drawRealGalaxyStamp(c2d, stampIdx, 0, 0, r * 1.15, {
      alpha: clamp(alpha * 0.92, 0, 1),
      tintHex: isOverlayPlate ? tintHex : g.tintHex,
      additive: true,
    });
    c2d.scale(1, 1 / aspectY);
    // Subtle etched Zeiss astrometric registration cross-ticks (micro-precision, zero clipart!)
    c2d.strokeStyle = tintHex;
    c2d.globalAlpha = alpha * 0.36;
    c2d.lineWidth = 0.8;
    const t0 = r * 0.56;
    const t1 = r * 0.76;
    c2d.beginPath();
    c2d.moveTo(-t1, 0); c2d.lineTo(-t0, 0); c2d.moveTo(t0, 0); c2d.lineTo(t1, 0);
    c2d.moveTo(0, -t1 * aspectY); c2d.lineTo(0, -t0 * aspectY); c2d.moveTo(0, t0 * aspectY); c2d.lineTo(0, t1 * aspectY);
    c2d.stroke();
    c2d.restore();
  }

  protected onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const compact = this.compact;
    const scalePx = Math.min(w, h);
    const aligned = this.isAlignedNow();
    const corr = this.computeCorrelation01();
    const nCx = this.northNx * w;
    const nCy = this.northNy * h;
    const pCx = this.patchNx * w;
    const pCy = this.patchNy * h;
    const patchR = this.getPatchRadiusPx();

    this.drawBackdropAndAmbient(c2d, w, h, {
      blurPx: 2.5,
      alpha: 0.54,
      brightness: 0.86,
      tintAlpha: 0.38,
      gridAlpha: 0,
      reticleDuck: { cx: pCx, cy: pCy, r: patchR + 18 },
    });
    // Subtle spherical RA/DEC meridian curves (replaces flat graph-paper grid!)
    c2d.save();
    c2d.strokeStyle = aligned ? `rgba(${this.palette.lockRgb}, 0.22)` : this.palette.mode === 'cold' ? 'rgba(158, 214, 240, 0.14)' : 'rgba(218, 200, 174, 0.08)';
    c2d.lineWidth = 0.8;
    for (let k = -2; k <= 2; k++) {
      c2d.beginPath();
      c2d.ellipse?.(w * 0.5, h * 0.5, w * 0.62, Math.max(40, Math.abs(k) * h * 0.22 + 52), 0, 0, Math.PI * 2);
      c2d.stroke();
    }
    c2d.restore();

    // Multi-facet geodesic 93-BLY spherical enclosure lattice emerging as alignment climbs
    const seamVis = aligned ? 1 : clamp((corr - 0.58) / 0.42, 0, 1);
    if (seamVis > 0.04) {
      const seamCol = aligned ? this.palette.lockHex : this.palette.secondaryHex;
      const facetInnerR = scalePx * 0.33;
      const facetOuterR = scalePx * 0.44;
      c2d.save();
      c2d.strokeStyle = seamCol;
      c2d.globalAlpha = seamVis * (this.palette.mode === 'cold' ? 0.44 : 0.3);
      c2d.lineWidth = aligned ? 1.4 : 0.95;
      if (typeof c2d.setLineDash === 'function') c2d.setLineDash([7, 6]);
      c2d.beginPath();
      for (let ring = 0; ring < 2; ring++) {
        const rad = ring === 0 ? facetInnerR : facetOuterR;
        for (let v = 0; v < 6; v++) {
          const a = (v * Math.PI) / 3 + 0.18;
          const vx = nCx + Math.cos(a) * rad;
          const vy = nCy + Math.sin(a) * rad;
          if (v === 0) c2d.moveTo(vx, vy);
          else c2d.lineTo(vx, vy);
        }
        c2d.closePath();
      }
      for (let v = 0; v < 6; v++) {
        const a = (v * Math.PI) / 3 + 0.18;
        c2d.moveTo(nCx + Math.cos(a) * facetInnerR, nCy + Math.sin(a) * facetInnerR);
        c2d.lineTo(nCx + Math.cos(a) * facetOuterR, nCy + Math.sin(a) * facetOuterR);
      }
      c2d.stroke();
      if (typeof c2d.setLineDash === 'function') c2d.setLineDash([]);
      c2d.restore();
    }

    // Fixed North Horizon Template Galaxies (warm amber-gold photographic register)
    for (let i = 0; i < this.galaxies.length; i++) {
      const g = this.galaxies[i];
      const gx = nCx + g.rx * scalePx;
      const gy = nCy + g.ry * scalePx;
      if (g.isForegroundDecoy) {
        drawOpticalStar(c2d, gx, gy, 5.2, {
          spectralClass: 'O',
          spikes: 4,
          alpha: 0.82,
          vibeMode: this.palette.mode,
        });
      } else {
        this.drawMiniGalaxy(c2d, gx, gy, g, 0, 1, 1, 1, g.tintHex, 0.92, false);
      }
    }

    // North Horizon Zeiss reference bezel + label (cool ice-slate in Cold mode, warm amber-gold in Warm mode)
    const northCol = this.palette.mode === 'cold' ? '#c8dceb' : '#ffd79b';
    drawZeissBezel(c2d, nCx, nCy, patchR, aligned ? this.palette.lockHex : northCol, {
      alpha: aligned ? 0.52 : 0.24,
      tickCount: 36,
      majorEvery: 6,
      innerRingOffset: 0,
      lineWidth: 0.9,
    });
    c2d.save();
    c2d.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c2d.fillStyle = this.palette.mode === 'cold' ? 'rgba(208, 228, 244, 0.84)' : 'rgba(255, 224, 174, 0.78)';
    c2d.textAlign = 'center';
    c2d.fillText(this.variantProfile.raLabelNorth, nCx, nCy - patchR - 10);
    c2d.restore();

    // Draggable South-Sky Translucent Photographic Comparison Lens with optical-prism mirror flip squash!
    const flipMismatch = this.patchFlipped !== this.targetFlipped;
    const flipSignX = flipMismatch && this.variantProfile.flipAxis === 'horizontal' ? -1 : 1;
    const flipSignY = flipMismatch && this.variantProfile.flipAxis === 'vertical' ? -1 : 1;
    const flipSquash = this.flipAnimT < 1 ? Math.max(0.06, Math.abs(Math.cos(this.flipAnimT * Math.PI))) : 1;
    const drawScaleX = flipSignX * (this.variantProfile.flipAxis === 'horizontal' ? flipSquash : 1);
    const drawScaleY = flipSignY * (this.variantProfile.flipAxis === 'vertical' ? flipSquash : 1);
    const relRot = this.patchRot - this.targetRot;
    const relScale = this.patchScale / Math.max(0.5, this.targetScale);

    c2d.save();
    c2d.beginPath();
    c2d.arc(pCx, pCy, patchR, 0, Math.PI * 2);
    c2d.fillStyle = aligned ? `rgba(${this.palette.lockRgb}, 0.14)` : 'rgba(10, 22, 38, 0.36)';
    c2d.fill();
    c2d.clip?.();

    // Clipped rotated/mirrored cached sky plate slice inside the comparison lens (0ms ctx.filter!)
    const platePair = getPlateCanvasPair(this.activePlateId, w, h);
    if (platePair && typeof c2d.drawImage === 'function') {
      c2d.save();
      c2d.translate(pCx, pCy);
      c2d.rotate(relRot);
      c2d.scale(drawScaleX * relScale, drawScaleY * relScale);
      c2d.globalAlpha = aligned ? 0.34 : 0.22;
      c2d.drawImage(platePair.sharp, -nCx, -nCy, w, h);
      c2d.restore();
    }

    // Translucent cyan-register South-Sky copies of the repeating high-z galaxies
    for (let i = 0; i < this.galaxies.length; i++) {
      const g = this.galaxies[i];
      if (g.isForegroundDecoy) continue;
      const off = this.transformPatchGalaxy(g, scalePx);
      const squashedOffX =
        this.variantProfile.flipAxis === 'horizontal' ? off.x * flipSquash : off.x;
      const squashedOffY =
        this.variantProfile.flipAxis === 'vertical' ? off.y * flipSquash : off.y;
      const gx = pCx + squashedOffX;
      const gy = pCy + squashedOffY;
      const dToNorth = Math.hypot(pCx + off.x - (nCx + g.rx * scalePx), pCy + off.y - (nCy + g.ry * scalePx));
      const matchedThis = this.flipAnimT >= 0.9 && dToNorth <= 14;
      const overlayCol = matchedThis ? this.palette.lockHex : '#8be0ff';

      this.drawMiniGalaxy(
        c2d,
        gx,
        gy,
        g,
        relRot,
        relScale,
        drawScaleX,
        drawScaleY,
        overlayCol,
        matchedThis ? 0.96 : 0.82,
        true
      );

      // Subtle hairline alignment bracket when an individual galaxy fuses
      if (matchedThis) {
        c2d.strokeStyle = this.palette.lockHex;
        c2d.globalAlpha = 0.72;
        c2d.lineWidth = 1.2;
        c2d.beginPath();
        c2d.arc(gx, gy, g.size + 4.5, 0, Math.PI * 2);
        c2d.stroke();
      }
    }
    c2d.restore();

    // Comparison Lens Machined Zeiss Rotation Bezel + Outer Concentric Scale Ring (V4 Stage 3)
    const rotMatched = this.isRotMatched();
    const rotActive = this.dragMode === 'bezel_rot' || this.hoverZone === 'bezel_rot';
    const bezelCol = aligned
      ? this.palette.lockHex
      : this.stage >= 2 && rotMatched
      ? this.palette.lockHex
      : this.palette.accentHex;

    if (this.stage >= 2) {
      c2d.save();
      c2d.strokeStyle = rotMatched
        ? `rgba(${this.palette.lockRgb}, 0.22)`
        : rotActive
        ? `rgba(${this.palette.accentRgb}, 0.22)`
        : 'rgba(186, 218, 244, 0.1)';
      c2d.lineWidth = rotActive ? 9 : 6.5;
      c2d.beginPath();
      c2d.arc(pCx, pCy, patchR, 0, Math.PI * 2);
      c2d.stroke();

      // 24 degree ticks around Zeiss rotation bezel
      c2d.strokeStyle = rotMatched ? `rgba(${this.palette.lockRgb}, 0.55)` : 'rgba(205, 228, 248, 0.34)';
      c2d.lineWidth = 1;
      c2d.beginPath();
      for (let t = 0; t < 24; t++) {
        const a = (t / 24) * Math.PI * 2;
        const maj = t % 6 === 0;
        const inner = patchR - (maj ? 5.5 : 3);
        const outer = patchR + (maj ? 5.5 : 3);
        c2d.moveTo(pCx + Math.cos(a) * inner, pCy + Math.sin(a) * inner);
        c2d.lineTo(pCx + Math.cos(a) * outer, pCy + Math.sin(a) * outer);
      }
      c2d.stroke();

      // Mint target alignment tick on bezel
      const targetTickAng = this.targetRot - Math.PI * 0.5;
      c2d.strokeStyle = rotMatched ? this.palette.lockHex : `rgba(${this.palette.lockRgb}, 0.58)`;
      c2d.lineWidth = rotMatched ? 2.2 : 1.4;
      c2d.beginPath();
      c2d.moveTo(pCx + Math.cos(targetTickAng) * (patchR - 7), pCy + Math.sin(targetTickAng) * (patchR - 7));
      c2d.lineTo(pCx + Math.cos(targetTickAng) * (patchR + 8.5), pCy + Math.sin(targetTickAng) * (patchR + 8.5));
      c2d.stroke();
      c2d.restore();
    }

    drawGlowStroke(
      c2d,
      (ctx) => {
        ctx.arc(pCx, pCy, patchR, 0, Math.PI * 2);
      },
      bezelCol,
      aligned || (this.stage >= 2 && rotMatched) ? 2.2 : 1.5,
      { outerAlpha: aligned || rotActive ? 0.28 : 0.15 }
    );

    c2d.save();
    // Meridian handedness notch & rotation grab bead on rim
    const notchAng = this.patchRot - Math.PI * 0.5;
    const nxRim = pCx + Math.cos(notchAng) * patchR;
    const nyRim = pCy + Math.sin(notchAng) * patchR;
    c2d.strokeStyle = bezelCol;
    c2d.lineWidth = 1.6;
    c2d.beginPath();
    c2d.moveTo(pCx + Math.cos(notchAng) * (patchR - 7), pCy + Math.sin(notchAng) * (patchR - 7));
    c2d.lineTo(pCx + Math.cos(notchAng) * (patchR + 7), pCy + Math.sin(notchAng) * (patchR + 7));
    c2d.stroke();

    if (this.stage >= 2) {
      const pipR = rotActive ? 6.8 : 5.8;
      c2d.fillStyle = '#07101c';
      c2d.beginPath();
      c2d.arc(nxRim, nyRim, pipR, 0, Math.PI * 2);
      c2d.fill();
      c2d.stroke();

      c2d.fillStyle = '#ffffff';
      c2d.beginPath();
      c2d.arc(nxRim, nyRim, 1.7, 0, Math.PI * 2);
      c2d.fill();

      const degDisplay = Math.round((this.patchRot * 180) / Math.PI);
      const degTxt = `${degDisplay >= 0 ? '+' : ''}${degDisplay}°`;
      c2d.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
      c2d.fillStyle = rotMatched ? this.palette.lockHex : this.palette.accentHex;
      c2d.textAlign = 'center';
      c2d.fillText(degTxt, pCx + Math.cos(notchAng) * (patchR - 15), pCy + Math.sin(notchAng) * (patchR - 15) + 3);
    }

    // Distinct Outer Concentric Scale Ring Handle on V4 Stage 3 (patchR + 20px)
    const scaleActive = this.isScaleActive();
    if (scaleActive) {
      const scaleRingR = patchR + 20;
      const scaleMatched = this.isScaleMatched();
      const scaleHovered = this.dragMode === 'scale' || this.hoverZone === 'scale';
      const scaleCol = scaleMatched ? this.palette.lockHex : scaleHovered ? '#ffffff' : this.palette.secondaryHex;

      c2d.strokeStyle = scaleMatched
        ? `rgba(${this.palette.lockRgb}, 0.25)`
        : scaleHovered
        ? `rgba(${this.palette.accentRgb}, 0.24)`
        : 'rgba(186, 218, 244, 0.14)';
      c2d.lineWidth = scaleHovered ? 6 : 4;
      c2d.beginPath();
      c2d.arc(pCx, pCy, scaleRingR, 0, Math.PI * 2);
      c2d.stroke();

      drawGlowStroke(
        c2d,
        (ctx) => {
          ctx.arc(pCx, pCy, scaleRingR, 0, Math.PI * 2);
        },
        scaleCol,
        scaleMatched || scaleHovered ? 1.8 : 1.2,
        { outerWidthMul: 2.4, outerAlpha: scaleMatched || scaleHovered ? 0.26 : 0.12, coreAlpha: 0.9 }
      );

      // Radial ± caliper chevrons on opposite flanks of the outer scale ring
      c2d.strokeStyle = scaleCol;
      c2d.lineWidth = 1.4;
      c2d.beginPath();
      for (const side of [-1, 1]) {
        const cxS = pCx + side * scaleRingR;
        c2d.moveTo(cxS - side * 4, pCy - 4);
        c2d.lineTo(cxS + side * 2, pCy);
        c2d.lineTo(cxS - side * 4, pCy + 4);
        c2d.moveTo(cxS + side * 5, pCy - 4);
        c2d.lineTo(cxS + side * 11, pCy);
        c2d.lineTo(cxS + side * 5, pCy + 4);
      }
      c2d.stroke();

      c2d.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
      c2d.fillStyle = scaleCol;
      c2d.textAlign = 'right';
      c2d.fillText('−', pCx - scaleRingR - 7, pCy + 3);
      c2d.textAlign = 'left';
      c2d.fillText(`+ ${this.patchScale.toFixed(2)}×`, pCx + scaleRingR + 14, pCy + 3);
    }

    // Small chirality parity badge below comparison lens
    const badgeOffset = scaleActive ? patchR + 34 : patchR + 16;
    c2d.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
    c2d.textAlign = 'center';
    c2d.fillStyle = aligned ? this.palette.lockHex : 'rgba(158, 232, 255, 0.82)';
    const parityStr = this.stage === 3 ? (this.patchFlipped ? ' · PARITY INV' : ' · PARITY STD') : '';
    c2d.fillText(`${this.variantProfile.raLabelSouth}${parityStr}`, pCx, pCy + badgeOffset);

    if (this.profile.showNumericDeltas && !compact) {
      c2d.fillStyle = aligned ? this.palette.lockHex : 'rgba(186, 224, 248, 0.68)';
      c2d.fillText(`CORR ${Math.round(corr * 100)}% · 93 BLY`, pCx, pCy + badgeOffset + 11);
    }
    c2d.restore();

    this.drawSharedOverlays(
      c2d,
      w,
      h,
      this.lockHoldSec > 0.02
        ? {
            cx: nCx,
            cy: nCy,
            radius: patchR + 9,
            progress01: this.lockHoldSec / this.lockHoldTargetSec,
          }
        : undefined
    );
  }

  protected solveCurrentStage(_stage: 1 | 2 | 3): void {
    this.patchNx = this.northNx;
    this.patchNy = this.northNy;
    this.patchRot = this.targetRot;
    this.patchScale = this.targetScale;
    this.patchFlipped = this.targetFlipped;
  }

  protected override verifySolved(_stage: 1 | 2 | 3): boolean {
    return this.isAlignedNow();
  }

  getHints(stage: number): readonly InstrumentHint[] {
    const h = uiCopy.instrumentHints.horizonSeam;
    return [
      { afterSec: 22, text: h.flipFirst, applies: () => stage === 3 && !this.isFlipMatched() },
      { afterSec: 26, text: h.rotateNext, applies: () => stage >= 2 && this.isFlipMatched() && !this.isRotMatched() },
      { afterSec: 36, text: h.scaleNext, applies: () => this.isScaleActive() && !this.isScaleMatched() },
    ];
  }

  getFieldGuide(): InstrumentFieldGuide {
    return {
      title: this.title,
      physicalPrinciple:
        'From 10 light-years outside Sol–Centauri, opposite sky hemispheres (Δ = 180.0°) at 93.0 billion light-years display mirrored duplicate high-z galaxies—exposing a finite spherical projection enclosure.',
      goalSummary:
        'Slide, rotate, mirror-flip, and scale-match the translucent South-Sky lens until all repeating distant galaxies fuse 1:1.',
      controlsDesktop:
        'Drag patch interior (or Arrows/WASD) to slide; turn rim bezel (Q/E or wheel); scale via outer ring (Z/X / [/]) on V4 Stage 3; press M to mirror.',
      controlsTouch:
        'Touch-drag patch interior to slide, drag the rim bezel to rotate, drag the outer scale ring on V4 Stage 3, and tap MIRROR FLIP.',
      warmthEffect:
        'Warm H% provides forgiving alignment capture and golden seam glow; Cold H% sharpens angular Δθ telemetry and wireframe enclosure facets.',
    };
  }
}
