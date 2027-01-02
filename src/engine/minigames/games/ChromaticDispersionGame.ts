import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';
import { uiCopy } from '../../../content';
import { spectrometer, type WavelengthBand, type DustCloud } from './signal/spectrometer';
const COPY = instrumentCopy('light_dispersion');
import { getAspectFieldBox } from '../core/vernierWidgets';
import { angleDiffRad, clamp, lerp } from '../tactilePhysics';
import type { CosmicPlateId, InstrumentHint, MinigameVariantSpec } from '../types';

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
 * Split optical flats depict a crown-glass prism (Cauchy dispersion: UV deflects most toward prism base,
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
  private prismLeverY: number | null = null;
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
    const caliperR = this.detRadius * box.scale * 0.67;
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
    const outerLimit = Math.min(this.detRadius * boxScale, cal.caliperR + 30);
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
    // A grip at the center has no stable angular coordinate. Use linear travel
    // there, and reserve the outer rim for relative angular adjustment.
    this.prismLeverY = Math.hypot(dx, dy) < .077 ? ty : null;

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
        this.hoverZone = Math.hypot(ev.x - cal.prX, ev.y - cal.prY) < box.scale * .13 ? 'prism' : null;
        if (this.canvas?.style) this.canvas.style.cursor = this.hoverZone ? 'grab' : 'default';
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
    if (this.prismLeverY === null && Math.hypot(dx, dy) < 0.035) return;

    const curAng = Math.atan2(dy, dx);
    const delta = this.prismLeverY !== null ? (ty - this.prismLeverY) * 2.8 : angleDiffRad(curAng, this.lastDragAngle);
    if (this.prismLeverY !== null) this.prismLeverY = ty;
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
      // Measure precision at capture. Idle frames while learning the instrument don't count.
      const offset = Math.abs(this.baseAngle - this.targetBaseAngle) + Math.abs(this.spread - this.targetSpread);
      this.accSum += (1 - .2 * clamp(offset / this.getAngleTol(), 0, 1)) * dt;
      this.accCount += dt;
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
      if (this.lockHoldSec > .22 && this.lockHoldSec - dt * 1.8 <= .22) this.mastery.recordMistake();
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
    this.opticalDetail?.(c2d, this.elapsedSec, prX, prY, this.detRadius * box.scale, this.baseAngle, this.spread);
    spectrometer(c2d, {
      box, emX, emY, prX, prY, radius: this.detRadius * box.scale,
      caliper: this.getCaliperGeometry(box), bands: this.bands, dust: this.dustClouds,
      active: this.dragMode ?? this.hoverZone, angle: this.baseAngle, spread: this.spread,
      targetSpread: this.targetSpread, spreadMax: SPREAD_MAX, tolerance: this.getAngleTol(),
      spreadLocked: Math.abs(this.spread - this.targetSpread) <= this.getSpreadTol(),
      grating: this.variantCfg.opticMode === 'grating', time: this.elapsedSec, stage: this.stage,
      palette: this.palette, height: h, width: w,
    });

    // Subtle astrophysical optic label + Cold numeric Δθ readout
    c2d.save();
    c2d.font = `600 ${this.compact ? 9 : 11}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c2d.fillStyle = `rgba(${this.palette.secondaryRgb}, 0.74)`;
    c2d.textAlign = 'left';
    c2d.fillText(this.variantCfg.opticLabel, w * 0.06, this.compact ? 58 : 76);
    c2d.restore();

    this.drawSharedOverlays(
      c2d,
      w,
      h,
      this.lockHoldSec > 0.02
        ? {
            cx: prX,
            cy: prY,
            radius: box.scale * .122,
            progress01: this.lockHoldSec / this.lockHoldTargetSec,
            label: `LOCKED ${Math.min(100, Math.round((this.lockHoldSec / this.lockHoldTargetSec) * 100))}%`,
          }
        : undefined
    );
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
}
