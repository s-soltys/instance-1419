import type { CosmicSpectralMode } from './models/cosmicModels';
import type { DreamAtmosphereFxId } from './models/dreamAtmosphereFx';
import type { DreamBiomeId } from './models/dreamWalkModels';
import type { CosmicSubjectKind } from './renderers/CosmicStageRenderer';
import type { OverlayEffectKind } from './renderers/OverlayEffectsCanvas';
import type { DreamLightMoodId, DreamPrismFoldMode, EerieFilterId, StageId, VariantKey } from './types';
import type { MinigameLayoutShellId, MinigameOpticalGradeId, MinigameViewChoice } from '../minigames/views/minigameViewCatalog';
import type { Minigame3DBackdropId } from '../minigames/views/mg3dStageBackdrop';
import type { GameplayModeId } from '../minigames/views/MinigameGameplayLab';
import type { GuidedConceptDeck } from '../shared/GuidedConceptTourBar';

export type VisualThemePackId =
  | 'hybrid_0xa'
  | 'dune_monumental'
  | 'three_sun_syzygy'
  | 'dimensional_foil'
  | 'sakura_cloud'
  | 'arrival_ink_monolith'
  | 'relativistic_horizon'
  | 'bismuth_aurora';

export type ThemePackDreamBiomeId = DreamBiomeId;
export type ThemePackDreamFilterId = EerieFilterId;
export type ThemePackDreamAtmosphereId = DreamAtmosphereFxId;
export type ThemePackCosmicSubjectId = CosmicSubjectKind;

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

