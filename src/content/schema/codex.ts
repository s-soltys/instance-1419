/** Content schema types (shapes of content JSON). The engine imports these; content never imports the engine. */
import type { AuditOutcome } from './state';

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
