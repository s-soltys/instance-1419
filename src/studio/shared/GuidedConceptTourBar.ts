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
  getCurrentConfigLabel?: () => string;
  onFeedbackUpdated: () => void;
  onOpenExportDrawer: () => void;
  onOpenOverview?: () => void;
  onToggleControls?: () => boolean;
  onClose?: () => void;
}

const VERDICTS: ReadonlyArray<{ id: FeedbackVerdict; label: string }> = [
  { id: 'love', label: '★ Love' },
  { id: 'keep', label: '✓ Keep' },
  { id: 'tweak', label: '~ Tweak' },
  { id: 'cut', label: '✕ Cut' },
];

const VERDICT_MARK: Record<FeedbackVerdict, string> = {
  love: ' ★',
  keep: ' ✓',
  tweak: ' ~',
  cut: ' ✕',
};

/**
 * Single-dock Creative Director Guided Walkthrough Bar:
 * - Zero competing top/bottom bars: hides all other studio chrome by default.
 * - Crystal-clear "GIVING FEEDBACK ON" header showing the exact Concept, Gameplay Aspect & live config.
 * - One-click "⚙ Configure" reveals ONLY this screen's tuning sliders/pickers cleanly above the bar.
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
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); this.stepForward(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); this.stepBackward(); }
  };

  constructor(
    private readonly concepts: readonly GuidedConceptDeck[],
    private readonly cb: GuidedTourCallbacks
  ) {
    this.el = document.createElement('section');
    this.el.className = 'df-guided-bar';
    this.el.setAttribute('aria-label', 'Guided Concept Walkthrough');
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
    this.controlsVisible = false;
    this.el.hidden = true;
    this.cb.onClose?.();
  }

  toggle(): void {
    if (this.open) this.close(); else this.start();
  }

  /** Re-sync the live configuration badge when the user tweaks a shader, warmth, or variant. */
  refresh(): void {
    if (!this.open) return;
    const cfgEl = this.el.querySelector<HTMLElement>('[data-g-config-pill]');
    if (cfgEl && this.cb.getCurrentConfigLabel) {
      const next = this.cb.getCurrentConfigLabel();
      cfgEl.textContent = next;
      cfgEl.hidden = !next;
    }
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
    const configLabel = this.cb.getCurrentConfigLabel?.() ?? '';

    const ratedAspects = concept.steps.filter((st) => Boolean(ledger.aspectNotes[`${concept.id}::${st.id}`]?.verdict)).length;
    const isLastStep = this.stepIdx >= concept.steps.length - 1;
    const isLastConcept = this.conceptIdx >= this.concepts.length - 1;
    const nextLabel = !isLastStep ? 'Next Aspect →' : !isLastConcept ? `Next Concept (${this.concepts[this.conceptIdx + 1].badge}) →` : 'Finish & Export ✓';

    this.el.innerHTML = `
      <div class="df-guided-row df-guided-top">
        <div class="df-guided-nav">
          <div class="df-guided-picker">
            <button type="button" class="df-btn" data-g-prev-c title="Previous concept" ${this.conceptIdx === 0 ? 'disabled' : ''}>‹</button>
            <select class="df-guided-select is-concept" data-g-concept-sel aria-label="Choose concept">
              ${this.concepts
                .map((c, idx) => {
                  const cv = ledger.conceptSummaries[c.id]?.verdict;
                  const mark = cv ? VERDICT_MARK[cv] : '';
                  return `<option value="${idx}" ${idx === this.conceptIdx ? 'selected' : ''}>${c.badge} · ${c.name} (${idx + 1}/${this.concepts.length})${mark}</option>`;
                })
                .join('')}
            </select>
            <button type="button" class="df-btn" data-g-next-c title="Next concept" ${isLastConcept ? 'disabled' : ''}>›</button>
          </div>
          <span class="df-guided-sep" aria-hidden="true"></span>
          <div class="df-guided-picker">
            <button type="button" class="df-btn" data-g-prev title="Previous aspect (Alt+←)" ${this.conceptIdx === 0 && this.stepIdx === 0 ? 'disabled' : ''}>← Back</button>
            <select class="df-guided-select" data-g-step-sel aria-label="Choose gameplay aspect">
              ${concept.steps
                .map((st, idx) => {
                  const sv = ledger.aspectNotes[`${concept.id}::${st.id}`]?.verdict;
                  const mark = sv ? VERDICT_MARK[sv] : '';
                  return `<option value="${idx}" ${idx === this.stepIdx ? 'selected' : ''}>${idx + 1}/${concept.steps.length} · ${st.label}${mark}</option>`;
                })
                .join('')}
            </select>
            <button type="button" class="df-btn is-gold" data-g-next title="Next aspect (Alt+→)">${nextLabel}</button>
          </div>
          ${step.minigameLink ? `<a class="df-btn is-primary" href="${step.minigameLink}">Configure Minigames ↗</a>` : ''}
        </div>
        <div class="df-guided-utils">
          <a class="df-btn" href="?tune=1">Play &amp; Tune</a>
          <span class="df-guided-progress">${concept.badge}: ${ratedAspects}/${concept.steps.length} rated</span>
          <button type="button" class="df-btn ${this.controlsVisible ? 'is-gold' : ''}" data-g-ctrl aria-pressed="${this.controlsVisible}" title="Open sliders, shaders, atmospheres &amp; options to configure this aspect">${this.controlsVisible ? '▾ Hide Config' : '⚙ Configure'}</button>
          ${this.cb.onOpenOverview ? `<button type="button" class="df-btn" data-g-overview title="Compare all 12 concepts side by side">All 12</button>` : ''}
          <button type="button" class="df-btn is-primary" data-g-export title="Review &amp; copy/download all notes">📋 Export</button>
          <button type="button" class="df-btn" data-g-close title="Exit Guided Walkthrough to Freeform Studio">Exit</button>
        </div>
      </div>

      <div class="df-guided-target-bar">
        <span class="df-guided-target-label">GIVING FEEDBACK ON</span>
        <strong class="df-guided-target-name">${escapeHtml(concept.badge)} ${escapeHtml(concept.name)} · ${escapeHtml(step.label)}</strong>
        <span class="df-guided-config-pill" data-g-config-pill ${configLabel ? '' : 'hidden'}>${escapeHtml(configLabel)}</span>
        <span class="df-guided-prompt">${escapeHtml(step.lookFor)}</span>
      </div>

      <div class="df-guided-row df-guided-bottom">
        <div class="df-guided-feedback">
          <div class="df-verdicts" role="group" aria-label="Rate ${escapeAttr(step.label)}">
            ${VERDICTS.map((v) => `<button type="button" class="df-btn" data-g-av="${v.id}" data-v="${v.id}" aria-pressed="${aNote?.verdict === v.id}">${v.label}</button>`).join('')}
          </div>
          <input class="df-guided-input" data-g-anote value="${escapeAttr(aNote?.note ?? '')}" placeholder="Your feedback on ${escapeAttr(concept.badge)} · ${escapeAttr(step.label)} (auto-saved)…" />
          <button type="button" class="df-btn" data-g-more aria-pressed="${this.detailsOpen}" title="Add quick tags or rate the overall concept">${this.detailsOpen ? '▾ Less' : '+ Tags & Overall'}</button>
        </div>
      </div>

      <div class="df-guided-extras" ${this.detailsOpen ? '' : 'hidden'}>
        <div class="df-guided-row">
          <div class="df-tags">
            ${FEEDBACK_QUICK_TAGS.map((t) => `<button type="button" class="df-btn" data-g-tag="${t}" aria-pressed="${activeTags.has(t)}">${t}</button>`).join('')}
          </div>
        </div>
        <div class="df-guided-row" style="border-top:1px solid rgba(182,218,254,0.12);padding-top:6px">
          <div class="df-verdicts">
            <span style="font:600 10px ui-monospace,monospace;color:#efbd7c;align-self:center;margin-right:4px">OVERALL ${concept.badge} CONCEPT:</span>
            ${VERDICTS.map((v) => `<button type="button" class="df-btn" data-g-cv="${v.id}" data-v="${v.id}" aria-pressed="${cSum?.verdict === v.id}">${v.label}</button>`).join('')}
          </div>
          <input class="df-guided-input" data-g-cnote value="${escapeAttr(cSum?.note ?? '')}" placeholder="Overall note for ${escapeAttr(concept.name)}…" />
        </div>
      </div>
    `;

    this.el.querySelector<HTMLSelectElement>('[data-g-concept-sel]')!.onchange = (e) => {
      this.conceptIdx = Number((e.target as HTMLSelectElement).value);
      this.stepIdx = 0;
      this.applyCurrent();
    };
    this.el.querySelector<HTMLButtonElement>('[data-g-prev-c]')!.onclick = () => {
      if (this.conceptIdx > 0) { this.conceptIdx -= 1; this.stepIdx = 0; this.applyCurrent(); }
    };
    this.el.querySelector<HTMLButtonElement>('[data-g-next-c]')!.onclick = () => {
      if (this.conceptIdx < this.concepts.length - 1) { this.conceptIdx += 1; this.stepIdx = 0; this.applyCurrent(); }
    };
    this.el.querySelector<HTMLSelectElement>('[data-g-step-sel]')!.onchange = (e) => {
      this.stepIdx = Number((e.target as HTMLSelectElement).value);
      this.applyCurrent();
    };
    this.el.querySelector<HTMLButtonElement>('[data-g-overview]')?.addEventListener('click', () => {
      this.cb.onOpenOverview?.();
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

function escapeHtml(s: string): string {
  return s.replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]!));
}
