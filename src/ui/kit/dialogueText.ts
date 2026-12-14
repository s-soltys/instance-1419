import type { CharacterSpec } from '../../content/types';

/** Dialogue text helpers shared by the dialogue feed, prologue and dream captions. */

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Safely converts inline [[warm:...]] and [[cold:...]] literary temperature cues
 * into styled spans while HTML-escaping all surrounding text.
 */
export function formatInlineHighlights(raw: string): string {
  return escapeHtml(raw)
    .replace(
      /\[\[target:([a-z0-9_]+)(?:::|\|)([^\]]+)\]\]/gi,
      (_match, targetId: string, label: string) =>
        `<button class="dialogue-target-link" data-target-link="${targetId}" type="button" title="Zoom directly to target in sky"><span class="dtl-glyph" aria-hidden="true">⌖</span>${label}<span class="dtl-arrow" aria-hidden="true">↗</span></button>`
    )
    .replace(
      /\[\[(warm|cold):([^\]]+)\]\]/g,
      (_match, tone: string, inner: string) => `<span class="hl-${tone}">${inner}</span>`
    );
}

/**
 * Strips inline [[warm:...]] / [[cold:...]] / [[target:id::...]] markers to plain prose for TTS playback.
 */
export function stripInlineHighlights(raw: string): string {
  return raw
    .replace(/\[\[target:[a-z0-9_]+(?:::|\|)([^\]]+)\]\]/gi, '$1')
    .replace(/\[\[(?:warm|cold):([^\]]+)\]\]/g, '$1');
}

/**
 * The name shown above a speaker's lines. Characters with `warmthLabels` (content) show a more human
 * label while the warmth ceiling is high and fall back to their clinical `displayName` as pruning
 * lowers it, so the system's language slowly replaces the player's (daily pitch 2026-12-15).
 */
export function speakerLabel(ch: Pick<CharacterSpec, 'displayName' | 'warmthLabels'>, maxHumanity: number): string {
  for (const tier of ch.warmthLabels ?? []) {
    if (maxHumanity >= tier.atLeast) return tier.label;
  }
  return ch.displayName;
}
