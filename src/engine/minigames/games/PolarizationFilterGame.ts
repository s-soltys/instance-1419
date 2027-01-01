import { haptic } from '../core/minigameServices';
import { BaseCosmicMinigame, type PointerLocalEvent } from '../core/BaseCosmicMinigame';
import { polarimeter, type GlarePlane, type PolarKnot } from './signal/polarimeter';
import { angleDiffRad, clamp } from '../tactilePhysics';
import { fillCopy, instrumentCopy } from '../core/instrumentCopy';
import type {
  CosmicPlateId,
  InstrumentFieldGuide,
  MinigameVariantSpec,
  SpectralClass,
} from '../types';

const COPY = instrumentCopy('polarization_filter');

interface PolarScenarioConfig {
  planeTints: readonly [string, string, string];
  orthogonalStage2: boolean;
  faradayDriftRadSec: number;
  stage3KnotCount: 3 | 4;
  showWhiskers: boolean;
  labelTag: string;
}

const POL_PLATES: readonly [CosmicPlateId, CosmicPlateId, CosmicPlateId] = [
  'horsehead',
  'pillars',
  'carina',
];

const POL_VARIANTS: readonly MinigameVariantSpec[] = [
  { index: 0, id: 'polarization_filter_v1', label: 'Horsehead B-Field Rim', plateId: 'horsehead' },
  { index: 1, id: 'polarization_filter_v2', label: 'Eagle Pillar Alignment', plateId: 'pillars' },
  { index: 2, id: 'polarization_filter_v3', label: 'Carina Dust Polarization', plateId: 'carina' },
  { index: 3, id: 'polarization_filter_v4', label: 'Tri-Vector Crossed Extinction', plateId: 'horsehead' },
];

const SCENARIOS: readonly PolarScenarioConfig[] = [
  {
    planeTints: ['172, 224, 255', '255, 214, 158', '202, 184, 255'],
    orthogonalStage2: false,
    faradayDriftRadSec: 0,
    stage3KnotCount: 3,
    showWhiskers: false,
    labelTag: 'PDR B-FIELD POLARIMETRY',
  },
  {
    planeTints: ['255, 212, 152', '158, 224, 255', '255, 182, 146'],
    orthogonalStage2: true,
    faradayDriftRadSec: 0,
    stage3KnotCount: 3,
    showWhiskers: true,
    labelTag: 'SILICATE GRAIN ALIGNMENT',
  },
  {
    planeTints: ['255, 206, 148', '166, 228, 255', '196, 178, 255'],
    orthogonalStage2: false,
    faradayDriftRadSec: 0.042, // Calm Stage 3 Faraday rotation precession
    stage3KnotCount: 3,
    showWhiskers: false,
    labelTag: 'FARADAY ROTATION VEIL',
  },
  {
    planeTints: ['164, 226, 255', '255, 218, 162', '192, 176, 255'],
    orthogonalStage2: false,
    faradayDriftRadSec: 0,
    stage3KnotCount: 4,
    showWhiskers: true,
    labelTag: 'STOKES Q/U CIRRUS',
  },
];

function modPiDiff(a: number, b: number): number {
  return Math.abs(Math.atan2(Math.sin(2 * (a - b)), Math.cos(2 * (a - b))) * 0.5);
}

/**
 * POL-12 — Cosmic Polarization Filter (Malus's Law I = I₀ sin²(θ - θ₀))
 * Twist the etched 0°–180° polarizing analyzer ring to extinguish polarized interstellar dust
 * glare veils and reveal embedded magnetic filament knots underneath.
 */
export class PolarizationFilterGame extends BaseCosmicMinigame {
  readonly id = 'polarization_filter';
  readonly title = 'COSMIC POLARIZATION FILTER';
  readonly subtitle = 'Malus Law Glare Extinction';
  readonly instrumentCode = 'POL-12';
  readonly platePool = POL_PLATES;
  readonly variants = POL_VARIANTS;

  private scenario: PolarScenarioConfig = SCENARIOS[0];
  private polarizerAngle = 0.2;
  private planes: GlarePlane[] = [];
  private knots: PolarKnot[] = [];
  private rotation = 0;
  private exposed = false;

  private draggingLens = false;
  private lastPointerAngle = 0;
  private lastShimmerAt = -10;

