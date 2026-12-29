import {
  FEEDBACK_QUICK_TAGS,
  loadDirectorLedger,
  upsertAspectFeedback,
  upsertConceptSummary,
  type FeedbackVerdict,
} from './DirectorFeedbackStore';

export interface GuidedAspectStep {
  id: string;
  label: string;
  lookFor: string;
  minigameLink?: string;
}

export interface GuidedConceptDeck {
  id: string;
  badge: string;
  name: string;
  shortName?: string;
  tagline: string;
  steps: readonly GuidedAspectStep[];
}

export interface GuidedTourCallbacks {
  onApplyStep: (conceptId: string, aspectId: string) => void;
  getCurrentDeepLink: () => string;
  onFeedbackUpdated: () => void;
  onOpenExportDrawer: () => void;
  onToggleControls?: () => boolean;
  onClose?: () => void;
}

const VERDICTS: ReadonlyArray<{ id: FeedbackVerdict; label: string }> = [
  { id: 'love', label: '★ Love' },
  { id: 'keep', label: '✓ Keep' },
  { id: 'tweak', label: '~ Tweak' },
  { id: 'cut', label: '✕ Cut' },
];

/**
 * Step-by-step Creative Director Guided Review bar for the 8:01 PM workflow:
 * Walk through each High-Level Game Variant Concept one by one, stepping through every
 * aspect within that Concept, recording verdicts, tags & auto-saved notes along the way.
 */
