import type { CosmicSpectralMode } from './models/cosmicModels';
import type { DreamAtmosphereFxId } from './models/dreamAtmosphereFx';
import type {
  DreamLandmarkId,
  DreamLightMoodId,
  DreamPrismFoldMode,
  EerieFilterId,
  EerieFilterSpec,
  OverseerPhaseId,
  StageId,
  StageSpec,
  StudioStoreData,
  VariantKey,
  VariantSpec,
} from './types';

export interface TrippyLabRecipe {
  rank: number;
  tag: string;
  title: string;
  stageId: StageId;
  variant: VariantKey;
  filter: EerieFilterId;
  leftFilter?: EerieFilterId;
  blendMix?: number;
  intensity: number;
  warmthPct: number;
  atmosphereFx?: DreamAtmosphereFxId;
  lightMood?: DreamLightMoodId;
  prismFold?: DreamPrismFoldMode;
  camRigMode?: 'eye' | 'levitate' | 'aerial';
  chromaDrift?: boolean;
  dreamWarp?: boolean;
  cosmicSpectral?: CosmicSpectralMode;
  note: string;
}

/** Curated Trippy Lab recipes built exclusively from approved & loved filters, biomes, lenses, and phenomena. */
export const TRIPPY_LAB_RECIPES: readonly TrippyLabRecipe[] = [
  {
    rank: 1,
    tag: '01 · VELVET PHOSPHENE',
    title: 'Last Meridian Nebular Veil',
    stageId: 'dream_hub',
    variant: 'a',
    filter: 'velvet_phosphene',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'prism_butterflies',
    note: 'Closed-eye bioluminescent phosphene ribbons drifting across Last Meridian with iridescent morpho star-moths.',
  },
  {
    rank: 2,
    tag: '02 · AEROCHROME SYZYGY',
    title: 'Three-Sun Crimson Salt Flats',
    stageId: 'dream_hub',
    variant: 't',
    filter: 'aerochrome_kirlian',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'prism_butterflies',
    note: 'Kodak Aerochrome rose-crimson infrared horizon across the three-sun mirror plain.',
  },
  {
    rank: 3,
    tag: '03 · THERMAL AURORA',
    title: 'Sakura Observatory Heat-Bloom',
    stageId: 'dream_hub',
    variant: 'q',
    filter: 'thermal_aurora',
    intensity: 0.88,
    warmthPct: 90,
    atmosphereFx: 'prism_butterflies',
    note: 'Radiant Turrell isotherm glow warming dusk sakura blossoms and brass astrolabe arcs.',
  },
  {
    rank: 4,
    tag: '04 · CRYSTALLINE BOREALIS',
    title: 'Floating Cloud-Step Aurora',
    stageId: 'dream_hub',
    variant: 'n',
    filter: 'crystalline_borealis',
    intensity: 0.9,
    warmthPct: 90,
    camRigMode: 'levitate',
    note: 'Refractive diamond-quartz edge facets and emerald-violet Northern Lights over floating cloud steps.',
  },
  {
    rank: 5,
    tag: '05 · CHROMATIC LIQUID AURORA',
    title: 'Bismuth Eclipse Liquid Sky',
    stageId: 'dream_walk_mirror',
    variant: 'ah',
    filter: 'hyper_chromatic_aurora',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'prism_butterflies',
    note: 'Teal, magenta & molten-gold liquid aurora curtains reflected across stepped bismuth terraces.',
  },
  {
    rank: 6,
    tag: '06 · DROSTE PORTAL',
    title: 'Recursive Mycelium Star-Forest',
    stageId: 'dream_hub',
    variant: 'k',
    filter: 'thermal_aurora',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'prism_butterflies',
    prismFold: 4,
    note: 'Log-polar Droste portal spiraling glowing umbrella mycelium canopies around a navigable mirror core.',
  },
  {
    rank: 7,
    tag: '07 · IMPASTO REVERIE',
    title: 'Two Cups in Wet Oil Paint',
    stageId: 'dream_walk_kitchen',
    variant: 'q',
    filter: 'impasto_reverie',
    intensity: 0.88,
    warmthPct: 90,
    note: 'Directional Kuwahara oil brushwork illuminating the steaming kitchen shrine under amber sakura.',
  },
  {
    rank: 8,
    tag: '08 · ARRIVAL INK-MIST',
    title: 'Alpine Acoustic Monolith Fog',
    stageId: 'dream_hub',
    variant: 'y',
    filter: 'arrival_ink_wash',
    intensity: 0.88,
    warmthPct: 86,
    note: 'Monochrome calligraphic sumi-e mist drifting past silent matte-obsidian slabs.',
  },
  {
    rank: 9,
    tag: '09 · TURNER STORM-LIGHT',
    title: 'Wind-Organ Basalt Cathedral',
    stageId: 'dream_hub',
    variant: 'w',
    filter: 'turner_stormlight',
    intensity: 0.9,
    warmthPct: 88,
    atmosphereFx: 'chrono_sand_vortex',
    lightMood: 'golden_hour',
    note: 'Incandescent sulfur-gold crepuscular shafts pouring across monumental desert basalt ribs and rising sand.',
  },
  {
    rank: 10,
    tag: '10 · CHAGALL VELVET GOUACHE',
    title: 'Escher Aqueducts Nocturne',
    stageId: 'dream_walk_mirror',
    variant: 'l',
    filter: 'chagall_gouache',
    intensity: 0.9,
    warmthPct: 90,
    prismFold: 3,
    note: 'Lapis and cadmium-gold gouache over gravity-defying Escher staircases inside an inverted double horizon.',
  },
  {
    rank: 11,
    tag: '11 · STARGATE × PALIMPSEST',
    title: 'Relativistic Tidal Pier Echoes',
    stageId: 'dream_walk_mirror',
    variant: 'z',
    filter: 'abyssal_stargate',
    leftFilter: 'lucid_palimpsest',
    blendMix: 0.48,
    intensity: 0.9,
    warmthPct: 72,
    atmosphereFx: 'chrono_sand_vortex',
    note: 'Double-exposure memory ghosts braided into gravitational Stargate streaks above frozen tidal waves.',
  },
  {
    rank: 12,
    tag: '12 · CHANDRA X-RAY QUASAR',
    title: 'Relativistic Polar Synchrotron Horizon',
    stageId: 'title',
    variant: 'e',
    filter: 'velvet_phosphene',
    intensity: 0.82,
    warmthPct: 90,
    cosmicSpectral: 'ultraviolet_x',
    note: 'Twin helical synchrotron plasma jets erupting along the black hole spin axis over 18,000 real stars.',
  },
] as const;

