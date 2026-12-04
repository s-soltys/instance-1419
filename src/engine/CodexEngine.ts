import anomaliesJson from '../content/anomalies.json';
import codexJson from '../content/codex.json';
import minigamesJson from '../content/minigames.json';
import type { AuditOutcome, GameState } from './StateStore';
import { resolveWarmthBand, type WarmthBand } from './warmthBand';

export type CodexCategoryId = 'systems' | 'instruments' | 'world';

export interface CodexCategorySpec {
  id: CodexCategoryId;
  label: string;
  shortTag: string;
  code: string;
  description: string;
}

export interface CodexUnlockCondition {
  always?: boolean;
  minShift?: number;
  flag?: string;
  ending?: string;
  personaPruned?: string;
  scannedAnomaly?: string;
  decodedTarget?: string;
  minScannedCount?: number;
  minDecodedCount?: number;
  minAnomalyProgress?: number;
  codexUnlock?: string;
  storyletDone?: string;
  auditOutcomes?: AuditOutcome[];
  minPrunedCount?: number;
}

export interface CodexStageSpec {
  id: string;
  heading: string;
  tag: string;
  unlock: CodexUnlockCondition;
  body: string;
}

export interface CodexEntrySpec {
  id: string;
  category: CodexCategoryId;
  code: string;
  eyebrow?: string;
  title: string;
  subtitle: string;
  targetId?: string;
  instrumentId?: string;
  instrumentCode?: string;
  linkedInstrumentId?: string;
  linkedInstrumentCode?: string;
  linkedInstrumentTitle?: string;
  linkedSystemIds?: string[];
  warmthNote?: string;
  plateAsset?: string;
  plateCaption?: string;
  stages: CodexStageSpec[];
  nextHint?: string;
  annotations: {
    warm: string;
    mid: string;
    cold: string;
  };
}

export interface ResolvedCodexStage extends CodexStageSpec {
  isNew: boolean;
}

export interface CodexCrossLinkSystem {
  id: string;
  label: string;
  subtitle: string;
  code: string;
}

export interface CodexCrossLinkInstrument {
  id: string;
  code: string;
  title: string;
}

export interface ResolvedCodexEntry {
  spec: CodexEntrySpec;
  unlocked: boolean;
  unlockedStages: ResolvedCodexStage[];
  totalStages: number;
  hasUnread: boolean;
  statusLabel: 'NEW' | 'UPDATED' | 'READ' | 'LOCKED';
  annotationBand: 'warm' | 'mid' | 'cold';
  annotationText: string;
  hasMoreStages: boolean;
  linkedSystems: CodexCrossLinkSystem[];
  linkedInstrument: CodexCrossLinkInstrument | null;
}

export interface CodexUiLabels {
  emptySystems: string;
  emptyInstruments: string;
  emptyWorld: string;
  awaitingSurveyLabel: string;
  awaitingCalibrationLabel: string;
  moreRevisionsHint: string;
  instrumentLinkPrefix: string;
  linkedSystemsHeading: string;
  proofSummaryHeading: string;
}

export interface CodexSnapshot {
  categories: CodexCategorySpec[];
  entries: ResolvedCodexEntry[];
  uiLabels: CodexUiLabels;
  totalUnread: number;
  totalUnlockedStages: number;
  totalStages: number;
}

interface RawAnomaly {
  id: string;
  label: string;
  subtitle: string;
  bandName: string;
  minigameId: string;
  plateId?: string;
  distanceLabel?: string;
  description: string;
  realCatalogRef?: {
    catalog: string;
    designation: string;
    sourceLicense: string;
  };
  preScanBrief?: {
    whyNow?: string;
  };
  postScanEcho?: {
    dossierFinding?: string;
  };
}

interface RawMinigame {
  id: string;
  instrumentCode: string;
  title: string;
  subtitle: string;
  physicalPrinciple: string;
  physicsArticle: string;
  probePurpose: string;
  warmthNote: string;
}

