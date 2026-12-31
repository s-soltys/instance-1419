import { drawDeepAndHorizon2DPlate } from './minigame2dDeepHorizon';
import { drawWaveAndGravity2DPlate } from './minigame2dWaveGravity';
import { drawPlateFormulaAndLoupe, drawPlateStarfieldBackdrop } from './minigame2dLoupeOverlay';
import { drawGameplayLabOverlay, type GameplayLabSnapshot } from './MinigameGameplayLab';

export interface Concept2DLabels {
  tuneLabel: string;
  tuneBLabel: string;
}

export type Plate2DThemeId = 'obsidian' | 'palomar' | 'parchment' | 'solaris' | 'chiaroscuro' | 'sophon_cyan';

const PLATE_THEMES: ReadonlyArray<{ id: Plate2DThemeId; label: string; bg0: string; bg1: string; grid: string; accent: string; second: string }> = [
  { id: 'obsidian', label: 'Obsidian Darkroom', bg0: '#101522', bg1: '#03050a', grid: 'rgba(160, 200, 235, 0.08)', accent: '#f4bd78', second: '#78e6c8' },
  { id: 'palomar', label: 'Palomar Prussian', bg0: '#0a2042', bg1: '#030a18', grid: 'rgba(130, 212, 255, 0.12)', accent: '#9ae2ff', second: '#e8f6ff' },
  { id: 'parchment', label: 'Bronze Folio', bg0: '#1d140c', bg1: '#090604', grid: 'rgba(244, 189, 120, 0.11)', accent: '#ffcb80', second: '#e08e52' },
  { id: 'solaris', label: 'Solaris Opal', bg0: '#0b1c24', bg1: '#04090f', grid: 'rgba(114, 238, 212, 0.11)', accent: '#62f0d4', second: '#e298ff' },
  { id: 'chiaroscuro', label: 'Candle Chiaroscuro', bg0: '#1b1116', bg1: '#050307', grid: 'rgba(242, 178, 108, 0.09)', accent: '#f6b96d', second: '#d7849c' },
  { id: 'sophon_cyan', label: 'Unfolded Circuit', bg0: '#06182c', bg1: '#020710', grid: 'rgba(72, 224, 255, 0.14)', accent: '#4ce8ff', second: '#f4c474' },
];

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
  private dragging = false;
  private lastDragX = 0;
  private lastDragY = 0;
  private rippleX = 0.5;
  private rippleY = 0.5;
  private rippleAge = 1;
  private themeIdx = 0;
  private readonly themeBtn: HTMLButtonElement;
  private elapsed = 0;
  private lastMs = 0;
  private rafId = 0;
  private active = false;
  private disposed = false;
  private onLockChange?: (lock01: number) => void;
  private onDialDrag?: (da: number, db: number) => void;
  private readonly onResizeBound: () => void;
  private readonly onDownBound: (e: PointerEvent) => void;
  private readonly onPointerBound: (e: PointerEvent) => void;
  private readonly onUpBound: () => void;
  private readonly onLeaveBound: () => void;

  constructor(
    private readonly host: HTMLElement,
    onLockChange?: (lock01: number) => void,
    onDialDrag?: (da: number, db: number) => void
  ) {
    this.onLockChange = onLockChange;
    this.onDialDrag = onDialDrag;
    this.canvas = document.createElement('canvas');
    Object.assign(this.canvas.style, { width: '100%', height: '100%', display: 'block', cursor: 'crosshair' });
    this.ctx = this.canvas.getContext('2d')!;
    this.host.appendChild(this.canvas);
    this.themeBtn = document.createElement('button');
    this.themeBtn.type = 'button';
    this.themeBtn.className = 'mgs-choice-btn';
    this.themeBtn.style.cssText = 'position:absolute;right:22px;top:94px;z-index:5;font-size:10px;padding:4px 8px';
    this.themeBtn.textContent = `🎨 Plate: ${PLATE_THEMES[0].label}`;
    this.themeBtn.title = 'Cycle 6 archival 2D illustration paper/ink themes';
    this.themeBtn.onclick = () => {
      this.themeIdx = (this.themeIdx + 1) % PLATE_THEMES.length;
      this.themeBtn.textContent = `🎨 Plate: ${PLATE_THEMES[this.themeIdx].label}`;
    };
    this.host.appendChild(this.themeBtn);
    this.onResizeBound = () => this.resize();
    this.onDownBound = (e: PointerEvent) => {
      const r = this.canvas.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      this.dragging = true;
      this.lastDragX = e.clientX;
      this.lastDragY = e.clientY;
      this.rippleX = (e.clientX - r.left) / r.width;
      this.rippleY = (e.clientY - r.top) / r.height;
      this.rippleAge = 0;
      this.canvas.setPointerCapture?.(e.pointerId);
    };
    this.onPointerBound = (e: PointerEvent) => {
      const r = this.canvas.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      this.pointerInside = true;
      this.pointerX = ((e.clientX - r.left) / r.width) * 2 - 1;
      this.pointerY = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (this.dragging && this.onDialDrag) {
        const dx = e.clientX - this.lastDragX;
        const dy = e.clientY - this.lastDragY;
        this.lastDragX = e.clientX;
        this.lastDragY = e.clientY;
        this.onDialDrag(dx * 0.0026, -dy * 0.0026);
      }
    };
    this.onUpBound = () => { this.dragging = false; };
    this.onLeaveBound = () => { this.pointerInside = false; this.dragging = false; };
    this.canvas.addEventListener('pointerdown', this.onDownBound);
    this.canvas.addEventListener('pointermove', this.onPointerBound);
    window.addEventListener('pointerup', this.onUpBound);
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
    const theme = PLATE_THEMES[this.themeIdx];
    const accent = this.themeIdx === 0 ? (warm > 0.38 ? '#f4bd78' : '#8ee2ff') : theme.accent;
    const accentSoft = warm > 0.38 ? 'rgba(244, 189, 120, 0.28)' : 'rgba(142, 226, 255, 0.28)';
    const second = this.themeIdx === 0 ? (warm > 0.38 ? '#78e6c8' : '#b2a8ff') : theme.second;

    const bg = c.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.65);
    bg.addColorStop(0, this.themeIdx === 0 ? (warm > 0.38 ? '#101522' : '#091322') : theme.bg0);
    bg.addColorStop(1, theme.bg1);
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    drawPlateStarfieldBackdrop(c, w, h, this.elapsed, warm);

    c.strokeStyle = theme.grid;
    c.lineWidth = 1;
    for (let x = 80; x < w; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 80; y < h; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    if (this.rippleAge < 1) this.rippleAge = Math.min(1, this.rippleAge + dt * 2.4);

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
      this.pointerX, this.pointerY, this.pointerInside && !this.dragging, this.elapsed, accent, second, lock
    );
    if (this.rippleAge < 1) {
      c.save();
      c.strokeStyle = accent; c.globalAlpha = (1 - this.rippleAge) * 0.72; c.lineWidth = 1.6;
      c.beginPath(); c.arc(this.rippleX * w, this.rippleY * h, 10 + this.rippleAge * 44, 0, Math.PI * 2); c.stroke();
      c.restore();
    }
    if (this.gameplaySnap) drawGameplayLabOverlay(c, w, h, this.gameplaySnap, this.warmth01);
    this.onLockChange?.(lock);
  };

  dispose(): void {
    this.disposed = true;
    this.setActive(false);
    this.canvas.removeEventListener('pointerdown', this.onDownBound);
    this.canvas.removeEventListener('pointermove', this.onPointerBound);
    window.removeEventListener('pointerup', this.onUpBound);
    this.canvas.removeEventListener('pointerleave', this.onLeaveBound);
    window.removeEventListener('resize', this.onResizeBound);
    this.themeBtn.remove();
    this.canvas.remove();
  }
}
