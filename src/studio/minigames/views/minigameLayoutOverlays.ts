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
 * Renders extended live playable layout overlays (L5 Telemetry Arc, L6 Archival Plinth,
 * L7 Dream-Bleed Aperture, L8 Orbital Astrolabe Ring, L9 Dual-Band Split Monitor).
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
    c.font = '500 9.5px ui-monospace, monospace';
    c.fillStyle = accent; c.fillText(`H ${Math.round(s.warmth)}%`, -r - 36, -6);
    c.fillStyle = '#8be9c0'; c.fillText(`LOCK ${Math.round(prog * 100)}%`, r + 14, -6);
    c.restore();
    return;
  }

  if (shell === 'museum_plinth') {
    const m = 30;
    c.save();
    c.fillStyle = 'rgba(3, 5, 10, 0.78)';
    c.beginPath(); c.rect(0, 0, w, h); c.rect(m, m + 36, w - m * 2, h - m * 2 - 58); c.fill('evenodd');
    c.strokeStyle = accent; c.lineWidth = 1.2; c.strokeRect(m, m + 36, w - m * 2, h - m * 2 - 58);
    c.strokeStyle = subtle; c.lineWidth = 0.8; c.strokeRect(m + 5, m + 41, w - m * 2 - 10, h - m * 2 - 68);
    c.font = '600 10px ui-monospace, monospace'; c.fillStyle = accent;
    c.fillText(`${s.code} · ${s.title.toUpperCase()} · PASS ${s.stageIndex}/${s.stageCount}`, m + 4, h - m - 14);
    c.restore();
    return;
  }

  if (shell === 'dream_bleed') {
    const cx = w * 0.5, cy = h * 0.5, rad = Math.min(w, h) * 0.44;
    c.save();
    const grad = c.createRadialGradient(cx, cy, rad * 0.65, cx, cy, Math.max(w, h) * 0.62);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.68, warm > 0.38 ? 'rgba(138, 64, 196, 0.14)' : 'rgba(54, 146, 224, 0.16)');
    grad.addColorStop(1, warm > 0.38 ? 'rgba(244, 148, 84, 0.28)' : 'rgba(128, 226, 255, 0.26)');
    c.fillStyle = grad; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 3; k++) {
      c.strokeStyle = k === 0 ? (warm > 0.38 ? 'rgba(244, 189, 120, 0.42)' : 'rgba(142, 226, 255, 0.45)')
        : k === 1 ? 'rgba(176, 114, 255, 0.34)' : 'rgba(139, 233, 192, 0.28)';
      c.lineWidth = 1.6 - k * 0.35;
      c.beginPath();
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * TAU;
        const wave = Math.sin(a * (5 + k * 2) + elapsed * (0.7 + k * 0.35)) * (14 + k * 8) + Math.cos(a * 3 - elapsed * 0.5) * 9;
        const px = cx + Math.cos(a) * (w * 0.45 + wave), py = cy + Math.sin(a) * (h * 0.43 + wave * 0.72);
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath(); c.stroke();
    }
    c.restore();
    return;
  }

  if (shell === 'astrolabe_ring') {
    // L8 · Counter-rotating celestial brass astrolabe rings + eccentric ecliptic vernier
    const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.45;
    c.save();
    c.translate(cx, cy);
    // Outer rotating meridian ring
    c.save();
    c.rotate(elapsed * 0.045);
    c.strokeStyle = subtle; c.lineWidth = 1.3;
    c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
    c.beginPath(); c.arc(0, 0, r * 0.94, 0, TAU); c.stroke();
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * TAU;
      const major = i % 6 === 0;
      c.strokeStyle = major ? accent : subtle; c.lineWidth = major ? 1.5 : 0.75;
      c.beginPath();
      c.moveTo(Math.cos(a) * (r * 0.94), Math.sin(a) * (r * 0.94));
      c.lineTo(Math.cos(a) * (r + (major ? 10 : 4)), Math.sin(a) * (r + (major ? 10 : 4)));
      c.stroke();
    }
    c.restore();
    // Counter-rotating eccentric ecliptic rete ring
    c.save();
    c.rotate(-elapsed * 0.075);
    c.strokeStyle = warm > 0.38 ? 'rgba(139, 233, 192, 0.42)' : 'rgba(148, 228, 255, 0.48)';
    c.lineWidth = 1.2;
    c.beginPath(); c.ellipse(r * 0.06, -r * 0.04, r * 0.85, r * 0.81, 0.25, 0, TAU); c.stroke();
    // 4 jeweled astrolabe star-pointer pins
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * TAU + 0.4;
      const px = Math.cos(a) * r * 0.88, py = Math.sin(a) * r * 0.84;
      c.fillStyle = accent;
      c.beginPath(); c.arc(px, py, 3.2, 0, TAU); c.fill();
    }
    c.restore();
    // Alidade progress convergence arc
    c.strokeStyle = '#8be9c0'; c.lineWidth = 2.8;
    c.beginPath(); c.arc(0, 0, r * 1.035, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * prog); c.stroke();
    c.restore();
    return;
  }

  if (shell === 'dual_band_monitor') {
    // L9 · Live False-Color Thermal Twin Scope mirroring the active playable minigame canvas
    const mw = Math.min(236, w * 0.24), mh = Math.round(mw * 0.62);
    const mx = w - mw - 18, my = 58;
    c.save();
    c.fillStyle = 'rgba(4, 9, 17, 0.9)';
    c.fillRect(mx - 6, my - 22, mw + 12, mh + 42);
    c.strokeStyle = accent; c.lineWidth = 1.1;
    c.strokeRect(mx - 6, my - 22, mw + 12, mh + 42);
    c.font = '600 9px ui-monospace, monospace'; c.fillStyle = accent;
    c.fillText(`${s.code} · FALSE-COLOR IR TWIN`, mx, my - 8);
    c.fillStyle = '#8be9c0';
    c.fillText(`LOCK ${Math.round(prog * 100)}%`, mx + mw - 56, my - 8);

    // Mirror the live playable minigame canvas into the false-color bezel!
    c.save();
    c.beginPath(); c.rect(mx, my, mw, mh); c.clip();
    c.fillStyle = '#070414'; c.fillRect(mx, my, mw, mh);
    if (s.sourceCanvas && s.sourceCanvas.width > 0 && s.sourceCanvas.height > 0) {
      c.filter = 'hue-rotate(155deg) saturate(2.1) contrast(1.38) brightness(1.15)';
      c.drawImage(s.sourceCanvas, mx, my, mw, mh);
      c.filter = 'none';
    }
    // Subtle reticle crosshair & scan line over thermal mirror
    const scanY = my + ((elapsed * 32) % mh);
    c.strokeStyle = 'rgba(139, 233, 192, 0.35)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(mx, scanY); c.lineTo(mx + mw, scanY); c.stroke();
    c.strokeStyle = 'rgba(244, 189, 120, 0.28)';
    c.beginPath();
    c.moveTo(mx + mw * 0.5, my); c.lineTo(mx + mw * 0.5, my + mh);
    c.moveTo(mx, my + mh * 0.5); c.lineTo(mx + mw, my + mh * 0.5);
    c.stroke();
    c.restore();

    // Mini spectral lock bar underneath
    c.fillStyle = 'rgba(154, 214, 248, 0.14)';
    c.fillRect(mx, my + mh + 7, mw, 5);
    c.fillStyle = warm > 0.38 ? '#f4bd78' : '#8be9c0';
    c.fillRect(mx, my + mh + 7, mw * prog, 5);
    c.restore();
  }
}
