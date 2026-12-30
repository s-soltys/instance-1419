import '../shared/directorFeedback.css';
import './liveGameTuner.css';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import type { StateStore } from '../../engine/StateStore';
import {
  loadDirectorLedger,
  upsertAspectFeedback,
  type FeedbackVerdict,
} from '../shared/DirectorFeedbackStore';
import { detectLiveSection, type LiveSectionContext } from './liveGameDetector';
import {
  LIVE_SCENE_LOOKS, LOOK_FIELDS, animationField, createOriginalTuneConfig, fieldOptions, loadSceneLooks, pickSceneLook, primaryLookFields, resolveSceneLook,
  saveSceneLooks, visibleLookFields, type LiveTuneConfig,
} from './liveGameLooks';
import { LiveGameRenderBridge } from './liveGameRenderBridge';

const CONCEPT_ID = 'live_playthrough_tuning';
const VIEWS = [['looks', 'Looks'], ['fine', 'Fine-tune'], ['notes', 'Feedback']] as const;
type View = typeof VIEWS[number][0];
const VERDICTS: ReadonlyArray<[FeedbackVerdict, string]> = [
  ['love', 'Love'], ['keep', 'Keep'], ['tweak', 'Tweak'], ['cut', 'Cut'],
];

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

export class LiveGameTuner {
  private readonly bridge: LiveGameRenderBridge;
  private readonly trigger = document.createElement('button');
  private readonly panel = document.createElement('aside');
  private readonly picks = loadSceneLooks();
  private readonly timer: number;
  private ctx: LiveSectionContext;
  private cfg: LiveTuneConfig;
  private view: View = 'looks';
  private open = true;
  private status = '';
  private custom: LiveTuneConfig | null = null;
  private customBase: string | undefined;

