import type { CosmicSpectralMode } from './models/cosmicModels';
import type { DreamAtmosphereFxId } from './models/dreamAtmosphereFx';
import type {
  DreamLandmarkId,
  EerieFilterId,
  EerieFilterSpec,
  OverseerPhaseId,
  StageId,
  StageSpec,
  StudioStoreData,
  VariantKey,
} from './types';

export interface TrippyLabRecipe {
  rank: number;
  tag: string;
  title: string;
  stageId: StageId;
  variant: VariantKey;
  filter: EerieFilterId;
  leftFilter?: EerieFilterId;
  blendMix?: number; // 0..1 when fusing leftFilter + filter full-frame!
  intensity: number;
  warmthPct: number;
  atmosphereFx?: DreamAtmosphereFxId;
  prismFold?: 0 | 1 | 2 | 3;
  camRigMode?: 'eye' | 'levitate' | 'aerial';
  chromaDrift?: boolean;
  dreamWarp?: boolean;
  cosmicSpectral?: CosmicSpectralMode;
  note: string;
}

/** 14 wild, non-digital Trippy Lab recipes combining our 11 filters, Alchemy Blends, Prism/Escher folds, Aerial Crane, 3D Phenomena & Spectral Black Hole. */
export const TRIPPY_LAB_RECIPES: readonly TrippyLabRecipe[] = [
  {
    rank: 1,
    tag: '01 · KINTSUGI + INVERTED RAIN',
    title: 'Golden Fractures Rising Into Blue',
    stageId: 'dream_hub',
    variant: 'a',
    filter: 'kintsugi_cyanotype',
    intensity: 0.92,
    warmthPct: 90,
    atmosphereFx: 'inverted_rain',
    note: 'Herschel Prussian-blue ruins veined with molten gold leaf while golden rain falls UPWARD into the eclipse.',
  },
  {
    rank: 2,
    tag: '02 · SOLARIUM LIQUID OIL',
    title: 'Acid-Amber Kitchen Mirage',
    stageId: 'dream_walk_kitchen',
    variant: 'a',
    filter: 'melting_solarium',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'starlight_spores',
    dreamWarp: true,
    note: '1960s mineral-oil projection currents melting across stone pillars & steaming cups with drifting bioluminescent spores.',
  },
  {
    rank: 3,
    tag: '03 · ALCHEMY BLEND (50/50)',
    title: 'Shimmer Cathedral × Opaline Shell',
    stageId: 'dream_hub',
    variant: 'd',
    filter: 'shimmer_refraction',
    leftFilter: 'opaline_mirage',
    blendMix: 0.5,
    intensity: 0.92,
    warmthPct: 90,
    atmosphereFx: 'aurora_ribbons',
    note: 'Full-frame 50/50 Alchemy fusion of Annihilation soap-bubble Shimmer & Mother-of-Pearl Opaline beneath 3D aurora curtains.',
  },
  {
    rank: 4,
    tag: '04 · STARGATE + DREAM WARP',
    title: '2001 Astral Mirror Vortex',
    stageId: 'dream_walk_mirror',
    variant: 'c',
    filter: 'abyssal_stargate',
    intensity: 0.94,
    warmthPct: 90,
    atmosphereFx: 'eclipse_shards',
    dreamWarp: true,
    note: 'Gravitational lensing, orbiting obsidian shards, Vertigo FOV breath & long rainbow koi trails toward the steamed mirror.',
  },
  {
    rank: 5,
    tag: '05 · ALCHEMY BLEND (45/55)',
    title: 'Kintsugi Cyanotype × Melting Solarium',
    stageId: 'dream_hub',
    variant: 'b',
    filter: 'melting_solarium',
    leftFilter: 'kintsugi_cyanotype',
    blendMix: 0.45,
    intensity: 0.92,
    warmthPct: 86,
    atmosphereFx: 'aurora_ribbons',
    note: 'Molten gold porcelain fractures bleeding into swirling orchid-vermilion oil projection under sweeping twilight aurora.',
  },
  {
    rank: 6,
    tag: '06 · GLACIAL KINTSUGI (22%)',
    title: 'Platinum Ice Threshold',
    stageId: 'dream_walk_threshold',
    variant: 'b',
    filter: 'kintsugi_cyanotype',
    intensity: 0.92,
    warmthPct: 22,
    atmosphereFx: 'inverted_rain',
    note: 'Low-Warmth permanent pruning aesthetic: molten gold freezes into hairline platinum ice while silver drops rise into the door.',
  },
  {
    rank: 7,
    tag: '07 · ALCHEMY BLEND (50/50)',
    title: 'Mikoshi Violet × Velvet Phosphene',
    stageId: 'dream_hub',
    variant: 'b',
    filter: 'velvet_phosphene',
    leftFilter: 'oneiric_mikoshi',
    blendMix: 0.5,
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'starlight_spores',
    dreamWarp: true,
    note: 'Dreamy non-digital Cyberpunk memory tides fused with closed-eye magenta phosphene ribbons and floating bokeh spores.',
  },
  {
    rank: 8,
    tag: '08 · STARGATE × PALIMPSEST',
    title: 'Double-Exposure Eclipse Shards',
    stageId: 'dream_hub',
    variant: 'c',
    filter: 'abyssal_stargate',
    leftFilter: 'lucid_palimpsest',
    blendMix: 0.48,
    intensity: 0.92,
    warmthPct: 72,
    atmosphereFx: 'eclipse_shards',
    note: 'Tarkovsky copper-cobalt memory ghosts braided into gravitational Stargate streaks around 48 orbiting monolith crystals.',
  },
  {
    rank: 9,
    tag: '09 · 6-FOLD ASTRAL MANDALA',
    title: 'Cathedral of Six Mirrors',
    stageId: 'dream_walk_mirror',
    variant: 'c',
    filter: 'opaline_mirage',
    leftFilter: 'abyssal_stargate',
    blendMix: 0.46,
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'celestial_rings',
    prismFold: 2,
    note: 'Hexagonal stained-glass peripheral fold around a navigable central mirror haloed by interlocking geodesic astrolabe rings.',
  },
  {
    rank: 10,
    tag: '10 · ESCHER DOUBLE HORIZON',
    title: 'Inverted Cyanotype Sea & Lanterns',
    stageId: 'dream_walk_mirror',
    variant: 'a',
    filter: 'kintsugi_cyanotype',
    intensity: 0.88,
    warmthPct: 90,
    atmosphereFx: 'ember_lanterns',
    prismFold: 3,
    note: 'Flooded sea and gold-veined walkway fold softly upside down into the zenith sky while glowing paper lanterns rise between horizons.',
  },
  {
    rank: 11,
    tag: '11 · CHROMA DRIFT SOLARIUM',
    title: 'Breathing Prism Liquid Temple',
    stageId: 'dream_hub',
    variant: 'b',
    filter: 'melting_solarium',
    leftFilter: 'shimmer_refraction',
    blendMix: 0.52,
    intensity: 0.88,
    warmthPct: 90,
    atmosphereFx: 'ember_lanterns',
    prismFold: 1,
    chromaDrift: true,
    dreamWarp: true,
    note: '3-Fold prism Solarium fused with soap-bubble Shimmer while continuous luminance-locked Chroma Drift glides through the spectrum.',
  },
  {
    rank: 12,
    tag: '12 · SPECTRAL EVENT HORIZON',
    title: 'Solarized Thin-Film Black Hole',
    stageId: 'title',
    variant: 'c',
    filter: 'oneiric_mikoshi',
    intensity: 0.82,
    warmthPct: 90,
    cosmicSpectral: 'solarized',
    note: 'Thin-film opalescent interference sweeping across the relativistic Einstein arch & 18,000 orbiting prism dust grains.',
  },
  {
    rank: 13,
    tag: '13 · AERIAL STAINED-GLASS NAVE',
    title: 'Cathedral Caustics From Above',
    stageId: 'dream_hub',
    variant: 'd',
    filter: 'stained_glass_caustics',
    intensity: 0.92,
    warmthPct: 90,
    atmosphereFx: 'aurora_ribbons',
    camRigMode: 'aerial',
    note: 'Levitating 10m beneath the vault ribs looking down across leaded stained-glass piers and dancing golden underwater caustic webs.',
  },
  {
    rank: 14,
    tag: '14 · LEVITATING SUMI-E ECLIPSE',
    title: 'Moonlit Ink & Plankton Sea',
    stageId: 'dream_walk_mirror',
    variant: 'a',
    filter: 'bioluminescent_sumie',
    intensity: 0.92,
    warmthPct: 36,
    atmosphereFx: 'ember_lanterns',
    camRigMode: 'levitate',
    dreamWarp: true,
    note: 'Weightless dream hover above a twinkling bioluminescent plankton ocean beneath a stark black ink eclipse and drifting paper lanterns.',
  },
  {
    rank: 15,
    tag: '15 · AEROCHROME KIRLIAN GARDEN',
    title: 'Infrared Crimson Ruins & Gold Rain',
    stageId: 'dream_hub',
    variant: 'a',
    filter: 'aerochrome_kirlian',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'inverted_rain',
    note: 'Kodak Aerochrome rose-crimson infrared ruins framed by flickering cyan-gold Kirlian silhouette coronas and rising gold drops.',
  },
  {
    rank: 16,
    tag: '16 · ARCHIVED 1,417 MEMORY SLIDES',
    title: 'Escher Glass Slides & Mikoshi Mist',
    stageId: 'dream_hub',
    variant: 'b',
    filter: 'oneiric_mikoshi',
    intensity: 0.9,
    warmthPct: 86,
    atmosphereFx: 'memory_frames',
    prismFold: 3,
    note: '36 glowing photographic lantern slides from archived watches spiraling through twilight mist and an inverted Escher sky-sea.',
  },
  {
    rank: 17,
    tag: '17 · CELESTIAL CONSERVATORY (NEW 3D)',
    title: 'Overgrown Dome × Stained-Glass Caustics',
    stageId: 'dream_hub',
    variant: 'e',
    filter: 'stained_glass_caustics',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'starlight_spores',
    camRigMode: 'levitate',
    note: 'Shattered Victorian Zeiss meridian dome, hanging bioluminescent willows & rotating brass armillaries bathed in underwater caustics.',
  },
  {
    rank: 18,
    tag: '18 · CLOCKWORK HOURGLASS VAULT (NEW 3D)',
    title: 'Inverted Time × Kintsugi Escher Fold',
    stageId: 'dream_walk_mirror',
    variant: 'f',
    filter: 'kintsugi_cyanotype',
    leftFilter: 'oneiric_mikoshi',
    blendMix: 0.45,
    intensity: 0.92,
    warmthPct: 90,
    atmosphereFx: 'inverted_rain',
    prismFold: 3,
    note: 'Submerged astronomical clock gears, upward-pouring golden sand cascades & levitating furniture inside an inverted double horizon.',
  },
  {
    rank: 19,
    tag: '19 · PRISM LABYRINTH × MEDUSAE (NEW 3D)',
    title: 'Infinity Monoliths & Astral Jellyfish',
    stageId: 'dream_hub',
    variant: 'g',
    filter: 'opaline_mirage',
    leftFilter: 'abyssal_stargate',
    blendMix: 0.48,
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'biolum_jellyfish',
    prismFold: 2,
    note: 'Dichroic infinity-corridor monolith mirrors surrounded by 18 pulsing bioluminescent astral medusae & hexagonal mandala folds.',
  },
  {
    rank: 20,
    tag: '20 · CONSERVATORY WORMHOLE × AEROCHROME',
    title: 'Infrared Botanical Dome & Sky Rift',
    stageId: 'dream_walk_mirror',
    variant: 'e',
    filter: 'aerochrome_kirlian',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'portal_vortex',
    camRigMode: 'levitate',
    dreamWarp: true,
    note: 'Weeping bioluminescent willows and arched conservatory glass beneath a colossal breathing gravitational sky wormhole in Aerochrome infrared.',
  },
] as const;