  protected override onMount(): void {
    this.scenario = SCENARIOS[this.iterationIndex % SCENARIOS.length];
  }

  protected onSetupStage(stage: 1 | 2 | 3, rng: () => number): void {
    this.scenario = SCENARIOS[this.iterationIndex % SCENARIOS.length];
    this.draggingLens = false;
    this.exposed = false;
    this.rotation = 0;

    const baseAng = rng() * Math.PI;
    let rawAngles: number[];
    if (stage === 1) {
      rawAngles = [baseAng];
    } else if (stage === 2) {
      const sep = this.scenario.orthogonalStage2 ? Math.PI * 0.5 : 0.92 + rng() * 0.56;
      rawAngles = [baseAng, (baseAng + sep) % Math.PI];
    } else {
      // Randomized 3-plane angles with guaranteed >= 48 deg (0.84 rad) separation modulo pi!
      const jitter1 = (rng() - 0.5) * 0.16;
      const jitter2 = (rng() - 0.5) * 0.16;
      rawAngles = [
        baseAng % Math.PI,
        (baseAng + Math.PI / 3 + jitter1) % Math.PI,
        (baseAng + (2 * Math.PI) / 3 + jitter2) % Math.PI,
      ];
    }

    this.planes = rawAngles.map((a, id) => ({
      id,
      baseAngle: a,
      tintRgb: this.scenario.planeTints[id % this.scenario.planeTints.length],
      clearedAll: false,
    }));

    // Start polarizer clearly offset from Plane 0 extinction
    this.polarizerAngle = (baseAng + (stage === 1 ? .88 : .48)) % Math.PI;

    const knotTotal = stage === 1 ? 2 : stage === 2 ? 4 : this.scenario.stage3KnotCount;
    const spectralChoices: SpectralClass[] = ['G', 'B', 'K', 'A'];
    this.knots = [];
    for (let i = 0; i < knotTotal; i++) {
      const planeIdx = i % this.planes.length;
      const sectorAng = (i * Math.PI * 2) / knotTotal + (rng() - 0.5) * 0.36;
      const rFrac = 0.28 + rng() * 0.44; // Strictly inside [0.28..0.72] of lensR -> ZERO clipping!
      this.knots.push({
        id: i,
        planeIdx,
        angle: sectorAng,
        rFrac,
        spectralClass: spectralChoices[planeIdx % spectralChoices.length],
        found: false,
      });
    }

  }

  private getLensGeometry(w: number, h: number) {
    const compact = h < 450;
    const lensR = compact
      ? Math.min(w * 0.28, h * 0.32)
      : Math.min(w * 0.31, h * 0.345);
    return {
      cx: w * 0.5,
      cy: compact ? h * 0.475 : h * 0.485,
      lensR,
      compact,
    };
  }

  private getEffectivePlaneAngle(plane: GlarePlane): number {
    return plane.baseAngle + this.rotation;
  }

  private getExtinctionTolRad(): number {
    return this.palette.mode === 'warm' ? 0.24 : this.palette.mode === 'cold' ? 0.155 : 0.20;
  }

  private isKnotCleared(knot: PolarKnot): boolean {
    const plane = this.planes[knot.planeIdx];
    if (!plane) return false;
    return modPiDiff(this.polarizerAngle, this.getEffectivePlaneAngle(plane)) <= this.getExtinctionTolRad();
  }

  private getKnotScreenPos(knot: PolarKnot, cx: number, cy: number, lensR: number): { kx: number; ky: number } {
    return {
      kx: cx + Math.cos(knot.angle) * knot.rFrac * lensR,
      ky: cy + Math.sin(knot.angle) * knot.rFrac * lensR,
    };
  }

  private collectKnot(knot: PolarKnot, kx: number, ky: number): void {
    knot.found = true;
    const plane = this.planes[knot.planeIdx];
    if (plane) {
      plane.clearedAll = this.knots.every((k) => k.planeIdx !== plane.id || k.found);
    }

    haptic('phaseSnapLock', 0.9);
    this.ctx.audio?.playTumblerClick(0.92, true);
    this.particles.emitLockCausticRing(kx, ky, 14, this.palette.lockHex);
    this.particles.emitPhotonSparks(kx, ky, 4, 26, this.palette.lockHex);

    if (this.knots.every((item) => item.found)) {
      const { cx, cy } = this.getLensGeometry(this.width, this.height);
      this.triggerStageClear(
        fillCopy(COPY.stageClear, { stage: this.stage, max: this.maxStages }),
        this.stage < 3 ? 0.6 : 0.45,
        cx,
        cy
      );
    } else {
      this.emitHud(true);
    }
  }

