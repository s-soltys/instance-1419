import { bindSlice, type Binding, type Subscribable } from '../kit/bind';
import type { GameState } from '../../engine/StateStore';
import type { CodexView } from '../views/CodexView';

/** Keeps the codex view in sync and drives the unread dot plus the archive-log hint. */
export function bindCodexBadge(
  store: Subscribable<GameState>,
  codexView: Pick<CodexView, 'syncState'>,
  refs: { unreadDot: HTMLElement | null; archiveHint: HTMLElement | null }
): Binding {
  return bindSlice(
    store,
    (s) =>
      [
        s.mode,
        s.shift,
        s.humanity,
        s.anomalyProgress,
        s.introStage,
        s.scannedAnomalyIds.join('|'),
        s.decodedMinigameTargets.join('|'),
        s.proofDossier.length,
        s.prunedPersonas.join('|'),
        s.completedStorylets.join('|'),
        s.codexUnlocks.join('|'),
        Object.entries(s.codexSeenStages)
          .map(([k, v]) => `${k}:${v}`)
          .join('|'),
      ].join('§'),
    (_sig, state) => {
      const snap = codexView.syncState(state);
      if (refs.unreadDot) {
        refs.unreadDot.textContent = '';
        refs.unreadDot.classList.toggle('hidden', snap.totalUnread <= 0);
      }
      if (refs.archiveHint) {
        const priorEntry = snap.entries.find((e) => e.spec.id === 'inst_prior_copies');
        const hasArchiveUnlock = state.codexUnlocks.some((id) => /^archive_/i.test(id));
        const hasUnreadPriorArchive =
          state.shift >= 2 &&
          Boolean(priorEntry?.hasUnread) &&
          (hasArchiveUnlock || Boolean(priorEntry?.unlockedStages.some((st) => st.isNew && st.id !== 'boot_baseline')));
        refs.archiveHint.classList.toggle('hidden', !hasUnreadPriorArchive);
      }
    }
  );
}
