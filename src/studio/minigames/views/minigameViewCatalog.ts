export type MinigameViewChoice = '0' | 'a' | 'b' | 'c' | 'd';

export type MinigameLayoutShellId =
  | 'fullbleed'
  | 'split_console'
  | 'brass_ocular'
  | 'blueprint_plate'
  | 'gimbal_3d'
  | 'telemetry_arc'
  | 'museum_plinth'
  | 'dream_bleed'
  | 'astrolabe_ring'
  | 'dual_band_monitor'
  | 'stereo_anaglyph'
  | 'rotary_console'
  | 'polar_radar'
  | 'synesthesia_ring'
  | 'monolith_slit'
  | 'foil_blueprint'
  | 'robed_vigil_shrine'
  | 'dune_brass_astrolabe'
  | 'chrono_jade_sundial'
  | 'celestial_gold_folio';

export type MinigameOpticalGradeId =
  | 'zeiss'
  | 'cyanotype'
  | 'infrared'
  | 'prism_chromatic'
  | 'oneiric_dream'
  | 'kaleido_mandala'
  | 'liquid_mercury'
  | 'risograph_gold'
  | 'stained_glass'
  | 'droste_spiral'
  | 'kintsugi_gold'
  | 'phosphor_crt'
  | 'opaline_caustics'
  | 'eclipse_corona'
  | 'soap_iridescence'
  | 'chagall_gouache'
  | 'sophon_circuit'
  | 'spice_mirage'
  | 'dimensional_foil'
  | 'solaris_opal'
  | 'robed_candle_chiaroscuro'
  | 'hyperbolic_escher_tile'
  | 'biolum_mycelium_glow'
  | 'astral_gold_astrolabe';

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
  { id: 'kaleido_mandala', label: '✦ 6-Fold Mandala Lens', shortDesc: 'Trippy 6-fold sacred kaleidoscope folding peripheral optics around a clear center.' },
  { id: 'liquid_mercury', label: '✦ Liquid Mercury Chrome', shortDesc: 'Rippling quicksilver mirror reflection & iridescent metallic solarization.' },
  { id: 'risograph_gold', label: '✦ Moebius Risograph', shortDesc: '3-plate halftone dot-screen printmaking in midnight indigo, coral & harvest gold.' },
  { id: 'stained_glass', label: '✦ Tiffany Stained-Glass', shortDesc: 'Animated Voronoi stained-glass jewel panes & backlit leaded-came refraction.' },
  { id: 'droste_spiral', label: '✦ Escher Droste Portal', shortDesc: 'Log-polar infinite recursive tunnel spiraling around a clear central instrument.' },
  { id: 'kintsugi_gold', label: '✦ Kintsugi 24k Gold', shortDesc: 'Fractured midnight ceramic Voronoi seams inlaid with shimmering 24k molten gold.' },
  { id: 'phosphor_crt', label: '✦ P31 Vector Oscilloscope', shortDesc: 'Luminous vintage astronomy CRT vector phosphor bloom, scanlines & curved glass.' },
  { id: 'opaline_caustics', label: '✦ Opaline Caustic Reef', shortDesc: 'Underwater Snell’s window wave refraction & dancing iridescent pearl caustics.' },
  { id: 'eclipse_corona', label: '✦ Eclipse Diamond-Ring', shortDesc: 'Total solar eclipse obsidian contrast with blazing diamond-ring corona flare.' },
  { id: 'soap_iridescence', label: '✦ Thin-Film Soap-Bubble', shortDesc: 'Physical optical path-difference rainbow interference shimmering across every caustic rim.' },
  { id: 'chagall_gouache', label: '✦ Chagall Cobalt Gouache', shortDesc: 'Velvet ultramarine impasto brushstrokes & luminous cadmium-gold starlight echoing the dream paintings.' },
  { id: 'sophon_circuit', label: '✦ Sophon Sky-Circuit', shortDesc: 'Logarithmic radial gold & cyan orbital circuit traces & glowing lock-reactive nodes framing the 3D optics.' },
  { id: 'spice_mirage', label: '✦ Desert Spice Mirage', shortDesc: 'Warm amber thermal convection heat-shimmer, velvety sandstone bronze grading & sparkling suspended spice motes.' },
  { id: 'dimensional_foil', label: '✦ 2D-Foil Dimensional', shortDesc: 'Crisp central 3D aperture folding progressively into graphic 2D engraved copperplate foil planes at the periphery.' },
  { id: 'solaris_opal', label: '✦ Solaris Liquid-Opal', shortDesc: 'Viscous silk-mercury wave refraction & luminous oil-on-nacre iridescent ocean caustics flowing around the optics.' },
  { id: 'robed_candle_chiaroscuro', label: '🕯️ Candlelight Chiaroscuro', shortDesc: 'Velvet obsidian darkroom contrast with carved warm amber/silver rim contours & drifting bokeh candle embers.' },
  { id: 'hyperbolic_escher_tile', label: '◬ Hyperbolic Escher Mirror', shortDesc: 'Crystal-sharp playable center surrounded by a conformal Poincaré hyperbolic tessellation with prismatic crease hairlines.' },
  { id: 'biolum_mycelium_glow', label: '🍄 Bioluminescent Mycelium', shortDesc: 'Organic pulsing cyan-emerald-violet spore filaments creeping across luminous instrument rims in deep abyssal glow.' },
  { id: 'astral_gold_astrolabe', label: '🧭 Astral Gold Astrolabe', shortDesc: 'Finely engraved rotating brass celestial meridian rings, vernier degree ticks & gilded zenith specular bloom.' },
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
}

