import '../shared/directorFeedback.css';
import './liveGameTuner.css';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import type { StateStore } from '../../engine/StateStore';
import type { AppShell } from '../../ui/shell/AppShell';
import type { WakeupAnimPhase } from '../../ui/views/WakeupBriefingCanvas';
import {
  loadDirectorLedger,
  upsertAspectFeedback,
  type FeedbackVerdict,
} from '../shared/DirectorFeedbackStore';
import { detectLiveSection, type LiveSectionContext } from './liveGameDetector';
import {
  formatFineTuneValue,
  hasReplayAction,
  LIVE_SCENE_LOOKS,
  LOOK_FIELDS,
  animationField,
  createOriginalTuneConfig,
  fieldOptions,
  loadSceneLooks,
  pickSceneLook,
  primaryLookFields,
  resolveSceneLook,
  saveSceneLooks,
  visibleFineTuneControls,
  visibleLookFields,
  type FineTuneFieldKey,
  type LiveTuneConfig,
  type LookFieldKey,
} from './liveGameLooks';
import {
  buildAreaUrl,
  LIVE_AREAS,
  LiveAreaNavigator,
  parseAreaParam,
  sectionToAreaId,
  type LiveAreaId,
} from './liveAreaNavigator';
import { LiveGameRenderBridge } from './liveGameRenderBridge';
import {
  escapeTuneHtml,
  formatAreaConfigMarkdown,
  renderAreaSwitcherHtml,
  renderFineTuneControlsHtml,
  renderSceneContextHtml,
} from './liveTunePanelView';

const CONCEPT_ID = 'live_playthrough_tuning';
const VIEWS = [['looks', 'Looks'], ['fine', 'Fine-tune'], ['notes', 'Feedback']] as const;
type View = typeof VIEWS[number][0];
const VERDICTS: ReadonlyArray<[FeedbackVerdict, string]> = [
  ['love', 'Love'], ['keep', 'Keep'], ['tweak', 'Tweak'], ['cut', 'Cut'],
];

const AREA_PICK_MATCHERS: Readonly<Record<LiveAreaId, (key: string) => boolean>> = {
  opening: (k) => k === 'opening',
  title: (k) => k === 'title',
  overseer: (k) => k.startsWith('overseer_'),
  sky: (k) => k === 'sky_optics',
  comms: (k) => k === 'sibling_comms',
  dream_dialogue: (k) => k === 'intake' || k.startsWith('dream_dialogue'),
  dream_hub: (k) => k === 'dream_hub',
  cryo: (k) => k === 'hibernation',
};

export class LiveGameTuner {
  private readonly bridge: LiveGameRenderBridge;
  private readonly nav: LiveAreaNavigator | null;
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

