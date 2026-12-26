import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';
import { uiCopy } from '../../../content';
import { drawFullSpectrumFan, drawOrganicDustCloud } from '../render/OpticalCraftPrimitives';
const COPY = instrumentCopy('light_dispersion');
import { getAspectFieldBox } from '../core/vernierWidgets';
import { drawSpectralPrismFan } from '../render/InstrumentSprites';
import { drawGlowStroke } from '../render/OpticalDrawUtils';
import { drawOpticalStar } from '../render/StarPSFAtlas';
import { angleDiffRad, clamp, lerp } from '../tactilePhysics';
import type { CosmicPlateId, InstrumentFieldGuide, InstrumentHint, MinigameVariantSpec } from '../types';

interface WavelengthBand {
  key: 'UV' | 'BLU' | 'VIS' | 'HA' | 'IR';
  label: string;
  nm: number;
  refractiveIndex: number;
  color: string;
  rgb: string;
  offsetSign: number;
  piercesDust: boolean;
  targetTx: number;
  targetTy: number;
  hit: boolean;
  blockedByDust: boolean;
  drawDist: number;
  proximity01: number;
}

interface DustCloud {
  tx: number;
  ty: number;
  radius: number;
  extinctionAv: number;
}

interface DispersionVariantProfile {
  emitterTx: number;
  emitterTy: number;
  prismTx: number;
  prismTy: number;
  opticMode: 'prism' | 'grating';
  fourBandStage3: boolean;
  opticLabel: string;
}

const VARIANT_PROFILES: readonly DispersionVariantProfile[] = [
  {
    emitterTx: 0.16,
    emitterTy: 0.45,
    prismTx: 0.56,
    prismTy: 0.45,
    opticMode: 'prism',
    fourBandStage3: false,
    opticLabel: 'CROWN PRISM · CAUCHY n(λ)',
  },
  {
    emitterTx: 0.16,
    emitterTy: 0.24,
    prismTx: 0.56,
    prismTy: 0.46,
    opticMode: 'prism',
    fourBandStage3: false,
    opticLabel: 'OBLIQUE PRISM · AV EXTINCTION',
  },
  {
    emitterTx: 0.16,
    emitterTy: 0.68,
    prismTx: 0.56,
    prismTy: 0.48,
    opticMode: 'prism',
    fourBandStage3: true,
    opticLabel: '4-BAND SPECTROMETER',
  },
  {
    emitterTx: 0.16,
    emitterTy: 0.46,
    prismTx: 0.56,
    prismTy: 0.46,
    opticMode: 'grating',
    fourBandStage3: false,
    opticLabel: 'NIRSPEC GRATING · d sin θ = mλ',
  },
];

const SPREAD_MIN = 0.16;
const SPREAD_MAX = 0.52;

/**
 * DSP-05 — Chromatic Light Disperser
 * Authentic equilateral crown-glass prism (Cauchy dispersion: UV deflects most toward prism base,
 * IR deflects least & penetrates high-Av dust!) plus NIRSpec grating variant, smooth relative
 * 360° drag (zero left-of-prism atan2 flip), tactical Stage 3 dust corridor, and zero shadowBlur/gradients.
 */
export class ChromaticDispersionGame extends BaseCosmicMinigame {
  readonly id = 'light_dispersion';
  readonly title = 'CHROMATIC LIGHT DISPERSER';
  readonly subtitle = 'Wavelength Refraction & Dust Penetration';
  readonly instrumentCode = 'DSP-05';

  readonly platePool: readonly CosmicPlateId[] = ['pillars', 'horsehead', 'carina'];
  readonly variants: readonly MinigameVariantSpec[] = [
    { index: 0, id: 'light_dispersion_v1', label: 'Eagle Pillar Veil', plateId: 'pillars', scenarioTag: 'eagle_pillars' },
    { index: 1, id: 'light_dispersion_v2', label: 'Horsehead Rim Refraction', plateId: 'horsehead', scenarioTag: 'horsehead_wall' },
    { index: 2, id: 'light_dispersion_v3', label: 'Carina IR Window', plateId: 'carina', scenarioTag: 'carina_window' },
    { index: 3, id: 'light_dispersion_v4', label: 'Diffraction Grating Split', plateId: 'pillars', scenarioTag: 'grating_split' },
  ];

  private variantCfg: DispersionVariantProfile = VARIANT_PROFILES[0];
  private emitter = { tx: 0.16, ty: 0.45 };
  private prism = { tx: 0.56, ty: 0.45 };
  private readonly detRadius = 0.66;

  private baseAngle = 0.35;
  private targetBaseAngle = 0;
  private spread = 0.34;
  private targetSpread = 0.34;

  private bands: WavelengthBand[] = [];
  private dustClouds: DustCloud[] = [];
  private dragMode: 'prism' | 'spread' | null = null;
  private hoverZone: 'prism' | 'spread' | null = null;
  private lastDragAngle = 0;
  private spreadDragLastR = 0;
  private lastProximityTickAt = 0;
  private scatterSparkCooldown = 0;
  private accSum = 0;
  private accCount = 0;

  protected override onMount(): void {
    this.lockHoldTargetSec = 0.92;
    this.variantCfg = VARIANT_PROFILES[this.iterationIndex % VARIANT_PROFILES.length];
    this.emitter = { tx: this.variantCfg.emitterTx, ty: this.variantCfg.emitterTy };
    this.prism = { tx: this.variantCfg.prismTx, ty: this.variantCfg.prismTy };
    this.accSum = 0;
    this.accCount = 0;
    this.lastProximityTickAt = 0;
  }

