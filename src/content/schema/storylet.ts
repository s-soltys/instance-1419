/** Content schema types (shapes of content JSON). The engine imports these; content never imports the engine. */
import type { GameMode } from './state';

export interface StoryletSpec {
  id: string;
  knot: string;
  mode: GameMode;
  once: boolean;
  priority?: number;
  conditions: {
    exactShift?: number;
    minShift?: number;
    maxShift?: number;
    minAnomalyProgress?: number;
    requiredDecodedTargets?: string[];
    minRequiredScansInShift?: number;
    minOptionalScansThisShift?: number;
    minOverseerSuspicion?: number;
    requiresFlag?: string;
    minHumanity?: number;
    maxHumanity?: number;
  };
}