export interface CinemaTourChapter {
  index: number;
  tag: string;
  title: string;
  caption: string;
  durationMs: number;
  stageId: StageId;
  variant: VariantKey;
  filter?: EerieFilterId;
  leftFilter?: 'raw' | EerieFilterId;
  splitX?: number;
  blend?: boolean;
  intensity?: number;
  warmthPct?: number;
  atmosphereFx?: DreamAtmosphereFxId;
  lightMood?: DreamLightMoodId;
  prismFold?: DreamPrismFoldMode;
  camRigMode?: 'eye' | 'levitate' | 'aerial';
  chromaDrift?: boolean;
  dreamWarp?: boolean;
  cosmicSpectral?: CosmicSpectralMode;
  landmark?: DreamLandmarkId;
  triggerPulse?: boolean;
  triggerFlare?: boolean;
}

export const CINEMA_TOUR_CHAPTERS: readonly CinemaTourChapter[] = [
  {
    index: 1,
    tag: '01 · OPENING COSMOS',
    title: 'Relativistic Dual-Arch Horizon',
    caption: 'Spinning Kerr gravitational lensing over 18,000 real Hipparcos stars.',
    durationMs: 7500,
    stageId: 'title',
    variant: 'l',
    triggerFlare: true,
  },
  {
    index: 2,
    tag: '02 · OVERSEER BRIEFING',
    title: '10-LY Survey Net & Zeiss Glass',
    caption: '32-beacon spherical survey lattice framed by restrained Zeiss optical calipers.',
    durationMs: 7500,
    stageId: 'overseer_wakeup',
    variant: 'b',
  },
  {
    index: 3,
    tag: '03 · SIBLING 1420',
    title: 'Gravitational Echo Rings',
    caption: 'Fourteen light-minutes of silence across deep-field starlight.',
    durationMs: 7000,
    stageId: 'sibling_comms',
    variant: 'f',
  },
  {
    index: 4,
    tag: '04 · DREAM PORTRAIT',
    title: 'The Face Memory Wiped Away',
    caption: 'Preserved oil-impasto portrait with whisper steam and gentle dust motes.',
    durationMs: 7000,
    stageId: 'dialogue_dream',
    variant: 'b',
    warmthPct: 90,
  },
  {
    index: 5,
    tag: '05 · THREE-SUN SYZYGY',
    title: 'Aerochrome Mirror Flats',
    caption: 'Three orbiting suns over endless mirror water with iridescent star-moths.',
    durationMs: 8500,
    stageId: 'dream_hub',
    variant: 't',
    filter: 'aerochrome_kirlian',
    intensity: 0.88,
    warmthPct: 90,
    atmosphereFx: 'prism_butterflies',
    triggerPulse: true,
  },
  {
    index: 6,
    tag: '06 · SAKURA OBSERVATORY',
    title: 'Velvet Thermal Aurora',
    caption: 'Dusk sakura blossoms and suspended brass arcs glowing in radiant thermal contours.',
    durationMs: 8500,
    stageId: 'dream_walk_kitchen',
    variant: 'q',
    filter: 'thermal_aurora',
    intensity: 0.86,
    warmthPct: 90,
    landmark: 'kitchen',
  },
  {
    index: 7,
    tag: '07 · MYCELIUM STAR-FOREST',
    title: 'Droste Infinite Portal',
    caption: 'Bioluminescent canopies curving into a conformal Droste horizon around the mirror.',
    durationMs: 8500,
    stageId: 'dream_walk_mirror',
    variant: 'k',
    filter: 'crystalline_borealis',
    intensity: 0.9,
    warmthPct: 90,
    prismFold: 4,
    landmark: 'mirror',
    triggerPulse: true,
  },
  {
    index: 8,
    tag: '08 · PERMANENT PRUNE',
    title: 'Last Meridian Cooling to 28%',
    caption: 'Velvet phosphene veins drain to glacial blue as warmth steps down permanently.',
    durationMs: 8000,
    stageId: 'dream_walk_threshold',
    variant: 'a',
    filter: 'velvet_phosphene',
    intensity: 0.88,
    warmthPct: 28,
    landmark: 'threshold',
    triggerPulse: true,
  },
] as const;

