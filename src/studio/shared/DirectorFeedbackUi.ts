import './directorFeedback.css';
import {
  FEEDBACK_QUICK_TAGS,
  addFreeformFeedback,
  countDirectorFeedback,
  deleteFreeformFeedback,
  exportDirectorReviewMarkdown,
  loadDirectorLedger,
  saveDirectorLedger,
  type DirectorReviewLedger,
  type FeedbackVerdict,
} from './DirectorFeedbackStore';

export interface LiveExperimentSnapshot {
  studio: 'visual' | 'minigame';
  title: string;
  stateSummary: string;
  deepLink: string;
}

export interface DirectorFeedbackDrawerHost {
  getLiveSnapshot: () => LiveExperimentSnapshot;
  conceptOrder?: ReadonlyArray<{ id: string; name: string }>;
  onCountChanged?: (total: number) => void;
}

const VERDICTS: ReadonlyArray<{ id: FeedbackVerdict; label: string }> = [
  { id: 'love', label: '★ Love' },
  { id: 'keep', label: '✓ Keep' },
  { id: 'tweak', label: '~ Tweak' },
  { id: 'cut', label: '✕ Cut' },
];

/**
 * Shared floating Freeform Feedback & Full Review Export Drawer used in BOTH
 * ?visualstudio=1 and ?minigamestudio=1. Automatically captures exact live studio state + deep-link.
 */
export class DirectorFeedbackDrawer {
  private readonly el: HTMLElement;
  private readonly stateTitleEl: HTMLElement;
  private readonly stateMetaEl: HTMLElement;
  private readonly noteInput: HTMLTextAreaElement;
  private readonly listEl: HTMLElement;
  private readonly countLabelEl: HTMLElement;
  private readonly copyBtn: HTMLButtonElement;

