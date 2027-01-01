export type MinigameViewChoice = '0' | 'hybrid' | 'a' | 'b' | 'c' | 'd';

export type MinigameLayoutShellId =
  | 'fullbleed'
  | 'brass_ocular'
  | 'blueprint_plate'
  | 'telemetry_arc'
  | 'polar_radar'
  | 'synesthesia_ring'
  | 'monolith_slit';

export type MinigameOpticalGradeId =
  | 'zeiss'
  | 'cyanotype'
  | 'infrared'
  | 'prism_chromatic'
  | 'oneiric_dream'
  | 'chagall_gouache'
  | 'spice_mirage';

export interface MinigameOpticalGradeSpec {
  id: MinigameOpticalGradeId;
  label: string;
  shortDesc: string;
}

export const MINIGAME_OPTICAL_GRADES: readonly MinigameOpticalGradeSpec[] = [
  { id: 'zeiss', label: '✦ Zeiss Optical Glass', shortDesc: 'Anamorphic highlight flare, filmic clarity & subtle optical micro-grain.' },
  { id: 'cyanotype', label: '✦ Prussian Cyanotype', shortDesc: 'Real-time GPU Sobel ink blueprint lines over textured Prussian drafting paper.' },
  { id: 'infrared', label: '✦ JWST Thermal IR', shortDesc: 'Spitzer/Webb blackbody false-color colormap: indigo, crimson, solar gold & pearl.' },
  { id: 'prism_chromatic', label: '✦ 6-Band Cauchy Prism', shortDesc: 'Physical 6-wavelength radial dispersion splitting starlight across every facet.' },
  { id: 'oneiric_dream', label: '✦ Oneiric Dream Haze', shortDesc: 'Breathing organic silk drift & amethyst-gold dream aura bridging optics and sleep.' },
  { id: 'chagall_gouache', label: '✦ Chagall Cobalt Gouache', shortDesc: 'Velvet ultramarine impasto brushstrokes & luminous cadmium-gold starlight echoing the dream paintings.' },
  { id: 'spice_mirage', label: '✦ Desert Spice Mirage', shortDesc: 'Warm amber thermal convection heat-shimmer, velvety sandstone bronze grading & sparkling suspended spice motes.' },
];

export interface MinigameLayoutShellSpec {
  id: MinigameLayoutShellId;
  badge: string;
  label: string;
  shortDesc: string;
}

export interface MinigameChoiceSpec {
  key: MinigameViewChoice;
  badge: string;
  dimension: '2D LIVE' | '2D LAYOUT' | '3D WEBGL' | '2D LAB';
  name: string;
  summary: string;
  recommendedShell?: MinigameLayoutShellId;
  liveVariantMode?: 'live_v1' | 'live_v2' | 'live_v3';
}

export interface MinigameHybridSpec {
  badge: string;
  name: string;
  summary: string;
  recommendedShell?: MinigameLayoutShellId;
}

export interface MinigameViewCatalogEntry {
  id: string;
  code: string;
  title: string;
  group: 'wave_spectrum' | 'gravity_orbits' | 'deep_sky_optics' | 'horizon_survey';
  hybrid?: MinigameHybridSpec;
  choices: readonly MinigameChoiceSpec[];
  /** Effects unassigned from this game and pre-parked in the Freeform Visual Vault. */
  vaultConcepts?: readonly MinigameChoiceSpec[];
}