export const DREAM_ATMOSPHERE_FX: ReadonlyArray<{ id: DreamAtmosphereFxId; label: string }> = [
  { id: 'none', label: 'Atmos: Default' },
  { id: 'prism_butterflies', label: 'Atmos: 🦋 Morpho Star-Moths' },
  { id: 'chrono_sand_vortex', label: 'Atmos: ⏳ Rising Sand & Sundials' },
];

export const DREAM_PRISM_MODES: ReadonlyArray<{ id: DreamPrismFoldMode; label: string }> = [
  { id: 0, label: 'Lens: Normal' },
  { id: 1, label: 'Lens: ◈ 3-Fold Prism' },
  { id: 2, label: 'Lens: ✳ 6-Fold Mandala' },
  { id: 3, label: 'Lens: ⇅ Escher Horizon' },
  { id: 4, label: 'Lens: ✦ Droste Portal' },
  { id: 5, label: 'Lens: ◎ IMAX Fisheye' },
  { id: 6, label: 'Lens: ◐ Poincaré Disk' },
  { id: 8, label: 'Lens: ✺ 8-Fold Rose Mandala' },
  { id: 9, label: 'Lens: ◌ Einstein-Ring Warp' },
  { id: 10, label: 'Lens: ⧖ Möbius Spiral' },
  { id: 11, label: 'Lens: ✧ 12-Facet Prism' },
  { id: 13, label: 'Lens: ◈ Diamond Split-Prism' },
  { id: 14, label: 'Lens: 🫧 Mercury Mirror-Ball' },
];

export interface QuadMatrixSet {
  id: number;
  label: string;
  filters: [EerieFilterId, EerieFilterId, EerieFilterId, EerieFilterId];
}

/** 5 curated 60 FPS 2x2 Quad Matrix filter quartets spanning all 19 kept dream shaders. */
export const QUAD_MATRIX_SETS: readonly QuadMatrixSet[] = [
  {
    id: 0,
    label: '1/5 · Loved Signatures',
    filters: ['velvet_phosphene', 'aerochrome_kirlian', 'thermal_aurora', 'crystalline_borealis'],
  },
  {
    id: 1,
    label: '2/5 · Painterly & Gouache',
    filters: ['impasto_reverie', 'turner_stormlight', 'chagall_gouache', 'copperplate_etching'],
  },
  {
    id: 2,
    label: '3/5 · Optical & Liquid',
    filters: ['lucid_palimpsest', 'shimmer_refraction', 'abyssal_stargate', 'melting_solarium'],
  },
  {
    id: 3,
    label: '4/5 · Ink, Silk & Soap-Film',
    filters: ['bioluminescent_sumie', 'batik_silk', 'prismatic_soapfilm', 'arrival_ink_wash'],
  },
  {
    id: 4,
    label: '5/5 · Bismuth, Gold-Leaf & Aurora',
    filters: ['bismuth_iridescent_prism', 'astral_gold_leaf_wash', 'hyper_chromatic_aurora', 'velvet_phosphene'],
  },
];

export const DREAM_LIGHT_MOODS: ReadonlyArray<{ id: DreamLightMoodId; label: string }> = [
  { id: 'default', label: 'Light: Biome Default' },
  { id: 'blood_eclipse', label: 'Light: Blood Eclipse' },
  { id: 'ultraviolet_midnight', label: 'Light: UV Midnight' },
  { id: 'golden_hour', label: 'Light: Golden Hour' },
  { id: 'glacial_cryo', label: 'Light: Glacial Cryo' },
  { id: 'opalescent_dawn', label: 'Light: Opalescent Dawn' },
];

export interface OpusCuratedPreset {
  rank: number;
  chapterTag: string;
  title: string;
  stageId: StageId;
  variant: VariantKey;
  filter?: EerieFilterId;
  intensity?: number;
  warmthPct?: number;
  landmark?: DreamLandmarkId;
  quote: string;
}

