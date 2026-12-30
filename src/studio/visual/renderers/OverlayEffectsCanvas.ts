import smacsUrl from '../../../../assets/astro/jwst_smacs0723.webp';

export type OverlayEffectKind =
  | 'none'
  | 'dream_motes_warm'
  | 'dream_motes_whisper'
  | 'dream_motes_halo'
  | 'dream_motes_psychedelic'
  | 'dream_motes_prism_veil'
  | 'dream_motes_rain_glass'
  | 'dream_motes_botanical_frame'
  | 'dream_motes_robed_veil'
  | 'overseer_zeiss_glass'
  | 'overseer_harmonic_scope'
  | 'overseer_tesseract_halo'
  | 'overseer_orrery_rings'
  | 'overseer_seam_interferometer'
  | 'overseer_robed_echo'
  | 'sibling_quantum_ribbon'
  | 'sibling_light_cone'
  | 'sibling_gravitational_echo'
  | 'sky_zeiss'
  | 'sky_solar_brass'
  | 'sky_zeiss_brass_ticks'
  | 'sky_zeiss_outer_ring'
  | 'sky_microlens_jwst'
  | 'sky_einstein_cross'
  | 'sky_astrolabe_constellations'
  | 'sky_spectral_prism_scanner'
  | 'sky_three_body_ephemeris'
  | 'instrument_zeiss'
  | 'instrument_solar_brass'
  | 'instrument_zeiss_brass_arc'
  | 'instrument_cryo_frost'
  | 'instrument_quantum_interferometer'
  | 'instrument_pulsar_ripples';

interface DustMote {
  x: number;
  phase: number;
  speed: number;
  size: number;
}

const TAU = Math.PI * 2;
const ICE = '#95e3ff';
const GOLD = '#ffd397';

function strokeArc(c: CanvasRenderingContext2D, radius: number, start = 0, end = TAU): void {
  c.beginPath();
  c.arc(0, 0, radius, start, end);
  c.stroke();
}

/**
 * Lightweight DPR-capped 2D canvas overlay for:
 * - Subtle golden dust motes & rising mug steam over our real DreamCanvas wiped portraits
 * - Afterlight's Living Signal standing-wave reference
 * - Observatory sky bezel/reticle visual cues over our real OpticsScene 3D starfield
 * - Instrument eyepiece bezel comparisons over the real JWST SMACS 0723 deep-field plate
 */
export class OverlayEffectsCanvas {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly motes: DustMote[];
  private readonly smacsImg = new Image();
  private readonly projected = new Float32Array(16 * 2);

  private kind: OverlayEffectKind = 'none';
  private warmth01 = 0.9;
  private voiceLevel = 0;
  private lockProgress = 0.64;
  private overseerPhaseLabel = '01 · COLD START';
  private centeredLayout = false;

  private width = 1280;
  private height = 720;
  private dpr = 1;
  private pointerX = 0.5;
  private pointerY = 0.5;
  private smoothPtrX = 0.5;
  private smoothPtrY = 0.5;
  private rafId = 0;
  private lastMs = 0;
  private elapsed = 0;
  private active = false;
  private disposed = false;

  private readonly onResizeBound = () => this.resize();
  private readonly onPointerMoveBound = (e: PointerEvent) => {
    const rect = this.canvas.getBoundingClientRect();
    const ox = rect.width > 0 ? rect.left : 0;
    const oy = rect.height > 0 ? rect.top : 0;
    const rw = rect.width > 0 ? rect.width : Math.max(1, window.innerWidth);
    const rh = rect.height > 0 ? rect.height : Math.max(1, window.innerHeight);
    this.pointerX = Math.max(0.08, Math.min(0.92, (e.clientX - ox) / rw));
    this.pointerY = Math.max(0.12, Math.min(0.88, (e.clientY - oy) / rh));
  };