  constructor(
    private readonly root: HTMLElement,
    private readonly store: StateStore,
    dream: DreamCanvas,
    ui?: AppShell,
  ) {
    this.bridge = new LiveGameRenderBridge(root, dream);
    this.nav = ui ? new LiveAreaNavigator(ui) : null;

    const initialArea = parseAreaParam(window.location.search);
    if (initialArea && this.nav) {
      this.nav.jumpToArea(initialArea);
    }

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

  private pickedAreas(): Set<LiveAreaId> {
    const keys = Object.keys(this.picks);
    const result = new Set<LiveAreaId>();
    for (const area of LIVE_AREAS) {
      if (keys.some(AREA_PICK_MATCHERS[area.id])) result.add(area.id);
    }
    return result;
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

  private jumpToArea(areaId: LiveAreaId): void {
    if (!this.nav) return;
    this.nav.jumpToArea(areaId);
    window.history.replaceState(null, '', buildAreaUrl(areaId));
    this.open = true;
    this.followScene();
    this.render();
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
    this.bridge.sync(this.ctx, this.cfg);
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
    const parts = visibleLookFields(this.ctx.id, this.cfg).map((key) => {
      const field = LOOK_FIELDS[key];
      const option = field.options.find(({ id }) => id === this.cfg[key]);
      return `${field.label}: ${option?.label ?? this.cfg[key]}`;
    });
    for (const ctrl of visibleFineTuneControls(this.ctx.id, this.cfg)) {
      parts.push(`${ctrl.label}: ${formatFineTuneValue(ctrl, this.cfg[ctrl.key])}`);
    }
    return parts.join(' · ');
  }

  private setLook(cfg: LiveTuneConfig, rerender = true): void {
    this.cfg = cfg;
    if (this.currentLook().id === 'custom') this.custom = cfg;
    this.status = '';
    this.syncPreview();
    if (rerender) this.render();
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
        ${escapeTuneHtml(label)}${this.picks[this.ctx.key] && this.sameLook(cfg, this.pickedLook()) ? '<small>Picked</small>' : ''}
      </button>`).join('')}
    </div>`;
  }

  private renderField(key: LookFieldKey): string {
    const singleField = LIVE_SCENE_LOOKS[this.ctx.id].fields.length === 1;
    const original = createOriginalTuneConfig()[key];
    return `<label class="lt-field"><span>${escapeTuneHtml(LOOK_FIELDS[key].label)}</span>
      <select class="lt-select" data-tune-field="${key}" data-tune-focus="field-${key}">
        ${fieldOptions(key, this.cfg).map(({ id, label }) => `<option value="${id}" ${this.cfg[key] === id ? 'selected' : ''}>
          ${escapeTuneHtml(singleField && id === original ? '0 · Original' : label)}
        </option>`).join('')}
      </select>
    </label>`;
  }

  private renderAnimation(): string {
    const field = animationField(this.ctx.id);
    if (!field) return '';
    return `<div class="lt-animation">
      ${this.renderField(field)}
      <button type="button" class="df-btn" data-tune-replay>Replay</button>
    </div>`;
  }

  private fineFields(): LookFieldKey[] {
    const primary = primaryLookFields(this.ctx.id);
    return visibleLookFields(this.ctx.id, this.cfg).filter((key) => !primary.includes(key));
  }

  private reviewViews(): ReadonlyArray<typeof VIEWS[number]> {
    if (!LIVE_SCENE_LOOKS[this.ctx.id].fields.length) return [VIEWS[2]];
    const hasFine = this.fineFields().length > 0 || visibleFineTuneControls(this.ctx.id, this.cfg).length > 0;
    if (!hasFine) return [VIEWS[0], VIEWS[2]];
    return VIEWS;
  }

  private renderLookControls(): string {
    const animation = animationField(this.ctx.id);
    const fields = primaryLookFields(this.ctx.id).map((field) =>
      field === animation ? this.renderAnimation() : this.renderField(field),
    ).join('');
    const replayBtn = !animation && hasReplayAction(this.ctx.id, this.cfg)
      ? '<button type="button" class="df-btn" data-tune-replay>Replay transition</button>'
      : '';
    const inlineFine = this.fineFields().length === 0
      ? renderFineTuneControlsHtml(visibleFineTuneControls(this.ctx.id, this.cfg), this.cfg)
      : '';
    if (this.ctx.id === 'opening') {
      return fields + inlineFine + '<p class="lt-feedback-look">Play as usual. These controls follow the scene.</p>';
    }
    return fields + replayBtn + (LIVE_SCENE_LOOKS[this.ctx.id].fields.length > 1 ? this.renderLooks() : '') + inlineFine;
  }

  private renderFields(): string {
    const look = this.currentLook();
    const label = look.id === 'custom' && this.customBase ? 'Custom from ' + this.customBase : look.label;
    const selects = this.fineFields().map((key) => this.renderField(key)).join('');
    const fineControls = renderFineTuneControlsHtml(visibleFineTuneControls(this.ctx.id, this.cfg), this.cfg);
    return `<p class="lt-feedback-look">${escapeTuneHtml(label)}</p>${selects}${fineControls}`;
  }

  private feedbackKey(): string {
    const look = this.currentLook();
    const variant = this.ctx.id === 'opening' && this.cfg.openingAnimation !== 'original' && look.id !== 'custom'
      ? this.cfg.openingAnimation : look.id === 'custom'
      ? visibleLookFields(this.ctx.id, this.cfg).map((key) => this.cfg[key]).join('.')
      : look.id;
    return `${this.ctx.key}_look_${variant}`;
  }

  private currentNote(): string {
    return loadDirectorLedger().aspectNotes[`${CONCEPT_ID}::${this.feedbackKey()}`]?.note ?? '';
  }

  private renderFeedback(): string {
    const look = this.currentLook();
    const saved = loadDirectorLedger().aspectNotes[`${CONCEPT_ID}::${this.feedbackKey()}`];
    return `<p class="lt-feedback-look">Feedback on <strong>${escapeTuneHtml(look.label)}</strong></p>
      <div class="df-verdicts" role="group" aria-label="Rate this look">
        ${VERDICTS.map(([id, label]) => `<button type="button" class="df-btn" data-v="${id}"
          data-tune-verdict="${id}" data-tune-focus="verdict-${id}" aria-pressed="${saved?.verdict === id}">${label}</button>`).join('')}
      </div>
      <textarea class="df-textarea" data-tune-note aria-label="Note on this look"
        placeholder="What works? What would you change?">${escapeTuneHtml(saved?.note ?? '')}</textarea>
      <button type="button" class="df-btn" data-tune-copy data-tune-focus="copy">Copy all picks &amp; notes</button>`;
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
    if (!views.some(([id]) => id === this.view)) this.view = views[0][0];

    const areaId = sectionToAreaId(this.ctx.id);
    const usesSingleSelector = this.ctx.id === 'opening' || LIVE_SCENE_LOOKS[this.ctx.id].fields.length === 1;
    const picked = usesSingleSelector && this.picks[this.ctx.key] && this.sameLook(this.cfg, this.pickedLook());
    const status = this.status || (picked ? 'Saved for this scene' : '');
    const walking = this.ctx.id === 'dream_hub' && this.cfg.dreamBiome !== 'original_2d';
    const state = this.store.getState();
    const activePhase = this.root.querySelector<HTMLElement>('[data-wakeup-phase]')?.dataset.wakeupPhase ?? 'anim_transfer';
    const activePersona = this.ctx.id === 'intake' ? 'phantom_upload_witness' : state.activeDreamPersonaId || 'phantom_spouse';
    const activePruned = state.prunedPersonas.includes(activePersona);

    this.panel.innerHTML = `
      <header class="lt-head">
        <div>
          <div class="lt-head-eyebrow">Area Tuner</div>
          <h2 class="lt-head-title" id="live-tune-scene">${escapeTuneHtml(this.ctx.label)}</h2>
        </div>
        <button type="button" class="df-btn" data-tune-close data-tune-focus="close">${walking ? 'Back to rooms' : 'Hide'}</button>
      </header>
      ${this.nav ? renderAreaSwitcherHtml({ activeAreaId: areaId, pickedAreas: this.pickedAreas() }) : ''}
      ${this.nav ? renderSceneContextHtml({
        areaId,
        ctx: this.ctx,
        activeBriefingPhase: activePhase,
        activeShift: state.shift,
        activePersonaId: activePersona,
        activePruned,
      }) : ''}
      <nav class="lt-nav" aria-label="Scene tuning">
        ${views.map(([id, label]) => `<button type="button" class="df-btn" data-tune-view="${id}"
          data-tune-focus="view-${id}" aria-pressed="${this.view === id}">${label}</button>`).join('')}
      </nav>
      <div class="lt-body">
        ${this.view === 'looks' ? this.renderLookControls() : this.view === 'fine' ? this.renderFields() : this.renderFeedback()}
      </div>
      <footer class="lt-foot">
        ${views.length > 1 ? '<button type="button" class="df-btn is-primary" data-tune-pick data-tune-focus="pick">Pick this look</button>' : ''}
        <button type="button" class="df-btn" data-tune-copy-area data-tune-focus="copy-area">Copy Config</button>
        <span class="lt-status" role="status">${escapeTuneHtml(status)}</span>
      </footer>`;

    this.bindPanelEvents(areaId, activePersona, activePruned);
    if (this.view === 'notes') this.bindNotes();
    if (focusKey) this.panel.querySelector<HTMLElement>(`[data-tune-focus="${focusKey}"]`)?.focus({ preventScroll: true });
  }

  private bindPanelEvents(areaId: LiveAreaId | null, activePersona: string, activePruned: boolean): void {
    this.panel.querySelector<HTMLButtonElement>('[data-tune-close]')!.onclick = () => this.setOpen(false, true);
    this.panel.querySelector<HTMLButtonElement>('[data-tune-pick]')?.addEventListener('click', () => this.pickCurrentLook());
    this.panel.querySelector<HTMLButtonElement>('[data-tune-copy-area]')?.addEventListener('click', () => void this.copyAreaConfig());
    this.panel.querySelector<HTMLButtonElement>('[data-tune-replay]')?.addEventListener('click', () => this.bridge.replayAnimation(this.ctx, this.cfg));

    this.panel.querySelector<HTMLSelectElement>('[data-tune-area]')?.addEventListener('change', (e) => {
      this.jumpToArea((e.currentTarget as HTMLSelectElement).value as LiveAreaId);
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-area-step]').forEach((btn) => {
      btn.onclick = () => {
        const idx = LIVE_AREAS.findIndex((a) => a.id === (areaId ?? 'opening'));
        const delta = Number(btn.dataset.tuneAreaStep ?? '0');
        const nextIdx = (idx + delta + LIVE_AREAS.length) % LIVE_AREAS.length;
        this.jumpToArea(LIVE_AREAS[nextIdx].id);
      };
    });

    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-phase]').forEach((btn) => {
      btn.onclick = () => {
        this.nav?.setBriefingPhase(btn.dataset.tunePhase as WakeupAnimPhase);
        this.followScene();
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-shift]').forEach((btn) => {
      btn.onclick = () => {
        this.nav?.setShift(Number(btn.dataset.tuneShift ?? '1'));
        this.followScene();
        this.render();
      };
    });
    this.panel.querySelector<HTMLSelectElement>('[data-tune-persona]')?.addEventListener('change', (e) => {
      this.nav?.setDreamPersona((e.currentTarget as HTMLSelectElement).value, activePruned);
      this.followScene();
    });
    this.panel.querySelector<HTMLButtonElement>('[data-tune-pruned]')?.addEventListener('click', () => {
      this.nav?.setDreamPersona(activePersona, !activePruned);
      this.followScene();
      this.render();
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-transition]').forEach((btn) => {
      btn.onclick = () => {
        const trId = btn.dataset.tuneTransition as LiveTuneConfig['cryoTransition'];
        if (trId !== 'original') this.bridge.playTransition(trId);
      };
    });

    const warmthInput = this.panel.querySelector<HTMLInputElement>('[data-tune-warmth]');
    const warmthOut = this.panel.querySelector<HTMLOutputElement>('[data-tune-warmth-out]');
    warmthInput?.addEventListener('input', () => {
      const val = Number(warmthInput.value);
      this.nav?.setWarmth(val);
      this.ctx = { ...this.ctx, warmthPct: val };
      if (warmthOut) warmthOut.textContent = `${val}%`;
      this.syncPreview();
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-warmth-chip]').forEach((btn) => {
      btn.onclick = () => {
        const val = Number(btn.dataset.tuneWarmthChip ?? '84');
        this.nav?.setWarmth(val);
        this.ctx = { ...this.ctx, warmthPct: val };
        this.syncPreview();
        this.render();
      };
    });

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
        const key = select.dataset.tuneField as LookFieldKey;
        const option = fieldOptions(key, this.cfg).find(({ id }) => String(id) === select.value);
        if (!option) return;
        const before = this.currentLook();
        if (before.id !== 'custom') this.customBase = before.label;
        this.setLook(resolveSceneLook(this.ctx.id, { ...this.cfg, [key]: option.id }));
      };
    });

    this.panel.querySelectorAll<HTMLInputElement>('[data-tune-fine]').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.dataset.tuneFine as FineTuneFieldKey;
        const next = resolveSceneLook(this.ctx.id, { ...this.cfg, [key]: Number(input.value) });
        const spec = visibleFineTuneControls(this.ctx.id, next).find((c) => c.key === key);
        const out = this.panel.querySelector<HTMLOutputElement>(`[data-tune-fine-out="${key}"]`);
        if (spec && out) out.textContent = formatFineTuneValue(spec, next[key]);
        this.setLook(next, false);
      });
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-toggle]').forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.tuneToggle as 'dreamSplitCompare' | 'dreamAutoGlide';
        this.setLook(resolveSceneLook(this.ctx.id, { ...this.cfg, [key]: !this.cfg[key] }));
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-align]').forEach((btn) => {
      btn.onclick = () => {
        const align = btn.dataset.tuneAlign as LiveTuneConfig['cosmicAlign'];
        this.setLook(resolveSceneLook(this.ctx.id, { ...this.cfg, cosmicAlign: align }));
      };
    });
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

  private async copyText(markdown: string, okMsg: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(markdown);
      this.status = okMsg;
      this.render();
    } catch {
      const field = document.createElement('textarea');
      field.className = 'df-textarea';
      field.readOnly = true;
      field.setAttribute('aria-label', 'Config text');
      field.value = markdown;
      this.panel.querySelector('.lt-body')?.append(field);
      field.select();
      this.status = 'Select and copy below';
      const statusEl = this.panel.querySelector('.lt-status');
      if (statusEl) statusEl.textContent = this.status;
    }
  }

  private async copyAreaConfig(): Promise<void> {
    const areaId = sectionToAreaId(this.ctx.id);
    const area = LIVE_AREAS.find((a) => a.id === areaId);
    const markdown = formatAreaConfigMarkdown(area, this.ctx, this.currentLook().label, this.cfg, this.currentNote());
    await this.copyText(markdown, 'Config copied!');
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
    await this.copyText(lines.join('\n'), 'Review copied');
  }

  dispose(): void {
    window.clearInterval(this.timer);
    window.removeEventListener('keydown', this.handleShortcut);
    this.bridge.dispose();
    this.trigger.remove();
    this.panel.remove();
  }
}

export function mountLiveGameTuner(
  root: HTMLElement,
  store: StateStore,
  dream: DreamCanvas,
  ui?: AppShell,
): LiveGameTuner {
  return new LiveGameTuner(root, store, dream, ui);
}