export interface CinemaTourChapter {
  index: number;
  tag: string;
  title: string;
  subtitle: string;
  durationMs: number;
  stageId: StageId;
  variant: VariantKey;
  filter?: EerieFilterId;
  leftFilter?: EerieFilterId;
  blendMix?: number;
  intensity?: number;
  warmthPct?: number;
  atmosphereFx?: DreamAtmosphereFxId;
  prismFold?: 0 | 1 | 2 | 3;
  chromaDrift?: boolean;
  dreamWarp?: boolean;
  cosmicSpectral?: CosmicSpectralMode;
  overseerPhase?: OverseerPhaseId;
  triggerFlareAtMs?: number;
  triggerPulseAtMs?: number;
}

/** 8 live real-time WebGL2 Cinema Tour chapters for 1-click hands-free exhibition playback (?visualstudio=1&tour=1). */
export const CINEMA_TOUR_CHAPTERS: readonly CinemaTourChapter[] = [
  {
    index: 1,
    tag: 'CHAPTER 01 / 08 · SOLARIZED EVENT HORIZON',
    title: 'Thin-Film Spectral Black Hole',
    subtitle: '18,000-star live sky occluded by relativistic gravitational lensing & opalescent corona.',
    durationMs: 9000,
    stageId: 'title',
    variant: 'c',
    cosmicSpectral: 'solarized',
    triggerFlareAtMs: 2800,
  },
  {
    index: 2,
    tag: 'CHAPTER 02 / 08 · NEURAL-OPTIC OVERSEER',
    title: 'Air-Gapped Hull & Optical Interferometer',
    subtitle: '3D containment cages inside voice-reactive 3:2/5:4 Lissajous resonance fringes.',
    durationMs: 8500,
    stageId: 'overseer_wakeup',
    variant: 'd',
    overseerPhase: 'exploded_hull',
    cosmicSpectral: 'cherenkov',
  },
  {
    index: 3,
    tag: 'CHAPTER 03 / 08 · PRESERVED 2D PORTRAIT',
    title: 'Across the Table · Living Watercolor Halo',
    subtitle: 'Original wiped-impasto DreamCanvas framed by bioluminescent watercolor wisps & rising steam.',
    durationMs: 7500,
    stageId: 'dialogue_dream',
    variant: 'd',
    warmthPct: 88,
  },
  {
    index: 4,
    tag: 'CHAPTER 04 / 08 · KINTSUGI CYANOTYPE',
    title: 'Golden Fractures & Upward Rain',
    subtitle: 'Prussian-blue photogram veined with molten 3D gold leaf while amber rain rises into the eclipse.',
    durationMs: 9500,
    stageId: 'dream_hub',
    variant: 'a',
    filter: 'kintsugi_cyanotype',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'inverted_rain',
    triggerPulseAtMs: 3200,
  },
  {
    index: 5,
    tag: 'CHAPTER 05 / 08 · STAINED-GLASS CAUSTICS',
    title: 'Drowned Rose-Window Cathedral',
    subtitle: '3D leaded cathedral glass facets illuminated by dancing underwater prismatic caustic webs.',
    durationMs: 9500,
    stageId: 'dream_hub',
    variant: 'd',
    filter: 'stained_glass_caustics',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'aurora_ribbons',
  },
  {
    index: 6,
    tag: 'CHAPTER 06 / 08 · 6-FOLD ASTRAL MANDALA',
    title: 'Cathedral of Six Mirrors',
    subtitle: 'Hexagonal peripheral prism fold fusing Opaline Mirage × Abyssal Stargate around Astrolabe Rings.',
    durationMs: 10000,
    stageId: 'dream_walk_mirror',
    variant: 'c',
    filter: 'opaline_mirage',
    leftFilter: 'abyssal_stargate',
    blendMix: 0.46,
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'celestial_rings',
    prismFold: 2,
    triggerPulseAtMs: 3600,
  },
  {
    index: 7,
    tag: 'CHAPTER 07 / 08 · BIOLUMINESCENT SUMI-E',
    title: 'Wet Ink & Deep-Sea Spores',
    subtitle: 'Japanese mulberry ink-wash ruins blooming with luminous cyan-coral edge fire & sky lanterns.',
    durationMs: 9500,
    stageId: 'dream_hub',
    variant: 'b',
    filter: 'bioluminescent_sumie',
    intensity: 0.9,
    warmthPct: 86,
    atmosphereFx: 'ember_lanterns',
    dreamWarp: true,
  },
  {
    index: 8,
    tag: 'CHAPTER 08 / 10 · OVERGROWN CONSERVATORY',
    title: 'Celestial Dome & Horizon Wormhole',
    subtitle: 'Arched Zeiss glass conservatory, weeping bioluminescent willows & stained-glass underwater caustics.',
    durationMs: 9500,
    stageId: 'dream_hub',
    variant: 'e',
    filter: 'stained_glass_caustics',
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'portal_vortex',
  },
  {
    index: 9,
    tag: 'CHAPTER 09 / 10 · INVERTED-TIME VAULT',
    title: 'Clockwork Hourglass × Kintsugi Escher',
    subtitle: 'Submerged astronomical gears, upward golden sand cascades & levitating chairs in an inverted double horizon.',
    durationMs: 9500,
    stageId: 'dream_walk_mirror',
    variant: 'f',
    filter: 'kintsugi_cyanotype',
    leftFilter: 'oneiric_mikoshi',
    blendMix: 0.45,
    intensity: 0.92,
    warmthPct: 90,
    atmosphereFx: 'inverted_rain',
    prismFold: 3,
  },
  {
    index: 10,
    tag: 'CHAPTER 10 / 10 · INFINITE PRISM LABYRINTH',
    title: 'Dichroic Monoliths & Astral Medusae',
    subtitle: 'Infinity-corridor mirror monoliths surrounded by pulsing bioluminescent jellyfish & Chroma Drift.',
    durationMs: 10000,
    stageId: 'dream_hub',
    variant: 'g',
    filter: 'opaline_mirage',
    leftFilter: 'abyssal_stargate',
    blendMix: 0.48,
    intensity: 0.9,
    warmthPct: 90,
    atmosphereFx: 'biolum_jellyfish',
    chromaDrift: true,
    dreamWarp: true,
  },
] as const;