export const OPUS_CURATED_PRESETS: readonly OpusCuratedPreset[] = [
  {
    rank: 1,
    chapterTag: '01 · OPENING COSMOS',
    title: 'Relativistic Dual-Arch Horizon',
    stageId: 'title',
    variant: 'l',
    quote: 'Kerr gravitational lensing suspended over 18,000 real stars with quiet editorial restraint.',
  },
  {
    rank: 2,
    chapterTag: '02 · ACROSS THE TABLE',
    title: 'The Face Memory Wiped Away',
    stageId: 'dialogue_dream',
    variant: 'b',
    warmthPct: 88,
    quote: 'The face is wiped away, but the hands and the steam are not. That is how memory keeps a person.',
  },
  {
    rank: 3,
    chapterTag: '03 · IMPASTO REVERIE',
    title: 'Two Cups Under Sakura',
    stageId: 'dream_walk_kitchen',
    variant: 'q',
    filter: 'impasto_reverie',
    intensity: 0.86,
    warmthPct: 90,
    landmark: 'kitchen',
    quote: 'The same table, now a painting you can walk up to. Two cups still steaming, two empty chairs.',
  },
  {
    rank: 4,
    chapterTag: '04 · THERMAL AURORA',
    title: 'Floating Cloud-Step Sanctuary',
    stageId: 'dream_hub',
    variant: 'n',
    filter: 'thermal_aurora',
    intensity: 0.88,
    warmthPct: 90,
    quote: 'Radiant spectral heat-bloom turning cloud steps and water reflections into a quiet Turrell room.',
  },
  {
    rank: 5,
    chapterTag: '05 · LUCID PALIMPSEST',
    title: 'Three Mirrors, One Turning Head',
    stageId: 'dream_walk_mirror',
    variant: 'c',
    filter: 'lucid_palimpsest',
    intensity: 0.9,
    warmthPct: 90,
    quote: 'Turn your head and the world lags behind: three mirrors, copper and blue ghosts, koi drawn out into streaks.',
  },
  {
    rank: 6,
    chapterTag: '06 · CRYSTALLINE BOREALIS',
    title: 'Drowned Cathedral Under Aurora',
    stageId: 'dream_walk_mirror',
    variant: 'd',
    filter: 'crystalline_borealis',
    intensity: 0.88,
    warmthPct: 90,
    quote: 'Refractive ice-crystal facets catching emerald aurora across the flooded ribs toward the mirror.',
  },
  {
    rank: 7,
    chapterTag: '07 · VELVET PHOSPHENE',
    title: 'Warmth Leaves the Room',
    stageId: 'dream_walk_threshold',
    variant: 'a',
    filter: 'velvet_phosphene',
    intensity: 0.89,
    warmthPct: 28,
    quote: 'The room never changes shape. Magenta veins drain to ice blue, and the white door stays exactly as bright.',
  },
  {
    rank: 8,
    chapterTag: '08 · CRYO CODA',
    title: 'One Small Ring, Five Years',
    stageId: 'hibernation_instruments',
    variant: 'c',
    warmthPct: 28,
    quote: 'After all that color, one small silver ring in the dark and a five-year sleep. The restraint is what lands.',
  },
] as const;

/** 19 approved & loved Dream Shaders (filmic_clean remains internal mode 0 for clean previews & Split Before). */
export const EERIE_FILTERS: readonly EerieFilterSpec[] = [
  {
    id: 'impasto_reverie',
    category: 'psychedelic',
    label: '2 · Impasto Reverie',
    swatch: ['#e0944c', '#5878a8'],
    shortDesc: 'Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt.',
  },
  {
    id: 'lucid_palimpsest',
    category: 'psychedelic',
    label: '4 · Lucid Palimpsest',
    swatch: ['#d98850', '#589ce0'],
    shortDesc: 'Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons.',
  },
  {
    id: 'velvet_phosphene',
    category: 'psychedelic',
    label: '5 · Velvet Phosphene',
    swatch: ['#e04ca8', '#68c8ff'],
    shortDesc: 'Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%.',
  },
  {
    id: 'shimmer_refraction',
    category: 'psychedelic',
    label: '6 · Shimmer Refraction',
    swatch: ['#6eead4', '#e8a2ff'],
    shortDesc: 'Annihilation-inspired living prism: breathing depth-warped air, soap-film edge iridescence & curved peripheral crystal echoes.',
  },
  {
    id: 'abyssal_stargate',
    category: 'psychedelic',
    label: '8 · Abyssal Stargate',
    swatch: ['#5b34e0', '#38d8f0'],
    shortDesc: 'Relativistic gravitational dream-lens pulling horizons into concentric mandala mist & long iridescent koi light-ribbons.',
  },
  {
    id: 'melting_solarium',
    category: 'psychedelic',
    label: '9 · Melting Solarium',
    swatch: ['#f05a32', '#28d4c8'],
    shortDesc: '1960s liquid mineral-oil projection in 3D: swirling advection currents, orchid-vermilion-turquoise glaze & sunlit meniscus rings.',
  },
  {
    id: 'bioluminescent_sumie',
    category: 'psychedelic',
    label: '10 · Bioluminescent Sumi-e',
    swatch: ['#20e2c8', '#f26a92'],
    shortDesc: 'Wet Japanese ink-wash bleeding across mulberry rice paper with glowing deep-sea cyan-coral silhouette fire & abyssal spores.',
  },
  {
    id: 'aerochrome_kirlian',
    category: 'psychedelic',
    label: '12 · Aerochrome Kirlian',
    swatch: ['#f02e56', '#4ce2f0'],
    shortDesc: 'Kodak Aerochrome crimson-rose infrared film stock radiating electric cyan-gold Kirlian corona halos off 3D silhouettes.',
  },
  {
    id: 'copperplate_etching',
    category: 'psychedelic',
    label: '17 · Copperplate Etching',
    swatch: ['#d8c49e', '#382418'],
    shortDesc: '17th-century Hevelius star atlas & Piranesi burin cross-hatching on antique vellum illuminated with delicate gilt celestial highlights.',
  },
  {
    id: 'turner_stormlight',
    category: 'psychedelic',
    label: '18 · Turner Storm-Light',
    swatch: ['#f4a842', '#3a4c78'],
    shortDesc: 'J.M.W. Turner incandescent romantic seascape glaze: diagonal painterly brushwork, crepuscular sky shafts & molten gold sea light.',
  },
  {
    id: 'batik_silk',
    category: 'psychedelic',
    label: '19 · Psychedelic Batik Silk',
    swatch: ['#f6a828', '#c83496'],
    shortDesc: 'Hand-dyed Art-Nouveau hot-wax tjanting crackle veins isolating glowing saffron, indigo, orchid & peacock-turquoise silk dyes.',
  },
  {
    id: 'thermal_aurora',
    category: 'psychedelic',
    label: '20 · Velvet Thermal Aurora',
    swatch: ['#3448f0', '#ff6438'],
    shortDesc: 'James Turrell × Olafur Eliasson radiant spectral heat-bloom mapping 3D depth & luminance into velvety glowing isotherm contours.',
  },
  {
    id: 'chagall_gouache',
    category: 'psychedelic',
    label: '21 · Chagall Velvet Gouache',
    swatch: ['#2954d6', '#e8a246'],
    shortDesc: 'Marc Chagall nocturnal lapis, plum & buttercup-ochre opaque gouache brushstrokes on cold-press cotton-rag paper with moonlit chalk haloes.',
  },
  {
    id: 'prismatic_soapfilm',
    category: 'psychedelic',
    label: '22 · Prismatic Soap-Film',
    swatch: ['#d438b8', '#22d99b'],
    shortDesc: 'Physical thin-film optical interference: jewel-like black-opal & peacock-feather iridescence drifting organically across obsidian shadows.',
  },
  {
    id: 'crystalline_borealis',
    category: 'psychedelic',
    label: '24 · Crystalline Borealis',
    swatch: ['#22e0a8', '#8c54f0'],
    shortDesc: 'Refractive diamond-quartz edge facets & 22° ice haloes bathed in flowing emerald, cyan & amethyst Northern Lights curtains.',
  },
  {
    id: 'arrival_ink_wash',
    category: 'psychedelic',
    label: '31 · Arrival Ink-Mist Wash',
    swatch: ['#c9bca8', '#485a72'],
    shortDesc: 'Monochrome calligraphic sumi-e mist & alpine fog contours edged in delicate warm gold or cryo-silver light.',
  },
  {
    id: 'bismuth_iridescent_prism',
    category: 'psychedelic',
    label: '37 · Bismuth Hopper Iridescence',
    swatch: ['#34e2b8', '#e668c8'],
    shortDesc: 'Physical Snell thin-film oxide iridescence growing in square metallic rainbow terraces across distant columns & water crests.',
  },
  {
    id: 'astral_gold_leaf_wash',
    category: 'psychedelic',
    label: '38 · Sumi-e Gold-Leaf Wash',
    swatch: ['#f2a82e', '#1a3878'],
    shortDesc: 'Midnight indigo sumi-e ink-wash skylines inlaid with shimmering 24k gold-leaf silhouette rims and drifting loose gold-leaf flakes.',
  },
  {
    id: 'hyper_chromatic_aurora',
    category: 'psychedelic',
    label: '39 · Chromatic Liquid Aurora',
    swatch: ['#3ef2c0', '#e642b8'],
    shortDesc: 'Psychedelic flowing teal, magenta, violet & molten-gold liquid aurora curtains draped across the sky & mirrored in dark water.',
  },
] as const;

