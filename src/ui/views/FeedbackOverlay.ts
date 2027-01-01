import { uiCopy as pkgVersion } from '../../content';
import { FeedbackStore } from '../../engine/feedback/FeedbackStore';
import {
  blobToDataUrl,
  buildAgentHandoffPrompt,
  buildFeedbackArtifacts,
  buildFeedbackZip,
} from '../../engine/feedback/feedbackExporter';
import type {
  FeedbackCategory,
  FeedbackContextSnapshot,
  FeedbackNoteRecord,
  FeedbackPin,
  FeedbackScreenshotResult,
} from '../../engine/feedback/types';
import type { SettingsStore } from '../../engine/SettingsStore';
import { platform } from '../../platform/PlatformAdapter';
import { escapeHtml } from './DialogueFeedView';

export interface FeedbackOverlayOptions {
  store?: FeedbackStore;
  settingsStore: SettingsStore;
  getContext: () => FeedbackContextSnapshot;
  captureScreenshot: () => Promise<FeedbackScreenshotResult | null>;
  getTelemetrySummary: () => Record<string, unknown>;
  onBeforeOpen?: () => void;
  onOpenChange?: (open: boolean) => void;
}

type FeedbackTab = 'capture' | 'log';

const CATEGORY_OPTIONS: Array<{ id: FeedbackCategory; label: string }> = [
  { id: 'prose', label: 'Prose / Dialogue' },
  { id: 'visual', label: 'Visual / Shader' },
  { id: 'ux', label: 'UX / Layout' },
  { id: 'pacing', label: 'Pacing' },
  { id: 'audio', label: 'Audio / VO' },
  { id: 'bug', label: 'Bug / Glitch' },
];

const APP_VERSION = `0.4.0 (ui:${pkgVersion.schema_version})`;

