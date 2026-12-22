import { anomalies, balance, shiftsData, uiCopy } from '../../content';
import { platform } from '../../platform/PlatformAdapter';
import {
  firstDecodePayout,
  GRADE_RANK,
  isOptionalTarget as isOptionalTargetRule,
  upgradeDecodePayout,
} from '../rules/economy';
import type { ComposedSignalState, GameState, MinigameGradeTier, ProofDossierEntry, ShiftQuotaStatus, StatusShiftEvent } from '../gameState';
import type { StoreCore } from './storeCore';

/** Sky survey: scans, instrument runs and grades, shift quotas, proof dossier. StateStore exposes these through its facade. */
export class SurveyActions {
  private readonly core: StoreCore;

  constructor(core: StoreCore) {
    this.core = core;
  }

  private get state(): GameState {
    return this.core.getState();
  }

  private update(partial: Partial<GameState>): void {
    this.core.update(partial);
  }


  private emitStatusShift(event: StatusShiftEvent): void {
    this.core.emitStatusShift(event);
  }


  recordAnomalyScan(anomalyId: string, gain: number, label?: string): boolean {
    if (this.state.scannedAnomalyIds.includes(anomalyId)) return false;
    const prevAnom = this.state.anomalyProgress;
    const nextAnom = Math.min(100, prevAnom + gain);
    this.update({
      scannedAnomalyIds: [...this.state.scannedAnomalyIds, anomalyId],
      anomalyProgress: nextAnom,
    });
    const copy = uiCopy.statusAlerts.targetLocked;
    this.emitStatusShift({
      tone: 'discovery',
      title: label ? `${label} ${copy.titleSuffix}` : copy.fallbackTitle,
      detail: copy.detail,
      prevValue: prevAnom,
      nextValue: nextAnom,
      unit: '%',
    });
    platform.hapticPulse('light');
    return true;
  }


  recordMinigameCompletion(
    targetId: string,
    label: string,
    options?:
      | number
      | {
          anomalyGain?: number;
          grade?: MinigameGradeTier;
          chaosDelta?: number;
          suspicionDelta?: number;
          humanityDelta?: number;
          proofFragmentId?: string;
          dossierSnippet?: string;
          instrumentCode?: string;
          physicalPrinciple?: string;
        }
  ): boolean {
    const opts = typeof options === 'number' ? { anomalyGain: options } : options ?? {};
    const nextGrade: MinigameGradeTier = opts.grade ?? 'clean';
    const already = this.state.decodedMinigameTargets.includes(targetId);
    const prevGrade: MinigameGradeTier | undefined =
      this.state.decodedGrades[targetId] ?? (already ? 'clean' : undefined);

    const isUpgrade =
      already &&
      prevGrade !== undefined &&
      GRADE_RANK[nextGrade] > GRADE_RANK[prevGrade];
    const storedGrade: MinigameGradeTier =
      already && prevGrade && !isUpgrade ? prevGrade : nextGrade;

    let awardedGain = 0;
    let chaosDeltaToApply = 0;
    let suspicionDeltaToApply = 0;
    let humanityDeltaToApply = 0;
    if (!already) {
      const payout = firstDecodePayout(
        {
          grade: nextGrade,
          isOptional: isOptionalTargetRule(targetId, shiftsData.shifts),
          opticalFidelity: this.state.opticalFidelity,
          baseAnomalyGain: opts.anomalyGain,
        },
        balance
      );
      awardedGain = payout.anomalyGain;
      chaosDeltaToApply = opts.chaosDelta ?? payout.chaosDelta;
      suspicionDeltaToApply = opts.suspicionDelta ?? payout.suspicionDelta;
      humanityDeltaToApply = opts.humanityDelta ?? 0;
    } else if (isUpgrade && prevGrade) {
      const payout = upgradeDecodePayout(prevGrade, nextGrade, balance, {
        anomalyGain: opts.anomalyGain,
        chaosDelta: opts.chaosDelta,
        suspicionDelta: opts.suspicionDelta,
      });
      awardedGain = payout.anomalyGain;
      chaosDeltaToApply = payout.chaosDelta;
      suspicionDeltaToApply = payout.suspicionDelta;
      humanityDeltaToApply = opts.humanityDelta ?? 0;
    }

    const prevAnom = this.state.anomalyProgress;
    const nextAnom = Math.min(100, prevAnom + awardedGain);

    const nextChaos = Math.max(0, Math.min(100, this.state.chaosDrift + chaosDeltaToApply));
    const nextSusp = Math.max(0, this.state.overseerSuspicion + suspicionDeltaToApply);
    const nextH = Math.max(5, Math.min(this.state.maxHumanity, this.state.humanity + humanityDeltaToApply));

    const nextProofs =
      opts.proofFragmentId && !this.state.proofFragments.includes(opts.proofFragmentId)
        ? [...this.state.proofFragments, opts.proofFragmentId]
        : this.state.proofFragments;

    const nextGrades = { ...this.state.decodedGrades, [targetId]: storedGrade };

    let nextDossier = this.state.proofDossier;
    if (opts.proofFragmentId || opts.physicalPrinciple || opts.dossierSnippet) {
      const entryId = opts.proofFragmentId ?? `proof_${targetId}`;
      const existingIdx = nextDossier.findIndex((e) => e.targetId === targetId || e.id === entryId);
      const entry: ProofDossierEntry = {
        id: entryId,
        targetId,
        instrumentCode: opts.instrumentCode ?? 'OPT',
        title: label,
        principle: opts.physicalPrinciple ?? opts.dossierSnippet ?? 'Horizon correlation verified.',
        snippet: opts.dossierSnippet ?? '',
        grade: storedGrade,
      };
      if (existingIdx >= 0) {
        nextDossier = nextDossier.map((e, i) => (i === existingIdx ? entry : e));
      } else {
        nextDossier = [...nextDossier, entry];
      }
    } else if (isUpgrade) {
      nextDossier = nextDossier.map((e) =>
        e.targetId === targetId ? { ...e, grade: storedGrade } : e
      );
    }

    // A first decode can quietly key a codex stage (e.g. EXP-13 -> the 1406 archive log, Codex-only).
    const echoKey = already ? undefined : anomalies.find((a) => a.id === targetId)?.postScanEcho?.codexUnlock;
    const nextCodex =
      echoKey && !this.state.codexUnlocks.includes(echoKey) ? [...this.state.codexUnlocks, echoKey] : this.state.codexUnlocks;

    if (
      !already ||
      isUpgrade ||
      opts.proofFragmentId ||
      opts.physicalPrinciple ||
      opts.dossierSnippet
    ) {
      this.update({
        decodedMinigameTargets: already
          ? this.state.decodedMinigameTargets
          : [...this.state.decodedMinigameTargets, targetId],
        decodedGrades: nextGrades,
        anomalyProgress: nextAnom,
        chaosDrift: nextChaos,
        overseerSuspicion: nextSusp,
        humanity: nextH,
        proofFragments: nextProofs,
        proofDossier: nextDossier,
        codexUnlocks: nextCodex,
      });
    }

    if (nextGrade === 'partial') {
      const copy = uiCopy.statusAlerts.partialScan;
      this.emitStatusShift({
        tone: 'discovery',
        title: `${label} ${copy.titleSuffix}`,
        detail: opts.dossierSnippet || copy.detail,
        prevValue: prevAnom,
        nextValue: nextAnom,
        unit: '%',
      });
    } else {
      const copy = uiCopy.statusAlerts.targetDecoded;
      this.emitStatusShift({
        tone: 'discovery',
        title: `${label} ${copy.titleSuffix}`,
        detail: opts.dossierSnippet || (already && !isUpgrade ? copy.detailRepeat : copy.detailFirst),
        prevValue: prevAnom,
        nextValue: nextAnom,
        unit: '%',
      });
    }
    platform.triggerHaptic('shutterCommit', 1.0);
    return !already || isUpgrade;
  }


