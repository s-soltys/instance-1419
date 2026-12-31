const TAU = Math.PI * 2;

export const PHYSICS_LAWS_BY_ID: Record<string, string> = {
  wave_shaper: 'CHLADNI NODAL LAW · cos(nπx)cos(mπy) − cos(mπx)cos(nπy) = 0',
  light_dispersion: 'CAUCHY DISPERSION · n(λ) = A + B / λ²',
  spectral_prism: 'DOPPLER REDSHIFT · 1 + z = λ_obs / λ_emit',
  michelson_fringe: 'INTERFEROMETRIC PATH · ΔL = m · λ / 2',
  polarization_filter: 'MALUS EXTINCTION · I(θ) = I₀ · cos²(θ)',
  lens_focus: 'EINSTEIN RADIUS · θ_E = √(4GM / c² · D_LS / (D_L D_S))',
  gravity_slingshot: 'VIS-VIVA EQUATION · v² = μ (2/r − 1/a)',
  exoplanet_transit: 'TRANSIT DEPTH · ΔF / F ≈ (R_p / R_★)²',
  binary_mass_scale: 'BARYCENTER BALANCE · M₁ r₁ = M₂ r₂',
  einstein_cross: 'REFSDAL TIME DELAY · Δt = (1 + z_L) / c · D_Δt · Δφ',
  pulsar_echo: 'DIPOLE SPIN-DOWN · P · Ṗ = 8π² B² R⁶ / (3 I c³)',
  constellation_recall: 'CELESTIAL ASTROMETRY · cos θ = sin δ₁ sin δ₂ + cos δ₁ cos δ₂ cos Δα',
  blink_spotter: 'PROPER MOTION · μ² = (μα cos δ)² + μδ²',
  radio_triangulation: 'VLBI FRINGE PHASE · Φ = (2π / λ) · B⃗ · ŝ',
  coronagraph_mask: 'LYOT AIRY NULL · I(θ) = I₀ [2 J₁(x) / x]²',
  exposure_stacker: 'PHOTON STACK SNR · SNR_N = √N · SNR₁ (σ-clipped)',
  cepheid_ladder: 'LEAVITT PERIOD-LUMINOSITY · M_V = −2.81 log₁₀(P) − 1.43',
  supernova_echoes: 'PARABOLIC LIGHT ECHO · ρ² = 2 c t · z + (c t)²',
  horizon_seam_stitcher: '93-BLY ENCLOSURE PARITY · Ψ(r⃗, t) ≡ Ψ(−r⃗, t + Δτ)',
  multiband_loupe: 'WIEN THERMAL BANDS · λ_max · T = 2.898 × 10⁻³ m·K',
  parallax_depth: 'TRIGONOMETRIC PARALLAX · d (pc) = 1 / p (arcsec)',
};

/**
 * Draws deep-field archival star dust, crisp scientific plate corner fiducials,
 * the live astrophysics law readout, and an interactive 2.1x circular Zeiss magnifying loupe
 * following the user's pointer across any Choice D 2D Scientific Lab plate.
 */
export function drawPlateStarfieldBackdrop(
  c: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  warm: number
): void {
  c.save();
  for (let i = 0; i < 64; i++) {
    const sx = ((i * 197.3 + 41) % 1000) / 1000 * w;
    const sy = ((i * 353.7 + 89) % 1000) / 1000 * h;
    const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * (0.9 + (i % 5) * 0.35) + i * 2.1));
    c.fillStyle = i % 3 === 0
      ? (warm > 0.38 ? `rgba(255, 224, 178, ${tw.toFixed(2)})` : `rgba(182, 232, 255, ${tw.toFixed(2)})`)
      : `rgba(210, 228, 255, ${(tw * 0.72).toFixed(2)})`;
    const r = i % 7 === 0 ? 1.7 : 1.05;
    c.beginPath();
    c.arc(sx, sy, r, 0, TAU);
    c.fill();
  }
  c.restore();
}

