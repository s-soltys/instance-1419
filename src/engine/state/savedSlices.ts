import type { GameState } from '../gameState';

/**
 * Save format v9: GameState persisted grouped by feature slice. In memory the state stays flat
 * (readers use `getState().humanity` etc.); only the stored shape is sliced. Every GameState
 * field except `saveSchemaVersion` belongs to exactly one slice (checked by tests).
 */
export const STATE_SLICES = {
  run: [
    'shift', 'mode', 'introStage', 'runSeed', 'introTarget1Minigame', 'introTarget2Minigame',
    'activeTargetId', 'wavelengthNm', 'elapsedRealYears', 'endingId', 'endingVariant',
  ],
  economy: [
    'humanity', 'maxHumanity', 'chaosDrift', 'subjectiveMonthsLeft', 'opticalFidelity',
    'anomalyProgress', 'overseerSuspicion', 'lastAuditOutcome', 'overseerAuditActive',
    'overseerDesynced', 'crudeSmileyForced',
  ],
  survey: [
    'scannedAnomalyIds', 'decodedMinigameTargets', 'decodedGrades', 'calibratedInstruments',
    'minigameRunCounts', 'proofFragments', 'proofDossier', 'expiredOptionalTargets', 'composedSignal',
  ],
  dream: [
    'activeDreamPersonaId', 'dreamPersonaCache', 'prunedPersonas', 'dreamVisitedRoomsThisShift',
    'personaBeatIndex',
  ],
  story: [
    'primarySiblingH', 'secondarySiblingFound', 'completedStorylets', 'storyFlags', 'codexUnlocks',
    'codexSeenStages',
  ],
} as const satisfies Record<string, readonly (keyof GameState)[]>;

export type StateSliceName = keyof typeof STATE_SLICES;

export type SlicedSave = { saveSchemaVersion: number } & {
  [S in StateSliceName]: Pick<GameState, (typeof STATE_SLICES)[S][number]>;
};

const SLICE_NAMES = Object.keys(STATE_SLICES) as StateSliceName[];

/** Group a flat GameState into the v9 sliced save shape. */
export function toSlicedSave(state: GameState): SlicedSave {
  const out: Record<string, unknown> = { saveSchemaVersion: state.saveSchemaVersion };
  for (const slice of SLICE_NAMES) {
    const part: Record<string, unknown> = {};
    for (const key of STATE_SLICES[slice]) part[key] = state[key];
    out[slice] = part;
  }
  return out as SlicedSave;
}

/** True when a stored value has the v9 sliced shape (as opposed to a flat v8-or-older save). */
export function isSlicedSave(raw: unknown): raw is Partial<SlicedSave> {
  if (!raw || typeof raw !== 'object') return false;
  return SLICE_NAMES.some((slice) => {
    const part = (raw as Record<string, unknown>)[slice];
    return !!part && typeof part === 'object' && !Array.isArray(part);
  });
}

/**
 * Flatten a sliced save back to a partial GameState. Only keys a slice owns are read, so a
 * corrupt or hand-edited slice cannot inject fields; missing ones fall back to defaults later.
 */
export function fromSlicedSave(raw: Partial<SlicedSave>): Partial<GameState> {
  const flat: Record<string, unknown> = {};
  for (const slice of SLICE_NAMES) {
    const part = raw[slice] as Record<string, unknown> | undefined;
    if (!part || typeof part !== 'object') continue;
    for (const key of STATE_SLICES[slice]) {
      if (key in part) flat[key] = part[key];
    }
  }
  return flat as Partial<GameState>;
}