  protected override onSetupStage(stage: 1 | 2 | 3, rng: () => number): void {
    this.dragMode = null;
    this.hoverZone = null;
    this.scatterSparkCooldown = 0;
    if (this.canvas?.style) this.canvas.style.cursor = 'default';

    // Keep all detector rings strictly within safe vertical bounds on 844x390
    // Offset Stage 3 slightly vs Stage 2 so Stage 3 always poses a distinct tactical aim
    const baseRand = stage === 1 ? (rng() - 0.5) * 0.14 : (rng() - 0.5) * 0.18;
    this.targetBaseAngle =
      stage === 3 ? clamp(baseRand + (rng() > 0.5 ? 0.08 : -0.08), -0.22, 0.22) : baseRand;
    this.targetSpread =
      stage === 1
        ? 0.34
        : stage === 2
        ? 0.27 + rng() * 0.14
        : 0.32 + rng() * 0.11;

    this.baseAngle = clamp(
      this.targetBaseAngle + (rng() > 0.5 ? 0.42 : -0.42),
      -0.68,
      0.68
    );
    this.spread =
      stage === 1
        ? this.targetSpread
        : this.targetSpread > 0.35
        ? 0.19
        : 0.48;

    // Cauchy crown-glass prism: n_UV (1.565) > n_VIS (1.519) > n_IR (1.503), so UV deflects
    // further downward (+Y toward thick prism base) while IR deflects least (-Y upper ray).
    // Diffraction grating (V4): d sin θ = mλ flips dispersion so longer IR diffracts widest!
    const isGrating = this.variantCfg.opticMode === 'grating';
    const irSign = isGrating ? 1 : -1;
    const uvSign = isGrating ? -1 : 1;

    let specs: Array<
      Pick<WavelengthBand, 'key' | 'label' | 'nm' | 'refractiveIndex' | 'color' | 'rgb' | 'offsetSign' | 'piercesDust'>
    >;

    if (stage === 3 && this.variantCfg.fourBandStage3) {
      specs = [
        { key: 'IR', label: '1400nm IR', nm: 1400, refractiveIndex: 1.503, color: '#ff7070', rgb: '255, 112, 112', offsetSign: irSign * 1.0, piercesDust: true },
        { key: 'HA', label: '656nm Hα', nm: 656, refractiveIndex: 1.514, color: '#ffb56b', rgb: '255, 181, 107', offsetSign: irSign * 0.33, piercesDust: false },
        { key: 'BLU', label: '460nm B', nm: 460, refractiveIndex: 1.525, color: '#8ad4ff', rgb: '138, 212, 255', offsetSign: uvSign * 0.33, piercesDust: false },
        { key: 'UV', label: '280nm UV', nm: 280, refractiveIndex: 1.565, color: '#b892ff', rgb: '184, 146, 255', offsetSign: uvSign * 1.0, piercesDust: false },
      ];
    } else {
      specs = [
        { key: 'IR', label: '1400nm IR', nm: 1400, refractiveIndex: 1.503, color: '#ff7070', rgb: '255, 112, 112', offsetSign: irSign, piercesDust: true },
        ...(stage >= 2
          ? [{ key: 'VIS' as const, label: '550nm VIS', nm: 550, refractiveIndex: 1.519, color: '#ffd97d', rgb: '255, 217, 125', offsetSign: 0, piercesDust: false }]
          : []),
        { key: 'UV', label: '280nm UV', nm: 280, refractiveIndex: 1.565, color: '#b892ff', rgb: '184, 146, 255', offsetSign: uvSign, piercesDust: false },
      ];
    }

    this.bands = specs.map((sp) => {
      const ang = this.targetBaseAngle + sp.offsetSign * this.targetSpread;
      return {
        ...sp,
        targetTx: this.prism.tx + Math.cos(ang) * this.detRadius,
        targetTy: this.prism.ty + Math.sin(ang) * this.detRadius,
        hit: false,
        blockedByDust: false,
        drawDist: 1.1,
        proximity01: 0,
      };
    });

    // Stage 3: tactical interstellar dust clouds (IR punches through primary cloud;
    // flanking secondary dust knot constrains VIS/UV to thread cleanly without hitting dust!)
    if (stage === 3) {
      const irBand = this.bands[0];
      const irAng = this.targetBaseAngle + irBand.offsetSign * this.targetSpread;
      // In 4-band Stage 3 (V3), HA 656nm sits at 0.67 * targetSpread from IR:
      // placing primaryDust at dist=0.48 with radius=0.068 gives min perp clearance
      // 0.48 * sin(0.67 * 0.32) = 0.102 > 0.068 across 100% of seeds!
      const dustDist = this.variantCfg.fourBandStage3 ? 0.48 : 0.37;
      const dustRad = this.variantCfg.fourBandStage3 ? 0.068 : 0.092;
      const primaryDust: DustCloud = {
        tx: this.prism.tx + Math.cos(irAng) * dustDist,
        ty: this.prism.ty + Math.sin(irAng) * dustDist,
        radius: dustRad,
        extinctionAv: 8.4,
      };
      // Flanking cloud positioned safely outside all non-IR solution rays (clearance >= 0.065)
      const flankAng = this.targetBaseAngle + uvSign * (this.targetSpread + 0.34);
      const flankDust: DustCloud = {
        tx: this.prism.tx + Math.cos(flankAng) * 0.42,
        ty: this.prism.ty + Math.sin(flankAng) * 0.42,
        radius: 0.072,
        extinctionAv: 5.2,
      };
      this.dustClouds = [primaryDust, flankDust];
    } else {
      this.dustClouds = [];
    }

    this.traceDispersion();
  }

  private getFieldBox(w: number, h: number) {
    return getAspectFieldBox(w, h, 1.75, 54, this.compact ? 62 : 72);
  }

  private getCaliperGeometry(box: { left: number; top: number; scale: number }) {
    const prX = box.left + this.prism.tx * box.scale;
    const prY = box.top + this.prism.ty * box.scale;
    const caliperR = this.detRadius * box.scale * 0.85;
    const a0 = this.baseAngle - this.spread;
    const a1 = this.baseAngle + this.spread;
    return {
      prX,
      prY,
      caliperR,
      a0,
      a1,
      p0x: prX + Math.cos(a0) * caliperR,
      p0y: prY + Math.sin(a0) * caliperR,
      p1x: prX + Math.cos(a1) * caliperR,
      p1y: prY + Math.sin(a1) * caliperR,
    };
  }