  constructor(container: HTMLElement, private readonly showReadouts = true) {
    this.container = container;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'vs-canvas vs-overlay-canvas';
    this.canvas.style.pointerEvents = 'none';
    this.container.appendChild(this.canvas);
    const ctx = this.canvas.getContext('2d');
    if (!ctx) {
      throw new Error('OverlayEffectsCanvas failed to acquire 2D context');
    }
    this.ctx = ctx;

    this.smacsImg.src = smacsUrl;

    let seed = 14197;
    const rand = () => {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    this.motes = Array.from({ length: 84 }, () => ({
      x: rand(),
      phase: rand(),
      speed: 0.45 + rand() * 0.65,
      size: 0.7 + Math.pow(rand(), 3) * 1.9,
    }));

    window.addEventListener('resize', this.onResizeBound);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    this.resize();
  }

  private fillText(c: CanvasRenderingContext2D, label: string, x: number, y: number): void {
    if (this.showReadouts) c.fillText(label, x, y);
  }

  private readout(c: CanvasRenderingContext2D, label: string, x: number, y: number, width: number): void {
    if (!this.showReadouts) return;
    c.globalCompositeOperation = 'source-over';
    c.globalAlpha = 1;
    c.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.textAlign = 'center';
    c.fillStyle = '#bceaff';
    c.shadowColor = '#020912';
    c.shadowBlur = 4;
    c.fillText(label, x, y, width);
  }

  setKind(kind: OverlayEffectKind): void {
    this.kind = kind;
    this.canvas.style.display = kind === 'none' ? 'none' : 'block';
    this.setActive(kind !== 'none');
  }

  setWarmth(humanityPct: number): void {
    this.warmth01 = Math.max(0, Math.min(1, humanityPct / 100));
  }

  setVoiceLevel(level: number): void {
    this.voiceLevel = Math.max(0, Math.min(1, level));
  }

  setLockProgress(p: number): void {
    this.lockProgress = Math.max(0, Math.min(1, p));
  }

  setOverseerPhaseLabel(label: string): void {
    this.overseerPhaseLabel = label.toUpperCase();
  }

  setCenteredLayout(centered: boolean): void {
    this.centeredLayout = centered;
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
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
  }

  resize(): void {
    if (this.disposed) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
  }

  private loop = (nowMs: number): void => {
    if (!this.active || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.08, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    this.elapsed += dt;

    const c = this.ctx;
    const w = this.width;
    const h = this.height;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    switch (this.kind) {
      case 'dream_motes_warm':
        this.drawDreamMotes(c, w, h, false, 1.0);
        break;
      case 'dream_motes_whisper':
        this.drawDreamMotes(c, w, h, false, 0.45);
        break;
      case 'dream_motes_halo':
        this.drawDreamMotes(c, w, h, true, 0.62);
        break;
      case 'dream_motes_psychedelic':
        this.drawDreamPsychedelicAura(c, w, h);
        break;
      case 'dream_motes_prism_veil':
        this.drawPrismVeil(c, w, h);
        break;
      case 'dream_motes_rain_glass':
        this.drawDreamRainGlass(c, w, h);
        break;
      case 'dream_motes_botanical_frame':
        this.drawDreamBotanicalFrame(c, w, h);
        break;
      case 'dream_motes_robed_veil':
        this.drawDreamRobedVeil(c, w, h);
        break;
      case 'overseer_zeiss_glass':
        this.drawOverseerZeissGlass(c, w, h);
        break;
      case 'overseer_harmonic_scope':
        this.drawOverseerHarmonicScope(c, w, h);
        break;
      case 'overseer_tesseract_halo':
        this.drawTesseract(c, w, h);
        break;
      case 'overseer_orrery_rings':
        this.drawOverseerOrrery(c, w, h);
        break;
      case 'overseer_seam_interferometer':
        this.drawOverseerSeamInterferometer(c, w, h);
        break;
      case 'overseer_robed_echo':
        this.drawOverseerRobedEcho(c, w, h);
        break;
      case 'sibling_quantum_ribbon':
        this.drawSiblingQuantumRibbon(c, w, h);
        break;
      case 'sibling_light_cone':
        this.drawSiblingLightCone(c, w, h);
        break;
      case 'sibling_gravitational_echo':
        this.drawSiblingGravitationalEcho(c, w, h);
        break;
      case 'sky_zeiss':
      case 'sky_solar_brass':
      case 'sky_zeiss_brass_ticks':
      case 'sky_zeiss_outer_ring':
        this.drawSkyReticle(c, w, h, this.kind);
        break;
      case 'sky_microlens_jwst':
        this.drawSkyMicrolensJwst(c, w, h, dt);
        break;
      case 'sky_einstein_cross':
        this.drawEinsteinCross(c, w, h, dt);
        break;
      case 'sky_astrolabe_constellations':
        this.drawSkyAstrolabe(c, w, h, dt);
        break;
      case 'sky_spectral_prism_scanner':
        this.drawSkySpectralPrismScanner(c, w, h, dt);
        break;
      case 'sky_three_body_ephemeris':
        this.drawSkyThreeBodyEphemeris(c, w, h, dt);
        break;
      case 'instrument_zeiss':
      case 'instrument_solar_brass':
      case 'instrument_zeiss_brass_arc':
      case 'instrument_cryo_frost':
      case 'instrument_quantum_interferometer':
      case 'instrument_pulsar_ripples':
        this.drawInstrumentPlate(c, w, h, this.kind);
        break;
      default:
        break;
    }
  };

  private drawDreamMotes(
    c: CanvasRenderingContext2D,
    w: number,
    h: number,
    withHalo: boolean,
    densityScale: number,
    tint?: string
  ): void {
    const t = this.elapsed;
    const warmFactor = this.warmth01;

    // Subtle ambient rim halo reacting softly to simulated voice
    if (withHalo) {
      const glowA = (0.065 + this.voiceLevel * 0.095) * (0.7 + 0.3 * densityScale);
      const gx = w * 0.34;
      const gy = h * 0.48;
      const grad = c.createRadialGradient(gx, gy, h * 0.08, gx, gy, h * 0.56);
      grad.addColorStop(
        0,
        warmFactor > 0.45
          ? `rgba(244, 186, 112, ${glowA.toFixed(3)})`
          : `rgba(136, 198, 232, ${glowA.toFixed(3)})`
      );
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      c.save();
      c.globalCompositeOperation = 'screen';
      c.fillStyle = grad;
      c.fillRect(0, 0, w * 0.72, h);
      c.restore();
    }

    // Floating warm motes restricted gracefully to the left painting zone (x < 0.65)
    c.save();
    c.globalCompositeOperation = 'lighter';
    c.fillStyle = tint ?? (warmFactor > 0.45 ? '#ffd089' : '#a8d6f0');
    const moteLimit = Math.max(24, Math.floor(this.motes.length * (0.45 + 0.55 * densityScale)));
    for (let idx = 0; idx < moteLimit; idx++) {
      const m = this.motes[idx];
      const p = (m.phase + t * m.speed * 0.052) % 1;
      const x = m.x * w * 0.64 + Math.sin(p * 7 + m.phase * 18) * 14;
      const y = (1 - p) * h * 0.96;
      const edgeFade = 1 - Math.max(0, (x / w - 0.50) / 0.16);
      c.globalAlpha = Math.sin(p * Math.PI) * 0.32 * densityScale * Math.max(0, edgeFade);
      c.fillRect(x, y, m.size, m.size);
    }

    // Delicate rising coffee/cup steam curls over left table area
    c.strokeStyle = tint ?? (warmFactor > 0.45 ? '#ffe3b8' : '#b8d8eb');
    c.lineWidth = 5.5;
    for (const [sx, sy] of [
      [w * 0.25, h * 0.63],
      [w * 0.40, h * 0.66],
    ]) {
      for (let i = 0; i < 14; i++) {
        const p = (t * 0.19 + i / 14) % 1;
        const cx = sx - p * 28 + Math.sin(p * 9 + t * 1.05 + sx) * p * 18;
        const cy = sy - p * 115;
        c.globalAlpha = 0.03 * densityScale * Math.sin(p * Math.PI) * (0.4 + 0.6 * warmFactor);
        c.beginPath();
        c.ellipse(cx, cy, 4 + p * 12, 16, 0.35 * Math.sin(t + p * 8), 0, TAU);
        c.stroke();
      }
    }
    c.restore();
  }

  private drawPrismVeil(c: CanvasRenderingContext2D, w: number, h: number): void {
    const t = this.elapsed;
    const warm = Math.max(0, Math.min(1, (this.warmth01 - 0.18) / 0.72));
    const pearl = `rgb(${154 + 101 * warm} ${232 - 19 * warm} ${255 - 101 * warm})`;
    const rose = `rgb(${132 + 123 * warm} ${191 - 33 * warm} ${255 - 109 * warm})`;
    c.save();
    c.beginPath();
    c.rect(0, 0, Math.floor(w * 0.64), h);
    c.clip();
    this.drawDreamMotes(c, w, h, false, 0.58, pearl);
    c.globalCompositeOperation = 'screen';

    // A fan of grazing reflections. Separate the wavelengths at the shoulders,
    // letting them converge to a white-gold hairline at the bend.
    const film = c.createLinearGradient(0, h * 0.83, w * 0.39, 0);
    film.addColorStop(0, 'transparent');
    film.addColorStop(0.26, rose);
    film.addColorStop(0.43, pearl);
    film.addColorStop(0.51, '#fff9ee');
    film.addColorStop(0.62, '#c2ebf5');
    film.addColorStop(0.79, rose);
    film.addColorStop(1, 'transparent');
    for (let i = 0; i < 3; i++) {
      const drift = Math.sin(t * (0.18 + i * 0.03) + i * 2.1);
      const bend = 0.025 + i * 0.057 + 0.021 * drift;
      for (let j = -1; j <= 1; j++) {
        c.beginPath();
        c.moveTo(-w * 0.02, h * (0.88 - i * 0.14 + j * 0.04));
        c.bezierCurveTo(w * (bend + j * 0.012), h * 0.33, w * 0.04, h * (bend - j * 0.012),
          w * (0.52 - i * 0.06), -h * 0.015);
        c.strokeStyle = j === 0 ? film : j < 0 ? rose : pearl;
        c.lineWidth = j === 0 ? 1 : 2.4;
        c.globalAlpha = j === 0 ? 0.26 + 0.1 * drift : 0.08;
        c.stroke();
        c.lineWidth = h * 0.022;
        c.globalAlpha = 0.023 + this.voiceLevel * 0.012;
        c.stroke();
      }
    }

    // Broken bokeh rims follow the outside of the portrait, leaving the table clear.
    c.lineCap = 'round';
    for (let i = 0; i < 22; i++) {
      const m = this.motes[i];
      const p = (m.phase + t * m.speed * 0.024) % 1;
      const x = w * (0.02 + m.x * 0.105 + p ** 6 * 0.32);
      const y = h * (1 - p) * 0.87;
      const radius = h * 0.013 * m.size ** 2;
      const a = m.phase * TAU + t * 0.12;
      c.save();
      c.translate(x, y);
      c.fillStyle = pearl;
      c.globalAlpha = Math.sin(p * Math.PI) * 0.055;
      c.beginPath();
      c.arc(0, 0, radius, 0, TAU);
      c.fill();
      c.strokeStyle = rose;
      c.lineWidth = radius * 0.22;
      strokeArc(c, radius, a - 1.1, a + 1.1);
      c.globalAlpha *= 6;
      c.strokeStyle = pearl;
      c.lineWidth = 0.95;
      strokeArc(c, radius, a - 0.85, a + 0.55);
      c.restore();
    }
    c.restore();
  }

  private drawDreamPsychedelicAura(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Living bioluminescent watercolor wisps & rising iridescent bokeh softly framing the left portrait
    const t = this.elapsed;
    const warm = this.warmth01;
    const voiceBoost = 1 + this.voiceLevel * 0.45;
    this.drawDreamMotes(c, w, h, true, 0.72);

    c.save();
    c.globalCompositeOperation = 'screen';
    const plumes: Array<[number, number, number, string]> = [
      [
        w * 0.16 + Math.sin(t * 0.34) * 28,
        h * 0.28 + Math.cos(t * 0.27) * 22,
        h * 0.34 * voiceBoost,
        warm > 0.45 ? 'rgba(188, 92, 232, 0.14)' : 'rgba(84, 152, 245, 0.15)',
      ],
      [
        w * 0.42 + Math.cos(t * 0.29) * 24,
        h * 0.72 + Math.sin(t * 0.31) * 18,
        h * 0.32 * voiceBoost,
        warm > 0.45 ? 'rgba(246, 158, 86, 0.14)' : 'rgba(92, 214, 236, 0.14)',
      ],
      [
        w * 0.28 + Math.sin(t * 0.22 + 1.8) * 32,
        h * 0.50 + Math.cos(t * 0.25 + 0.9) * 26,
        h * 0.38,
        warm > 0.45 ? 'rgba(92, 206, 204, 0.085)' : 'rgba(148, 126, 240, 0.11)',
      ],
    ];
    for (const [px, py, rad, col] of plumes) {
      const g = c.createRadialGradient(px, py, rad * 0.08, px, py, rad);
      g.addColorStop(0, col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, w * 0.66, h);
    }

    // Subtle iridescent silk breathing arcs curving around the portrait's edge
    for (let k = 0; k < 3; k++) {
      c.beginPath();
      const baseY = h * (0.24 + k * 0.26);
      for (let x = 0; x <= w * 0.62; x += 22) {
        const nx = x / (w * 0.62);
        const y = baseY + Math.sin(nx * 5.2 + t * (0.38 + k * 0.11) + k * 1.7) * (24 + 14 * this.voiceLevel);
        if (x === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      const fade = c.createLinearGradient(0, 0, w * 0.62, 0);
      fade.addColorStop(0, 'rgba(0,0,0,0)');
      fade.addColorStop(0.35, warm > 0.45 ? 'rgba(244, 180, 122, 0.18)' : 'rgba(128, 212, 250, 0.18)');
      fade.addColorStop(0.7, warm > 0.45 ? 'rgba(192, 114, 240, 0.14)' : 'rgba(148, 140, 245, 0.14)');
      fade.addColorStop(1, 'rgba(0,0,0,0)');
      c.strokeStyle = fade;
      c.lineWidth = 1.6;
      c.stroke();
    }
    c.restore();
  }

  private drawDreamRainGlass(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Rain-on-window glass & breathing kitchen candlelight framing our wiped portrait (x < 0.64)
    const t = this.elapsed;
    const warm = Math.max(0, Math.min(1, (this.warmth01 - 0.18) / 0.72));
    c.save();
    c.beginPath();
    c.rect(0, 0, Math.floor(w * 0.64), h);
    c.clip();

    // Gentle rising steam & sparse motes preserved over the cups
    this.drawDreamMotes(c, w, h, false, 0.52);

    // Subtle breathing amber candlelight glow from the lower-left kitchen table
    c.globalCompositeOperation = 'screen';
    const flicker = 0.90 + 0.06 * Math.sin(t * 4.3) + 0.04 * Math.sin(t * 7.9 + 1.3);
    const candleX = w * 0.14;
    const candleY = h * 0.74;
    const candleRad = h * (0.44 + 0.06 * this.voiceLevel) * flicker;
    const cg = c.createRadialGradient(candleX, candleY, h * 0.03, candleX, candleY, candleRad);
    cg.addColorStop(
      0,
      warm > 0.35
        ? `rgba(255, 196, 114, ${(0.16 * flicker * warm).toFixed(3)})`
        : `rgba(142, 204, 244, ${(0.11 * flicker).toFixed(3)})`
    );
    cg.addColorStop(
      0.55,
      warm > 0.35
        ? `rgba(218, 124, 68, ${(0.065 * warm).toFixed(3)})`
        : 'rgba(92, 148, 212, 0.055)'
    );
    cg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = cg;
    c.fillRect(0, 0, w * 0.64, h);

    // Subtle rain-misted outer window pane glass frost near far-left and top border
    const frostG = c.createLinearGradient(0, 0, w * 0.24, 0);
    frostG.addColorStop(0, warm > 0.35 ? 'rgba(220, 198, 174, 0.085)' : 'rgba(164, 206, 236, 0.095)');
    frostG.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = frostG;
    c.fillRect(0, 0, w * 0.26, h);

    // 32 delicate glass raindrops & winding condensation trails weighted toward outer-left/upper glass
    const dropTint = warm > 0.35 ? '#ffe7c2' : '#c6ebff';
    const rimTint = warm > 0.35 ? 'rgba(255, 208, 142, 0.38)' : 'rgba(154, 220, 255, 0.42)';
    for (let i = 0; i < 32; i++) {
      const m = this.motes[i];
      // Cluster 65% along the far-left & upper pane, leaving the wiped figure clean and readable
      const xNorm = i % 3 === 0 ? 0.03 + m.x * 0.48 : 0.02 + Math.pow(m.x, 1.7) * 0.24;
      const cycle = (m.phase + t * (0.028 + 0.034 * m.speed)) % 1;
      const dropY = cycle * (h + 90) - 45;
      const sway = Math.sin(dropY * 0.022 + m.phase * 17.0) * 4.5 + Math.cos(dropY * 0.055 + i) * 1.6;
      const dropX = xNorm * w + sway;
      const rad = 1.4 + m.size * 1.45;
      const fade = Math.sin(cycle * Math.PI) * (1 - Math.max(0, (xNorm - 0.42) / 0.22));
      if (fade <= 0.02) continue;

      // Delicate translucent raindrop track curving above the bead
      c.strokeStyle = rimTint;
      c.lineWidth = Math.max(0.7, rad * 0.36);
      c.globalAlpha = fade * 0.32;
      c.beginPath();
      c.moveTo(dropX, dropY - rad * 0.6);
      for (let seg = 1; seg <= 5; seg++) {
        const ty = dropY - seg * (14 + m.speed * 10);
        const tx = xNorm * w + Math.sin(ty * 0.022 + m.phase * 17.0) * 4.5 + Math.cos(ty * 0.055 + i) * 1.6;
        c.lineTo(tx, ty);
      }
      c.stroke();

      // Refracted backlit glass bead + sharp specular crescent highlight
      c.globalAlpha = fade * 0.28;
      c.fillStyle = dropTint;
      c.beginPath();
      c.ellipse(dropX, dropY, rad * 0.82, rad * 1.18, 0, 0, TAU);
      c.fill();

      c.globalAlpha = fade * 0.72;
      c.fillStyle = '#fff9ee';
      c.beginPath();
      c.arc(dropX - rad * 0.22, dropY - rad * 0.35, Math.max(0.65, rad * 0.28), 0, TAU);
      c.fill();
    }

    // Soft distant window-rain bokeh halos along upper-left corner (out-of-focus streetlamp/starlight)
    for (let b = 0; b < 9; b++) {
      const m = this.motes[40 + b];
      const bx = w * (0.04 + m.x * 0.22);
      const by = h * (0.08 + ((m.phase + t * 0.008) % 1) * 0.54);
      const br = h * (0.014 + 0.016 * (m.size / 2.6));
      const bg = c.createRadialGradient(bx, by, br * 0.1, bx, by, br);
      bg.addColorStop(0, warm > 0.35 ? 'rgba(255, 224, 174, 0.09)' : 'rgba(176, 228, 255, 0.09)');
      bg.addColorStop(0.72, warm > 0.35 ? 'rgba(246, 174, 102, 0.06)' : 'rgba(128, 198, 245, 0.065)');
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalAlpha = 0.75 + 0.25 * Math.sin(t * 0.9 + b * 2.1);
      c.fillStyle = bg;
      c.beginPath();
      c.arc(bx, by, br, 0, TAU);
      c.fill();
    }
    c.restore();
  }

  private drawDreamRobedVeil(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Soft quiet dream-motes + two ethereal hooded robed silhouettes breathing in the peripheral mist
    this.drawDreamMotes(c, w, h, true, 0.55);
    const t = this.elapsed;
    const warm = Math.max(0, Math.min(1, (this.warmth01 - 0.25) / 0.65));
    const rim = warm > 0.35 ? 'rgba(248, 194, 122,' : 'rgba(148, 212, 248,';
    const veil = warm > 0.35 ? 'rgba(20, 14, 12,' : 'rgba(10, 18, 30,';

    const figures = [
      { cx: w * 0.12, baseY: h * 0.99, scale: h * 0.62, phase: 0.4, alpha: 0.88 },
      { cx: w * 0.515, baseY: h * 0.99, scale: h * 0.54, phase: 2.3, alpha: 0.72 },
    ];
    c.save();
    for (const f of figures) {
      const sway = Math.sin(t * 0.62 + f.phase) * f.scale * 0.012;
      const lift = Math.sin(t * 0.85 + f.phase) * f.scale * 0.008;
      const x = f.cx + sway;
      const topY = f.baseY - f.scale + lift;
      const s = f.scale;

      // Luminous chiaroscuro backlit aura behind the hooded cowl & shoulders
      const aura = c.createRadialGradient(x, topY + s * 0.15, s * 0.02, x, topY + s * 0.18, s * 0.34);
      aura.addColorStop(0, `${rim} ${(0.38 * f.alpha).toFixed(3)})`);
      aura.addColorStop(0.5, `${rim} ${(0.14 * f.alpha).toFixed(3)})`);
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalCompositeOperation = 'screen';
      c.fillStyle = aura;
      c.beginPath();
      c.arc(x, topY + s * 0.18, s * 0.34, 0, TAU);
      c.fill();

      // Slender elongated flowing legless robe + hooded cowl fading gracefully into mist at the bottom
      const bodyGrad = c.createLinearGradient(x, topY, x, f.baseY);
      bodyGrad.addColorStop(0.0, `${veil} ${(0.92 * f.alpha).toFixed(3)})`);
      bodyGrad.addColorStop(0.72, `${veil} ${(0.72 * f.alpha).toFixed(3)})`);
      bodyGrad.addColorStop(0.93, `${veil} ${(0.20 * f.alpha).toFixed(3)})`);
      bodyGrad.addColorStop(1.0, 'rgba(0,0,0,0)');

      c.globalCompositeOperation = 'source-over';
      c.fillStyle = bodyGrad;
      c.beginPath();
      c.moveTo(x, topY);
      c.bezierCurveTo(x + s * 0.062, topY + s * 0.015, x + s * 0.075, topY + s * 0.11, x + s * 0.056, topY + s * 0.175);
      c.bezierCurveTo(x + s * 0.145, topY + s * 0.22, x + s * 0.165, topY + s * 0.48, x + s * 0.195 + sway * 0.6, f.baseY);
      c.lineTo(x - s * 0.195 + sway * 0.6, f.baseY);
      c.bezierCurveTo(x - s * 0.165, topY + s * 0.48, x - s * 0.145, topY + s * 0.22, x - s * 0.056, topY + s * 0.175);
      c.bezierCurveTo(x - s * 0.075, topY + s * 0.11, x - s * 0.062, topY + s * 0.015, x, topY);
      c.closePath();
      c.fill();

      // Crisp luminous candlelit Fresnel silhouette outline + crescent memory halo behind cowl
      c.globalCompositeOperation = 'screen';
      c.strokeStyle = `${rim} ${(0.68 * f.alpha).toFixed(3)})`;
      c.lineWidth = 1.6;
      c.stroke();

      c.strokeStyle = `${rim} ${(0.54 * f.alpha).toFixed(3)})`;
      c.lineWidth = 1.1;
      c.beginPath();
      c.arc(x, topY + s * 0.10, s * 0.105, -Math.PI * 0.88, -Math.PI * 0.12);
      c.stroke();
    }
    c.restore();
  }

  private drawSiblingQuantumRibbon(c: CanvasRenderingContext2D, w: number, h: number): void {
    // 14-light-minute relativistic carrier wave packet curving gracefully between Probe 1419 & 1420
    const t = this.elapsed;
    const x1 = this.centeredLayout ? w * 0.4335 : w * 0.305;
    const y1 = this.centeredLayout ? h * 0.54 : h * 0.445;
    const x2 = this.centeredLayout ? w * 0.5665 : w * 0.438;
    const y2 = this.centeredLayout ? h * 0.46 : h * 0.365;
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.15);

    c.save();
    c.globalCompositeOperation = 'screen';

    // Calibrated Zeiss-mint phase-lock halo around Probe 1420 (upper right orb)
    for (let i = 0; i < 2; i++) {
      const r = Math.min(w, h) * (0.085 + i * 0.036 + 0.008 * pulse);
      c.strokeStyle = i === 0 ? 'rgba(116, 226, 192, 0.38)' : 'rgba(244, 188, 118, 0.22)';
      c.lineWidth = 1.1;
      c.setLineDash(i === 0 ? [6, 8] : [2, 6]);
      c.save();
      c.translate(x2, y2);
      c.rotate(t * (i === 0 ? 0.18 : -0.12));
      c.beginPath();
      c.arc(0, 0, r, 0, TAU);
      c.stroke();
      c.restore();
    }
    c.setLineDash([]);

    // Triple braided harmonic carrier ribbons flowing from 1419 (gold) to 1420 (mint)
    for (let strand = -1; strand <= 1; strand++) {
      c.beginPath();
      for (let i = 0; i <= 64; i++) {
        const u = i / 64;
        const bx = x1 + (x2 - x1) * u;
        const by = y1 + (y2 - y1) * u - Math.sin(u * Math.PI) * h * 0.09;
        const env = Math.sin(u * Math.PI);
        const wave = Math.sin(u * 18 - t * 3.2 + strand * 1.4) * (10 + 14 * this.voiceLevel) * env;
        const px = bx - wave * 0.42;
        const py = by + wave * 0.9;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      const grad = c.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, 'rgba(255, 190, 112, 0.65)');
      grad.addColorStop(0.5, 'rgba(156, 232, 214, 0.48)');
      grad.addColorStop(1, 'rgba(110, 224, 188, 0.72)');
      c.strokeStyle = grad;
      c.lineWidth = strand === 0 ? 1.8 : 0.9;
      c.stroke();
    }

    // Traveling light-delay packet spark gliding across the 14-minute bridge
    const p = (t * 0.28) % 1;
    const sx = x1 + (x2 - x1) * p;
    const sy = y1 + (y2 - y1) * p - Math.sin(p * Math.PI) * h * 0.09;
    const sg = c.createRadialGradient(sx, sy, 0, sx, sy, 22);
    sg.addColorStop(0, 'rgba(220, 255, 242, 0.92)');
    sg.addColorStop(0.45, 'rgba(118, 226, 192, 0.34)');
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = sg;
    c.beginPath();
    c.arc(sx, sy, 22, 0, TAU);
    c.fill();

    c.globalCompositeOperation = 'source-over';
    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.fillStyle = 'rgba(146, 230, 206, 0.78)';
    c.textAlign = 'center';
    this.fillText(c, '14.0 LIGHT-MIN · PHASE LOCK · 1419 ⇄ 1420', (x1 + x2) * 0.5, Math.min(y1, y2) - h * 0.10);
    c.restore();
  }

  private drawSiblingLightCone(c: CanvasRenderingContext2D, w: number, h: number): void {
    // 14-light-minute relativistic Minkowski light-cone wavefronts & causal baseline connecting 1419 <-> 1420
    const t = this.elapsed;
    const x1 = this.centeredLayout ? w * 0.419 : w * 0.276;
    const y1 = this.centeredLayout ? h * 0.575 : h * 0.528;
    const x2 = this.centeredLayout ? w * 0.581 : w * 0.438;
    const y2 = this.centeredLayout ? h * 0.425 : h * 0.378;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const voiceAmp = 1 + this.voiceLevel * 0.4;

    c.save();
    c.globalCompositeOperation = 'screen';

    // Expanding relativistic light-pulse wavefront rings radiating from 1419 (gold) & 1420 (mint)
    for (let ring = 0; ring < 5; ring++) {
      const pA = (t * 0.17 + ring / 5) % 1;
      const rA = Math.max(8, pA * dist * 1.38);
      const aA = Math.sin(pA * Math.PI) * 0.34 * voiceAmp;
      c.strokeStyle = `rgba(255, 198, 122, ${aA.toFixed(3)})`;
      c.lineWidth = 1.1;
      c.beginPath();
      c.arc(x1, y1, rA, 0, TAU);
      c.stroke();

      const pB = (t * 0.17 + ring / 5 + 0.5) % 1;
      const rB = Math.max(8, pB * dist * 1.38);
      const aB = Math.sin(pB * Math.PI) * 0.36 * voiceAmp;
      c.strokeStyle = `rgba(116, 232, 200, ${aB.toFixed(3)})`;
      c.lineWidth = 1.1;
      c.beginPath();
      c.arc(x2, y2, rB, 0, TAU);
      c.stroke();
    }

    // Minkowski spacetime light-cone diamond (45° causal null geodesics between the two probes)
    const midX = (x1 + x2) * 0.5;
    const midY = (y1 + y2) * 0.5;
    const nx = -Math.sin(ang);
    const ny = Math.cos(ang);
    const coneH = dist * 0.56;
    const apexTopX = midX + nx * coneH;
    const apexTopY = midY + ny * coneH;
    const apexBotX = midX - nx * coneH;
    const apexBotY = midY - ny * coneH;

    c.strokeStyle = 'rgba(154, 218, 240, 0.28)';
    c.lineWidth = 1.0;
    c.setLineDash([4, 6]);
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(apexTopX, apexTopY);
    c.lineTo(x2, y2);
    c.lineTo(apexBotX, apexBotY);
    c.closePath();
    c.stroke();
    c.setLineDash([]);

    // Calibrated 14-minute baseline ruler with 1-minute ticks and live voice-delay marker
    c.strokeStyle = 'rgba(220, 240, 248, 0.42)';
    c.lineWidth = 1.0;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();

    for (let m = 0; m <= 14; m++) {
      const f = m / 14;
      const bx = x1 + (x2 - x1) * f;
      const by = y1 + (y2 - y1) * f;
      const tickLen = m === 0 || m === 7 || m === 14 ? 8 : 3.5;
      c.strokeStyle = m <= 7 ? 'rgba(255, 206, 134, 0.62)' : 'rgba(122, 232, 202, 0.62)';
      c.beginPath();
      c.moveTo(bx - nx * tickLen, by - ny * tickLen);
      c.lineTo(bx + nx * tickLen, by + ny * tickLen);
      c.stroke();
    }

    // Two counter-propagating relativistic signal packets crossing the 14m lag
    for (const dir of [1, -1] as const) {
      const prog = (t * 0.21 + (dir < 0 ? 0.5 : 0)) % 1;
      const frac = dir > 0 ? prog : 1 - prog;
      const px = x1 + (x2 - x1) * frac;
      const py = y1 + (y2 - y1) * frac;
      const g = c.createRadialGradient(px, py, 0, px, py, 16);
      g.addColorStop(0, dir > 0 ? 'rgba(255, 232, 182, 0.92)' : 'rgba(196, 255, 236, 0.92)');
      g.addColorStop(0.5, dir > 0 ? 'rgba(244, 174, 96, 0.32)' : 'rgba(98, 224, 192, 0.34)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.beginPath();
      c.arc(px, py, 16, 0, TAU);
      c.fill();
    }

    // Precision Zeiss annotations placed cleanly in negative space outside both black-hole rims
    c.globalCompositeOperation = 'source-over';
    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.textAlign = 'center';
    c.shadowColor = '#02060d';
    c.shadowBlur = 6;
    c.fillStyle = 'rgba(255, 212, 148, 0.86)';
    this.fillText(c, 'PROBE 1419 · t₀', x1, y1 + h * 0.175);
    c.fillStyle = 'rgba(132, 234, 206, 0.88)';
    this.fillText(c, 'PROBE 1420 · t₀ − 14.0m', x2, y2 - h * 0.088);
    c.fillStyle = 'rgba(182, 224, 246, 0.78)';
    this.fillText(c, 'MINKOWSKI CAUSAL CONE · Δs² = 0 · 2.52 × 10⁸ km', midX, Math.max(y1 + h * 0.225, apexBotY + 20));
    c.restore();
  }

  private drawDreamBotanicalFrame(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Pressed-glass botanical leaf silhouettes & drifting warm fireflies framing the wiped portrait (x < 0.64)
    const t = this.elapsed;
    const warm = Math.max(0, Math.min(1, (this.warmth01 - 0.18) / 0.72));
    c.save();
    c.beginPath();
    c.rect(0, 0, Math.floor(w * 0.64), h);
    c.clip();

    // Subtle rising steam & sparse motes over the center portrait
    this.drawDreamMotes(c, w, h, false, 0.42);

    // Pressed herbarium glass corner framing ticks along left portrait bay
    const padX = 28;
    const padY = 44;
    const bayW = Math.floor(w * 0.60);
    const frameCol = warm > 0.35
      ? `rgba(244, 206, 146, ${(0.18 + 0.16 * warm).toFixed(3)})`
      : 'rgba(164, 218, 250, 0.28)';
    c.strokeStyle = frameCol;
    c.lineWidth = 1;
    const corner = 22;
    const corners: Array<[number, number, number, number]> = [
      [padX, padY, 1, 1],
      [bayW, padY, -1, 1],
      [padX, h - padY, 1, -1],
      [bayW, h - padY, -1, -1],
    ];
    for (const [cx, cy, sx, sy] of corners) {
      c.beginPath();
      c.moveTo(cx + sx * corner, cy);
      c.lineTo(cx, cy);
      c.lineTo(cx, cy + sy * corner);
      c.stroke();
    }

    // Translucent swaying botanical fern & olive branch silhouettes hugging the outer-left & upper-left margin
    c.globalCompositeOperation = 'screen';
    const stems = [
      { ox: w * 0.015, oy: h * 0.88, ang: -1.16, len: h * 0.48, leaves: 9 },
      { ox: w * 0.04, oy: h * 0.14, ang: 0.42, len: h * 0.34, leaves: 7 },
      { ox: w * 0.008, oy: h * 0.54, ang: -0.52, len: h * 0.30, leaves: 6 },
    ];
    for (let sIdx = 0; sIdx < stems.length; sIdx++) {
      const st = stems[sIdx];
      const sway = Math.sin(t * 0.52 + sIdx * 1.9) * 0.045;
      c.save();
      c.translate(st.ox, st.oy);
      c.rotate(st.ang + sway);
      const stemStroke = warm > 0.35
        ? `rgba(232, 192, 134, ${(0.16 + 0.12 * warm).toFixed(3)})`
        : 'rgba(164, 218, 248, 0.22)';
      c.strokeStyle = stemStroke;
      c.lineWidth = 1.1;
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(st.len * 0.5, -14, st.len, 0);
      c.stroke();

      for (let i = 1; i <= st.leaves; i++) {
        const frac = i / (st.leaves + 0.6);
        const lx = st.len * frac;
        const ly = -14 * 4 * frac * (1 - frac) * 0.5;
        const leafSize = (18 + (1 - Math.abs(frac - 0.45)) * 22) * (0.78 + 0.22 * warm);
        for (const side of [-1, 1] as const) {
          c.save();
          c.translate(lx, ly);
          c.rotate(side * (0.55 + 0.12 * Math.sin(t * 0.8 + i + sIdx)));
          const lg = c.createLinearGradient(0, 0, leafSize, 0);
          lg.addColorStop(
            0,
            warm > 0.35
              ? `rgba(250, 210, 146, ${(0.13 * warm).toFixed(3)})`
              : 'rgba(154, 216, 255, 0.14)'
          );
          lg.addColorStop(1, 'rgba(0,0,0,0)');
          c.fillStyle = lg;
          c.strokeStyle = stemStroke;
          c.lineWidth = 0.7;
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(leafSize * 0.5, side * leafSize * 0.28, leafSize, 0);
          c.quadraticCurveTo(leafSize * 0.5, -side * leafSize * 0.16, 0, 0);
          c.fill();
          c.stroke();
          c.restore();
        }
      }
      c.restore();
    }

    // 26 gently breathing warm fireflies (golden amber at 90% Warmth -> ice-blue diamond sparks at 18%)
    for (let i = 0; i < 26; i++) {
      const m = this.motes[i + 12];
      // Favor outer portrait margins so the central wiped figure stays serene
      const xNorm = i % 3 === 0 ? 0.04 + m.x * 0.54 : 0.02 + Math.pow(m.x, 1.5) * 0.26;
      const fx = xNorm * w + Math.sin(t * (0.45 + m.speed * 0.35) + m.phase * 14) * 18;
      const fy = ((m.phase + t * 0.018 * (0.6 + m.speed)) % 1) * h;
      const pulse = 0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(t * (1.8 + m.speed * 1.4) + i * 2.3), 2);
      const rad = (5 + m.size * 8) * (0.75 + 0.35 * pulse);
      const fg = c.createRadialGradient(fx, fy, 0, fx, fy, rad);
      if (warm > 0.35) {
        fg.addColorStop(0, `rgba(255, 240, 194, ${(0.72 * pulse * warm).toFixed(3)})`);
        fg.addColorStop(0.35, `rgba(248, 188, 102, ${(0.28 * pulse * warm).toFixed(3)})`);
      } else {
        fg.addColorStop(0, `rgba(220, 246, 255, ${(0.68 * pulse).toFixed(3)})`);
        fg.addColorStop(0.35, `rgba(132, 206, 250, ${(0.24 * pulse).toFixed(3)})`);
      }
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = fg;
      c.beginPath();
      c.arc(fx, fy, rad, 0, TAU);
      c.fill();
    }
    c.restore();
  }

  private drawOverseerZeissGlass(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Transparent clinical 2D Zeiss telemetry hairlines layered cleanly over the 3D Black Hole
    const cx = this.centeredLayout ? w * 0.5 : w * 0.315;
    const cy = this.centeredLayout ? h * 0.5 : h * 0.475;
    const r = Math.min(w * 0.24, h * 0.335);
    const t = this.elapsed;

    c.save();
    c.translate(cx, cy);

    // Outer calibrated Zeiss hairline ring
    c.strokeStyle = 'rgba(154, 214, 242, 0.26)';
    c.lineWidth = 1;
    c.beginPath();
    c.arc(0, 0, r, 0, TAU);
    c.stroke();

    // Slowly precessing dashed measurement orbit
    c.save();
    c.rotate(t * 0.035);
    c.strokeStyle = 'rgba(154, 214, 242, 0.34)';
    c.setLineDash([4, 10]);
    c.beginPath();
    c.arc(0, 0, r * 0.84, 0, TAU);
    c.stroke();
    c.setLineDash([]);
    c.restore();

    // Four whisper-thin cardinal brackets + brass reference ticks
    for (let i = 0; i < 4; i++) {
      c.save();
      c.rotate((i * TAU) / 4);
      c.strokeStyle = 'rgba(154, 214, 242, 0.44)';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(0, -r * 0.94);
      c.lineTo(0, -r * 1.07);
      c.stroke();
      c.strokeStyle = 'rgba(244, 183, 112, 0.52)';
      c.lineWidth = 1.4;
      c.beginPath();
      c.arc(0, 0, r * 1.03, -0.09, 0.09);
      c.stroke();
      c.restore();
    }

    // 36 fine degree ticks around top/bottom horizons
    c.strokeStyle = 'rgba(168, 222, 246, 0.22)';
    c.lineWidth = 1;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * TAU;
      const major = i % 6 === 0;
      c.save();
      c.rotate(a);
      c.beginPath();
      c.moveTo(0, -r * 0.99);
      c.lineTo(0, -r * (major ? 0.94 : 0.965));
      c.stroke();
      c.restore();
    }

    // Voice-reactive telemetry arc on lower rim
    const pulseSpan = 0.28 + this.voiceLevel * 0.42;
    c.strokeStyle = 'rgba(130, 214, 244, 0.62)';
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(0, 0, r * 1.06, Math.PI * 0.5 - pulseSpan, Math.PI * 0.5 + pulseSpan);
    c.stroke();

    // Subtle Zeiss schematic annotations cleanly tucked below the black hole halo, clear of both info card & bottom rail
    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.fillStyle = 'rgba(170, 222, 244, 0.76)';
    c.textAlign = 'center';
    this.fillText(c, `ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`, 0, r * 0.76);
    c.fillStyle = 'rgba(244, 183, 112, 0.64)';
    this.fillText(c, 'R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419', 0, r * 0.83);

    c.restore();
  }

  private drawOverseerHarmonicScope(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Optical Glass Interferometer + Voice-Reactive Lissajous Resonance Field around the 3D Black Hole
    const cx = this.centeredLayout ? w * 0.5 : w * 0.315;
    const cy = this.centeredLayout ? h * 0.5 : h * 0.475;
    const r = Math.min(w * 0.255, h * 0.36);
    const t = this.elapsed;
    const v = 0.32 + this.voiceLevel * 0.68;

    c.save();
    c.translate(cx, cy);
    c.globalCompositeOperation = 'screen';

    // 1. Concentric Newton-ring thin-film interference fringes breathing around the horizon
    for (let i = 0; i < 6; i++) {
      const phase = (i / 6 + t * 0.045) % 1;
      const rad = r * (0.58 + phase * 0.56);
      const env = Math.sin(phase * Math.PI);
      const hueShift = i % 3;
      const stroke =
        hueShift === 0
          ? `rgba(126, 222, 248, ${(0.22 * env * v).toFixed(3)})`
          : hueShift === 1
            ? `rgba(244, 188, 122, ${(0.18 * env * v).toFixed(3)})`
            : `rgba(178, 138, 246, ${(0.16 * env * v).toFixed(3)})`;
      c.strokeStyle = stroke;
      c.lineWidth = 1.0 + env * 0.9;
      c.beginPath();
      c.arc(0, 0, rad, 0, TAU);
      c.stroke();
    }

    // 2. Dual interlocking Lissajous optical standing waves reacting to Overseer speech cadence
    const drawLissajous = (
      ax: number,
      ay: number,
      phaseOff: number,
      scale: number,
      color: string,
      width: number
    ) => {
      c.beginPath();
      const steps = 180;
      for (let i = 0; i <= steps; i++) {
        const u = (i / steps) * TAU;
        const amp = r * scale * (0.94 + 0.08 * Math.sin(u * 3 + t * 1.4) * v);
        const x = Math.sin(ax * u + t * 0.28 + phaseOff) * amp;
        const y = Math.sin(ay * u - t * 0.22) * amp * 0.86;
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
    };

    c.save();
    c.rotate(t * 0.04);
    drawLissajous(3, 2, t * 0.16, 0.88, `rgba(134, 224, 250, ${(0.34 + 0.24 * this.voiceLevel).toFixed(3)})`, 1.3);
    drawLissajous(5, 4, -t * 0.19 + 1.1, 0.96, `rgba(246, 192, 126, ${(0.22 + 0.18 * this.voiceLevel).toFixed(3)})`, 0.95);
    c.restore();

    // 3. Polar harmonic phase-fringe compass petals along outer optical glass ring
    c.save();
    c.rotate(-t * 0.025);
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * TAU;
      const harmonic = 0.5 + 0.5 * Math.sin(a * 6 + t * 1.8);
      const len = r * (0.025 + harmonic * (0.045 + 0.055 * this.voiceLevel));
      c.strokeStyle =
        i % 2 === 0
          ? `rgba(148, 226, 250, ${(0.28 + 0.34 * harmonic).toFixed(3)})`
          : `rgba(196, 152, 248, ${(0.22 + 0.28 * harmonic).toFixed(3)})`;
      c.lineWidth = i % 6 === 0 ? 1.5 : 0.9;
      c.beginPath();
      c.moveTo(Math.cos(a) * r * 1.02, Math.sin(a) * r * 1.02);
      c.lineTo(Math.cos(a) * (r * 1.02 + len), Math.sin(a) * (r * 1.02 + len));
      c.stroke();
    }
    c.restore();

    // 4. Crisp optical interferometer readout tucked cleanly below horizon & containment hull
    c.globalCompositeOperation = 'source-over';
    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.fillStyle = 'rgba(156, 226, 248, 0.84)';
    c.textAlign = 'center';
    this.fillText(c, `NEURAL-OPTIC INTERFEROMETER · ${this.overseerPhaseLabel}`, 0, r * 0.94);
    c.fillStyle = 'rgba(202, 174, 248, 0.72)';
    this.fillText(c, `HARMONIC LOCK 3:2 · CARRIER ${(1419.4 + this.voiceLevel * 0.8).toFixed(1)} THz`, 0, r * 1.01);

    c.restore();
  }

  private drawTesseract(c: CanvasRenderingContext2D, w: number, h: number): void {
    const r = Math.min(w * 0.24, h * 0.34);
    const t = this.elapsed;
    const pulse = 0.72 + 0.07 * Math.sin(t * 1.4) + 0.2 * this.voiceLevel;
    // Bound the three turns away from the pole of S³ so the two cells stay legible.
    const ax = 0.19 * Math.sin(t * 0.31);
    const ay = 0.16 * Math.sin(t * 0.23 + 0.7);
    const az = 0.14 * Math.sin(t * 0.37 - 0.5);
    const sx = Math.sin(ax), cx = Math.cos(ax);
    const sy = Math.sin(ay), cy = Math.cos(ay);
    const sz = Math.sin(az), cz = Math.cos(az);
    const yaw = 0.51 + 0.28 * Math.sin(t * 0.16);
    const sinYaw = Math.sin(yaw), cosYaw = Math.cos(yaw);
    const p = this.projected;
    let extent = 0;
    for (let i = 0; i < 16; i++) {
      const x = i & 1 ? 1 : -1;
      const y = i & 2 ? 1 : -1;
      const z = i & 4 ? 1 : -1;
      const fourth = i & 8 ? 1 : -1;
      const u = x * sx + fourth * cx;
      const v = y * sy + u * cy;
      // S³ of radius 2 projected from W=2 onto W=0, then yaw and tilt the camera.
      const k = 2 / (2 - (z * sz + v * cz));
      const X = (x * cx - fourth * sx) * k;
      const Y = (y * cy - u * sy) * k;
      const Z = (z * cz - v * sz) * k;
      const depth = Z * cosYaw - X * sinYaw;
      const dx = X * cosYaw + Z * sinYaw;
      const dy = (12 * Y - 5 * depth) / 13;
      const dz = 9 - (5 * Y + 12 * depth) / 13;
      // Stereographic lens on the unit viewing sphere, proportional to tan(θ/2).
      const f = 1 / (Math.hypot(dx, dy, dz) + dz);
      p[2 * i] = dx * f;
      p[2 * i + 1] = dy * f;
      // Fit the frame smoothly as the furthest vertex changes.
      extent += ((dx * dx + dy * dy) * f * f) ** 8;
    }

    c.save();
    c.translate(this.centeredLayout ? w * 0.5 : w * 0.315, this.centeredLayout ? h * 0.5 : h * 0.475);
    c.globalCompositeOperation = 'screen';
    const scale = r * 0.86 / extent ** (1 / 16);
    const strut = c.createRadialGradient(0, 0, 0, 0, 0, r * 0.85);
    strut.addColorStop(0, '#b992ff');
    strut.addColorStop(0.52, '#eeeaff');
    strut.addColorStop(1, '#a98bff');
    // Each bit flip is one edge. Draw the 8 struts first, then 12 edges per cell.
    for (let group = 0; group < 3; group++) {
      const start = group === 2 ? 8 : 0;
      c.beginPath();
      for (let i = start; i < start + 8; i++) {
        for (let bit = group === 0 ? 8 : 1; bit <= (group === 0 ? 8 : 4); bit *= 2) {
          if (i & bit) continue;
          const j = i | bit;
          c.moveTo(p[i * 2] * scale, p[i * 2 + 1] * scale);
          c.lineTo(p[j * 2] * scale, p[j * 2 + 1] * scale);
        }
      }
      c.strokeStyle = group === 0 ? strut : group === 1 ? GOLD : ICE;
      c.globalAlpha = pulse * 0.09;
      c.lineWidth = 4;
      c.stroke();
      c.globalAlpha = pulse * (group === 0 ? 0.63 : 0.94);
      c.lineWidth = group === 0 ? 0.85 : 1.15;
      c.stroke();
    }
    const glow = c.createRadialGradient(0, 0, 0, 0, 0, 8);
    glow.addColorStop(0, '#fff');
    glow.addColorStop(0.25, '#d7efff66');
    glow.addColorStop(1, '#98caff00');
    for (let i = 0; i < 16; i++) {
      c.save();
      c.translate(p[i * 2] * scale, p[i * 2 + 1] * scale);
      c.fillStyle = glow;
      c.fillRect(-8, -8, 16, 16);
      c.fillStyle = i < 8 ? GOLD : ICE;
      c.beginPath();
      c.arc(0, 0, 1.9, 0, TAU);
      c.fill();
      c.restore();
    }
    this.readout(c, `4D TESSERACT PROJECTION · ${this.overseerPhaseLabel}`, 0, r * 0.94, w * 0.54);
    c.restore();
  }

  private drawOverseerOrrery(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Calibrated concentric brass-and-cyan ephemeris tracks orbiting the 3D Overseer Black Hole
    const cx = this.centeredLayout ? w * 0.5 : w * 0.315;
    const cy = this.centeredLayout ? h * 0.5 : h * 0.475;
    const r = Math.min(w * 0.25, h * 0.36);
    const t = this.elapsed;
    const vBoost = 1 + this.voiceLevel * 0.35;

    c.save();
    c.translate(cx, cy);
    c.globalCompositeOperation = 'screen';

    const tracks: Array<{ rad: number; tilt: number; speed: number; color: string; label: string; dash?: number[] }> = [
      { rad: r * 0.54, tilt: -0.22, speed: 0.38, color: GOLD, label: 'SOL' },
      { rad: r * 0.72, tilt: 0.18, speed: -0.24, color: ICE, label: 'α CENTAURI', dash: [6, 8] },
      { rad: r * 0.88, tilt: -0.08, speed: 0.15, color: GOLD, label: '10.0 LY SHELL' },
      { rad: r * 1.04, tilt: 0.28, speed: -0.11, color: '#9cf0d4', label: '1419 ⇄ 1420', dash: [3, 6] },
    ];

    for (let i = 0; i < tracks.length; i++) {
      const tr = tracks[i];
      c.save();
      c.rotate(tr.tilt);
      c.strokeStyle = tr.color;
      c.globalAlpha = 0.24 + (i === 2 ? 0.14 : 0);
      c.lineWidth = i === 2 ? 1.3 : 0.9;
      if (tr.dash) c.setLineDash(tr.dash);
      c.beginPath();
      c.ellipse(0, 0, tr.rad, tr.rad * (0.48 + i * 0.13), 0, 0, TAU);
      c.stroke();
      c.setLineDash([]);

      // Orbiting ephemeris bead & subtle vernier tag
      const ang = t * tr.speed + i * 1.7;
      const bx = Math.cos(ang) * tr.rad;
      const by = Math.sin(ang) * tr.rad * (0.48 + i * 0.13);
      const bg = c.createRadialGradient(bx, by, 0, bx, by, 9 * vBoost);
      bg.addColorStop(0, '#fff9ee');
      bg.addColorStop(0.45, tr.color);
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalAlpha = 0.82;
      c.fillStyle = bg;
      c.beginPath();
      c.arc(bx, by, 9 * vBoost, 0, TAU);
      c.fill();

      c.globalAlpha = 0.62;
      c.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      c.fillStyle = tr.color;
      c.textAlign = 'left';
      this.fillText(c, tr.label, bx + 9, by + 3);
      c.restore();
    }

    // Calibrated outer zenith/nadir Zeiss compass ticks
    c.strokeStyle = 'rgba(154, 214, 242, 0.34)';
    c.lineWidth = 0.9;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * TAU;
      c.save();
      c.rotate(a);
      c.beginPath();
      c.moveTo(0, -r * 1.07);
      c.lineTo(0, -r * (k % 6 === 0 ? 1.13 : 1.095));
      c.stroke();
      c.restore();
    }

    this.readout(c, `EPHEMERIS ORRERY · 41,802 YR · ${this.overseerPhaseLabel}`, 0, r * 0.96, w * 0.56);
    c.restore();
  }

  private drawOverseerSeamInterferometer(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Mach-Zehnder horizon-seam interferometer & deep-time right-ascension dial framing the 3D Overseer on left
    const t = this.elapsed;
    const cx = this.centeredLayout ? w * 0.5 : w * 0.315;
    const cy = h * 0.50;
    const r = Math.min(w * 0.28, h * 0.40);
    const voice = 1 + this.voiceLevel * 0.52;

    c.save();
    c.translate(cx, cy);
    c.globalCompositeOperation = 'screen';

    // Outer calibrated right-ascension bezel (24 hours + 72 fine marks)
    c.strokeStyle = 'rgba(154, 218, 250, 0.30)';
    c.lineWidth = 1;
    strokeArc(c, r * 1.02);
    c.strokeStyle = 'rgba(248, 206, 146, 0.22)';
    strokeArc(c, r * 0.94);

    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * TAU + t * 0.015;
      const major = i % 3 === 0;
      const r0 = r * (major ? 0.955 : 0.985);
      const r1 = r * 1.02;
      c.strokeStyle = major ? 'rgba(255, 214, 152, 0.52)' : 'rgba(148, 216, 250, 0.28)';
      c.lineWidth = major ? 1.1 : 0.7;
      c.beginPath();
      c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      c.stroke();
    }

    // Twin diagonal horizon-seam phase hairlines & Mach-Zehnder fringes breathing with Overseer speech
    for (let k = 0; k < 5; k++) {
      const shift = (k - 2) * (10 + 4 * Math.sin(t * 1.35 + k * 0.8)) * voice;
      const alpha = (0.34 - Math.abs(k - 2) * 0.09) * Math.min(1.25, voice);
      c.strokeStyle = k % 2 === 0
        ? `rgba(146, 224, 255, ${alpha.toFixed(3)})`
        : `rgba(255, 208, 138, ${alpha.toFixed(3)})`;
      c.lineWidth = k === 2 ? 1.2 : 0.85;
      c.beginPath();
      c.moveTo(-r * 0.88, shift - r * 0.24);
      c.quadraticCurveTo(0, shift * 0.35, r * 0.88, shift + r * 0.24);
      c.stroke();
    }

    // Orbiting phase-lock vernier arc & pulsing lock bead
    const lockAng = t * 0.28 - 0.6;
    c.strokeStyle = 'rgba(255, 214, 146, 0.78)';
    c.lineWidth = 2.0;
    strokeArc(c, r * 1.02, lockAng - 0.16, lockAng + 0.16);
    const bx = Math.cos(lockAng) * r * 1.02;
    const by = Math.sin(lockAng) * r * 1.02;
    const bg = c.createRadialGradient(bx, by, 0, bx, by, 14);
    bg.addColorStop(0, 'rgba(255, 244, 216, 0.92)');
    bg.addColorStop(0.5, 'rgba(136, 218, 255, 0.34)');
    bg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = bg;
    c.beginPath();
    c.arc(bx, by, 14, 0, TAU);
    c.fill();

    this.readout(c, `SEAM INTERFEROMETER · 41,802 YR · ${this.overseerPhaseLabel}`, 0, r * 1.12, w * 0.56);
    c.restore();
  }

