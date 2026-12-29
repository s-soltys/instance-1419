export type StudioGroupId = 'cosmic' | 'dream_walks' | 'dialogue' | 'optics';

export type StageId =
  | 'title'
  | 'overseer_wakeup'
  | 'sibling_comms'
  | 'dream_hub'
  | 'dream_walk_kitchen'
  | 'dream_walk_mirror'
  | 'dream_walk_threshold'
  | 'dialogue_dream'
  | 'sky_optics'
  | 'hibernation_instruments';

export type VariantKey = '0' | 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 'j' | 'k' | 'l' | 'm' | 'n' | 'o' | 'p' | 'q' | 'r' | 's' | 't' | 'u' | 'v' | 'w' | 'x' | 'y' | 'z' | 'aa' | 'ab' | 'ac' | 'ad' | 'ae' | 'af' | 'ag' | 'ah';

export type EerieFilterId =
  | 'filmic_clean'
  | 'nocturne_halation'
  | 'oneiric_mikoshi'
  | 'impasto_reverie'
  | 'opaline_mirage'
  | 'lucid_palimpsest'
  | 'velvet_phosphene'
  | 'shimmer_refraction'
  | 'kintsugi_cyanotype'
  | 'abyssal_stargate'
  | 'melting_solarium'
  | 'bioluminescent_sumie'
  | 'stained_glass_caustics'
  | 'aerochrome_kirlian'
  | 'solar_risograph'
  | 'liquid_mercury'
  | 'ukiyoe_woodblock'
  | 'klimt_mosaic'
  | 'copperplate_etching'
  | 'turner_stormlight'
  | 'batik_silk'
  | 'thermal_aurora'
  | 'chagall_gouache'
  | 'prismatic_soapfilm'
  | 'ebru_marbling'
  | 'crystalline_borealis'
  | 'redon_pastel_velour'
  | 'cloisonne_enamel'
  | 'sophon_sky_circuit'
  | 'dune_spice_mirage'
  | 'dimensional_foil_fold'
  | 'solaris_liquid_prism'
  | 'arrival_ink_wash'
  | 'gargantua_doppler_warp'
  | 'shimmer_refraction_bloom'
  | 'chiaroscuro_velvet_veil'
  | 'sacred_geometric_lattice'
  | 'anamorphic_eclipse_flare'
  | 'bismuth_iridescent_prism'
  | 'astral_gold_leaf_wash'
  | 'hyper_chromatic_aurora';

export type DreamPrismFoldMode = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;

export type OverseerPhaseId =
  | 'point_bloom'
  | 'exploded_hull'
  | 'clock_dial'
  | 'sol_centauri'
  | 'survey_net'
  | 'pair_link'
  | 'aperture_open';

export type DreamLandmarkId = 'spawn' | 'kitchen' | 'mirror' | 'bedside' | 'threshold';

export type DreamLightMoodId =
  | 'default'
  | 'blood_eclipse'
  | 'ultraviolet_midnight'
  | 'golden_hour'
  | 'glacial_cryo'
  | 'opalescent_dawn';

export interface VariantSpec {
  key: VariantKey;
  badge: string;
  name: string;
  origin: 'original' | 'afterlight' | 'elevated' | 'hybrid';
  blendTag?: string;
  summary: string;
}

export interface StageSpec {
  id: StageId;
  index: number;
  group: StudioGroupId;
  groupLabel: string;
  title: string;
  subtitle: string;
  description: string;
  defaultVariant: VariantKey;
  defaultFilter?: EerieFilterId;
  supportsWalk: boolean;
  supportsEerieFilter: boolean;
  supportsWarmth: boolean;
  supportsOverseerPhase: boolean;
  supportsVoicePulse: boolean;
  supportsPosture: boolean;
  variants: VariantSpec[];
}

export interface EerieFilterSpec {
  id: EerieFilterId;
  category: 'clean' | 'psychedelic';
  label: string;
  shortDesc: string;
  swatch?: readonly [string, string];
}

export interface StageSelectionRecord {
  pick?: VariantKey;
  preferredFilter?: EerieFilterId;
  preferredIntensity?: number;
  notes: Partial<Record<VariantKey, string>>;
}

export type StudioStoreData = Partial<Record<StageId, StageSelectionRecord>>;