  private getAngleTol(): number {
    if (this.profile.vibe === 'warm') return 0.095;
    if (this.profile.vibe === 'cold') return 0.064;
    return 0.078;
  }

  private getSpreadTol(): number {
    if (this.profile.vibe === 'warm') return 0.052;
    if (this.profile.vibe === 'cold') return 0.032;
    return 0.042;
  }

  private rayCircleT(rx: number, ry: number, dx: number, dy: number, cx: number, cy: number, r: number): number | null {
    const fx = rx - cx;
    const fy = ry - cy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - r * r;
    const disc = b * b - 4 * c;
    if (disc < 0) return null;
    const t = (-b - Math.sqrt(disc)) * 0.5;
    return t > 0.02 ? t : null;
  }

  private traceDispersion(): void {
    const tol = this.getAngleTol();
    for (let i = 0; i < this.bands.length; i++) {
      const band = this.bands[i];
      const rayAng = this.baseAngle + band.offsetSign * this.spread;
      const dx = Math.cos(rayAng);
      const dy = Math.sin(rayAng);

      let blockedDist = 1.15;
      let blockedByDust = false;

      if (!band.piercesDust) {
        for (let d = 0; d < this.dustClouds.length; d++) {
          const cloud = this.dustClouds[d];
          const hitT = this.rayCircleT(this.prism.tx, this.prism.ty, dx, dy, cloud.tx, cloud.ty, cloud.radius);
          if (hitT !== null && hitT < blockedDist) {
            blockedDist = hitT;
            blockedByDust = true;
          }
        }
      }

      const targetAng = Math.atan2(band.targetTy - this.prism.ty, band.targetTx - this.prism.tx);
      const angErr = Math.abs(angleDiffRad(rayAng, targetAng));
      band.blockedByDust = blockedByDust;
      band.hit = !blockedByDust && angErr <= tol;
      band.proximity01 = blockedByDust ? 0 : clamp(1 - angErr / 0.34, 0, 1);
      band.drawDist = band.hit ? this.detRadius : blockedDist;
    }
  }

  private computeAlignment01(): number {
    if (this.bands.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < this.bands.length; i++) {
      sum += this.bands[i].hit ? 1 : this.bands[i].proximity01 * 0.72;
    }
    return clamp(sum / this.bands.length, 0, 1);
  }

  private isSpreadCaliperHit(
    px: number,
    py: number,
    cal: { prX: number; prY: number; caliperR: number; p0x: number; p0y: number; p1x: number; p1y: number },
    boxScale: number
  ): { hit: boolean; nearPip: boolean } {
    const pipR = 30;
    const nearPip =
      Math.hypot(px - cal.p0x, py - cal.p0y) <= pipR ||
      Math.hypot(px - cal.p1x, py - cal.p1y) <= pipR;
    if (nearPip) return { hit: true, nearPip: true };
    const rPx = Math.hypot(px - cal.prX, py - cal.prY);
    const clickAng = Math.atan2(py - cal.prY, px - cal.prX);
    const outerLimit = this.detRadius * boxScale + 22;
    const hitArc =
      px > cal.prX + 12 &&
      rPx >= cal.caliperR - 24 &&
      rPx <= outerLimit &&
      Math.abs(angleDiffRad(clickAng, this.baseAngle)) <= SPREAD_MAX + 0.28;
    return { hit: hitArc, nearPip: false };
  }

  protected override onPointerDown(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;

    const box = this.getFieldBox(ev.w, ev.h);
    const cal = this.getCaliperGeometry(box);

    if (this.stage >= 2) {
      const { hit, nearPip } = this.isSpreadCaliperHit(ev.x, ev.y, cal, box.scale);
      if (hit) {
        this.dragMode = 'spread';
        this.hoverZone = 'spread';
        if (this.canvas?.style) this.canvas.style.cursor = 'grabbing';
        const curAng = Math.atan2(ev.y - cal.prY, ev.x - cal.prX);
        const curR = Math.hypot(ev.x - cal.prX, ev.y - cal.prY);
        this.lastDragAngle = curAng;
        this.spreadDragLastR = curR;
        if (!nearPip) {
          const absAng = Math.abs(angleDiffRad(curAng, this.baseAngle));
          if (absAng >= SPREAD_MIN * 0.65) {
            let nextSp = clamp(absAng, SPREAD_MIN, SPREAD_MAX);
            if (Math.abs(nextSp - this.targetSpread) < 0.03 * this.profile.detentWellScale) {
              nextSp = lerp(nextSp, this.targetSpread, 0.4);
            }
            this.spread = nextSp;
            this.traceDispersion();
          }
        }
        haptic('vernierTick', 0.45);
        return;
      }
    }

    const tx = (ev.x - box.left) / box.scale;
    const ty = (ev.y - box.top) / box.scale;
    const dx = tx - this.prism.tx;
    const dy = ty - this.prism.ty;
    this.dragMode = 'prism';
    this.hoverZone = 'prism';
    if (this.canvas?.style) this.canvas.style.cursor = 'grabbing';
    this.lastDragAngle = Math.atan2(dy, dx);

    // If user clicks directly on the interior refracted fan, gently snap toward click angle;
    // clicking on or left of the prism enters pure smooth relative rotation (ZERO +/-0.75 flip!).
    if (dx > 0.14) {
      let directAng = clamp(Math.atan2(dy, dx), -0.68, 0.68);
      const diff = angleDiffRad(this.targetBaseAngle, directAng);
      if (Math.abs(diff) < 0.06 * this.profile.detentWellScale) {
        directAng += diff * 0.42;
      }
      this.baseAngle = directAng;
      this.traceDispersion();
    }
    haptic('vernierTick', 0.45);
  }

