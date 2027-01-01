export interface Draw2DPlateCtx {
  c: CanvasRenderingContext2D;
  w: number;
  h: number;
  cx: number;
  cy: number;
  R: number;
  t: number;
  u: number;
  v: number;
  lock: number;
  warm: number;
  accent: string;
  accentSoft: string;
  second: string;
  pointerX: number;
  pointerY: number;
}

const TAU = Math.PI * 2;

/**
 * Museum-grade bespoke 2D Lab visualizations (Choice D) for Group I (Wave, Spectrum & Interferometry),
 * Group II (Gravity, Orbits & Relativity), and the 120-degree Tri-Split Multi-Band Loupe.
 */
export function drawWaveAndGravity2DPlate(id: string, ctx: Draw2DPlateCtx): boolean {
  const { c, cx, cy, R, t, u, v, lock, accent, accentSoft, second } = ctx;

  switch (id) {
    case 'wave_shaper': {
      // Chladni Harmonic Nodal Plate with engraved brass azimuth bezel + resonant node halo
      const n = 2 + u * 5;
      const m = 1 + v * 5;
      c.strokeStyle = accent;
      c.lineWidth = 1.6;
      c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.stroke();
      c.strokeStyle = accentSoft;
      c.lineWidth = 1;
      c.beginPath(); c.arc(cx, cy, R * 1.09, 0, TAU); c.stroke();
      for (let k = 0; k < 72; k++) {
        const a = (k / 72) * TAU;
        const len = k % 6 === 0 ? 9 : 4;
        c.strokeStyle = k % 6 === 0 ? accent : accentSoft;
        c.beginPath();
        c.moveTo(cx + Math.cos(a) * R * 1.02, cy + Math.sin(a) * R * 1.02);
        c.lineTo(cx + Math.cos(a) * (R * 1.02 + len), cy + Math.sin(a) * (R * 1.02 + len));
        c.stroke();
      }
      for (let i = 0; i < 2800; i++) {
        const a = (i * 2.39996) % TAU;
        const rad = Math.sqrt(i / 2800) * R * 0.96;
        const px = (Math.cos(a) * rad) / R;
        const py = (Math.sin(a) * rad) / R;
        const val = Math.cos(n * Math.PI * px) * Math.cos(m * Math.PI * py)
          - Math.cos(m * Math.PI * px) * Math.cos(n * Math.PI * py);
        const nodal = Math.exp(-Math.abs(val) * (4.2 + lock * 9.5));
        if (nodal < 0.22) continue;
        c.fillStyle = nodal > 0.65 ? '#fff3d6' : nodal > 0.44 ? accent : second;
        c.globalAlpha = Math.min(1, nodal * 1.15);
        c.fillRect(cx + px * R - 1.4, cy + py * R - 1.4, 2.9, 2.9);
      }
      c.globalAlpha = 1;
      return true;
    }

    case 'michelson_fringe': {
      // Copperplate Moiré Interference Plate + White-Light Coherence Envelope Inset
      const off = (u - 0.66) * R * 0.55;
      const offY = (v - 0.52) * R * 0.45;
      for (let i = 1; i <= 28; i++) {
        const rad = (i / 28) * R * 1.12;
        c.strokeStyle = accent;
        c.globalAlpha = 0.32 + 0.48 * lock;
        c.lineWidth = 1.25;
        c.beginPath(); c.arc(cx - off, cy - offY, rad, 0, TAU); c.stroke();
        c.strokeStyle = second;
        c.beginPath(); c.arc(cx + off, cy + offY, rad, 0, TAU); c.stroke();
      }
      // Central white-light constructive fringe core when locked
      c.globalAlpha = 1;
      if (lock > 0.45) {
        const g = c.createRadialGradient(cx, cy, 2, cx, cy, R * 0.32 * lock);
        g.addColorStop(0, 'rgba(255,252,238,0.82)');
        g.addColorStop(0.45, 'rgba(244,189,120,0.34)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g;
        c.beginPath(); c.arc(cx, cy, R * 0.32 * lock, 0, TAU); c.fill();
      }
      return true;
    }

    case 'polarization_filter': {
      // Photoelastic Soap-Film Stress Map draining to velvet-black starlight
      const clear = Math.pow(Math.cos((u - 0.66) * Math.PI), 2);
      c.strokeStyle = accentSoft;
      c.lineWidth = 1.4;
      c.beginPath(); c.arc(cx, cy, R * 1.08, 0, TAU); c.stroke();
      // Rotating Nicol analyzer polarization axis line
      const pa = u * Math.PI;
      c.strokeStyle = accent;
      c.setLineDash([6, 4]);
      c.beginPath();
      c.moveTo(cx - Math.cos(pa) * R * 1.12, cy - Math.sin(pa) * R * 1.12);
      c.lineTo(cx + Math.cos(pa) * R * 1.12, cy + Math.sin(pa) * R * 1.12);
      c.stroke();
      c.setLineDash([]);
      for (let i = 0; i < 20; i++) {
        const rad = R * (0.14 + i * 0.048);
        const alpha = Math.max(0.18, (1 - clear) * 0.65);
        c.strokeStyle = `hsla(${(i * 26 + v * 220 + t * 20) % 360}, 86%, 66%, ${alpha.toFixed(3)})`;
        c.lineWidth = 5.5;
        c.beginPath();
        c.ellipse(cx, cy, rad, rad * (0.62 + 0.28 * Math.sin(i * 0.5 + t)), pa, 0, TAU);
        c.stroke();
      }
      // 7 crisp hidden star beacons emerging through extinguished glare
      for (let s = 0; s < 7; s++) {
        const a = s * 0.92 + 0.35;
        const sx = cx + Math.cos(a) * R * (0.28 + (s % 3) * 0.24);
        const sy = cy + Math.sin(a) * R * (0.32 + ((s + 1) % 2) * 0.26);
        const glow = c.createRadialGradient(sx, sy, 1, sx, sy, 16);
        glow.addColorStop(0, `rgba(255,248,225,${(0.15 + clear * 0.85).toFixed(2)})`);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = glow;
        c.beginPath(); c.arc(sx, sy, 16, 0, TAU); c.fill();
      }
      return true;
    }

    default:
      return false;
  }
}