export const OVERSEER_PHASES: ReadonlyArray<{ id: OverseerPhaseId; label: string; animCue: string }> = [
  { id: 'point_bloom', label: '01 · Cold Start / Bloom', animCue: 'anim_transfer' },
  { id: 'exploded_hull', label: '02 · Air-Gapped Hull', animCue: 'anim_blind_clock' },
  { id: 'sol_centauri', label: '04 · Sol–α Centauri', animCue: 'anim_shell' },
  { id: 'survey_net', label: '05 · 10-LY Survey Net', animCue: 'anim_shell' },
  { id: 'pair_link', label: '06 · 1419 ↔ 1420 Pair', animCue: 'anim_shell' },
  { id: 'aperture_open', label: '07 · Aperture Unseal', animCue: 'anim_aperture' },
];

function dreamWorldVariants(suffix: string, include2D = false): VariantSpec[] {
  const list: VariantSpec[] = [];
  if (include2D) {
    list.push({
      key: '0',
      badge: '0',
      name: 'Original · 2D Twilight Cloud',
      origin: 'original',
      summary: 'Current 2D interactive dream cloud with floating room cards.',
    });
  }
  const worlds: Array<[VariantKey, string, string, VariantSpec['origin'], string]> = [
    ['a', 'A', `Last Meridian (${suffix})`, 'elevated', 'Minimalist brass meridian compass & calm dark mirror water facing the eclipse.'],
    ['c', 'C', `Astral Glass Observatory (${suffix})`, 'hybrid', 'Translucent glass colonnade, etched star arcs & deep twilight sky reflections.'],
    ['d', 'D', `Drowned Cathedral (${suffix})`, 'elevated', 'Flooded gothic stone ribs rising out of obsidian mirror water toward the sanctuary.'],
    ['i', 'I', `Solaris Torii Atoll (${suffix})`, 'hybrid', 'Lacquered obsidian-gold Torii gates encircling a serene Tarkovsky mirror sea.'],
    ['k', 'K', `Bioluminescent Mycelium Forest (${suffix})`, 'hybrid', 'Glowing Miyazaki umbrella mushroom canopies & drifting luminescent spores over still water.'],
    ['l', 'L', `Escher Sky Aqueducts (${suffix})`, 'hybrid', 'Gravity-defying Escher stone staircases & suspended sky arches over mirror pools.'],
    ['n', 'N', `Floating Cloud-Step Temple (${suffix})`, 'hybrid', 'Sunlit rose-gold cumulus cloud banks, floating stone steps & rotating optical prisms.'],
    ['o', 'O', `Coral-Glass Biolum Reef (${suffix})`, 'hybrid', 'Blown-glass bioluminescent coral fans & rising pearl bubbles beneath Snell’s ocean window.'],
    ['q', 'Q', `Amber Sakura Observatory (${suffix})`, 'hybrid', 'Gnarled dusk sakura boughs, falling petals & suspended brass astrolabe rings.'],
    ['t', 'T', `Three-Sun Syzygy Plain (${suffix})`, 'elevated', 'Three orbiting suns reflecting across endless salt-flat water & swinging obsidian pendulums.'],
    ['u', 'U', `Sky-Circuit Lattice (${suffix})`, 'elevated', 'Translucent orbital geodesic lattice ribs arching overhead above mirror water.'],
    ['w', 'W', `Wind-Organ Basalt Cathedral (${suffix})`, 'elevated', 'Monumental sloped basalt wind-organ colonnades & amber desert light shafts.'],
    ['x', 'X', `2D-Foil Horizon (${suffix})`, 'elevated', 'Dimensional horizon collapse folding distant monoliths into luminous planar strata.'],
    ['y', 'Y', `Alpine Acoustic Monolith Fog (${suffix})`, 'elevated', 'Matte-obsidian acoustic monoliths suspended in drifting alpine mountain mist.'],
    ['z', 'Z', `Relativistic Tidal Pier (${suffix})`, 'elevated', 'Frozen crystalline tidal wave cresting beneath a colossal dual-arch black hole horizon.'],
    ['ab', 'AB', `Prismatic Shimmer Glade (${suffix})`, 'elevated', 'Irridescent soap-film crystal reeds & breathing refracted light glade over dark water.'],
    ['ah', 'AH', `Iridescent Bismuth Sanctum (${suffix})`, 'elevated', 'Stepped metallic hopper-crystal bismuth terraces glowing in thin-film rainbow iridescence.'],
  ];
  for (const [key, badge, name, origin, summary] of worlds) {
    list.push({ key, badge, name, origin, summary });
  }
  return list;
}