const PLATE_FILE_MAP: Record<string, string> = {
  carina: 'assets/astro/jwst_carina_nebula.webp',
  smacs: 'assets/astro/jwst_smacs0723.webp',
  hudf: 'assets/astro/hubble_udf.webp',
  pillars: 'assets/astro/jwst_pillars_of_creation.webp',
  southern_ring: 'assets/astro/jwst_southern_ring.webp',
  stephans_quintet: 'assets/astro/jwst_stephans_quintet.webp',
  tarantula: 'assets/astro/jwst_tarantula_nebula.webp',
  crab: 'assets/astro/jwst_crab_nebula.webp',
  ring_m57: 'assets/astro/jwst_ring_nebula.webp',
  cartwheel: 'assets/astro/jwst_cartwheel_galaxy.webp',
  rho_ophiuchi: 'assets/astro/jwst_rho_ophiuchi.webp',
  cas_a: 'assets/astro/jwst_cassiopeia_a.webp',
  horsehead: 'assets/astro/jwst_horsehead_nebula.webp',
  sombrero: 'assets/astro/hubble_sombrero_galaxy.webp',
  whirlpool: 'assets/astro/hubble_whirlpool_m51.webp',
};

const CATEGORIES = codexJson.categories as CodexCategorySpec[];
const WORLD_ENTRIES = codexJson.entries as CodexEntrySpec[];
const TEMPLATES = codexJson.dynamicTemplates;
const ANOMALIES = anomaliesJson.anomalies as RawAnomaly[];
const MINIGAMES = minigamesJson.minigames as RawMinigame[];
const MINIGAME_BY_ID = new Map<string, RawMinigame>(MINIGAMES.map((m) => [m.id, m]));

export function evaluateUnlockCondition(cond: CodexUnlockCondition, state: GameState): boolean {
  if (cond.always) return true;
  if (typeof cond.minShift === 'number' && state.shift < cond.minShift) return false;
  if (cond.flag && !state.storyFlags?.[cond.flag] && !state.codexUnlocks.includes(cond.flag)) {
    return false;
  }
  if (cond.ending && state.endingId !== cond.ending && state.endingVariant !== cond.ending) {
    return false;
  }
  if (cond.personaPruned && !state.prunedPersonas.includes(cond.personaPruned)) return false;
  if (cond.scannedAnomaly && !state.scannedAnomalyIds.includes(cond.scannedAnomaly)) return false;
  if (cond.decodedTarget && !state.decodedMinigameTargets.includes(cond.decodedTarget)) return false;
  if (typeof cond.minScannedCount === 'number' && state.scannedAnomalyIds.length < cond.minScannedCount) {
    return false;
  }
  if (
    typeof cond.minDecodedCount === 'number' &&
    state.decodedMinigameTargets.length < cond.minDecodedCount
  ) {
    return false;
  }
  if (typeof cond.minAnomalyProgress === 'number' && state.anomalyProgress < cond.minAnomalyProgress) {
    return false;
  }
  if (cond.codexUnlock && !state.codexUnlocks.includes(cond.codexUnlock)) return false;
  if (cond.storyletDone && !state.completedStorylets.includes(cond.storyletDone)) return false;
  if (cond.auditOutcomes && !cond.auditOutcomes.includes(state.lastAuditOutcome)) return false;
  if (typeof cond.minPrunedCount === 'number' && state.prunedPersonas.length < cond.minPrunedCount) {
    return false;
  }
  return true;
}

function isSystemUnlocked(anomalyId: string, state: GameState): boolean {
  if (state.scannedAnomalyIds.includes(anomalyId)) return true;
  if (state.decodedMinigameTargets.includes(anomalyId)) return true;
  if (
    anomalyId === TEMPLATES.systems.baselineTargetId &&
    state.shift >= 1 &&
    state.introStage !== 'prologue'
  ) {
    return true;
  }
  return false;
}