  private drawSkySpectralPrismScanner(
    c: CanvasRenderingContext2D,
    w: number,
    h: number,
    dt: number
  ): void {
    // Crisp Zeiss reticle baseline + cursor-tracking diffraction-grating spectral prism scanner
    this.drawSkyReticle(c, w, h, 'sky_zeiss_brass_ticks');
    const ease = 1 - Math.exp(-8 * dt);
    this.smoothPtrX += (this.pointerX - this.smoothPtrX) * ease;
    this.smoothPtrY += (this.pointerY - this.smoothPtrY) * ease;

    const t = this.elapsed;
    const fx = this.smoothPtrX * w;
    const fy = this.smoothPtrY * h;
    const r = Math.min(w, h) * 0.135;

    c.save();
    c.translate(fx, fy);
    c.globalCompositeOperation = 'screen';

    // Outer calibrated Zeiss prism collar & rotating blaze-grating crosshair
    c.strokeStyle = 'rgba(154, 220, 252, 0.62)';
    c.lineWidth = 1.15;
    strokeArc(c, r);
    c.strokeStyle = 'rgba(255, 214, 148, 0.38)';
    c.lineWidth = 0.8;
    strokeArc(c, r * 1.14, t * 0.2, t * 0.2 + 1.4);
    strokeArc(c, r * 1.14, t * 0.2 + Math.PI, t * 0.2 + Math.PI + 1.4);

    // Equilateral glass prism outline gently rotating inside reticle
    c.save();
    c.rotate(t * 0.14);
    c.strokeStyle = 'rgba(232, 246, 255, 0.56)';
    c.lineWidth = 1.0;
    c.beginPath();
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU - Math.PI / 2;
      const px = Math.cos(a) * r * 0.42;
      const py = Math.sin(a) * r * 0.42;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.stroke();
    c.restore();

    // Soft feathered optical dispersion wings fanning horizontally from the prism core
    const wingLen = r * 1.85;
    for (const dir of [-1, 1] as const) {
      const wg = c.createLinearGradient(0, 0, dir * wingLen, 0);
      wg.addColorStop(0, 'rgba(255, 244, 220, 0.34)');
      wg.addColorStop(0.24, 'rgba(130, 186, 255, 0.26)');
      wg.addColorStop(0.46, 'rgba(98, 232, 198, 0.22)');
      wg.addColorStop(0.68, 'rgba(255, 206, 118, 0.22)');
      wg.addColorStop(0.86, 'rgba(242, 102, 128, 0.14)');
      wg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = wg;
      c.beginPath();
      c.moveTo(dir * r * 0.24, -4);
      c.lineTo(dir * wingLen, -r * 0.22);
      c.lineTo(dir * wingLen, r * 0.22);
      c.lineTo(dir * r * 0.24, 4);
      c.closePath();
      c.fill();
    }

    // Continuous spectrograph bar beneath reticle with dark Fraunhofer absorption lines
    const barW = Math.min(220, r * 2.35);
    const barH = 9;
    const bx = -barW * 0.5;
    const by = r + 16;
    const specG = c.createLinearGradient(bx, 0, bx + barW, 0);
    specG.addColorStop(0.0, 'rgba(116, 86, 238, 0.85)');
    specG.addColorStop(0.22, 'rgba(72, 168, 255, 0.88)');
    specG.addColorStop(0.45, 'rgba(92, 234, 186, 0.88)');
    specG.addColorStop(0.68, 'rgba(255, 214, 110, 0.90)');
    specG.addColorStop(0.88, 'rgba(248, 108, 92, 0.86)');
    specG.addColorStop(1.0, 'rgba(170, 56, 88, 0.72)');
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = 'rgba(6, 10, 18, 0.76)';
    c.fillRect(bx - 3, by - 3, barW + 6, barH + 6);
    c.fillStyle = specG;
    c.fillRect(bx, by, barW, barH);

    // Fraunhofer dark absorption lines (H-delta, H-gamma, H-beta, Na-D, H-alpha, 1420nm HI marker)
    const lines = [0.11, 0.21, 0.36, 0.58, 0.78, 0.91];
    c.fillStyle = 'rgba(4, 7, 14, 0.88)';
    for (const f of lines) {
      const lx = bx + barW * ((f + 0.015 * Math.sin(t * 0.6 + f * 9)) % 1);
      c.fillRect(lx, by, 1.5, barH);
    }
    c.strokeStyle = 'rgba(186, 228, 248, 0.46)';
    c.lineWidth = 0.8;
    c.strokeRect(bx - 3, by - 3, barW + 6, barH + 6);

    this.readout(c, 'SPECTRAL GRATING · 400 nm — 1420 nm HI', 0, by + barH + 15, barW + 40);
    c.restore();
  }

