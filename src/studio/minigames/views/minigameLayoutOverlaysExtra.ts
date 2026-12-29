import type { ExtendedOverlayState } from './minigameLayoutOverlays';

const TAU = Math.PI * 2;
const ROMAN_HOURS = ['VI', 'VIII', 'X', 'XII', 'II', 'IV'] as const;
const DEG_MARKS = ['+60°', '+30°', '0°', '-30°', '-60°'] as const;
const LON_MARKS = ['60°W', '30°W', '0°', '30°E', '60°E'] as const;

type Rgb = readonly [number, number, number];

function mixRgba(c: Rgb, w: Rgb, t: number, a: number): string {
  return `rgba(${Math.round(c[0] + (w[0] - c[0]) * t)}, ${Math.round(c[1] + (w[1] - c[1]) * t)}, ${Math.round(c[2] + (w[2] - c[2]) * t)}, ${a.toFixed(3)})`;
}

function drawChronoJadeSundial(c: CanvasRenderingContext2D, s: ExtendedOverlayState): void {
  const { w, h, elapsed, warm, prog } = s;
  const jade = mixRgba([86, 204, 228], [40, 200, 140], warm, 0.90);
  const jadeSoft = mixRgba([86, 204, 228], [40, 200, 140], warm, 0.32);
  const gilt = mixRgba([202, 222, 238], [242, 184, 82], warm, 0.92);
  const giltSoft = mixRgba([202, 222, 238], [242, 184, 82], warm, 0.34);
  const mote = mixRgba([196, 232, 248], [250, 208, 114], warm, 0.78);

  const inset = Math.max(36, Math.min(76, w * 0.058)), cy = h * 0.5, r = Math.max(h * 0.86, 200);
  const span = Math.min(0.47, Math.asin(Math.min(0.92, (h * 0.39) / r)));
  const lx = inset + r, rx = w - inset - r;

  c.save();
  // Canted emerald-jade & gilt astrolabe-sundial arcs leaving >78% center unobstructed
  c.translate(w * 0.5, cy); c.rotate(-0.024); c.translate(-w * 0.5, -cy);

  const drawLimb = (cx: number, base: number, fillFrac: number, isRight: boolean) => {
    const a0 = base - span, a1 = base + span;
    c.strokeStyle = 'rgba(5, 18, 16, 0.36)'; c.lineWidth = 18; c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke();
    c.strokeStyle = giltSoft; c.lineWidth = 1.05; c.beginPath(); c.arc(cx, cy, r + 10, a0, a1); c.stroke();
    c.strokeStyle = jadeSoft; c.lineWidth = 2.0; c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke();
    c.strokeStyle = giltSoft; c.lineWidth = 0.85; c.beginPath(); c.arc(cx, cy, r - 8, a0, a1); c.stroke();

    c.strokeStyle = isRight ? jade : gilt; c.lineWidth = 3.2; c.lineCap = 'round';
    c.beginPath();
    if (isRight) c.arc(cx, cy, r, span - 2 * span * fillFrac, span);
    else c.arc(cx, cy, r, a0, a0 + 2 * span * fillFrac);
    c.stroke();
    c.lineCap = 'butt';

    const steps = isRight ? 16 : 20;
    c.font = '600 8.5px Georgia, "Times New Roman", serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 0; i <= steps; i++) {
      const ang = isRight ? -span + (i / steps) * span * 2 : (Math.PI + span) - (i / steps) * span * 2, major = i % 4 === 0;
      c.strokeStyle = major ? gilt : jadeSoft; c.lineWidth = major ? 1.4 : 0.85;
      c.beginPath();
      c.moveTo(cx + Math.cos(ang) * (r - (major ? 7 : 3)), cy + Math.sin(ang) * (r - (major ? 7 : 3)));
      c.lineTo(cx + Math.cos(ang) * (r + (major ? 12 : 6)), cy + Math.sin(ang) * (r + (major ? 12 : 6)));
      c.stroke();
      if (major) { c.fillStyle = gilt; c.fillText(isRight ? DEG_MARKS[i / 4] : ROMAN_HOURS[i / 4], cx + Math.cos(ang) * (r + 23), cy + Math.sin(ang) * (r + 23)); }
    }
  };

  drawLimb(lx, Math.PI, warm, false);
  drawLimb(rx, 0, prog, true);

  // Rotating gnomon pointer synced to s.prog along the right sundial arc
  const gAng = span - 2 * span * prog + Math.sin(elapsed * 1.3) * 0.004 * (1 - prog);
  c.save();
  c.translate(rx + Math.cos(gAng) * r, cy + Math.sin(gAng) * r);
  c.rotate(gAng);
  c.strokeStyle = jade; c.lineWidth = 1.25;
  c.beginPath(); c.moveTo(-14, 0); c.lineTo(20, 0); c.stroke();
  c.fillStyle = gilt;
  c.beginPath(); c.moveTo(-13, 0); c.lineTo(4, -5.5); c.lineTo(10, 0); c.lineTo(4, 5.5); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(8, 16, 14, 0.85)'; c.lineWidth = 1; c.stroke();
  c.fillStyle = '#f8fff8'; c.beginPath(); c.arc(2, 0, 2.1, 0, TAU); c.fill();
  c.restore();
  c.restore();

  // Reverse-entropy upward-drifting golden sand specks along left & right outer margins
  c.save();
  const band = Math.min(inset + 22, w * 0.10);
  for (let i = 0; i < 34; i++) {
    const my = h + 10 - ((i * 79.3 + elapsed * (15 + (i % 5) * 6)) % (h + 20));
    const sway = Math.sin(elapsed * 0.95 + i * 1.7) * 4.5;
    const lane = ((i * 41) % 100) / 100;
    const mx = i % 2 === 0 ? 8 + lane * band + sway : w - 8 - lane * band - sway;
    c.strokeStyle = giltSoft; c.lineWidth = 0.8;
    c.beginPath(); c.moveTo(mx, my); c.lineTo(mx, my + 5 + (i % 3) * 2.5); c.stroke();
    c.fillStyle = i % 4 === 0 ? jade : mote;
    c.beginPath(); c.arc(mx, my, 1.0 + (i % 3) * 0.5, 0, TAU); c.fill();
  }
  c.font = '600 9px ui-monospace, monospace'; c.fillStyle = gilt; c.textAlign = 'center';
  c.fillText(`${s.code} · CHRONOS SUNDIAL · H ${Math.round(s.warmth)}% · LOCK ${Math.round(prog * 100)}%`, w * 0.5, h - 13);
  c.restore();
}

