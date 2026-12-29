import type { MinigameLayoutShellId } from './minigameViewCatalog';
import { drawExtraShellOverlay } from './minigameLayoutOverlaysExtra';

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
    return;
  }

  if (shell === 'stereo_anaglyph') {
    // L10 · Vintage Palomar Stereo-Comparator Scope: live red/cyan stereo twin lenses + parallax vernier
    const pad = 22;
    c.save();
    // Subtle stereo red/cyan chromatic fringe at outer frame
    c.strokeStyle = 'rgba(255, 86, 118, 0.52)'; c.lineWidth = 1.6;
    c.strokeRect(pad - 3, pad + 36, w - pad * 2, h - pad * 2 - 56);
    c.strokeStyle = 'rgba(72, 232, 255, 0.58)'; c.lineWidth = 1.6;
    c.strokeRect(pad + 3, pad + 36, w - pad * 2, h - pad * 2 - 56);
    // Live stereoscopic twin thumbnail comparators in bottom-right corner
    const tw = 114, th = 72;
    const rx = w - tw * 2 - 36, ry = h - th - 48;
    const drawLens = (x: number, tint: string, label: string, shiftPx: number) => {
      c.fillStyle = 'rgba(4, 8, 16, 0.88)';
      c.fillRect(x - 3, ry - 16, tw + 6, th + 20);
      c.strokeStyle = tint; c.lineWidth = 1;
      c.strokeRect(x - 3, ry - 16, tw + 6, th + 20);
      c.font = '600 8.5px ui-monospace, monospace'; c.fillStyle = tint;
      c.fillText(label, x + 2, ry - 5);
      if (s.sourceCanvas && s.sourceCanvas.width > 0) {
        c.save();
        c.beginPath(); c.rect(x, ry, tw, th); c.clip();
        c.filter = shiftPx < 0 ? 'sepia(1) hue-rotate(-45deg) saturate(2.4)' : 'sepia(1) hue-rotate(145deg) saturate(2.2)';
        c.drawImage(s.sourceCanvas, x + shiftPx, ry, tw, th);
        c.filter = 'none';
        c.restore();
      }
    };
    drawLens(rx, '#ff6d88', 'L · EPOCH A', -4);
    drawLens(rx + tw + 10, '#6deaff', 'R · EPOCH B', 4);
    c.font = '600 9.5px ui-monospace, monospace'; c.fillStyle = accent;
    c.fillText(`STEREO-COMPARATOR · ${s.code} · ΔPARALLAX ${((1 - prog) * 14.2).toFixed(2)}″`, pad + 10, h - pad - 28);
    c.restore();
    return;
  }

  if (shell === 'rotary_console') {
    // L11 · Tactile Zeiss Brass Rotary Console: bottom instrument deck with 3 animated dials & VU meter
    const deckH = 74;
    const dy = h - deckH;
    c.save();
    const bg = c.createLinearGradient(0, dy, 0, h);
    bg.addColorStop(0, 'rgba(11, 17, 27, 0.94)');
    bg.addColorStop(1, 'rgba(4, 8, 14, 0.98)');
    c.fillStyle = bg;
    c.fillRect(0, dy, w, deckH);
    c.strokeStyle = accent; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(0, dy); c.lineTo(w, dy); c.stroke();

    const drawKnob = (kx: number, label: string, val01: number, color: string) => {
      const ky = dy + 35, kr = 20;
      c.strokeStyle = subtle; c.lineWidth = 1.4;
      c.beginPath(); c.arc(kx, ky, kr + 5, Math.PI * 0.75, Math.PI * 2.25); c.stroke();
      c.strokeStyle = color; c.lineWidth = 2.4;
      c.beginPath(); c.arc(kx, ky, kr + 5, Math.PI * 0.75, Math.PI * 0.75 + Math.PI * 1.5 * val01); c.stroke();
      const g = c.createRadialGradient(kx - 5, ky - 5, 2, kx, ky, kr);
      g.addColorStop(0, '#3a4658'); g.addColorStop(1, '#0c121b');
      c.fillStyle = g;
      c.beginPath(); c.arc(kx, ky, kr, 0, TAU); c.fill();
      c.strokeStyle = color; c.lineWidth = 1;
      c.beginPath(); c.arc(kx, ky, kr, 0, TAU); c.stroke();
      const ang = Math.PI * 0.75 + Math.PI * 1.5 * val01;
      c.strokeStyle = '#fff5e0'; c.lineWidth = 2;
      c.beginPath();
      c.moveTo(kx + Math.cos(ang) * 5, ky + Math.sin(ang) * 5);
      c.lineTo(kx + Math.cos(ang) * (kr - 2), ky + Math.sin(ang) * (kr - 2));
      c.stroke();
      c.font = '600 8.5px ui-monospace, monospace'; c.fillStyle = '#c4d8ec';
      c.textAlign = 'center';
      c.fillText(label, kx, dy + 67);
    };
    const leftX = Math.max(90, w * 0.16);
    drawKnob(leftX, `WARMTH ${Math.round(s.warmth)}%`, warm, accent);
    drawKnob(leftX + 86, `LOCK ${Math.round(prog * 100)}%`, prog, '#8be9c0');
    drawKnob(leftX + 172, `PHASE ${Math.round((0.5 + 0.5 * Math.sin(elapsed)) * 100)}%`, 0.5 + 0.5 * Math.sin(elapsed * 0.9), '#7ad4ff');
    c.textAlign = 'left';

    // Right-hand analog needle VU calibration gauge
    const gx = Math.min(w - 190, w * 0.76), gy = dy + 56, gr = 44;
    c.strokeStyle = subtle; c.lineWidth = 1.2;
    c.beginPath(); c.arc(gx, gy, gr, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    const needleAng = Math.PI * 1.15 + prog * Math.PI * 0.7;
    c.strokeStyle = prog > 0.8 ? '#8be9c0' : accent; c.lineWidth = 2;
    c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + Math.cos(needleAng) * (gr - 4), gy + Math.sin(needleAng) * (gr - 4)); c.stroke();
    c.font = '600 9px ui-monospace, monospace'; c.fillStyle = accent;
    c.fillText(`${s.code} · ANALOG DECK · PASS ${s.stageIndex}/${s.stageCount}`, gx + 54, dy + 40);
    c.restore();
    return;
  }

  if (shell === 'polar_radar') {
    // L12 · Polar Astrometric Radar Deck: slow-sweeping azimuth phosphor cone + 12 cardinal bearings
    const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.45;
    const sweep = (elapsed * 0.55) % TAU;
    c.save();
    c.translate(cx, cy);
    for (let k = 1; k <= 3; k++) {
      c.strokeStyle = subtle; c.lineWidth = 0.8;
      c.beginPath(); c.arc(0, 0, r * (0.72 + k * 0.1), 0, TAU); c.stroke();
    }
    // Translucent sweeping wedge along outer rim (never occludes center gameplay!)
    for (let i = 0; i < 18; i++) {
      const a0 = sweep - i * 0.032, a1 = a0 - 0.035;
      c.strokeStyle = warm > 0.38
        ? `rgba(244, 189, 120, ${((1 - i / 18) * 0.28).toFixed(3)})`
        : `rgba(116, 224, 255, ${((1 - i / 18) * 0.30).toFixed(3)})`;
      c.lineWidth = 24;
      c.beginPath(); c.arc(0, 0, r * 0.96, a1, a0); c.stroke();
    }
    // 12 bearing compass labels & pulsing phase echoes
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
    // L13 · Synesthetic Spectral Waveform Ring: 72-bar radial harmonic aura tightening to gold at lock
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
    // L14 · Brutalist Basalt Proscenium Aperture with vertical glowing solar calibration slits & dust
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
    // Floating amber spice / frost motes drifting across outer margins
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
    return;
  }

  if (shell === 'foil_blueprint') {
    // L15 · Dimensional Foil Reticle: iridescent geometric crease corners & stereographic coordinate arcs
    const m = 24;
    c.save();
    const irid = `hsla(${((elapsed * 28 + 195) % 360).toFixed(0)}, 86%, 72%, 0.64)`;
    c.strokeStyle = irid;
    c.lineWidth = 1.4;
    c.strokeRect(m, m + 34, w - m * 2, h - m * 2 - 52);
    // Corner dimensional fold triangles
    const sz = 44;
    const corners: [number, number, number, number][] = [
      [m, m + 34, 1, 1], [w - m, m + 34, -1, 1], [m, h - m - 18, 1, -1], [w - m, h - m - 18, -1, -1],
    ];
    for (const [cx, cy, dx, dy] of corners) {
      c.strokeStyle = accent; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(cx + dx * sz, cy); c.lineTo(cx, cy); c.lineTo(cx, cy + dy * sz); c.stroke();
      c.strokeStyle = irid; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(cx + dx * sz, cy); c.lineTo(cx, cy + dy * sz); c.stroke();
    }
    // Outer stereographic arc gauge
    const cx0 = w * 0.5, cy0 = h * 0.5, r = Math.min(w, h) * 0.46;
    c.strokeStyle = subtle; c.lineWidth = 0.85;
    c.setLineDash([4, 6]);
    c.beginPath(); c.arc(cx0, cy0, r, 0, TAU); c.stroke();
    c.setLineDash([]);
    c.strokeStyle = irid; c.lineWidth = 2.4;
    c.beginPath(); c.arc(cx0, cy0, r + 4, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * prog); c.stroke();
    c.font = '600 9.5px ui-monospace, monospace';
    c.fillStyle = '#a8e6ff';
    c.fillText(`2D-FOIL VECTOR METRIC · ${s.code} · PASS ${s.stageIndex}/${s.stageCount}`, m + 12, h - m - 26);
    c.restore();
    return;
  }

  if (shell === 'robed_vigil_shrine') {
    // L16 · Twin slender faceless hooded silhouettes flanking the optical viewport with crescent candlelight
    const rim = warm > 0.38 ? 'rgba(248, 194, 120,' : 'rgba(146, 214, 248,';
    const figH = Math.min(h * 0.56, 300);
    c.save();
    for (const side of [-1, 1] as const) {
      const sway = Math.sin(elapsed * 0.65 + side) * 4;
      const x = (side < 0 ? Math.max(58, w * 0.068) : w - Math.max(58, w * 0.068)) + sway;
      const baseY = h - 14;
      const topY = baseY - figH;
      const aura = c.createRadialGradient(x, topY + figH * 0.14, 4, x, topY + figH * 0.16, figH * 0.32);
      aura.addColorStop(0, `${rim} ${(0.28 + prog * 0.2).toFixed(2)})`);
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = aura;
      c.beginPath(); c.arc(x, topY + figH * 0.16, figH * 0.32, 0, TAU); c.fill();
      const bg = c.createLinearGradient(x, topY, x, baseY);
      bg.addColorStop(0, 'rgba(8, 10, 18, 0.88)');
      bg.addColorStop(0.75, 'rgba(8, 10, 18, 0.56)');
      bg.addColorStop(1, 'rgba(8, 10, 18, 0)');
      c.fillStyle = bg;
      c.beginPath();
      c.moveTo(x, topY);
      c.bezierCurveTo(x + figH * 0.06, topY + figH * 0.02, x + figH * 0.072, topY + figH * 0.12, x + figH * 0.055, topY + figH * 0.18);
      c.bezierCurveTo(x + figH * 0.14, topY + figH * 0.23, x + figH * 0.16, topY + figH * 0.52, x + figH * 0.18, baseY);
      c.lineTo(x - figH * 0.18, baseY);
      c.bezierCurveTo(x - figH * 0.16, topY + figH * 0.52, x - figH * 0.14, topY + figH * 0.23, x - figH * 0.055, topY + figH * 0.18);
      c.bezierCurveTo(x - figH * 0.072, topY + figH * 0.12, x - figH * 0.06, topY + figH * 0.02, x, topY);
      c.closePath();
      c.fill();
      c.strokeStyle = `${rim} ${(0.45 + prog * 0.38).toFixed(2)})`;
      c.lineWidth = 1.3;
      c.stroke();
      c.beginPath(); c.arc(x, topY + figH * 0.10, figH * 0.10, -Math.PI * 0.86, -Math.PI * 0.14); c.stroke();
    }
    c.font = '600 9.5px ui-monospace, monospace';
    c.fillStyle = accent;
    c.fillText(`${s.code} · VIGIL SHRINE · LOCK ${Math.round(prog * 100)}%`, 16, 48);
    c.restore();
    return;
  }

  if (shell === 'dune_brass_astrolabe') {
    // L17 · Singing Dune Brass Astrolabe: nested rotating bronze horizon rings & solar sighting hairlines
    const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.455;
    c.save();
    c.translate(cx, cy);
    const bronze = warm > 0.38 ? 'rgba(236, 162, 74, 0.72)' : 'rgba(148, 214, 248, 0.72)';
    c.strokeStyle = bronze; c.lineWidth = 1.4;
    c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
    c.strokeStyle = subtle; c.lineWidth = 0.8;
    c.beginPath(); c.arc(0, 0, r * 0.91, 0, TAU); c.stroke();
    // Slowly rotating engraved sighting dial ticks
    c.save();
    c.rotate(elapsed * 0.045);
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * TAU;
      const major = i % 6 === 0;
      c.strokeStyle = major ? bronze : subtle;
      c.lineWidth = major ? 1.5 : 0.75;
      c.beginPath();
      c.moveTo(Math.cos(a) * (r * (major ? 0.87 : 0.92)), Math.sin(a) * (r * (major ? 0.87 : 0.92)));
      c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      c.stroke();
    }
    c.restore();
    // Illuminated solar lock progress arc along top rim
    c.strokeStyle = prog > 0.8 ? '#8be9c0' : '#ffcf86';
    c.lineWidth = 2.6;
    c.beginPath(); c.arc(0, 0, r + 5, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * prog); c.stroke();
    c.restore();
    return;
  }

  drawExtraShellOverlay(c, s);
}
