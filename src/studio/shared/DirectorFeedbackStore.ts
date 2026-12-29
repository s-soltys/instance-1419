export type FeedbackVerdict = 'love' | 'keep' | 'tweak' | 'cut';

export const FEEDBACK_QUICK_TAGS = [
  'Palette',
  '3D Scale',
  'Atmosphere',
  'Shader/Filter',
  'Robed Figures',
  'Trippy VFX',
  'Gameplay Feel',
  'UI/Layout',
  'Combine w/ 0×A',
  'Too Busy',
  'Too Subtle',
] as const;

export interface GuidedAspectFeedback {
  conceptId: string;
  aspectId: string;
  aspectLabel: string;
  verdict?: FeedbackVerdict;
  tags: string[];
  note: string;
  deepLink: string;
  updatedAt: string;
}

export interface GuidedConceptSummary {
  conceptId: string;
  conceptName: string;
  verdict?: FeedbackVerdict;
  note: string;
  updatedAt: string;
}

export interface FreeformFeedbackEntry {
  id: string;
  studio: 'visual' | 'minigame';
  title: string;
  stateSummary: string;
  verdict: FeedbackVerdict;
  tags: string[];
  note: string;
  deepLink: string;
  createdAt: string;
}

export interface DirectorReviewLedger {
  version: 1;
  conceptSummaries: Record<string, GuidedConceptSummary>;
  aspectNotes: Record<string, GuidedAspectFeedback>; // key: `${conceptId}::${aspectId}`
  freeformEntries: FreeformFeedbackEntry[];
}

const STORAGE_KEY = 'i1419.directorReview.v1';

const VERDICT_BADGE: Record<FeedbackVerdict, string> = {
  love: '★ LOVE',
  keep: '✓ KEEP',
  tweak: '~ TWEAK',
  cut: '✕ CUT',
};

function emptyLedger(): DirectorReviewLedger {
  return { version: 1, conceptSummaries: {}, aspectNotes: {}, freeformEntries: [] };
}

export function loadDirectorLedger(): DirectorReviewLedger {
  if (typeof window === 'undefined' || !window.localStorage) return emptyLedger();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyLedger();
    const parsed = JSON.parse(raw) as Partial<DirectorReviewLedger>;
    return {
      version: 1,
      conceptSummaries: parsed.conceptSummaries ?? {},
      aspectNotes: parsed.aspectNotes ?? {},
      freeformEntries: Array.isArray(parsed.freeformEntries) ? parsed.freeformEntries : [],
    };
  } catch {
    return emptyLedger();
  }
}

export function saveDirectorLedger(ledger: DirectorReviewLedger): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ledger));
  } catch {
    // Ignore storage quota errors in private browsing contexts
  }
}

export function upsertConceptSummary(
  conceptId: string,
  conceptName: string,
  patch: { verdict?: FeedbackVerdict; note?: string }
): DirectorReviewLedger {
  const ledger = loadDirectorLedger();
  const prev = ledger.conceptSummaries[conceptId];
  ledger.conceptSummaries[conceptId] = {
    conceptId,
    conceptName,
    verdict: patch.verdict !== undefined ? patch.verdict : prev?.verdict,
    note: patch.note !== undefined ? patch.note : (prev?.note ?? ''),
    updatedAt: new Date().toISOString(),
  };
  saveDirectorLedger(ledger);
  return ledger;
}

export function upsertAspectFeedback(
  conceptId: string,
  aspectId: string,
  aspectLabel: string,
  patch: { verdict?: FeedbackVerdict; tags?: string[]; note?: string; deepLink?: string }
): DirectorReviewLedger {
  const ledger = loadDirectorLedger();
  const key = `${conceptId}::${aspectId}`;
  const prev = ledger.aspectNotes[key];
  ledger.aspectNotes[key] = {
    conceptId,
    aspectId,
    aspectLabel,
    verdict: patch.verdict !== undefined ? patch.verdict : prev?.verdict,
    tags: patch.tags !== undefined ? patch.tags : (prev?.tags ?? []),
    note: patch.note !== undefined ? patch.note : (prev?.note ?? ''),
    deepLink: patch.deepLink ?? prev?.deepLink ?? '',
    updatedAt: new Date().toISOString(),
  };
  saveDirectorLedger(ledger);
  return ledger;
}

