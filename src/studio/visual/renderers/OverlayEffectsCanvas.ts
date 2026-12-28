import smacsUrl from '../../../../assets/astro/jwst_smacs0723.webp';

export type OverlayEffectKind =
  | 'none'
  | 'dream_motes_warm'
  | 'dream_motes_halo'
  | 'living_signal'
  | 'sky_zeiss'
  | 'sky_solar_brass'
  | 'sky_survey_grid'
  | 'sky_spectral_drift'
  | 'instrument_zeiss'
  | 'instrument_solar_brass'
  | 'instrument_survey_grid';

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
        this.drawDreamMotes(c, w, h, false);
        break;
      case 'dream_motes_halo':
        this.drawDreamMotes(c, w, h, true);
        break;
      case 'living_signal':
        this.drawLivingSignal(c, w, h);
        break;
      case 'sky_zeiss':
      case 'sky_solar_brass':
      case 'sky_survey_grid':
      case 'sky_spectral_drift':
        this.drawSkyReticle(c, w, h, this.kind);
        break;
      case 'instrument_zeiss':
      case 'instrument_solar_brass':
      case 'instrument_survey_grid':
        this.drawInstrumentPlate(c, w, h, this.kind);
        break;
      default:
        break;
    }
  };

  private drawDreamMotes(c: CanvasRenderingContext2D, w: number, h: number, withHalo: boolean): void {
    const t = this.elapsed;
    const warmFactor = this.warmth01;

    // Subtle ambient rim halo reacting softly to simulated voice
    if (withHalo) {
      const glowA = 0.08 + this.voiceLevel * 0.11;
      const gx = w * 0.34;
      const gy = h * 0.48;
      const grad = c.createRadialGradient(gx, gy, h * 0.08, gx, gy, h * 0.56);
      grad.addColorStop(0, warmFactor > 0.45 ? `rgba(244, 186, 112, ${glowA.toFixed(3)})` : `rgba(136, 198, 232, ${glowA.toFixed(3)})`);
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
    for (const m of this.motes) {
      const p = (m.phase + t * m.speed * 0.055) % 1;
      const x = m.x * w * 0.64 + Math.sin(p * 7 + m.phase * 18) * 14;
      const y = (1 - p) * h * 0.96;
      const edgeFade = 1 - Math.max(0, (x / w - 0.50) / 0.16);
      c.globalAlpha = Math.sin(p * Math.PI) * 0.34 * Math.max(0, edgeFade);
      c.fillRect(x, y, m.size, m.size);
    }

    // Delicate rising coffee/cup steam curls over left table area
    c.strokeStyle = warmFactor > 0.45 ? '#ffe3b8' : '#b8d8eb';
    c.lineWidth = 6;
    for (const [sx, sy] of [
      [w * 0.25, h * 0.63],
      [w * 0.40, h * 0.66],
    ]) {
      for (let i = 0; i < 14; i++) {
        const p = (t * 0.19 + i / 14) % 1;
        const cx = sx - p * 28 + Math.sin(p * 9 + t * 1.05 + sx) * p * 18;
        const cy = sy - p * 115;
        c.globalAlpha = 0.032 * Math.sin(p * Math.PI) * (0.4 + 0.6 * warmFactor);
        c.beginPath();
        c.ellipse(cx, cy, 4 + p * 12, 16, 0.35 * Math.sin(t + p * 8), 0, TAU);
        c.stroke();
      }
    }
    c.restore();
  }

  private drawLivingSignal(c: CanvasRenderingContext2D, w: number, h: number): void {
    const t = this.elapsed * 0.42;
    const cx = w * 0.34;
    const cy = h * 0.50;
    const scale = Math.min(w * 0.62, h * 0.88) / 1000;

    c.fillStyle = '#090a0f';
    c.fillRect(0, 0, w, h);

    c.save();
    c.translate(cx, cy);
    c.scale(scale, scale);
    c.globalCompositeOperation = 'lighter';

    const warm = '#ff9d56';
    const cold = '#76d8e8';
    const bgGlow = c.createRadialGradient(0, 0, 0, 0, 0, 460);
    bgGlow.addColorStop(0, this.warmth01 > 0.45 ? 'rgba(255,155,82,0.16)' : 'rgba(118,216,232,0.16)');
    bgGlow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = bgGlow;
    c.fillRect(-480, -480, 960, 960);

    for (let i = 0; i < 72; i++) {
      const q = i / 71;
      const side = i % 2 ? 1 : -1;
      c.beginPath();
      for (let j = 0; j <= 160; j++) {
        const a = (j * TAU) / 160;
        const phase = a + t + q * 4;
        const fold = Math.sin(phase * 2) * Math.cos(3 * a - t);
        const x = side * (98 + q * 105) + Math.sin(a) * 145 + fold * (52 + this.voiceLevel * 28);
        const y = Math.cos(a) * 224 + 108 * Math.sin(phase) - 62 * q;
        if (j === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.strokeStyle = side > 0 ? cold : warm;
      c.globalAlpha = i % 8 === 0 ? 0.56 : 0.24;
      c.lineWidth = i % 8 === 0 ? 1.4 : 0.9;
      c.stroke();
    }

    for (const [px, col] of [
      [-156, warm],
      [156, cold],
    ] as const) {
      const sg = c.createRadialGradient(px, 0, 0, px, 0, 82);
      sg.addColorStop(0, '#fffce8');
      sg.addColorStop(0.24, col + '99');
      sg.addColorStop(1, col + '00');
      c.globalAlpha = 0.85;
      c.fillStyle = sg;
      c.fillRect(px - 82, -82, 164, 164);
    }
    c.restore();
  }

  private drawSkyReticle(
    c: CanvasRenderingContext2D,
    w: number,
    h: number,
    kind: 'sky_zeiss' | 'sky_solar_brass' | 'sky_survey_grid' | 'sky_spectral_drift'
  ): void {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = Math.min(w, h) * 0.38;
    const t = this.elapsed;

    // Subtle lens vignette
    const vig = c.createRadialGradient(cx, cy, r * 0.65, cx, cy, Math.hypot(w, h) * 0.56);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, kind === 'sky_solar_brass' ? 'rgba(14,8,3,0.62)' : 'rgba(2,6,14,0.58)');
    c.fillStyle = vig;
    c.fillRect(0, 0, w, h);

    c.save();
    c.translate(cx, cy);

    if (kind === 'sky_zeiss') {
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
    } else if (kind === 'sky_survey_grid') {
      c.strokeStyle = 'rgba(130, 240, 255, 0.34)';
      c.lineWidth = 1.2;
      c.beginPath();
      c.arc(0, 0, r, 0, TAU);
      c.stroke();
      c.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      c.fillStyle = 'rgba(164, 244, 255, 0.72)';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      for (let i = 0; i < 12; i++) {
        const a = (i * TAU) / 12;
        c.fillText(String(i * 30).padStart(3, '0'), Math.sin(a) * (r * 1.11), -Math.cos(a) * (r * 1.11));
      }
      c.strokeStyle = 'rgba(130, 240, 255, 0.55)';
      c.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        c.save();
        c.rotate((i * TAU) / 4);
        c.beginPath();
        c.arc(0, 0, r * 0.97, 0.1, 0.36);
        c.stroke();
        c.restore();
      }
    } else if (kind === 'sky_spectral_drift') {
      c.globalCompositeOperation = 'lighter';
      for (const [sign, col] of [
        [-1, '#4ce9ff'],
        [1, '#ff6485'],
      ] as const) {
        c.strokeStyle = col;
        c.lineWidth = 1.4;
        for (let j = 0; j < 3; j++) {
          c.globalAlpha = 0.44 - j * 0.11;
          c.beginPath();
          for (let k = 0; k <= 180; k++) {
            const a = (k / 180) * TAU;
            const rip = 5 * Math.sin(5 * a + t * 0.45 + sign) + 3 * Math.sin(11 * a - t * 0.35 + j);
            const rr = r * 1.02 + j * 6 + rip;
            const px = Math.cos(a) * rr + sign * 6;
            const py = Math.sin(a) * rr;
            if (k === 0) c.moveTo(px, py);
            else c.lineTo(px, py);
          }
          c.closePath();
          c.stroke();
        }
      }
    }
    c.restore();
  }

  private drawInstrumentPlate(
    c: CanvasRenderingContext2D,
    w: number,
    h: number,
    kind: 'instrument_zeiss' | 'instrument_solar_brass' | 'instrument_survey_grid'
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

    // Clip aperture (octagon for survey_grid, circle for others)
    c.save();
    if (kind === 'instrument_survey_grid') {
      const k = r * 0.91;
      c.beginPath();
      c.moveTo(-k, -r);
      c.lineTo(k, -r);
      c.lineTo(r, -k);
      c.lineTo(r, k);
      c.lineTo(k, r);
      c.lineTo(-k, r);
      c.lineTo(-r, k);
      c.lineTo(-r, -k);
      c.closePath();
    } else {
      c.beginPath();
      c.arc(0, 0, r, 0, TAU);
    }
    c.clip();

    if (this.smacsImg.complete && this.smacsImg.naturalWidth > 0) {
      c.drawImage(this.smacsImg, -r * 1.08, -r * 1.08, r * 2.16, r * 2.16);
    }

    // Subtle rotated optical rings inside SMACS 0723 deep field
    c.strokeStyle = kind === 'instrument_survey_grid' ? 'rgba(130, 240, 255, 0.55)' : 'rgba(244, 196, 128, 0.52)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(0, 0, r * 0.72, 0, TAU);
    c.stroke();
    c.beginPath();
    c.arc(0, 0, r * 0.42, 0, TAU);
    c.stroke();

    // Subtle survey grid inside aperture for Survey Grid variant
    if (kind === 'instrument_survey_grid') {
      c.strokeStyle = 'rgba(130, 244, 255, 0.16)';
      c.lineWidth = 1;
      const step = r * 0.25;
      for (let v = -r; v <= r; v += step) {
        c.beginPath();
        c.moveTo(v, -r);
        c.lineTo(v, r);
        c.moveTo(-r, v);
        c.lineTo(r, v);
        c.stroke();
      }
      c.fillStyle = 'rgba(146, 255, 255, 0.08)';
      c.fillRect(-r, ((t * 0.16) % 1) * r * 2 - r, r * 2, 5);
    }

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
    } else if (kind === 'instrument_solar_brass') {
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
      // Glowing perimeter progress ring
      c.strokeStyle = '#ffbe70';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(0, 0, r * 1.11, -Math.PI / 2, -Math.PI / 2 + TAU * this.lockProgress);
      c.stroke();
    } else {
      // Survey Grid octagonal outer ruler + progress bar
      const k = r * 0.91;
      c.strokeStyle = '#7be6ff';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-k, -r);
      c.lineTo(k, -r);
      c.lineTo(r, -k);
      c.lineTo(r, k);
      c.lineTo(k, r);
      c.lineTo(-k, r);
      c.lineTo(-r, k);
      c.lineTo(-r, -k);
      c.closePath();
      c.stroke();

      c.strokeStyle = 'rgba(130, 232, 255, 0.5)';
      c.lineWidth = 1;
      for (let side = 0; side < 4; side++) {
        c.save();
        c.rotate((side * TAU) / 4);
        for (let i = -8; i <= 8; i++) {
          const len = i % 4 === 0 ? 16 : i % 2 === 0 ? 9 : 5;
          c.beginPath();
          c.moveTo(i * (r * 0.1), -r - 4);
          c.lineTo(i * (r * 0.1), -r - 4 - len);
          c.stroke();
        }
        c.restore();
      }
      // Bottom lock progress bar
      c.strokeStyle = 'rgba(130, 232, 255, 0.6)';
      c.strokeRect(-r * 0.8, r + 26, r * 1.6, 5);
      c.fillStyle = '#99fbea';
      c.fillRect(-r * 0.8, r + 26, r * 1.6 * this.lockProgress, 5);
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
