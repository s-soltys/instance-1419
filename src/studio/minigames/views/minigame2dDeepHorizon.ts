const TAU = Math.PI * 2;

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

/**
 * Dedicated bespoke 2D Lab visualizations (Choice D) for Group III (Deep-Sky Optics)
 * and Group IV (Horizon & Cosmic Survey) instruments.
 */
export function drawDeepAndHorizon2DPlate(id: string, ctx: Draw2DPlateCtx): boolean {
  const { c, cx, cy, R, t, u, v, lock, warm, accent, accentSoft, second, pointerX, pointerY } = ctx;

  switch (id) {
    case 'constellation_recall': {
      // Hevelius / Zeiss Astrolabe Rete Blueprint
      const rot = (u - 0.5) * Math.PI * 1.1;
      const decShift = (v - 0.5) * R * 0.34;
      c.strokeStyle = accentSoft;
      for (let k = 1; k <= 4; k++) {
        c.beginPath(); c.arc(cx, cy, (k / 4) * R * 1.06, 0, TAU); c.stroke();
      }
      // Off-center brass ecliptic ring
      c.save();
      c.translate(cx, cy);
      c.rotate(rot);
      c.strokeStyle = accent;
      c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, -R * 0.18 + decShift * 0.35, R * 0.72, 0, TAU); c.stroke();
      // Sidereal degree ticks on rete rim
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * TAU;
        const inner = i % 4 === 0 ? R * 0.96 : R * 1.01;
        c.strokeStyle = i % 4 === 0 ? accent : accentSoft;
        c.lineWidth = i % 4 === 0 ? 1.3 : 0.7;
        c.beginPath();
        c.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        c.lineTo(Math.cos(a) * R * 1.06, Math.sin(a) * R * 1.06);
        c.stroke();
      }
      // 7 primary asterism stars + triangulation blueprint mesh
      const pts: Array<[number, number, string]> = [
        [-0.58, -0.34, 'α'], [-0.18, -0.46, 'β'], [0.22, -0.22, 'γ'],
        [0.54, -0.40, 'δ'], [0.42, 0.24, 'ε'], [-0.08, 0.38, 'ζ'], [-0.48, 0.16, 'η'],
      ];
      c.strokeStyle = lock > 0.7 ? '#8be9c0' : second;
      c.lineWidth = 1.3 + lock * 1.2;
      c.beginPath();
      pts.forEach(([px, py], i) => {
        const x = px * R;
        const y = py * R + decShift * 0.25;
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      });
      c.closePath();
      c.stroke();
      // Internal geometric chords
      c.setLineDash([4, 4]);
      c.strokeStyle = accentSoft;
      c.beginPath();
      c.moveTo(pts[0][0] * R, pts[0][1] * R + decShift * 0.25);
      c.lineTo(pts[4][0] * R, pts[4][1] * R + decShift * 0.25);
      c.moveTo(pts[1][0] * R, pts[1][1] * R + decShift * 0.25);
      c.lineTo(pts[5][0] * R, pts[5][1] * R + decShift * 0.25);
      c.stroke();
      c.setLineDash([]);
      pts.forEach(([px, py, lbl], i) => {
        const x = px * R;
        const y = py * R + decShift * 0.25;
        c.fillStyle = i % 2 === 0 ? '#fff6e0' : accent;
        c.beginPath(); c.arc(x, y, 3.6 + lock * 1.8, 0, TAU); c.fill();
        c.font = '500 10px ui-monospace, monospace';
        c.fillStyle = second;
        c.fillText(lbl, x + 8, y - 6);
      });
      c.restore();
      return true;
    }

    case 'blink_spotter': {
      // Marey Stroboscopic Chronophotograph Plate
      const bw = R * 2.5;
      const bh = R * 1.48;
      c.strokeStyle = accentSoft;
      c.strokeRect(cx - bw * 0.5, cy - bh * 0.5, bw, bh);
      const curve = (v - 0.5) * 0.95;
      const cadence = 0.72 + u * 0.55;
      // Curved trajectory parabola + osculating vector tangents
      const ptAt = (s: number): [number, number] => [
        cx - R * 0.95 + s * R * 1.9,
        cy + R * 0.36 - s * R * 0.48 - Math.pow(s - 0.42, 2) * R * (0.55 + curve * 0.55),
      ];
      c.setLineDash([5, 4]);
      c.strokeStyle = second;
      c.lineWidth = 1.4;
      c.beginPath();
      for (let i = 0; i <= 60; i++) {
        const [x, y] = ptAt(i / 60);
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
      c.setLineDash([]);
      // 4 archival epochs + pulsing t+1 target
      const epochs = ['t−3', 't−2', 't−1', 't0', 't+1'];
      epochs.forEach((lbl, idx) => {
        const s = 0.1 + idx * 0.2 * cadence;
        const [x, y] = ptAt(Math.min(1, s));
        const isFuture = idx === 4;
        const blink = isFuture ? 0.55 + 0.45 * Math.sin(t * 4.5) : 0.35 + idx * 0.18;
        c.strokeStyle = isFuture ? '#8be9c0' : accent;
        c.lineWidth = isFuture ? 2.2 : 1.3;
        c.globalAlpha = blink;
        c.beginPath(); c.arc(x, y, isFuture ? 15 : 8 + idx * 1.2, 0, TAU); c.stroke();
        if (!isFuture) {
          c.fillStyle = '#fff5e0';
          c.beginPath(); c.arc(x, y, 3.2, 0, TAU); c.fill();
        }
        c.globalAlpha = 0.9;
        c.font = '500 10px ui-monospace, monospace';
        c.fillStyle = isFuture ? '#8be9c0' : accent;
        c.fillText(lbl, x - 9, y - 16);
      });
      c.globalAlpha = 1;
      return true;
    }

    case 'radio_triangulation': {
      // Polar Azimuth Compass Rose with Solid True Bearings vs Dashed Multipath Ghosts
      c.strokeStyle = accentSoft;
      for (let k = 1; k <= 4; k++) {
        c.beginPath(); c.arc(cx, cy, (k / 4) * R * 1.05, 0, TAU); c.stroke();
      }
      // 360° bearing ticks
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * TAU;
        const len = i % 6 === 0 ? 11 : 4.5;
        c.strokeStyle = i % 6 === 0 ? accent : accentSoft;
        c.beginPath();
        c.moveTo(cx + Math.cos(a) * R * 1.05, cy + Math.sin(a) * R * 1.05);
        c.lineTo(cx + Math.cos(a) * (R * 1.05 + len), cy + Math.sin(a) * (R * 1.05 + len));
        c.stroke();
      }
      const targetX = cx + Math.cos(0.7) * R * 0.28;
      const targetY = cy + Math.sin(0.7) * R * 0.24;
      const stations = [0.2, 1.8, 3.5, 5.0];
      stations.forEach((sa, idx) => {
        const sx = cx + Math.cos(sa) * R * 1.05;
        const sy = cy + Math.sin(sa) * R * 1.05;
        const err = (1 - lock) * 0.42 * (idx % 2 === 0 ? 1 : -1) + (u - 0.66) * 0.5;
        const baseAng = Math.atan2(targetY - sy, targetX - sx) + err;
        // Solid true signal lobe
        c.strokeStyle = lock > 0.72 ? '#8be9c0' : accent;
        c.lineWidth = 1.9;
        c.beginPath();
        c.moveTo(sx, sy);
        c.lineTo(sx + Math.cos(baseAng) * R * 1.7, sy + Math.sin(baseAng) * R * 1.7);
        c.stroke();
        // Dashed multipath ghost echo fading as null locks
        c.setLineDash([5, 5]);
        c.strokeStyle = `rgba(255, 118, 128, ${(0.12 + (1 - v) * 0.48).toFixed(2)})`;
        c.lineWidth = 1.1;
        c.beginPath();
        c.moveTo(sx, sy);
        c.lineTo(sx + Math.cos(baseAng + 0.34) * R * 1.5, sy + Math.sin(baseAng + 0.34) * R * 1.5);
        c.stroke();
        c.setLineDash([]);
        c.fillStyle = '#fff5e0';
        c.beginPath(); c.arc(sx, sy, 4.5, 0, TAU); c.fill();
      });
      // Convergent core
      c.strokeStyle = '#8be9c0';
      c.lineWidth = 2;
      c.beginPath(); c.arc(targetX, targetY, 8 + Math.sin(t * 4) * 2.5, 0, TAU); c.stroke();
      return true;
    }

    case 'coronagraph_mask': {
      // High-Contrast X-Ray Lyot Mask Negative + Glowing Volumetric Corona Wash
      const glare = Math.max(0.28, 1.05 - lock * 0.62);
      const corWash = c.createRadialGradient(cx, cy, R * 0.14, cx, cy, R * 1.15);
      corWash.addColorStop(0, warm > 0.38 ? `rgba(255, 224, 156, ${(glare * 0.68).toFixed(3)})` : `rgba(154, 228, 255, ${(glare * 0.68).toFixed(3)})`);
      corWash.addColorStop(0.42, warm > 0.38 ? `rgba(230, 138, 62, ${(glare * 0.28).toFixed(3)})` : `rgba(68, 148, 226, ${(glare * 0.28).toFixed(3)})`);
      corWash.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = corWash;
      c.beginPath(); c.arc(cx, cy, R * 1.15, 0, TAU); c.fill();
      for (let k = 1; k <= 7; k++) {
        c.strokeStyle = warm > 0.38
          ? `rgba(255, 212, 146, ${(glare * (0.62 - k * 0.06)).toFixed(3)})`
          : `rgba(156, 224, 255, ${(glare * (0.62 - k * 0.06)).toFixed(3)})`;
        c.lineWidth = k === 1 ? 3 : 1.3;
        c.beginPath(); c.arc(cx, cy, k * R * 0.16, 0, TAU); c.stroke();
      }
      // Spider-vane diffraction spikes
      c.strokeStyle = `rgba(255, 240, 210, ${(glare * 0.55).toFixed(3)})`;
      c.lineWidth = 1.2;
      for (let s = 0; s < 4; s++) {
        const a = s * (Math.PI / 2) + Math.PI / 4;
        c.beginPath();
        c.moveTo(cx - Math.cos(a) * R * 1.15, cy - Math.sin(a) * R * 1.15);
        c.lineTo(cx + Math.cos(a) * R * 1.15, cy + Math.sin(a) * R * 1.15);
        c.stroke();
      }
      // Movable obsidian Lyot occulter disk
      const mx = cx + (u - 0.66) * R * 0.75 + pointerX * 18;
      const my = cy + (v - 0.52) * R * 0.55 + pointerY * 14;
      c.fillStyle = '#03050a';
      c.strokeStyle = accent;
      c.lineWidth = 2;
      c.beginPath(); c.arc(mx, my, R * 0.24, 0, TAU); c.fill(); c.stroke();
      // Faint exoplanet companions revealed once star glare is masked
      const planets = [
        { a: t * 0.25 + 0.6, d: R * 0.54, name: 'FOM-b' },
        { a: t * 0.16 + 2.8, d: R * 0.76, name: 'FOM-c' },
        { a: t * 0.11 + 4.7, d: R * 0.94, name: 'BELT-1' },
      ];
      planets.forEach((p) => {
        const px = cx + Math.cos(p.a) * p.d;
        const py = cy + Math.sin(p.a) * p.d;
        c.globalAlpha = 0.1 + lock * 0.9;
        c.fillStyle = '#8be9c0';
        c.beginPath(); c.arc(px, py, 3.6 + lock * 1.5, 0, TAU); c.fill();
        c.strokeStyle = '#8be9c0';
        c.lineWidth = 1;
        c.beginPath(); c.arc(px, py, 10, 0, TAU); c.stroke();
        c.font = '500 9.5px ui-monospace, monospace';
        c.fillText(p.name, px + 13, py + 3);
      });
      c.globalAlpha = 1;
      return true;
    }

    case 'exposure_stacker': {
      // Silver-Halide Amber Developing Tray + 4 Sub-Frame Rejection Strips
      const trayW = R * 1.68;
      const trayH = R * 1.28;
      const tx = cx + R * 0.26 - trayW * 0.5;
      const ty = cy - trayH * 0.5;
      // Safelight tray glow
      const trayGrad = c.createRadialGradient(tx + trayW * 0.5, ty + trayH * 0.5, 16, tx + trayW * 0.5, ty + trayH * 0.5, trayW * 0.65);
      trayGrad.addColorStop(0, warm > 0.38 ? 'rgba(180, 96, 36, 0.26)' : 'rgba(64, 148, 212, 0.22)');
      trayGrad.addColorStop(1, 'rgba(10, 6, 4, 0.85)');
      c.fillStyle = trayGrad;
      c.strokeStyle = accent;
      c.lineWidth = 1.6;
      c.fillRect(tx, ty, trayW, trayH);
      c.strokeRect(tx, ty, trayW, trayH);
      // Emerging deep-field spiral galaxy in developing bath
    const gcx = tx + trayW * 0.5, gcy = ty + trayH * 0.5;
      for (let arm = 0; arm < 2; arm++) {
        c.strokeStyle = arm === 0 ? accent : second; c.globalAlpha = 0.2 + u * 0.72; c.lineWidth = 2.2; c.beginPath();
        for (let i = 0; i <= 50; i++) {
          const f = i / 50, a = arm * Math.PI + f * 3.8 + t * 0.08, r = f * R * 0.48;
          const x = gcx + Math.cos(a) * r, y = gcy + Math.sin(a) * r * 0.68;
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      // Liquid developer wave ripples
      c.globalAlpha = 0.26;
      c.strokeStyle = '#ffd29a';
      c.lineWidth = 1;
      for (let r = 0; r < 4; r++) {
        const yy = ty + 24 + r * (trayH / 4) + Math.sin(t * 1.4 + r) * 5;
        c.beginPath();
        c.moveTo(tx + 8, yy);
        c.quadraticCurveTo(gcx, yy + Math.cos(t + r) * 8, tx + trayW - 8, yy);
        c.stroke();
      }
      c.globalAlpha = 1;
      // 4 sub-frame strips on left; frame 3 has red cosmic ray rejected by sigma clip v
      const stripX = tx - R * 0.72;
      for (let f = 0; f < 4; f++) {
        const sy = ty + f * (trayH * 0.255);
        const sh = trayH * 0.21;
        const bad = f === 2;
        const rejected = bad && v > 0.46;
        c.strokeStyle = rejected ? '#ff707c' : bad ? '#ffae64' : accentSoft;
        c.lineWidth = rejected ? 1.8 : 1;
        c.strokeRect(stripX, sy, R * 0.56, sh);
        if (bad) {
          c.strokeStyle = rejected ? 'rgba(255, 96, 108, 0.35)' : '#ff606c';
          c.lineWidth = 2;
          c.beginPath();
          c.moveTo(stripX + 8, sy + sh - 5);
          c.lineTo(stripX + R * 0.56 - 8, sy + 5);
          c.stroke();
        }
        c.font = '500 9.5px ui-monospace, monospace';
        c.fillStyle = rejected ? '#ff8b94' : accent;
        c.fillText(rejected ? `SUB-0${f + 1} REJECT` : `SUB-0${f + 1} STACK`, stripX + 6, sy + 14);
      }
      return true;
    }

    case 'cepheid_ladder': {
      // Live Beating Cepheid Supergiant Star (Left) + Clinical Astronomical ECG Pulse Strip (Right)
      const period = 0.2 + u * 0.36;
      const reddening = (1 - v) * 0.35;
      const beatPh = ((t * 0.06) % period) / period;
      const beat = beatPh < 0.22 ? beatPh / 0.22 : Math.exp(-(beatPh - 0.22) * 3.2);
      const starX = cx - R * 1.02;
      const starRad = R * (0.24 + beat * 0.14);
      const starG = c.createRadialGradient(starX, cy, 4, starX, cy, starRad * 1.9);
      starG.addColorStop(0, '#fff9e6');
      starG.addColorStop(0.45, accent);
      starG.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = starG;
      c.beginPath(); c.arc(starX, cy, starRad * 1.9, 0, TAU); c.fill();
      c.strokeStyle = accentSoft;
      c.beginPath(); c.arc(starX, cy, R * 0.44, 0, TAU); c.stroke();

      const sw = R * 1.78;
      const sh = R * 1.18;
      const sx = cx - R * 0.38;
      const sy = cy - sh * 0.5;
      c.strokeStyle = accentSoft;
      c.strokeRect(sx, sy, sw, sh);
      c.strokeStyle = accent;
      c.lineWidth = 2.2;
      c.beginPath();
      for (let i = 0; i <= 150; i++) {
        const f = i / 150;
        const ph = ((f + t * 0.06) % period) / period;
        const pulse = ph < 0.22 ? ph / 0.22 : Math.exp(-(ph - 0.22) * 3.2);
        const x = sx + f * sw;
        const y = sy + sh * 0.68 - pulse * sh * 0.44;
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      c.setLineDash([4, 4]);
      c.strokeStyle = second;
      c.lineWidth = 1.4;
      c.beginPath();
      for (let i = 0; i <= 150; i++) {
        const f = i / 150;
        const ph = ((f + t * 0.06) % period) / period;
        const pulse = ph < 0.22 ? ph / 0.22 : Math.exp(-(ph - 0.22) * 3.2);
        const x = sx + f * sw;
        const y = sy + sh * (0.76 + reddening * 0.14) - pulse * sh * (0.36 - reddening * 0.15);
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      c.setLineDash([]);
      c.font = '500 10px ui-monospace, monospace';
      c.fillStyle = accent;
      c.fillText(`LEAVITT LAW · P = ${(3.4 + u * 28).toFixed(1)}d · D = ${(7.2 + lock * 0.4).toFixed(2)} Mpc`, sx + 12, sy + 18);
      return true;
    }

    case 'supernova_echoes': {
      // Iso-Time Parabolic Ripple Tank Plate Rewinding to Detonation t = 0
      const rewind = Math.max(0.06, 1.05 - u * 0.96);
      const sheetOff = (v - 0.5) * R * 0.45;
      // 3 paraboloidal dust echo rings collapsing inward as rewind -> 0
      for (let s = 0; s < 3; s++) {
        const rad = R * (0.28 + s * 0.26) * rewind;
        const ex = cx + (s - 1) * sheetOff * 0.35;
        const ey = cy + (s - 1) * 14;
        c.strokeStyle = s === 1 ? accent : second;
        c.lineWidth = s === 1 ? 2.4 : 1.4;
        c.globalAlpha = 0.45 + lock * 0.5;
        c.beginPath(); c.ellipse(ex, ey, rad, rad * 0.86, 0.2 * s, 0, TAU); c.stroke();
        // Parabolic tangent chord
        c.setLineDash([3, 5]);
        c.beginPath();
        c.moveTo(cx - R * 1.1, ey + rad * 0.6);
        c.quadraticCurveTo(ex, ey - rad * 1.1, cx + R * 1.1, ey + rad * 0.6);
        c.stroke();
        c.setLineDash([]);
      }
      // Blazing detonation point brightening as rewind approaches 0
      const flash = Math.max(0, 1 - rewind);
      c.globalAlpha = 1;
      const glow = c.createRadialGradient(cx, cy, 2, cx, cy, 24 + flash * 58);
      glow.addColorStop(0, '#ffffff');
      glow.addColorStop(0.35, accent);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = glow;
      c.beginPath(); c.arc(cx, cy, 24 + flash * 58, 0, TAU); c.fill();
      return true;
    }

    case 'horizon_seam_stitcher': {
      // Palomar Anaglyph Glass-Plate Stereoscope (Cyan + Amber -> Pure White at Seam Lock!)
      const dx = (u - 0.66) * R * 0.9;
      const dy = (v - 0.52) * R * 0.52;
      const rot = (v - 0.52) * 0.35;
      const knots: Array<[number, number, number]> = [
        [-0.55, -0.32, 9], [-0.14, 0.22, 13], [0.28, -0.26, 11], [0.58, 0.28, 8], [0.05, -0.04, 15],
      ];
      // Vertical 93-BLY closure seam line
      c.setLineDash([6, 4]);
      c.strokeStyle = lock > 0.78 ? '#ffffff' : accentSoft;
      c.lineWidth = lock > 0.78 ? 2 : 1.1;
      c.beginPath(); c.moveTo(cx, cy - R * 0.95); c.lineTo(cx, cy + R * 0.95); c.stroke();
      c.setLineDash([]);

      const drawPlate = (ox: number, oy: number, angle: number, col: string) => {
        c.save();
        c.translate(cx + ox, cy + oy);
        c.rotate(angle);
        c.strokeStyle = col;
        c.lineWidth = 1.4;
        c.strokeRect(-R * 0.92, -R * 0.62, R * 1.84, R * 1.24);
        knots.forEach(([kx, ky, kr]) => {
          c.beginPath();
          c.ellipse(kx * R, ky * R, kr * 1.35, kr * 0.72, 0.4, 0, TAU);
          c.stroke();
          c.fillStyle = col;
          c.beginPath(); c.arc(kx * R, ky * R, 2.5, 0, TAU); c.fill();
        });
        c.restore();
      };
      c.globalCompositeOperation = 'lighter';
      drawPlate(-dx * 0.5, -dy * 0.5, -rot * 0.5, '#5ad6ff');
      drawPlate(dx * 0.5, dy * 0.5, rot * 0.5, '#ffb45a');
      c.globalCompositeOperation = 'source-over';
      return true;
    }

    case 'parallax_depth': {
      // Chronograph Orbital Loop Plotter (Figure-8 Parallax Loops vs Straight Rogue Star)
      const phase = u * TAU + t * 0.7;
      const depthFocus = v;
      // Engraved coordinate cross
      c.strokeStyle = accentSoft;
      c.beginPath();
      c.moveTo(cx - R * 1.15, cy); c.lineTo(cx + R * 1.15, cy);
      c.moveTo(cx, cy - R * 0.85); c.lineTo(cx, cy + R * 0.85);
      c.stroke();
      // 4 depth-coded stars tracing figure-8 parallax ellipses
      const strata = [
        { x: -0.62, y: -0.34, amp: 0.24, label: '12 pc' },
        { x: 0.48, y: -0.28, amp: 0.16, label: '28 pc' },
        { x: -0.36, y: 0.36, amp: 0.10, label: '64 pc' },
        { x: 0.54, y: 0.34, amp: 0.05, label: '180 pc' },
      ];
      strata.forEach((st, idx) => {
        const sx = cx + st.x * R;
        const sy = cy + st.y * R;
        const rx = st.amp * R * (0.7 + depthFocus * 0.6);
        const ry = rx * 0.46;
        c.strokeStyle = idx === 0 ? accent : second;
        c.lineWidth = idx === 0 ? 1.8 : 1.1;
        c.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * TAU;
          const lx = sx + Math.cos(a) * rx;
          const ly = sy + Math.sin(a * 2) * ry * 0.65;
          if (i === 0) c.moveTo(lx, ly);
          else c.lineTo(lx, ly);
        }
        c.stroke();
        const px = sx + Math.cos(phase) * rx;
        const py = sy + Math.sin(phase * 2) * ry * 0.65;
        c.fillStyle = '#fff5e0';
        c.beginPath(); c.arc(px, py, 3.8, 0, TAU); c.fill();
        c.font = '500 9.5px ui-monospace, monospace';
        c.fillStyle = accent;
        c.fillText(st.label, sx + rx + 6, sy + 3);
      });
      // Straight dashed crimson rogue proper-motion star track
      c.setLineDash([5, 4]);
      c.strokeStyle = '#ff7280';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(cx - R * 0.85, cy + R * 0.58);
      c.lineTo(cx + R * 0.88, cy - R * 0.46);
      c.stroke();
      c.setLineDash([]);
      const rf = (u + t * 0.08) % 1;
      const rxp = cx - R * 0.85 + rf * R * 1.73;
      const ryp = cy + R * 0.58 - rf * R * 1.04;
      c.fillStyle = '#ff7280';
      c.beginPath(); c.arc(rxp, ryp, 4.5, 0, TAU); c.fill();
      return true;
    }

    default:
      return false;
  }
}