export const MINIGAME_LAYOUT_SHELLS: readonly MinigameLayoutShellSpec[] = [
  {
    id: 'fullbleed',
    badge: 'L0',
    label: 'Full-Bleed Zeiss',
    shortDesc: 'Current borderless sky-first reticle with floating top/bottom whisper HUD.',
  },
  {
    id: 'brass_ocular',
    badge: 'L2',
    label: 'Brass Ocular Eyepiece',
    shortDesc: 'Circular machined 180-tick refractor eyepiece framing the live optics with illuminated perimeter pass-lock arc.',
  },
  {
    id: 'blueprint_plate',
    badge: 'L3',
    label: 'Darkroom Plate Grid',
    shortDesc: 'Palomar glass photographic plate border with astrometric RA/Dec rulers, vernier ticks & corner film notches.',
  },
  {
    id: 'telemetry_arc',
    badge: 'L5',
    label: 'Curved Telemetry Arc',
    shortDesc: 'Twin curved brass-and-cyan cockpit arcs flanking the live viewport with Warmth/Clarity on left and Pass Lock on right.',
  },
  {
    id: 'polar_radar',
    badge: 'L12',
    label: 'Polar Astrometric Radar',
    shortDesc: 'Slow-sweeping amber-and-teal radial azimuth phase scanner with 12 bearing callouts and pulsing harmonic echoes.',
  },
  {
    id: 'synesthesia_ring',
    badge: 'L13',
    label: 'Synesthetic Aurora Ring',
    shortDesc: 'Living 72-bar harmonic spectrum & dream-aurora crown breathing around live optics and crystallizing at lock.',
  },
  {
    id: 'monolith_slit',
    badge: 'L14',
    label: 'Monolith Basalt Aperture',
    shortDesc: 'Brutalist dark basalt proscenium pillars with glowing bronze solar calibration slits & drifting amber spice motes.',
  },
];

export const OPTICAL_ALCHEMY_PRESETS: ReadonlyArray<{
  label: string;
  gradeA: MinigameOpticalGradeId;
  gradeB: MinigameOpticalGradeId;
  blend: number;
}> = [
  { label: '⚗ Alchemy: Off', gradeA: 'zeiss', gradeB: 'zeiss', blend: 0 },
  { label: '⚗ Thermal Prism', gradeA: 'infrared', gradeB: 'prism_chromatic', blend: 0.46 },
  { label: '⚗ Dream Prism', gradeA: 'oneiric_dream', gradeB: 'prism_chromatic', blend: 0.48 },
  { label: '⚗ Chagall Dream', gradeA: 'chagall_gouache', gradeB: 'oneiric_dream', blend: 0.46 },
  { label: '⚗ Spice Cyanotype', gradeA: 'spice_mirage', gradeB: 'cyanotype', blend: 0.45 },
  { label: '⚗ Chagall Thermal', gradeA: 'chagall_gouache', gradeB: 'infrared', blend: 0.44 },
];

function entry(
  id: string,
  code: string,
  title: string,
  group: MinigameViewCatalogEntry['group'],
  a: { name: string; summary: string; shell: MinigameLayoutShellId },
  b: { name: string; summary: string },
  c: { name: string; summary: string },
  d: { name: string; summary: string },
  hybrid?: MinigameHybridSpec,
): MinigameViewCatalogEntry {
  return {
    id,
    code,
    title,
    group,
    ...(hybrid ? { hybrid } : {}),
    choices: [
      {
        key: '0',
        badge: '0',
        dimension: '2D LIVE',
        name: 'Original · Live Full-Bleed Reticle',
        summary: 'Current playable Instance-1419 optical instrument layout.',
        recommendedShell: 'fullbleed',
      },
      {
        key: 'a',
        badge: 'A',
        dimension: '2D LAYOUT',
        name: a.name,
        summary: a.summary,
        recommendedShell: a.shell,
      },
      {
        key: 'b',
        badge: 'B',
        dimension: '3D WEBGL',
        name: b.name,
        summary: b.summary,
      },
      {
        key: 'c',
        badge: 'C',
        dimension: '3D WEBGL',
        name: c.name,
        summary: c.summary,
      },
      {
        key: 'd',
        badge: 'D',
        dimension: '2D LAB',
        name: d.name,
        summary: d.summary,
      },
    ],
  };
}

