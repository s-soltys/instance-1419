import { drawDeepAndHorizon2DPlate } from './minigame2dDeepHorizon';
import { drawPlateFormulaAndLoupe, drawPlateStarfieldBackdrop } from './minigame2dLoupeOverlay';

const TAU = Math.PI * 2;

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
 * Every instrument gets a unique, tactile, high-contrast scientific plate visualization responding
 * live to tune01, tuneB01, pointer position, and Warmth H% (85% amber-brass -> 22% glacial cyan).
 */
export class Minigame2DConceptCanvas {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private minigameId = 'wave_shaper';
  private tune01 = 0.35;
  private tuneB01 = 0.55;
  private warmth01 = 0.85;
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

    // Deep editorial darkroom plate ground
    const bg = c.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.65);
    bg.addColorStop(0, warm > 0.38 ? '#101522' : '#091322');
    bg.addColorStop(1, '#03050a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    drawPlateStarfieldBackdrop(c, w, h, this.elapsed, warm);

    // Subtle astrometric coordinate ticks
    c.strokeStyle = 'rgba(160, 200, 235, 0.08)';
    c.lineWidth = 1;
    for (let x = 80; x < w; x += 80) {
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
    }
    for (let y = 80; y < h; y += 80) {
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
    }

    const lock = this.drawInstrument(c, w, h, warm, accent, accentSoft, second);
    drawPlateFormulaAndLoupe(
      c, this.canvas, dpr, w, h, this.minigameId,
      this.pointerX, this.pointerY, this.pointerInside, this.elapsed, accent, second, lock
    );
    this.onLockChange?.(lock);
  };

  private drawInstrument(
    c: CanvasRenderingContext2D,
    w: number,
    h: number,
    warm: number,
    accent: string,
    accentSoft: string,
    second: string
  ): number {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const R = Math.min(w, h) * 0.33;
    const t = this.elapsed;
    const u = this.tune01;
    const v = this.tuneB01;
    const lock = Math.max(0, 1 - Math.hypot(u - 0.66, v - 0.52) * 1.9);

    c.save();
    switch (this.minigameId) {
      case 'wave_shaper': {
        // Chladni Harmonic Nodal Plate
        const n = 2 + u * 5;
        const m = 1 + v * 5;
        c.strokeStyle = accent;
        c.lineWidth = 1.6;
        c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.stroke();
        c.strokeStyle = accentSoft;
        c.beginPath(); c.arc(cx, cy, R * 1.07, 0, TAU); c.stroke();
        for (let i = 0; i < 2400; i++) {
          const a = (i * 2.39996) % TAU;
          const rad = Math.sqrt(i / 2400) * R * 0.96;
          const px = (Math.cos(a) * rad) / R;
          const py = (Math.sin(a) * rad) / R;
          const val = Math.cos(n * Math.PI * px) * Math.cos(m * Math.PI * py) - Math.cos(m * Math.PI * px) * Math.cos(n * Math.PI * py);
          const nodal = Math.exp(-Math.abs(val) * (4.5 + lock * 9));
          if (nodal < 0.24) continue;
          c.fillStyle = nodal > 0.62 ? accent : second;
          c.globalAlpha = Math.min(1, nodal * 1.15);
          c.fillRect(cx + px * R - 1.4, cy + py * R - 1.4, 3.0, 3.0);
        }
        c.globalAlpha = 1;
        break;
      }
      case 'light_dispersion': {
        // Newton Darkroom Slit Spectrograph
        c.strokeStyle = accent;
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(cx - R * 1.35, cy);
        c.lineTo(cx - R * 0.15, cy);
        c.stroke();
        // Brass slit + triangle prism
        const tilt = (u - 0.5) * 0.7;
        c.save();
        c.translate(cx - R * 0.1, cy);
        c.rotate(tilt);
        c.strokeStyle = '#e8f4ff';
        c.fillStyle = 'rgba(130, 196, 255, 0.14)';
        c.beginPath();
        c.moveTo(0, -R * 0.34);
        c.lineTo(R * 0.32, R * 0.24);
        c.lineTo(-R * 0.32, R * 0.24);
        c.closePath();
        c.fill(); c.stroke();
        c.restore();
        const cols = ['#8c64ff', '#48a8ff', '#52e8b4', '#ffd068', '#ff6454'];
        cols.forEach((col, i) => {
          const ang = (i - 2) * (0.08 + v * 0.12) + tilt * 0.9;
          const grad = c.createLinearGradient(cx, cy, cx + R * 1.4, cy + Math.sin(ang) * R * 1.4);
          grad.addColorStop(0, col);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          c.strokeStyle = grad;
          c.lineWidth = 14;
          c.globalAlpha = 0.65;
          c.beginPath();
          c.moveTo(cx + R * 0.08, cy);
          c.lineTo(cx + R * 1.35, cy + Math.sin(ang) * R * 1.35);
          c.stroke();
        });
        c.globalAlpha = 1;
        break;
      }
      case 'spectral_prism': {
        // Alchemy Polar Ring Spectroscope
        const rings = [
          { r: R * 0.42, col: '#52e8b4', label: 'O-III 500.7nm' },
          { r: R * 0.64, col: '#ff6472', label: 'H-α 656.3nm' },
          { r: R * 0.86, col: '#ffc966', label: 'S-II 671.6nm' },
          { r: R * 1.05, col: '#78b8ff', label: 'He-II 468.6nm' },
        ];
        rings.forEach((rg, idx) => {
          const active = Math.abs(u - (idx + 0.5) / 4) < 0.35 ? 0.92 : 0.32;
          c.strokeStyle = rg.col;
          c.globalAlpha = active;
          c.lineWidth = 3 + lock * 3;
          c.beginPath();
          c.arc(cx, cy, rg.r, v * TAU, v * TAU + TAU * (0.58 + 0.35 * lock));
          c.stroke();
          c.globalAlpha = 0.8;
          c.font = '500 10px ui-monospace, monospace';
          c.fillStyle = rg.col;
          c.fillText(rg.label, cx + rg.r + 8, cy + (idx - 1.5) * 14);
        });
        c.globalAlpha = 1;
        break;
      }
      case 'michelson_fringe': {
        // Copperplate Moiré Interference Plate
        const off = (u - 0.66) * R * 0.55;
        const offY = (v - 0.52) * R * 0.45;
        for (let i = 1; i <= 26; i++) {
          const rad = (i / 26) * R * 1.15;
          c.strokeStyle = accent;
          c.globalAlpha = 0.34 + 0.45 * lock;
          c.lineWidth = 1.2;
          c.beginPath(); c.arc(cx - off, cy - offY, rad, 0, TAU); c.stroke();
          c.strokeStyle = second;
          c.beginPath(); c.arc(cx + off, cy + offY, rad, 0, TAU); c.stroke();
        }
        c.globalAlpha = 1;
        break;
      }
      case 'polarization_filter': {
        // Photoelastic Soap-Film Stress Map draining to dark starlight
        const glare = Math.pow(Math.cos((u - 0.66) * Math.PI), 2);
        for (let i = 0; i < 18; i++) {
          const rad = R * (0.18 + i * 0.055);
          c.strokeStyle = `hsla(${(i * 28 + v * 220 + t * 22) % 360}, 78%, 62%, ${((1 - glare) * 0.58).toFixed(3)})`;
          c.lineWidth = 6;
          c.beginPath();
          c.ellipse(cx, cy, rad, rad * (0.62 + 0.3 * Math.sin(i * 0.5 + t)), u * Math.PI, 0, TAU);
          c.stroke();
        }
        // Hidden star beacons emerge as glare clears
        for (let s = 0; s < 5; s++) {
          const a = s * 1.25 + 0.4;
          const sx = cx + Math.cos(a) * R * (0.35 + (s % 2) * 0.28);
          const sy = cy + Math.sin(a) * R * 0.42;
          c.fillStyle = accent;
          c.globalAlpha = 0.15 + glare * 0.85;
          c.beginPath(); c.arc(sx, sy, 3 + glare * 3, 0, TAU); c.fill();
        }
        c.globalAlpha = 1;
        break;
      }
      case 'lens_focus': {
        // Astrometric Caustic Iso-Contour Map
        for (let k = 1; k <= 8; k++) {
          const rad = (k / 8) * R * 1.1;
          c.strokeStyle = k % 2 === 0 ? accent : second;
          c.globalAlpha = 0.32 + lock * 0.55;
          c.lineWidth = k === 4 ? 2.2 : 1.1;
          c.beginPath();
          for (let a = 0; a <= TAU + 0.05; a += 0.08) {
            const shear = (1 - lock) * 28 * Math.cos(2 * a + u * TAU);
            const rr = rad + shear;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (a === 0) c.moveTo(px, py);
            else c.lineTo(px, py);
          }
          c.stroke();
        }
        c.globalAlpha = 1;
        break;
      }
      case 'gravity_slingshot': {
        // Brass Astrolabe Orrery Trajectory Plotter
        c.strokeStyle = accentSoft;
        for (let k = 1; k <= 5; k++) {
          c.beginPath(); c.arc(cx, cy, (k / 5) * R, 0, TAU); c.stroke();
        }
        c.fillStyle = accent;
        c.beginPath(); c.arc(cx, cy, 14, 0, TAU); c.fill();
        // Ballistic curve bending dynamically around well
        c.strokeStyle = lock > 0.7 ? '#8be9c0' : accent;
        c.lineWidth = 2.4;
        c.beginPath();
        for (let i = 0; i <= 80; i++) {
          const f = i / 80;
          const x = cx - R * 1.2 + f * R * 2.4;
          const bend = Math.exp(-Math.pow((f - 0.5) * 3.2, 2)) * (R * (0.85 - v * 0.65));
          const y = cy + (u - 0.5) * R * 0.9 - bend;
          if (i === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        c.stroke();
        // Green target gate
        c.strokeStyle = '#8be9c0';
        c.lineWidth = 3;
        c.beginPath(); c.arc(cx + R * 1.05, cy - R * 0.14, 18, 0, TAU); c.stroke();
        break;
      }
      case 'exoplanet_transit': {
        // Observatory Strip-Chart Drum Recorder
        const boxW = R * 2.6;
        const boxH = R * 1.1;
        const bx = cx - boxW * 0.5;
        const by = cy - boxH * 0.5;
        c.strokeStyle = accentSoft;
        c.strokeRect(bx, by, boxW, boxH);
        const period = 0.22 + u * 0.34;
        const depth = 0.18 + v * 0.52;
        c.strokeStyle = accent;
        c.lineWidth = 2.2;
        c.beginPath();
        for (let i = 0; i <= 180; i++) {
          const f = i / 180;
          const phase = ((f + t * 0.04) % period) / period;
          const dip = Math.abs(phase - 0.5) < 0.12 ? depth * Math.cos(((phase - 0.5) / 0.12) * Math.PI * 0.5) : 0;
          const x = bx + f * boxW;
          const y = by + boxH * 0.22 + dip * boxH * 0.62;
          if (i === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        c.stroke();
        break;
      }
      case 'binary_mass_scale': {
        // Lagrange Contour Map + Apothecary Fulcrum Beam
        const tilt = (u - v) * 0.48;
        c.save();
        c.translate(cx, cy);
        c.rotate(tilt);
        c.strokeStyle = accent;
        c.lineWidth = 3;
        c.beginPath(); c.moveTo(-R * 0.95, 0); c.lineTo(R * 0.95, 0); c.stroke();
        c.fillStyle = accent;
        c.beginPath(); c.arc(-R * (0.35 + u * 0.5), 0, 14 + v * 12, 0, TAU); c.fill();
        c.fillStyle = second;
        c.beginPath(); c.arc(R * (0.35 + (1 - u) * 0.5), 0, 22 - v * 10, 0, TAU); c.fill();
        c.restore();
        // Fulcrum triangle
        c.strokeStyle = '#fff3d6';
        c.beginPath();
        c.moveTo(cx, cy + 8);
        c.lineTo(cx - 18, cy + 44);
        c.lineTo(cx + 18, cy + 44);
        c.closePath();
        c.stroke();
        break;
      }
      case 'einstein_cross': {
        // 4 Synchronized Photometric Film Strips
        const labels = ['IMG A · 0.0d', 'IMG B · +11.4d', 'IMG C · +18.7d', 'IMG D · +31.2d'];
        const delays = [0, 0.18, 0.34, 0.54];
        labels.forEach((lbl, idx) => {
          const y0 = cy - R * 0.84 + idx * (R * 0.56);
          const left = cx - R * 1.15;
          const sw = R * 2.3;
          c.strokeStyle = accentSoft;
          c.strokeRect(left, y0 - 22, sw, 44);
          c.fillStyle = accent;
          c.font = '500 10px ui-monospace, monospace';
          c.fillText(lbl, left + 8, y0 - 7);
          c.strokeStyle = idx === 0 ? accent : second;
          c.lineWidth = 1.8;
          c.beginPath();
          for (let i = 0; i <= 100; i++) {
            const f = i / 100;
            const shift = idx === 0 ? 0 : (u - 0.66) * 0.4 + delays[idx] * (1 - lock);
            const p = f - shift - t * 0.05;
            const pulse = Math.exp(-Math.pow(((p * 3) % 1 + 1) % 1 - 0.5, 2) * 48);
            const x = left + f * sw;
            const y = y0 + 12 - pulse * 24;
            if (i === 0) c.moveTo(x, y);
            else c.lineTo(x, y);
          }
          c.stroke();
        });
        break;
      }
      case 'pulsar_echo': {
        // Radar Persistence Phosphor Scope
        c.strokeStyle = accentSoft;
        for (let k = 1; k <= 4; k++) {
          c.beginPath(); c.arc(cx, cy, (k / 4) * R, 0, TAU); c.stroke();
        }
        const sweep = (t * (1.2 + v * 1.6) + u * TAU) % TAU;
        for (let a = 0; a < 24; a++) {
          const ang = sweep - a * 0.045;
          c.strokeStyle = warm > 0.38 ? `rgba(244,189,120,${(1 - a / 24) * 0.48})` : `rgba(116,238,210,${(1 - a / 24) * 0.52})`;
          c.lineWidth = 2;
          c.beginPath();
          c.moveTo(cx, cy);
          c.lineTo(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R);
          c.stroke();
        }
        // Target catch knot
        c.fillStyle = '#8be9c0';
        c.beginPath(); c.arc(cx + Math.cos(1.1) * R * 0.78, cy + Math.sin(1.1) * R * 0.78, 8, 0, TAU); c.fill();
        break;
      }
      case 'multiband_loupe': {
        // 120-degree Tri-Split Optical / Near-IR / X-Ray Loupe
        const bands = [
          { col: 'rgba(130, 176, 255, 0.24)', title: 'OPTICAL 550nm' },
          { col: 'rgba(255, 166, 94, 0.26)', title: 'NEAR-IR 2.1µm' },
          { col: 'rgba(132, 244, 212, 0.24)', title: 'X-RAY 4 keV' },
        ];
        const rot = u * TAU;
        bands.forEach((b, i) => {
          const a0 = rot + (i * TAU) / 3;
          const a1 = a0 + TAU / 3;
          c.fillStyle = b.col;
          c.beginPath();
          c.moveTo(cx, cy);
          c.arc(cx, cy, R * (0.78 + v * 0.32), a0, a1);
          c.closePath();
          c.fill();
          c.strokeStyle = accent;
          c.lineWidth = 1.4;
          c.stroke();
          const mid = (a0 + a1) * 0.5;
          c.fillStyle = '#fff5e2';
          c.font = '600 10px ui-monospace, monospace';
          c.textAlign = 'center';
          c.fillText(b.title, cx + Math.cos(mid) * R * 0.54, cy + Math.sin(mid) * R * 0.54);
        });
        c.textAlign = 'left';
        break;
      }
      default: {
        drawDeepAndHorizon2DPlate(this.minigameId, {
          c, w, h, cx, cy, R, t, u, v, lock, warm, accent, accentSoft, second,
          pointerX: this.pointerX, pointerY: this.pointerY,
        });
        break;
      }
    }
    c.restore();
    return lock;
  }

  dispose(): void {
    this.disposed = true;
    this.setActive(false);
    this.canvas.removeEventListener('pointermove', this.onPointerBound);
    this.canvas.removeEventListener('pointerleave', this.onLeaveBound);
    window.removeEventListener('resize', this.onResizeBound);
    this.canvas.remove();
  }
}