  protected override onPointerDown(ev: PointerLocalEvent): void {
    if (this.stageClearTimer > 0) return;
    const { x: px, y: py } = ev;
    const { cx, cy, lensR } = this.getLensGeometry(this.width, this.height);

    // 1. Check tapping any cleared, exposed magnetic knot first
    for (let i = 0; i < this.knots.length; i++) {
      const knot = this.knots[i];
      if (knot.found || !this.isKnotCleared(knot)) continue;
      const { kx, ky } = this.getKnotScreenPos(knot, cx, cy, lensR);
      if (Math.hypot(px - kx, py - ky) <= 38) {
        this.collectKnot(knot, kx, ky);
        return;
      }
    }

    // 2. Begin rotating analyzer bezel
    this.draggingLens = true;
    this.lastPointerAngle = Math.atan2(py - cy, px - cx);
    haptic('vernierTick', 0.4);
  }

  protected override onPointerMove(ev: PointerLocalEvent): void {
    if (!this.draggingLens || this.stageClearTimer > 0) return;
    const { cx, cy } = this.getLensGeometry(this.width, this.height);
    // Guard center singularity (r < 22px) so dragging across center never whips 180 deg!
    if (Math.hypot(ev.x - cx, ev.y - cy) < 22) return;

    const ang = Math.atan2(ev.y - cy, ev.x - cx);
    let next = this.polarizerAngle + angleDiffRad(ang, this.lastPointerAngle);
    this.lastPointerAngle = ang;

    // Gentle magnetic null well near any active uncleared extinction angle
    const wellRad = 0.085 * this.profile.detentWellScale;
    for (let i = 0; i < this.planes.length; i++) {
      const p = this.planes[i];
      if (p.clearedAll) continue;
      const eff = this.getEffectivePlaneAngle(p);
      const err = modPiDiff(next, eff);
      if (err < wellRad) {
        const signed = Math.atan2(Math.sin(2 * (eff - next)), Math.cos(2 * (eff - next))) * 0.5;
        next += signed * 0.22;
        break;
      }
    }
    this.polarizerAngle = next;
  }

  protected override onPointerUp(): void {
    this.draggingLens = false;
  }

  protected override onWheel(deltaY: number): boolean {
    if (this.stageClearTimer > 0) return false;
    this.polarizerAngle += clamp(deltaY * 0.0018, -.24, .24);
    return true;
  }