  protected override onPointerMove(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;

    const box = this.getFieldBox(ev.w, ev.h);
    const cal = this.getCaliperGeometry(box);

    if (!this.dragMode) {
      if (this.stage >= 2 && this.isSpreadCaliperHit(ev.x, ev.y, cal, box.scale).hit) {
        this.hoverZone = 'spread';
        if (this.canvas?.style) this.canvas.style.cursor = 'grab';
      } else {
        this.hoverZone = null;
        if (this.canvas?.style) this.canvas.style.cursor = 'default';
      }
      return;
    }

    if (this.dragMode === 'spread') {
      const curAng = Math.atan2(ev.y - cal.prY, ev.x - cal.prX);
      const curR = Math.hypot(ev.x - cal.prX, ev.y - cal.prY);
      const dAbsAng =
        Math.abs(angleDiffRad(curAng, this.baseAngle)) -
        Math.abs(angleDiffRad(this.lastDragAngle, this.baseAngle));
      const dR = curR - this.spreadDragLastR;
      this.lastDragAngle = curAng;
      this.spreadDragLastR = curR;

      let nextSp = clamp(
        this.spread + dAbsAng + dR / Math.max(80, cal.caliperR * 1.15),
        SPREAD_MIN,
        SPREAD_MAX
      );
      if (Math.abs(nextSp - this.targetSpread) < 0.028 * this.profile.detentWellScale) {
        nextSp = lerp(nextSp, this.targetSpread, 0.28);
      }
      this.spread = nextSp;
      this.traceDispersion();
      const align = this.computeAlignment01();
      if (align > 0.65 && this.elapsedSec - this.lastProximityTickAt > 0.2) {
        this.lastProximityTickAt = this.elapsedSec;
        this.ctx.audio?.playProximityTick?.(align);
      }
      return;
    }

    const tx = (ev.x - box.left) / box.scale;
    const ty = (ev.y - box.top) / box.scale;
    const dx = tx - this.prism.tx;
    const dy = ty - this.prism.ty;
    if (Math.hypot(dx, dy) < 0.035) return;

    const curAng = Math.atan2(dy, dx);
    const delta = angleDiffRad(curAng, this.lastDragAngle);
    this.lastDragAngle = curAng;

    let nextAng = clamp(this.baseAngle + delta, -0.68, 0.68);
    const diff = angleDiffRad(this.targetBaseAngle, nextAng);
    if (Math.abs(diff) < 0.055 * this.profile.detentWellScale) {
      nextAng = clamp(nextAng + diff * 0.25, -0.68, 0.68);
    }
    this.baseAngle = nextAng;
    this.traceDispersion();

    const align = this.computeAlignment01();
    if (align > 0.65 && this.elapsedSec - this.lastProximityTickAt > 0.2) {
      this.lastProximityTickAt = this.elapsedSec;
      this.ctx.audio?.playProximityTick?.(align);
    }
  }

  protected override onPointerUp(): void {
    this.dragMode = null;
    if (this.canvas?.style) {
      this.canvas.style.cursor = this.hoverZone === 'spread' ? 'grab' : 'default';
    }
  }

  protected override onWheel(deltaY: number): boolean {
    if (this.stage < 2 || this.stageClearTimer > 0) return false;
    this.spread = clamp(this.spread + (deltaY > 0 ? -0.014 : 0.014), SPREAD_MIN, SPREAD_MAX);
    this.traceDispersion();
    return true;
  }

