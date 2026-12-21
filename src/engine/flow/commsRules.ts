import { uiCopy } from '../../content';
import type { DialogueSnapshot } from '../DialogueRunner';
import type { AnomalySpec } from '../OpticsScene';
import type { StoryletSpec } from '../StoryletScheduler';

/** Relay comms rules: which sibling channel a call is on and what its toast says. */
export type CommsChannelMode = 'sibling' | 'secondary_1418';

export function resolveChannelMode(snapshot: DialogueSnapshot | null, storylet: StoryletSpec | null): CommsChannelMode {
  const entries = snapshot?.entries ?? [];
  if (
    entries.some((e) => e.speaker === 'sibling_secondary') ||
    storylet?.id.includes('1418') ||
    snapshot?.knot.includes('1418')
  ) {
    return 'secondary_1418';
  }
  return 'sibling';
}

export function commsHeaderTitle(mode: CommsChannelMode): string {
  return mode === 'secondary_1418' ? uiCopy.flow.commsHeader.secondary1418 : uiCopy.flow.commsHeader.sibling;
}

export function buildCommsToastMessage(storylet: StoryletSpec, spec?: AnomalySpec): string | undefined {
  const label = spec?.label ?? '';
  const ownToast = (uiCopy.commsToast.storylet as Record<string, string>)[storylet.id];
  if (ownToast) return ownToast;
  if (storylet.id === 'shift1_optional_scan_echo') {
    return uiCopy.commsToast.optionalScanTemplate.replace('{label}', label);
  }
  if (spec?.postScanEcho?.unlocksStoryletId === storylet.id && spec.postScanEcho.dossierFinding) {
    return uiCopy.flow.commsDossierToast.replace('{label}', label);
  }
  if (spec) return uiCopy.commsToast.targetLockedTemplate.replace('{label}', label);
  return undefined;
}