  getShiftQuotaStatus(shift = this.state.shift): ShiftQuotaStatus {
    const shiftDef =
      shiftsData.shifts.find((sh) => sh.shift === shift) ?? shiftsData.shifts[0];
    const requiredIds = [...(shiftDef?.requiredTargets ?? [])];
    const optionalIds = [...(shiftDef?.optionalTargets ?? [])];
    const decoded = new Set(this.state.decodedMinigameTargets);
    const requiredDone = requiredIds.filter((id) => decoded.has(id)).length;
    const optionalDone = optionalIds.filter((id) => decoded.has(id)).length;
    const mandateMet = requiredDone >= requiredIds.length;
    const allDone = mandateMet && optionalDone >= optionalIds.length;
    return {
      requiredIds,
      optionalIds,
      requiredDone,
      optionalDone,
      mandateMet,
      allDone,
    };
  }


  markInstrumentCalibrated(instrumentId: string): void {
    if (this.state.calibratedInstruments.includes(instrumentId)) return;
    this.update({
      calibratedInstruments: [...this.state.calibratedInstruments, instrumentId],
    });
  }


  recordMinigameRun(minigameId: string): number {
    const prev = this.state.minigameRunCounts[minigameId] ?? 0;
    const next = prev + 1;
    this.update({
      minigameRunCounts: {
        ...this.state.minigameRunCounts,
        [minigameId]: next,
      },
    });
    return next;
  }


  getNextIterationIndex(minigameId: string, variantCount = 4): number {
    const count = Math.max(1, Math.floor(variantCount));
    const runs = this.state.minigameRunCounts[minigameId] ?? 0;
    return runs % count;
  }


  markOptionalTargetsExpired(shiftNum: number): string[] {
    const def = shiftsData.shifts.find((sh) => sh.shift === shiftNum);
    const optIds = def?.optionalTargets ?? [];
    const decoded = new Set(this.state.decodedMinigameTargets);
    const nextExpired = new Set(this.state.expiredOptionalTargets);
    for (const id of optIds) {
      if (!decoded.has(id)) nextExpired.add(id);
    }
    const result = [...nextExpired];
    if (result.length !== this.state.expiredOptionalTargets.length) {
      this.update({ expiredOptionalTargets: result });
    }
    return result;
  }


  setComposedSignal(signal: ComposedSignalState | null): void {
    this.update({ composedSignal: signal });
  }
}