export function addFreeformFeedback(
  entry: Omit<FreeformFeedbackEntry, 'id' | 'createdAt'>
): DirectorReviewLedger {
  const ledger = loadDirectorLedger();
  ledger.freeformEntries.unshift({
    ...entry,
    id: `ff_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  });
  saveDirectorLedger(ledger);
  return ledger;
}

export function deleteFreeformFeedback(id: string): DirectorReviewLedger {
  const ledger = loadDirectorLedger();
  ledger.freeformEntries = ledger.freeformEntries.filter((e) => e.id !== id);
  saveDirectorLedger(ledger);
  return ledger;
}

export function countDirectorFeedback(ledger: DirectorReviewLedger = loadDirectorLedger()): {
  concepts: number;
  aspects: number;
  freeform: number;
  total: number;
} {
  const concepts = Object.values(ledger.conceptSummaries).filter((c) => Boolean(c.verdict || c.note.trim())).length;
  const aspects = Object.values(ledger.aspectNotes).filter((a) => Boolean(a.verdict || a.note.trim() || a.tags.length)).length;
  const freeform = ledger.freeformEntries.length;
  return { concepts, aspects, freeform, total: concepts + aspects + freeform };
}

export function exportDirectorReviewMarkdown(
  ledger: DirectorReviewLedger = loadDirectorLedger(),
  conceptOrder: ReadonlyArray<{ id: string; name: string }> = []
): string {
  const lines: string[] = [
    '# Instance-1419 · Creative Director Review & Cherry-Pick Feedback',
    `Exported: ${new Date().toISOString()}`,
    '',
    '## Part 1 · Guided Game-Variant Concept Review (Step-by-Step)',
    '',
  ];

  const orderedIds = conceptOrder.length
    ? conceptOrder.map((c) => c.id)
    : Array.from(new Set([
        ...Object.keys(ledger.conceptSummaries),
        ...Object.values(ledger.aspectNotes).map((a) => a.conceptId),
      ]));

  let anyGuided = false;
  for (const cid of orderedIds) {
    const sum = ledger.conceptSummaries[cid];
    const aspects = Object.values(ledger.aspectNotes).filter(
      (a) => a.conceptId === cid && (a.verdict || a.note.trim() || a.tags.length)
    );
    if (!sum?.verdict && !sum?.note.trim() && aspects.length === 0) continue;
    anyGuided = true;
    const label = conceptOrder.find((c) => c.id === cid)?.name ?? sum?.conceptName ?? cid;
    const badge = sum?.verdict ? ` — **${VERDICT_BADGE[sum.verdict]}**` : '';
    lines.push(`### ${label}${badge}`);
    if (sum?.note.trim()) lines.push(`> ${sum.note.trim()}`, '');
    for (const a of aspects) {
      const vb = a.verdict ? `[${VERDICT_BADGE[a.verdict]}] ` : '';
      const tg = a.tags.length ? ` *(${a.tags.join(', ')})*` : '';
      const nt = a.note.trim() ? `: ${a.note.trim()}` : '';
      const lnk = a.deepLink ? ` ([open](${a.deepLink}))` : '';
      lines.push(`- **${a.aspectLabel}** — ${vb}${tg}${nt}${lnk}`);
    }
    lines.push('');
  }
  if (!anyGuided) lines.push('_No guided concept notes logged yet._', '');

  lines.push('## Part 2 · Freeform Experiment Feedback & Cherry-Picks', '');
  if (ledger.freeformEntries.length === 0) {
    lines.push('_No freeform experiment notes logged yet._', '');
  } else {
    for (const e of ledger.freeformEntries) {
      const tg = e.tags.length ? ` · Tags: ${e.tags.join(', ')}` : '';
      lines.push(`### [${VERDICT_BADGE[e.verdict]}] ${e.title} (${e.studio === 'visual' ? 'Visual Studio' : 'Minigame Studio'})`);
      lines.push(`- **Exact State:** \`${e.stateSummary}\`${tg}`);
      if (e.note.trim()) lines.push(`- **Director Note:** ${e.note.trim()}`);
      if (e.deepLink) lines.push(`- **Deep-Link:** ${e.deepLink}`);
      lines.push('');
    }
  }
  return lines.join('\n');
}