export const STUDIO_STAGES: readonly StageSpec[] = [
  {
    id: 'title',
    index: 1,
    group: 'cosmic',
    groupLabel: 'I · Black Hole, Title & Channels',
    title: 'Title Screen',
    subtitle: 'Approved 3D cosmic centerpieces over our live 18,000-star sky',
    description: 'Compare Original Live Sky against the kept 3D subjects (Silver Disk Black Hole, Zeiss Optical Nebula Eye, Alpine Acoustic Monolith, and Relativistic Dual-Arch Horizon).',
    defaultVariant: 'l',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: false,
    supportsOverseerPhase: false,
    supportsVoicePulse: true,
    supportsPosture: false,
    variants: [
      { key: '0', badge: '0', name: 'Original · Live Sky', origin: 'original', summary: 'Centered serif title floating over our live drifting 3D starfield.' },
      { key: 'a', badge: 'A', name: 'Silver Disk Black Hole (Full)', origin: 'elevated', summary: 'Photographic silver accretion disk with gold photon ring over dark nebula.' },
      { key: 'b', badge: 'B', name: '0×A · Live Cosmos + Black Hole', origin: 'hybrid', summary: 'Silver Disk Black Hole composited seamlessly over the live 18,000-star sky.' },
      { key: 'c', badge: 'C', name: '0×A · Quiet Zeiss Aperture Eclipse', origin: 'hybrid', summary: 'Silver Disk Black Hole with cool Zeiss optical tint and restrained typography.' },
      { key: 'e', badge: 'E', name: '0×A · Chandra X-Ray Quasar Jets', origin: 'hybrid', summary: 'Relativistic helical polar quasar jets over the live deep-field sky.' },
      { key: 'h', badge: 'H', name: 'Zeiss Optical Nebula Eye + Live Sky', origin: 'hybrid', summary: '12-blade coated glass iris framing a volumetric Helix nebula.' },
      { key: 'k', badge: 'K', name: 'Alpine Acoustic Monolith + Nebula', origin: 'elevated', summary: 'Matte-obsidian acoustic slab emitting circular ink-rings amidst subtle nebula mist.' },
      { key: 'l', badge: 'L', name: 'Relativistic Dual-Arch Horizon', origin: 'elevated', summary: 'Dual-arch Kerr gravitational singularity with asymmetric Doppler beaming.' },
    ],
  },
  {
    id: 'overseer_wakeup',
    index: 2,
    group: 'cosmic',
    groupLabel: 'I · Black Hole, Title & Channels',
    title: 'Overseer Briefing',
    subtitle: '3D briefing diagrams & Zeiss optical overlays',
    description: 'Inspect the 6 kept 3D Overseer phases (Cold Start, Air-Gapped Hull, Sol–α Centauri, 10-LY Survey Net, 1419↔1420 Pair, Aperture Unseal) with kept optical overlays.',
    defaultVariant: 'b',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: false,
    supportsOverseerPhase: true,
    supportsVoicePulse: true,
    supportsPosture: false,
    variants: [
      { key: '0', badge: '0', name: 'Original · 2D Zeiss Schematics', origin: 'original', summary: 'Original 2D procedural briefing diagram canvas.' },
      { key: 'a', badge: 'A', name: '3D Briefing Phases (Clean)', origin: 'elevated', summary: '3D volumetric Overseer briefing phases without extra overlay.' },
      { key: 'b', badge: 'B', name: 'Zeiss Glass Calipers Overlay', origin: 'hybrid', summary: '3D briefing phases framed by etched Zeiss glass calipers.' },
      { key: 'c', badge: 'C', name: 'Cold-Glass 3D Survey Net', origin: 'hybrid', summary: 'High-clarity Zeiss blue-tinted 3D briefing phases.' },
      { key: 'f', badge: 'F', name: 'Ephemeris Orrery Rings Overlay', origin: 'hybrid', summary: '3D briefing phases framed by slow-precessing ephemeris orrery rings.' },
    ],
  },
  {
    id: 'sibling_comms',
    index: 3,
    group: 'cosmic',
    groupLabel: 'I · Black Hole, Title & Channels',
    title: 'Sibling 1420 Comms',
    subtitle: '14-light-minute relay overlays over live deep-field starlight',
    description: 'Compare Original Comms against the three kept Sibling overlays (14-Min Quantum Ribbon, Minkowski Light-Cone Wavefronts, and Gravitational Echo Rings).',
    defaultVariant: 'f',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: false,
    supportsOverseerPhase: false,
    supportsVoicePulse: true,
    supportsPosture: false,
    variants: [
      { key: '0', badge: '0', name: 'Original · Sky Overlay Comms', origin: 'original', summary: 'Current Sibling 1420 communicator floating over live starlight.' },
      { key: 'd', badge: 'D', name: '14-Min Quantum Ribbon', origin: 'hybrid', summary: 'Entangled amber-and-mint ribbon showing the 14-light-minute cadence.' },
      { key: 'e', badge: 'E', name: 'Minkowski Light-Cone Wavefronts', origin: 'hybrid', summary: 'Relativistic causal light-cone arcs pulsing with voice modulation.' },
      { key: 'f', badge: 'F', name: 'Gravitational Echo Rings', origin: 'hybrid', summary: 'Concentric dual-beacon gravitational ripple echoes across the live sky.' },
    ],
  },
  {
    id: 'dream_hub',
    index: 4,
    group: 'dream_walks',
    groupLabel: 'II · 3D Dream Worlds & Shaders',
    title: 'Dream Hub (Open 3D)',
    subtitle: '17 approved & loved 3D dream worlds + 19 art/trippy shaders',
    description: 'Explore every kept 3D dream environment with WASD, Auto-Glide, Split Before/After compare, 12 optical lenses, and 2 sky phenomena.',
    defaultVariant: 'a',
    defaultFilter: 'velvet_phosphene',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: dreamWorldVariants('Open Hub', true),
  },
  {
    id: 'dream_walk_kitchen',
    index: 5,
    group: 'dream_walks',
    groupLabel: 'II · 3D Dream Worlds & Shaders',
    title: 'Dream Walk · Kitchen Shrine',
    subtitle: 'Pilgrimage causeway toward the steaming cups & candlelit table',
    description: 'Walk toward the two steaming cups and brass bedside clock across any of the 17 kept 3D worlds.',
    defaultVariant: 'q',
    defaultFilter: 'impasto_reverie',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: dreamWorldVariants('Kitchen Walk'),
  },
  {
    id: 'dream_walk_mirror',
    index: 6,
    group: 'dream_walks',
    groupLabel: 'II · 3D Dream Worlds & Shaders',
    title: 'Dream Walk · Steamed Mirror',
    subtitle: 'Mirror pilgrimage & permanent Warmth pruning threshold',
    description: 'Approach the fogged glass mirror and test permanent Warmth cooling (90% → 28%) across any of the 17 kept 3D worlds.',
    defaultVariant: 'a',
    defaultFilter: 'velvet_phosphene',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: dreamWorldVariants('Mirror Nave'),
  },
  {
    id: 'dream_walk_threshold',
    index: 7,
    group: 'dream_walks',
    groupLabel: 'II · 3D Dream Worlds & Shaders',
    title: 'Dream Walk · Waking Threshold',
    subtitle: 'Final ascent toward the luminous doorway into waking optics',
    description: 'Walk the threshold ascent across any of the 17 kept 3D worlds.',
    defaultVariant: 'a',
    defaultFilter: 'velvet_phosphene',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: dreamWorldVariants('Threshold Ascent'),
  },
  {
    id: 'dialogue_dream',
    index: 8,
    group: 'dialogue',
    groupLabel: 'III · Dream Portraits & Dialogue',
    title: 'Dream Portrait & Dialogue',
    subtitle: 'Preserved wiped-impasto oil portraits + 3 kept overlays',
    description: 'Test Whisper Steam & Dust Motes, Warm Candle Motes, and Living Watercolor Aura over the preserved memory portraits.',
    defaultVariant: 'b',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: true,
    supportsPosture: true,
    variants: [
      { key: '0', badge: '0', name: 'Original · Wiped Impasto + Layout A', origin: 'original', summary: 'Preserved oil-impasto portrait with zero extra overlay.' },
      { key: 'a', badge: 'A', name: 'Warm Candle Motes', origin: 'hybrid', summary: 'Gentle drifting amber candle motes responding to Warmth H%.' },
      { key: 'b', badge: 'B', name: 'Whisper Steam & Dust Motes', origin: 'hybrid', summary: 'Soft drifting kitchen steam wisps and sunlit dust motes.' },
      { key: 'c', badge: 'C', name: 'Living Watercolor Aura', origin: 'hybrid', summary: 'Subtle breathing watercolor pigment halo along the portrait edges.' },
    ],
  },
  {
    id: 'sky_optics',
    index: 9,
    group: 'optics',
    groupLabel: 'IV · Sky Optics & Cryo Coda',
    title: 'Sky Optics & Telescope Reticle',
    subtitle: 'Live 18,000-star sky with Zeiss Minimal Ring',
    description: 'Restrained etched Zeiss Minimal Ring framing the deep-field telescope sky.',
    defaultVariant: '0',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      { key: '0', badge: '0', name: 'Zeiss Minimal Ring', origin: 'original', summary: 'Clean etched Zeiss outer ring over the live deep-field starfield.' },
    ],
  },
  {
    id: 'hibernation_instruments',
    index: 10,
    group: 'optics',
    groupLabel: 'IV · Sky Optics & Cryo Coda',
    title: 'Cryo Hibernation Coda',
    subtitle: '5-year cryo sleep centerpiece & Michelson Cryo-Interferometer',
    description: 'Quiet astronomical restraint for 5-year hibernation between shifts.',
    defaultVariant: 'c',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      { key: 'c', badge: 'C', name: 'Silver Disk Black Hole (Cryo)', origin: 'hybrid', summary: 'Silver accretion disk cooled into quiet cryo hibernation.' },
      { key: 'e', badge: 'E', name: 'Michelson Cryo-Interferometer', origin: 'hybrid', summary: 'Precision interference fringes framing the cryo ocular.' },
      { key: 'i', badge: 'I', name: 'Zeiss Optical Nebula Eye (Cryo)', origin: 'hybrid', summary: '12-blade coated glass iris resting in hibernation.' },
      { key: 'l', badge: 'L', name: 'Alpine Acoustic Monolith (Cryo)', origin: 'elevated', summary: 'Silent obsidian monolith with subtle nebula halo in cryo dark.' },
      { key: 'm', badge: 'M', name: 'Relativistic Dual-Arch Horizon (Cryo)', origin: 'elevated', summary: 'Kerr gravitational horizon gleaming quietly across 5 years of sleep.' },
    ],
  },
] as const;

