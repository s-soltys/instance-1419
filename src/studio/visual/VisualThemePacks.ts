import type { CosmicSpectralMode } from './models/cosmicModels';
import type { DreamAtmosphereFxId } from './models/dreamAtmosphereFx';
import type { DreamBiomeId } from './models/dreamWalkModels';
import type { CosmicSubjectKind } from './renderers/CosmicStageRenderer';
import type { OverlayEffectKind } from './renderers/OverlayEffectsCanvas';
import type { DreamLightMoodId, DreamPrismFoldMode, EerieFilterId, StageId, VariantKey } from './types';

export type VisualThemePackId =
  | 'hybrid_0xa' | 'dune_monumental' | 'three_sun_syzygy'
  | 'dimensional_foil' | 'solaris_tesseract' | 'palomar_nocturne'
  | 'arrival_ink_monolith' | 'relativistic_horizon' | 'veiled_vigil_robed' | 'hyperion_chrono_jade'
  | 'tesseract_gravity_strings' | 'bismuth_ophanim_crown';

export type ThemePackDreamBiomeId =
  | DreamBiomeId
  | 'dune_monolith_sea' | 'trisol_syzygy_plain' | 'sophon_sky_lattice' | 'solaris_memory_tesseract'
  | 'brutalist_desert_cathedral' | 'two_d_foil_horizon' | 'acoustic_monolith_fog' | 'gargantua_tidal_pier'
  | 'robed_vigil_procession' | 'veiled_choir_amphitheater';

export type ThemePackDreamFilterId =
  | EerieFilterId
  | 'sophon_sky_circuit' | 'dune_spice_mirage' | 'dimensional_foil_fold' | 'solaris_liquid_prism';

export type ThemePackDreamAtmosphereId =
  | DreamAtmosphereFxId | 'droplet_fleet' | 'spice_sand_ribbons' | 'calligraphic_ink_rings' | 'chrono_sand_vortex';

export type ThemePackCosmicSubjectId =
  | CosmicSubjectKind | 'trisol_droplet' | 'dune_citadel' | 'acoustic_monolith' | 'gargantua_tidal';

export interface VisualThemeStagePicks {
  title: VariantKey;
  overseer_briefing: VariantKey;
  sky_optics: VariantKey;
  dialogue_sibling: VariantKey;
  dialogue_dream: VariantKey;
  dream_hub: VariantKey;
  dream_pilgrimage?: VariantKey;
  hibernation_instruments: VariantKey;
}

import type { MinigameLayoutShellId, MinigameOpticalGradeId, MinigameViewChoice } from '../minigames/views/minigameViewCatalog';
import type { Minigame3DBackdropId } from '../minigames/views/mg3dStageBackdrop';
import type { GameplayModeId } from '../minigames/views/MinigameGameplayLab';
import type { GuidedConceptDeck } from '../shared/GuidedConceptTourBar';

export interface MinigamePackPreset {
  sampleId: string;
  choice: MinigameViewChoice;
  shell: MinigameLayoutShellId;
  grade: MinigameOpticalGradeId;
  alchemyB?: MinigameOpticalGradeId;
  alchemyBlend?: number;
  backdrop: Minigame3DBackdropId;
  gameplayMode: GameplayModeId;
  summary: string;
}

export interface VisualThemePack {
  id: VisualThemePackId;
  badge: string;
  name: string;
  shortName: string;
  tagline: string;
  inspiration: string;
  swatch: readonly [string, string];
  warmth: number;
  zeissTint: number;
  lightMood: DreamLightMoodId;
  dreamBiome: ThemePackDreamBiomeId;
  dreamFilter: ThemePackDreamFilterId;
  dreamAtmosphere: ThemePackDreamAtmosphereId;
  cosmicSubject: ThemePackCosmicSubjectId;
  spectralMode: CosmicSpectralMode;
  overlay: OverlayEffectKind;
  lens: DreamPrismFoldMode;
  stagePicks: VisualThemeStagePicks;
  minigamePack: MinigamePackPreset;
}