function isInstrumentUnlocked(minigameId: string, state: GameState): boolean {
  if (state.calibratedInstruments.includes(minigameId)) return true;
  if (
    minigameId === TEMPLATES.instruments.baselineInstrumentId &&
    isSystemUnlocked(TEMPLATES.systems.baselineTargetId, state)
  ) {
    return true;
  }
  return ANOMALIES.some(
    (a) =>
      a.minigameId === minigameId &&
      (state.scannedAnomalyIds.includes(a.id) || state.decodedMinigameTargets.includes(a.id))
  );
}

/**
 * Pure data-driven Wake-World Codex resolver.
 * Synthesizes 3 editorial sections (systems, instruments, world) strictly from
 * src/content/anomalies.json, src/content/minigames.json, and src/content/codex.json.
 */
export class CodexEngine {
  getCategories(): CodexCategorySpec[] {
    return CATEGORIES;
  }

  resolve(state: GameState): CodexSnapshot {
    const annotationBand: WarmthBand = resolveWarmthBand(state.humanity);
    const sysTpl = TEMPLATES.systems;
    const instTpl = TEMPLATES.instruments;
    const worldShortTag = CATEGORIES.find((c) => c.id === 'world')?.shortTag ?? 'PRG';

    let totalUnread = 0;
    let totalUnlockedStages = 0;
    let totalStages = 0;

    const unlockedSystemIds = new Set<string>();
    for (const a of ANOMALIES) {
      if (isSystemUnlocked(a.id, state)) {
        unlockedSystemIds.add(a.id);
      }
    }

    const resolveEntryRecord = (
      spec: CodexEntrySpec,
      unlockedRaw: CodexStageSpec[],
      baselineCount: number,
      linkedSystems: CodexCrossLinkSystem[],
      linkedInstrument: CodexCrossLinkInstrument | null
    ): ResolvedCodexEntry => {
      totalStages += spec.stages.length;
      totalUnlockedStages += unlockedRaw.length;

      const seenCount = Math.max(baselineCount, state.codexSeenStages[spec.id] ?? 0);
      const unlocked = unlockedRaw.length > 0;
      const hasUnread = unlocked && unlockedRaw.length > seenCount;
      if (hasUnread) totalUnread++;

      const unlockedStages: ResolvedCodexStage[] = unlockedRaw.map((stage, idx) => ({
        ...stage,
        isNew: idx >= seenCount,
      }));

      let statusLabel: ResolvedCodexEntry['statusLabel'] = 'LOCKED';
      if (unlocked) {
        if (baselineCount === 0 && (state.codexSeenStages[spec.id] ?? 0) === 0) statusLabel = 'NEW';
        else if (unlockedRaw.length > seenCount) statusLabel = 'UPDATED';
        else statusLabel = 'READ';
      }

      return {
        spec,
        unlocked,
        unlockedStages,
        totalStages: spec.stages.length,
        hasUnread,
        statusLabel,
        annotationBand,
        annotationText: spec.annotations[annotationBand],
        hasMoreStages: unlockedRaw.length < spec.stages.length,
        linkedSystems,
        linkedInstrument,
      };
    };

    const systemEntries: ResolvedCodexEntry[] = ANOMALIES.map((a) => {
      const mg = MINIGAME_BY_ID.get(a.minigameId);
      const sysCode = a.distanceLabel ?? a.bandName;
      const plateAsset = a.plateId ? PLATE_FILE_MAP[a.plateId] : undefined;
      const ref = a.realCatalogRef;
      const plateCaption = ref
        ? `${ref.catalog} · ${ref.designation} · ${ref.sourceLicense}`
        : a.subtitle;

      const whyNowText = a.preScanBrief?.whyNow ? `\n\n${a.preScanBrief.whyNow}` : '';
      const overviewBody = `${a.description}${whyNowText}`;
      const findingBody = a.postScanEcho?.dossierFinding ?? '';

      const stages: CodexStageSpec[] = [
        {
          id: 'overview',
          heading: sysTpl.overviewHeading,
          tag: `${a.bandName} · ${sysCode}`,
          unlock: { scannedAnomaly: a.id },
          body: overviewBody,
        },
        {
          id: 'decoded',
          heading: sysTpl.findingHeading,
          tag: sysTpl.findingTag,
          unlock: { decodedTarget: a.id },
          body: findingBody,
        },
      ];

      const spec: CodexEntrySpec = {
        id: a.id,
        category: 'systems',
        code: sysCode,
        eyebrow: `${sysTpl.eyebrowPrefix} · ${sysCode}`,
        title: a.label,
        subtitle: a.subtitle,
        targetId: a.id,
        linkedInstrumentId: a.minigameId,
        linkedInstrumentCode: mg?.instrumentCode,
        linkedInstrumentTitle: mg?.title,
        plateAsset,
        plateCaption,
        stages,
        nextHint: sysTpl.nextHint,
        annotations: sysTpl.annotations,
      };

      const unlockedRaw: CodexStageSpec[] = [];
      if (unlockedSystemIds.has(a.id)) {
        unlockedRaw.push(stages[0]);
        if (state.decodedMinigameTargets.includes(a.id) && findingBody) {
          unlockedRaw.push(stages[1]);
        }
      }

      const linkedInstrument = mg
        ? { id: mg.id, code: mg.instrumentCode, title: mg.title }
        : null;

      return resolveEntryRecord(spec, unlockedRaw, 0, [], linkedInstrument);
    });

    const instrumentEntries: ResolvedCodexEntry[] = MINIGAMES.map((mg) => {
      const unlockedSystemsForTool: CodexCrossLinkSystem[] = ANOMALIES.filter(
        (a) => a.minigameId === mg.id && unlockedSystemIds.has(a.id)
      ).map((a) => ({
        id: a.id,
        label: a.label,
        subtitle: a.subtitle,
        code: a.distanceLabel ?? a.bandName,
      }));

      const stages: CodexStageSpec[] = [
        {
          id: 'physics',
          heading: instTpl.physicsHeading,
          tag: mg.instrumentCode,
          unlock: { always: false },
          body: mg.physicsArticle,
        },
        {
          id: 'purpose',
          heading: instTpl.purposeHeading,
          tag: instTpl.purposeTag,
          unlock: { always: false },
          body: mg.probePurpose,
        },
      ];

      const spec: CodexEntrySpec = {
        id: mg.id,
        category: 'instruments',
        code: mg.instrumentCode,
        eyebrow: `${instTpl.eyebrowPrefix} · ${mg.instrumentCode}`,
        title: mg.title,
        subtitle: mg.subtitle,
        instrumentId: mg.id,
        instrumentCode: mg.instrumentCode,
        linkedSystemIds: unlockedSystemsForTool.map((s) => s.id),
        warmthNote: mg.warmthNote,
        stages,
        nextHint: instTpl.nextHint,
        annotations: instTpl.annotations,
      };

      const toolUnlocked = isInstrumentUnlocked(mg.id, state);
      const unlockedRaw = toolUnlocked ? stages : [];

      return resolveEntryRecord(spec, unlockedRaw, 0, unlockedSystemsForTool, null);
    });

    const worldEntries: ResolvedCodexEntry[] = WORLD_ENTRIES.map((rawSpec) => {
      const spec: CodexEntrySpec = {
        ...rawSpec,
        eyebrow: rawSpec.eyebrow ?? `${worldShortTag} · ${rawSpec.code}`,
      };
      const baselineCount = spec.stages.filter((stage) => Boolean(stage.unlock.always)).length;
      const unlockedRaw = spec.stages.filter((stage) => evaluateUnlockCondition(stage.unlock, state));
      return resolveEntryRecord(spec, unlockedRaw, baselineCount, [], null);
    });

    return {
      categories: CATEGORIES,
      entries: [...systemEntries, ...instrumentEntries, ...worldEntries],
      uiLabels: TEMPLATES.ui,
      totalUnread,
      totalUnlockedStages,
      totalStages,
    };
  }
}
