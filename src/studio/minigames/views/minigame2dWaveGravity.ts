import type { Draw2DPlateCtx } from './minigame2dDeepHorizon';

const TAU = Math.PI * 2;

/**
 * Museum-grade bespoke 2D Lab visualizations (Choice D) for Group I (Wave, Spectrum & Interferometry),
 * Group II (Gravity, Orbits & Relativity), and the 120-degree Tri-Split Multi-Band Loupe.
 */
export function drawWaveAndGravity2DPlate(id: string, ctx: Draw2DPlateCtx): boolean {
  const { c, cx, cy, R, t, u, v, lock, warm, accent, accentSoft, second } = ctx;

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

    case 'light_dispersion': {
      // Victorian Brass Slit Spectrograph + Fresnel Glass Prism + 7-Band Dispersion Fan + Photometric Curve
      const slitX = cx - R * 1.25;
      c.strokeStyle = accent;
      c.lineWidth = 3;
      c.beginPath(); c.moveTo(slitX, cy - R * 0.55); c.lineTo(slitX, cy - 10); c.stroke();
      c.beginPath(); c.moveTo(slitX, cy + 10); c.lineTo(slitX, cy + R * 0.55); c.stroke();
      // Collimated incoming beam
      const inGrad = c.createLinearGradient(slitX - 40, cy, cx - R * 0.14, cy);
      inGrad.addColorStop(0, 'rgba(255,244,218,0.15)');
      inGrad.addColorStop(1, 'rgba(255,248,230,0.95)');
      c.strokeStyle = inGrad;
      c.lineWidth = 5;
      c.beginPath(); c.moveTo(slitX - 30, cy); c.lineTo(cx - R * 0.12, cy); c.stroke();
      // Cut crystal triangular prism
      const tilt = (u - 0.5) * 0.68;
      c.save();
      c.translate(cx - R * 0.08, cy);
      c.rotate(tilt);
      c.fillStyle = 'rgba(130, 198, 255, 0.16)';
      c.strokeStyle = '#e8f5ff';
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(0, -R * 0.38); c.lineTo(R * 0.36, R * 0.28); c.lineTo(-R * 0.36, R * 0.28); c.closePath();
      c.fill(); c.stroke();
      c.restore();
      // 7 volumetric spectral beams hitting calibrated detector arc on right
      const bands = [
        { col: '#8d5cff', nm: '380nm' }, { col: '#3b8aff', nm: '450nm' }, { col: '#34e0d8', nm: '500nm' },
        { col: '#6ce87a', nm: '540nm' }, { col: '#ffd25a', nm: '590nm' }, { col: '#ff7e3a', nm: '640nm' },
        { col: '#ff4252', nm: '710nm' },
      ];
      const arcR = R * 1.32;
      c.strokeStyle = accentSoft;
      c.lineWidth = 1.2;
      c.beginPath(); c.arc(cx, cy, arcR, -0.75, 0.75); c.stroke();
      bands.forEach((b, i) => {
        const ang = (i - 3) * (0.065 + v * 0.085) + tilt * 0.85;
        const ex = cx + Math.cos(ang) * arcR;
        const ey = cy + Math.sin(ang) * arcR;
        const grad = c.createLinearGradient(cx + R * 0.08, cy, ex, ey);
        grad.addColorStop(0, b.col);
        grad.addColorStop(1, 'rgba(0,0,0,0.08)');
        c.strokeStyle = grad;
        c.lineWidth = 11;
        c.globalAlpha = 0.68;
        c.beginPath(); c.moveTo(cx + R * 0.08, cy); c.lineTo(ex, ey); c.stroke();
        c.globalAlpha = 0.92;
        c.fillStyle = b.col;
        c.beginPath(); c.arc(ex, ey, 3.2, 0, TAU); c.fill();
        c.font = '500 9px ui-monospace, monospace';
        c.fillText(b.nm, ex + 8, ey + 3);
      });
      c.globalAlpha = 1;
      return true;
    }

    case 'spectral_prism': {
      // Alchemy Polar Ring Spectroscope with Fraunhofer Absorption Notches
      const rings = [
        { r: R * 0.36, col: '#78b8ff', label: 'He-II 468.6nm' },
        { r: R * 0.58, col: '#52e8b4', label: 'O-III 500.7nm' },
        { r: R * 0.80, col: '#ff6472', label: 'H-α 656.3nm' },
        { r: R * 1.02, col: '#ffc966', label: 'S-II 671.6nm' },
      ];
      c.strokeStyle = accentSoft;
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * TAU;
        c.beginPath();
        c.moveTo(cx + Math.cos(a) * R * 0.24, cy + Math.sin(a) * R * 0.24);
        c.lineTo(cx + Math.cos(a) * R * 1.12, cy + Math.sin(a) * R * 1.12);
        c.stroke();
      }
      rings.forEach((rg, idx) => {
        const act = Math.abs(u - (idx + 0.5) / 4) < 0.38 ? 0.95 : 0.36;
        c.strokeStyle = rg.col;
        c.globalAlpha = act;
        c.lineWidth = 4 + lock * 3.5;
        const start = v * TAU + idx * 0.35;
        c.beginPath(); c.arc(cx, cy, rg.r, start, start + TAU * (0.64 + 0.3 * lock)); c.stroke();
        // Fraunhofer absorption ticks
        c.globalAlpha = 0.9;
        c.font = '500 10px ui-monospace, monospace';
        c.fillStyle = rg.col;
        c.fillText(rg.label, cx + rg.r + 10, cy + (idx - 1.5) * 16);
      });
      // Luminous ionized core
      const core = c.createRadialGradient(cx, cy, 2, cx, cy, R * 0.26);
      core.addColorStop(0, '#ffffff');
      core.addColorStop(0.45, second);
      core.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalAlpha = 1;
      c.fillStyle = core;
      c.beginPath(); c.arc(cx, cy, R * 0.26, 0, TAU); c.fill();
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

    case 'lens_focus': {
      // Astrometric Caustic Iso-Contour Map + Golden Einstein Bokeh + Tangential Shear Whiskers
      const lensGlow = c.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 0.95);
      lensGlow.addColorStop(0, warm > 0.38 ? 'rgba(244,189,120,0.22)' : 'rgba(116,216,255,0.22)');
      lensGlow.addColorStop(0.55, 'rgba(139,233,192,0.08)');
      lensGlow.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = lensGlow;
      c.beginPath(); c.arc(cx, cy, R * 0.95, 0, TAU); c.fill();
      for (let k = 1; k <= 8; k++) {
        const rad = (k / 8) * R * 1.12;
        c.strokeStyle = k === 4 ? '#fff3d6' : k % 2 === 0 ? accent : second;
        c.globalAlpha = 0.28 + lock * 0.62;
        c.lineWidth = k === 4 ? 2.6 : 1.1;
        c.beginPath();
        for (let a = 0; a <= TAU + 0.05; a += 0.07) {
          const shear = (1 - lock) * 32 * Math.cos(2 * a + u * TAU);
          const rr = rad + shear;
          const px = cx + Math.cos(a) * rr;
          const py = cy + Math.sin(a) * rr;
          if (a === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.stroke();
      }
      // Tangential gravitational-shear vector whiskers around the critical curve
      c.globalAlpha = 0.78;
      c.strokeStyle = accent;
      c.lineWidth = 1.2;
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * TAU;
        const rr = R * 0.78;
        const bx = cx + Math.cos(a) * rr;
        const by = cy + Math.sin(a) * rr;
        const tang = a + Math.PI * 0.5 + (1 - lock) * 0.55 * Math.sin(a * 2 + u * TAU);
        c.beginPath();
        c.moveTo(bx - Math.cos(tang) * 10, by - Math.sin(tang) * 10);
        c.lineTo(bx + Math.cos(tang) * 10, by + Math.sin(tang) * 10);
        c.stroke();
      }
      c.globalAlpha = 1;
      return true;
    }

    case 'gravity_slingshot': {
      // Brass Astrolabe Orrery Plotter with Animated Probe Comet & Gravity Equipotential Shaded Well
      const well = c.createRadialGradient(cx, cy, 8, cx, cy, R * 1.05);
      well.addColorStop(0, warm > 0.38 ? 'rgba(244,175,92,0.34)' : 'rgba(116,216,255,0.32)');
      well.addColorStop(0.5, 'rgba(72,118,196,0.10)');
      well.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = well;
      c.beginPath(); c.arc(cx, cy, R * 1.05, 0, TAU); c.fill();
      c.strokeStyle = accentSoft;
      for (let k = 1; k <= 5; k++) { c.beginPath(); c.arc(cx, cy, (k / 5) * R, 0, TAU); c.stroke(); }
      c.fillStyle = '#fff3d6';
      c.beginPath(); c.arc(cx, cy, 13, 0, TAU); c.fill();
      const ptAt = (f: number): [number, number] => [
        cx - R * 1.25 + f * R * 2.5,
        cy + (u - 0.5) * R * 0.85 - Math.exp(-Math.pow((f - 0.5) * 3.1, 2)) * (R * (0.88 - v * 0.62)),
      ];
      c.strokeStyle = lock > 0.7 ? '#8be9c0' : accent;
      c.lineWidth = 2.4;
      c.beginPath();
      for (let i = 0; i <= 84; i++) {
        const [x, y] = ptAt(i / 84);
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      // Animated glowing ballistic probe gliding along trajectory
      const pf = (t * 0.24) % 1;
      const [px, py] = ptAt(pf);
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(px, py, 5, 0, TAU); c.fill();
      c.strokeStyle = '#8be9c0';
      c.lineWidth = 2.6;
      c.beginPath(); c.arc(cx + R * 1.08, cy - R * 0.14, 18, 0, TAU); c.stroke();
      return true;
    }

    case 'exoplanet_transit': {
      // Live Limb-Darkened Host Star + Silhouetted Transiting Exoplanet ABOVE Strip-Chart Drum!
      const starY = cy - R * 0.66;
      const starR = R * 0.34;
      const sGrad = c.createRadialGradient(cx - 8, starY - 8, 4, cx, starY, starR);
      sGrad.addColorStop(0, '#fff7de');
      sGrad.addColorStop(0.65, warm > 0.38 ? '#f2a44c' : '#7ec8ff');
      sGrad.addColorStop(1, warm > 0.38 ? '#8c3416' : '#1b4a78');
      c.fillStyle = sGrad;
      c.beginPath(); c.arc(cx, starY, starR, 0, TAU); c.fill();

      const period = 0.22 + u * 0.34;
      const depth = 0.18 + v * 0.52;
      const orbitPh = ((t * 0.22) % 1);
      const px = cx + (orbitPh - 0.5) * R * 2.1;
      const pRad = 6 + v * 12;
      c.fillStyle = '#04060d';
      c.strokeStyle = second;
      c.lineWidth = 1.4;
      c.beginPath(); c.arc(px, starY + 4, pRad, 0, TAU); c.fill(); c.stroke();

      // Strip-chart drum recorder below
      const boxW = R * 2.6;
      const boxH = R * 0.88;
      const bx = cx - boxW * 0.5;
      const by = cy + R * 0.02;
      c.strokeStyle = accentSoft;
      c.strokeRect(bx, by, boxW, boxH);
      c.strokeStyle = accent;
      c.lineWidth = 2.2;
      c.beginPath();
      for (let i = 0; i <= 180; i++) {
        const f = i / 180;
        const phase = ((f + t * 0.04) % period) / period;
        const dip = Math.abs(phase - 0.5) < 0.12 ? depth * Math.cos(((phase - 0.5) / 0.12) * Math.PI * 0.5) : 0;
        const x = bx + f * boxW;
        const y = by + boxH * 0.22 + dip * boxH * 0.62;
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      return true;
    }

    case 'binary_mass_scale': {
      // Real Roche Figure-8 Lagrange Equipotential Contours + Apothecary Fulcrum Beam
      const q = 0.35 + v * 0.55;
      const s1x = cx - R * 0.44 * (1 - q * 0.45);
      const s2x = cx + R * 0.44 * (0.55 + q * 0.45);
      // Draw crisp Roche figure-8 equipotential rings
      for (let k = 0; k < 5; k++) {
        c.strokeStyle = k === 2 ? second : accentSoft;
        c.lineWidth = k === 2 ? 1.5 : 0.9;
        const rx1 = R * (0.28 + k * 0.12);
        const rx2 = R * (0.22 + k * 0.11);
        c.beginPath(); c.ellipse(s1x, cy, rx1, rx1 * 0.78, 0, 0, TAU); c.stroke();
        c.beginPath(); c.ellipse(s2x, cy, rx2, rx2 * 0.78, 0, 0, TAU); c.stroke();
      }
      // L1, L4, L5 Lagrange markers
      const lagPts: Array<[number, number, string]> = [
        [(s1x + s2x) * 0.5, cy, 'L1'], [cx, cy - R * 0.72, 'L4'], [cx, cy + R * 0.72, 'L5'],
      ];
      c.font = '500 9.5px ui-monospace, monospace';
      lagPts.forEach(([lx, ly, lbl]) => {
        c.strokeStyle = '#8be9c0';
        c.beginPath(); c.arc(lx, ly, 4.5, 0, TAU); c.stroke();
        c.fillStyle = '#8be9c0';
        c.fillText(lbl, lx + 8, ly + 3);
      });
      // Balancing brass apothecary fulcrum beam
      const tilt = (u - v) * 0.42;
      c.save();
      c.translate(cx, cy);
      c.rotate(tilt);
      c.strokeStyle = accent;
      c.lineWidth = 3;
      c.beginPath(); c.moveTo(-R * 0.95, 0); c.lineTo(R * 0.95, 0); c.stroke();
      c.fillStyle = accent;
      c.beginPath(); c.arc(-R * (0.35 + u * 0.45), 0, 14 + v * 10, 0, TAU); c.fill();
      c.fillStyle = second;
      c.beginPath(); c.arc(R * (0.35 + (1 - u) * 0.45), 0, 20 - v * 9, 0, TAU); c.fill();
      c.restore();
      c.strokeStyle = '#fff3d6';
      c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(cx, cy + 8); c.lineTo(cx - 16, cy + 42); c.lineTo(cx + 16, cy + 42); c.closePath(); c.stroke();
      return true;
    }

    case 'einstein_cross': {
      // Live 4-Knot Blinking Einstein Cross Inset (Left) + 4 Synchronized Photometric Film Strips (Right)
      const icx = cx - R * 0.98;
      c.strokeStyle = accentSoft;
      c.beginPath(); c.arc(icx, cy, R * 0.48, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(244,189,120,0.22)';
      c.beginPath(); c.arc(icx, cy, R * 0.14, 0, TAU); c.fill();
      const delays = [0, 0.18, 0.34, 0.54];
      const knotAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
      const labels = ['IMG A · 0.0d', 'IMG B · +11.4d', 'IMG C · +18.7d', 'IMG D · +31.2d'];
      labels.forEach((lbl, idx) => {
        const shift = idx === 0 ? 0 : (u - 0.66) * 0.4 + delays[idx] * (1 - lock);
        const livePulse = Math.exp(-Math.pow((((-shift - t * 0.08) * 3) % 1 + 1) % 1 - 0.5, 2) * 38);
        // Blinking knot on Einstein Cross inset
        const kx = icx + Math.cos(knotAngles[idx]) * R * 0.38;
        const ky = cy + Math.sin(knotAngles[idx]) * R * 0.38;
        c.fillStyle = idx === 0 ? accent : second;
        c.beginPath(); c.arc(kx, ky, 4.5 + livePulse * 7.5, 0, TAU); c.fill();
        // Film strip on right
        const y0 = cy - R * 0.78 + idx * (R * 0.52);
        const left = cx - R * 0.28;
        const sw = R * 1.65;
        c.strokeStyle = accentSoft;
        c.strokeRect(left, y0 - 20, sw, 40);
        c.fillStyle = accent;
        c.font = '500 9.5px ui-monospace, monospace';
        c.fillText(lbl, left + 8, y0 - 6);
        c.strokeStyle = idx === 0 ? accent : second;
        c.lineWidth = 1.8;
        c.beginPath();
        for (let i = 0; i <= 90; i++) {
          const f = i / 90;
          const p = f - shift - t * 0.05;
          const pulse = Math.exp(-Math.pow(((p * 3) % 1 + 1) % 1 - 0.5, 2) * 48);
          const x = left + f * sw;
          const y = y0 + 11 - pulse * 22;
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      });
      return true;
    }

    case 'pulsar_echo': {
      // Radar Persistence Phosphor Scope + Glitch Recovery Spikes
      c.strokeStyle = accentSoft;
      for (let k = 1; k <= 4; k++) { c.beginPath(); c.arc(cx, cy, (k / 4) * R, 0, TAU); c.stroke(); }
      const sweep = (t * (1.2 + v * 1.6) + u * TAU) % TAU;
      for (let a = 0; a < 28; a++) {
        const ang = sweep - a * 0.045;
        c.strokeStyle = warm > 0.38 ? `rgba(244,189,120,${(1 - a / 28) * 0.52})` : `rgba(116,238,210,${(1 - a / 28) * 0.56})`;
        c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R); c.stroke();
      }
      c.fillStyle = '#8be9c0';
      c.beginPath(); c.arc(cx + Math.cos(1.1) * R * 0.78, cy + Math.sin(1.1) * R * 0.78, 8.5, 0, TAU); c.fill();
      return true;
    }

    case 'multiband_loupe': {
      // 120-Degree Tri-Split Multi-Band Loupe revealing DISTINCT Optical Dust / IR Protostars / X-Ray Jet!
      const rad = R * (0.84 + v * 0.24);
      const rot = u * TAU;
      const bands = [
        { bg: 'rgba(84, 126, 212, 0.26)', title: 'OPTICAL 550nm · DUST' },
        { bg: 'rgba(235, 134, 62, 0.26)', title: 'NEAR-IR 2.1µm · PROTOSTARS' },
        { bg: 'rgba(82, 224, 198, 0.24)', title: 'X-RAY 4 keV · JET CORE' },
      ];
      bands.forEach((b, i) => {
        const a0 = rot + (i * TAU) / 3;
        const a1 = a0 + TAU / 3;
        c.save();
        c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, rad, a0, a1); c.closePath();
        c.fillStyle = b.bg;
        c.fill();
        c.clip();
        if (i === 0) {
          // Optical wispy dust clouds
          for (let d = 0; d < 6; d++) {
            c.fillStyle = 'rgba(145, 186, 255, 0.24)';
            c.beginPath(); c.arc(cx + Math.cos(d * 1.1) * rad * 0.45, cy + Math.sin(d * 1.1) * rad * 0.45, rad * 0.28, 0, TAU); c.fill();
          }
        } else if (i === 1) {
          // Infrared infant protostar cluster
          for (let s = 0; s < 14; s++) {
            const sx = cx + Math.cos(s * 2.1) * rad * (0.2 + (s % 4) * 0.17);
            const sy = cy + Math.sin(s * 2.1) * rad * (0.2 + (s % 3) * 0.2);
            c.fillStyle = '#ffd27a';
            c.beginPath(); c.arc(sx, sy, 3.5 + (s % 3), 0, TAU); c.fill();
          }
        } else {
          // X-ray relativistic jet core
          c.strokeStyle = '#98ffe6';
          c.lineWidth = 5;
          c.beginPath(); c.moveTo(cx - rad * 0.7, cy - rad * 0.45); c.lineTo(cx + rad * 0.7, cy + rad * 0.45); c.stroke();
          c.fillStyle = '#ffffff';
          c.beginPath(); c.arc(cx, cy, 12, 0, TAU); c.fill();
        }
        c.restore();
        c.strokeStyle = accent;
        c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, rad, a0, a1); c.closePath(); c.stroke();
        const mid = (a0 + a1) * 0.5;
        c.fillStyle = '#fff6e4';
        c.font = '600 9.5px ui-monospace, monospace';
        c.textAlign = 'center';
        c.fillText(b.title, cx + Math.cos(mid) * rad * 0.62, cy + Math.sin(mid) * rad * 0.62);
      });
      c.textAlign = 'left';
      return true;
    }

    default:
      return false;
  }
}