/** Ten cohesive full-game visual direction packs spanning grounded Zeiss optics, mythic sci-fi cinema, veiled robed dreams, and inverse-entropy jade horology. */
export const VISUAL_THEME_PACKS: readonly VisualThemePack[] = [
  {
    id: 'hybrid_0xa',
    badge: 'V1',
    name: '0×A Pure Hybrid',
    shortName: '0×A Hybrid',
    tagline: 'Grounded Zeiss observatory optics laced with quiet twilight memory veils.',
    inspiration: 'Archival astronomical instrumentation · translucent dew-on-glass warmth',
    swatch: ['#8cd4f5', '#e5a45c'],
    warmth: 90,
    zeissTint: 0.42,
    lightMood: 'default',
    dreamBiome: 'twilight_mist',
    dreamFilter: 'oneiric_mikoshi',
    dreamAtmosphere: 'none',
    cosmicSubject: 'first_signal',
    spectralMode: 'default',
    overlay: 'sky_zeiss_brass_ticks',
    lens: 0,
    stagePicks: {
      title: 'c', overseer_briefing: 'b', sky_optics: 'b',
      dialogue_sibling: 'b', dialogue_dream: 'b', dream_hub: 'b', hibernation_instruments: 'c',
    },
    minigamePack: {
      sampleId: 'lens_focus', choice: 'b', shell: 'brass_ocular', grade: 'zeiss',
      backdrop: 'dome', gameplayMode: 'three_pass',
      summary: 'Zeiss Optical Glass 3D concepts + Brass Ocular Eyepiece live layout + classic 3-Pass Calibration.',
    },
  },
  {
    id: 'dune_monumental',
    badge: 'V2',
    name: 'Singing Basalt & Amber Sun',
    shortName: 'Basalt Dune',
    tagline: 'Colossal low-hanging desert eclipse, carved basalt megastructures, and wind-borne golden dust.',
    inspiration: 'Brutalist sandstone monumentality · atmospheric Rayleigh bronze haze',
    swatch: ['#e08b36', '#3d281c'],
    warmth: 88,
    zeissTint: 0.08,
    lightMood: 'golden_hour',
    dreamBiome: 'dune_monolith_sea',
    dreamFilter: 'dune_spice_mirage',
    dreamAtmosphere: 'spice_sand_ribbons',
    cosmicSubject: 'dune_citadel',
    spectralMode: 'infrared',
    overlay: 'sky_solar_brass',
    lens: 0,
    stagePicks: {
      title: 'j', overseer_briefing: 'f', sky_optics: 'a',
      dialogue_sibling: 'a', dialogue_dream: 'a', dream_hub: 'w', dream_pilgrimage: 's', hibernation_instruments: 'k',
    },
    minigamePack: {
      sampleId: 'coronagraph_mask', choice: 'b', shell: 'monolith_slit', grade: 'spice_mirage',
      alchemyB: 'eclipse_corona', alchemyBlend: 0.35,
      backdrop: 'dune_sand_basin', gameplayMode: 'three_pass',
      summary: 'Desert Spice Mirage 3D optics over Dune Amber Basin + Monolith Basalt Aperture shell + Solar Coronagraph.',
    },
  },
  {
    id: 'three_sun_syzygy',
    badge: 'V3',
    name: 'Three-Sun Chaotic Silver',
    shortName: '3-Sun Silver',
    tagline: 'Mirror-chrome relativistic teardrop poised beneath three dancing stars and silver-obsidian circuits.',
    inspiration: 'Chaotic three-body orbital mechanics · liquid-mercury relativistic sculpture',
    swatch: ['#d4e8f8', '#c85028'],
    warmth: 74,
    zeissTint: 0.62,
    lightMood: 'opalescent_dawn',
    dreamBiome: 'trisol_syzygy_plain',
    dreamFilter: 'sophon_sky_circuit',
    dreamAtmosphere: 'droplet_fleet',
    cosmicSubject: 'trisol_droplet',
    spectralMode: 'cherenkov',
    overlay: 'sky_einstein_cross',
    lens: 0,
    stagePicks: {
      title: 'i', overseer_briefing: 'c', sky_optics: 'e',
      dialogue_sibling: 'd', dialogue_dream: 'c', dream_hub: 't', hibernation_instruments: 'j',
    },
    minigamePack: {
      sampleId: 'binary_mass_scale', choice: 'b', shell: 'astrolabe_ring', grade: 'sophon_circuit',
      alchemyB: 'liquid_mercury', alchemyBlend: 0.38,
      backdrop: 'spacetime_well', gameplayMode: 'drift_pursuit',
      summary: 'Sophon Sky-Circuit × Liquid Mercury 3D orbital sculptures over Curved Spacetime Web + Chaotic Drift Pursuit!',
    },
  },
  {
    id: 'dimensional_foil',
    badge: 'V4',
    name: 'Unfolded Foil & Hyper-Geometry',
    shortName: '2D Foil',
    tagline: 'Peripheral space flattening into luminous blueprint planes beneath a woven sky-lattice.',
    inspiration: 'Higher-dimensional stereographic projection · folded architectural prism optics',
    swatch: ['#48d8f0', '#9662ff'],
    warmth: 58,
    zeissTint: 0.78,
    lightMood: 'ultraviolet_midnight',
    dreamBiome: 'sophon_sky_lattice',
    dreamFilter: 'dimensional_foil_fold',
    dreamAtmosphere: 'droplet_fleet',
    cosmicSubject: 'quantum_monolith',
    spectralMode: 'ultraviolet_x',
    overlay: 'sky_spectral_prism_scanner',
    lens: 4,
    stagePicks: {
      title: 'g', overseer_briefing: 'e', sky_optics: 'g',
      dialogue_sibling: 'e', dialogue_dream: 'e', dream_hub: 'x', dream_pilgrimage: 'u', hibernation_instruments: 'h',
    },
    minigamePack: {
      sampleId: 'einstein_cross', choice: 'c', shell: 'foil_blueprint', grade: 'dimensional_foil',
      alchemyB: 'sophon_circuit', alchemyBlend: 0.38,
      backdrop: 'dimensional_foil_grid', gameplayMode: 'pulse_rhythm',
      summary: '2D-Foil Dimensional 3D optics over Dimensional Foil Plane + Foil Blueprint Reticle + Syzygy Pulse gameplay!',
    },
  },
  {
    id: 'solaris_tesseract',
    badge: 'V5',
    name: 'Sentient Ocean & Time-Tesseract',
    shortName: 'Solaris 5D',
    tagline: 'Living liquid-prism tidal refraction flowing through an infinite amber memory-string cathedral.',
    inspiration: 'Luminous oceanic memory mirrors · recursive temporal filament architecture',
    swatch: ['#44e0c4', '#f0a648'],
    warmth: 84,
    zeissTint: 0.24,
    lightMood: 'opalescent_dawn',
    dreamBiome: 'solaris_memory_tesseract',
    dreamFilter: 'solaris_liquid_prism',
    dreamAtmosphere: 'memory_frames',
    cosmicSubject: 'first_signal',
    spectralMode: 'opal_prism',
    overlay: 'sky_microlens_jwst',
    lens: 0,
    stagePicks: {
      title: 'b', overseer_briefing: 'd', sky_optics: 'd',
      dialogue_sibling: 'f', dialogue_dream: 'd', dream_hub: 'v', dream_pilgrimage: 'ab', hibernation_instruments: 'f',
    },
    minigamePack: {
      sampleId: 'spectral_prism', choice: 'b', shell: 'dream_bleed', grade: 'solaris_opal',
      alchemyB: 'opaline_caustics', alchemyBlend: 0.38,
      backdrop: 'sakura_sanctuary', gameplayMode: 'pulse_rhythm',
      summary: 'Solaris Liquid-Opal 3D optics over Dream Sakura Mist + Dream-Bleed Aperture + Syzygy Pulse gameplay!',
    },
  },
  {
    id: 'palomar_nocturne',
    badge: 'V6',
    name: 'Palomar Glass Nocturne',
    shortName: 'Palomar',
    tagline: 'Ultra-restrained archival cyanotype optics, multi-coated objective glass, and twilight mist.',
    inspiration: 'Classical Palomar Schmidt glass plates · Herschel Prussian-blue observatory prints',
    swatch: ['#245ea6', '#c6e6fa'],
    warmth: 68,
    zeissTint: 0.88,
    lightMood: 'glacial_cryo',
    dreamBiome: 'archive_nebula',
    dreamFilter: 'kintsugi_cyanotype',
    dreamAtmosphere: 'foucault_pendulums',
    cosmicSubject: 'glass_nebula_eye',
    spectralMode: 'default',
    overlay: 'sky_zeiss_outer_ring',
    lens: 0,
    stagePicks: {
      title: 'h', overseer_briefing: 'g', sky_optics: 'c',
      dialogue_sibling: 'f', dialogue_dream: 'f', dream_hub: 'h', hibernation_instruments: 'i',
    },
    minigamePack: {
      sampleId: 'michelson_fringe', choice: 'd', shell: 'blueprint_plate', grade: 'zeiss',
      backdrop: 'space', gameplayMode: 'three_pass',
      summary: 'Archival 2D Scientific Lab plates with 2.1× glass magnifying loupe + Darkroom Plate Grid.',
    },
  },
  {
    id: 'arrival_ink_monolith',
    badge: 'V7',
    name: 'Alpine Ink-Ring Monolith',
    shortName: 'Ink Monolith',
    tagline: 'Silent matte-obsidian slabs in alpine cloud mist with calligraphic circular smoke-ink logograms.',
    inspiration: 'Monolithic acoustic stillness · sumi-e ink geometry suspended in misty mountain air',
    swatch: ['#c9b89e', '#6f9ec2'],
    warmth: 86,
    zeissTint: 0.28,
    lightMood: 'default',
    dreamBiome: 'acoustic_monolith_fog',
    dreamFilter: 'arrival_ink_wash',
    dreamAtmosphere: 'calligraphic_ink_rings',
    cosmicSubject: 'acoustic_monolith',
    spectralMode: 'default',
    overlay: 'sky_zeiss_brass_ticks',
    lens: 0,
    stagePicks: {
      title: 'k', overseer_briefing: 'd', sky_optics: 'b',
      dialogue_sibling: 'd', dialogue_dream: 'c', dream_hub: 'y', dream_pilgrimage: 'y', hibernation_instruments: 'l',
    },
    minigamePack: {
      sampleId: 'wave_shaper', choice: 'b', shell: 'museum_plinth', grade: 'zeiss',
      alchemyB: 'sophon_circuit', alchemyBlend: 0.28,
      backdrop: 'arrival_mist_monoliths', gameplayMode: 'harmonic_cascade',
      summary: 'Acoustic standing-wave 3D sculpture inside Arrival Alpine Monoliths + Archival Plinth + 5-Overtone Harmonic Cascade!',
    },
  },
  {
    id: 'relativistic_horizon',
    badge: 'V8',
    name: 'Relativistic Tidal Horizon',
    shortName: 'Tidal Horizon',
    tagline: 'Colossal dual-arch spinning accretion singularity towering over frozen crystalline glass tidal waves.',
    inspiration: 'Relativistic Kerr gravitational lensing · monumental golden-to-Cherenkov ocean horizons',
    swatch: ['#f5a648', '#4cb8ff'],
    warmth: 90,
    zeissTint: 0.16,
    lightMood: 'default',
    dreamBiome: 'gargantua_tidal_pier',
    dreamFilter: 'gargantua_doppler_warp',
    dreamAtmosphere: 'chrono_sand_vortex',
    cosmicSubject: 'gargantua_tidal',
    spectralMode: 'default',
    overlay: 'sky_microlens_jwst',
    lens: 0,
    stagePicks: {
      title: 'l', overseer_briefing: 'b', sky_optics: 'd',
      dialogue_sibling: 'c', dialogue_dream: 'b', dream_hub: 'z', dream_pilgrimage: 'aa', hibernation_instruments: 'm',
    },
    minigamePack: {
      sampleId: 'gravity_slingshot', choice: 'b', shell: 'astrolabe_ring', grade: 'eclipse_corona',
      alchemyB: 'spice_mirage', alchemyBlend: 0.34,
      backdrop: 'spacetime_well', gameplayMode: 'drift_pursuit',
      summary: 'Relativistic spacetime funnel 3D rig in Eclipse-Mirage optics + Orbital Astrolabe Ring + Drift Pursuit!',
    },
  },
  {
    id: 'veiled_vigil_robed',
    badge: 'V9',
    name: 'Veiled Vigil & Robed Memory',
    shortName: 'Robed Vigil',
    tagline: 'Silent faceless hooded silhouettes dissolving into obsidian mirror-water mist beneath a candle-gold crescent eclipse.',
    inspiration: 'Monastic chiaroscuro & Caspar David Friedrich scale · wiped-memory silhouettes with zero legs',
    swatch: ['#e8a656', '#384666'],
    warmth: 88,
    zeissTint: 0.34,
    lightMood: 'default',
    dreamBiome: 'mirror_hall_robed_endless',
    dreamFilter: 'chiaroscuro_velvet_veil',
    dreamAtmosphere: 'robed_vigil_choir',
    cosmicSubject: 'veiled_sovereign_eclipse',
    spectralMode: 'default',
    overlay: 'dream_motes_robed_veil',
    lens: 0,
    stagePicks: {
      title: 'm', overseer_briefing: 'h', sky_optics: 'b',
      dialogue_sibling: 'b', dialogue_dream: 'h', dream_hub: 'ae', dream_pilgrimage: 'ac', hibernation_instruments: 'n',
    },
    minigamePack: {
      sampleId: 'constellation_recall', choice: 'b', shell: 'robed_vigil_shrine', grade: 'robed_candle_chiaroscuro',
      alchemyB: 'eclipse_corona', alchemyBlend: 0.34,
      backdrop: 'robed_vigil_sanctum', gameplayMode: 'anomaly_bleed_rush',
      summary: 'Nocturnal star-memory 3D sphere in Candlelight Chiaroscuro + Robed Vigil Sanctum + Shift-5 Anomaly Bleed Surge!',
    },
  },
  {
    id: 'hyperion_chrono_jade',
    badge: 'V10',
    name: 'Chronos Jade & Reverse Entropy',
    shortName: 'Chronos Jade',
    tagline: 'Canted emerald-jade temporal obelisks, upward-falling golden sand rivers, and engraved celestial sundials.',
    inspiration: 'Inverse-entropy time tombs · cloisonné emerald & gilt astronomical horology',
    swatch: ['#28c88c', '#f2b852'],
    warmth: 84,
    zeissTint: 0.42,
    lightMood: 'default',
    dreamBiome: 'chrono_jade_obelisks',
    dreamFilter: 'cloisonne_enamel',
    dreamAtmosphere: 'chrono_sand_vortex',
    cosmicSubject: 'chrono_jade_ring',
    spectralMode: 'biolum_abyss',
    overlay: 'sky_astrolabe_constellations',
    lens: 0,
    stagePicks: {
      title: 'n', overseer_briefing: 'f', sky_optics: 'f',
      dialogue_sibling: 'e', dialogue_dream: 'g', dream_hub: 'aa', dream_pilgrimage: 'aa', hibernation_instruments: 'o',
    },
    minigamePack: {
      sampleId: 'pulsar_echo', choice: 'b', shell: 'chrono_jade_sundial', grade: 'astral_gold_astrolabe',
      alchemyB: 'opaline_caustics', alchemyBlend: 0.36,
      backdrop: 'chrono_jade_sanctum', gameplayMode: 'harmonic_cascade',
      summary: 'Pulsar timing rings in Astral Gold Astrolabe × Opaline optics + Chronos Jade Sundial bezel + Chronos Jade Sanctum + 5-Overtone Harmonic Cascade!',
    },
  },
  {
    id: 'tesseract_gravity_strings',
    badge: 'V11',
    name: '5D Tesseract & Gravity Strings',
    shortName: '5D Tesseract',
    tagline: 'Soaring obsidian-brass 5D lattice arches, golden gravity-string memory filaments, and sacred filigree optics.',
    inspiration: 'Higher-dimensional memory libraries · sacred geometry & Poincaré hyperbolic optics',
    swatch: ['#f2a83c', '#54c4ff'],
    warmth: 86,
    zeissTint: 0.36,
    lightMood: 'default',
    dreamBiome: 'tesseract_gravity_cathedral',
    dreamFilter: 'sacred_geometric_lattice',
    dreamAtmosphere: 'celestial_glass_monoliths',
    cosmicSubject: 'tesseract_hypercube_core',
    spectralMode: 'default',
    overlay: 'overseer_tesseract_halo',
    lens: 0,
    stagePicks: {
      title: 'o', overseer_briefing: 'g', sky_optics: 'g',
      dialogue_sibling: 'f', dialogue_dream: 'g', dream_hub: 'ag', dream_pilgrimage: 'ag', hibernation_instruments: 'p',
    },
    minigamePack: {
      sampleId: 'michelson_fringe', choice: 'c', shell: 'celestial_gold_folio', grade: 'hyperbolic_escher_tile',
      alchemyB: 'astral_gold_astrolabe', alchemyBlend: 0.32,
      backdrop: 'dimensional_foil_grid', gameplayMode: 'pulse_rhythm',
      summary: 'Interferometry fringes in Hyperbolic Escher × Gold Astrolabe optics + Illuminated Celestial Folio + Syzygy Pulse Gate!',
    },
  },
  {
    id: 'bismuth_ophanim_crown',
    badge: 'V12',
    name: 'Iridescent Bismuth & Crown',
    shortName: 'Bismuth Trippy',
    tagline: 'Totally trippy stepped metallic bismuth crystals, concentric celestial crown rings, and liquid aurora horizons.',
    inspiration: 'Psychedelic thin-film crystal optics · sacred astronomical crown rings & bioluminescent reefs',
    swatch: ['#3ce8c4', '#e858c8'],
    warmth: 88,
    zeissTint: 0.24,
    lightMood: 'default',
    dreamBiome: 'bismuth_eclipse_sanctum',
    dreamFilter: 'bismuth_iridescent_prism',
    dreamAtmosphere: 'solar_crown_seraph_rings',
    cosmicSubject: 'bismuth_crystal_crown',
    spectralMode: 'opal_prism',
    overlay: 'sky_spectral_prism_scanner',
    lens: 0,
    stagePicks: {
      title: 'p', overseer_briefing: 'h', sky_optics: 'h',
      dialogue_sibling: 'f', dialogue_dream: 'h', dream_hub: 'ah', dream_pilgrimage: 'ah', hibernation_instruments: 'q',
    },
    minigamePack: {
      sampleId: 'spectral_prism', choice: 'b', shell: 'synesthesia_ring', grade: 'biolum_mycelium_glow',
      alchemyB: 'soap_iridescence', alchemyBlend: 0.42,
      backdrop: 'mirror_hall_infinity', gameplayMode: 'drift_pursuit',
      summary: '3D Prism Spectrum in Bioluminescent Mycelium × Thin-Film Soap optics + Mirror-Hall Sanctum + Chaotic Drift Pursuit!',
    },
  },
] as const;

