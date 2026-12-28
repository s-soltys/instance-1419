import smacsUrl from '../../../../assets/astro/jwst_smacs0723.webp';

export type OverlayEffectKind =
  | 'none'
  | 'dream_motes_warm'
  | 'dream_motes_whisper'
  | 'dream_motes_halo'
  | 'overseer_zeiss_glass'
  | 'sky_zeiss'
  | 'sky_solar_brass'
  | 'sky_zeiss_brass_ticks'
  | 'sky_zeiss_outer_ring'
  | 'instrument_zeiss'
  | 'instrument_solar_brass'
  | 'instrument_zeiss_brass_arc';

interface DustMote {
  x: number;
  phase: number;
  speed: number;
  size: number;
}

const TAU = Math.PI * 2;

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

  private kind: OverlayEffectKind = 'none';
  private warmth01 = 0.9;
  private voiceLevel = 0;
  private lockProgress = 0.64;
  private overseerPhaseLabel = '01 · COLD START';

  private width = 1280;
  private height = 720;
  private dpr = 1;
  private rafId = 0;
  private lastMs = 0;
  private elapsed = 0;
  private active = false;
  private disposed = false;

  private readonly onResizeBound = () => this.resize();

  constructor(container: HTMLElement) {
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
    this.resize();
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
      case 'overseer_zeiss_glass':
        this.drawOverseerZeissGlass(c, w, h);
        break;
      case 'sky_zeiss':
      case 'sky_solar_brass':
      case 'sky_zeiss_brass_ticks':
      case 'sky_zeiss_outer_ring':
        this.drawSkyReticle(c, w, h, this.kind);
        break;
      case 'instrument_zeiss':
      case 'instrument_solar_brass':
      case 'instrument_zeiss_brass_arc':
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
    densityScale: number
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
    c.fillStyle = warmFactor > 0.45 ? '#ffd089' : '#a8d6f0';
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
    c.strokeStyle = warmFactor > 0.45 ? '#ffe3b8' : '#b8d8eb';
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

  private drawOverseerZeissGlass(c: CanvasRenderingContext2D, w: number, h: number): void {
    // Transparent clinical 2D Zeiss telemetry hairlines layered cleanly over the 3D Black Hole
    const cx = w * 0.315;
    const cy = h * 0.475;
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
    c.fillText(`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`, 0, r * 0.76);
    c.fillStyle = 'rgba(244, 183, 112, 0.64)';
    c.fillText('R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419', 0, r * 0.83);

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

  private drawInstrumentPlate(
    c: CanvasRenderingContext2D,
    w: number,
    h: number,
    kind: 'instrument_zeiss' | 'instrument_solar_brass' | 'instrument_zeiss_brass_arc'
  ): void {
    const cx = w * 0.62;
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
    c.strokeStyle =
      kind === 'instrument_solar_brass' ? 'rgba(244, 196, 128, 0.52)' : 'rgba(186, 222, 246, 0.46)';
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(0, 0, r * 0.72, 0, TAU);
    c.stroke();
    c.beginPath();
    c.arc(0, 0, r * 0.42, 0, TAU);
    c.stroke();

    // Radial edge shade inside glass
    const innerShade = c.createRadialGradient(0, 0, r * 0.62, 0, 0, r * 1.02);
    innerShade.addColorStop(0, 'rgba(0,0,0,0)');
    innerShade.addColorStop(1, 'rgba(2,6,12,0.78)');
    c.fillStyle = innerShade;
    c.fillRect(-r, -r, r * 2, r * 2);
    c.restore();

    // Outer calibrated bezel housing
    if (kind === 'instrument_zeiss') {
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
    this.canvas.remove();
  }
}
