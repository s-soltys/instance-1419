import type { MinigameLayoutShellId } from './minigameViewCatalog';

const TAU = Math.PI * 2;

export interface ExtendedOverlayState {
  shell: MinigameLayoutShellId;
  w: number;
  h: number;
  elapsed: number;
  warm: number;
  accent: string;
  subtle: string;
  prog: number;
  code: string;
  title: string;
  warmth: number;
  stageIndex: number;
  stageCount: number;
  sourceCanvas: HTMLCanvasElement | null;
}

/**
 * Renders extended live playable layout overlays (L5 Telemetry Arc,
 * L12 Polar Astrometric Radar, L13 Synesthetic Aurora Ring, L14 Monolith Basalt Aperture).
 */
export function drawExtendedLayoutOverlay(c: CanvasRenderingContext2D, s: ExtendedOverlayState): void {
  const { shell, w, h, elapsed, warm, accent, subtle, prog } = s;

  if (shell === 'telemetry_arc') {
    const cx = w * 0.5, cy = h * 0.5, r = Math.min(w * 0.45, h * 0.56);
    c.save();
    c.translate(cx, cy);
    c.strokeStyle = subtle; c.lineWidth = 2;
    c.beginPath(); c.arc(0, 0, r, Math.PI * 0.68, Math.PI * 1.32); c.stroke();
    c.strokeStyle = accent; c.lineWidth = 4;
    c.beginPath(); c.arc(0, 0, r, Math.PI * 1.32 - Math.PI * 0.64 * warm, Math.PI * 1.32); c.stroke();
    c.strokeStyle = subtle; c.lineWidth = 2;
    c.beginPath(); c.arc(0, 0, r, -Math.PI * 0.32, Math.PI * 0.32); c.stroke();
    c.strokeStyle = '#8be9c0'; c.lineWidth = 4;
    c.beginPath(); c.arc(0, 0, r, -Math.PI * 0.32, -Math.PI * 0.32 + Math.PI * 0.64 * prog); c.stroke();
    for (let i = 0; i <= 16; i++) {
      const aL = Math.PI * 0.68 + (i / 16) * Math.PI * 0.64;
      const aR = -Math.PI * 0.32 + (i / 16) * Math.PI * 0.64;
      const len = i % 4 === 0 ? 10 : 5;
      c.strokeStyle = i % 4 === 0 ? accent : subtle; c.lineWidth = 1;
      c.beginPath();
      c.moveTo(Math.cos(aL) * (r + 5), Math.sin(aL) * (r + 5));
      c.lineTo(Math.cos(aL) * (r + 5 + len), Math.sin(aL) * (r + 5 + len));
      c.moveTo(Math.cos(aR) * (r + 5), Math.sin(aR) * (r + 5));
      c.lineTo(Math.cos(aR) * (r + 5 + len), Math.sin(aR) * (r + 5 + len));
      c.stroke();
    }
    c.font = '600 9.5px ui-monospace, monospace';
    c.textAlign = 'right';
    c.fillStyle = accent;
    c.fillText(`H ${Math.round(s.warmth)}%`, Math.cos(Math.PI * 1.18) * (r + 16), Math.sin(Math.PI * 1.18) * (r + 16));
    c.textAlign = 'left';
    c.fillStyle = '#8be9c0';
    c.fillText(`LOCK ${Math.round(prog * 100)}%`, Math.cos(-Math.PI * 0.18) * (r + 16), Math.sin(-Math.PI * 0.18) * (r + 16));
    c.restore();
    return;
  }

  if (shell === 'polar_radar') {
    const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.45;
    const sweep = (elapsed * 0.55) % TAU;
    c.save();
    c.translate(cx, cy);
    for (let k = 1; k <= 3; k++) {
      c.strokeStyle = subtle; c.lineWidth = 0.8;
      c.beginPath(); c.arc(0, 0, r * (0.72 + k * 0.1), 0, TAU); c.stroke();
    }
    for (let i = 0; i < 18; i++) {
      const a0 = sweep - i * 0.032, a1 = a0 - 0.035;
      c.strokeStyle = warm > 0.38
        ? `rgba(244, 189, 120, ${((1 - i / 18) * 0.28).toFixed(3)})`
        : `rgba(116, 224, 255, ${((1 - i / 18) * 0.30).toFixed(3)})`;
      c.lineWidth = 24;
      c.beginPath(); c.arc(0, 0, r * 0.96, a1, a0); c.stroke();
    }
    c.font = '600 9px ui-monospace, monospace';
    for (let b = 0; b < 12; b++) {
      const a = (b / 12) * TAU - Math.PI * 0.5;
      const deg = b * 30;
      c.fillStyle = b % 3 === 0 ? accent : subtle;
      c.fillText(`${String(deg).padStart(3, '0')}°`, Math.cos(a) * (r + 14) - 10, Math.sin(a) * (r + 14) + 3);
      const diff = Math.abs((((sweep - a) % TAU) + TAU) % TAU);
      if (diff < 0.7) {
        const echo = 1 - diff / 0.7;
        c.fillStyle = `rgba(139, 233, 192, ${(echo * 0.9).toFixed(2)})`;
        c.beginPath(); c.arc(Math.cos(a) * r * 0.96, Math.sin(a) * r * 0.96, 3.6 + echo * 2.5, 0, TAU); c.fill();
      }
    }
    c.restore();
    return;
  }

  if (shell === 'synesthesia_ring') {
    const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.43;
    c.save();
    c.translate(cx, cy);
    const bars = 72;
    for (let i = 0; i < bars; i++) {
      const a = (i / bars) * TAU;
      const wave = 0.5 + 0.5 * Math.sin(a * 6 + elapsed * 2.4) * Math.cos(a * 3 - elapsed * 1.4);
      const len = 8 + wave * (22 + prog * 18);
      const hue = warm > 0.38 ? (32 + Math.sin(a * 2 + elapsed) * 28 + 260 * (1 - prog) * 0.25) : (188 + Math.sin(a * 3 + elapsed) * 36);
      c.strokeStyle = `hsla(${hue.toFixed(0)}, 88%, 72%, ${(0.35 + prog * 0.52).toFixed(2)})`;
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      c.lineTo(Math.cos(a) * (r + len), Math.sin(a) * (r + len));
      c.stroke();
    }
    c.strokeStyle = prog > 0.78 ? '#8be9c0' : accent;
    c.lineWidth = 1.6;
    c.beginPath(); c.arc(0, 0, r - 3, 0, TAU); c.stroke();
    c.restore();
    return;
  }

  if (shell === 'monolith_slit') {
    const pilW = Math.min(72, w * 0.068);
    c.save();
    for (const side of [-1, 1]) {
      const px = side < 0 ? 0 : w - pilW;
      const g = c.createLinearGradient(px, 0, px + pilW, 0);
      g.addColorStop(0, side < 0 ? 'rgba(9, 7, 10, 0.96)' : 'rgba(24, 16, 12, 0.78)');
      g.addColorStop(1, side < 0 ? 'rgba(24, 16, 12, 0.78)' : 'rgba(9, 7, 10, 0.96)');
      c.fillStyle = g;
      c.fillRect(px, 0, pilW, h);
      const slitX = side < 0 ? pilW - 14 : w - pilW + 14;
      c.strokeStyle = warm > 0.38 ? 'rgba(244, 174, 88, 0.85)' : 'rgba(136, 218, 255, 0.85)';
      c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(slitX, 54); c.lineTo(slitX, h - 54); c.stroke();
      const fillH = (h - 108) * (side < 0 ? warm : prog);
      c.strokeStyle = side < 0 ? accent : '#8be9c0';
      c.lineWidth = 4.2;
      c.beginPath(); c.moveTo(slitX, h - 54); c.lineTo(slitX, h - 54 - fillH); c.stroke();
    }
    for (let i = 0; i < 28; i++) {
      const mx = ((i * 197 + elapsed * (22 + (i % 5) * 7)) % w);
      const my = ((i * 89 + Math.sin(elapsed + i) * 26) % h + h) % h;
      if (mx > pilW * 1.4 && mx < w - pilW * 1.4 && my > 64 && my < h - 64) continue;
      c.fillStyle = warm > 0.38 ? 'rgba(255, 206, 128, 0.55)' : 'rgba(168, 232, 255, 0.55)';
      c.beginPath(); c.arc(mx, my, 1.4 + (i % 3) * 0.6, 0, TAU); c.fill();
    }
    c.font = '600 9.5px ui-monospace, monospace';
    c.fillStyle = accent;
    c.fillText(`${s.code} · MONOLITH APERTURE · LOCK ${Math.round(prog * 100)}%`, pilW + 14, h - 18);
    c.restore();
  }
}