export const MINIGAME_VIEW_CATALOG: readonly MinigameViewCatalogEntry[] = [
  // GROUP I · WAVE, SPECTRUM & INTERFEROMETRY
  {
    id: 'wave_shaper',
    code: 'WAV-01',
    title: 'Carina Wave Tuner',
    group: 'wave_spectrum',
    choices: [
      {
        key: '0',
        badge: '0',
        dimension: '2D LIVE',
        name: 'Original · Live Full-Bleed Reticle',
        summary: 'Current playable Instance-1419 optical instrument layout.',
        recommendedShell: 'fullbleed',
      },
    ],
    vaultConcepts: [
      {
        key: 'c',
        badge: 'C',
        dimension: '3D WEBGL',
        name: '3D Fourier Spectral Mountain Waterfall',
        summary: 'Sculpted 3D frequency-ridge terrain hovering over a calibrated brass compass ring, locking peaks into crisp ridges.',
      },
      {
        key: 'd',
        badge: 'D',
        dimension: '2D LAB',
        name: '2D Chladni Harmonic Nodal Plate',
        summary: 'Acoustic Chladni sand-on-obsidian nodal plate crystallizing into symmetrical star geometry as frequency & phase lock.',
      },
    ],
  },
  {
    id: 'light_dispersion',
    code: 'DSP-05',
    title: 'Chromatic Light Disperser',
    group: 'wave_spectrum',
    choices: [
      {
        key: '0',
        badge: '0',
        dimension: '2D LIVE',
        name: 'Original · Live Full-Bleed Reticle',
        summary: 'Current playable Instance-1419 optical instrument layout.',
        recommendedShell: 'fullbleed',
      },
    ],
  },
  entry(
    'spectral_prism',
    'PRM-09',
    'Spectral Prism Mixer',
    'wave_spectrum',
    {
      name: 'Fraunhofer Plate Comparator (Live Playable)',
      summary: 'Live Spectral Mixer inside a backlit Palomar glass-plate grid with live element emission channels & z-shift Vernier.',
      shell: 'blueprint_plate',
    },
    {
      name: '3D Ionized M57 Nebula Shell Slicer',
      summary: 'Nested translucent 3D planetary nebula shells (O-III emerald, H-alpha ruby, S-II amber) glowing & shifting with redshift.',
    },
    {
      name: '3D Helical Quantum Absorption Ribbon',
      summary: 'Sculpted glowing 3D double-helix barcode ribbon with Fraunhofer rungs gliding into alignment over a wavelength scale.',
    },
    {
      name: '2D Alchemy Polar Ring Spectroscope',
      summary: 'Concentric circular jewel-ring spectroscope where each ionized element illuminates a calibrated brass orbital band.',
    }
  ),
  entry(
    'michelson_fringe',
    'INT-18',
    'Michelson Fringe Tuner',
    'wave_spectrum',
    {
      name: 'Interferometer Optical Bench (Live Playable)',
      summary: 'Live Michelson Fringe game paired with a split dark-glass delay-arm schematic & live white-light coherence envelope.',
      shell: 'telemetry_arc',
    },
    {
      name: '3D Michelson Laser Optical Table',
      summary: 'Precision 3D dark-anodized optical bench with central beamsplitter cube, sliding brass micrometer mirrors & Haidinger screen.',
    },
    {
      name: '3D Liquid-Mercury Ripple Interferometer',
      summary: 'Dark reflective mercury basin with twin opposing wave emitters locking into stationary luminous caustic rings.',
    },
    {
      name: '2D Copperplate Moiré Interference Plate',
      summary: 'Fine engraved concentric Moiré rings sharpening out of turbulent phase noise into luminous white-light fringes.',
    }
  ),
  entry(
    'polarization_filter',
    'POL-12',
    'Cosmic Polarization Filter',
    'wave_spectrum',
    {
      name: 'Nicol Brass Polarimeter (Live Playable)',
      summary: 'Live Polarization Filter framed inside a circular 180-tick brass ocular with live Malus cos²θ extinction gauge.',
      shell: 'brass_ocular',
    },
    {
      name: '3D Crossed Calcite Crystal & E-Field Waves',
      summary: 'Two coaxial birefringent analyzer rings sandwiching live 3D transverse light waves extinguishing glare orthogonally.',
    },
    {
      name: '3D Magnetized Horsehead Dust Veil',
      summary: 'Layered 3D magnetically aligned dust ribbons fading transparent under Malus law to reveal hidden stars behind.',
    },
    {
      name: '2D Photoelastic Soap-Film Stress Map',
      summary: 'Iridescent birefringent stress contours draining cleanly to velvet-black space when the crossed analyzer locks.',
    }
  ),

  // GROUP II · GRAVITY, ORBITS & RELATIVITY
  entry(
    'lens_focus',
    'LNS-04',
    'Gravitational Lens Focus',
    'gravity_orbits',
    {
      name: 'Zeiss Brass Caliper Ocular (Live Playable)',
      summary: 'Live Lens Focus nested inside a machined 180-tick brass telescope ocular with perimeter lock-progress illumination.',
      shell: 'brass_ocular',
    },
    {
      name: '3D Spacetime Funnel & Live Einstein Arcs',
      summary: 'Warped 3D gravitational well mesh surrounded by rotating caustic rings that un-warp galaxies into clean Einstein rings.',
    },
    {
      name: '3D Coaxial Zeiss Glass Lens Barrels',
      summary: 'Three physical concave/convex optical corrector lenses rotating & racking focus coaxially in 3D space.',
    },
    {
      name: '2D Astrometric Caustic Iso-Contour Map',
      summary: 'Cyanotype gravitational-shear vector field and critical-curve iso-contours converging onto the lensing seam.',
    }
  ),
  entry(
    'gravity_slingshot',
    'ORB-07',
    'Gravity Slingshot',
    'gravity_orbits',
    {
      name: 'Orbital Flight Console (Live Playable)',
      summary: 'Live Slingshot paired with a split Apollo × Zeiss orbital mechanics console showing periapsis speed & ∆v curve.',
      shell: 'telemetry_arc',
    },
    {
      name: '3D Warped Gravity-Well Funnel & Geodesic',
      summary: 'Sculpted 3D Roche potential funnel plunging around twin stars as the golden ballistic ribbon whips through the gate.',
    },
    {
      name: '3D Inclined M51 Spiral Galaxy Plane',
      summary: 'Tilted luminous 3D spiral galaxy star-disk with dust clouds and a glowing 3D probe trajectory weaving above the plane.',
    },
    {
      name: '2D Brass Astrolabe Orrery Plotter',
      summary: 'Engraved sepia-and-gold celestial mechanics chart plotting Keplerian ellipses and Roche equipotentials.',
    }
  ),
  entry(
    'exoplanet_transit',
    'TRN-08',
    'Exoplanet Transit Lab',
    'gravity_orbits',
    {
      name: 'Dual-Pane Photometer Bench (Live Playable)',
      summary: 'Live Exoplanet Transit paired with a dedicated dark-glass photometric ingress/egress telemetry console.',
      shell: 'telemetry_arc',
    },
    {
      name: '3D Convective Host Star & Transiting Worlds',
      summary: 'Turbulent limb-darkened 3D host star eclipsed by silhouetted orbiting worlds with a glowing 3D dip ribbon below.',
    },
    {
      name: '3D Tilted Keplerian Orrery Transit Ring',
      summary: 'Machined 3D brass-and-glass orbital rings tilting from top-down view into edge-on transit alignment.',
    },
    {
      name: '2D Observatory Strip-Chart Drum',
      summary: 'Warm archival paper-and-ink drum recorder plotting rhythmic starlight transit dips in gold and Prussian indigo.',
    },
    {
      badge: 'H',
      name: 'Playable 3D Star + Photometer Bench',
      summary: 'Merged B + A live playable version: 3D Convective Host Star & ringed transiting worlds synced 1:1 with the playable Dual-Pane Photometer Bench & Curved Telemetry Arc.',
      recommendedShell: 'telemetry_arc',
    }
  ),
  entry(
    'binary_mass_scale',
    'BIN-14',
    'Binary Star Mass Scale',
    'gravity_orbits',
    {
      name: '3D Gimballed Ephemeris Bay (Live Playable)',
      summary: 'Live Binary Mass Scale mounted inside a subtle perspective-tilted Zeiss gimbal ring reacting to orbital balance.',
      shell: 'synesthesia_ring',
    },
    {
      name: '3D Roche-Lobe Binary Accretion Dance',
      summary: 'Amber giant & blue-white compact companion orbiting a visible brass barycenter inside a figure-8 Roche plasma bridge.',
    },
    {
      name: '3D Kinetic Brass Orrery Balance Mobile',
      summary: 'Calder × Zeiss counterweighted 3D brass astronomical balance beam leveling over a starfield degree compass.',
    },
    {
      name: '2D Lagrange Equipotential Contour Map',
      summary: 'Crisp L1–L5 gravitational potential contours with live apothecary fulcrum beam balancing companion mass ratio.',
    }
  ),
  entry(
    'einstein_cross',
    'MIR-20',
    'Einstein Cross Mirage',
    'gravity_orbits',
    {
      name: 'Quad-Channel Delay Console (Live Playable)',
      summary: 'Live Einstein Cross paired with a split 4-channel Refsdal time-delay correlation drawer on the right.',
      shell: 'telemetry_arc',
    },
    {
      name: '3D Quadruple Light-Path Geodesic Cage',
      summary: 'Four unequal curved golden light paths wrapping around a dark-matter galaxy as flare pulses race & arrive staggered.',
    },
    {
      name: '3D Rotating Gravitational Astroid Caustic',
      summary: 'Floating crystalline 4-cusped diamond caustic envelope surrounding four time-shifted mirrored quasar beacons.',
    },
    {
      name: '2D Quad Photometric Film-Strip Comparator',
      summary: 'Four synchronized glass film strips blinking in staggered Refsdal cadence beside a cross-correlation peak bar.',
    }
  ),
  entry(
    'pulsar_echo',
    'PLS-03',
    'Pulsar Beacon Timing',
    'gravity_orbits',
    {
      name: 'Brass Chronometer Ocular (Live Playable)',
      summary: 'Live Pulsar Timing housed in a circular 180-tick brass chronograph ocular with glowing beat-lock arc.',
      shell: 'brass_ocular',
    },
    {
      name: '3D Magnetized Neutron Star & Twin Jets',
      summary: 'Tilted spinning 3D pulsar wrapped in glowing dipole magnetic field loops sweeping twin volumetric lighthouse cones.',
    },
    {
      name: '3D Joy-Division Stacked Pulse Ridges',
      summary: 'Stacked 3D synchrotron pulse-profile mountain ridges snapping into razor central phase alignment.',
    },
    {
      name: '2D Radar Persistence Phosphor Scope',
      summary: 'Velvet-dark rotating sweep scope leaving luminous afterglow persistence arcs & glitch-recovery spikes.',
    }
  ),

  // GROUP III · DEEP-SKY OPTICS & IMAGING
  entry(
    'constellation_recall',
    'CON-02',
    'Stellar Constellation',
    'deep_sky_optics',
    {
      name: 'Hevelius Glass-Plate Atlas (Live Playable)',
      summary: 'Live Constellation Recall framed inside an engraved celestial-coordinate glass plate with RA/Dec vernier borders.',
      shell: 'blueprint_plate',
    },
    {
      name: '3D Parallax Constellation Depth Cube',
      summary: 'True 3D star cluster spanning real Z-depths — orbiting reveals the true asterism while decoy stars drift apart.',
    },
    {
      name: '3D Celestial Armillary Star-Globe',
      summary: 'Translucent glass star-sphere encircled by engraved brass meridian rings where traced edges glow inside the globe.',
    },
    {
      name: '2D Astrolabe Rete Blueprint',
      summary: 'Zeiss cyanotype geometric triangle-mesh calibration chart with golden declination arcs and sidereal ticks.',
    }
  ),
  entry(
    'blink_spotter',
    'BLK-06',
    'Star Trajectory Predictor',
    'deep_sky_optics',
    {
      name: 'Blink-Comparator Glass Plate (Live Playable)',
      summary: 'Live Trajectory Predictor framed in an archival Palomar photographic plate grid with epoch ticks & drift rulers.',
      shell: 'blueprint_plate',
    },
    {
      name: '3D Stacked Glass Epoch Plates (Time-Slice)',
      summary: 'Three glowing photographic plates stacked along a 3D time axis pierced by a curved trajectory arc to future plane t+1.',
    },
    {
      name: '3D Proper-Motion Curvature Ribbon Field',
      summary: 'Deep 3D starfield tracing luminous curved proper-motion arcs and an interactive volumetric target prediction cone.',
    },
    {
      name: '2D Stroboscopic Chronophotograph Plate',
      summary: 'Marey-inspired multi-exposure archival plate plotting exact epoch intervals, curvature radius & acceleration vector.',
    }
  ),
  entry(
    'radio_triangulation',
    'TRI-10',
    'Radio Dish Array',
    'deep_sky_optics',
    {
      name: 'VLBI Correlation Console (Live Playable)',
      summary: 'Live Radio Array paired with a split interferometric baseline console showing cross-correlation fringe amplitude.',
      shell: 'telemetry_arc',
    },
    {
      name: '3D Orbital Radio-Dish Ring & Signal Cones',
      summary: 'Steerable 3D parabolic mesh dishes around an orbital ring projecting intersecting translucent beams to a glowing core.',
    },
    {
      name: '3D Celestial Hemisphere Phase Heatmap',
      summary: 'Translucent 3D sky dome lighting up with constructive interferometric phase lobes as dish baselines converge.',
    },
    {
      name: '2D Polar Azimuth Compass Rose',
      summary: 'Engraved brass-and-cyan bearing compass contrasting solid true-source vectors against dashed multipath ghost echoes.',
    }
  ),
  entry(
    'coronagraph_mask',
    'COR-11',
    'Solar Coronagraph Mask',
    'deep_sky_optics',
    {
      name: 'Lyot Brass Apodizer Ocular (Live Playable)',
      summary: 'Live Coronagraph framed inside a circular brass telescope eyepiece with outer apodizer scale & contrast readout.',
      shell: 'brass_ocular',
    },
    {
      name: '3D Volumetric Star Corona & Floating Occulter',
      summary: 'Blazing 3D solar corona physically eclipsed by a floating obsidian Lyot disk, revealing faint orbiting worlds behind.',
    },
    {
      name: '3D Tilted Fomalhaut Debris-Disk Belt',
      summary: 'Inclined dusty 3D circumstellar ice belt & companion pips emerging out of deep infrared dark once glare is nulled.',
    },
    {
      name: '2D High-Contrast X-Ray Mask Negative',
      summary: 'Stark inverted darkroom negative with concentric Airy-ring nulling curves isolating faint planetary companions.',
    }
  ),
  entry(
    'exposure_stacker',
    'EXP-13',
    'Long-Exposure Stacker',
    'deep_sky_optics',
    {
      name: 'Darkroom Light-Table Console (Live Playable)',
      summary: 'Live Exposure Stacker paired with a split darkroom shutter console & live photon SNR accumulation curve.',
      shell: 'telemetry_arc',
    },
    {
      name: '3D Mechanical 12-Blade Shutter & Photon Rain',
      summary: 'Beveled 3D metallic iris blades opening & snapping shut as golden photons build on a glass plate amid cosmic rays.',
    },
    {
      name: '3D Layered Glass Sub-Frame Exposure Stack',
      summary: 'Four translucent photographic plates hovering in 3D depth so you can spot & eject the cosmic-ray streaked plate.',
    },
    {
      name: '2D Silver-Halide Amber Developing Tray',
      summary: 'Warm safelight darkroom tray where faint deep-field galaxies emerge through liquid developer waves & sigma rejection.',
    }
  ),

  // GROUP IV · HORIZON, DISTANCE & COSMIC SURVEY
  {
    id: 'cepheid_ladder',
    code: 'CEP-15',
    title: 'Cepheid Distance Ladder',
    group: 'horizon_survey',
    choices: [
      { key: '0', badge: '0', dimension: '2D LIVE', name: 'Original · Live Full-Bleed Reticle', summary: 'Current playable Cepheid Distance Ladder.', recommendedShell: 'fullbleed' },
      { key: 'a', badge: 'V1', dimension: '2D LIVE', name: 'Radiant Supergiant Coronas', summary: 'Live Cepheid gameplay with expanding heartbeat wave rings pulsing in rhythm with every reference star.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v1' },
      { key: 'b', badge: 'V2', dimension: '2D LIVE', name: 'Photometric Prism Split', summary: 'Live Cepheid gameplay with chromatic optical prism bevels framing the split-mirror comparator.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v2' },
      { key: 'd', badge: 'V3', dimension: '2D LIVE', name: 'Velvet Gold Distance Bridges', summary: 'Live Cepheid gameplay with luminous golden bridge arcs linking selected reference stars to the scope.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v3' },
    ],
  },
  {
    id: 'supernova_echoes',
    code: 'ECH-16',
    title: 'Supernova Light-Echoes',
    group: 'horizon_survey',
    choices: [
      { key: '0', badge: '0', dimension: '2D LIVE', name: 'Original · Live Full-Bleed Reticle', summary: 'Current playable Light-Echoes with Step 1/2 guidance & resonance ring.', recommendedShell: 'fullbleed' },
      { key: 'a', badge: 'V1', dimension: '2D LIVE', name: 'Volumetric Dust-Shell Bloom', summary: 'Live Light-Echoes with luminous nebula bloom and caustic interference ripples expanding from the origin.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v1' },
      { key: 'b', badge: 'V2', dimension: '2D LIVE', name: 'Chromatic Doppler Shockfront', summary: 'Live Light-Echoes with dual blue/amber chromatic dispersion arcs and rotating pulsar beacon.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v2' },
      { key: 'd', badge: 'V3', dimension: '2D LIVE', name: 'Velvet Infrared Echo Rings', summary: 'Live Light-Echoes with warm JWST ember dust bloom and silky afterglow echo ellipses.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v3' },
    ],
  },
  {
    id: 'horizon_seam_stitcher',
    code: 'SEM-17',
    title: 'Horizon Seam Stitcher',
    group: 'horizon_survey',
    choices: [
      { key: '0', badge: '0', dimension: '2D LIVE', name: 'Original · Live Full-Bleed Reticle', summary: 'Current playable Horizon Seam Stitcher.', recommendedShell: 'fullbleed' },
      { key: 'a', badge: 'V1', dimension: '2D LIVE', name: 'Golden Suture Filaments', summary: 'Live Seam Stitcher with luminous threads softly linking paired galaxies as correlation rises.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v1' },
      { key: 'b', badge: 'V2', dimension: '2D LIVE', name: 'Chromatic Interferometric Plate', summary: 'Live Seam Stitcher with cyan/amber plate refraction and moiré rings calming to crystal white.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v2' },
      { key: 'd', badge: 'V3', dimension: '2D LIVE', name: 'Deep Horizon Aurora Rim', summary: 'Live Seam Stitcher framed by a volumetric 93-BLY horizon aurora halo blooming on lock.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v3' },
    ],
  },
  {
    id: 'multiband_loupe',
    code: 'BND-19',
    title: 'Spectral Band Loupe',
    group: 'horizon_survey',
    choices: [
      { key: '0', badge: '0', dimension: '2D LIVE', name: 'Original · Live Liquid-Glass Loupe', summary: 'Current playable Loupe with prominent stars, liquid-glass filter & 360° guidance signal.', recommendedShell: 'fullbleed' },
      { key: 'a', badge: 'V1', dimension: '2D LIVE', name: 'Sapphire Meniscus & Caustics', summary: 'Live Loupe with richer triple-ribbon liquid glass dispersion and intensified rim guidance.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v1' },
      { key: 'b', badge: 'V2', dimension: '2D LIVE', name: 'Thermal JWST Starburst Glass', summary: 'Live Loupe with 6-spike JWST starburst sources, hexagonal shimmer & amber-violet caustics.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v2' },
      { key: 'd', badge: 'V3', dimension: '2D LIVE', name: 'Cryo Mercury Ripple Dome', summary: 'Live Loupe with concentric expanding glass ripples and cool liquid-mercury edge refraction.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v3' },
    ],
    vaultConcepts: [
      {
        key: 'c',
        badge: 'C',
        dimension: '3D WEBGL',
        name: '3D Volumetric Pillar Tomographic Slicer',
        summary: 'Sweeping glowing spectral scan plane cutting cleanly through a sculpted 3D Pillar of Creation column.',
      },
    ],
  },
  {
    id: 'parallax_depth',
    code: 'PRX-21',
    title: 'Orbital Parallax Depth',
    group: 'horizon_survey',
    choices: [
      { key: '0', badge: '0', dimension: '2D LIVE', name: 'Original · Live Full-Bleed Reticle', summary: 'Current playable Orbital Parallax Depth.', recommendedShell: 'fullbleed' },
      { key: 'a', badge: 'V1', dimension: '2D LIVE', name: 'Luminous Ephemeris Trails', summary: 'Live Parallax Depth with silky dual-pass motion ribbons and concentric astrometric rings.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v1' },
      { key: 'b', badge: 'V2', dimension: '2D LIVE', name: 'Chromatic Stereo Baseline', summary: 'Live Parallax Depth with subtle velocity-coupled cyan/amber stereo parallax ghosting.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v2' },
      { key: 'd', badge: 'V3', dimension: '2D LIVE', name: 'Velvet Observatory Astrolabe', summary: 'Live Parallax Depth framed with rotating orbital meridian ellipses and warm corona haze.', recommendedShell: 'fullbleed', liveVariantMode: 'live_v3' },
    ],
  },
];