  private drawOverseerRobedEcho(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Clinical Zeiss Overseer telemetry haunted by faint breathing hooded silhouettes in the peripheral void
    this.drawOverseerZeissGlass(c, w, h);
    const t = this.elapsed;
    const pulse = 0.42 + 0.36 * Math.sin(t * 0.72) + this.voiceLevel * 0.22;
    const figures = this.centeredLayout
      ? [
          { cx: w * 0.24, baseY: h * 0.96, s: h * 0.44, ph: 0.3 },
          { cx: w * 0.76, baseY: h * 0.96, s: h * 0.36, ph: 2.1 },
        ]
      : [
          { cx: w * 0.085, baseY: h * 0.96, s: h * 0.44, ph: 0.3 },
          { cx: w * 0.47, baseY: h * 0.96, s: h * 0.36, ph: 2.1 },
        ];
    c.save();
    for (const f of figures) {
      const x = f.cx + Math.sin(t * 0.55 + f.ph) * 6;
      const topY = f.baseY - f.s;
      const s = f.s;
      const g = c.createLinearGradient(x, topY, x, f.baseY);
      g.addColorStop(0, `rgba(142, 212, 248, ${(0.22 * pulse).toFixed(3)})`);
      g.addColorStop(0.55, `rgba(244, 186, 118, ${(0.12 * pulse).toFixed(3)})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalCompositeOperation = 'screen';
      c.strokeStyle = g;
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(x, topY);
      c.bezierCurveTo(x + s * 0.06, topY + s * 0.02, x + s * 0.072, topY + s * 0.11, x + s * 0.052, topY + s * 0.18);
      c.bezierCurveTo(x + s * 0.14, topY + s * 0.23, x + s * 0.16, topY + s * 0.5, x + s * 0.18, f.baseY);
      c.moveTo(x, topY);
      c.bezierCurveTo(x - s * 0.06, topY + s * 0.02, x - s * 0.072, topY + s * 0.11, x - s * 0.052, topY + s * 0.18);
      c.bezierCurveTo(x - s * 0.14, topY + s * 0.23, x - s * 0.16, topY + s * 0.5, x - s * 0.18, f.baseY);
      c.stroke();
      c.strokeStyle = `rgba(164, 224, 255, ${(0.28 * pulse).toFixed(3)})`;
      c.lineWidth = 0.85;
      c.beginPath();
      c.arc(x, topY + s * 0.10, s * 0.095, -Math.PI * 0.86, -Math.PI * 0.14);
      c.stroke();
    }
    c.restore();
  }

  private drawSkyThreeBodyEphemeris(c: CanvasRenderingContext2D, w: number, h: number, dt: number): void {
    // Live cursor-tracking Three-Body Syzygy orbital prediction arcs & tri-star barycenter over 18,000 stars
    const ease = 1 - Math.exp(-dt * 7.5);
    this.smoothPtrX += (this.pointerX - this.smoothPtrX) * ease;
    this.smoothPtrY += (this.pointerY - this.smoothPtrY) * ease;
    const t = this.elapsed;
    const cx = this.smoothPtrX * w;
    const cy = this.smoothPtrY * h;
    const r = Math.min(w, h) * 0.175;

    c.save();
    c.translate(cx, cy);
    c.globalCompositeOperation = 'screen';

    // Outer calibrated Zeiss horizon dial
    c.strokeStyle = 'rgba(156, 212, 248, 0.34)';
    c.lineWidth = 0.9;
    strokeArc(c, r * 1.18);
    c.setLineDash([4, 7]);
    strokeArc(c, r * 0.82);
    c.setLineDash([]);

    // 3 Chaotic orbital Lissajous paths + live luminous stars (gold, crimson dwarf, blue giant)
    const stars: Array<{ col: string; fx: number; fy: number; ph: number; rad: number }> = [
      { col: '#ffd28a', fx: 0.72, fy: 1.08, ph: 0.0, rad: 4.5 },
      { col: '#ff7a52', fx: 1.14, fy: 0.64, ph: 2.09, rad: 3.6 },
      { col: '#84d8ff', fx: 0.88, fy: 1.32, ph: 4.18, rad: 4.0 },
    ];
    const pts: Array<[number, number]> = [];
    for (const st of stars) {
      c.strokeStyle = st.col;
      c.globalAlpha = 0.28;
      c.lineWidth = 1.0;
      c.beginPath();
      for (let i = 0; i <= 48; i++) {
        const tt = t - (i / 48) * 3.8;
        const px = Math.cos(tt * st.fx + st.ph) * r * 0.88 + Math.sin(tt * st.fy * 0.5) * r * 0.22;
        const py = Math.sin(tt * st.fy + st.ph) * r * 0.64;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.stroke();
      const sx = Math.cos(t * st.fx + st.ph) * r * 0.88 + Math.sin(t * st.fy * 0.5) * r * 0.22;
      const sy = Math.sin(t * st.fy + st.ph) * r * 0.64;
      pts.push([sx, sy]);
      c.globalAlpha = 0.94;
      c.fillStyle = st.col;
      c.beginPath(); c.arc(sx, sy, st.rad, 0, TAU); c.fill();
      c.globalAlpha = 0.34;
      c.beginPath(); c.arc(sx, sy, st.rad * 2.8, 0, TAU); c.fill();
    }
    // Live gravitational triangle connecting all 3 bodies + barycenter pip
    c.globalAlpha = 0.45;
    c.strokeStyle = GOLD;
    c.lineWidth = 1.0;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    c.lineTo(pts[1][0], pts[1][1]);
    c.lineTo(pts[2][0], pts[2][1]);
    c.closePath();
    c.stroke();

    const syz = Math.max(0, 1 - Math.abs(Math.sin(t * 0.55)));
    this.readout(c, `3-BODY SYZYGY EPHEMERIS · CHAOS INDEX ${(syz * 100).toFixed(0)}%`, 0, r * 1.18 + 20, 260);
    c.restore();
  }

  private drawSiblingGravitationalEcho(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Dual-probe gravitational-wave phase echo & twin-channel relay trace linking 1419 <-> 1420
    const t = this.elapsed;
    const x1 = this.centeredLayout ? w * 0.419 : w * 0.276;
    const y1 = this.centeredLayout ? h * 0.515 : h * 0.528;
    const x2 = this.centeredLayout ? w * 0.581 : w * 0.438;
    const y2 = this.centeredLayout ? h * 0.365 : h * 0.378;
    const midX = (x1 + x2) * 0.5;
    const midY = (y1 + y2) * 0.5;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const voice = 1 + this.voiceLevel * 0.48;

    c.save();
    c.globalCompositeOperation = 'screen';

    // Interfering elliptical quadrupole gravitational-wave contours around the probe midpoint
    c.save();
    c.translate(midX, midY);
    c.rotate(ang);
    for (let k = 0; k < 6; k++) {
      const prog = (t * 0.14 + k / 6) % 1;
      const rx = dist * (0.28 + prog * 1.15);
      const ry = rx * (0.48 + 0.16 * Math.sin(t * 0.7 + k));
      const alpha = Math.sin(prog * Math.PI) * 0.28 * voice;
      c.strokeStyle = k % 2 === 0
        ? `rgba(255, 206, 134, ${alpha.toFixed(3)})`
        : `rgba(118, 232, 206, ${alpha.toFixed(3)})`;
      c.lineWidth = 1.05;
      c.beginPath();
      c.ellipse(0, 0, rx, ry, 0, 0, TAU);
      c.stroke();
    }

    // Braided harmonic phase curves arcing gently between Probe 1419 (-dist/2) and Probe 1420 (+dist/2)
    for (let strand = 0; strand < 3; strand++) {
      const freq = 2.0 + strand * 1.0;
      const amp = (14 + strand * 9) * (0.75 + 0.25 * voice);
      c.strokeStyle = strand === 0
        ? 'rgba(255, 214, 146, 0.52)'
        : strand === 1
          ? 'rgba(116, 236, 204, 0.54)'
          : 'rgba(176, 218, 255, 0.34)';
      c.lineWidth = strand === 2 ? 0.9 : 1.3;
      c.beginPath();
      for (let i = 0; i <= 64; i++) {
        const u = i / 64;
        const env = Math.sin(u * Math.PI);
        const px = (u - 0.5) * dist;
        const py = Math.sin(u * TAU * freq - t * (1.8 + strand * 0.45) + strand * 1.2) * amp * env;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.stroke();
    }
    c.restore();

    // Precision dual-channel gravitational echo oscilloscope anchored cleanly in lower-left quiet space
    const scopeW = Math.min(340, w * 0.34);
    const scopeX = this.centeredLayout ? (w - scopeW) * 0.5 : w * 0.06;
    const scopeY = h * 0.80;
    c.strokeStyle = 'rgba(164, 214, 234, 0.26)';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(scopeX, scopeY);
    c.lineTo(scopeX + scopeW, scopeY);
    c.stroke();

    for (let ch = 0; ch < 2; ch++) {
      c.strokeStyle = ch === 0 ? 'rgba(255, 208, 136, 0.72)' : 'rgba(116, 234, 204, 0.76)';
      c.lineWidth = 1.25;
      c.beginPath();
      for (let i = 0; i <= 80; i++) {
        const u = i / 80;
        const env = Math.sin(u * Math.PI);
        const phase = u * 16 - t * (ch === 0 ? 3.2 : -2.8);
        const beat = Math.sin(phase) * Math.cos(phase * 0.37 + ch * 1.4);
        const yOff = beat * 16 * env * voice;
        const px = scopeX + u * scopeW;
        const py = scopeY + yOff;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.stroke();
    }

    c.globalCompositeOperation = 'source-over';
    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.fillStyle = 'rgba(176, 224, 240, 0.78)';
    c.textAlign = 'left';
    this.fillText(c, '1419 ↔ 1420 · GRAVITATIONAL PHASE ECHO · Δt = 14m 00s', scopeX, scopeY + 26);
    c.restore();
  }

  private drawSkyReticle(
    c: CanvasRenderingContext2D,
    w: number,
    h: number,
    kind: 'sky_zeiss' | 'sky_solar_brass' | 'sky_zeiss_brass_ticks' | 'sky_zeiss_outer_ring'
  ): void {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = Math.min(w, h) * 0.38;

    // Subtle lens vignette
    const vig = c.createRadialGradient(cx, cy, r * 0.65, cx, cy, Math.hypot(w, h) * 0.56);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, kind === 'sky_solar_brass' ? 'rgba(14,8,3,0.62)' : 'rgba(2,6,14,0.58)');
    c.fillStyle = vig;
    c.fillRect(0, 0, w, h);

    c.save();
    c.translate(cx, cy);

    if (kind === 'sky_zeiss' || kind === 'sky_zeiss_brass_ticks' || kind === 'sky_zeiss_outer_ring') {
      // Original crisp cold silver-cyan Zeiss inner reticle
      c.strokeStyle = 'rgba(186, 218, 242, 0.28)';
      c.lineWidth = 1;
      c.beginPath();
      c.arc(0, 0, r * 0.55, 0, TAU);
      c.stroke();
      c.setLineDash([2, 8]);
      c.beginPath();
      c.arc(0, 0, r * 0.78, 0, TAU);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = '#ebb062';
      c.beginPath();
      c.arc(0, 0, 2.2, 0, TAU);
      c.fill();

      if (kind === 'sky_zeiss_brass_ticks') {
        // Warm burnished brass ONLY on 4 cardinal ticks + subtle center halo
        c.strokeStyle = 'rgba(244, 183, 112, 0.85)';
        c.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
          c.save();
          c.rotate((i * TAU) / 4);
          c.beginPath();
          c.moveTo(0, -r * 0.74);
          c.lineTo(0, -r * 0.85);
          c.stroke();
          c.restore();
        }
        c.strokeStyle = 'rgba(244, 183, 112, 0.34)';
        c.lineWidth = 1;
        c.beginPath();
        c.arc(0, 0, 10, 0, TAU);
        c.stroke();
      } else if (kind === 'sky_zeiss_outer_ring') {
        // Low-opacity calibrated brass horizon ring surrounding cold Zeiss inner reticle
        c.strokeStyle = 'rgba(244, 183, 112, 0.26)';
        c.lineWidth = 1;
        c.beginPath();
        c.arc(0, 0, r * 1.02, 0, TAU);
        c.stroke();
        c.fillStyle = '#f4c486';
        for (let i = 0; i < 180; i++) {
          const a = (i / 180) * TAU;
          const major = i % 15 === 0;
          const mid = i % 5 === 0;
          const len = major ? 11 : mid ? 6 : 3;
          c.globalAlpha = major ? 0.52 : mid ? 0.28 : 0.13;
          c.save();
          c.rotate(a);
          c.fillRect(-0.5, -r * 1.02 - len, major ? 1.3 : 0.8, len);
          c.restore();
        }
        c.globalAlpha = 1;
      }
    } else if (kind === 'sky_solar_brass') {
      c.strokeStyle = 'rgba(255, 222, 172, 0.42)';
      c.lineWidth = 1.4;
      c.beginPath();
      c.arc(0, 0, r, 0, TAU);
      c.stroke();
      c.strokeStyle = 'rgba(244, 183, 112, 0.25)';
      c.beginPath();
      c.arc(0, 0, r * 1.07, 0, TAU);
      c.stroke();

      c.fillStyle = '#ffdfae';
      for (let i = 0; i < 180; i++) {
        const a = (i / 180) * TAU;
        const major = i % 15 === 0;
        const mid = i % 5 === 0;
        const len = major ? 15 : mid ? 9 : 4.5;
        c.globalAlpha = major ? 0.85 : mid ? 0.52 : 0.24;
        c.save();
        c.rotate(a);
        c.fillRect(-0.7, -r * 1.01 - len, major ? 1.6 : 1, len);
        c.restore();
      }
      c.globalAlpha = 0.88;
      c.strokeStyle = '#f4b770';
      c.lineWidth = 2.4;
      for (let i = 0; i < 4; i++) {
        c.save();
        c.rotate((i * TAU) / 4);
        c.beginPath();
        c.moveTo(0, -r * 0.94);
        c.lineTo(0, -r * 1.12);
        c.stroke();
        c.restore();
      }
    }
    c.restore();
  }

  private followPointer(dt: number): void {
    const damp = 1 - Math.exp(-5.5 * dt);
    this.smoothPtrX += (this.pointerX - this.smoothPtrX) * damp;
    this.smoothPtrY += (this.pointerY - this.smoothPtrY) * damp;
  }

  private drawEinsteinCross(c: CanvasRenderingContext2D, w: number, h: number, dt: number): void {
    this.followPointer(dt);
    const x = w * this.smoothPtrX;
    const y = h * this.smoothPtrY;
    const r = Math.min(w, h) * 0.19;
    const t = this.elapsed;
    c.save();
    c.translate(x, y);
    c.globalCompositeOperation = 'screen';
    c.strokeStyle = ICE;
    c.lineWidth = 0.9;
    c.globalAlpha = 0.35;
    strokeArc(c, r);
    for (let i = 0; i < 180; i++) {
      const major = i % 15 === 0;
      const mid = i % 5 === 0;
      c.fillStyle = major ? GOLD : ICE;
      c.globalAlpha = major ? 0.9 : mid ? 0.55 : 0.28;
      c.fillRect(-0.5, r, major ? 1.4 : 0.9, r * (major ? 0.087 : mid ? 0.053 : 0.024));
      c.rotate(TAU / 180);
    }

    c.save();
    c.rotate(0.16 + 0.08 * Math.sin(t * 0.25));
    const a = r * 0.32;
    const shear = c.createLinearGradient(-a, 0, a, 0);
    shear.addColorStop(0, GOLD);
    shear.addColorStop(0.5, ICE);
    shear.addColorStop(1, GOLD);
    c.strokeStyle = shear;
    c.beginPath();
    for (let i = 0; i <= 128; i++) {
      const u = i * TAU / 128;
      c.lineTo(a * Math.cos(u) ** 3, a * Math.sin(u) ** 3);
    }
    c.closePath();
    c.lineWidth = 3.5;
    c.globalAlpha = 0.12;
    c.stroke();
    c.lineWidth = 1;
    c.globalAlpha = 0.86;
    c.stroke();

    // Taper each tangential image from a pearl nucleus out to split spectral wings.
    const band = c.createLinearGradient(0, -r * 0.2, 0, r * 0.2);
    band.addColorStop(0, '#9ccaff00');
    band.addColorStop(0.36, ICE);
    band.addColorStop(0.5, '#fffefa');
    band.addColorStop(0.64, GOLD);
    band.addColorStop(1, '#ffb18300');
    const star = c.createRadialGradient(0, 0, 0, 0, 0, r * 0.16);
    star.addColorStop(0, '#fff');
    star.addColorStop(0.12, '#fffae8');
    star.addColorStop(0.35, '#a3e6ff5e');
    star.addColorStop(1, '#9cafff00');
    for (let i = 0; i < 4; i++) {
      const d = r * (i % 2 ? 0.59 : 0.66);
      const span = 0.4 + 0.05 * Math.sin(t * 0.75 + i * 1.5);
      c.strokeStyle = band;
      c.globalAlpha = 0.19;
      c.lineWidth = r * 0.075;
      strokeArc(c, d, -span, span);
      c.lineWidth = 2;
      c.globalAlpha = 0.92;
      c.stroke();
      c.globalAlpha = 0.38;
      c.lineWidth = 0.85;
      c.strokeStyle = i % 2 ? ICE : '#bc9aff';
      strokeArc(c, d + 3.2, -span, span * 0.64);
      c.strokeStyle = GOLD;
      strokeArc(c, d - 3.2, -span * 0.64, span);
      c.save();
      c.translate(d, 0);
      c.globalAlpha = 1;
      c.fillStyle = star;
      c.fillRect(-r * 0.16, -r * 0.16, r * 0.32, r * 0.32);
      c.globalAlpha = 0.48;
      c.fillStyle = '#fff';
      c.fillRect(-r * 0.105, -0.5, r * 0.21, 1);
      c.restore();
      c.rotate(TAU / 4);
    }
    c.restore();
    const half = Math.min(163, w * 0.47);
    const labelX = Math.max(half, Math.min(w - half, x)) - x;
    const labelY = y + r * 1.1 + 24 > h ? -r * 1.1 - 10 : r * 1.1 + 18;
    this.readout(c, 'EINSTEIN CROSS CAUSTIC · θ_E = 1.42″ · QUAD-IMAGE LOCK', labelX, labelY, half * 2);
    c.restore();
  }

  private drawSkyMicrolensJwst(c: CanvasRenderingContext2D, w: number, h: number, dt: number): void {
    this.drawSkyReticle(c, w, h, 'sky_zeiss_brass_ticks');
    this.followPointer(dt);

    const mx = this.smoothPtrX * w;
    const my = this.smoothPtrY * h;
    const t = this.elapsed;
    const einsteinR = Math.min(w, h) * 0.145;

    c.save();
    c.translate(mx, my);
    c.globalCompositeOperation = 'screen';

    // Spectral thin-film Einstein gravitational microlensing ring following the pointer
    const rings: Array<[number, string, number]> = [
      [einsteinR * 0.96, 'rgba(255, 168, 102, 0.34)', 2.4],
      [einsteinR * 1.0, 'rgba(156, 226, 255, 0.56)', 1.5],
      [einsteinR * 1.04, 'rgba(196, 134, 255, 0.32)', 2.2],
    ];
    for (const [rad, stroke, lw] of rings) {
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.beginPath();
      c.arc(0, 0, rad + Math.sin(t * 1.4 + rad * 0.04) * 1.8, 0, TAU);
      c.stroke();
    }

    // Two orbiting tangential gravitational shear arcs (lensed background galaxy images!)
    for (let k = 0; k < 2; k++) {
      const a0 = t * 0.22 + k * Math.PI + 0.5;
      c.strokeStyle = k === 0 ? 'rgba(255, 224, 166, 0.72)' : 'rgba(146, 226, 255, 0.68)';
      c.lineWidth = 2.6;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(0, 0, einsteinR * 1.01, a0 - 0.36, a0 + 0.36);
      c.stroke();
    }
    c.lineCap = 'butt';

    // 6-point JWST hexagonal gold/cyan diffraction spikes blooming softly at the lens focus
    const spikeLen = einsteinR * 1.55;
    for (let i = 0; i < 6; i++) {
      c.save();
      c.rotate((i * Math.PI) / 3 + t * 0.04);
      const grad = c.createLinearGradient(-spikeLen, 0, spikeLen, 0);
      grad.addColorStop(0, 'rgba(120, 200, 255, 0)');
      grad.addColorStop(0.32, 'rgba(148, 220, 255, 0.26)');
      grad.addColorStop(0.5, 'rgba(255, 236, 198, 0.85)');
      grad.addColorStop(0.68, 'rgba(255, 178, 112, 0.26)');
      grad.addColorStop(1, 'rgba(255, 160, 100, 0)');
      c.strokeStyle = grad;
      c.lineWidth = i % 2 === 0 ? 1.5 : 1.0;
      c.beginPath();
      c.moveTo(-spikeLen, 0);
      c.lineTo(spikeLen, 0);
      c.stroke();
      c.restore();
    }

    // Center focal micro-glow + arcsecond readout
    const core = c.createRadialGradient(0, 0, 0, 0, 0, 26);
    core.addColorStop(0, 'rgba(255, 248, 230, 0.85)');
    core.addColorStop(0.4, 'rgba(156, 224, 255, 0.24)');
    core.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = core;
    c.beginPath();
    c.arc(0, 0, 26, 0, TAU);
    c.fill();

    c.globalCompositeOperation = 'source-over';
    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.fillStyle = 'rgba(182, 228, 250, 0.78)';
    c.textAlign = 'center';
    this.fillText(c, `θ_E = 1.42″ · LENSING FOCUS`, 0, einsteinR + 18);
    c.restore();
  }

  private drawInterferometer(c: CanvasRenderingContext2D, r: number): void {
    const t = this.elapsed;
    const chill = 1 - this.warmth01;
    const phase = t * 0.065 + 0.04 * Math.sin(t * 0.86);
    c.globalCompositeOperation = 'screen';
    const glass = c.createRadialGradient(0, 0, r * 0.74, 0, 0, r * 1.12);
    glass.addColorStop(0, '#78caff00');
    glass.addColorStop(0.7, '#73beff26');
    glass.addColorStop(0.79, '#bfdeff40');
    glass.addColorStop(1, '#8799ff00');
    c.fillStyle = glass;
    c.fillRect(-r * 1.12, -r * 1.12, r * 2.24, r * 2.24);

    // Equal-inclination fringes are evenly spaced in squared radius.
    for (let i = 0; i < 16; i++) {
      const u = (i / 16 + phase) % 1;
      const envelope = Math.sin(u * Math.PI) ** 2;
      const radius = r * Math.sqrt(0.48 + 0.57 * u);
      c.strokeStyle = i % 2 ? GOLD : ICE;
      c.globalAlpha = envelope * (i % 2 ? 0.29 : 0.48);
      c.lineWidth = i % 2 ? 0.85 : 1.15;
      strokeArc(c, radius);
      c.lineWidth = r * 0.016;
      c.globalAlpha *= 0.24;
      c.stroke();
    }
    c.globalAlpha = 0.72;
    c.strokeStyle = ICE;
    c.lineWidth = 1.25;
    strokeArc(c, r * 1.03);
    c.globalAlpha = 0.32;
    c.lineWidth = 0.8;
    strokeArc(c, r * 1.075);

    // Phase references share a faint central crossing and end in paired mirrors.
    for (let axis = 0; axis < 2; axis++) {
      c.save();
      c.rotate(axis * TAU / 4);
      const color = axis ? GOLD : ICE;
      c.fillStyle = color;
      c.globalAlpha = 0.34;
      c.fillRect(-r * 1.05, -0.5, 2.1 * r, 1);
      c.strokeStyle = color;
      for (let side = 0; side < 2; side++) {
        c.rotate(Math.PI);
        c.lineWidth = 2.2;
        c.globalAlpha = 0.9;
        strokeArc(c, r * 1.05, -0.055, 0.055);
        const beam = (t * 0.24 + axis * 0.25) % 1;
        c.globalAlpha = Math.sin(beam * Math.PI) * 0.84;
        c.fillRect(r * beam, -1, r * 0.05, 2);
      }
      c.restore();
    }

    // Stable seeded facets flash in sequence as the optical path changes.
    c.fillStyle = '#e0f9ff';
    for (let i = 0; i < 60; i++) {
      const m = this.motes[i];
      const flash = (0.5 + 0.5 * Math.sin(t * m.speed * 1.8 + TAU * m.phase)) ** 4;
      const length = r * (0.005 + 0.014 * chill) * m.size * (0.6 + flash);
      c.save();
      c.rotate((i + m.x) * TAU / 60);
      c.translate(0, r * (1.025 + 0.05 * m.phase));
      c.globalAlpha = (0.24 + 0.74 * chill) * (0.28 + 0.72 * flash);
      c.beginPath();
      for (let j = 0; j < 12; j++) {
        const len = length * (j % 2 ? 0.13 : j % 6 ? 0.58 : 1);
        c.lineTo(Math.cos(j * TAU / 12) * len, Math.sin(j * TAU / 12) * len);
      }
      c.fill();
      c.restore();
    }
    this.readout(c, 'MICHELSON CRYO-INTERFEROMETER · Δφ LOCK · SMACS 0723', 0, r * 1.17, this.width * 0.7);
  }

  private drawSkyAstrolabe(c: CanvasRenderingContext2D, w: number, h: number, dt: number): void {
    // Rotating brass-and-cyan celestial astrolabe rete + cursor-reactive glowing constellation threads
    const t = this.elapsed;
    const ease = 1 - Math.exp(-8 * dt);
    this.smoothPtrX += (this.pointerX - this.smoothPtrX) * ease;
    this.smoothPtrY += (this.pointerY - this.smoothPtrY) * ease;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = Math.min(w, h) * 0.42;
    const ptrX = this.smoothPtrX * w;
    const ptrY = this.smoothPtrY * h;

    const vig = c.createRadialGradient(cx, cy, r * 0.7, cx, cy, Math.hypot(w, h) * 0.56);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(2, 6, 14, 0.54)');
    c.fillStyle = vig;
    c.fillRect(0, 0, w, h);

    c.save();
    c.translate(cx, cy);
    c.globalCompositeOperation = 'screen';

    // Outer calibrated right-ascension degree ring (24 hour ticks + 72 minor)
    c.strokeStyle = 'rgba(244, 196, 128, 0.34)';
    c.lineWidth = 1.1;
    strokeArc(c, r);
    c.strokeStyle = 'rgba(154, 214, 242, 0.24)';
    strokeArc(c, r * 0.94);

    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * TAU;
      const major = i % 3 === 0;
      c.save();
      c.rotate(a);
      c.strokeStyle = major ? 'rgba(244, 196, 128, 0.58)' : 'rgba(154, 214, 242, 0.24)';
      c.lineWidth = major ? 1.2 : 0.7;
      c.beginPath();
      c.moveTo(0, -r * 0.94);
      c.lineTo(0, -r * (major ? 1.03 : 0.99));
      c.stroke();
      c.restore();
    }

    // Slowly rotating stereographic eccentric ecliptic ring (the astrolabe rete!)
    c.save();
    c.rotate(t * 0.032);
    c.strokeStyle = 'rgba(246, 194, 118, 0.42)';
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(r * 0.14, -r * 0.08, r * 0.64, 0, TAU);
    c.stroke();
    c.strokeStyle = 'rgba(140, 216, 248, 0.28)';
    c.setLineDash([4, 8]);
    c.beginPath();
    c.arc(-r * 0.12, r * 0.10, r * 0.48, 0, TAU);
    c.stroke();
    c.setLineDash([]);

    // Stereographic meridian declination arcs
    for (let k = -2; k <= 2; k++) {
      c.strokeStyle = 'rgba(162, 216, 244, 0.14)';
      c.lineWidth = 0.85;
      c.beginPath();
      c.ellipse(0, 0, r * 0.92, Math.max(12, r * (0.18 + Math.abs(k) * 0.19)), (k * Math.PI) / 9, 0, TAU);
      c.stroke();
    }

    // 14 golden astrolabe star pointers along the rete connected into a soft constellation web near the pointer
    const nodes: Array<[number, number]> = [];
    for (let i = 0; i < 14; i++) {
      const m = this.motes[i * 3];
      const ang = (i / 14) * TAU + m.phase * 0.45;
      const rad = r * (0.24 + 0.62 * m.x);
      const nx = Math.cos(ang) * rad;
      const ny = Math.sin(ang) * rad;
      nodes.push([nx, ny]);
      const wx = cx + nx * Math.cos(t * 0.032) - ny * Math.sin(t * 0.032);
      const wy = cy + nx * Math.sin(t * 0.032) + ny * Math.cos(t * 0.032);
      const near = Math.max(0, 1 - Math.hypot(wx - ptrX, wy - ptrY) / (r * 0.72));
      const g = c.createRadialGradient(nx, ny, 0, nx, ny, 7 + near * 10);
      g.addColorStop(0, near > 0.2 ? 'rgba(255, 232, 178, 0.92)' : 'rgba(182, 230, 255, 0.68)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.beginPath();
      c.arc(nx, ny, 7 + near * 10, 0, TAU);
      c.fill();
    }
    for (let i = 0; i < nodes.length; i++) {
      const [ax, ay] = nodes[i];
      const [bx, by] = nodes[(i + 1) % nodes.length];
      c.strokeStyle = i % 2 === 0 ? 'rgba(244, 198, 128, 0.22)' : 'rgba(136, 214, 248, 0.20)';
      c.lineWidth = 0.85;
      c.beginPath();
      c.moveTo(ax, ay);
      c.lineTo(bx, by);
      c.stroke();
    }
    c.restore();

    this.readout(c, 'CELESTIAL ASTROLABE RETE · EPOCH J43828 · RA / DEC LOCK', 0, -r * 0.84, w * 0.62);
    c.restore();
  }

  private drawPulsarRipples(c: CanvasRenderingContext2D, r: number): void {
    // Twin lighthouse pulsar synchrotron beams + quadrupole gravitational-wave strain rings around SMACS 0723
    const t = this.elapsed;
    const warm = Math.max(0, Math.min(1, (this.warmth01 - 0.18) / 0.72));
    const waveCol = warm > 0.35 ? 'rgba(244, 176, 108, 0.38)' : 'rgba(126, 216, 255, 0.42)';

    c.save();
    c.globalCompositeOperation = 'screen';

    // 4 expanding quadrupole gravitational-wave strain rings (alternating h+ elliptical squeeze!)
    for (let i = 0; i < 4; i++) {
      const phase = (t * 0.26 + i * 0.25) % 1;
      const rad = r * (0.98 + phase * 0.28);
      const strain = 0.055 * Math.sin(t * 2.2 + i * 1.5);
      const alpha = Math.sin(phase * Math.PI) * 0.55;
      c.save();
      c.rotate(t * 0.12 + i * 0.4);
      c.scale(1 + strain, 1 - strain);
      c.strokeStyle = waveCol;
      c.globalAlpha = alpha;
      c.lineWidth = 1.3;
      strokeArc(c, rad);
      c.restore();
    }

    // Sweeping bipolar pulsar synchrotron lighthouse plumes radiating softly OUTSIDE the glass bezel (leaving JWST clear!)
    c.save();
    c.rotate(t * 0.42);
    for (let s = 0; s < 2; s++) {
      c.rotate(Math.PI);
      // 3 layered nested angular plumes for silky Gaussian edge falloff (zero hard triangle edges!)
      for (const [halfAng, alphaScale] of [
        [0.24, 0.28],
        [0.14, 0.48],
        [0.06, 0.75],
      ] as const) {
        const cone = c.createRadialGradient(0, 0, r * 0.98, 0, 0, r * 1.36);
        cone.addColorStop(0, warm > 0.35 ? `rgba(255, 212, 142, ${(0.34 * alphaScale).toFixed(3)})` : `rgba(146, 228, 255, ${(0.36 * alphaScale).toFixed(3)})`);
        cone.addColorStop(0.55, `rgba(176, 148, 255, ${(0.14 * alphaScale).toFixed(3)})`);
        cone.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = cone;
        c.beginPath();
        c.arc(0, 0, r * 1.36, -halfAng, halfAng);
        c.arc(0, 0, r * 1.01, halfAng, -halfAng, true);
        c.closePath();
        c.fill();
      }
    }
    c.restore();

    // Precision outer Zeiss caliper ring + lock progress arc
    c.strokeStyle = 'rgba(196, 228, 248, 0.46)';
    c.lineWidth = 1.2;
    strokeArc(c, r * 1.03);
    c.strokeStyle = warm > 0.35 ? '#ffc478' : '#94e2ff';
    c.lineWidth = 3.0;
    c.lineCap = 'round';
    strokeArc(c, r * 1.09, -Math.PI / 2, -Math.PI / 2 + TAU * this.lockProgress);
    c.lineCap = 'butt';

    // Synchronized pulsar heartbeat pips around the perimeter
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * TAU;
      const pulse = Math.pow(0.5 + 0.5 * Math.cos(a - t * 0.42 * 2), 8);
      c.save();
      c.rotate(a);
      c.fillStyle = pulse > 0.4 ? '#fff4d8' : 'rgba(164, 218, 246, 0.55)';
      c.globalAlpha = 0.25 + 0.72 * pulse;
      c.fillRect(-0.8, -r * 1.06, 1.6, 5 + pulse * 8);
      c.restore();
    }
    c.restore();

    this.readout(c, 'PULSAR SYNCHROTRON · QUADRUPOLE GW STRAIN h₊ / hₓ · SMACS 0723', 0, r * 1.18, this.width * 0.72);
  }

  private drawInstrumentPlate(
    c: CanvasRenderingContext2D,
    w: number,
    h: number,
    kind: Extract<OverlayEffectKind, `instrument_${string}`>
  ): void {
    const cx = this.centeredLayout ? w * 0.5 : w * 0.62;
    const cy = h * 0.50;
    const r = Math.min(w * 0.32, h * 0.40);
    const t = this.elapsed;

    // Deep dark vignette base
    c.fillStyle = '#04070d';
    c.fillRect(0, 0, w, h);

    c.save();
    c.translate(cx, cy);

    // Circular optical glass aperture
    c.save();
    c.beginPath();
    c.arc(0, 0, r, 0, TAU);
    c.clip();

    if (this.smacsImg.complete && this.smacsImg.naturalWidth > 0) {
      c.drawImage(this.smacsImg, -r * 1.08, -r * 1.08, r * 2.16, r * 2.16);
    }

    // Subtle rotated optical rings inside SMACS 0723 deep field
    if (kind !== 'instrument_quantum_interferometer') {
      c.strokeStyle =
        kind === 'instrument_solar_brass' ? 'rgba(244, 196, 128, 0.52)' : 'rgba(186, 222, 246, 0.46)';
      c.lineWidth = 1.4;
      strokeArc(c, r * 0.72);
      strokeArc(c, r * 0.42);
    }

    // Radial edge shade inside glass
    const innerShade = c.createRadialGradient(0, 0, r * 0.62, 0, 0, r * 1.02);
    innerShade.addColorStop(0, 'rgba(0,0,0,0)');
    innerShade.addColorStop(1, 'rgba(2,6,12,0.78)');
    c.fillStyle = innerShade;
    c.fillRect(-r, -r, r * 2, r * 2);
    c.restore();

    // Outer calibrated bezel housing
    if (kind === 'instrument_quantum_interferometer') {
      this.drawInterferometer(c, r);
    } else if (kind === 'instrument_pulsar_ripples') {
      this.drawPulsarRipples(c, r);
    } else if (kind === 'instrument_zeiss') {
      c.strokeStyle = 'rgba(200, 224, 244, 0.42)';
      c.lineWidth = 1.1;
      c.beginPath();
      c.arc(0, 0, r * 1.03, 0, TAU);
      c.stroke();
      c.strokeStyle = 'rgba(235, 176, 98, 0.78)';
      c.lineWidth = 2.2;
      c.setLineDash([42, 16, 10, 18]);
      c.save();
      c.rotate(t * 0.06);
      c.beginPath();
      c.arc(0, 0, r * 1.08, 0, TAU);
      c.stroke();
      c.restore();
      c.setLineDash([]);
    } else if (kind === 'instrument_zeiss_brass_arc') {
      // 0xA Hybrid: clean Proposal C silver-cyan Zeiss calipers + Afterlight illuminated golden progress arc
      c.strokeStyle = 'rgba(196, 226, 246, 0.45)';
      c.lineWidth = 1.1;
      c.beginPath();
      c.arc(0, 0, r * 1.025, 0, TAU);
      c.stroke();

      c.strokeStyle = 'rgba(196, 226, 246, 0.24)';
      c.setLineDash([28, 12, 8, 14]);
      c.save();
      c.rotate(t * 0.05);
      c.beginPath();
      c.arc(0, 0, r * 1.065, 0, TAU);
      c.stroke();
      c.restore();
      c.setLineDash([]);

      // Cardinal Zeiss registration hairlines
      c.strokeStyle = 'rgba(196, 226, 246, 0.5)';
      c.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        c.save();
        c.rotate((i * TAU) / 4);
        c.beginPath();
        c.moveTo(0, -r * 0.99);
        c.lineTo(0, -r * 1.13);
        c.stroke();
        c.restore();
      }

      // Faint track for perimeter lock arc
      c.strokeStyle = 'rgba(244, 183, 112, 0.18)';
      c.lineWidth = 2.6;
      c.beginPath();
      c.arc(0, 0, r * 1.11, 0, TAU);
      c.stroke();

      // Glowing golden perimeter progress arc
      c.strokeStyle = '#ffbe70';
      c.lineWidth = 3.4;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(0, 0, r * 1.11, -Math.PI / 2, -Math.PI / 2 + TAU * this.lockProgress);
      c.stroke();
      c.lineCap = 'butt';
    } else if (kind === 'instrument_cryo_frost') {
      // Warmth-reactive crystalline cryo-frost filigree + prismatic parhelia halo around SMACS 0723
      const chill = 1 - this.warmth01;
      const breath = 1 + 0.014 * Math.sin(t * 0.85);
      c.save();
      c.globalCompositeOperation = 'screen';
      const parhelia = c.createRadialGradient(0, 0, r * 0.92, 0, 0, r * 1.24 * breath);
      parhelia.addColorStop(0, 'rgba(0,0,0,0)');
      parhelia.addColorStop(0.45, chill > 0.35 ? 'rgba(130, 214, 255, 0.32)' : 'rgba(244, 186, 118, 0.24)');
      parhelia.addColorStop(0.68, 'rgba(196, 152, 255, 0.16)');
      parhelia.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = parhelia;
      c.beginPath();
      c.arc(0, 0, r * 1.24 * breath, 0, TAU);
      c.fill();

      // Organic frosted-glass rim sheen + multi-scale feathery dendritic frost-fern crystals
      const frostRim = c.createRadialGradient(0, 0, r * (1.02 - 0.24 * chill), 0, 0, r * 1.04);
      frostRim.addColorStop(0, 'rgba(180, 232, 255, 0)');
      frostRim.addColorStop(0.62, `rgba(148, 214, 252, ${(0.04 + 0.14 * chill).toFixed(3)})`);
      frostRim.addColorStop(1, `rgba(214, 244, 255, ${(0.14 + 0.34 * chill).toFixed(3)})`);
      c.fillStyle = frostRim;
      c.beginPath();
      c.arc(0, 0, r * 1.03, 0, TAU);
      c.fill();

      const crystalCount = 72;
      const needleReach = r * (0.03 + 0.22 * chill);
      for (let i = 0; i < crystalCount; i++) {
        const seedA = Math.sin(i * 12.9898) * 43758.5453;
        const frac = seedA - Math.floor(seedA);
        const ang = (i / crystalCount) * TAU + (frac - 0.5) * 0.06;
        const len = needleReach * (0.28 + 0.72 * Math.pow(frac, 1.4));
        const curve = (frac - 0.5) * len * 0.38;
        c.save();
        c.rotate(ang);
        const alpha = (0.14 + 0.42 * chill) * (0.45 + 0.55 * frac);
        c.strokeStyle = chill > 0.3
          ? `rgba(196, 238, 255, ${alpha.toFixed(3)})`
          : `rgba(248, 212, 162, ${(alpha * 0.75).toFixed(3)})`;
        c.lineWidth = i % 4 === 0 ? 1.15 : 0.65;
        c.beginPath();
        c.moveTo(0, -r * 1.015);
        c.quadraticCurveTo(curve, -r * 1.015 + len * 0.52, curve * 0.6, -r * 1.015 + len);
        c.stroke();

        // Fine feathered crystalline side barbs at 45° along longer frost ferns
        if (chill > 0.22 && len > r * 0.065) {
          c.lineWidth = 0.55;
          for (let b = 1; b <= 3; b++) {
            const fracY = b * 0.24;
            const py = -r * 1.015 + len * fracY;
            const px = curve * fracY;
            const blen = len * (0.34 - b * 0.075);
            c.beginPath();
            c.moveTo(px, py);
            c.lineTo(px + blen * 0.72, py + blen * 0.68);
            c.moveTo(px, py);
            c.lineTo(px - blen * 0.72, py + blen * 0.68);
            c.stroke();
          }
        }
        c.restore();
      }

      // Twin 22-degree ice-crystal sundogs (parhelia) glowing on horizontal axis
      for (const s of [-1, 1]) {
        const sx = s * r * 1.09 * breath;
        const sg = c.createRadialGradient(sx, 0, 0, sx, 0, r * 0.22);
        sg.addColorStop(0, chill > 0.35 ? 'rgba(196, 240, 255, 0.72)' : 'rgba(255, 214, 152, 0.52)');
        sg.addColorStop(0.5, 'rgba(164, 134, 255, 0.16)');
        sg.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = sg;
        c.beginPath();
        c.arc(sx, 0, r * 0.22, 0, TAU);
        c.fill();
      }
      c.restore();

      c.strokeStyle = chill > 0.35 ? 'rgba(162, 224, 255, 0.72)' : 'rgba(244, 194, 128, 0.76)';
      c.lineWidth = 2.4;
      c.beginPath();
      c.arc(0, 0, r * 1.04, 0, TAU);
      c.stroke();
    } else {
      c.strokeStyle = 'rgba(255, 226, 184, 0.56)';
      c.lineWidth = 1.6;
      c.beginPath();
      c.arc(0, 0, r * 1.02, 0, TAU);
      c.stroke();
      c.strokeStyle = 'rgba(255, 218, 172, 0.28)';
      c.beginPath();
      c.arc(0, 0, r * 1.11, 0, TAU);
      c.stroke();

      c.fillStyle = '#ffeacb';
      for (let i = 0; i < 180; i++) {
        c.save();
        c.rotate((i / 180) * TAU);
        c.globalAlpha = i % 15 === 0 ? 0.92 : i % 5 === 0 ? 0.58 : 0.26;
        c.fillRect(-0.8, r * 1.03, i % 15 === 0 ? 1.8 : 1.1, i % 15 === 0 ? 18 : i % 5 === 0 ? 10 : 5);
        c.restore();
      }
      c.globalAlpha = 1;
      c.strokeStyle = '#ffbe70';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(0, 0, r * 1.11, -Math.PI / 2, -Math.PI / 2 + TAU * this.lockProgress);
      c.stroke();
    }
    c.restore();
  }

  dispose(): void {
    this.disposed = true;
    this.setActive(false);
    window.removeEventListener('resize', this.onResizeBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    this.canvas.remove();
  }
}
