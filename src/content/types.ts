/** Code-side shapes of content JSON that don't belong to one engine module. */
import type shiftsJson from './shifts.json';

/** One shift from `shifts.json` (the inferred JSON shape). */
export type ShiftDef = (typeof shiftsJson)['shifts'][number];

export interface TableauVariant {
  image: string;
  faceAnchor?: number[];
  label?: string;
}

/** One entry of `characters.json`. Only `displayName`, `role` and `accentColor` are always set. */
export interface CharacterSpec {
  displayName: string;
  role: string;
  accentColor: string;
  avatarKind: string;
  tier?: string;
  whisperLabel?: string;
  objectGlyph?: string;
  roomTitle?: string;
  blurredSubtitle?: string;
  musicCue?: string;
  portrait?: string | null;
  tableau?: string | null;
  faceAnchor?: number[];
  postureVariants?: string[];
  tableaus?: Record<string, TableauVariant>;
  /** Speaker labels by warmth ceiling, highest first; below every tier the `displayName` shows. */
  warmthLabels?: { atLeast: number; label: string }[];
}

/** One persona room in `dream_world.json`. */
export interface DreamPersonaRoom {
  roomLabel: string;
  objectCue: string;
  imageKey: string;
  surfaceKind: string;
}