/** Eight cohesive full-game visual direction packs composed exclusively from approved and loved effects. */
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
    dreamBiome: 'last_meridian',
    dreamFilter: 'velvet_phosphene',
    dreamAtmosphere: 'none',
    cosmicSubject: 'first_signal',
    spectralMode: 'default',
    overlay: 'sky_zeiss',
    lens: 0,
    stagePicks: {
      title: 'c', overseer_briefing: 'b', sky_optics: '0',
      dialogue_sibling: 'f', dialogue_dream: 'b', dream_hub: 'a', hibernation_instruments: 'c',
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
    name: 'Wind-Organ Basalt Cathedral',
    shortName: 'Basalt Dune',
    tagline: 'Colossal desert eclipse, carved basalt megastructures, and upward-drifting golden sand.',
    inspiration: 'Brutalist sandstone monumentality · atmospheric Rayleigh bronze haze',
    swatch: ['#e08b36', '#3d281c'],
    warmth: 88,
    zeissTint: 0.08,
    lightMood: 'golden_hour',
    dreamBiome: 'brutalist_desert_cathedral',
    dreamFilter: 'turner_stormlight',
    dreamAtmosphere: 'chrono_sand_vortex',
    cosmicSubject: 'gargantua_tidal',
    spectralMode: 'infrared',
    overlay: 'sky_zeiss',
    lens: 0,
    stagePicks: {
      title: 'l', overseer_briefing: 'f', sky_optics: '0',
      dialogue_sibling: 'd', dialogue_dream: 'a', dream_hub: 'w', dream_pilgrimage: 'w', hibernation_instruments: 'm',
    },
    minigamePack: {
      sampleId: 'coronagraph_mask', choice: 'b', shell: 'monolith_slit', grade: 'spice_mirage',
      alchemyB: 'infrared', alchemyBlend: 0.35,
      backdrop: 'dome', gameplayMode: 'three_pass',
      summary: 'Desert Spice Mirage 3D optics + Monolith Basalt Aperture shell + Solar Coronagraph.',
    },
  },
  {
    id: 'three_sun_syzygy',
    badge: 'V3',
    name: 'Three-Sun Syzygy Plain',
    shortName: '3-Sun Syzygy',
    tagline: 'Three orbiting suns over endless mirror flats with iridescent star-moths and Cauchy prism light.',
    inspiration: 'Chaotic three-body orbital mechanics · Aerochrome infrared sky flats',
    swatch: ['#d4e8f8', '#c85028'],
    warmth: 74,
    zeissTint: 0.62,
    lightMood: 'opalescent_dawn',
    dreamBiome: 'trisol_syzygy_plain',
    dreamFilter: 'aerochrome_kirlian',
    dreamAtmosphere: 'prism_butterflies',
    cosmicSubject: 'first_signal',
    spectralMode: 'cherenkov',
    overlay: 'sky_zeiss',
    lens: 0,
    stagePicks: {
      title: 'b', overseer_briefing: 'c', sky_optics: '0',
      dialogue_sibling: 'e', dialogue_dream: 'c', dream_hub: 't', hibernation_instruments: 'e',
    },
    minigamePack: {
      sampleId: 'binary_mass_scale', choice: 'b', shell: 'polar_radar', grade: 'prism_chromatic',
      alchemyB: 'cyanotype', alchemyBlend: 0.34,
      backdrop: 'dome', gameplayMode: 'drift_pursuit',
      summary: 'Cauchy Prism 3D orbital sculptures + Polar Astrometric Radar shell + Chaotic Drift Pursuit.',
    },
  },
  {
    id: 'dimensional_foil',
    badge: 'V4',
    name: '2D-Foil & Sky-Circuit',
    shortName: '2D Foil',
    tagline: 'Peripheral space flattening into crystalline blueprint planes beneath a woven sky-lattice.',
    inspiration: 'Higher-dimensional stereographic projection · crystalline cyanotype optics',
    swatch: ['#48d8f0', '#9662ff'],
    warmth: 58,
    zeissTint: 0.78,
    lightMood: 'ultraviolet_midnight',
    dreamBiome: 'two_d_foil_horizon',
    dreamFilter: 'crystalline_borealis',
    dreamAtmosphere: 'none',
    cosmicSubject: 'glass_nebula_eye',
    spectralMode: 'ultraviolet_x',
    overlay: 'sky_zeiss',
    lens: 4,
    stagePicks: {
      title: 'h', overseer_briefing: 'b', sky_optics: '0',
      dialogue_sibling: 'e', dialogue_dream: 'c', dream_hub: 'x', dream_pilgrimage: 'u', hibernation_instruments: 'i',
    },
    minigamePack: {
      sampleId: 'einstein_cross', choice: 'c', shell: 'blueprint_plate', grade: 'cyanotype',
      alchemyB: 'prism_chromatic', alchemyBlend: 0.38,
      backdrop: 'dome', gameplayMode: 'pulse_rhythm',
      summary: 'Prussian Cyanotype × Cauchy Prism 3D optics + Darkroom Plate Grid + Syzygy Pulse gameplay.',
    },
  },
  {
    id: 'sakura_cloud',
    badge: 'V5',
    name: 'Sakura & Cloud-Step Reverie',
    shortName: 'Sakura Cloud',
    tagline: 'Amber sakura boughs, floating cloud-step temples, and Chagall cobalt velvet gouache.',
    inspiration: 'Nocturnal gouache storybook warmth · luminous blossom petals over calm water',
    swatch: ['#f0a668', '#2954d6'],
    warmth: 90,
    zeissTint: 0.24,
    lightMood: 'opalescent_dawn',
    dreamBiome: 'amber_sakura_observatory',
    dreamFilter: 'chagall_gouache',
    dreamAtmosphere: 'prism_butterflies',
    cosmicSubject: 'glass_nebula_eye',
    spectralMode: 'solarized',
    overlay: 'sky_zeiss',
    lens: 0,
    stagePicks: {
      title: 'h', overseer_briefing: 'f', sky_optics: '0',
      dialogue_sibling: 'f', dialogue_dream: 'a', dream_hub: 'q', dream_pilgrimage: 'n', hibernation_instruments: 'i',
    },
    minigamePack: {
      sampleId: 'spectral_prism', choice: 'b', shell: 'synesthesia_ring', grade: 'chagall_gouache',
      alchemyB: 'oneiric_dream', alchemyBlend: 0.40,
      backdrop: 'dome', gameplayMode: 'pulse_rhythm',
      summary: 'Chagall Cobalt Gouache × Oneiric Dream 3D optics + Synesthetic Aurora Ring.',
    },
  },
  {
    id: 'arrival_ink_monolith',
    badge: 'V6',
    name: 'Alpine Ink-Ring Monolith',
    shortName: 'Ink Monolith',
    tagline: 'Silent matte-obsidian slabs in alpine cloud mist with sumi-e ink-wash atmosphere.',
    inspiration: 'Monolithic acoustic stillness · sumi-e ink geometry suspended in misty mountain air',
    swatch: ['#c9b89e', '#6f9ec2'],
    warmth: 86,
    zeissTint: 0.28,
    lightMood: 'default',
    dreamBiome: 'acoustic_monolith_fog',
    dreamFilter: 'arrival_ink_wash',
    dreamAtmosphere: 'none',
    cosmicSubject: 'acoustic_monolith',
    spectralMode: 'default',
    overlay: 'sky_zeiss',
    lens: 0,
    stagePicks: {
      title: 'k', overseer_briefing: 'b', sky_optics: '0',
      dialogue_sibling: 'd', dialogue_dream: 'b', dream_hub: 'y', dream_pilgrimage: 'y', hibernation_instruments: 'l',
    },
    minigamePack: {
      sampleId: 'wave_shaper', choice: 'b', shell: 'telemetry_arc', grade: 'zeiss',
      alchemyB: 'cyanotype', alchemyBlend: 0.24,
      backdrop: 'dome', gameplayMode: 'harmonic_cascade',
      summary: 'Acoustic standing-wave 3D sculpture + Curved Telemetry Arc + 5-Overtone Harmonic Cascade.',
    },
  },
  {
    id: 'relativistic_horizon',
    badge: 'V7',
    name: 'Relativistic Tidal Horizon',
    shortName: 'Tidal Horizon',
    tagline: 'Colossal dual-arch spinning accretion singularity towering over frozen crystalline tidal waves.',
    inspiration: 'Relativistic Kerr gravitational lensing · monumental golden-to-Cherenkov ocean horizons',
    swatch: ['#f5a648', '#4cb8ff'],
    warmth: 90,
    zeissTint: 0.16,
    lightMood: 'default',
    dreamBiome: 'gargantua_tidal_pier',
    dreamFilter: 'thermal_aurora',
    dreamAtmosphere: 'chrono_sand_vortex',
    cosmicSubject: 'gargantua_tidal',
    spectralMode: 'default',
    overlay: 'sky_zeiss',
    lens: 0,
    stagePicks: {
      title: 'l', overseer_briefing: 'b', sky_optics: '0',
      dialogue_sibling: 'f', dialogue_dream: 'b', dream_hub: 'z', dream_pilgrimage: 'z', hibernation_instruments: 'm',
    },
    minigamePack: {
      sampleId: 'gravity_slingshot', choice: 'b', shell: 'brass_ocular', grade: 'infrared',
      alchemyB: 'spice_mirage', alchemyBlend: 0.34,
      backdrop: 'dome', gameplayMode: 'drift_pursuit',
      summary: 'Relativistic spacetime funnel 3D rig in JWST Infrared × Spice Mirage + Brass Ocular Eyepiece.',
    },
  },
  {
    id: 'bismuth_aurora',
    badge: 'V8',
    name: 'Iridescent Bismuth & Liquid Aurora',
    shortName: 'Bismuth Aurora',
    tagline: 'Stepped metallic bismuth crystals, glowing mycelium star-forests, and chromatic liquid aurora.',
    inspiration: 'Psychedelic thin-film crystal optics · bioluminescent canopy reefs',
    swatch: ['#3ce8c4', '#e858c8'],
    warmth: 88,
    zeissTint: 0.24,
    lightMood: 'default',
    dreamBiome: 'bismuth_eclipse_sanctum',
    dreamFilter: 'hyper_chromatic_aurora',
    dreamAtmosphere: 'prism_butterflies',
    cosmicSubject: 'gargantua_tidal',
    spectralMode: 'crimson_horizon',
    overlay: 'sky_zeiss',
    lens: 0,
    stagePicks: {
      title: 'l', overseer_briefing: 'f', sky_optics: '0',
      dialogue_sibling: 'f', dialogue_dream: 'c', dream_hub: 'ah', dream_pilgrimage: 'k', hibernation_instruments: 'm',
    },
    minigamePack: {
      sampleId: 'spectral_prism', choice: 'b', shell: 'synesthesia_ring', grade: 'oneiric_dream',
      alchemyB: 'prism_chromatic', alchemyBlend: 0.42,
      backdrop: 'dome', gameplayMode: 'drift_pursuit',
      summary: '3D Prism Spectrum in Oneiric Dream × Cauchy Prism optics + Synesthetic Aurora Ring.',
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
      { id: 'title', label: 'Title & Opening Cosmos', lookFor: 'Judge the 3D cosmic centerpiece, negative space, and title restraint. Drag to orbit.' },
      { id: 'overseer_wakeup', label: 'Overseer Briefing', lookFor: 'Check the clinical clarity, 3D orbital diagrams, and right-side dialogue layout.' },
      { id: 'sky_optics', label: 'Sky Optics & Reticle', lookFor: 'See how this variant’s optical reticle sits over the live 18,000-star sky.' },
      { id: 'sibling_comms', label: 'Sibling 1420 Comms', lookFor: 'Judge the warm-versus-cyan contrast, waveform feel, and emotional intimacy.' },
      { id: 'dialogue_dream', label: 'Dream Dialogue Portrait', lookFor: 'Feel the wiped-oil portrait mood, subtle motion, and quiet typography.' },
      { id: 'dream_hub', label: 'Dream World & Atmosphere', lookFor: 'Use WASD or drag to look around this 3D dream hub — judge scale, color, and mood.' },
      { id: 'dream_walk_mirror', label: 'Mirror Pilgrimage & Cooling', lookFor: 'Approach the mirror shrine and imagine Warmth cooling permanently across the run.' },
      {
        id: 'minigames',
        label: 'Minigame Style & Layout',
        lookFor: p.minigamePack.summary,
        minigameLink: `?minigamestudio=1&pack=${p.id}&guided=1`,
      },
      { id: 'hibernation_instruments', label: 'Cryo Hibernation Coda', lookFor: 'Feel the quiet restraint after all the color — 5-year sleep & calm Warmth readout.' },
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