  protected override onKeyDown(e: KeyboardEvent): void {
    if (this.stageClearTimer > 0) return;
    const step = e.shiftKey ? 0.1 : 0.048;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.polarizerAngle -= step;
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.polarizerAngle += step;
    } else if (e.code === 'Space' || e.key === 'Enter') {
      e.preventDefault();
      if (e.repeat) return;
      const { cx, cy, lensR } = this.getLensGeometry(this.width, this.height);
      for (let i = 0; i < this.knots.length; i++) {
        const k = this.knots[i];
        if (!k.found && this.isKnotCleared(k)) {
          const { kx, ky } = this.getKnotScreenPos(k, cx, cy, lensR);
          this.collectKnot(k, kx, ky);
          break;
        }
      }
    }
  }

  protected onUpdate(dt: number): void {
    if (this.stage === 3) this.rotation += dt * this.scenario.faradayDriftRadSec;
    // Find closest uncleared plane to drive Malus extinction audio notch & shimmer
    let bestExtinction01 = 0;
    for (let i = 0; i < this.planes.length; i++) {
      const p = this.planes[i];
      if (p.clearedAll) continue;
      const eff = this.getEffectivePlaneAngle(p);
      const sinV = Math.sin(this.polarizerAngle - eff);
      const malusGlare = sinV * sinV; // Authentic Malus's Law I = I₀ sin²(Δθ)
      const ext01 = 1 - malusGlare;
      if (ext01 > bestExtinction01) bestExtinction01 = ext01;
    }

    const visible = bestExtinction01 >= Math.cos(this.getExtinctionTolRad()) ** 2;
    if (visible && !this.exposed) {
      haptic('vernierTick', .6);
      this.ctx.audio?.playTumblerClick(.6, true);
    }
    this.exposed = visible;
    this.ctx.audio?.updateBeatSynth({
      beatHz: (1 - bestExtinction01) * 7.5,
      harmonicLock: bestExtinction01,
      warmth: this.profile.harmonicWarmthGain,
      strain: 0,
    });

    if (bestExtinction01 > 0.9 && this.elapsedSec - this.lastShimmerAt > 0.45) {
      this.lastShimmerAt = this.elapsedSec;
      const { cx, cy } = this.getLensGeometry(this.width, this.height);
      this.particles.emitSpectralShimmer(cx, cy, bestExtinction01, 2);
    }
  }

  protected onRender(c2d: CanvasRenderingContext2D, w: number, h: number): void {
    const { cx, cy, lensR, compact } = this.getLensGeometry(w, h);

    this.drawBackdropAndAmbient(c2d, w, h, {
      blurPx: 4,
      alpha: 0.44,
      brightness: 0.76,
      tintAlpha: 0.48,
      reticleDuck: { cx, cy, r: lensR * 0.85 },
    });

    polarimeter(c2d, {
      cx, cy, lensR, compact, palette: this.palette, plate: this.activePlateId,
      pa: this.polarizerAngle, rotation: this.rotation, tolerance: this.getExtinctionTolRad(),
      planes: this.planes, knots: this.knots, whiskers: this.scenario.showWhiskers,
      dragging: this.draggingLens, time: this.elapsedSec,
    });
    this.opticalDetail?.(c2d, this.elapsedSec, cx, cy, lensR, this.polarizerAngle, this.getStageProgress01());
    c2d.save();
    // Position Angle (0°–180° modulo pi) + Cold H% Stokes Q/U telemetry readout
    const paDeg = ((((this.polarizerAngle * 180) / Math.PI) % 180) + 180) % 180;
    const stokesQ = Math.cos(2 * this.polarizerAngle);
    const stokesU = Math.sin(2 * this.polarizerAngle);
    c2d.font = `600 ${compact ? 9 : 11}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    c2d.fillStyle = 'rgba(208, 228, 246, 0.72)';
    c2d.textAlign = 'center';
    const header = this.profile.showNumericDeltas
      ? `${this.scenario.labelTag} · PA ${paDeg.toFixed(1)}° · Q=${stokesQ.toFixed(2)} U=${stokesU.toFixed(2)}`
      : `${this.scenario.labelTag} · ANALYZER PA ${paDeg.toFixed(0)}°`;
    c2d.fillText(header, cx, compact ? cy - lensR - 18 : cy - lensR - 35);
    c2d.restore();

    this.drawSharedOverlays(c2d, w, h);
  }

  protected getStageProgress01(): number {
    const found = this.knots.filter((k) => k.found).length;
    return clamp((this.stage - 1 + found / Math.max(1, this.knots.length)) / 3, 0, 1);
  }

  protected getPromptText(): string {
    const found = this.knots.filter((k) => k.found).length;
    const total = this.knots.length;
    const drifting = this.stage === 3 && this.scenario.faradayDriftRadSec > 0;
    return fillCopy(drifting ? COPY.promptDrift : COPY.prompt, { found, total });
  }

  protected solveCurrentStage(stage: 1 | 2 | 3): void {
    void stage;
    if (this.planes.length > 0) {
      this.polarizerAngle = this.getEffectivePlaneAngle(this.planes[0]);
    }
    for (let i = 0; i < this.knots.length; i++) {
      this.knots[i].found = true;
    }
    for (let i = 0; i < this.planes.length; i++) {
      this.planes[i].clearedAll = true;
    }
  }

  protected override verifySolved(_stage: 1 | 2 | 3): boolean {
    return this.knots.length > 0 && this.knots.every((k) => k.found);
  }

  protected onAllStagesCleared(): void {
    this.finishWithMastery({
      proofFragmentSuffix: 'polar',
      dossierSnippet: fillCopy(COPY.dossier, { target: this.ctx.targetName, planes: this.planes.length }),
      telemetrySummary: `Malus Filter Lock · ${this.planes.length} Planes · ${this.elapsedSec.toFixed(1)}s`,
      physicalPrinciple: COPY.principle,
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