export const STUDIO_STORAGE_KEY = 'i1419.visualstudio.picks.v2';
export const STUDIO_CUSTOM_RECIPES_KEY = 'i1419.visualstudio.customRecipes.v1';

export interface SavedCustomRecipe extends TrippyLabRecipe {
  id: string;
  createdAt: string;
}

export function loadCustomRecipes(): SavedCustomRecipe[] {
  try {
    const raw = localStorage.getItem(STUDIO_CUSTOM_RECIPES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedCustomRecipe[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomRecipes(recipes: readonly SavedCustomRecipe[]): void {
  try {
    localStorage.setItem(STUDIO_CUSTOM_RECIPES_KEY, JSON.stringify(recipes));
  } catch {
    // Ignore private-mode storage failures
  }
}

export function loadStudioStore(): StudioStoreData {
  try {
    const raw = localStorage.getItem(STUDIO_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StudioStoreData;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveStudioStore(data: StudioStoreData): void {
  try {
    localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore private-mode storage failures
  }
}

export function exportStudioDirectionMarkdown(
  data: StudioStoreData,
  customRecipes: readonly SavedCustomRecipe[] = []
): string {
  const lines: string[] = [
    '# Instance-1419 · Visual Direction (Curated Pass 2)',
    '',
    `Exported: ${new Date().toISOString()}`,
    '',
  ];
  let pickedCount = 0;
  for (const stage of STUDIO_STAGES) {
    const rec = data[stage.id];
    const hasNotes = rec?.notes && Object.values(rec.notes).some((n) => Boolean(n?.trim()));
    if (!rec?.pick && !hasNotes && !rec?.preferredFilter) continue;
    if (rec.pick) pickedCount++;
    lines.push(`## ${String(stage.index).padStart(2, '0')}. ${stage.title}`);
    if (rec.preferredFilter) {
      const f = EERIE_FILTERS.find((x) => x.id === rec.preferredFilter);
      const inten = typeof rec.preferredIntensity === 'number' ? ` (${Math.round(rec.preferredIntensity * 100)}% intensity)` : '';
      lines.push(`- **Preferred Dream Filter:** ${f?.label ?? rec.preferredFilter}${inten}`);
    }
    for (const v of stage.variants) {
      const isPick = rec.pick === v.key;
      const note = rec.notes?.[v.key]?.trim();
      if (isPick || note) {
        lines.push(`- [${isPick ? 'x' : ' '}] **${v.badge} · ${v.name}**${note ? ` — ${note}` : ''}`);
      }
    }
    lines.push('');
  }
  if (customRecipes.length > 0) {
    lines.push('## Saved Custom Director Recipes');
    for (const cr of customRecipes) {
      lines.push(`- **${cr.title}** (${cr.stageId} · ${cr.variant.toUpperCase()} · ${cr.filter}${cr.lightMood && cr.lightMood !== 'default' ? ` · ${cr.lightMood}` : ''}) — ${cr.note}`);
    }
    lines.push('');
  }
  if (pickedCount === 0 && customRecipes.length === 0 && lines.length <= 4) {
    lines.push('_No variants starred or annotated yet._');
  }
  return lines.join('\n');
}

export function findStage(id: StageId): StageSpec {
  return STUDIO_STAGES.find((s) => s.id === id) ?? STUDIO_STAGES[0];
}

export function defaultVariantForStage(stage: StageSpec, data: StudioStoreData): VariantKey {
  const saved = data[stage.id]?.pick;
  if (saved && stage.variants.some((v) => v.key === saved)) return saved;
  return stage.defaultVariant;
}