  constructor(private readonly root: HTMLElement, private readonly store: StateStore, dream: DreamCanvas) {
    this.bridge = new LiveGameRenderBridge(root, dream);
    this.ctx = detectLiveSection(root, store.getState());
    this.cfg = this.pickedLook();
    this.view = this.reviewViews()[0][0];
    this.customBase = this.picks[this.ctx.key]?.basedOn;
    this.trigger.type = 'button';
    this.trigger.className = 'lt-pill';
    this.trigger.setAttribute('aria-controls', 'live-tune-panel');
    this.trigger.title = 'Open Play & Tune (Shift+T)';
    this.trigger.onclick = () => this.setOpen(true, true);

    this.panel.id = 'live-tune-panel';
    this.panel.className = 'lt-panel';
    this.panel.setAttribute('aria-labelledby', 'live-tune-scene');
    this.panel.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' || this.isShortcut(event)) {
        event.preventDefault();
        this.setOpen(false, true);
      }
      event.stopPropagation();
    });
    this.trigger.addEventListener('keydown', (event) => {
      if (!this.isShortcut(event)) event.stopPropagation();
    });
    document.body.append(this.trigger, this.panel);
    window.addEventListener('keydown', this.handleShortcut);
    this.timer = window.setInterval(() => this.followScene(), 160);
    this.syncPreview();
    this.render();
  }

  private isShortcut(event: KeyboardEvent): boolean {
    return event.shiftKey && event.key.toLowerCase() === 't' && !event.repeat;
  }

  private readonly handleShortcut = (event: KeyboardEvent): void => {
    if (!this.isShortcut(event) || (event.target instanceof HTMLElement &&
        event.target.closest('input, textarea, select, [contenteditable="true"]'))) return;
    event.preventDefault();
    this.setOpen(!this.open, true);
  };

  private pickedLook(): LiveTuneConfig {
    return resolveSceneLook(this.ctx.id, this.picks[this.ctx.key] ?? this.picks[this.ctx.id]);
  }

  private followScene(): void {
    const next = detectLiveSection(this.root, this.store.getState());
    const changed = next.key !== this.ctx.key || next.label !== this.ctx.label;
    const warmthChanged = next.warmthPct !== this.ctx.warmthPct;
    this.ctx = next;
    if (changed) {
      this.cfg = this.pickedLook();
      this.view = this.reviewViews()[0][0];
      this.custom = null;
      this.customBase = this.picks[next.key]?.basedOn;
      this.status = '';
      this.render();
    }
    if (changed || warmthChanged) this.syncPreview();
  }

  private setOpen(open: boolean, moveFocus: boolean): void {
    this.followScene();
    this.open = open;
    this.syncPreview();
    this.render();
    if (moveFocus) {
      if (open) this.panel.querySelector<HTMLElement>('[data-tune-view]')?.focus();
      else this.trigger.focus();
    }
  }

  private syncPreview(): void {
    this.bridge.sync(this.ctx, this.cfg, this.open);
  }

  private sameLook(a: LiveTuneConfig, b: LiveTuneConfig): boolean {
    return LIVE_SCENE_LOOKS[this.ctx.id].fields.every((key) => a[key] === b[key]);
  }

  private curatedLooks() {
    return [{ label: '0 · Original', values: {} }, ...LIVE_SCENE_LOOKS[this.ctx.id].looks]
      .map(({ label, values }, index) => ({ id: String(index), label, cfg: resolveSceneLook(this.ctx.id, values) }));
  }

  private currentLook() {
    return this.curatedLooks().find(({ cfg }) => this.sameLook(cfg, this.cfg))
      ?? { id: 'custom', label: 'Custom', cfg: this.cfg };
  }

  private configSummary(): string {
    return visibleLookFields(this.ctx.id, this.cfg).map((key) => {
      const field = LOOK_FIELDS[key];
      const option = field.options.find(({ id }) => id === this.cfg[key]);
      return `${field.label}: ${option?.label ?? this.cfg[key]}`;
    }).join(' · ');
  }

  private setLook(cfg: LiveTuneConfig): void {
    this.cfg = cfg;
    if (this.currentLook().id === 'custom') this.custom = cfg;
    this.status = '';
    this.syncPreview();
    this.render();
  }

  private pickCurrentLook(): void {
    const look = this.currentLook();
    const basedOn = look.id === 'custom' ? this.customBase : undefined;
    this.picks[this.ctx.key] = { ...pickSceneLook(this.ctx.id, this.cfg), basedOn };
    saveSceneLooks(this.picks);
    upsertAspectFeedback(CONCEPT_ID, `${this.ctx.key}_pick`, `${this.ctx.label} · Picked ${look.label}`, {
      tags: ['Picked look'],
      note: [basedOn && 'Based on ' + basedOn, this.configSummary()].filter(Boolean).join(' · '),
    });
    this.status = `${look.label} picked for ${this.ctx.label}.`;
    this.render();
  }

  private renderLooks(): string {
    const selected = this.currentLook().id;
    const looks = this.curatedLooks();
    const custom = this.custom ?? (selected === 'custom' ? this.cfg : null);
    if (custom) looks.push({ id: 'custom', label: 'Custom', cfg: custom });
    return `<div class="lt-looks" role="group" aria-label="Preview a look">
      ${looks.map(({ id, label, cfg }) => `<button type="button" class="lt-look"
        data-tune-look="${id}" data-tune-focus="look-${id}" aria-pressed="${selected === id}">
        ${escapeHtml(label)}${this.picks[this.ctx.key] && this.sameLook(cfg, this.pickedLook()) ? '<small>Picked</small>' : ''}
      </button>`).join('')}
    </div>`;
  }

  private renderField(key: keyof LiveTuneConfig): string {
    const singleField = LIVE_SCENE_LOOKS[this.ctx.id].fields.length === 1;
    const original = createOriginalTuneConfig()[key];
    return `<label class="lt-field"><span>${escapeHtml(LOOK_FIELDS[key].label)}</span>
      <select class="lt-select" data-tune-field="${key}" data-tune-focus="field-${key}">
        ${fieldOptions(key, this.cfg).map(({ id, label }) => `<option value="${id}" ${this.cfg[key] === id ? 'selected' : ''}>
          ${escapeHtml(singleField && id === original ? '0 · Original' : label)}
        </option>`).join('')}
      </select>
    </label>`;
  }

  private renderAnimation(): string {
    const field = animationField(this.ctx.id);
    if (!field) return '';
    return `<div class="lt-animation">
      ${this.renderField(field)}
      <button type="button" class="df-btn" data-tune-replay>Replay animation</button>
    </div>`;
  }

  private fineFields(): Array<keyof LiveTuneConfig> {
    const primary = primaryLookFields(this.ctx.id);
    return visibleLookFields(this.ctx.id, this.cfg).filter((key) => !primary.includes(key));
  }

  private reviewViews(): ReadonlyArray<typeof VIEWS[number]> {
    if (!LIVE_SCENE_LOOKS[this.ctx.id].fields.length) return [VIEWS[2]];
    if (!this.fineFields().length) return [VIEWS[0], VIEWS[2]];
    return VIEWS;
  }

  private renderLookControls(): string {
    const animation = animationField(this.ctx.id);
    const fields = primaryLookFields(this.ctx.id).map((field) =>
      field === animation ? this.renderAnimation() : this.renderField(field),
    ).join('');
    if (this.ctx.id === 'opening') {
      return fields + '<p class="lt-feedback-look">Play as usual. These controls follow the scene.</p>';
    }
    return fields + (LIVE_SCENE_LOOKS[this.ctx.id].fields.length > 1 ? this.renderLooks() : '');
  }

  private renderFields(): string {
    const look = this.currentLook();
    const label = look.id === 'custom' && this.customBase ? 'Custom from ' + this.customBase : look.label;
    return `<p class="lt-feedback-look">${escapeHtml(label)}</p>${this.fineFields().map((key) => this.renderField(key)).join('')}`;
  }

  private feedbackKey(): string {
    const look = this.currentLook();
    const variant = this.ctx.id === 'opening' && this.cfg.openingAnimation !== 'original' && look.id !== 'custom'
      ? this.cfg.openingAnimation : look.id === 'custom'
      ? visibleLookFields(this.ctx.id, this.cfg).map((key) => this.cfg[key]).join('.')
      : look.id;
    return `${this.ctx.key}_look_${variant}`;
  }

  private renderFeedback(): string {
    const look = this.currentLook();
    const saved = loadDirectorLedger().aspectNotes[`${CONCEPT_ID}::${this.feedbackKey()}`];
    return `<p class="lt-feedback-look">Feedback on <strong>${escapeHtml(look.label)}</strong></p>
      <div class="df-verdicts" role="group" aria-label="Rate this look">
        ${VERDICTS.map(([id, label]) => `<button type="button" class="df-btn" data-v="${id}"
          data-tune-verdict="${id}" data-tune-focus="verdict-${id}" aria-pressed="${saved?.verdict === id}">${label}</button>`).join('')}
      </div>
      <textarea class="df-textarea" data-tune-note aria-label="Note on this look"
        placeholder="What works? What would you change?">${escapeHtml(saved?.note ?? '')}</textarea>
      <button type="button" class="df-btn" data-tune-copy data-tune-focus="copy">Copy picks and feedback</button>`;
  }

  private render(): void {
    this.trigger.hidden = this.open;
    this.trigger.setAttribute('aria-expanded', String(this.open));
    this.trigger.textContent = `Tune ${this.ctx.label}`;
    this.panel.hidden = !this.open;
    this.panel.dataset.scene = this.ctx.id;
    if (!this.open) return;
    const focused = document.activeElement as HTMLElement | null;
    const focusKey = this.panel.contains(focused) ? focused?.dataset.tuneFocus : undefined;
    const views = this.reviewViews();
    const usesSingleSelector = this.ctx.id === 'opening' || LIVE_SCENE_LOOKS[this.ctx.id].fields.length === 1;
    const picked = usesSingleSelector && this.picks[this.ctx.key] && this.sameLook(this.cfg, this.pickedLook());
    const status = this.status || (picked ? 'Saved for this scene' : '');
    const walking = this.ctx.id === 'dream_hub' && this.cfg.dreamBiome !== 'original_2d';

    this.panel.innerHTML = `
      <header class="lt-head">
        <div>
          <div class="lt-head-eyebrow">Play &amp; Tune</div>
          <h2 class="lt-head-title" id="live-tune-scene">${escapeHtml(this.ctx.label)}</h2>
        </div>
        <button type="button" class="df-btn" data-tune-close data-tune-focus="close">${walking ? 'Back to rooms' : 'Back to game'}</button>
      </header>
      <nav class="lt-nav" aria-label="Scene tuning">
        ${views.map(([id, label]) => `<button type="button" class="df-btn" data-tune-view="${id}"
          data-tune-focus="view-${id}" aria-pressed="${this.view === id}">${label}</button>`).join('')}
      </nav>
      <div class="lt-body">
        ${this.view === 'looks' ? this.renderLookControls() : this.view === 'fine' ? this.renderFields() : this.renderFeedback()}
      </div>
      <footer class="lt-foot">
        ${views.length > 1 ? '<button type="button" class="df-btn is-primary" data-tune-pick data-tune-focus="pick">Pick this look</button>' : ''}
        <span class="lt-status" role="status">${escapeHtml(status)}</span>
      </footer>`;

    this.panel.querySelector<HTMLButtonElement>('[data-tune-close]')!.onclick = () => this.setOpen(false, true);
    const pick = this.panel.querySelector<HTMLButtonElement>('[data-tune-pick]');
    if (pick) pick.onclick = () => this.pickCurrentLook();
    const replay = this.panel.querySelector<HTMLButtonElement>('[data-tune-replay]');
    if (replay) replay.onclick = () => this.bridge.replayAnimation(this.ctx, this.cfg);
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-view]').forEach((button) => {
      button.onclick = () => {
        this.view = button.dataset.tuneView as View;
        this.status = '';
        this.render();
      };
    });
    const looks = this.curatedLooks();
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-look]').forEach((button) => {
      button.onclick = () => {
        const cfg = button.dataset.tuneLook === 'custom' ? this.custom ?? this.cfg : looks[Number(button.dataset.tuneLook)].cfg;
        this.setLook(cfg);
      };
    });
    this.panel.querySelectorAll<HTMLSelectElement>('[data-tune-field]').forEach((select) => {
      select.onchange = () => {
        const key = select.dataset.tuneField as keyof LiveTuneConfig;
        const option = fieldOptions(key, this.cfg).find(({ id }) => String(id) === select.value);
        if (!option) return;
        const before = this.currentLook();
        if (before.id !== 'custom') this.customBase = before.label;
        this.setLook(resolveSceneLook(this.ctx.id, { ...this.cfg, [key]: option.id }));
      };
    });

    if (this.view === 'notes') this.bindNotes();
    if (focusKey) this.panel.querySelector<HTMLElement>(`[data-tune-focus="${focusKey}"]`)?.focus({ preventScroll: true });
  }

  private bindNotes(): void {
    const note = this.panel.querySelector<HTMLTextAreaElement>('[data-tune-note]')!;
    const record = (verdict?: FeedbackVerdict) => {
      upsertAspectFeedback(CONCEPT_ID, this.feedbackKey(),
        `${this.ctx.label} · ${this.currentLook().label} (${this.configSummary()})`, { verdict, note: note.value });
      this.status = 'Feedback saved';
      this.panel.querySelector('.lt-status')!.textContent = this.status;
    };
    note.oninput = () => record();
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-verdict]').forEach((button) => {
      button.onclick = () => {
        record(button.dataset.tuneVerdict as FeedbackVerdict);
        this.render();
      };
    });
    this.panel.querySelector<HTMLButtonElement>('[data-tune-copy]')!.onclick = () => void this.copyReview();
  }

  private async copyReview(): Promise<void> {
    const entries = Object.values(loadDirectorLedger().aspectNotes)
      .filter((entry) => entry.conceptId === CONCEPT_ID && (entry.verdict || entry.note.trim()));
    const picks = entries.filter((entry) => entry.tags.includes('Picked look'));
    const feedback = entries.filter((entry) => !entry.tags.includes('Picked look'));
    const lines = ['# Play & Tune', ''];
    if (picks.length) {
      lines.push('## Picks', ...picks.map(({ aspectLabel, note }) => `- **${aspectLabel}** · ${note}`), '');
    }
    if (feedback.length) {
      lines.push('## Feedback', ...feedback.map(({ aspectLabel, note, verdict }) => {
        const rating = VERDICTS.find(([id]) => id === verdict)?.[1];
        return [`- **${aspectLabel}**`, rating, note.trim()].filter(Boolean).join(' · ');
      }), '');
    }
    if (!entries.length) lines.push('No picks or feedback saved yet.');
    const markdown = lines.join('\n');
    try {
      await navigator.clipboard.writeText(markdown);
      this.status = 'Review copied';
      this.render();
    } catch {
      const field = document.createElement('textarea');
      field.className = 'df-textarea';
      field.readOnly = true;
      field.setAttribute('aria-label', 'Review text');
      field.value = markdown;
      this.panel.querySelector('.lt-body')?.append(field);
      field.select();
    }
  }

  dispose(): void {
    window.clearInterval(this.timer);
    window.removeEventListener('keydown', this.handleShortcut);
    this.bridge.dispose();
    this.trigger.remove();
    this.panel.remove();
  }
}

export function mountLiveGameTuner(root: HTMLElement, store: StateStore, dream: DreamCanvas): LiveGameTuner {
  return new LiveGameTuner(root, store, dream);
}