export function drawPlateFormulaAndLoupe(
  c: CanvasRenderingContext2D,
  sourceCanvas: HTMLCanvasElement,
  dpr: number,
  w: number,
  h: number,
  minigameId: string,
  pointerX: number,
  pointerY: number,
  pointerInside: boolean,
  t: number,
  accent: string,
  second: string,
  lock: number
): void {
  // Subtle archival formula footer just above the bottom slider bar
  const law = PHYSICS_LAWS_BY_ID[minigameId] ?? 'ZEISS OPTICAL PLATE';
  c.save();
  c.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
  c.fillStyle = 'rgba(186, 214, 240, 0.72)';
  c.fillText(law, 24, h - 84);
  c.fillStyle = lock > 0.78 ? '#8be9c0' : accent;
  c.fillText(`CALIBRATION LOCK ${Math.round(lock * 100)}%`, 24, h - 68);
  c.restore();

  // Interactive 2.1x Zeiss glass magnifying loupe when hovering the plate (desktop/active pointer)
  if (!pointerInside || w < 640) return;
  const lx = (pointerX * 0.5 + 0.5) * w;
  const ly = (pointerY * 0.5 + 0.5) * h;
  const rad = 74;
  const zoom = 2.05;

  c.save();
  c.beginPath();
  c.arc(lx, ly, rad, 0, TAU);
  c.clip();

  // Draw zoomed copy of the already-rendered 2D plate inside the circular optical glass lens
  const srcW = (rad * 2 / zoom) * dpr;
  const srcH = (rad * 2 / zoom) * dpr;
  const srcX = Math.max(0, Math.min(sourceCanvas.width - srcW, lx * dpr - srcW * 0.5));
  const srcY = Math.max(0, Math.min(sourceCanvas.height - srcH, ly * dpr - srcH * 0.5));
  c.drawImage(sourceCanvas, srcX, srcY, srcW, srcH, lx - rad, ly - rad, rad * 2, rad * 2);

  // Subtle MgF2 optical glass coating rim glow inside lens
  const sheen = c.createRadialGradient(lx - rad * 0.28, ly - rad * 0.28, 6, lx, ly, rad);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
  sheen.addColorStop(0.78, 'rgba(130, 210, 255, 0.04)');
  sheen.addColorStop(1, 'rgba(142, 226, 255, 0.24)');
  c.fillStyle = sheen;
  c.fillRect(lx - rad, ly - rad, rad * 2, rad * 2);

  // Delicate center optical reticle hairlines inside loupe
  c.strokeStyle = 'rgba(244, 189, 120, 0.45)';
  c.lineWidth = 0.85;
  c.beginPath();
  c.moveTo(lx - 14, ly); c.lineTo(lx - 4, ly);
  c.moveTo(lx + 4, ly); c.lineTo(lx + 14, ly);
  c.moveTo(lx, ly - 14); c.lineTo(lx, ly - 4);
  c.moveTo(lx, ly + 4); c.lineTo(lx, ly + 14);
  c.stroke();
  c.restore();

  // Machined engraved Zeiss brass bezel + rotating 36 ticks around loupe
  c.save();
  c.strokeStyle = accent;
  c.lineWidth = 1.8;
  c.beginPath(); c.arc(lx, ly, rad, 0, TAU); c.stroke();
  c.strokeStyle = second;
  c.lineWidth = 0.8;
  c.beginPath(); c.arc(lx, ly, rad + 6, 0, TAU); c.stroke();
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * TAU + t * 0.14;
    const len = i % 9 === 0 ? 7 : 3.5;
    c.strokeStyle = i % 9 === 0 ? accent : 'rgba(154, 218, 250, 0.55)';
    c.beginPath();
    c.moveTo(lx + Math.cos(a) * (rad + 1), ly + Math.sin(a) * (rad + 1));
    c.lineTo(lx + Math.cos(a) * (rad + 1 + len), ly + Math.sin(a) * (rad + 1 + len));
    c.stroke();
  }
  c.restore();
}