export const DREAM_ATMOSPHERE_FX: ReadonlyArray<{ id: DreamAtmosphereFxId; label: string }> = [
  { id: 'none', label: 'Atmos: Default' },
  { id: 'inverted_rain', label: 'Atmos: ↑ Gold Rain' },
  { id: 'starlight_spores', label: 'Atmos: ✦ Bokeh Spores' },
  { id: 'eclipse_shards', label: 'Atmos: ◆ Eclipse Shards' },
  { id: 'aurora_ribbons', label: 'Atmos: 〰 Aurora Curtains' },
  { id: 'celestial_rings', label: 'Atmos: ◯ Astrolabe Rings' },
  { id: 'ember_lanterns', label: 'Atmos: ✧ Sky Lanterns' },
  { id: 'memory_frames', label: 'Atmos: ▭ Memory Slides' },
  { id: 'biolum_jellyfish', label: 'Atmos: 🪼 Astral Medusae' },
  { id: 'portal_vortex', label: 'Atmos: ◎ Horizon Wormhole' },
];

export const DREAM_PRISM_MODES: ReadonlyArray<{ id: 0 | 1 | 2 | 3; label: string }> = [
  { id: 0, label: 'Lens: Normal' },
  { id: 1, label: 'Lens: ◈ 3-Fold Prism' },
  { id: 2, label: 'Lens: ✳ 6-Fold Mandala' },
  { id: 3, label: 'Lens: ⇅ Escher Horizon' },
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

/** Exact 8 selections curated by Claude Opus 5.6 for the Round 2 Visual Direction Trailer. */
export const OPUS_CURATED_PRESETS: readonly OpusCuratedPreset[] = [
  {
    rank: 1,
    chapterTag: '01 · OPENING COSMOS',
    title: 'Silver Disk, Gold Horizon',
    stageId: 'title',
    variant: 'c',
    quote: 'The disk is silver and only the horizon burns gold. It looks photographed, and the quiet serif title trusts it.',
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
    title: 'Two Cups, Two Empty Chairs',
    stageId: 'dream_walk_kitchen',
    variant: 'a',
    filter: 'impasto_reverie',
    intensity: 0.86,
    warmthPct: 90,
    landmark: 'kitchen',
    quote: 'The same table, now a painting you can walk up to. Two cups still steaming, two empty chairs.',
  },
  {
    rank: 4,
    chapterTag: '04 · ONEIRIC MIKOSHI',
    title: 'The Eclipse Turns Violet',
    stageId: 'dream_hub',
    variant: 'a',
    filter: 'oneiric_mikoshi',
    intensity: 0.88,
    warmthPct: 90,
    quote: 'On one side, stone. On the other, violet haze, columns thinning to glass and koi smeared into lantern light.',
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
    chapterTag: '06 · OPALINE MIRAGE',
    title: 'Mother-of-Pearl Drowned Cathedral',
    stageId: 'dream_walk_mirror',
    variant: 'd',
    filter: 'opaline_mirage',
    intensity: 0.88,
    warmthPct: 90,
    quote: 'Opaline needed architecture. These ribs catch it like wet shell, and one pale mirror waits at the end of the nave.',
  },
  {
    rank: 7,
    chapterTag: '07 · VELVET PHOSPHENE',
    title: 'Warmth Leaves the Room',
    stageId: 'dream_walk_threshold',
    variant: 'b',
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

export const EERIE_FILTERS: readonly EerieFilterSpec[] = [
  {
    id: 'filmic_clean',
    category: 'clean',
    label: 'Filmic Clean',
    shortDesc: 'Baseline ACES filmic lighting, soft bloom & subtle grain (for clean reference).',
  },
  {
    id: 'nocturne_halation',
    category: 'clean',
    label: 'Nocturne Halation',
    shortDesc: 'Velvet abyssal shadows, warm anamorphic halation bleed & gentle chromatic drift.',
  },
  {
    id: 'oneiric_mikoshi',
    category: 'psychedelic',
    label: '1 · Oneiric Mikoshi',
    shortDesc: 'Dreamy non-digital Cyberpunk 2077 memory-space: 3D world-space contour pulse waves, velvet dissolution & silky ghost trails.',
  },
  {
    id: 'impasto_reverie',
    category: 'psychedelic',
    label: '2 · Impasto Reverie',
    shortDesc: 'Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt.',
  },
  {
    id: 'opaline_mirage',
    category: 'psychedelic',
    label: '3 · Opaline Mirage',
    shortDesc: 'Mother-of-pearl 3D normal interference, curved 4-band liquid prism dispersion & dreamy mirage refraction.',
  },
  {
    id: 'lucid_palimpsest',
    category: 'psychedelic',
    label: '4 · Lucid Palimpsest',
    shortDesc: 'Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons.',
  },
  {
    id: 'velvet_phosphene',
    category: 'psychedelic',
    label: '5 · Velvet Phosphene',
    shortDesc: 'Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%.',
  },
  {
    id: 'shimmer_refraction',
    category: 'psychedelic',
    label: '6 · Shimmer Refraction',
    shortDesc: 'Annihilation-inspired living prism: breathing depth-warped air, soap-film edge iridescence & curved peripheral crystal echoes.',
  },
  {
    id: 'kintsugi_cyanotype',
    category: 'psychedelic',
    label: '7 · Kintsugi Cyanotype',
    shortDesc: 'Herschel Prussian-blue solarized photogram crisscrossed by molten 3D world-space gold-leaf fracture veins.',
  },
  {
    id: 'abyssal_stargate',
    category: 'psychedelic',
    label: '8 · Abyssal Stargate',
    shortDesc: 'Relativistic gravitational dream-lens pulling horizons into concentric mandala mist & long iridescent koi light-ribbons.',
  },
  {
    id: 'melting_solarium',
    category: 'psychedelic',
    label: '9 · Melting Solarium',
    shortDesc: '1960s liquid mineral-oil projection in 3D: swirling advection currents, orchid-vermilion-turquoise glaze & sunlit meniscus rings.',
  },
  {
    id: 'bioluminescent_sumie',
    category: 'psychedelic',
    label: '10 · Bioluminescent Sumi-e',
    shortDesc: 'Wet Japanese ink-wash bleeding across mulberry rice paper with glowing deep-sea cyan-coral silhouette fire & abyssal spores.',
  },
  {
    id: 'stained_glass_caustics',
    category: 'psychedelic',
    label: '11 · Stained-Glass Caustics',
    shortDesc: '3D world-space leaded cathedral stained-glass jewel panes washed in animated underwater golden-prismatic caustic webs.',
  },
  {
    id: 'aerochrome_kirlian',
    category: 'psychedelic',
    label: '12 · Aerochrome Kirlian',
    shortDesc: 'Kodak Aerochrome crimson-rose infrared film stock radiating electric cyan-gold Kirlian corona halos off 3D silhouettes.',
  },
] as const;

export const OVERSEER_PHASES: ReadonlyArray<{ id: OverseerPhaseId; label: string; animCue: string }> = [
  { id: 'point_bloom', label: '01 · Cold Start / Bloom', animCue: 'anim_transfer' },
  { id: 'exploded_hull', label: '02 · Air-Gapped Hull', animCue: 'anim_blind_clock' },
  { id: 'clock_dial', label: '03 · 41,802 Yr Clock', animCue: 'anim_epochs' },
  { id: 'sol_centauri', label: '04 · Sol–α Centauri', animCue: 'anim_shell' },
  { id: 'survey_net', label: '05 · 10-LY Survey Net', animCue: 'anim_shell' },
  { id: 'pair_link', label: '06 · 1419 ↔ 1420 Pair', animCue: 'anim_shell' },
  { id: 'aperture_open', label: '07 · Aperture Unseal', animCue: 'anim_aperture' },
];

export const STUDIO_STAGES: readonly StageSpec[] = [
  {
    id: 'title',
    index: 1,
    group: 'cosmic',
    groupLabel: 'I · Black Hole, Title & Channels (0 × A Hybrids)',
    title: 'Title Screen',
    subtitle: 'Blending original live starfield (0) with First Signal Black Hole (A)',
    description: 'Compare 0 (Original) and A (Afterlight Black Hole) against three tailored 0×A blends that pair our real 18,000-star sky with the black hole and Zeiss restraint.',
    defaultVariant: 'b',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: false,
    supportsOverseerPhase: false,
    supportsVoicePulse: true,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · Live Sky',
        origin: 'original',
        summary: 'Current Instance-1419 centered serif title floating over our live drifting 3D starfield.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'First Signal · Black Hole',
        origin: 'elevated',
        summary: 'Full Afterlight-inspired treatment: engraved orbital-9 seal on left + fiery First Signal black hole & nebula backdrop on right. Drag to orbit.',
      },
      {
        key: 'b',
        badge: 'B',
        name: '0×A · Live Cosmos + Black Hole',
        origin: 'hybrid',
        blendTag: '50% 0 · 50% A',
        summary: 'Our real 18,000-star OpticsScene sky behind the transparent relativistic Black Hole (occluding stars behind its event horizon!) + engraved orbital-9 seal.',
      },
      {
        key: 'c',
        badge: 'C',
        name: '0×A · Quiet Zeiss Aperture Eclipse',
        origin: 'hybrid',
        blendTag: '75% 0 · 25% A',
        summary: 'Original centered serif typography & Zeiss minimalism over our real starfield, with a cool champagne-silver Zeiss-tinted Black Hole breathing off-center.',
      },
      {
        key: 'd',
        badge: 'D',
        name: '0×A · Deep Sky + Bronze Eclipse',
        origin: 'hybrid',
        blendTag: '60% 0 · 40% A',
        summary: 'Our real deep-space starfield paired with the articulated bronze telescope eclipse probe & quiet Zeiss serif title.',
      },
    ],
  },
  {
    id: 'overseer_wakeup',
    index: 2,
    group: 'cosmic',
    groupLabel: 'I · Black Hole, Title & Channels (0 × A Hybrids)',
    title: 'Overseer · Cold Start',
    subtitle: 'Blending 2D Zeiss Schematics (0) with First Signal Black Hole + 3D Charts (A)',
    description: 'Preserves our original Layout A right-side Overseer dialogue while blending our clinical 2D Zeiss schematics directly with the 3D Black Hole & 3D Survey Net.',
    defaultVariant: 'b',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: false,
    supportsOverseerPhase: true,
    supportsVoicePulse: true,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · 2D Zeiss Schematics',
        origin: 'original',
        summary: 'Current WakeupBriefingCanvas 2D vector diagrams (transfer wave, deep-time ring, 32-node survey net, aperture).',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'First Signal Black Hole + 3D Charts',
        origin: 'elevated',
        summary: 'Warm gold-amber Black Hole & 3D Clock / Sol–Centauri / Survey-Net / Pair-Link charts with obsidian-brass ribbon.',
      },
      {
        key: 'b',
        badge: 'B',
        name: '0×A · Zeiss Glass Over Black Hole',
        origin: 'hybrid',
        blendTag: '55% 0 · 45% A',
        summary: 'Layers our crisp 2D Zeiss telemetry hairlines transparently over the live 3D First Signal Black Hole & 3D orbital charts, preserving our clinical blue-slate dialogue.',
      },
      {
        key: 'c',
        badge: 'C',
        name: '0×A · Cold-Glass Black Hole + Cyan 3D Net',
        origin: 'hybrid',
        blendTag: '40% 0 · 60% A',
        summary: 'Pure 3D First Signal Black Hole & 3D Survey Net graded in cool champagne-silver & Zeiss cyan, seamlessly matching our original clinical Overseer chrome.',
      },
      {
        key: 'd',
        badge: 'D',
        name: '0×A · Holographic Neural-Optic Resonance',
        origin: 'hybrid',
        blendTag: '50% 0 · 50% A',
        summary: 'Surrounds the 3D Black Hole & all 7 Overseer phases with live Newton-ring optical interference & voice-reactive 3:2/5:4 Lissajous resonance harmonics.',
      },
    ],
  },
  {
    id: 'sibling_comms',
    index: 3,
    group: 'cosmic',
    groupLabel: 'I · Black Hole, Title & Channels (0 × A Hybrids)',
    title: 'Sibling 1420 · Relay Call',
    subtitle: 'Blending original sky-overlay comms (0) with Dual Black-Hole Relay (A)',
    description: 'Keep our 14 light-minute sibling conversation feel while blending the live 3D starfield with twin eclipse relay orbs and mint-gold signal telemetry.',
    defaultVariant: 'b',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: true,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · Sky Overlay Comms',
        origin: 'original',
        summary: 'Current live 3D sky with slim mint-accented 14 LIGHT-MIN · 14m LAG glass panel.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'Dual Black-Hole Relay',
        origin: 'elevated',
        summary: 'Warm gold Probe 1419 & Probe 1420 black-hole orbs with traveling carrier pulse and obsidian-brass comms column.',
      },
      {
        key: 'b',
        badge: 'B',
        name: '0×A · Live Sky + Mint-Gold Dual Orbs',
        origin: 'hybrid',
        blendTag: '55% 0 · 45% A',
        summary: 'Our real 18,000-star sky behind transparent Dual-Orb Relay (warm gold 1419 + mint-teal 1420 orb & pulse) with our original slim mint comms glass panel.',
      },
      {
        key: 'c',
        badge: 'C',
        name: '0×A · Live Sky + Brass-Mint Waveform',
        origin: 'hybrid',
        blendTag: '80% 0 · 20% A',
        summary: 'Unobstructed live navigable 3D starfield + our original comms layout gently elevated with warm brass-mint hairlines & voice-reactive carrier bars.',
      },
      {
        key: 'd',
        badge: 'D',
        name: '0×A · 14-Min Quantum Ribbon + Dual Orbs',
        origin: 'hybrid',
        blendTag: '50% 0 · 50% FX',
        summary: 'Real 18,000-star sky + Mint-Gold Dual Orbs braided by a live 14-light-minute relativistic carrier wave packet & Zeiss-mint phase lock ring.',
      },
    ],
  },
  {
    id: 'dream_hub',
    index: 4,
    group: 'dream_walks',
    groupLabel: 'II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)',
    title: 'Dream Hub · Multi-Room 3D vs 2D Cloud',
    subtitle: 'Open navigable 3D dream hub with 0×A Twilight-Mist biomes & 5 Psychedelic Filters',
    description: 'Compare 0 (2D Twilight Cloud) and A (Flooded Obsidian Courtyard) against 0×A dreamy biomes (Twilight Mist & Astral Glass) — test all 5 organic-psychedelic filters + Split Compare below!',
    defaultVariant: 'b',
    defaultFilter: 'oneiric_mikoshi',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · 2D Twilight Cloud',
        origin: 'original',
        summary: 'Our current 2D pan-and-wipe condensation mist expanse (DreamWorldScene) with organic memory flashes and room surfaces.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'Flooded Obsidian Courtyard (Open 3D)',
        origin: 'elevated',
        summary: 'Amber eclipse ruins, fluted stone colonnades, falling golden sand curtains, and 4 glowing memory shrines over reflective water.',
      },
      {
        key: 'b',
        badge: 'B',
        name: '0×A · Twilight Mist Courtyard (Indigo 3D)',
        origin: 'hybrid',
        blendTag: '50% 0 · 50% A',
        summary: 'Original Instance-1419 twilight-indigo Dream Cloud translated into 3D: drifting silk condensation veils, ochre shrine lanterns & glowing dew motes.',
      },
      {
        key: 'c',
        badge: 'C',
        name: '0×A · Astral Glass Sanctuary (Cosmic 3D)',
        origin: 'hybrid',
        blendTag: '40% 0 · 60% A',
        summary: 'Endless starlit aurora mirror-sea, levitating basalt-brass monolith shards, and giant translucent overhead Zeiss astrolabe rings framing the 4 shrines.',
      },
      {
        key: 'd',
        badge: 'D',
        name: 'Drowned Cathedral Sanctuary (Open 3D)',
        origin: 'elevated',
        summary: 'Submerged gothic vaults, volumetric cyan god-rays & rotating rose window — stunning paired with Oneiric Mikoshi or Opaline Mirage.',
      },
      {
        key: 'e',
        badge: 'E',
        name: '0×A · Overgrown Celestial Conservatory (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: 'Flooded shattered Zeiss meridian dome with 16 iron-brass vault ribs, hanging bioluminescent star-willows, rotating armillary spheres & lotus lanterns.',
      },
      {
        key: 'f',
        badge: 'F',
        name: '0×A · Inverted-Time Clockwork Vault (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: 'Colossal submerged astronomical gears & pendulums, upward-pouring golden hourglass sand cascades into a shattered crown, and levitating chairs & porcelain shards.',
      },
      {
        key: 'g',
        badge: 'G',
        name: '0×A · Infinite Mirror-Prism Labyrinth (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: 'Dichroic infinity-corridor monolith mirrors, suspended polyhedral prism chandeliers & a twin-crescent refracting halo above the endless mirror sea.',
      },
    ],
  },
  {
    id: 'dream_walk_kitchen',
    index: 5,
    group: 'dream_walks',
    groupLabel: 'II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)',
    title: 'Walk · The Kitchen (Psychedelic Pilgrimage)',
    subtitle: '42m winding dreamy approach to the Spouse memory table',
    description: 'Walk the curved causeway with 5 organic-psychedelic 3D filters (Oneiric Mikoshi, Impasto Reverie, Opaline Mirage, Lucid Palimpsest, Velvet Phosphene) + live Split Compare.',
    defaultVariant: 'b',
    defaultFilter: 'impasto_reverie',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: 'a',
        badge: 'A',
        name: 'Sculpted Eclipse Causeway',
        origin: 'elevated',
        summary: 'Fluted sandstone colonnades, floating lintels pouring golden sand curtains, torn linen banners & detailed kitchen table.',
      },
      {
        key: 'b',
        badge: 'B',
        name: '0×A · Twilight Mist Causeway',
        origin: 'hybrid',
        blendTag: '55% 0 · 45% A',
        summary: 'Original twilight-indigo mist & condensation silk veils drifting around dark columns while the warm amber kitchen table glows like a fragile ember ahead.',
      },
      {
        key: 'c',
        badge: 'C',
        name: '0×A · Astral Glass Causeway',
        origin: 'hybrid',
        blendTag: '45% 0 · 55% A',
        summary: 'Starlit aurora dome mirrored in dark obsidian glass, levitating monolith fragments, and colossal celestial astrolabe rings overhead.',
      },
      {
        key: 'd',
        badge: 'D',
        name: 'Liminal Nocturne Pier (Eerie Fog)',
        origin: 'elevated',
        summary: 'Rain-rippled black reflection water, leaning sodium streetlamps in dense slate fog, floating dark window frames & isolated table.',
      },
      {
        key: 'e',
        badge: 'E',
        name: '0×A · Overgrown Conservatory Causeway (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: 'Shattered celestial botanical dome arching over the kitchen pilgrimage with swaying glowing willow curtains & brass equatorial armillaries.',
      },
      {
        key: 'f',
        badge: 'F',
        name: '0×A · Clockwork Hourglass Causeway (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: 'Walk between slowly turning submerged horology gears, levitating chairs & rising golden sand streams toward the glowing kitchen table.',
      },
      {
        key: 'g',
        badge: 'G',
        name: '0×A · Mirror-Prism Causeway (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: 'Traverse concentric arcs of glowing dichroic infinity-mirror monoliths & hanging prism chandeliers toward the warm kitchen table.',
      },
    ],
  },
  {
    id: 'dream_walk_mirror',
    index: 6,
    group: 'dream_walks',
    groupLabel: 'II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)',
    title: 'Walk · Steamed Mirror (Psychedelic Pilgrimage)',
    subtitle: 'Aquatic 3D approach with 28 iridescent swimming koi & ocean-caustic mirror',
    description: 'Watch 28 luminous koi paint dreamy persistence trails through the air as you approach the steamed oval brass mirror. Try Opaline Mirage or Lucid Palimpsest!',
    defaultVariant: 'b',
    defaultFilter: 'opaline_mirage',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: 'a',
        badge: 'A',
        name: 'Submerged Gallery & Shoal',
        origin: 'elevated',
        summary: 'Flooded fluted stone colonnade, rising golden sand/mist, 28 iridescent koi & caustic oval brass mirror.',
      },
      {
        key: 'b',
        badge: 'B',
        name: '0×A · Twilight Mist & Koi Shoal',
        origin: 'hybrid',
        blendTag: '55% 0 · 45% A',
        summary: 'Deep indigo Dream-Cloud mist with billowing condensation veils and luminous golden-pearl koi circling toward the glowing mirror.',
      },
      {
        key: 'c',
        badge: 'C',
        name: '0×A · Astral Mirror Void',
        origin: 'hybrid',
        blendTag: '45% 0 · 55% A',
        summary: 'Mirror sea reflecting swirling starlight & overhead astrolabe rings, making the koi shoal look like swimming constellations.',
      },
      {
        key: 'd',
        badge: 'D',
        name: 'Drowned Cathedral Nave',
        origin: 'elevated',
        summary: 'Towering gothic ribs, volumetric cyan light shafts & rotating rose window framing the mirror.',
      },
      {
        key: 'e',
        badge: 'E',
        name: '0×A · Celestial Conservatory & Koi (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: '28 luminous koi gliding beneath hanging bioluminescent willow vines and shattered emerald-sapphire conservatory vaults toward the mirror.',
      },
      {
        key: 'f',
        badge: 'F',
        name: '0×A · Inverted Clockwork Mirror Vault (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: 'Colossal submerged clockwork gears, upward-falling golden hourglass sand & floating memory fragments framing the steamed mirror.',
      },
      {
        key: 'g',
        badge: 'G',
        name: '0×A · Infinite Mirror-Prism Gallery (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: '28 luminous koi weaving through colossal dichroic infinity-corridor mirror monoliths toward the steamed oval mirror.',
      },
    ],
  },
  {
    id: 'dream_walk_threshold',
    index: 7,
    group: 'dream_walks',
    groupLabel: 'II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)',
    title: 'Walk · Wake Threshold (Psychedelic Audit Ascent)',
    subtitle: 'Ascend past Kitchen & Mirror vignettes into the blinding waking doorway',
    description: 'Walk between both surviving memory shrines (test Prune Mirror live!) and climb into the blinding doorway. Try Oneiric Mikoshi or Velvet Phosphene at low Warmth H%!',
    defaultVariant: 'b',
    defaultFilter: 'velvet_phosphene',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: 'a',
        badge: 'A',
        name: 'Eclipse Ascent · Both Vignettes',
        origin: 'elevated',
        summary: 'Fluted amber ruins, Kitchen Table & Mirror flanking the walkway, rising basalt staircase to the White Door beneath the eclipse.',
      },
      {
        key: 'b',
        badge: 'B',
        name: '0×A · Twilight Mist Ascent',
        origin: 'hybrid',
        blendTag: '55% 0 · 45% A',
        summary: 'Both warm memory vignettes floating like islands in deep indigo twilight mist before ascending into stark waking light.',
      },
      {
        key: 'c',
        badge: 'C',
        name: '0×A · Astral Glass Threshold',
        origin: 'hybrid',
        blendTag: '45% 0 · 55% A',
        summary: 'Monumental starlit void & slow-turning celestial astrolabe rings hovering above the threshold stairs and surviving rooms.',
      },
      {
        key: 'd',
        badge: 'D',
        name: 'Liminal Nocturne Clinical Threshold',
        origin: 'elevated',
        summary: 'Cold fog-wrapped pier with bare lamps fading into darkness as you climb into the blinding exit portal.',
      },
      {
        key: 'e',
        badge: 'E',
        name: '0×A · Celestial Conservatory Threshold (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: 'Ascend through swaying glowing star-willows and open meridian observatory ribs into the blinding waking doorway.',
      },
      {
        key: 'f',
        badge: 'F',
        name: '0×A · Inverted Clockwork Ascent (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: 'Climb past frozen levitating memory furniture and giant horology gears into the shattered golden hourglass wake threshold.',
      },
      {
        key: 'g',
        badge: 'G',
        name: '0×A · Mirror-Prism Threshold Ascent (3D)',
        origin: 'hybrid',
        blendTag: 'NEW BIOME',
        summary: 'Ascend through refracting infinity-mirror monoliths and prismatic overhead shafts into the blinding waking doorway.',
      },
    ],
  },
  {
    id: 'dialogue_dream',
    index: 8,
    group: 'dialogue',
    groupLabel: 'III · Conversations & Portraits (0 × A Hybrids)',
    title: 'Dream & Intake Conversations',
    subtitle: 'Original wiped-impasto portraits + Candidate K shader with subtle 0×A polish',
    description: 'Keep our image-based wiped-impasto portraits & Disco Elysium choice plates intact while comparing exact doses of Afterlight’s warm brass & drifting dust/steam.',
    defaultVariant: 'b',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: true,
    supportsPosture: true,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · Wiped Impasto + Layout A',
        origin: 'original',
        summary: 'Exact live Instance-1419 DreamCanvas (wiped portraits + Candidate K H% shader) with original Layout A ribbon & choices.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'Original Portraits + Warm Brass & Motes',
        origin: 'elevated',
        summary: 'Full obsidian-brass ribbon framing + drifting golden dust motes & rising mug steam over our wiped portrait.',
      },
      {
        key: 'b',
        badge: 'B',
        name: '0×A · Original Layout + Whisper Motes',
        origin: 'hybrid',
        blendTag: '75% 0 · 25% A',
        summary: '100% original Layout A chrome, slate-ink wash & Disco Elysium choices, adding ONLY delicate drifting coffee steam & golden motes over the painting.',
      },
      {
        key: 'c',
        badge: 'C',
        name: '0×A · Original Portraits + Brass Hairline',
        origin: 'hybrid',
        blendTag: '55% 0 · 45% A',
        summary: 'Our wiped portraits & Disco Elysium choices paired with Afterlight’s crisp single-pixel burnished-brass warmth bar and soft voice-reactive halo.',
      },
      {
        key: 'd',
        badge: 'D',
        name: '0×A · Living Watercolor Aura & Steam',
        origin: 'hybrid',
        blendTag: '65% 0 · 35% FX',
        summary: 'Keeps our beloved wiped oil-impasto portraits and Layout A dialogue untouched while floating delicate bioluminescent watercolor plumes & silk phase arcs in the left margin.',
      },
    ],
  },
  {
    id: 'sky_optics',
    index: 9,
    group: 'optics',
    groupLabel: 'IV · Observatory Sky & Instruments (0 × A Hybrids)',
    title: '3D Observatory Sky · Visual Cues',
    subtitle: 'Blending cold Zeiss astrophotography (0) with Solar Brass optics (A)',
    description: 'Pan and zoom our real 18,000-star OpticsScene sky while comparing 0 (pure cold Zeiss) and A (full Solar Brass) against restrained 0×A brass-hairline hybrids.',
    defaultVariant: 'b',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · Cold Zeiss Astrophotography',
        origin: 'original',
        summary: 'Pitch-black deep-field astrophotography with crisp silver-cyan Zeiss hairlines and reticle.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'Solar Brass Lens Accents',
        origin: 'elevated',
        summary: 'Full 180-tick warm burnished-brass rim, golden cardinal notches, and subtle warm optical vignette.',
      },
      {
        key: 'b',
        badge: 'B',
        name: '0×A · Zeiss Sky + Brass Cardinal Ticks',
        origin: 'hybrid',
        blendTag: '75% 0 · 25% A',
        summary: 'Keeps our cold Zeiss inner reticle & pitch-black cosmos completely untouched, adding warm burnished brass strictly on the 4 cardinal lock ticks & center pip.',
      },
      {
        key: 'c',
        badge: 'C',
        name: '0×A · Zeiss Inner + Whisper Outer Brass Ring',
        origin: 'hybrid',
        blendTag: '50% 0 · 50% A',
        summary: 'Original crisp silver-cyan Zeiss reticle nested cleanly inside a faint low-opacity calibrated brass horizon ring.',
      },
      {
        key: 'd',
        badge: 'D',
        name: '0×A · Live Gravitational Microlens & JWST Spikes',
        origin: 'hybrid',
        blendTag: '60% 0 · 40% FX',
        summary: 'Move your pointer across the 18,000-star sky: a floating thin-film Einstein lensing ring with tangential shear arcs and 6-point JWST spikes follows smoothly.',
      },
    ],
  },
  {
    id: 'hibernation_instruments',
    index: 10,
    group: 'optics',
    groupLabel: 'IV · Observatory Sky & Instruments (0 × A Hybrids)',
    title: 'Instrument Bezel & Hibernation Cues',
    subtitle: 'Blending Proposal C Zeiss Iris (0) with Solar Brass Progress Rim & Black Hole Hibernation (A)',
    description: 'Compare our Proposal C Zeiss Iris against Solar Brass perimeter progress arcs and a calm Zeiss-tinted Black Hole 5-year hibernation interlude.',
    defaultVariant: 'b',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · Zeiss Iris Stage',
        origin: 'original',
        summary: 'Current ultra-thin silver/amber concentric Zeiss caliper arcs framing the JWST deep field.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'Solar Brass Eyepiece + Progress Rim',
        origin: 'elevated',
        summary: 'Full 180-tick graduated brass eyepiece where the outer ring itself illuminates as the lock-progress indicator.',
      },
      {
        key: 'b',
        badge: 'B',
        name: '0×A · Zeiss Iris + Brass Progress Arc',
        origin: 'hybrid',
        blendTag: '60% 0 · 40% A',
        summary: 'Keeps our ultra-clean Proposal C Zeiss caliper lines while adopting Afterlight’s crisp illuminated outer golden perimeter progress arc.',
      },
      {
        key: 'c',
        badge: 'C',
        name: '0×A · Black Hole + Zeiss Cryo Hibernation',
        origin: 'hybrid',
        blendTag: '50% 0 · 50% A',
        summary: 'Slowly breathing champagne-silver Black Hole drifting in deep dark behind our understated Zeiss 5-year cryo hibernation readout.',
      },
      {
        key: 'd',
        badge: 'D',
        name: '0×A · Cryo-Frost Filigree & Parhelia Halo',
        origin: 'hybrid',
        blendTag: '55% 0 · 45% FX',
        summary: 'Slide Warmth H% down (90% → 18%) to watch geometric cryo-ice needles and twin 22° parhelia sundogs bloom organically around the SMACS 0723 eyepiece.',
      },
    ],
  },
] as const;

export const STUDIO_STORAGE_KEY = 'i1419.visualstudio.picks.v2';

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

export function exportStudioDirectionMarkdown(data: StudioStoreData): string {
  const lines: string[] = [
    '# Instance-1419 · Round 2 Visual Direction (0 × A Hybrids & Psychedelic Dream Filters)',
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
  if (pickedCount === 0 && lines.length <= 4) {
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