function makeNoteId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `fb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Developer & Playtester Feedback Overlay.
 * Appended to document.body outside #app/.stage so screenshots never include
 * feedback chrome and never interfere with the game's diegetic UI.
 */
export class FeedbackOverlay {
  private readonly store: FeedbackStore;
  private readonly host: HTMLElement;
  private readonly dialog: HTMLDialogElement;
  private readonly options: FeedbackOverlayOptions;

  private activeTab: FeedbackTab = 'capture';
  private openState = false;
  private workspaceSaveAvailable = false;
  private noteCount = 0;

  private draftContext: FeedbackContextSnapshot | null = null;
  private draftScreenshot: FeedbackScreenshotResult | null = null;
  private draftScreenshotUrl: string | null = null;
  private includeScreenshot = true;
  private draftCategories = new Set<FeedbackCategory>();
  private draftPin: FeedbackPin | null = null;
  private editingNoteId: string | null = null;
  private confirmingClear = false;
  private logObjectUrls: string[] = [];
  private toastTimer: number | null = null;

  constructor(options: FeedbackOverlayOptions) {
    this.options = options;
    this.store = options.store ?? new FeedbackStore();
    document.getElementById('feedback-overlay-root')?.remove();
    this.host = document.createElement('div');
    this.host.id = 'feedback-overlay-root';
    document.body.appendChild(this.host);
    this.renderShell();
    this.dialog = this.host.querySelector<HTMLDialogElement>('#fb-dialog')!;
    this.bindEvents();
    this.store.subscribe(() => {
      void this.refreshCount();
      if (this.openState && this.activeTab === 'log') void this.renderLogList();
    });
    void this.refreshCount();
    void this.probeWorkspaceSaveEndpoint();
  }

  isOpen(): boolean {
    return this.openState;
  }

  getNoteCount(): number {
    return this.noteCount;
  }

  setFloatingPillVisible(visible: boolean): void {
    this.host.querySelector('#feedback-pill')?.classList.toggle('hidden', !visible);
    const pillCheck = this.host.querySelector<HTMLInputElement>('#fb-show-pill-toggle');
    if (pillCheck) {
      pillCheck.checked = this.options.settingsStore.getSettings().feedbackMode;
    }
  }

  async openCapture(initialTab: FeedbackTab = 'capture'): Promise<void> {
    if (this.openState) {
      this.switchTab(initialTab);
      return;
    }

    // Capture live context FIRST so activeVoiceLineId/Speaker are preserved in logs,
    // then immediately invoke onBeforeOpen() to silence dialogue/audio before screenshot capture.
    this.draftContext = this.options.getContext();
    this.options.onBeforeOpen?.();
    try {
      this.draftScreenshot = await this.options.captureScreenshot();
      this.revokeDraftShotUrl();
      if (this.draftScreenshot) {
        this.draftScreenshotUrl = URL.createObjectURL(this.draftScreenshot.blob);
      }
      this.includeScreenshot = Boolean(this.draftScreenshot);
      this.draftPin = null;
      this.draftCategories.clear();
      this.editingNoteId = null;
      this.confirmingClear = false;
      this.hideDirtyBar();
      this.setExportBanner('', 'info');

      this.activeTab = initialTab;
      this.renderDraftContext();
      this.renderDraftScreenshot();
      this.syncCategoryChips();
      this.syncTabUI();
      await this.refreshCount();
      if (initialTab === 'log') {
        await this.renderLogList();
      }
    } catch (err) {
      if (!this.openState) {
        this.options.onOpenChange?.(false);
      }
      throw err;
    }

    const commentEl = this.host.querySelector<HTMLTextAreaElement>('#fb-comment');
    if (commentEl) commentEl.value = '';
    const pillCheck = this.host.querySelector<HTMLInputElement>('#fb-show-pill-toggle');
    if (pillCheck) pillCheck.checked = this.options.settingsStore.getSettings().feedbackMode;

    this.openState = true;
    this.options.onOpenChange?.(true);

    if (typeof this.dialog.showModal === 'function') {
      try {
        if (!this.dialog.open) {
          this.dialog.showModal();
        }
      } catch {
        this.dialog.setAttribute('open', '');
      }
    } else {
      this.dialog.setAttribute('open', '');
    }

    commentEl?.focus();
  }

  private renderShell(): void {
    this.host.innerHTML = `
      <button class="fb-pill hidden" id="feedback-pill" type="button" title="Capture Playtest Feedback &amp; Debug Snapshot (F8)">
        <span class="fb-pill-dot" aria-hidden="true"></span>
        <span class="fb-pill-label">FEEDBACK</span>
        <span class="fb-pill-badge" id="fb-pill-badge">0</span>
        <kbd>F8</kbd>
      </button>

      <div class="fb-toast hidden" id="fb-toast" role="status" aria-live="polite"></div>

      <dialog id="fb-dialog" class="fb-dialog" closedby="closerequest" aria-labelledby="fb-dialog-title">
        <header class="fb-header">
          <div class="fb-header-left">
            <span class="fb-badge">DEBUG &amp; PLAYTEST CAPTURE</span>
            <h1 id="fb-dialog-title" class="fb-title">PLAYTEST FEEDBACK</h1>
            <span class="fb-meta-pill" id="fb-storage-pill">IndexedDB · 0 notes</span>
          </div>
          <div class="fb-header-right">
            <label class="fb-pill-toggle-label">
              <input id="fb-show-pill-toggle" type="checkbox" />
              <span>Floating button</span>
            </label>
            <button class="fb-btn" id="fb-close-btn" type="button">CLOSE [ESC]</button>
          </div>
        </header>

        <nav class="fb-tabs" role="tablist" aria-label="Feedback Views">
          <button class="fb-tab-btn active" data-fb-tab="capture" role="tab" aria-selected="true" type="button">
            Capture Note
          </button>
          <button class="fb-tab-btn" data-fb-tab="log" role="tab" aria-selected="false" type="button">
            Session Log (<span id="fb-tab-count">0</span>)
          </button>
        </nav>

        <div class="fb-body">
          <!-- TAB 1: CAPTURE NOTE -->
          <section class="fb-pane" data-fb-pane="capture">
            <div class="fb-context-strip" id="fb-context-strip"></div>

            <div class="fb-capture-grid">
              <div class="fb-shot-col">
                <div class="fb-shot-wrap" id="fb-shot-wrap" title="Click screenshot to pin exact spot">
                  <img class="fb-shot-img hidden" id="fb-shot-img" alt="Captured game viewport" />
                  <div class="fb-shot-empty hidden" id="fb-shot-empty">No canvas frame captured in this environment.</div>
                  <span class="fb-pin-dot hidden" id="fb-pin-dot" aria-hidden="true"></span>
                </div>
                <div class="fb-shot-controls">
                  <label class="fb-check-label">
                    <input id="fb-include-shot" type="checkbox" checked />
                    <span>Include screenshot</span>
                  </label>
                  <button class="fb-btn small" id="fb-retake-shot" type="button">Retake</button>
                  <button class="fb-btn small" id="fb-clear-pin" type="button" disabled>Clear pin</button>
                  <span class="fb-pin-readout" id="fb-pin-readout">Click image to pin a spot</span>
                </div>
              </div>

              <div class="fb-form-col">
                <div class="fb-field-label">TAGS (OPTIONAL)</div>
                <div class="fb-chips" id="fb-category-chips">
                  ${CATEGORY_OPTIONS.map(
                    (cat) =>
                      `<button class="fb-chip" data-fb-cat="${cat.id}" type="button" aria-pressed="false">${cat.label}</button>`
                  ).join('')}
                </div>

                <label class="fb-field-label" for="fb-comment" style="margin-top:10px;">WHAT SHOULD CHANGE OR BE FIXED?</label>
                <textarea
                  id="fb-comment"
                  class="fb-textarea"
                  rows="5"
                  autofocus
                  placeholder="Type or dictate your note here… (⌘↵ or Ctrl+↵ to save)"
                ></textarea>

                <div class="fb-dirty-bar" id="fb-dirty-bar" aria-live="polite">
                  <span class="fb-dirty-msg" id="fb-dirty-msg">Unsaved note draft — save or discard before closing.</span>
                  <div class="fb-dirty-actions">
                    <button class="fb-btn danger" id="fb-discard-draft" type="button" aria-describedby="fb-dirty-msg">Discard Draft</button>
                    <button class="fb-btn" id="fb-keep-editing" type="button">Keep Editing</button>
                  </div>
                </div>

                <div class="fb-form-actions">
                  <button class="fb-btn" id="fb-cancel-btn" type="button">Cancel</button>
                  <button class="fb-btn primary" id="fb-save-btn" type="button">Save Note (⌘↵)</button>
                </div>
              </div>
            </div>
          </section>

          <!-- TAB 2: SESSION LOG & EXPORT -->
          <section class="fb-pane hidden" data-fb-pane="log">
            <div class="fb-log-toolbar">
              <div class="fb-export-actions">
                <button class="fb-btn primary hidden" id="fb-export-workspace" type="button">
                  Save to Workspace (.feedback-sessions/)
                </button>
                <button class="fb-btn accent" id="fb-export-zip" type="button">Download .zip</button>
                <button class="fb-btn" id="fb-copy-md" type="button">Copy Markdown</button>
              </div>
              <div class="fb-clear-wrap">
                <button class="fb-btn danger" id="fb-clear-session" type="button">Clear Session</button>
                <div class="fb-clear-confirm hidden" id="fb-clear-confirm">
                  <span>Delete all saved notes?</span>
                  <button class="fb-btn danger" id="fb-clear-yes" type="button">Confirm Clear</button>
                  <button class="fb-btn" id="fb-clear-no" type="button">Cancel</button>
                </div>
              </div>
            </div>

            <div class="fb-export-banner hidden" id="fb-export-banner" role="status"></div>
            <div class="fb-log-list" id="fb-log-list"></div>
          </section>
        </div>
      </dialog>
    `;
  }

  private bindEvents(): void {
    this.host.querySelector('#feedback-pill')?.addEventListener('click', () => {
      void this.openCapture('capture');
    });

    this.host.querySelectorAll<HTMLButtonElement>('[data-fb-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.switchTab((btn.dataset.fbTab as FeedbackTab) ?? 'capture');
      });
    });

    this.host.querySelector('#fb-show-pill-toggle')?.addEventListener('change', (e) => {
      const checked = (e.target as HTMLInputElement).checked;
      this.options.settingsStore.patch({ feedbackMode: checked });
    });

    this.host.querySelector('#fb-close-btn')?.addEventListener('click', () => {
      this.requestCloseSafe();
    });
    this.host.querySelector('#fb-cancel-btn')?.addEventListener('click', () => {
      this.requestCloseSafe();
    });

    this.host.querySelector('#fb-discard-draft')?.addEventListener('click', () => {
      const commentEl = this.host.querySelector<HTMLTextAreaElement>('#fb-comment');
      if (commentEl) commentEl.value = '';
      this.hideDirtyBar();
      this.closeDialog('discard');
    });

    this.host.querySelector('#fb-keep-editing')?.addEventListener('click', () => {
      this.hideDirtyBar();
      this.host.querySelector<HTMLTextAreaElement>('#fb-comment')?.focus();
    });

    this.dialog.addEventListener('cancel', (e) => {
      if (this.hasUnsavedDraft()) {
        e.preventDefault();
        this.showDirtyBar();
        return;
      }
      // Allow browser close and synchronize state in close handler
    });

    this.dialog.addEventListener('close', () => {
      const val = this.dialog.returnValue;
      this.dialog.returnValue = '';
      void val;
      this.onDialogClosedCleanup();
    });

    // Click-outside light-dismiss ONLY when draft is clean
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = this.dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    this.dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = this.dialog.open && isOutside(e);
    });
    this.dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && this.dialog.open && isOutside(e)) {
        this.requestCloseSafe();
      }
      pressedOutside = false;
    });

    this.host.querySelector('#fb-include-shot')?.addEventListener('change', (e) => {
      this.includeScreenshot = (e.target as HTMLInputElement).checked;
      this.renderDraftScreenshot();
    });

    this.host.querySelector('#fb-retake-shot')?.addEventListener('click', () => {
      void this.retakeScreenshot();
    });

    this.host.querySelector('#fb-clear-pin')?.addEventListener('click', () => {
      this.draftPin = null;
      this.renderDraftScreenshot();
    });

    this.host.querySelector('#fb-shot-wrap')?.addEventListener('click', (e) => {
      if (!this.includeScreenshot || !this.draftScreenshotUrl) return;
      const img = this.host.querySelector<HTMLImageElement>('#fb-shot-img');
      if (!img || img.classList.contains('hidden')) return;
      const rect = img.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const xPct = Math.max(0, Math.min(100, ((e as MouseEvent).clientX - rect.left) / rect.width * 100));
      const yPct = Math.max(0, Math.min(100, ((e as MouseEvent).clientY - rect.top) / rect.height * 100));
      this.draftPin = {
        xPct: Math.round(xPct * 10) / 10,
        yPct: Math.round(yPct * 10) / 10,
      };
      this.renderDraftScreenshot();
    });

    this.host.querySelectorAll<HTMLButtonElement>('[data-fb-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.fbCat as FeedbackCategory;
        if (this.draftCategories.has(cat)) {
          this.draftCategories.delete(cat);
        } else {
          this.draftCategories.add(cat);
        }
        this.syncCategoryChips();
      });
    });

    const commentEl = this.host.querySelector<HTMLTextAreaElement>('#fb-comment');
    commentEl?.addEventListener('input', () => {
      if (!this.hasUnsavedDraft()) {
        this.hideDirtyBar();
      }
    });
    commentEl?.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        void this.saveCurrentNote();
      }
    });

    this.host.querySelector('#fb-save-btn')?.addEventListener('click', () => {
      void this.saveCurrentNote();
    });

    this.host.querySelector('#fb-export-workspace')?.addEventListener('click', () => {
      void this.exportToWorkspace();
    });
    this.host.querySelector('#fb-export-zip')?.addEventListener('click', () => {
      void this.exportZipDownload();
    });
    this.host.querySelector('#fb-copy-md')?.addEventListener('click', () => {
      void this.copyMarkdownToClipboard();
    });

    this.host.querySelector('#fb-clear-session')?.addEventListener('click', () => {
      this.confirmingClear = true;
      this.syncClearConfirmUI();
    });
    this.host.querySelector('#fb-clear-no')?.addEventListener('click', () => {
      this.confirmingClear = false;
      this.syncClearConfirmUI();
    });
    this.host.querySelector('#fb-clear-yes')?.addEventListener('click', () => {
      void this.clearSession();
    });

    this.host.querySelector('#fb-log-list')?.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLButtonElement>('[data-log-action]');
      if (!btn) return;
      const action = btn.dataset.logAction;
      const noteId = btn.dataset.noteId;
      if (!noteId) return;
      if (action === 'delete') {
        void this.deleteNote(noteId);
      } else if (action === 'edit') {
        this.editingNoteId = noteId;
        void this.renderLogList();
      } else if (action === 'cancel-edit') {
        this.editingNoteId = null;
        void this.renderLogList();
      } else if (action === 'save-edit') {
        const card = btn.closest('.fb-log-card');
        const textarea = card?.querySelector<HTMLTextAreaElement>('.fb-log-edit-textarea');
        if (textarea) {
          void this.saveEditedNote(noteId, textarea.value);
        }
      }
    });
  }

  private hasUnsavedDraft(): boolean {
    const text = this.host.querySelector<HTMLTextAreaElement>('#fb-comment')?.value.trim() ?? '';
    return text.length > 0;
  }

  private showDirtyBar(): void {
    const bar = this.host.querySelector('#fb-dirty-bar');
    bar?.classList.add('is-visible');
    this.host.querySelector<HTMLButtonElement>('#fb-discard-draft')?.focus();
  }

  private hideDirtyBar(): void {
    this.host.querySelector('#fb-dirty-bar')?.classList.remove('is-visible');
  }

  private requestCloseSafe(): void {
    if (this.activeTab === 'capture' && this.hasUnsavedDraft()) {
      this.showDirtyBar();
      return;
    }
    this.closeDialog('cancel');
  }

  private closeDialog(returnValue: string): void {
    if (typeof this.dialog.close === 'function' && this.dialog.open) {
      this.dialog.close(returnValue);
    } else {
      this.dialog.removeAttribute('open');
      this.onDialogClosedCleanup();
    }
  }

  private onDialogClosedCleanup(): void {
    if (!this.openState) return;
    this.openState = false;
    this.hideDirtyBar();
    this.confirmingClear = false;
    this.syncClearConfirmUI();
    this.revokeDraftShotUrl();
    this.revokeLogUrls();
    this.options.onOpenChange?.(false);
  }

  private switchTab(tab: FeedbackTab): void {
    this.activeTab = tab;
    this.confirmingClear = false;
    this.syncClearConfirmUI();
    this.syncTabUI();
    if (tab === 'log') {
      void this.renderLogList();
    }
  }

  private syncTabUI(): void {
    this.host.querySelectorAll<HTMLButtonElement>('[data-fb-tab]').forEach((btn) => {
      const active = btn.dataset.fbTab === this.activeTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    this.host.querySelectorAll<HTMLElement>('[data-fb-pane]').forEach((pane) => {
      pane.classList.toggle('hidden', pane.dataset.fbPane !== this.activeTab);
    });
  }

  private syncCategoryChips(): void {
    this.host.querySelectorAll<HTMLButtonElement>('[data-fb-cat]').forEach((btn) => {
      const cat = btn.dataset.fbCat as FeedbackCategory;
      const active = this.draftCategories.has(cat);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  private syncClearConfirmUI(): void {
    this.host.querySelector('#fb-clear-session')?.classList.toggle('hidden', this.confirmingClear);
    this.host.querySelector('#fb-clear-confirm')?.classList.toggle('hidden', !this.confirmingClear);
  }

  private async retakeScreenshot(): Promise<void> {
    if (this.dialog.open) {
      this.dialog.style.visibility = 'hidden';
    }
    try {
      this.draftContext = this.options.getContext();
      this.draftScreenshot = await this.options.captureScreenshot();
      this.revokeDraftShotUrl();
      if (this.draftScreenshot) {
        this.draftScreenshotUrl = URL.createObjectURL(this.draftScreenshot.blob);
        this.includeScreenshot = true;
      }
      this.draftPin = null;
      this.renderDraftContext();
      this.renderDraftScreenshot();
    } finally {
      this.dialog.style.visibility = '';
    }
  }

  private renderDraftContext(): void {
    const strip = this.host.querySelector<HTMLElement>('#fb-context-strip');
    if (!strip || !this.draftContext) return;
    const ctx = this.draftContext;
    const gs = ctx.gameState;
    const chips: string[] = [
      `<strong>${escapeHtml(ctx.screenSummary)}</strong>`,
      `<span>H ${escapeHtml(String(gs.humanity ?? '?'))}/${escapeHtml(String(gs.maxHumanity ?? '?'))}%</span>`,
    ];
    if (ctx.dialogue?.knot) {
      chips.push(`<span>Knot: <code>${escapeHtml(ctx.dialogue.knot)}</code></span>`);
    }
    const lastId = [...(ctx.dialogue?.recentEntries ?? [])].reverse().find((e) => e.lineId)?.lineId;
    if (lastId) {
      chips.push(`<span>Line: <code>${escapeHtml(lastId)}</code></span>`);
    }
    if (ctx.minigame) {
      chips.push(`<span>Instrument: <code>${escapeHtml(ctx.minigame.instrumentCode || ctx.minigame.id)}</code></span>`);
    } else if (ctx.optics?.focusedTargetId) {
      chips.push(`<span>Target: <code>${escapeHtml(ctx.optics.focusedTargetId)}</code></span>`);
    }
    if (ctx.recentConsole.length > 0) {
      chips.push(`<span class="fb-err-chip">${ctx.recentConsole.length} console log(s)</span>`);
    }
    strip.innerHTML = chips.join('');
  }

  private renderDraftScreenshot(): void {
    const img = this.host.querySelector<HTMLImageElement>('#fb-shot-img');
    const empty = this.host.querySelector<HTMLElement>('#fb-shot-empty');
    const pinDot = this.host.querySelector<HTMLElement>('#fb-pin-dot');
    const check = this.host.querySelector<HTMLInputElement>('#fb-include-shot');
    const clearPinBtn = this.host.querySelector<HTMLButtonElement>('#fb-clear-pin');
    const pinReadout = this.host.querySelector<HTMLElement>('#fb-pin-readout');

    if (check) check.checked = this.includeScreenshot;

    if (this.includeScreenshot && this.draftScreenshotUrl && img && empty) {
      img.src = this.draftScreenshotUrl;
      img.classList.remove('hidden');
      empty.classList.add('hidden');
    } else if (img && empty) {
      img.removeAttribute('src');
      img.classList.add('hidden');
      empty.classList.remove('hidden');
      empty.textContent = !this.includeScreenshot
        ? 'Screenshot excluded for this note.'
        : 'No canvas frame captured in this environment.';
    }

    if (pinDot && this.includeScreenshot && this.draftPin) {
      pinDot.style.left = `${this.draftPin.xPct}%`;
      pinDot.style.top = `${this.draftPin.yPct}%`;
      pinDot.classList.remove('hidden');
    } else {
      pinDot?.classList.add('hidden');
    }

    if (clearPinBtn) {
      clearPinBtn.disabled = !this.draftPin;
    }
    if (pinReadout) {
      pinReadout.textContent = this.draftPin
        ? `Pinned: x=${this.draftPin.xPct}%, y=${this.draftPin.yPct}%`
        : 'Click image to pin a spot';
    }
  }

  private async saveCurrentNote(): Promise<void> {
    const commentEl = this.host.querySelector<HTMLTextAreaElement>('#fb-comment');
    const comment = commentEl?.value.trim() ?? '';
    if (!comment) {
      commentEl?.focus();
      this.showToast('Write a brief note before saving.');
      return;
    }

    const nowIso = new Date().toISOString();
    const ctx = this.draftContext ?? this.options.getContext();
    const useShot = this.includeScreenshot && this.draftScreenshot;
    const note: FeedbackNoteRecord = {
      id: makeNoteId(),
      sessionId: this.store.getSessionId(),
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
      comment,
      categories: this.draftCategories.size > 0 ? Array.from(this.draftCategories) : ['other'],
      pin: useShot ? this.draftPin : null,
      screenshotBlob: useShot ? this.draftScreenshot!.blob : null,
      screenshotMime: useShot ? this.draftScreenshot!.mime : null,
      screenshotWidth: useShot ? this.draftScreenshot!.width : 0,
      screenshotHeight: useShot ? this.draftScreenshot!.height : 0,
      context: ctx,
    };

    await this.store.saveNote(note);
    if (commentEl) commentEl.value = '';
    this.hideDirtyBar();
    await this.refreshCount();
    this.closeDialog('saved');
    this.showToast(`Saved feedback note #${this.noteCount}`);
  }

  private async refreshCount(): Promise<void> {
    this.noteCount = await this.store.getCount();
    const badge = this.host.querySelector('#fb-pill-badge');
    const tabCount = this.host.querySelector('#fb-tab-count');
    const storagePill = this.host.querySelector('#fb-storage-pill');
    if (badge) badge.textContent = String(this.noteCount);
    if (tabCount) tabCount.textContent = String(this.noteCount);
    if (storagePill) {
      const storageLabel = this.store.getStorageKind() === 'indexeddb' ? 'IndexedDB' : 'LocalStorage';
      storagePill.textContent = `${storageLabel} · ${this.noteCount} note${this.noteCount === 1 ? '' : 's'}`;
    }
  }

  private async probeWorkspaceSaveEndpoint(): Promise<void> {
    try {
      const res = await fetch('/__dev/feedback/status', { method: 'GET' });
      if (res.ok) {
        const data = (await res.json()) as { ok?: boolean };
        this.workspaceSaveAvailable = Boolean(data?.ok);
      }
    } catch {
      this.workspaceSaveAvailable = false;
    }
    this.host
      .querySelector('#fb-export-workspace')
      ?.classList.toggle('hidden', !this.workspaceSaveAvailable);
  }

  private async renderLogList(): Promise<void> {
    const listEl = this.host.querySelector<HTMLElement>('#fb-log-list');
    if (!listEl) return;
    this.revokeLogUrls();

    const notes = await this.store.listNotes();
    await this.refreshCount();

    const hasNotes = notes.length > 0;
    const disableBtns = ['#fb-export-workspace', '#fb-export-zip', '#fb-copy-md', '#fb-clear-session'];
    for (const sel of disableBtns) {
      const b = this.host.querySelector<HTMLButtonElement>(sel);
      if (b) b.disabled = !hasNotes;
    }

    if (!hasNotes) {
      listEl.innerHTML = `
        <div class="fb-empty-log">
          No notes saved in this session yet. Switch to <strong>Capture Note</strong> or press <kbd>F8</kbd> anytime during gameplay.
        </div>
      `;
      return;
    }

    // Display newest first while preserving chronological #1..#N indices
    const indexed = notes.map((n, idx) => ({ note: n, num: idx + 1 })).reverse();
    listEl.innerHTML = indexed
      .map(({ note, num }) => {
        const isEditing = this.editingNoteId === note.id;
        let thumbHtml = '<div class="fb-log-no-shot">No image</div>';
        if (note.screenshotBlob && note.screenshotBlob.size > 0) {
          const url = URL.createObjectURL(note.screenshotBlob);
          this.logObjectUrls.push(url);
          const pinHtml = note.pin
            ? `<span class="fb-pin-dot small" style="left:${note.pin.xPct}%;top:${note.pin.yPct}%;"></span>`
            : '';
          thumbHtml = `<div class="fb-log-thumb-wrap"><img class="fb-log-thumb" src="${url}" alt="Note #${num} screenshot" />${pinHtml}</div>`;
        }

        const catBadges = note.categories
          .map((c) => `<span class="fb-log-cat">${escapeHtml(c.toUpperCase())}</span>`)
          .join('');
        const timeStr = note.createdAtIso.slice(11, 19);
        const knotTag = note.context.dialogue?.knot ? ` · <code>${escapeHtml(note.context.dialogue.knot)}</code>` : '';

        const bodyHtml = isEditing
          ? `
            <textarea class="fb-log-edit-textarea" rows="3">${escapeHtml(note.comment)}</textarea>
            <div class="fb-log-card-actions">
              <button class="fb-btn small primary" data-log-action="save-edit" data-note-id="${escapeHtml(note.id)}" type="button">Save</button>
              <button class="fb-btn small" data-log-action="cancel-edit" data-note-id="${escapeHtml(note.id)}" type="button">Cancel</button>
            </div>
          `
          : `
            <p class="fb-log-comment">${escapeHtml(note.comment)}</p>
            <div class="fb-log-card-actions">
              <button class="fb-btn small" data-log-action="edit" data-note-id="${escapeHtml(note.id)}" type="button">Edit</button>
              <button class="fb-btn small danger" data-log-action="delete" data-note-id="${escapeHtml(note.id)}" type="button">Delete</button>
            </div>
          `;

        return `
          <article class="fb-log-card">
            ${thumbHtml}
            <div class="fb-log-card-main">
              <div class="fb-log-card-head">
                <span class="fb-log-num">#${num}</span>
                <span class="fb-log-summary">${escapeHtml(note.context.screenSummary)}${knotTag}</span>
                <span class="fb-log-time">${escapeHtml(timeStr)}</span>
              </div>
              <div class="fb-log-cats">${catBadges}</div>
              ${bodyHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  private async deleteNote(id: string): Promise<void> {
    await this.store.deleteNote(id);
    if (this.editingNoteId === id) this.editingNoteId = null;
    await this.renderLogList();
  }

  private async saveEditedNote(id: string, nextComment: string): Promise<void> {
    const trimmed = nextComment.trim();
    if (!trimmed) return;
    await this.store.updateNote(id, { comment: trimmed });
    this.editingNoteId = null;
    await this.renderLogList();
  }

  private async clearSession(): Promise<void> {
    await this.store.clearAll();
    this.confirmingClear = false;
    this.editingNoteId = null;
    this.syncClearConfirmUI();
    await this.renderLogList();
    this.setExportBanner('Cleared session log and started a fresh session ID.', 'info');
  }

  private async exportZipDownload(): Promise<void> {
    const notes = await this.store.listNotes();
    if (!notes.length) return;
    const { filename, blob } = await buildFeedbackZip(notes, {
      sessionId: this.store.getSessionId(),
      appVersion: APP_VERSION,
      telemetrySummary: this.options.getTelemetrySummary(),
    });
    platform.exportBlobFile(filename, blob);
    this.setExportBanner(
      `Downloaded ${filename} (${notes.length} note${notes.length === 1 ? '' : 's'} + FEEDBACK.md + screenshots).`,
      'success'
    );
  }

  private async copyMarkdownToClipboard(): Promise<void> {
    const notes = await this.store.listNotes();
    if (!notes.length) return;
    const artifacts = await buildFeedbackArtifacts(notes, {
      sessionId: this.store.getSessionId(),
      appVersion: APP_VERSION,
      telemetrySummary: this.options.getTelemetrySummary(),
    });
    const copied = await copyTextToClipboard(artifacts.markdown);
    this.setExportBanner(
      copied
        ? `Copied FEEDBACK.md (${notes.length} note${notes.length === 1 ? '' : 's'}) to clipboard.`
        : 'Could not access clipboard — use Download .zip instead.',
      copied ? 'success' : 'warn'
    );
  }

  private async exportToWorkspace(): Promise<void> {
    const notes = await this.store.listNotes();
    if (!notes.length) return;
    const artifacts = await buildFeedbackArtifacts(notes, {
      sessionId: this.store.getSessionId(),
      appVersion: APP_VERSION,
      telemetrySummary: this.options.getTelemetrySummary(),
    });
    const encodedShots = await Promise.all(
      artifacts.screenshots.map(async (s) => ({
        filename: s.filename,
        dataUrl: await blobToDataUrl(s.blob),
      }))
    );

    const res = await fetch('/__dev/feedback/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: artifacts.sessionId,
        markdown: artifacts.markdown,
        json: artifacts.jsonText,
        screenshots: encodedShots,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      this.setExportBanner(`Workspace save failed: ${errText}`, 'warn');
      return;
    }
    const result = (await res.json()) as { markdownPath?: string; fileCount?: number };
    const mdPath = result.markdownPath ?? `.feedback-sessions/${artifacts.sessionId}/FEEDBACK.md`;
    const prompt = buildAgentHandoffPrompt(mdPath, notes.length);
    const copied = await copyTextToClipboard(prompt);
    this.setExportBanner(
      `Saved ${result.fileCount ?? notes.length + 2} files to ${mdPath}${copied ? ' — Agent handoff prompt copied to clipboard!' : '.'}`,
      'success'
    );
  }

  private setExportBanner(message: string, tone: 'info' | 'success' | 'warn'): void {
    const banner = this.host.querySelector<HTMLElement>('#fb-export-banner');
    if (!banner) return;
    if (!message) {
      banner.textContent = '';
      banner.classList.add('hidden');
      banner.classList.remove('is-success', 'is-warn');
      return;
    }
    banner.textContent = message;
    banner.classList.remove('hidden', 'is-success', 'is-warn');
    if (tone === 'success') banner.classList.add('is-success');
    if (tone === 'warn') banner.classList.add('is-warn');
  }

  private showToast(message: string): void {
    const toast = this.host.querySelector<HTMLElement>('#fb-toast');
    if (!toast) return;
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    toast.textContent = message;
    toast.classList.remove('hidden');
    this.toastTimer = window.setTimeout(() => {
      toast.classList.add('hidden');
      this.toastTimer = null;
    }, 2400);
  }

  private revokeDraftShotUrl(): void {
    if (this.draftScreenshotUrl) { URL.revokeObjectURL(this.draftScreenshotUrl); this.draftScreenshotUrl = null; }
  }
  private revokeLogUrls(): void {
    for (const url of this.logObjectUrls) URL.revokeObjectURL(url);
    this.logObjectUrls = [];
  }
}