export const MINIGAME_VIEW_PICKS_KEY = 'i1419.minigamestudio.viewPicks.v2';

export interface MinigameViewPickRecord {
  choice?: MinigameViewChoice;
  shell?: MinigameLayoutShellId;
  grade?: string;
  backdrop?: string;
  note?: string;
  logged?: boolean;
}

export type MinigameViewPickStore = Record<string, MinigameViewPickRecord>;

export function findMinigameViewEntry(id: string): MinigameViewCatalogEntry {
  return MINIGAME_VIEW_CATALOG.find((e) => e.id === id) ?? MINIGAME_VIEW_CATALOG[0];
}

export function loadMinigameViewPicks(): MinigameViewPickStore {
  try {
    const raw = localStorage.getItem(MINIGAME_VIEW_PICKS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as MinigameViewPickStore) : {};
  } catch {
    return {};
  }
}

export function saveMinigameViewPicks(store: MinigameViewPickStore): void {
  try {
    localStorage.setItem(MINIGAME_VIEW_PICKS_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage errors in sandboxed frames
  }
}

export function exportMinigameViewsMarkdown(
  store: MinigameViewPickStore,
  onlyIds?: ReadonlyArray<string>,
): string {
  const lines: string[] = [
    '# Instance-1419 · Minigame Views & Layouts Feedback',
    '',
  ];
  const hasAny = MINIGAME_VIEW_CATALOG.some((item) => {
    const rec = store[item.id];
    return Boolean(rec && (rec.choice || rec.note?.trim()));
  });
  const allowed = onlyIds ? new Set(onlyIds) : null;
  let emitted = 0;

  for (const item of MINIGAME_VIEW_CATALOG) {
    if (allowed && !allowed.has(item.id)) continue;
    const rec = store[item.id];
    if (!allowed && hasAny && !(rec?.choice || rec?.note?.trim())) continue;
    const picked = item.choices.find((c) => c.key === rec?.choice);
    lines.push(`## ${item.code} · ${item.title} (\`${item.id}\`)`);
    if (picked) {
      lines.push(`- **Selected View:** \`${picked.badge}\` (${picked.dimension}) — ${picked.name}`);
    } else {
      lines.push('- **Selected View:** *(unpicked)*');
    }
    if (rec?.shell) {
      const sh = MINIGAME_LAYOUT_SHELLS.find((s) => s.id === rec.shell);
      lines.push(`- **Layout Shell:** ${sh?.label ?? rec.shell}`);
    }
    if (rec?.grade) {
      const gr = MINIGAME_OPTICAL_GRADES.find((g) => g.id === rec.grade);
      lines.push(`- **Optical Lens:** ${gr?.label ?? rec.grade}`);
    }
    if (rec?.backdrop) {
      lines.push(`- **3D Backdrop:** \`${rec.backdrop}\``);
    }
    if (rec?.note?.trim()) {
      lines.push(`- **Director Note:** ${rec.note.trim()}`);
    }
    lines.push('');
    emitted++;
  }
  if (!emitted) {
    lines.push('_No minigames selected or noted yet._');
  }
  return lines.join('\n').trimEnd();
}