export interface MinigameViewCatalogEntry {
  id: string;
  code: string;
  title: string;
  group: 'wave_spectrum' | 'gravity_orbits' | 'deep_sky_optics' | 'horizon_survey';
  choices: readonly [
    MinigameChoiceSpec,
    MinigameChoiceSpec,
    MinigameChoiceSpec,
    MinigameChoiceSpec,
    MinigameChoiceSpec,
  ];
}

export const MINIGAME_LAYOUT_SHELLS: readonly MinigameLayoutShellSpec[] = [
  {
    id: 'fullbleed',
    badge: 'L0',
    label: 'Full-Bleed Zeiss',
    shortDesc: 'Current borderless sky-first reticle with floating top/bottom whisper HUD.',
  },
  {
    id: 'split_console',
    badge: 'L1',
    label: 'Split Optical Bench',
    shortDesc: 'Unobstructed 64% optical viewport on left + dark-glass instrumentation telemetry & physics schematic drawer on right.',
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
    id: 'gimbal_3d',
    badge: 'L4',
    label: '3D Gimballed Bay',
    shortDesc: 'Subtle perspective-tilted holographic Zeiss observatory gimbal ring reacting gently to pointer parallax.',
  },
  {
    id: 'telemetry_arc',
    badge: 'L5',
    label: 'Curved Telemetry Arc',
    shortDesc: 'Twin curved brass-and-cyan cockpit arcs flanking the live viewport with Warmth/Clarity on left and Pass Lock on right.',
  },
  {
    id: 'museum_plinth',
    badge: 'L6',
    label: 'Archival Gallery Plinth',
    shortDesc: 'Recessed obsidian gallery mat with double hairline brass rules & museum plate plaque — pure editorial restraint.',
  },
  {
    id: 'dream_bleed',
    badge: 'L7',
    label: 'Dream-Bleed Aperture',
    shortDesc: 'Shifts 4–6 anomaly prototype: breathing golden-violet dream-ink filaments & opalescent edge aura framing live optics.',
  },
  {
    id: 'astrolabe_ring',
    badge: 'L8',
    label: 'Orbital Astrolabe Ring',
    shortDesc: 'Counter-rotating 360° brass celestial meridian & eccentric ecliptic rete with jeweled star-pointers framing live optics.',
  },
  {
    id: 'dual_band_monitor',
    badge: 'L9',
    label: 'Dual-Band Split Monitor',
    shortDesc: 'Live Zeiss optical viewport paired with a real-time false-color thermal infrared twin scope mirroring your moves.',
  },
  {
    id: 'stereo_anaglyph',
    badge: 'L10',
    label: 'Stereo-Comparator Scope',
    shortDesc: 'Vintage Palomar optical stereocomparator bezel with live red/cyan stereoscopic twin lenses tracking parallax.',
  },
  {
    id: 'rotary_console',
    badge: 'L11',
    label: 'Brass Rotary Console',
    shortDesc: 'Tactile brushed-brass observatory control deck beneath live optics with 3 animated vernier dials & analog needle gauge.',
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
  {
    id: 'foil_blueprint',
    badge: 'L15',
    label: 'Dimensional Foil Reticle',
    shortDesc: 'Iridescent planar dimensional crease corners & stereographic coordinate arcs flattening the outer viewport margin.',
  },
  {
    id: 'robed_vigil_shrine',
    badge: 'L16',
    label: 'Robed Vigil Shrine Bezel',
    shortDesc: 'Twin shadowed faceless hooded silhouettes flanking the optical frame with breathing crescent candlelight & dissolving mist.',
  },
  {
    id: 'dune_brass_astrolabe',
    badge: 'L17',
    label: 'Singing Dune Brass Astrolabe',
    shortDesc: 'Engraved desert-bronze horizon meridian arcs, rotating solar-eclipse sighting rings & drifting golden spice ticks.',
  },
  {
    id: 'chrono_jade_sundial',
    badge: 'L18',
    label: 'Chronos Jade Sundial',
    shortDesc: 'Canted emerald-jade & gilt astronomical sundial arcs with upward-drifting golden sand motes framing the live instrument.',
  },
  {
    id: 'celestial_gold_folio',
    badge: 'L19',
    label: 'Illuminated Celestial Folio',
    shortDesc: 'Museum gold-leaf astronomical folio corners, compass-rose cartouche ticks, and midnight vellum framing around the live instrument.',
  },
];

export const OPTICAL_ALCHEMY_PRESETS: ReadonlyArray<{
  label: string;
  gradeA: MinigameOpticalGradeId;
  gradeB: MinigameOpticalGradeId;
  blend: number;
}> = [
  { label: '⚗ Alchemy: Off', gradeA: 'zeiss', gradeB: 'zeiss', blend: 0 },
  { label: '⚗ Gold Cyanotype', gradeA: 'cyanotype', gradeB: 'kintsugi_gold', blend: 0.52 },
  { label: '⚗ Opaline Mandala', gradeA: 'opaline_caustics', gradeB: 'kaleido_mandala', blend: 0.50 },
  { label: '⚗ Dream Droste', gradeA: 'oneiric_dream', gradeB: 'droste_spiral', blend: 0.48 },
  { label: '⚗ Thermal Prism', gradeA: 'infrared', gradeB: 'prism_chromatic', blend: 0.46 },
  { label: '⚗ Glass Eclipse', gradeA: 'stained_glass', gradeB: 'eclipse_corona', blend: 0.50 },
  { label: '⚗ Phosphor Mercury', gradeA: 'phosphor_crt', gradeB: 'liquid_mercury', blend: 0.48 },
  { label: '⚗ Chagall Gold', gradeA: 'chagall_gouache', gradeB: 'kintsugi_gold', blend: 0.46 },
  { label: '⚗ Soap Mandala', gradeA: 'soap_iridescence', gradeB: 'kaleido_mandala', blend: 0.48 },
  { label: '⚗ Sophon Spice', gradeA: 'sophon_circuit', gradeB: 'spice_mirage', blend: 0.50 },
  { label: '⚗ Foil Opal', gradeA: 'dimensional_foil', gradeB: 'solaris_opal', blend: 0.50 },
  { label: '⚗ Solaris Circuit', gradeA: 'solaris_opal', gradeB: 'sophon_circuit', blend: 0.48 },
  { label: '⚗ Dune Foil', gradeA: 'spice_mirage', gradeB: 'dimensional_foil', blend: 0.48 },
  { label: '⚗ Vigil Chiaroscuro', gradeA: 'robed_candle_chiaroscuro', gradeB: 'astral_gold_astrolabe', blend: 0.48 },
  { label: '⚗ Escher Mycelium', gradeA: 'hyperbolic_escher_tile', gradeB: 'biolum_mycelium_glow', blend: 0.50 },
  { label: '⚗ Chronos Astrolabe', gradeA: 'astral_gold_astrolabe', gradeB: 'opaline_caustics', blend: 0.44 },
];

function entry(
  id: string,
  code: string,
  title: string,
  group: MinigameViewCatalogEntry['group'],
  a: { name: string; summary: string; shell: MinigameLayoutShellId },
  b: { name: string; summary: string },
  c: { name: string; summary: string },
  d: { name: string; summary: string }
): MinigameViewCatalogEntry {
  return {
    id,
    code,
    title,
    group,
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
  entry(
    'wave_shaper',
    'WAV-01',
    'Carina Wave Tuner',
    'wave_spectrum',
    {
      name: 'Split Phosphor Bench (Live Playable)',
      summary: 'Live Wave Tuner paired with a dark-glass Fourier harmonic bench, live phase-error bar & Vernier readout.',
      shell: 'split_console',
    },
    {
      name: '3D Volumetric Standing-Wave Ribbon',
      summary: 'Luminous 3D harmonic ribbons undulating through a Carina dust canyon, snapping into bright gold standing resonance.',
    },
    {
      name: '3D Fourier Spectral Mountain Waterfall',
      summary: 'Sculpted 3D frequency-ridge terrain hovering over a calibrated brass compass ring, locking peaks into crisp ridges.',
    },
    {
      name: '2D Chladni Harmonic Nodal Plate',
      summary: 'Acoustic Chladni sand-on-obsidian nodal plate crystallizing into symmetrical star geometry as frequency & phase lock.',
    }
  ),
  entry(
    'light_dispersion',
    'DSP-05',
    'Chromatic Light Disperser',
    'wave_spectrum',
    {
      name: 'Optical Ray-Tracing Bench (Live Playable)',
      summary: 'Live Disperser framed inside a dark-glass Cauchy refraction bench with live UV/Vis/IR channel separation telemetry.',
      shell: 'split_console',
    },
    {
      name: '3D Cut-Crystal Prism & Volumetric Cones',
      summary: 'Rotating faceted optical glass prism refracting volumetric UV, visible & near-IR light sheets past 3D dust pillars.',
    },
    {
      name: '3D Diffraction Grating Holographic Fan',
      summary: 'Suspended micro-ruled optical grating fanning incoming starlight into arched 3D rainbow spectral order sheets.',
    },
    {
      name: '2D Newton Darkroom Slit Spectrograph',
      summary: 'Victorian brass slit camera projecting velvety chromatic dispersion bands and dust-opacity curves onto glass plates.',
    }
  ),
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
      shell: 'split_console',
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
      shell: 'split_console',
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
      shell: 'split_console',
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
      shell: 'gimbal_3d',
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
      shell: 'split_console',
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
      shell: 'split_console',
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
      shell: 'split_console',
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
  entry(
    'cepheid_ladder',
    'CEP-15',
    'Cepheid Distance Ladder',
    'horizon_survey',
    {
      name: 'Photometry Workbench Console (Live Playable)',
      summary: 'Live Cepheid Ladder paired with a split Leavitt Law Period-Luminosity reference console & dust extinction meter.',
      shell: 'split_console',
    },
    {
      name: '3D Pulsating Supergiant & Distance Corridor',
      summary: 'Living 3D variable star rhythmically expanding & glowing at the far end of a megaparsec scale-ring dust corridor.',
    },
    {
      name: '3D Logarithmic Cosmic Distance Staircase',
      summary: 'Floating 3D glass distance-rung planes stepping from Local Group to M106 illuminated by synced heartbeat rings.',
    },
    {
      name: '2D Clinical Astronomical ECG Pulse Strip',
      summary: 'Minimalist Zeiss cardiac-rhythm photometer strip overlaying live Cepheid beats against dust-reddened flux curves.',
    }
  ),
  entry(
    'supernova_echoes',
    'ECH-16',
    'Supernova Light-Echoes',
    'horizon_survey',
    {
      name: 'Chronometric Brass Ocular (Live Playable)',
      summary: 'Live Light-Echoes nested inside a circular time-reversal brass dial with perimeter rewind-ring calibration.',
      shell: 'brass_ocular',
    },
    {
      name: '3D Paraboloidal Dust-Sheet Echo Chamber',
      summary: 'Translucent 3D dust sheets at staggered depths lit by an expanding blast light shell — turn time backward to zero.',
    },
    {
      name: '3D Volumetric Remnant Blast Filament Shell',
      summary: 'Sculpted 3D Cas A glowing shock-filament sphere collapsing cleanly back to its detonation point along radial vectors.',
    },
    {
      name: '2D Iso-Time Ripple Tank Plate',
      summary: 'High-contrast dark-water interference plate charting exact parabolic echo tangents & rewind residuals.',
    }
  ),
  entry(
    'horizon_seam_stitcher',
    'SEM-17',
    'Horizon Seam Stitcher',
    'horizon_survey',
    {
      name: 'Cartographic Survey Light-Table (Live Playable)',
      summary: 'Live Seam Stitcher inside a Palomar glass-plate coordinate frame highlighting antipodal parity & rotation angle.',
      shell: 'blueprint_plate',
    },
    {
      name: '3D Closed 93-BLY Celestial Enclosure Sphere',
      summary: 'Translucent hollow 3D universe shell where two curved antipodal sky tiles slide & mirror-flip until the seam snaps shut.',
    },
    {
      name: '3D Floating Dual-Glass Tile Comparator',
      summary: 'Two hovering curved holographic survey plates gliding into alignment with glowing galaxy-correspondence threads.',
    },
    {
      name: '2D Anaglyph Glass-Plate Stereoscope',
      summary: 'Antique Palomar cyan/amber stereo-comparator turning duplicate spiral galaxies pure white the instant tiles lock.',
    }
  ),
  entry(
    'multiband_loupe',
    'BND-19',
    'Spectral Band Loupe',
    'horizon_survey',
    {
      name: '3D Gimballed Tri-Band Bay (Live Playable)',
      summary: 'Live Multi-Band Loupe inside a subtle perspective-tilted Zeiss observatory gimbal highlighting Optical / IR / X-Ray shifts.',
      shell: 'gimbal_3d',
    },
    {
      name: '3D Multi-Layer Depth-Peeling Microscope',
      summary: 'Floating 3D Zeiss loupe focusing physically through 3 separated strata: visible dust cloud → IR protostars → X-ray jets.',
    },
    {
      name: '3D Volumetric Pillar Tomographic Slicer',
      summary: 'Sweeping glowing spectral scan plane cutting cleanly through a sculpted 3D Pillar of Creation column.',
    },
    {
      name: '2D Tri-Split 120° Multi-Band Loupe',
      summary: 'Circular Zeiss lens divided into three simultaneous 120° live sectors revealing Optical, Infrared & X-Ray side-by-side.',
    }
  ),
  entry(
    'parallax_depth',
    'PRX-21',
    'Orbital Parallax Depth',
    'horizon_survey',
    {
      name: 'Baseline Astrometry Console (Live Playable)',
      summary: 'Live Parallax Depth paired with a split orbital-baseline arcsecond bar graph & rogue proper-motion tracker.',
      shell: 'split_console',
    },
    {
      name: '3D True Depth-Field Orbital Camera Swing',
      summary: 'Real 3D starfield across 4 Z-depth strata as the camera physically glides along a glowing brass orbital baseline arc.',
    },
    {
      name: '3D Stereoscopic Parallax Tunnel',
      summary: 'Concentric engraved distance rings receding toward the horizon wall while nearby stars swing in vivid 3D ellipses.',
    },
    {
      name: '2D Chronograph Orbital Loop Plotter',
      summary: 'Crisp darkroom astrometry plate plotting figure-8 trigonometric parallax loops against a straight rogue star track.',
    }
  ),
];

export const MINIGAME_VIEW_PICKS_KEY = 'i1419.minigamestudio.viewPicks.v1';

export interface MinigameViewPickRecord {
  choice?: MinigameViewChoice;
  shell?: MinigameLayoutShellId;
  note?: string;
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

export function exportMinigameViewsMarkdown(store: MinigameViewPickStore): string {
  const lines: string[] = [
    '# Instance-1419 · Minigame Views & Layouts Direction Sheet (21 × 5)',
    '',
  ];
  for (const item of MINIGAME_VIEW_CATALOG) {
    const rec = store[item.id];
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
    if (rec?.note?.trim()) {
      lines.push(`- **Director Note:** ${rec.note.trim()}`);
    }
    lines.push('');
  }
  return lines.join('\n');
}
