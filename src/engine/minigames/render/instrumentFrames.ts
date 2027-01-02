const TAU = Math.PI * 2;

export type InstrumentFrame = 'brass_ocular' | 'blueprint_plate';

export function blueprintBounds(w: number, h: number) {
  const pad = Math.min(26, w * .035);
  return { left: pad, right: w - pad, top: pad + 38, bot: h - pad - 20 };
}

export function drawInstrumentFrame(
  c: CanvasRenderingContext2D, w: number, h: number, shell: InstrumentFrame,
  warm: number, prog: number, code: string,
): void {
  const accent = warm > 0.38 ? '#f4bd78' : '#94e4ff';
  const subtle = warm > 0.38 ? 'rgba(244, 189, 120, 0.34)' : 'rgba(148, 228, 255, 0.34)';
  if (shell === 'brass_ocular') {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = Math.min(w, h) * 0.42;

    c.save();
    c.fillStyle = 'rgba(2, 4, 9, 0.72)';
    c.beginPath();
    c.rect(0, 0, w, h);
    c.arc(cx, cy, r * 1.03, 0, TAU, true);
    c.fill('evenodd');

    c.translate(cx, cy);
    c.strokeStyle = subtle;
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(0, 0, r, 0, TAU);
    c.stroke();
    c.beginPath();
    c.arc(0, 0, r * 1.075, 0, TAU);
    c.stroke();

    for (let i = 0; i < 180; i++) {
      const a = (i / 180) * TAU;
      const major = i % 15 === 0;
      const mid = i % 5 === 0;
      const len = major ? 13 : mid ? 7.5 : 3.5;
      c.strokeStyle = major ? accent : subtle;
      c.lineWidth = major ? 1.4 : 0.8;
      c.beginPath();
      c.moveTo(Math.cos(a) * (r * 1.005), Math.sin(a) * (r * 1.005));
      c.lineTo(Math.cos(a) * (r * 1.005 + len), Math.sin(a) * (r * 1.005 + len));
      c.stroke();
    }

    c.strokeStyle = accent;
    c.lineWidth = 3.2;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(0, 0, r * 1.075, -Math.PI / 2, -Math.PI / 2 + TAU * prog);
    c.stroke();
    c.restore();
  } else if (shell === 'blueprint_plate') {
    const { left, right, top, bot } = blueprintBounds(w, h);
    c.save();
    c.strokeStyle = subtle;
    c.lineWidth = 1;
    c.strokeRect(left, top, right - left, bot - top);
    for (let i = 0; i <= 32; i++) {
      const x = left + ((right - left) * i) / 32;
      const tick = i % 4 === 0 ? 9 : 4;
      c.strokeStyle = i % 4 === 0 ? accent : subtle;
      c.beginPath();
      c.moveTo(x, top);
      c.lineTo(x, top + tick);
      c.moveTo(x, bot);
      c.lineTo(x, bot - tick);
      c.stroke();
    }
    for (let j = 0; j <= 16; j++) {
      const y = top + ((bot - top) * j) / 16;
      const tick = j % 4 === 0 ? 9 : 4;
      c.strokeStyle = j % 4 === 0 ? accent : subtle;
      c.beginPath();
      c.moveTo(left, y);
      c.lineTo(left + tick, y);
      c.moveTo(right, y);
      c.lineTo(right - tick, y);
      c.stroke();
    }
    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.fillStyle = accent;
    if (w > 600 && h > 450) c.fillText(`PLATE ${code} · PALOMAR ASTROMETRIC GRID · EPOCH +41,802 YR`, left + 10, bot - 8);
    c.restore();
  }
}

export const instrumentFrames = new Map<string, InstrumentFrame>([
  ['lens_focus', 'brass_ocular'],
  ['polarization_filter', 'brass_ocular'],
  ['constellation_recall', 'blueprint_plate'],
  ['blink_spotter', 'blueprint_plate'],
]);
