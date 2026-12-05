import { minigamesData as minigamesContent } from '../../content';
import { resolveMinigame3DConfig } from './render/Minigame3DBridge';
import type {
  CosmicPlateId,
  IMinigame,
  Minigame3DConfig,
  MinigameVariantSpec,
  TargetScaleClass,
} from './types';

export interface MinigameCatalogEntry {
  id: string;
  instrumentCode: string;
  title: string;
  subtitle: string;
  physicalPrinciple: string;
  warmthNote: string;
  supportedScales: readonly TargetScaleClass[];
  supportsAnomalyBleed: boolean;
  platePool: readonly [CosmicPlateId, CosmicPlateId, CosmicPlateId];
  variants: readonly MinigameVariantSpec[];
  backdrop3D: Minigame3DConfig;
}

function makeVariants(
  id: string,
  plates: readonly [CosmicPlateId, CosmicPlateId, CosmicPlateId],
  labels: readonly string[]
): readonly MinigameVariantSpec[] {
  return [
    { index: 0, id: `${id}_v1`, label: labels[0], plateId: plates[0] },
    { index: 1, id: `${id}_v2`, label: labels[1], plateId: plates[1] },
    { index: 2, id: `${id}_v3`, label: labels[2], plateId: plates[2] },
    { index: 3, id: `${id}_v4`, label: labels[3], plateId: plates[0] },
  ];
}

/** Shape of one entry in `src/content/minigames.json` (player-facing copy + compatibility data). */
interface MinigameContentEntry {
  id: string;
  instrumentCode: string;
  title: string;
  subtitle: string;
  physicalPrinciple: string;
  warmthNote: string;
  supportedScales: string[];
  supportsAnomalyBleed: boolean;
  platePool: string[];
  variantLabels: string[];
}

function toCatalogEntry(raw: MinigameContentEntry): MinigameCatalogEntry {
  const platePool = raw.platePool as unknown as readonly [CosmicPlateId, CosmicPlateId, CosmicPlateId];
  return {
    id: raw.id,
    instrumentCode: raw.instrumentCode,
    title: raw.title,
    subtitle: raw.subtitle,
    physicalPrinciple: raw.physicalPrinciple,
    warmthNote: raw.warmthNote,
    supportedScales: raw.supportedScales as TargetScaleClass[],
    supportsAnomalyBleed: raw.supportsAnomalyBleed,
    platePool,
    variants: makeVariants(raw.id, platePool, raw.variantLabels),
    backdrop3D: resolveMinigame3DConfig(raw.id),
  };
}

/**
 * Catalog copy and scale/plate compatibility live in `src/content/minigames.json`
 * (validated by `scripts/lint-narrative.mjs`); this module only binds it to loaders.
 */
export const MINIGAME_CATALOG: Record<string, MinigameCatalogEntry> = Object.fromEntries(
  (minigamesContent.minigames as MinigameContentEntry[]).map((raw) => [raw.id, toCatalogEntry(raw)])
);

type MinigameCtor = new () => IMinigame;

const LOADERS: Record<string, () => Promise<MinigameCtor>> = {
  wave_shaper: async () => (await import('./games/WaveShaperGame')).WaveShaperGame,
  constellation_recall: async () => (await import('./games/ConstellationRecallGame')).ConstellationRecallGame,
  pulsar_echo: async () => (await import('./games/PulsarEchoGame')).PulsarEchoGame,
  lens_focus: async () => (await import('./games/TelescopeLensFocusGame')).TelescopeLensFocusGame,
  light_dispersion: async () => (await import('./games/ChromaticDispersionGame')).ChromaticDispersionGame,
  blink_spotter: async () => (await import('./games/StarfieldBlinkSpotterGame')).StarfieldBlinkSpotterGame,
  gravity_slingshot: async () => (await import('./games/GravitySlingshotGame')).GravitySlingshotGame,
  exoplanet_transit: async () => (await import('./games/ExoplanetTransitGame')).ExoplanetTransitGame,
  spectral_prism: async () => (await import('./games/SpectralPrismMixerGame')).SpectralPrismMixerGame,
  radio_triangulation: async () => (await import('./games/RadioTriangulationGame')).RadioTriangulationGame,
  coronagraph_mask: async () => (await import('./games/CoronagraphMaskGame')).CoronagraphMaskGame,
  polarization_filter: async () => (await import('./games/PolarizationFilterGame')).PolarizationFilterGame,
  exposure_stacker: async () => (await import('./games/ExposureStackerGame')).ExposureStackerGame,
  binary_mass_scale: async () => (await import('./games/BinaryMassScaleGame')).BinaryMassScaleGame,
  cepheid_ladder: async () => (await import('./games/CepheidLadderGame')).CepheidLadderGame,
  supernova_echoes: async () => (await import('./games/SupernovaEchoesGame')).SupernovaEchoesGame,
  horizon_seam_stitcher: async () => (await import('./games/HorizonSeamStitcherGame')).HorizonSeamStitcherGame,
  michelson_fringe: async () => (await import('./games/MichelsonFringeGame')).MichelsonFringeGame,
  multiband_loupe: async () => (await import('./games/MultiBandLoupeGame')).MultiBandLoupeGame,
  einstein_cross: async () => (await import('./games/EinsteinCrossGame')).EinsteinCrossGame,
  parallax_depth: async () => (await import('./games/ParallaxDepthGame')).ParallaxDepthGame,
};

export class MinigameRegistry {
  private readonly ctorCache = new Map<string, MinigameCtor>();

  async createAsync(id: string): Promise<IMinigame> {
    const resolvedId = id in LOADERS ? id : 'wave_shaper';
    let Ctor = this.ctorCache.get(resolvedId);
    if (!Ctor) {
      Ctor = await LOADERS[resolvedId]();
      this.ctorCache.set(resolvedId, Ctor);
    }
    return new Ctor();
  }

  getEntry(id: string): MinigameCatalogEntry | undefined {
    return MINIGAME_CATALOG[id];
  }

  listIds(): string[] {
    return Object.keys(LOADERS);
  }

  listCatalog(): MinigameCatalogEntry[] {
    return Object.values(MINIGAME_CATALOG);
  }
}
