import type { DialogueSnapshot } from '../../engine/DialogueRunner';

/** True when the snapshot (or one of its lines) asks to drift into the dream layer. */
export function snapshotRequestsDream(snap: DialogueSnapshot | null): boolean {
  if (!snap) return false;
  if (snap.enterDream) return true;
  return snap.entries.some((entry) => Boolean(entry.enterDream));
}
