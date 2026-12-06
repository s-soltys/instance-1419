/** Content schema types (shapes of content JSON). The engine imports these; content never imports the engine. */

export interface MusicMixConfig {
  musicBaseGain: number;
  crossfadeSec: number;
  pruneSnapSec: number;
  warmFullH: number;
  coldFullH: number;
}

export interface ColdStemEntry {
  id: string;
  label: string;
  key: string;
  file: string;
}

export interface MusicCueEntry {
  id: string;
  category: 'minigame' | 'dream' | 'overseer';
  label: string;
  key: string;
  bpm: number;
  coldStem: string;
  file: string;
}

export interface MusicRoutingConfig {
  minigames: Record<string, string>;
  personas: Record<string, string>;
  defaultMinigame: string;
  defaultDream: string;
  epilogue: string;
  overseer: {
    baseline: string;
    elevated: string;
    ultimatum: string;
  };
}

export interface MusicCatalog {
  schema_version: number;
  model: string;
  loudnessTargetLufs: number;
  mix: MusicMixConfig;
  coldStems: Record<string, ColdStemEntry>;
  cues: Record<string, MusicCueEntry>;
  routing: MusicRoutingConfig;
}
