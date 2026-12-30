import type { GameState } from '../../engine/StateStore';
import type { CosmicSpectralMode } from '../visual/models/cosmicModels';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import type { CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import type { OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import type { DreamPrismFoldMode } from '../visual/types';
import { findMinigameViewEntry } from '../minigames/views/minigameViewCatalog';

export type LiveSectionId =
  | 'title'
  | 'overseer_briefing'
  | 'sky_optics'
  | 'sibling_comms'
  | 'minigame'
  | 'dream_hub'
  | 'dream_dialogue'
  | 'hibernation';

export interface LiveSectionContext {
  id: LiveSectionId;
  label: string;
  shortLabel: string;
  subtitle: string;
  activeMinigameId: string | null;
  activePersonaId: string | null;
  warmthPct: number;
  shift: number;
}

export type RibbonAccentId = 'original' | 'dune' | 'mercury' | 'foil' | 'nacre' | 'palomar';

export const RIBBON_ACCENT_OPTIONS: ReadonlyArray<{ id: RibbonAccentId; label: string }> = [
  { id: 'original', label: 'Original Game Default' },
  { id: 'dune', label: 'Dune Amber Brass' },
  { id: 'mercury', label: 'Silver Mercury Chrome' },
  { id: 'foil', label: 'Dimensional Foil Violet' },
  { id: 'nacre', label: 'Solaris Nacre Cyan' },
  { id: 'palomar', label: 'Palomar Archival Blue' },
];

export const COSMIC_SUBJECT_OPTIONS: ReadonlyArray<{ id: 'original' | CosmicSubjectKind; label: string }> = [
  { id: 'original', label: 'Original Game (No 3D Overlay)' },
  { id: 'first_signal', label: 'Silver Disk Black Hole' },
  { id: 'bronze_probe', label: 'Bronze Eclipse Probe' },
  { id: 'celestial_astrolabe', label: 'Zeiss Dyson-Ring Astrolabe' },
  { id: 'quantum_monolith', label: 'Obsidian Singularity Monolith' },
  { id: 'glass_nebula_eye', label: 'Zeiss Optical Nebula Eye' },
  { id: 'trisol_droplet', label: 'Three-Sun Mirror Droplet' },
  { id: 'dune_citadel', label: 'Solar Citadel Eclipse' },
  { id: 'acoustic_monolith', label: 'Alpine Acoustic Monolith' },
  { id: 'gargantua_tidal', label: 'Relativistic Dual-Arch Horizon' },
  { id: 'veiled_sovereign_eclipse', label: 'Veiled Sovereign Eclipse (Robed)' },
  { id: 'chrono_jade_ring', label: 'Chronos Jade Horology Ring' },
  { id: 'tesseract_hypercube_core', label: '5D Tesseract Hypercube Core' },
  { id: 'bismuth_crystal_crown', label: 'Iridescent Bismuth Crystal Crown' },
  { id: 'orrery', label: 'Orbital Survey Orrery' },
];

export const SPECTRAL_OPTIONS: ReadonlyArray<{ id: CosmicSpectralMode; label: string }> = [
  { id: 'default', label: 'Silver & Gold (Default)' },
  { id: 'infrared', label: 'JWST Deep Infrared' },
  { id: 'cherenkov', label: 'Cherenkov Ice Blue' },
  { id: 'solarized', label: 'Solarized Corona' },
  { id: 'biolum_abyss', label: 'Bioluminescent Emerald' },
  { id: 'ultraviolet_x', label: 'Chandra X-Ray Quasar' },
  { id: 'opal_prism', label: 'Mother-of-Pearl Opal' },
  { id: 'crimson_horizon', label: 'Crimson Eclipse' },
];

export const DREAM_BIOME_OPTIONS: ReadonlyArray<{ id: 'original_2d' | DreamBiomeId; label: string }> = [
  { id: 'original_2d', label: 'Original 2D Dream Cloud' },
  { id: 'twilight_mist', label: '3D · Twilight Mist Court (V1)' },
  { id: 'brutalist_desert_cathedral', label: '3D · Wind-Organ Basalt Cathedral (V2)' },
  { id: 'dune_monolith_sea', label: '3D · Singing Basalt Monolith Sea' },
  { id: 'trisol_syzygy_plain', label: '3D · Three-Sun Syzygy Plain (V3)' },
  { id: 'two_d_foil_horizon', label: '3D · 2D-Foil Horizon (V4)' },
  { id: 'sophon_sky_lattice', label: '3D · Sky-Circuit Lattice' },
  { id: 'solaris_memory_tesseract', label: '3D · Solaris Memory Tesseract (V5)' },
  { id: 'archive_nebula', label: '3D · Sunken Library of 1,417 Watches (V6)' },
  { id: 'acoustic_monolith_fog', label: '3D · Alpine Acoustic Monolith Fog (V7)' },
  { id: 'gargantua_tidal_pier', label: '3D · Relativistic Tidal Pier (V8)' },
  { id: 'mirror_hall_robed_endless', label: '3D · Endless Mirror-Hall of Robed Echoes (V9)' },
  { id: 'robed_dunes_monolith_pilgrimage', label: '3D · Dune Pilgrimage of Robed Figures' },
  { id: 'robed_vigil_procession', label: '3D · Robed Vigil Lantern Procession' },
  { id: 'veiled_choir_amphitheater', label: '3D · Veiled Choir Amphitheater' },
  { id: 'chrono_jade_obelisks', label: '3D · Chronos Jade Obelisks (V10)' },
  { id: 'tesseract_gravity_cathedral', label: '3D · 5D Gravity-String Cathedral (V11)' },
  { id: 'bismuth_eclipse_sanctum', label: '3D · Iridescent Bismuth Sanctum (V12)' },
  { id: 'prismatic_shimmer_glade', label: '3D · Prismatic Shimmer Glade' },
  { id: 'astral_glass', label: '3D · Astral Glass Observatory' },
  { id: 'drowned_cathedral', label: '3D · Drowned Cathedral' },
  { id: 'eclipse_ruins', label: '3D · Eclipse Ruins' },
  { id: 'observatory_garden', label: '3D · Overgrown Celestial Conservatory' },
  { id: 'hourglass_vault', label: '3D · Inverted-Time Clockwork Vault' },
  { id: 'prism_labyrinth', label: '3D · Infinite Prism Labyrinth' },
  { id: 'solaris_mirror_atoll', label: '3D · Solaris Torii Atoll' },
  { id: 'origami_star_cathedral', label: '3D · Origami Star Cathedral' },
  { id: 'mycelium_star_forest', label: '3D · Bioluminescent Mycelium Forest' },
  { id: 'sunken_aqueduct_escher', label: '3D · Escher Sky Aqueducts' },
  { id: 'stained_glass_abyss', label: '3D · Stained-Glass Rose Abyss' },
  { id: 'floating_cloud_temple', label: '3D · Floating Cloud-Step Temple' },
  { id: 'coral_glass_reef', label: '3D · Coral-Glass Biolum Reef' },
  { id: 'sunlit_paper_lantern_sea', label: '3D · Night-Sea Lantern Pavilion' },
  { id: 'amber_sakura_observatory', label: '3D · Amber Sakura Observatory' },
  { id: 'kaleido_mirror_sanctum', label: '3D · Mirror Orb Sanctum' },
  { id: 'liminal_nocturne', label: '3D · Liminal Nocturne' },
  { id: 'last_meridian', label: '3D · Last Meridian' },
];

export const DREAM_LENS_OPTIONS: ReadonlyArray<{ id: DreamPrismFoldMode; label: string }> = [
  { id: 0, label: 'None (Natural Camera)' },
  { id: 1, label: '3-Fold Crystal' },
  { id: 2, label: '6-Fold Snowflake' },
  { id: 3, label: 'Escher Mirror' },
  { id: 4, label: 'Droste Infinite Portal' },
  { id: 5, label: '180° IMAX Fisheye' },
  { id: 6, label: 'Hyperbolic Poincaré Disk' },
  { id: 7, label: 'Anamorphic Mirage' },
  { id: 8, label: 'Rose Mandala' },
  { id: 9, label: 'Einstein-Ring Warp' },
  { id: 10, label: 'Möbius Spiral Ribbon' },
  { id: 11, label: '12-Facet Crystal Prism' },
  { id: 14, label: 'Mercury Mirror-Ball' },
  { id: 15, label: 'Rose-12 Cathedral' },
];

export const SECTION_OVERLAY_OPTIONS: Record<
  'overseer_briefing' | 'sky_optics' | 'sibling_comms' | 'dream_dialogue' | 'hibernation',
  ReadonlyArray<{ id: OverlayEffectKind; label: string }>
> = {
  overseer_briefing: [
    { id: 'none', label: 'Original (No Extra Overlay)' },
    { id: 'overseer_zeiss_glass', label: 'Zeiss Glass Calipers' },
    { id: 'overseer_harmonic_scope', label: 'Harmonic Lissajous Scope' },
    { id: 'overseer_tesseract_halo', label: '4D Tesseract Halo' },
    { id: 'overseer_orrery_rings', label: 'Ephemeris Orrery Rings' },
    { id: 'overseer_seam_interferometer', label: 'Seam Interferometer' },
    { id: 'overseer_robed_echo', label: 'Robed Vigil Echo' },
  ],
  sky_optics: [
    { id: 'none', label: 'Original Sky Reticle' },
    { id: 'sky_zeiss_brass_ticks', label: 'Zeiss-Brass Vernier Ticks (V1)' },
    { id: 'sky_solar_brass', label: 'Dune Solar Brass Ring (V2)' },
    { id: 'sky_einstein_cross', label: 'Einstein Cross Caustic Diamond (V3)' },
    { id: 'sky_spectral_prism_scanner', label: 'Spectral Prism Scanner (V4/V12)' },
    { id: 'sky_microlens_jwst', label: 'JWST Microlens Aperture (V5/V8)' },
    { id: 'sky_zeiss_outer_ring', label: 'Palomar Zeiss Outer Ring (V6)' },
    { id: 'sky_astrolabe_constellations', label: 'Celestial Astrolabe Rete (V10)' },
    { id: 'sky_three_body_ephemeris', label: 'Three-Sun Orbital Ephemeris' },
  ],
  sibling_comms: [
    { id: 'none', label: 'Original (No Extra Overlay)' },
    { id: 'sibling_quantum_ribbon', label: '14-Min Quantum Ribbon' },
    { id: 'sibling_light_cone', label: 'Minkowski Light-Cone Wavefronts' },
    { id: 'sibling_gravitational_echo', label: 'Gravitational Echo Rings' },
  ],
  dream_dialogue: [
    { id: 'none', label: 'Original Wiped Portrait' },
    { id: 'dream_motes_whisper', label: 'Whisper Steam & Dust Motes' },
    { id: 'dream_motes_warm', label: 'Warm Candle Motes' },
    { id: 'dream_motes_halo', label: 'Living Watercolor Aura' },
    { id: 'dream_motes_prism_veil', label: 'Dream-Glass Prism Veil' },
    { id: 'dream_motes_rain_glass', label: 'Rain-on-Window & Candlelight' },
    { id: 'dream_motes_robed_veil', label: 'Robed Vigil Mist Veil' },
    { id: 'dream_motes_psychedelic', label: 'Iridescent Halo Motes' },
  ],
  hibernation: [
    { id: 'none', label: 'Original Cryo Screen' },
    { id: 'instrument_cryo_frost', label: 'Cryo-Frost Filigree & 22° Parhelia' },
    { id: 'instrument_quantum_interferometer', label: 'Michelson Cryo-Interferometer' },
    { id: 'instrument_pulsar_ripples', label: 'Pulsar Synchrotron Wavefront' },
    { id: 'instrument_zeiss_brass_arc', label: 'Zeiss Brass Progress Arc' },
  ],
};

function isVisible(el: Element | null): boolean {
  if (!el || !(el instanceof HTMLElement)) return false;
  return !el.classList.contains('hidden') && !el.hidden && getComputedStyle(el).display !== 'none';
}

/** Detect which exact section of the live playable game the user is looking at right now. */
export function detectLiveSection(appRoot: HTMLElement, state: GameState): LiveSectionContext {
  const warmthPct = Math.round(state.humanity);
  const shift = state.shift;

  const hib = appRoot.querySelector('.hibernation-interlude');
  if (hib && isVisible(hib)) {
    return {
      id: 'hibernation',
      label: 'Cryo Hibernation Interlude',
      shortLabel: 'Cryo Sleep',
      subtitle: `Shift ${shift} · ${warmthPct}% Warmth`,
      activeMinigameId: null,
      activePersonaId: null,
      warmthPct,
      shift,
    };
  }

  if (state.mode === 'boot') {
    const titleVisible = isVisible(appRoot.querySelector('#title-overlay'));
    if (titleVisible) {
      return {
        id: 'title',
        label: 'Title & Opening Cosmos',
        shortLabel: 'Title Screen',
        subtitle: 'Live Boot Aperture',
        activeMinigameId: null,
        activePersonaId: null,
        warmthPct,
        shift,
      };
    }
    return {
      id: 'overseer_briefing',
      label: 'Prologue & Overseer Cold Start',
      shortLabel: 'Overseer',
      subtitle: 'Live Intake Briefing',
      activeMinigameId: null,
      activePersonaId: null,
      warmthPct,
      shift,
    };
  }

  if (state.mode === 'waking_3d') {
    const mgOverlay = appRoot.querySelector('#minigame-overlay');
    if (mgOverlay && isVisible(mgOverlay)) {
      const codeEl = mgOverlay.querySelector('.mg-title, .instrument-title, #mg-title');
      const rawTitle = codeEl?.textContent?.trim() ?? '';
      const activeMgId = inferMinigameIdFromDom(mgOverlay, rawTitle);
      const entry = activeMgId ? findMinigameViewEntry(activeMgId) : null;
      return {
        id: 'minigame',
        label: entry ? `Minigame · ${entry.title}` : rawTitle ? `Minigame · ${rawTitle}` : 'Live Cosmic Minigame',
        shortLabel: entry ? entry.code : 'Minigame',
        subtitle: `Shift ${shift} · Playing Live Instrument`,
        activeMinigameId: activeMgId,
        activePersonaId: null,
        warmthPct,
        shift,
      };
    }
    const comms = appRoot.querySelector('#comms-panel');
    if (comms && isVisible(comms)) {
      return {
        id: 'sibling_comms',
        label: 'Sibling 1420 Comms',
        shortLabel: 'Sibling 1420',
        subtitle: `Shift ${shift} · 14m Light-Lag Channel`,
        activeMinigameId: null,
        activePersonaId: null,
        warmthPct,
        shift,
      };
    }
    return {
      id: 'sky_optics',
      label: 'Sky Optics & 18,000-Star Field',
      shortLabel: 'Sky Optics',
      subtitle: `Shift ${shift} · ${warmthPct}% Warmth`,
      activeMinigameId: null,
      activePersonaId: null,
      warmthPct,
      shift,
    };
  }

  // Dream mode or ending
  const dreamLayer = appRoot.querySelector('#dream-layer');
  const overseerPanel = appRoot.querySelector('#overseer-panel');
  if (overseerPanel && isVisible(overseerPanel)) {
    return {
      id: 'overseer_briefing',
      label: 'Overseer Dream Audit',
      shortLabel: 'Overseer Audit',
      subtitle: `Shift ${shift} · ${warmthPct}% Warmth`,
      activeMinigameId: null,
      activePersonaId: null,
      warmthPct,
      shift,
    };
  }
  const submode = dreamLayer?.getAttribute('data-dream-submode');
  if (submode === 'cloud') {
    return {
      id: 'dream_hub',
      label: 'Dream World Hub',
      shortLabel: 'Dream Hub',
      subtitle: `Shift ${shift} · ${warmthPct}% Warmth`,
      activeMinigameId: null,
      activePersonaId: null,
      warmthPct,
      shift,
    };
  }
  return {
    id: 'dream_dialogue',
    label: 'Dream Dialogue & Portrait',
    shortLabel: 'Dream Portrait',
    subtitle: `Shift ${shift} · ${warmthPct}% Warmth`,
    activeMinigameId: null,
    activePersonaId: state.activeDreamPersonaId || null,
    warmthPct,
    shift,
  };
}

function inferMinigameIdFromDom(overlay: Element, titleText: string): string | null {
  const ds = (overlay as HTMLElement).dataset?.minigameId;
  if (ds) return ds;
  const norm = titleText.toLowerCase();
  if (!norm) return null;
  const pairs: Array<[string, string]> = [
    ['constellation', 'constellation_recall'],
    ['lens', 'lens_focus'],
    ['prism', 'spectral_prism'],
    ['wave', 'wave_shaper'],
    ['polariz', 'polarization_filter'],
    ['exposure', 'exposure_stacker'],
    ['transit', 'exoplanet_transit'],
    ['coronagraph', 'coronagraph_mask'],
    ['pulsar', 'pulsar_echo'],
    ['radio', 'radio_triangulation'],
    ['binary', 'binary_mass_scale'],
    ['loupe', 'multiband_loupe'],
    ['slingshot', 'gravity_slingshot'],
    ['michelson', 'michelson_fringe'],
    ['dispersion', 'light_dispersion'],
    ['einstein', 'einstein_cross'],
    ['cepheid', 'cepheid_ladder'],
    ['supernova', 'supernova_echoes'],
    ['blink', 'starfield_blink'],
    ['parallax', 'parallax_depth'],
    ['seam', 'horizon_seam_stitcher'],
  ];
  for (const [needle, id] of pairs) {
    if (norm.includes(needle)) return id;
  }
  return null;
}
