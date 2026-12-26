import { anomalies, shiftsData } from '../../content';
import type { AnomalyRole, TargetScaleClass } from '../../engine/minigames/types';

export type ControlVerb = 'trace' | 'align' | 'tune' | 'mix';

export interface MinigameStudioMeta {
  id: string;
  shift: number;
  required: boolean;
  targetId: string;
  targetTitle: string;
  anomalyRole: AnomalyRole;
  scaleClass: TargetScaleClass;
  verb: ControlVerb;
}

const VERB_BY_ID: Record<string, ControlVerb> = {
  constellation_recall: 'trace',
  blink_spotter: 'trace',
  parallax_depth: 'trace',
  supernova_echoes: 'trace',
  einstein_cross: 'trace',

  lens_focus: 'align',
  coronagraph_mask: 'align',
  polarization_filter: 'align',
  radio_triangulation: 'align',
  horizon_seam_stitcher: 'align',
  gravity_slingshot: 'align',

  wave_shaper: 'tune',
  pulsar_echo: 'tune',
  exoplanet_transit: 'tune',
  binary_mass_scale: 'tune',
  cepheid_ladder: 'tune',
  michelson_fringe: 'tune',

  spectral_prism: 'mix',
  light_dispersion: 'mix',
  exposure_stacker: 'mix',
  multiband_loupe: 'mix',
};

export const VERB_LABELS: Record<ControlVerb, string> = {
  trace: 'TRACE · Recall & Motion',
  align: 'ALIGN · Rotate & Focus',
  tune: 'TUNE · Phase & Timing',
  mix: 'MIX · Spectrum & Stack',
};

export function buildStudioMetaMap(): Map<string, MinigameStudioMeta> {
  const shiftLookup = new Map<string, { shift: number; required: boolean }>();
  for (const s of shiftsData.shifts) {
    for (const id of s.requiredTargets) {
      shiftLookup.set(id, { shift: s.shift, required: true });
    }
    for (const id of s.optionalTargets) {
      shiftLookup.set(id, { shift: s.shift, required: false });
    }
  }

  const out = new Map<string, MinigameStudioMeta>();
  for (const raw of anomalies) {
    const shiftInfo = shiftLookup.get(raw.id) ?? { shift: 1, required: true };
    const role = (raw.anomalyRole ?? 'baseline') as AnomalyRole;
    const scale = (raw.scaleClass ?? 'star_system') as TargetScaleClass;
    out.set(raw.minigameId, {
      id: raw.minigameId,
      shift: shiftInfo.shift,
      required: shiftInfo.required,
      targetId: raw.id,
      targetTitle: raw.label ?? raw.id,
      anomalyRole: role,
      scaleClass: scale,
      verb: VERB_BY_ID[raw.minigameId] ?? 'align',
    });
  }
  return out;
}

export interface StudioReviewEntry {
  rating?: 'good' | 'meh' | 'bad';
  note?: string;
}

export type StudioReviewMap = Record<string, StudioReviewEntry>;
