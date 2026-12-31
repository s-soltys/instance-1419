import type { EffectGroupId, EffectGroupSpec, EffectReviewItem } from './effectsCatalog';

export type EffectVerdict = 'love' | 'approve' | 'tweak' | 'reject';

export const EFFECT_QUICK_TAGS = [
  'Too Strong',
  'Too Subtle',
  'Wrong Palette',
  'Too Trippy',
  'More Restrained',
  'Shift 1–2 Warm',
  'Shift 5–6 Late',
  'Combine w/ Original',
  'Needs Polish',
] as const;

export interface EffectReviewEntry {
  id: string;
  groupId: EffectGroupId;
  title: string;
  verdict?: EffectVerdict;
  tags: string[];
  note: string;
  updatedAt: string;
}

export interface EffectsReviewStore {
  version: 1;
  entries: Record<string, EffectReviewEntry>;
}

export interface GroupReviewStats {
  love: number;
  approve: number;
  tweak: number;
  reject: number;
  reviewed: number;
  total: number;
}

export interface OverallReviewStats extends GroupReviewStats {
  byGroup: Record<EffectGroupId, GroupReviewStats>;
}

const STORAGE_KEY = 'i1419.effectsReview.v2';

const VALID_VERDICTS = new Set<EffectVerdict>(['love', 'approve', 'tweak', 'reject']);

function emptyStore(): EffectsReviewStore {
  return { version: 1, entries: {} };
}

function emptyStats(total = 0): GroupReviewStats {
  return { love: 0, approve: 0, tweak: 0, reject: 0, reviewed: 0, total };
}

export function loadEffectsReview(): EffectsReviewStore {
  if (typeof window === 'undefined' || !window.localStorage) return emptyStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    return parseEffectsReviewJson(raw) ?? emptyStore();
  } catch {
    return emptyStore();
  }
}

export function saveEffectsReview(store: EffectsReviewStore): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors in private browsing contexts
  }
}

export function setEffectReview(
  store: EffectsReviewStore,
  item: Pick<EffectReviewItem, 'id' | 'groupId' | 'title'>,
  patch: { verdict?: EffectVerdict | null; tags?: string[]; note?: string }
): EffectsReviewStore {
  const prev = store.entries[item.id];
  const nextVerdict =
    patch.verdict === null ? undefined : patch.verdict !== undefined ? patch.verdict : prev?.verdict;
  const nextTags = patch.tags !== undefined ? [...patch.tags] : (prev?.tags ?? []);
  const nextNote = patch.note !== undefined ? patch.note : (prev?.note ?? '');

  const entries = { ...store.entries };
  if (!nextVerdict && nextTags.length === 0 && !nextNote.trim()) {
    delete entries[item.id];
  } else {
    entries[item.id] = {
      id: item.id,
      groupId: item.groupId,
      title: item.title,
      verdict: nextVerdict,
      tags: nextTags,
      note: nextNote,
      updatedAt: new Date().toISOString(),
    };
  }
  const next: EffectsReviewStore = { version: 1, entries };
  saveEffectsReview(next);
  return next;
}

export function clearAllEffectsReview(): EffectsReviewStore {
  const next = emptyStore();
  saveEffectsReview(next);
  return next;
}

export function getReviewStats(
  items: readonly EffectReviewItem[],
  store: EffectsReviewStore
): OverallReviewStats {
  const byGroup = {} as Record<EffectGroupId, GroupReviewStats>;
  const overall = emptyStats(items.length);

  for (const item of items) {
    let g = byGroup[item.groupId];
    if (!g) {
      g = emptyStats(0);
      byGroup[item.groupId] = g;
    }
    g.total += 1;
    const entry = store.entries[item.id];
    const v = entry?.verdict;
    if (v) {
      g[v] += 1;
      g.reviewed += 1;
      overall[v] += 1;
      overall.reviewed += 1;
    } else if (entry && (entry.note.trim() || entry.tags.length > 0)) {
      g.reviewed += 1;
      overall.reviewed += 1;
    }
  }
  return { ...overall, byGroup };
}