export function buildGuidedConceptDecks(): GuidedConceptDeck[] {
  return VISUAL_THEME_PACKS.map((p) => ({
    id: p.id,
    badge: p.badge,
    name: p.name,
    shortName: p.shortName,
    tagline: p.tagline,
    steps: [
      { id: 'title', label: 'Title & Opening Cosmos', lookFor: `Evaluate 3D cosmic centerpiece (${p.cosmicSubject}), framing, and title restraint.` },
      { id: 'overseer_wakeup', label: 'Overseer Briefing', lookFor: 'Check clinical clarity, 3D orbital charts, and Layout A right-side voice ribbon.' },
      { id: 'sky_optics', label: 'Sky Optics & Reticle', lookFor: 'Verify the 18,000-star sky paired with this variant’s optical reticle & overlay language.' },
      { id: 'sibling_comms', label: 'Sibling 1420 Comms', lookFor: 'Check warmth vs cyan contrast, waveform telemetry, and emotional intimacy.' },
      { id: 'dialogue_dream', label: 'Dream Dialogue Portrait', lookFor: 'Verify wiped-impasto portrait mood, steam motion, and quiet typography.' },
      { id: 'dream_hub', label: 'Dream Hub World & Atmosphere', lookFor: `Walk around ${p.dreamBiome} with ${p.dreamFilter} + ${p.dreamAtmosphere} (try 🎮 Play Dream!).` },
      { id: 'dream_walk_mirror', label: 'Pilgrimage Walk & Cooling', lookFor: 'Walk toward the mirror shrine and slide Warmth 90% → 28% to feel permanent pruning.' },
      {
        id: 'minigames',
        label: 'Minigame Views, Layout & Gameplay',
        lookFor: p.minigamePack.summary,
        minigameLink: `?minigamestudio=1&pack=${p.id}&guided=1`,
      },
      { id: 'hibernation_instruments', label: 'Cryo Hibernation Coda', lookFor: 'Feel the quiet restraint after all the color — 5-year sleep & live Warmth readout.' },
    ],
  }));
}

export function findVisualThemePack(id: VisualThemePackId): VisualThemePack {
  return VISUAL_THEME_PACKS.find((p) => p.id === id) ?? VISUAL_THEME_PACKS[0];
}

export function resolveThemePackStageVariant(pack: VisualThemePack, stageId: StageId): VariantKey {
  switch (stageId) {
    case 'title': return pack.stagePicks.title;
    case 'overseer_wakeup': return pack.stagePicks.overseer_briefing;
    case 'sibling_comms': return pack.stagePicks.dialogue_sibling;
    case 'dialogue_dream': return pack.stagePicks.dialogue_dream;
    case 'sky_optics': return pack.stagePicks.sky_optics;
    case 'hibernation_instruments': return pack.stagePicks.hibernation_instruments;
    case 'dream_hub':
      return pack.stagePicks.dream_hub;
    case 'dream_walk_kitchen':
    case 'dream_walk_mirror':
    case 'dream_walk_threshold':
      return pack.stagePicks.dream_pilgrimage ?? pack.stagePicks.dream_hub;
  }
}
