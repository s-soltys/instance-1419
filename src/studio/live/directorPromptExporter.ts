import type { FeedbackNoteRecord } from '../../engine/feedback/types';

/**
 * Generates ONE self-contained, agent-ready Markdown prompt from the unified
 * FeedbackStore queue (visual decisions, Visual Vault park/assign actions, and F8 notes).
 * Copying this prompt never mutates or clears the queue.
 */
export function buildDirectorAgentPrompt(notes: readonly FeedbackNoteRecord[]): string {
  const ordered = [...notes].sort((a, b) => a.createdAtIso.localeCompare(b.createdAtIso));
  if (ordered.length === 0) {
    return '# Instance-1419 · Director Review Queue\n\nNo recorded items yet.';
  }

  const decisions = ordered.filter((n) => n.directorReview?.kind === 'decision');
  const vaultParks = ordered.filter((n) => n.directorReview?.kind === 'vault_park');
  const vaultAssigns = ordered.filter((n) => n.directorReview?.kind === 'vault_assign');
  const plainNotes = ordered.filter(
    (n) => !n.directorReview || n.directorReview.kind === 'note',
  );

  const lines: string[] = [
    '# Instance-1419 · Director Studio Implementation Prompt',
    '',
    `Apply the ${ordered.length} recorded review item${ordered.length === 1 ? '' : 's'} below (${decisions.length} decision${decisions.length === 1 ? '' : 's'}, ${vaultParks.length} vault park${vaultParks.length === 1 ? '' : 's'}, ${vaultAssigns.length} vault assign${vaultAssigns.length === 1 ? '' : 's'}, ${plainNotes.length} note${plainNotes.length === 1 ? '' : 's'}).`,
    '',
    'Rules:',
    '- Promote approved visual proposals cleanly into production code (no `src/studio/` imports in `src/engine/` or `src/ui/`).',
    '- When a decision says to prune alternatives, remove rejected studio proposals & dead code in the same commit (`npm run check:hygiene`).',
    '- When an item says **Park in Vault (Unassign)**, remove its assignment from the source minigame/scene while keeping the effect registered in the Freeform Visual Vault.',
    '',
  ];

  const appendBlock = (heading: string, bucket: readonly FeedbackNoteRecord[]) => {
    if (!bucket.length) return;
    lines.push(`## ${heading}`);
    lines.push('');
    for (const item of bucket) {
      const dr = item.directorReview;
      const title = dr
        ? `${dr.areaTitle} — ${dr.sceneLabel} (\`${dr.sceneId}\`)`
        : `${item.context.screenSummary}`;
      lines.push(`### ${title}`);
      if (dr) {
        if (dr.kind === 'decision') {
          lines.push(`- **Look:** ${dr.lookLabel}${dr.proposalId ? ` (\`${dr.proposalId}\`)` : ''}`);
          if (dr.warmthPct !== undefined) lines.push(`- **Preview Warmth:** ${dr.warmthPct}%`);
          for (const diff of dr.settingsDiff) {
            lines.push(`- **${diff.label}:** ${diff.value}${diff.code ? ` (\`${diff.code}\`)` : ''}`);
          }
          if (dr.pruneAlternatives) {
            lines.push('- **Action:** Apply this look and prune rejected alternatives.');
          }
        } else if (dr.kind === 'vault_park') {
          lines.push(`- **Vault Item:** ${dr.vaultItemLabel ?? dr.vaultItemId} (\`${dr.vaultItemId ?? ''}\`)`);
          if (dr.sourceSceneId) {
            lines.push(`- **Action:** Unassign from \`${dr.sourceSceneId}\` and keep parked in the Freeform Visual Vault for future reuse.`);
          } else {
            lines.push('- **Action:** Keep parked in the Freeform Visual Vault.');
          }
        } else if (dr.kind === 'vault_assign') {
          lines.push(`- **Vault Item:** ${dr.vaultItemLabel ?? dr.vaultItemId} (\`${dr.vaultItemId ?? ''}\`)`);
          lines.push(`- **Action:** Assign/adapt for scene \`${dr.targetSceneId ?? dr.sceneId}\` (${dr.sceneLabel}).`);
        } else {
          lines.push(`- **Preview Context:** ${dr.lookLabel}`);
        }
      } else {
        const cats = item.categories.length ? item.categories.join(', ').toUpperCase() : 'NOTE';
        lines.push(`- **Categories:** ${cats}`);
        if (item.context.dialogue?.knot) lines.push(`- **Dialogue Knot:** \`${item.context.dialogue.knot}\``);
        if (item.context.minigame) lines.push(`- **Minigame:** \`${item.context.minigame.id}\` (${item.context.minigame.instrumentCode})`);
      }
      if (item.pin) {
        lines.push(`- **Pinned Spot:** \`x=${item.pin.xPct}%, y=${item.pin.yPct}%\``);
      }
      if (item.screenshotBlob && item.screenshotBlob.size > 0) {
        lines.push(`- **Evidence:** Screenshot captured (${item.screenshotWidth}×${item.screenshotHeight}; included in .zip / workspace export)`);
      }
      if (item.comment.trim()) {
        lines.push(`- **Director Note:** ${item.comment.trim().replace(/\n/g, ' ')}`);
      }
      lines.push('');
    }
  };

  appendBlock('Visual Decisions', decisions);
  appendBlock('Freeform Visual Vault · Park / Unassign', vaultParks);
  appendBlock('Freeform Visual Vault · Assign / Reuse', vaultAssigns);
  appendBlock('Notes & Playtest Observations', plainNotes);

  return lines.join('\n').trim() + '\n';
}