  private verdict: FeedbackVerdict = 'love';
  private selectedTags = new Set<string>();
  private tab: 'freeform' | 'guided' = 'freeform';
  private open = false;
  private readonly onKeyBound = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
    if (e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && e.code === 'KeyF') {
      e.preventDefault(); this.toggle();
    } else if (e.key === 'Escape' && this.open) {
      this.close();
    }
  };

  constructor(private readonly host: DirectorFeedbackDrawerHost) {
    this.el = document.createElement('aside');
    this.el.className = 'df-drawer';
    this.el.hidden = true;
    this.el.innerHTML = `
      <header class="df-head">
        <div>
          <small>CREATIVE DIRECTOR FEEDBACK · SHARED ACROSS STUDIOS</small>
          <h3>Log Experiment &amp; Export Notes <span data-df-count>(0)</span></h3>
        </div>
        <button type="button" class="df-btn" data-df-close>Close</button>
      </header>
      <div class="df-body">
        <div class="df-state-pill">
          <strong data-df-st-title>Current Experiment</strong>
          <span data-df-st-meta></span>
        </div>
        <div class="df-verdicts">
          ${VERDICTS.map((v) => `<button type="button" class="df-btn" data-v="${v.id}" aria-pressed="${v.id === 'love'}">${v.label}</button>`).join('')}
        </div>
        <div class="df-tags">
          ${FEEDBACK_QUICK_TAGS.map((t) => `<button type="button" class="df-btn" data-tag="${t}" aria-pressed="false">${t}</button>`).join('')}
        </div>
        <textarea class="df-textarea" data-df-note placeholder="What works, what feels off, or what to combine (Cmd/Ctrl+Enter to save)..."></textarea>
        <div style="display:flex;gap:6px;justify-content:space-between;align-items:center">
          <button type="button" class="df-btn is-primary" data-df-save>＋ Save Snapshot Feedback</button>
          <button type="button" class="df-btn" data-df-refresh title="Re-read current live studio parameters">↻ Capture Live</button>
        </div>
        <div class="df-tabs">
          <button type="button" class="df-btn" data-df-tab="freeform" aria-pressed="true">Freeform Log</button>
          <button type="button" class="df-btn" data-df-tab="guided" aria-pressed="false">Guided Concepts</button>
        </div>
        <div class="df-list" data-df-list></div>
      </div>
      <footer class="df-foot">
        <button type="button" class="df-btn is-primary" data-df-copy>📋 Copy All for Chat</button>
        <button type="button" class="df-btn" data-df-md>↓ .md</button>
        <button type="button" class="df-btn" data-df-json>↓ .json</button>
        <button type="button" class="df-btn" data-df-import title="Resume a saved JSON feedback ledger">↑ Import</button>
        <input type="file" accept="application/json,.json" data-df-file hidden />
      </footer>
    `;
    document.body.appendChild(this.el);

    this.stateTitleEl = this.el.querySelector('[data-df-st-title]')!;
    this.stateMetaEl = this.el.querySelector('[data-df-st-meta]')!;
    this.noteInput = this.el.querySelector<HTMLTextAreaElement>('[data-df-note]')!;
    this.listEl = this.el.querySelector('[data-df-list]')!;
    this.countLabelEl = this.el.querySelector('[data-df-count]')!;
    this.copyBtn = this.el.querySelector<HTMLButtonElement>('[data-df-copy]')!;

    this.bindEvents();
    this.notifyCount();
  }

  private bindEvents(): void {
    this.el.querySelector<HTMLButtonElement>('[data-df-close]')!.onclick = () => this.close();
    this.el.querySelector<HTMLButtonElement>('[data-df-refresh]')!.onclick = () => this.refreshSnapshot();
    this.el.querySelector<HTMLButtonElement>('[data-df-save]')!.onclick = () => this.saveCurrent();
    this.el.querySelectorAll<HTMLButtonElement>('[data-v]').forEach((b) => {
      b.onclick = () => {
        this.verdict = b.dataset.v as FeedbackVerdict;
        this.el.querySelectorAll<HTMLButtonElement>('[data-v]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      };
    });
    this.el.querySelectorAll<HTMLButtonElement>('[data-tag]').forEach((b) => {
      b.onclick = () => {
        const tag = b.dataset.tag!;
        if (this.selectedTags.has(tag)) this.selectedTags.delete(tag); else this.selectedTags.add(tag);
        b.setAttribute('aria-pressed', String(this.selectedTags.has(tag)));
      };
    });
    this.el.querySelectorAll<HTMLButtonElement>('[data-df-tab]').forEach((b) => {
      b.onclick = () => {
        this.tab = b.dataset.dfTab as 'freeform' | 'guided';
        this.el.querySelectorAll<HTMLButtonElement>('[data-df-tab]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        this.renderList();
      };
    });
    this.noteInput.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); this.saveCurrent(); }
    });
    this.copyBtn.onclick = () => {
      const md = exportDirectorReviewMarkdown(loadDirectorLedger(), this.host.conceptOrder);
      void navigator.clipboard?.writeText(md).then(() => {
        this.copyBtn.textContent = '✓ Copied to Clipboard!';
        window.setTimeout(() => { this.copyBtn.textContent = '📋 Copy All for Chat'; }, 1800);
      });
    };
    this.el.querySelector<HTMLButtonElement>('[data-df-md]')!.onclick = () => {
      const md = exportDirectorReviewMarkdown(loadDirectorLedger(), this.host.conceptOrder);
      this.download(md, 'instance-1419-director-feedback.md', 'text/markdown;charset=utf-8');
    };
    this.el.querySelector<HTMLButtonElement>('[data-df-json]')!.onclick = () => {
      const raw = JSON.stringify(loadDirectorLedger(), null, 2);
      this.download(raw, 'instance-1419-director-feedback.json', 'application/json;charset=utf-8');
    };
    const fileInput = this.el.querySelector<HTMLInputElement>('[data-df-file]')!;
    this.el.querySelector<HTMLButtonElement>('[data-df-import]')!.onclick = () => fileInput.click();
    fileInput.onchange = () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      void file.text().then((txt) => {
        try {
          const parsed = JSON.parse(txt) as Partial<DirectorReviewLedger>;
          saveDirectorLedger({
            version: 1,
            conceptSummaries: parsed.conceptSummaries ?? {},
            aspectNotes: parsed.aspectNotes ?? {},
            freeformEntries: Array.isArray(parsed.freeformEntries) ? parsed.freeformEntries : [],
          });
          this.notifyCount();
        } catch {
          // Ignore malformed JSON files
        } finally {
          fileInput.value = '';
        }
      });
    };
    window.addEventListener('keydown', this.onKeyBound);
  }

  toggle(): void {
    if (this.open) this.close(); else this.show();
  }

  show(): void {
    this.open = true;
    this.el.hidden = false;
    this.refreshSnapshot();
    this.renderList();
    this.noteInput.focus();
  }

  close(): void {
    this.open = false;
    this.el.hidden = true;
  }

  isOpen(): boolean {
    return this.open;
  }

  refreshSnapshot(): void {
    const snap = this.host.getLiveSnapshot();
    this.stateTitleEl.textContent = snap.title;
    this.stateMetaEl.textContent = snap.stateSummary;
  }

  notifyCount(): void {
    const counts = countDirectorFeedback();
    this.countLabelEl.textContent = `(${counts.total})`;
    this.host.onCountChanged?.(counts.total);
    if (this.open) this.renderList();
  }

  private saveCurrent(): void {
    const snap = this.host.getLiveSnapshot();
    addFreeformFeedback({
      studio: snap.studio,
      title: snap.title,
      stateSummary: snap.stateSummary,
      verdict: this.verdict,
      tags: Array.from(this.selectedTags),
      note: this.noteInput.value.trim(),
      deepLink: snap.deepLink,
    });
    this.noteInput.value = '';
    this.selectedTags.clear();
    this.el.querySelectorAll<HTMLButtonElement>('[data-tag]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    this.tab = 'freeform';
    this.el.querySelectorAll<HTMLButtonElement>('[data-df-tab]').forEach((x) =>
      x.setAttribute('aria-pressed', String(x.dataset.dfTab === 'freeform'))
    );
    this.notifyCount();
  }

  private renderList(): void {
    const ledger = loadDirectorLedger();
    if (this.tab === 'freeform') {
      if (ledger.freeformEntries.length === 0) {
        this.listEl.innerHTML = `<div class="df-item" style="opacity:.7">No freeform notes yet. Explore any biome, filter, or minigame and press <b>Shift+F</b> (or click Feedback) to snapshot!</div>`;
        return;
      }
      this.listEl.innerHTML = ledger.freeformEntries
        .map((e) => `
          <div class="df-item">
            <div class="df-item-top">
              <span class="df-item-title">[${e.verdict.toUpperCase()}] ${escapeHtml(e.title)}</span>
              <span style="display:flex;gap:4px">
                <a class="df-btn" href="${escapeHtml(e.deepLink)}" title="Jump back to exact captured state">↗</a>
                <button type="button" class="df-btn" data-df-del="${e.id}" title="Delete note">✕</button>
              </span>
            </div>
            <div class="df-item-meta">${escapeHtml(e.stateSummary)}${e.tags.length ? ` · ${escapeHtml(e.tags.join(', '))}` : ''}</div>
            ${e.note ? `<div class="df-item-note">${escapeHtml(e.note)}</div>` : ''}
          </div>
        `).join('');
      this.listEl.querySelectorAll<HTMLButtonElement>('[data-df-del]').forEach((b) => {
        b.onclick = () => { deleteFreeformFeedback(b.dataset.dfDel!); this.notifyCount(); };
      });
      return;
    }

    const guidedRows = Object.values(ledger.aspectNotes).filter((a) => a.verdict || a.note.trim() || a.tags.length);
    const conceptRows = Object.values(ledger.conceptSummaries).filter((c) => c.verdict || c.note.trim());
    if (guidedRows.length === 0 && conceptRows.length === 0) {
      this.listEl.innerHTML = `<div class="df-item" style="opacity:.7">Start <b>🎬 Guided Review</b> in the top bar to walk through each curated Game Variant concept step by step.</div>`;
      return;
    }
    const items: string[] = [];
    for (const c of conceptRows) {
      items.push(`<div class="df-item"><div class="df-item-top"><span class="df-item-title">CONCEPT · ${escapeHtml(c.conceptName)}</span><span class="df-item-meta">${(c.verdict ?? 'noted').toUpperCase()}</span></div>${c.note ? `<div class="df-item-note">${escapeHtml(c.note)}</div>` : ''}</div>`);
    }
    for (const a of guidedRows) {
      items.push(`<div class="df-item"><div class="df-item-top"><span class="df-item-title">${escapeHtml(a.conceptId)} · ${escapeHtml(a.aspectLabel)}</span><span class="df-item-meta">${(a.verdict ?? 'noted').toUpperCase()}</span></div>${a.tags.length ? `<div class="df-item-meta">${escapeHtml(a.tags.join(', '))}</div>` : ''}${a.note ? `<div class="df-item-note">${escapeHtml(a.note)}</div>` : ''}</div>`);
    }
    this.listEl.innerHTML = items.join('');
  }

  private download(content: string, filename: string, mime: string): void {
    const url = URL.createObjectURL(new Blob([content], { type: mime }));
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  }

  dispose(): void {
    window.removeEventListener('keydown', this.onKeyBound);
    this.el.remove();
  }
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}