function drawCelestialGoldFolio(c: CanvasRenderingContext2D, s: ExtendedOverlayState): void {
  const { w, h, elapsed, warm, prog } = s;
  const b = 18, inner = b + 6;
  const gold = mixRgba([196, 220, 240], [238, 198, 108], 0.30 + warm * 0.70, 0.92);
  const goldSoft = mixRgba([166, 202, 230], [238, 198, 108], 0.30 + warm * 0.70, 0.36);

  c.save();
  // 18px deep midnight vellum border + double hairline gilt engraving frame
  c.fillStyle = warm > 0.35 ? 'rgba(8, 11, 22, 0.93)' : 'rgba(6, 11, 22, 0.95)';
  c.beginPath(); c.rect(0, 0, w, h); c.rect(b, b, w - b * 2, h - b * 2); c.fill('evenodd');
  c.strokeStyle = gold; c.lineWidth = 1.25; c.strokeRect(b, b, w - b * 2, h - b * 2);
  c.strokeStyle = goldSoft; c.lineWidth = 0.8; c.strokeRect(inner, inner, w - inner * 2, h - inner * 2);

  // Illuminated gilt lock filament along the top inner frame
  const spanW = Math.max(0, w - inner * 2 - 48);
  c.strokeStyle = prog > 0.82 ? '#8be9c0' : gold; c.lineWidth = 1.8;
  c.beginPath(); c.moveTo(inner + 24, inner); c.lineTo(inner + 24 + spanW * prog, inner); c.stroke();

  // Subtle latitude/longitude coordinate ticks along top, bottom & side vellum margins
  const x0 = b + 36, x1 = w - b - 36, y0 = b + 36, y1 = h - b - 36;
  if (x1 > x0) {
    c.font = '500 7.5px ui-monospace, monospace'; c.textAlign = 'center';
    for (let i = 0; i <= 32; i++) {
      const x = x0 + ((x1 - x0) * i) / 32, major = i % 4 === 0, len = major ? 7.5 : 3.8;
      c.strokeStyle = major ? gold : goldSoft; c.lineWidth = major ? 1 : 0.7;
      c.beginPath(); c.moveTo(x, b); c.lineTo(x, b - len); c.moveTo(x, h - b); c.lineTo(x, h - b + len); c.stroke();
      if (i % 8 === 0) { c.fillStyle = gold; c.fillText(LON_MARKS[i / 8], x, 9.5); }
    }
  }
  if (y1 > y0) {
    for (let j = 0; j <= 16; j++) {
      const y = y0 + ((y1 - y0) * j) / 16, major = j % 4 === 0, len = major ? 7 : 3.5;
      c.strokeStyle = major ? gold : goldSoft; c.lineWidth = major ? 1 : 0.7;
      c.beginPath(); c.moveTo(b, y); c.lineTo(b - len, y); c.moveTo(w - b, y); c.lineTo(w - b + len, y); c.stroke();
    }
  }

  // Ornate four-corner astronomical compass-rose medallions (rotating gently with s.elapsed)
  const mr = 15.5;
  for (const [cx, cy, dir] of [[inner, inner, 1], [w - inner, inner, -1], [inner, h - inner, -1], [w - inner, h - inner, 1]] as const) {
    c.save(); c.translate(cx, cy);
    c.fillStyle = 'rgba(7, 10, 20, 0.96)'; c.beginPath(); c.arc(0, 0, mr, 0, TAU); c.fill();
    c.strokeStyle = gold; c.lineWidth = 1.15; c.beginPath(); c.arc(0, 0, mr, 0, TAU); c.stroke();
    c.strokeStyle = goldSoft; c.lineWidth = 0.7; c.beginPath(); c.arc(0, 0, mr - 3, 0, TAU); c.stroke();
    c.rotate(elapsed * 0.18 * dir);
    for (let k = 0; k < 4; k++) {
      c.rotate(Math.PI * 0.5);
      c.fillStyle = gold;
      c.beginPath(); c.moveTo(0, -(mr - 3.5)); c.lineTo(2.4, -2.4); c.lineTo(0, 0); c.lineTo(-2.4, -2.4); c.closePath(); c.fill();
      c.strokeStyle = goldSoft; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(mr * 0.44, -mr * 0.44); c.stroke();
    }
    c.fillStyle = '#fff5da'; c.beginPath(); c.arc(0, 0, 1.9, 0, TAU); c.fill();
    c.restore();
  }

  // Crisp cartouche title plate at bottom-left (s.code · s.title)
  const plateLabel = `${s.code} · ${s.title}`;
  c.font = '600 9.5px Georgia, "Times New Roman", serif';
  const pw = Math.min(w * 0.48, Math.max(142, c.measureText(plateLabel).width + 34));
  const ph = 22, px = inner + 22, py = h - inner - ph - 3, ch = 5;
  c.fillStyle = 'rgba(7, 11, 23, 0.93)';
  c.beginPath();
  c.moveTo(px + ch, py); c.lineTo(px + pw - ch, py); c.lineTo(px + pw, py + ch); c.lineTo(px + pw, py + ph - ch);
  c.lineTo(px + pw - ch, py + ph); c.lineTo(px + ch, py + ph); c.lineTo(px, py + ph - ch); c.lineTo(px, py + ch);
  c.closePath(); c.fill();
  c.strokeStyle = gold; c.lineWidth = 1.1; c.stroke();
  c.strokeStyle = goldSoft; c.lineWidth = 0.7; c.strokeRect(px + 4, py + 3, pw - 8, ph - 6);
  c.fillStyle = gold; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(plateLabel, px + pw * 0.5, py + ph * 0.5 + 0.5);
  c.restore();
}

/** Renders L18 Chronos Jade Sundial & L19 Illuminated Celestial Folio overlays. */
export function drawExtraShellOverlay(c: CanvasRenderingContext2D, s: ExtendedOverlayState): boolean {
  if (s.shell === 'chrono_jade_sundial') { drawChronoJadeSundial(c, s); return true; }
  if (s.shell === 'celestial_gold_folio') { drawCelestialGoldFolio(c, s); return true; }
  return false;
}