export class GuidedConceptTourBar {
  private readonly el: HTMLElement;
  private conceptIdx = 0;
  private stepIdx = 0;
  private open = false;
  private detailsOpen = false;
  private controlsVisible = false;
  private readonly onKeyBound = (e: KeyboardEvent) => {
    if (!this.open || !e.altKey) return;
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); this.stepForward(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); this.stepBackward(); }
  };

  constructor(
    private readonly concepts: readonly GuidedConceptDeck[],
    private readonly cb: GuidedTourCallbacks
  ) {
    this.el = document.createElement('section');
    this.el.className = 'df-guided-bar';
    this.el.hidden = true;
    document.body.appendChild(this.el);
    window.addEventListener('keydown', this.onKeyBound);
  }

  isOpen(): boolean {
    return this.open;
  }

  start(conceptId?: string, stepIdx = 0): void {
    if (conceptId) {
      const found = this.concepts.findIndex((c) => c.id === conceptId);
      if (found >= 0) this.conceptIdx = found;
    }
    const concept = this.concepts[this.conceptIdx];
    this.stepIdx = Math.max(0, Math.min(concept.steps.length - 1, stepIdx));
    this.open = true;
    this.el.hidden = false;
    this.applyCurrent();
  }

  close(): void {
    this.open = false;
    this.el.hidden = true;
    this.cb.onClose?.();
  }

  toggle(): void {
    if (this.open) this.close(); else this.start();
  }

  private applyCurrent(): void {
    const concept = this.concepts[this.conceptIdx];
    const step = concept.steps[this.stepIdx];
    this.cb.onApplyStep(concept.id, step.id);
    this.render();
  }

  private stepBackward(): void {
    if (this.stepIdx > 0) this.stepIdx -= 1;
    else if (this.conceptIdx > 0) {
      this.conceptIdx -= 1;
      this.stepIdx = this.concepts[this.conceptIdx].steps.length - 1;
    }
    this.applyCurrent();
  }

  private stepForward(): void {
    const concept = this.concepts[this.conceptIdx];
    if (this.stepIdx < concept.steps.length - 1) this.stepIdx += 1;
    else if (this.conceptIdx < this.concepts.length - 1) {
      this.conceptIdx += 1;
      this.stepIdx = 0;
    } else {
      this.cb.onOpenExportDrawer();
      return;
    }
    this.applyCurrent();
  }

  private render(): void {
    const concept = this.concepts[this.conceptIdx];
    const step = concept.steps[this.stepIdx];
    const ledger = loadDirectorLedger();
    const cSum = ledger.conceptSummaries[concept.id];
    const aNote = ledger.aspectNotes[`${concept.id}::${step.id}`];
    const activeTags = new Set(aNote?.tags ?? []);

    this.el.innerHTML = `
      <div class="df-guided-row">
        <div class="df-guided-concepts">
          ${this.concepts
            .map((c, idx) => {
              const cv = ledger.conceptSummaries[c.id]?.verdict;
              const mark = cv === 'love' ? ' ★' : cv === 'keep' ? ' ✓' : cv === 'tweak' ? ' ~' : cv === 'cut' ? ' ✕' : '';
              return `<button type="button" class="df-btn" data-g-concept="${idx}" aria-pressed="${idx === this.conceptIdx}" title="${escapeAttr(`${c.badge} · ${c.name} — ${c.tagline}`)}">${c.badge} ${c.shortName ?? c.name}${mark}</button>`;
            })
            .join('')}
        </div>
        <div style="display:flex;gap:4px;align-items:center">
          <button type="button" class="df-btn" data-g-ctrl aria-pressed="${this.controlsVisible}" title="Toggle full Studio controls rail">⚙ Controls</button>
          <button type="button" class="df-btn" data-g-more aria-pressed="${this.detailsOpen}" title="Expand quick tags &amp; overall concept rating">${this.detailsOpen ? '▾ Tags' : '▸ Tags & Rate'}</button>
          <button type="button" class="df-btn is-primary" data-g-export>📋 Export</button>
          <button type="button" class="df-btn" data-g-close>✕</button>
        </div>
      </div>
      <div class="df-guided-row">
        <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap">
          <button type="button" class="df-btn" data-g-prev title="Previous aspect (Alt+←)">←</button>
          <div class="df-step-dots" role="group" aria-label="Aspect steps">
            ${concept.steps.map((st, idx) => {
              const sv = ledger.aspectNotes[`${concept.id}::${st.id}`]?.verdict ?? '';
              return `<button type="button" class="df-step-dot ${idx === this.stepIdx ? 'is-cur' : ''} ${sv ? `is-${sv}` : ''}" data-g-step="${idx}" title="${idx + 1}/${concept.steps.length} · ${escapeAttr(st.label)}"></button>`;
            }).join('')}
          </div>
          <strong style="font:600 10.5px ui-monospace,monospace;color:#f6cb86">${concept.badge} · ${this.stepIdx + 1}/${concept.steps.length} ${step.label.toUpperCase()}</strong>
          <button type="button" class="df-btn is-primary" data-g-next title="Next aspect (Alt+→)">${this.stepIdx < concept.steps.length - 1 ? 'Next →' : this.conceptIdx < this.concepts.length - 1 ? 'Next Concept →' : 'Export ✓'}</button>
          ${step.minigameLink ? `<a class="df-btn is-primary" href="${step.minigameLink}">Open Minigames ↗</a>` : ''}
        </div>
        <div class="df-verdicts">
          ${VERDICTS.map((v) => `<button type="button" class="df-btn" data-g-av="${v.id}" data-v="${v.id}" aria-pressed="${aNote?.verdict === v.id}">${v.label}</button>`).join('')}
        </div>
        <input class="df-guided-input" data-g-anote value="${escapeAttr(aNote?.note ?? '')}" placeholder="${escapeAttr(step.lookFor)}" />
      </div>
      <div class="df-guided-extras" ${this.detailsOpen ? '' : 'hidden'}>
        <div class="df-guided-row">
          <div class="df-tags">
            ${FEEDBACK_QUICK_TAGS.map((t) => `<button type="button" class="df-btn" data-g-tag="${t}" aria-pressed="${activeTags.has(t)}">${t}</button>`).join('')}
          </div>
        </div>
        <div class="df-guided-row" style="border-top:1px solid rgba(182,218,254,0.12);padding-top:6px">
          <div class="df-verdicts">
            <span style="font:600 9.5px ui-monospace,monospace;color:#efbd7c;align-self:center;margin-right:2px">OVERALL ${concept.badge}:</span>
            ${VERDICTS.map((v) => `<button type="button" class="df-btn" data-g-cv="${v.id}" data-v="${v.id}" aria-pressed="${cSum?.verdict === v.id}">${v.label}</button>`).join('')}
          </div>
          <input class="df-guided-input" data-g-cnote value="${escapeAttr(cSum?.note ?? '')}" placeholder="Overall take on ${escapeAttr(concept.name)}..." />
        </div>
      </div>
    `;

    this.el.querySelectorAll<HTMLButtonElement>('[data-g-concept]').forEach((b) => {
      b.onclick = () => { this.conceptIdx = Number(b.dataset.gConcept); this.stepIdx = 0; this.applyCurrent(); };
    });
    this.el.querySelectorAll<HTMLButtonElement>('[data-g-step]').forEach((b) => {
      b.onclick = () => { this.stepIdx = Number(b.dataset.gStep); this.applyCurrent(); };
    });
    this.el.querySelector<HTMLButtonElement>('[data-g-ctrl]')!.onclick = () => {
      this.controlsVisible = this.cb.onToggleControls ? this.cb.onToggleControls() : !this.controlsVisible;
      this.render();
    };
    this.el.querySelector<HTMLButtonElement>('[data-g-more]')!.onclick = () => {
      this.detailsOpen = !this.detailsOpen;
      this.render();
    };
    this.el.querySelector<HTMLButtonElement>('[data-g-close]')!.onclick = () => this.close();
    this.el.querySelector<HTMLButtonElement>('[data-g-export]')!.onclick = () => this.cb.onOpenExportDrawer();
    this.el.querySelector<HTMLButtonElement>('[data-g-prev]')!.onclick = () => this.stepBackward();
    this.el.querySelector<HTMLButtonElement>('[data-g-next]')!.onclick = () => this.stepForward();
    this.el.querySelectorAll<HTMLButtonElement>('[data-g-av]').forEach((b) => {
      b.onclick = () => {
        upsertAspectFeedback(concept.id, step.id, step.label, {
          verdict: b.dataset.gAv as FeedbackVerdict,
          deepLink: this.cb.getCurrentDeepLink(),
        });
        this.cb.onFeedbackUpdated();
        this.render();
      };
    });
    this.el.querySelectorAll<HTMLButtonElement>('[data-g-tag]').forEach((b) => {
      b.onclick = () => {
        const tag = b.dataset.gTag!;
        if (activeTags.has(tag)) activeTags.delete(tag); else activeTags.add(tag);
        upsertAspectFeedback(concept.id, step.id, step.label, {
          tags: Array.from(activeTags),
          deepLink: this.cb.getCurrentDeepLink(),
        });
        this.cb.onFeedbackUpdated();
        this.render();
      };
    });
    this.el.querySelector<HTMLInputElement>('[data-g-anote]')!.oninput = (e) => {
      upsertAspectFeedback(concept.id, step.id, step.label, {
        note: (e.target as HTMLInputElement).value,
        deepLink: this.cb.getCurrentDeepLink(),
      });
      this.cb.onFeedbackUpdated();
    };
    this.el.querySelectorAll<HTMLButtonElement>('[data-g-cv]').forEach((b) => {
      b.onclick = () => {
        upsertConceptSummary(concept.id, concept.name, { verdict: b.dataset.gCv as FeedbackVerdict });
        this.cb.onFeedbackUpdated();
        this.render();
      };
    });
    this.el.querySelector<HTMLInputElement>('[data-g-cnote]')!.oninput = (e) => {
      upsertConceptSummary(concept.id, concept.name, { note: (e.target as HTMLInputElement).value });
      this.cb.onFeedbackUpdated();
    };
  }

  dispose(): void {
    window.removeEventListener('keydown', this.onKeyBound);
    this.el.remove();
  }
}

function escapeAttr(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}
