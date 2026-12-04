import uiCopy from '../../content/ui_copy.json';
import type { DialogueSnapshot } from '../../engine/DialogueRunner';
import type { AnomalySpec } from '../../engine/OpticsScene';
import type { StoryletSpec } from '../../engine/StoryletScheduler';

export type CommsChannelMode = 'sibling' | 'secondary_1418';

/**
 * Coordinates Wake-World Relay Comms across Probe 1420 (sibling_primary)
 * and Probe 1418 (sibling_secondary).
 */
export class CommsDirector {
  resolveChannelMode(
    snapshot: DialogueSnapshot | null,
    storylet: StoryletSpec | null
  ): CommsChannelMode {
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

  getHeaderTitle(mode: CommsChannelMode): string {
    switch (mode) {
      case 'secondary_1418':
        return 'OUTER SHELL · OFF-PHASE RELAY';
      case 'sibling':
      default:
        return '14 LIGHT-MIN · 14m LAG';
    }
  }

  buildToastMessage(storylet: StoryletSpec, spec?: AnomalySpec): string | undefined {
    const optTemplate =
      (uiCopy.commsToast as { optionalScanTemplate?: string }).optionalScanTemplate ??
      uiCopy.commsToast.targetLockedTemplate;
    if (storylet.id === 'shift1_optional_scan_echo') {
      return optTemplate.replace('{label}', spec?.label ?? '');
    }
    if (spec?.postScanEcho?.unlocksStoryletId === storylet.id && spec.postScanEcho.dossierFinding) {
      return `"Caught your lock on ${spec.label} — relay open when you have a moment."`;
    }
    if (spec) {
      return uiCopy.commsToast.targetLockedTemplate.replace('{label}', spec.label);
    }
    return undefined;
  }
}
