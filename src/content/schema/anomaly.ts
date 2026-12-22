/** Content schema types (shapes of content JSON). The engine imports these; content never imports the engine. */

export type ShowcaseType = 'star_system' | 'nebula' | 'grav_lens' | 'deep_field' | 'antipodal_poles';

export type ScaleClass =
  | 'planet'
  | 'star_system'
  | 'nebula'
  | 'galaxy'
  | 'galaxy_cluster'
  | 'horizon_anomaly';

export type AnomalyRole = 'baseline' | 'boundary_bleed' | 'direct_anomaly';

export interface AnomalyCatalogRef {
  catalog: string;
  designation: string;
  raJ2000Deg: number;
  decJ2000Deg: number;
  distanceLy: number;
  sourceLicense: string;
}

export interface PreScanBrief {
  objective: string;
  instrumentAction: string;
  whyNow: string;
}

export interface PostScanEcho {
  dossierFinding: string;
  psycheVoice: string;
  psycheLine: string;
  storyFlag: string;
  unlocksStoryletId: string | null;
  /** Codex key quietly unlocked on the first decode (no dialogue; the HUD archive hint shows it). */
  codexUnlock?: string;
}

export interface ProofContribution {
  phase: number;
  proofThread: string;
  weight: number;
}

export interface AnomalySpec {
  id: string;
  label: string;
  subtitle: string;
  bandName: string;
  showcaseType: ShowcaseType;
  scaleClass?: ScaleClass;
  minigameId: string;
  plateId?: string;
  preferredVariantIndex?: number;
  raDeg: number;
  decDeg: number;
  distanceLabel?: string;
  actionVerb?: string;
  anomalyRole?: AnomalyRole;
  spoilerFloorShift?: number;
  optimalWavelengthNm: number;
  wavelengthToleranceNm: number;
  recommendedFovMax: number;
  anomalyGain: number;
  kind: 'einstein_ring' | 'horizon_lattice' | 'home_reference' | 'nebula_cloud';
  accentHex: string;
  description: string;
  realCatalogRef?: AnomalyCatalogRef;
  preScanBrief?: PreScanBrief;
  postScanEcho?: PostScanEcho;
  proofContribution?: ProofContribution;
}
