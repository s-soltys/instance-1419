import { clamp } from '../tactilePhysics';
import type { MinigameGrade } from '../types';

export interface MasteryOutcome {
  grade: Exclude<MinigameGrade, 'aborted'>;
  accuracy: number;
  mistakes: number;
  assists: number;
}

export interface MasteryThresholds {
  /** Maximum wrong inputs / misses still eligible for a Clean Lock (default 3). */
  maxCleanMistakes?: number;
  /** Maximum helper/replay assists still eligible for a Clean Lock (default 1). */
  maxCleanAssists?: number;
  /** Minimum accuracy still eligible for a Clean Lock (default 0.80). */
  minCleanAccuracy?: number;
  /** Penalty subtracted from 1.0 per mistake (default 0.055). */
  mistakePenalty?: number;
  /** Penalty subtracted from 1.0 per assist/replay (default 0.06). */
  assistPenalty?: number;
  /** Floor for reported accuracy so brutal runs stay honest without looking broken (default 0.52). */
  accuracyFloor?: number;
}

/**
 * Shared honest mastery tracker across all 21 Cosmic Instruments.
 *
 * Completion always advances the story (no frustrating hard-fail gates), while
 * `CLEAN LOCK` vs `ASSISTED LOCK` (`partial`) accurately reflects how cleanly
 * the player solved the instrument without brute-forcing or leaning heavily on assists.
 */
export class MasteryTracker {
  private mistakes = 0;
  private assists = 0;
  private totalActions = 0;

  reset(): void {
    this.mistakes = 0;
    this.assists = 0;
    this.totalActions = 0;
  }

  recordAction(): void {
    this.totalActions++;
  }

  recordMistake(weight = 1): void {
    this.mistakes += Math.max(0, weight);
    this.totalActions++;
  }

  recordAssist(weight = 1): void {
    this.assists += Math.max(0, weight);
  }

  getMistakes(): number {
    return this.mistakes;
  }

  getAssists(): number {
    return this.assists;
  }

  getTotalActions(): number {
    return this.totalActions;
  }

  /**
   * Computes honest final grade + precision score.
   * Optional `basePrecision01` blends a continuous instrument match score (e.g. RMS or timing)
   * with the mistake/assist discipline penalty.
   */
  compute(thresholds?: MasteryThresholds, basePrecision01?: number): MasteryOutcome {
    const maxCleanMistakes = thresholds?.maxCleanMistakes ?? 3;
    const maxCleanAssists = thresholds?.maxCleanAssists ?? 1;
    const minCleanAccuracy = thresholds?.minCleanAccuracy ?? 0.8;
    const mistakePenalty = thresholds?.mistakePenalty ?? 0.055;
    const assistPenalty = thresholds?.assistPenalty ?? 0.06;
    const floor = thresholds?.accuracyFloor ?? 0.52;

    const penaltyAcc = 1 - this.mistakes * mistakePenalty - this.assists * assistPenalty;
    const rawAcc =
      basePrecision01 !== undefined
        ? Math.min(clamp(basePrecision01, 0, 1), clamp(penaltyAcc, floor, 1))
        : penaltyAcc;
    const accuracy = clamp(rawAcc, floor, 1.0);

    const isClean =
      this.mistakes <= maxCleanMistakes &&
      this.assists <= maxCleanAssists &&
      accuracy >= minCleanAccuracy;

    return {
      grade: isClean ? 'clean' : 'partial',
      accuracy,
      mistakes: this.mistakes,
      assists: this.assists,
    };
  }
}