export function exportEffectsReviewMarkdown(
  groups: readonly EffectGroupSpec[],
  items: readonly EffectReviewItem[],
  store: EffectsReviewStore
): string {
  const stats = getReviewStats(items, store);
  const lines: string[] = [
    '# Instance-1419 · Effects Review Report',
    `Exported: ${new Date().toISOString()}`,
    `Progress: ${stats.reviewed}/${stats.total} reviewed · ★ ${stats.love} Love · ✓ ${stats.approve} Approved · ~ ${stats.tweak} Tweak · ✕ ${stats.reject} Rejected`,
    '',
  ];

  let anySection = false;
  for (const group of groups) {
    const groupItems = items.filter((it) => it.groupId === group.id);
    const loved: string[] = [];
    const approved: string[] = [];
    const tweaked: string[] = [];
    const rejected: string[] = [];
    const notedOnly: string[] = [];

    for (const item of groupItems) {
      const e = store.entries[item.id];
      if (!e) continue;
      const meta = formatMeta(e.tags, e.note);
      const label = item.subgroup ? `**${item.title}** (${item.subgroup})` : `**${item.title}**`;
      if (e.verdict === 'love') loved.push(`- ★ ${label}${meta}`);
      else if (e.verdict === 'approve') approved.push(`- ✓ ${label}${meta}`);
      else if (e.verdict === 'tweak') tweaked.push(`- ~ ${label}${meta}`);
      else if (e.verdict === 'reject') rejected.push(meta ? `${item.title}${meta}` : item.title);
      else if (e.note.trim() || e.tags.length > 0) notedOnly.push(`- • ${label}${meta}`);
    }

    if (!loved.length && !approved.length && !tweaked.length && !rejected.length && !notedOnly.length) {
      continue;
    }
    anySection = true;
    lines.push(`## ${group.title}`, '');
    if (loved.length) lines.push('### ★ Love', ...loved, '');
    if (approved.length) lines.push('### ✓ Approved', ...approved, '');
    if (tweaked.length) lines.push('### ~ Tweak', ...tweaked, '');
    if (notedOnly.length) lines.push('### Notes', ...notedOnly, '');
    if (rejected.length) lines.push(`### ✕ Rejected (${rejected.length})`, rejected.join(' · '), '');
  }

  if (!anySection) {
    lines.push('_No effects reviewed yet. Rate items in `?review=1` and export again._');
  }
  return lines.join('\n');
}

function formatMeta(tags: string[], note: string): string {
  const parts: string[] = [];
  if (tags.length) parts.push(`*[${tags.join(', ')}]*`);
  if (note.trim()) parts.push(`— ${note.trim()}`);
  return parts.length ? ` ${parts.join(' ')}` : '';
}

export function exportEffectsReviewJson(store: EffectsReviewStore): string {
  return JSON.stringify(store, null, 2);
}

function parseEffectsReviewJson(raw: string): EffectsReviewStore | null {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return null;
    const obj = parsed as { version?: unknown; entries?: unknown };
    if (!obj.entries || typeof obj.entries !== 'object' || Array.isArray(obj.entries)) return null;
    const entries: Record<string, EffectReviewEntry> = {};
    for (const [key, value] of Object.entries(obj.entries as Record<string, unknown>)) {
      if (!value || typeof value !== 'object') continue;
      const v = value as Partial<EffectReviewEntry>;
      if (typeof v.id !== 'string' || typeof v.groupId !== 'string' || typeof v.title !== 'string') continue;
      const verdict = v.verdict && VALID_VERDICTS.has(v.verdict) ? v.verdict : undefined;
      const tags = Array.isArray(v.tags) ? v.tags.filter((t): t is string => typeof t === 'string') : [];
      const note = typeof v.note === 'string' ? v.note : '';
      if (!verdict && tags.length === 0 && !note.trim()) continue;
      entries[key] = {
        id: v.id,
        groupId: v.groupId as EffectGroupId,
        title: v.title,
        verdict,
        tags,
        note,
        updatedAt: typeof v.updatedAt === 'string' ? v.updatedAt : new Date().toISOString(),
      };
    }
    return { version: 1, entries };
  } catch {
    return null;
  }
}

export function importEffectsReviewJson(raw: string, current: EffectsReviewStore): {
  ok: boolean;
  store: EffectsReviewStore;
  importedCount: number;
} {
  const parsed = parseEffectsReviewJson(raw);
  if (!parsed) return { ok: false, store: current, importedCount: 0 };
  const merged: EffectsReviewStore = {
    version: 1,
    entries: { ...current.entries, ...parsed.entries },
  };
  saveEffectsReview(merged);
  return { ok: true, store: merged, importedCount: Object.keys(parsed.entries).length };
}
