import { drawDeepAndHorizon2DPlate } from './minigame2dDeepHorizon';
import { drawWaveAndGravity2DPlate } from './minigame2dWaveGravity';
import { drawPlateFormulaAndLoupe, drawPlateStarfieldBackdrop } from './minigame2dLoupeOverlay';
import { drawGameplayLabOverlay, type GameplayLabSnapshot } from './MinigameGameplayLab';

export interface Concept2DLabels {
  tuneLabel: string;
  tuneBLabel: string;
}

const LABELS_BY_ID: Record<string, Concept2DLabels> = {
  wave_shaper: { tuneLabel: 'Mode Frequency', tuneBLabel: 'Phase Symmetry' },
  light_dispersion: { tuneLabel: 'Slit Angle', tuneBLabel: 'Dispersion Spread' },
  spectral_prism: { tuneLabel: 'Element Mix', tuneBLabel: 'Redshift z' },
  michelson_fringe: { tuneLabel: 'Mirror Arm A', tuneBLabel: 'Mirror Arm B' },
  polarization_filter: { tuneLabel: 'Analyzer Angle', tuneBLabel: 'Retardation' },
  lens_focus: { tuneLabel: 'Caustic Rotation', tuneBLabel: 'Focal Depth' },
  gravity_slingshot: { tuneLabel: 'Launch Azimuth', tuneBLabel: 'Periapsis Thrust' },
  exoplanet_transit: { tuneLabel: 'Orbital Period', tuneBLabel: 'Planet Radius' },
  binary_mass_scale: { tuneLabel: 'Fulcrum Radius', tuneBLabel: 'Companion Mass' },
  einstein_cross: { tuneLabel: 'Delay Offset', tuneBLabel: 'Cadence Lock' },
  pulsar_echo: { tuneLabel: 'Sweep Phase', tuneBLabel: 'Glitch Rate' },
  constellation_recall: { tuneLabel: 'Rete Rotation', tuneBLabel: 'Declination' },
  blink_spotter: { tuneLabel: 'Epoch Cadence', tuneBLabel: 'Curvature Fit' },
  radio_triangulation: { tuneLabel: 'Array Bearing', tuneBLabel: 'Baseline Null' },
  coronagraph_mask: { tuneLabel: 'Occulter Mask', tuneBLabel: 'Apodizer Contrast' },
  exposure_stacker: { tuneLabel: 'Integration', tuneBLabel: 'Sigma Clip' },
  cepheid_ladder: { tuneLabel: 'Pulse Period', tuneBLabel: 'Dust Extinction' },
  supernova_echoes: { tuneLabel: 'Blast Rewind', tuneBLabel: 'Dust Depth' },
  horizon_seam_stitcher: { tuneLabel: 'Tile Shift', tuneBLabel: 'Parity Rotation' },
  multiband_loupe: { tuneLabel: 'Sector Angle', tuneBLabel: 'Loupe Zoom' },
  parallax_depth: { tuneLabel: 'Orbital Baseline', tuneBLabel: 'Depth Stratum' },
};

export function getConcept2DLabels(id: string): Concept2DLabels {
  return LABELS_BY_ID[id] ?? { tuneLabel: 'Primary Tune', tuneBLabel: 'Secondary Tune' };
}

/**
 * Interactive 2D Scientific & Editorial Visualization Lab (Choice D) for all 21 astronomy minigames.
 * Pairs museum-grade bespoke scientific plates with a live 2.1x Zeiss glass magnifying loupe,
 * deep-field archival star dust, and real astrophysics law readouts.
 */
export class Minigame2DConceptCanvas {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private minigameId = 'wave_shaper';
  private tune01 = 0.35;
  private tuneB01 = 0.55;
  private warmth01 = 0.85;
  private gameplaySnap: GameplayLabSnapshot | null = null;
  private pointerX = 0;
  private pointerY = 0;
  private pointerInside = false;
  private elapsed = 0;
  private lastMs = 0;
  private rafId = 0;
  private active = false;
  private disposed = false;
  private onLockChange?: (lock01: number) => void;
  private readonly onResizeBound: () => void;
  private readonly onPointerBound: (e: PointerEvent) => void;
  private readonly onLeaveBound: () => void;