  protected override onKeyDown(e: KeyboardEvent): void {
    if (this.stageClearTimer > 0) return;
    const step = e.shiftKey ? 0.015 : 0.035;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.baseAngle = clamp(this.baseAngle - step, -0.68, 0.68);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.baseAngle = clamp(this.baseAngle + step, -0.68, 0.68);
    } else if (this.stage >= 2 && e.key === 'ArrowUp') {
      e.preventDefault();
      this.spread = clamp(this.spread + 0.018, SPREAD_MIN, SPREAD_MAX);
    } else if (this.stage >= 2 && e.key === 'ArrowDown') {
      e.preventDefault();
      this.spread = clamp(this.spread - 0.018, SPREAD_MIN, SPREAD_MAX);
    } else {
      return;
    }
    this.traceDispersion();
  }

  protected override onUpdate(dt: number): void {
    this.scatterSparkCooldown = Math.max(0, this.scatterSparkCooldown - dt);

    const align = this.computeAlignment01();
    this.accSum += align;
    this.accCount += 1;

    // Live harmonic beat synth + 3D dust peel coupling
    this.ctx.audio?.updateBeatSynth({
      beatHz: (1 - align) * 8.4,
      harmonicLock: align,
      warmth: this.profile.harmonicWarmthGain,
      strain: 0,
    });

    this.ctx.showcase?.applyInstrumentPatch({
      progress: clamp((this.stage - 1 + align) / 3, 0, 1),
      dustPeel: align,
      humanity: this.ctx.state.humanity,
    });

    // Live Mie/Rayleigh scatter shimmer sparks when short UV/VIS beams strike dark dust!
    if (this.scatterSparkCooldown <= 0 && this.dustClouds.length > 0) {
      const box = this.getFieldBox(this.width, this.height);
      for (let i = 0; i < this.bands.length; i++) {
        const b = this.bands[i];
        if (b.blockedByDust) {
          this.scatterSparkCooldown = 0.16;
          const ang = this.baseAngle + b.offsetSign * this.spread;
          const sx = box.left + (this.prism.tx + Math.cos(ang) * b.drawDist) * box.scale;
          const sy = box.top + (this.prism.ty + Math.sin(ang) * b.drawDist) * box.scale;
          this.particles.emitSpectralShimmer(sx, sy, 0.25, 2);
          break;
        }
      }
    }

    if (this.stageClearTimer > 0) return;

    const allHit = this.bands.length > 0 && this.bands.every((b) => b.hit);
    if (allHit) {
      if (this.lockHoldSec === 0) {
        this.ctx.audio?.playTumblerClick(0.95, true);
        haptic('proximityPulse', 0.65);
      }
      this.lockHoldSec += dt;
      if (this.lockHoldSec >= this.lockHoldTargetSec) {
        const box = this.getFieldBox(this.width, this.height);
        const px = box.left + this.prism.tx * box.scale;
        const py = box.top + this.prism.ty * box.scale;
        this.particles.emitPhotonSparks(px, py, 5, 44, this.palette.lockHex);
        this.triggerStageClear(
          this.stage === 3 ? 'FULL SPECTRUM DISPERSED' : `SPECTRUM SPLIT ${this.stage}/${this.maxStages} CALIBRATED`,
          this.stage === 3 ? 0 : 0.45,
          px,
          py
        );
      }
    } else {
      this.lockHoldSec = Math.max(0, this.lockHoldSec - dt * 1.8);
    }
  }

  protected override onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const align = this.computeAlignment01();
    const box = this.getFieldBox(w, h);
    const emX = box.left + this.emitter.tx * box.scale;
    const emY = box.top + this.emitter.ty * box.scale;
    const prX = box.left + this.prism.tx * box.scale;
    const prY = box.top + this.prism.ty * box.scale;

    this.drawBackdropAndAmbient(c2d, w, h, {
      blurPx: 3.5,
      alpha: lerp(0.46, 0.66, align),
      brightness: 0.82,
      scale: 1.03,
      tintAlpha: 0.44,
      starOpacity: 0.74,
      reticleDuck: { cx: prX + box.scale * 0.25, cy: prY, r: box.scale * 0.42 },
    });

    // Subtle protractor dispersion arc around prism
    c2d.save();
    c2d.strokeStyle = `rgba(${this.palette.secondaryRgb}, 0.16)`;
    c2d.lineWidth = 1;
    c2d.setLineDash([3, 5]);
    c2d.beginPath();
    c2d.arc(prX, prY, this.detRadius * box.scale, -0.95, 0.95);
    c2d.stroke();
    c2d.setLineDash([]);
    c2d.restore();

    // Clip dispersed spectrum strictly inside safe spectrograph window (NEVER crosses HUD prompt!)
    const specClipTop = this.compact ? 42 : 58;
    const specClipBot = h - (this.compact ? 58 : 82);
    c2d.save();
    c2d.beginPath();
    c2d.rect(0, specClipTop, w, Math.max(80, specClipBot - specClipTop));
    c2d.clip?.();

    // Continuous feathered rainbow spectral fan emerging from prism / grating
    if (this.bands.length >= 2) {
      const a0 = this.baseAngle - this.spread;
      const a1 = this.baseAngle + this.spread;
      drawSpectralPrismFan(
        c2d,
        prX,
        prY,
        a0,
        a1,
        this.detRadius * box.scale * 0.96,
        0.78,
        this.variantCfg.opticMode === 'grating'
      );
    }

    // Stage 3 Organic Bok Globule Interstellar Dust Clouds
    for (let d = 0; d < this.dustClouds.length; d++) {
      const cloud = this.dustClouds[d];
      const dx = box.left + cloud.tx * box.scale;
      const dy = box.top + cloud.ty * box.scale;
      const rPx = cloud.radius * box.scale;
      drawOrganicDustCloud(c2d, dx, dy, rPx * 1.15, d + 2.4, this.palette.mode === 'cold' ? '120, 178, 212' : '196, 118, 68', 0.94);
      c2d.save();
      c2d.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
      c2d.fillStyle = this.palette.mode === 'cold' ? 'rgba(176, 222, 246, 0.78)' : 'rgba(255, 198, 146, 0.78)';
      c2d.textAlign = 'center';
      c2d.fillText(`Av ${cloud.extinctionAv.toFixed(1)}`, dx, dy + 3);
      c2d.restore();
    }

    // Incoming polychromatic white starlight beam (2-pass bloom, ZERO shadowBlur!)
    drawGlowStroke(
      c2d,
      (ctx) => {
        ctx.moveTo(emX, emY);
        ctx.lineTo(prX, prY);
      },
      '#f6fbff',
      2.6,
      { outerWidthMul: 3.1, outerAlpha: 0.26, coreAlpha: 0.96 }
    );

    drawOpticalStar(c2d, emX, emY, 10.5, {
      spectralClass: 'F',
      spikes: 6,
      alpha: 0.98,
      vibeMode: this.palette.mode,
      timeSec: this.elapsedSec,
    });

    if (this.bands.length >= 2) {
      const b0 = this.bands[0]; const bN = this.bands[this.bands.length - 1];
      const a0 = this.baseAngle + b0.offsetSign * this.spread; const aN = this.baseAngle + bN.offsetSign * this.spread;
      const d0 = Math.min(b0.drawDist, 0.72); const dN = Math.min(bN.drawDist, 0.72);
      drawFullSpectrumFan(c2d, prX, prY, box.left + (this.prism.tx + Math.cos(a0) * d0) * box.scale, box.top + (this.prism.ty + Math.sin(a0) * d0) * box.scale, box.left + (this.prism.tx + Math.cos(aN) * dN) * box.scale, box.top + (this.prism.ty + Math.sin(aN) * dN) * box.scale, 0.24);
    }

    // Dispersed chromatic rays + flowing photon streaks + wavelength detectors
    // Preserve authentic rainbow colors on lock — illuminate collector halo + crisp white-hot ray core!
    for (let i = 0; i < this.bands.length; i++) {
      const band = this.bands[i];
      const ang = this.baseAngle + band.offsetSign * this.spread;
      const endX = box.left + (this.prism.tx + Math.cos(ang) * band.drawDist) * box.scale;
      const endY = box.top + (this.prism.ty + Math.sin(ang) * band.drawDist) * box.scale;

      drawGlowStroke(
        c2d,
        (ctx) => {
          ctx.moveTo(prX, prY);
          ctx.lineTo(endX, endY);
        },
        band.color,
        band.hit ? 2.7 : 1.9,
        { outerWidthMul: band.hit ? 3.5 : 2.6, outerAlpha: band.hit ? 0.34 : 0.2, coreAlpha: 0.96 }
      );

      if (band.hit) {
        c2d.save();
        c2d.strokeStyle = '#ffffff';
        c2d.globalAlpha = 0.72;
        c2d.lineWidth = 0.9;
        c2d.beginPath();
        c2d.moveTo(prX, prY);
        c2d.lineTo(endX, endY);
        c2d.stroke();
        c2d.restore();
      }

      // Scattering glow burst right at dust impact point when short wavelength is blocked
      if (band.blockedByDust) {
        drawOpticalStar(c2d, endX, endY, 5.2, {
          colorHex: band.color,
          spikes: 4,
          alpha: 0.85,
          vibeMode: this.palette.mode,
        });
      }

      // Flowing wavelength photon wave-packets via PSF sprite
      for (let pkt = 0; pkt < 3; pkt++) {
        const t = (this.elapsedSec * 0.85 + pkt / 3) % 1;
        drawOpticalStar(c2d, lerp(prX, endX, t), lerp(prY, endY, t), 2.3, {
          colorHex: band.color,
          spikes: 0,
          alpha: band.hit ? 0.92 : 0.78,
          vibeMode: this.palette.mode,
        });
      }

      // Etched Zeiss Slit-Detector Aperture + label
      const detX = box.left + band.targetTx * box.scale;
      const detY = box.top + band.targetTy * box.scale;
      const detR = this.compact ? 14 : 17;
      c2d.save();
      c2d.fillStyle = band.hit ? `rgba(${this.palette.lockRgb}, 0.22)` : 'rgba(5, 10, 18, 0.78)';
      c2d.strokeStyle = band.hit ? this.palette.lockHex : band.color;
      c2d.lineWidth = band.hit ? 2.1 : 1.4;
      c2d.beginPath(); c2d.arc(detX, detY, detR, 0, Math.PI * 2); c2d.fill(); c2d.stroke();
      c2d.lineWidth = 0.9;
      c2d.globalAlpha = 0.65;
      c2d.beginPath();
      c2d.moveTo(detX - detR - 5, detY); c2d.lineTo(detX - detR + 4, detY);
      c2d.moveTo(detX + detR - 4, detY); c2d.lineTo(detX + detR + 5, detY);
      c2d.moveTo(detX, detY - detR - 5); c2d.lineTo(detX, detY - detR + 4);
      c2d.moveTo(detX, detY + detR - 4); c2d.lineTo(detX, detY + detR + 5);
      c2d.stroke();
      c2d.globalAlpha = 1;
      c2d.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      c2d.fillStyle = band.hit ? this.palette.lockHex : band.color;
      c2d.textAlign = 'left';
      c2d.fillText(band.label, detX + detR + 9, detY + 3);
      c2d.restore();
    }
    c2d.restore(); // end spectrograph safe clip

    // Zeiss Optical Goniometer Gimbal Ring + Crown-Glass Prism / NIRSpec Grating
    const sz = this.compact ? 22 : 27;
    const gimbalR = sz * 1.38;
    c2d.save();
    c2d.translate(prX, prY);
    c2d.strokeStyle = `rgba(${this.palette.secondaryRgb}, 0.28)`;
    c2d.lineWidth = 1.1;
    c2d.beginPath();
    c2d.arc(0, 0, gimbalR, 0, Math.PI * 2);
    c2d.stroke();
    c2d.strokeStyle = `rgba(${this.palette.secondaryRgb}, 0.34)`;
    c2d.beginPath();
    for (let t = 0; t < 16; t++) {
      const ta = (t / 16) * Math.PI * 2;
      const inR = gimbalR - (t % 4 === 0 ? 5 : 2.5);
      c2d.moveTo(Math.cos(ta) * inR, Math.sin(ta) * inR);
      c2d.lineTo(Math.cos(ta) * gimbalR, Math.sin(ta) * gimbalR);
    }
    c2d.stroke();

    c2d.rotate(this.baseAngle);
    if (this.variantCfg.opticMode === 'grating') {
      c2d.fillStyle = 'rgba(148, 214, 255, 0.22)';
      c2d.strokeStyle = '#dff4ff';
      c2d.lineWidth = 1.8;
      c2d.fillRect(-5, -sz, 10, sz * 2);
      c2d.strokeRect(-5, -sz, 10, sz * 2);
      c2d.strokeStyle = 'rgba(200, 236, 255, 0.55)';
      c2d.lineWidth = 1;
      c2d.beginPath();
      for (let g = -sz + 5; g <= sz - 5; g += 5) {
        c2d.moveTo(-4, g);
        c2d.lineTo(4, g - 2);
      }
      c2d.stroke();
    } else {
      // Faceted Optical Crown-Glass Prism (dual-facet refractive shading + specular bevel, ZERO per-frame gradient!)
      c2d.beginPath();
      c2d.moveTo(0, -sz * 1.04); c2d.lineTo(sz * 0.94, sz * 0.76); c2d.lineTo(-sz * 0.94, sz * 0.76); c2d.closePath();
      c2d.fillStyle = 'rgba(136, 194, 240, 0.2)';
      c2d.fill();
      c2d.strokeStyle = 'rgba(218, 242, 255, 0.8)';
      c2d.lineWidth = 1.4;
      c2d.stroke();
      // Left backlit specular facet + right cool shadow facet
      c2d.beginPath();
      c2d.moveTo(0, -sz * 1.04); c2d.lineTo(-sz * 0.08, sz * 0.14); c2d.lineTo(-sz * 0.94, sz * 0.76); c2d.closePath();
      c2d.fillStyle = 'rgba(232, 248, 255, 0.16)'; c2d.fill();
      c2d.beginPath();
      c2d.moveTo(0, -sz * 1.04); c2d.lineTo(sz * 0.12, sz * 0.12); c2d.lineTo(sz * 0.94, sz * 0.76); c2d.closePath();
      c2d.fillStyle = 'rgba(64, 112, 158, 0.18)'; c2d.fill();
      c2d.strokeStyle = 'rgba(255, 255, 255, 0.34)'; c2d.lineWidth = 0.8;
      c2d.beginPath(); c2d.moveTo(-sz * 0.45, -sz * 0.04); c2d.lineTo(sz * 0.45, -sz * 0.1); c2d.stroke();
      // Internal Cauchy dispersion split rays
      const redY = lerp(-0.14, 0.14, clamp(this.spread / SPREAD_MAX, 0, 1)) * sz;
      c2d.strokeStyle = 'rgba(255, 138, 118, 0.74)'; c2d.lineWidth = 1.35;
      c2d.beginPath(); c2d.moveTo(-sz * 0.44, -sz * 0.05); c2d.lineTo(sz * 0.48, -sz * 0.14 - redY * 0.28); c2d.stroke();
      c2d.strokeStyle = 'rgba(148, 186, 255, 0.74)';
      c2d.beginPath(); c2d.moveTo(-sz * 0.44, -sz * 0.05); c2d.lineTo(sz * 0.5, sz * 0.18 + redY * 0.38); c2d.stroke();
    }
    c2d.restore();

    // Subtle astrophysical optic label + Cold numeric Δθ readout
    c2d.save();
    c2d.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
    c2d.fillStyle = `rgba(${this.palette.secondaryRgb}, 0.74)`;
    c2d.textAlign = 'left';
    c2d.fillText(this.variantCfg.opticLabel, w * 0.06, this.compact ? 58 : 76);
    if (this.profile.showNumericDeltas) {
      const deg = ((this.baseAngle * 180) / Math.PI).toFixed(1);
      const dispDeg = ((this.spread * 2 * 180) / Math.PI).toFixed(1);
      c2d.fillStyle = this.palette.accentHex;
      c2d.fillText(`θ ${deg}° · Δθ ${dispDeg}°`, w * 0.06, this.compact ? 72 : 92);
    }
    c2d.restore();

    // Curved concentric Zeiss dispersion-spread caliper arc across outer rim of spectrum fan (Stages 2–3)
    if (this.stage >= 2) {
      this.drawSpreadCaliperArc(c2d, box);
    }

    this.drawSharedOverlays(
      c2d,
      w,
      h,
      this.lockHoldSec > 0.02
        ? {
            cx: prX,
            cy: prY,
            radius: this.compact ? 34 : 42,
            progress01: this.lockHoldSec / this.lockHoldTargetSec,
            label: `LOCKED ${Math.min(100, Math.round((this.lockHoldSec / this.lockHoldTargetSec) * 100))}%`,
          }
        : undefined
    );
  }

  private drawSpreadCaliperArc(
    c2d: CanvasRenderingContext2D,
    box: { left: number; top: number; scale: number }
  ): void {
    const cal = this.getCaliperGeometry(box);
    const { prX, prY, caliperR, a0, a1, p0x, p0y, p1x, p1y } = cal;
    const spreadLocked = Math.abs(this.spread - this.targetSpread) <= this.getSpreadTol();
    const isActive = this.dragMode === 'spread' || this.hoverZone === 'spread';
    const arcCol = spreadLocked ? this.palette.lockHex : this.palette.accentHex;
    const minTrackA = this.baseAngle - SPREAD_MAX;
    const maxTrackA = this.baseAngle + SPREAD_MAX;

    c2d.save();
    // Outer caliper range track & calibrated degree ticks
    c2d.strokeStyle = isActive
      ? `rgba(${this.palette.accentRgb}, 0.34)`
      : 'rgba(196, 224, 248, 0.2)';
    c2d.lineWidth = isActive ? 8 : 6;
    c2d.lineCap = 'round';
    c2d.beginPath();
    c2d.arc(prX, prY, caliperR, minTrackA, maxTrackA);
    c2d.stroke();

    c2d.lineCap = 'butt';
    c2d.strokeStyle = spreadLocked
      ? `rgba(${this.palette.lockRgb}, 0.55)`
      : 'rgba(205, 228, 248, 0.32)';
    c2d.lineWidth = 1;
    c2d.beginPath();
    for (let t = 0; t <= 16; t++) {
      const ta = lerp(minTrackA, maxTrackA, t / 16);
      const half = t % 4 === 0 ? 5.5 : 2.8;
      c2d.moveTo(prX + Math.cos(ta) * (caliperR - half), prY + Math.sin(ta) * (caliperR - half));
      c2d.lineTo(prX + Math.cos(ta) * (caliperR + half), prY + Math.sin(ta) * (caliperR + half));
    }
    c2d.stroke();

    // Target spread mint witness ticks (subtle calibration notches at baseAngle ± targetSpread)
    const ta0 = this.baseAngle - this.targetSpread;
    const ta1 = this.baseAngle + this.targetSpread;
    c2d.strokeStyle = spreadLocked ? this.palette.lockHex : `rgba(${this.palette.lockRgb}, 0.52)`;
    c2d.lineWidth = spreadLocked ? 2 : 1.3;
    c2d.beginPath();
    const tickIn = caliperR - 6;
    const tickOut = caliperR + 8;
    c2d.moveTo(prX + Math.cos(ta0) * tickIn, prY + Math.sin(ta0) * tickIn);
    c2d.lineTo(prX + Math.cos(ta0) * tickOut, prY + Math.sin(ta0) * tickOut);
    c2d.moveTo(prX + Math.cos(ta1) * tickIn, prY + Math.sin(ta1) * tickIn);
    c2d.lineTo(prX + Math.cos(ta1) * tickOut, prY + Math.sin(ta1) * tickOut);
    c2d.stroke();

    // Active illuminated caliper span between red/violet outer rays
    drawGlowStroke(
      c2d,
      (ctx) => {
        ctx.arc(prX, prY, caliperR, a0, a1);
      },
      arcCol,
      isActive ? 2.4 : 1.9,
      { outerWidthMul: 2.6, outerAlpha: isActive || spreadLocked ? 0.3 : 0.18, coreAlpha: 0.95 }
    );

    // Twin drag pips on the red/violet outer rays
    const isGrating = this.variantCfg.opticMode === 'grating';
    const pipColors: readonly [string, string] = spreadLocked
      ? [this.palette.lockHex, this.palette.lockHex]
      : isGrating
      ? ['#b892ff', '#ff7070']
      : ['#ff7070', '#b892ff'];
    const pips: ReadonlyArray<readonly [number, number, string]> = [
      [p0x, p0y, pipColors[0]],
      [p1x, p1y, pipColors[1]],
    ];
    const pipR = this.compact ? (isActive ? 6.8 : 5.6) : isActive ? 7.6 : 6.4;

    for (let i = 0; i < pips.length; i++) {
      const [px, py, col] = pips[i];
      c2d.fillStyle = col;
      c2d.globalAlpha = isActive || spreadLocked ? 0.24 : 0.14;
      c2d.beginPath();
      c2d.arc(px, py, pipR * 1.75, 0, Math.PI * 2);
      c2d.fill();

      c2d.globalAlpha = 1;
      c2d.fillStyle = 'rgba(5, 10, 18, 0.94)';
      c2d.beginPath();
      c2d.arc(px, py, pipR, 0, Math.PI * 2);
      c2d.fill();

      drawGlowStroke(
        c2d,
        (ctx) => {
          ctx.arc(px, py, pipR, 0, Math.PI * 2);
        },
        col,
        1.8,
        { outerWidthMul: 2.4, outerAlpha: isActive || spreadLocked ? 0.3 : 0.18, coreAlpha: 0.96 }
      );

      c2d.fillStyle = '#ffffff';
      c2d.beginPath();
      c2d.arc(px, py, 1.9, 0, Math.PI * 2);
      c2d.fill();
    }

    // Inline Δθ etch + mint lock tick on caliper rim
    const dispDeg = ((this.spread * 2 * 180) / Math.PI).toFixed(1);
    const labelText = spreadLocked ? `Δθ ${dispDeg}° ✓` : `Δθ ${dispDeg}°`;
    const tagR = caliperR;
    const tagX = prX + Math.cos(this.baseAngle) * tagR;
    const tagY = prY + Math.sin(this.baseAngle) * tagR;
    const pillW = spreadLocked ? 64 : 52;
    const pillH = 16;
    c2d.fillStyle = 'rgba(4, 9, 17, 0.88)';
    c2d.strokeStyle = spreadLocked ? this.palette.lockHex : `rgba(${this.palette.accentRgb}, 0.55)`;
    c2d.lineWidth = spreadLocked ? 1.4 : 1;
    c2d.fillRect(tagX - pillW * 0.5, tagY - pillH * 0.5, pillW, pillH);
    c2d.strokeRect(tagX - pillW * 0.5, tagY - pillH * 0.5, pillW, pillH);

    c2d.font = `600 ${this.compact ? 8 : 8.5}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c2d.fillStyle = spreadLocked ? this.palette.lockHex : this.palette.accentHex;
    c2d.textAlign = 'center';
    c2d.fillText(labelText, tagX, tagY + 3);
    c2d.restore();
  }

  protected override getStageProgress01(): number {
    return clamp((this.stage - 1 + this.computeAlignment01()) / 3, 0, 1);
  }

  protected override getPromptText(): string {
    return this.stage === 1 ? COPY.s1 : this.stage === 2 ? COPY.s2 : COPY.s3;
  }

  protected override solveCurrentStage(_stage: 1 | 2 | 3): void {
    this.baseAngle = this.targetBaseAngle;
    this.spread = this.targetSpread;
    this.traceDispersion();
    if (!this.bands.every((b) => b.hit)) {
      throw new Error(
        `DSP-05 stage ${this.stage} (${this.activeVariant?.id}) left unhit bands: ${this.bands
          .filter((b) => !b.hit)
          .map((b) => `${b.key}(blocked=${b.blockedByDust})`)
          .join(',')}`
      );
    }
  }

  protected override verifySolved(): boolean {
    return this.bands.length > 0 && this.bands.every((b) => b.hit);
  }

  protected override onAllStagesCleared(): void {
    const avgAcc = clamp(this.accCount > 0 ? this.accSum / this.accCount : 0.93, 0.74, 1.0);
    this.finishWithMastery({ basePrecision01: avgAcc, proofFragmentSuffix: 'dispersion', dossierSnippet: fillCopy(COPY.dossier, { target: this.ctx.targetName }), telemetrySummary: `${this.activeVariant?.label ?? 'Prism'} · ${(avgAcc * 100).toFixed(0)}%`, physicalPrinciple: 'Cauchy Chromatic Refraction, Diffraction Gratings & Infrared Dust Penetration (Aλ ∝ λ⁻¹·⁷)' });
  }

  getHints(stage: number): readonly InstrumentHint[] {
    const h = uiCopy.instrumentHints.dispersion;
    return [
      { afterSec: 20, text: h.rotate, applies: () => stage >= 1 && !this.verifySolved() },
      { afterSec: 34, text: h.spread, applies: () => stage >= 2 && Math.abs(this.spread - this.targetSpread) > this.getSpreadTol() },
    ];
  }

  getFieldGuide(): InstrumentFieldGuide {
    return {
      title: this.title,
      physicalPrinciple:
        'Crown-glass prisms bend shorter UV wavelengths more strongly than Infrared (Cauchy’s law, nUV > nIR), while interstellar extinction (Aλ ∝ λ⁻¹·⁷) scatters UV/Visible light yet lets Infrared pierce cold dust clouds.',
      goalSummary:
        'Tilt the optic and tune DISPERSION Δθ across 3 stages so every wavelength ray illuminates its detector ring simultaneously.',
      controlsDesktop: 'Drag prism/interior to rotate; drag outer fan caliper arc, scroll wheel, or use Arrow keys.',
      controlsTouch: 'Drag prism/interior to tilt beams; drag outer fan caliper pips on Stages 2–3.',
      warmthEffect: 'Warm H% widens detector capture arcs and magnetic wells; Cold H% sharpens spectral tolerance and displays θ/Δθ°.',
    };
  }
}