  constructor(private readonly host: HTMLElement, onLockChange?: (lock01: number) => void) {
    this.onLockChange = onLockChange;
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d')!;
    this.host.appendChild(this.canvas);
    this.onResizeBound = () => this.resize();
    this.onPointerBound = (e: PointerEvent) => {
      const r = this.canvas.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      this.pointerInside = true;
      this.pointerX = ((e.clientX - r.left) / r.width) * 2 - 1;
      this.pointerY = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    this.onLeaveBound = () => { this.pointerInside = false; };
    this.canvas.addEventListener('pointermove', this.onPointerBound);
    this.canvas.addEventListener('pointerleave', this.onLeaveBound);
    window.addEventListener('resize', this.onResizeBound);
    this.resize();
  }

  setInstrument(id: string): void {
    this.minigameId = id;
  }

  setParams(tune01: number, tuneB01: number, warmth01: number): void {
    this.tune01 = tune01;
    this.tuneB01 = tuneB01;
    this.warmth01 = warmth01;
  }

  setGameplaySnapshot(snap: GameplayLabSnapshot | null): void {
    this.gameplaySnap = snap;
  }

  setActive(active: boolean): void {
    if (this.disposed || this.active === active) return;
    this.active = active;
    if (active) {
      this.resize();
      this.lastMs = performance.now();
      this.loop(this.lastMs);
    } else {
      cancelAnimationFrame(this.rafId);
    }
  }

  resize(): void {
    const w = Math.max(1, this.host.clientWidth || 1280);
    const h = Math.max(1, this.host.clientHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
  }

  private loop = (nowMs: number): void => {
    if (!this.active || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.06, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    this.elapsed += dt;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.canvas.width / dpr;
    const h = this.canvas.height / dpr;
    const c = this.ctx;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    const warm = Math.max(0, Math.min(1, (this.warmth01 - 0.18) / 0.72));
    const accent = warm > 0.38 ? '#f4bd78' : '#8ee2ff';
    const accentSoft = warm > 0.38 ? 'rgba(244, 189, 120, 0.28)' : 'rgba(142, 226, 255, 0.28)';
    const second = warm > 0.38 ? '#78e6c8' : '#b2a8ff';

    const bg = c.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.65);
    bg.addColorStop(0, warm > 0.38 ? '#101522' : '#091322');
    bg.addColorStop(1, '#03050a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    drawPlateStarfieldBackdrop(c, w, h, this.elapsed, warm);

    c.strokeStyle = 'rgba(160, 200, 235, 0.08)';
    c.lineWidth = 1;
    for (let x = 80; x < w; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 80; y < h; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }

    const cx = w * 0.5;
    const cy = h * 0.5;
    const R = Math.min(w, h) * 0.33;
    const lock = Math.max(0, 1 - Math.hypot(this.tune01 - 0.66, this.tuneB01 - 0.52) * 1.9);
    const drawCtx = {
      c, w, h, cx, cy, R, t: this.elapsed, u: this.tune01, v: this.tuneB01,
      lock, warm, accent, accentSoft, second, pointerX: this.pointerX, pointerY: this.pointerY,
    };
    c.save();
    if (!drawWaveAndGravity2DPlate(this.minigameId, drawCtx)) {
      drawDeepAndHorizon2DPlate(this.minigameId, drawCtx);
    }
    c.restore();

    drawPlateFormulaAndLoupe(
      c, this.canvas, dpr, w, h, this.minigameId,
      this.pointerX, this.pointerY, this.pointerInside, this.elapsed, accent, second, lock
    );
    if (this.gameplaySnap) drawGameplayLabOverlay(c, w, h, this.gameplaySnap, this.warmth01);
    this.onLockChange?.(lock);
  };

  dispose(): void {
    this.disposed = true;
    this.setActive(false);
    this.canvas.removeEventListener('pointermove', this.onPointerBound);
    this.canvas.removeEventListener('pointerleave', this.onLeaveBound);
    window.removeEventListener('resize', this.onResizeBound);
    this.canvas.remove();
  }
}
