import '../shared/directorFeedback.css';
import './liveGameTuner.css';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import type { StateStore } from '../../engine/StateStore';
import type { AppShell } from '../../ui/shell/AppShell';
import type { WakeupAnimPhase } from '../../ui/views/WakeupBriefingCanvas';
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
  type SavedScenePick,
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
import { findOverseerProposal, proposalsForPhase } from './overseerProposals';
import {
  escapeTuneHtml,
  formatAreaConfigMarkdown,
  formatBatchConfigMarkdown,
  renderAreaSwitcherHtml,
  renderBatchViewHtml,
  renderFineTuneControlsHtml,
  renderSceneContextHtml,
  renderSceneNoteBoxHtml,
  type BatchItemSummary,
} from './liveTunePanelView';

const VIEWS = [['looks', 'Looks'], ['fine', 'Fine-tune'], ['batch', 'Batch']] as const;
type View = typeof VIEWS[number][0];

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

function keyToAreaId(key: string): LiveAreaId | null {
  for (const area of LIVE_AREAS) {
    if (AREA_PICK_MATCHERS[area.id](key)) return area.id;
  }
  return null;
}

export class LiveGameTuner {
  private readonly bridge: LiveGameRenderBridge;
  private readonly nav: LiveAreaNavigator | null;
  private readonly trigger = document.createElement('button');
  private readonly panel = document.createElement('aside');
  private readonly picks = loadSceneLooks();
  private readonly batchSelected = new Set<string>();
  private readonly timer: number;
  private ctx: LiveSectionContext;
  private cfg: LiveTuneConfig;
  private view: View = 'looks';
  private open = true;
  private status = '';
  private custom: LiveTuneConfig | null = null;
  private customBase: string | undefined;
  private returnedFromAperture = false;

  constructor(
    private readonly root: HTMLElement,
    private readonly store: StateStore,
    dream: DreamCanvas,
    ui?: AppShell,
  ) {
    this.bridge = new LiveGameRenderBridge(root, dream, ui?.parts.r.optics);
    this.nav = ui ? new LiveAreaNavigator(ui) : null;

    for (const [k, pick] of Object.entries(this.picks)) {
      if (!pick.logged) this.batchSelected.add(k);
    }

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
    return resolveSceneLook(this.ctx.id, this.picks[this.ctx.key] ?? this.picks[this.ctx.id], this.ctx.briefingPhase);
  }

  private pickedAreas(): Set<LiveAreaId> {
    const keys = Object.keys(this.picks);
    const result = new Set<LiveAreaId>();
    for (const area of LIVE_AREAS) {
      if (keys.some(AREA_PICK_MATCHERS[area.id])) result.add(area.id);
    }
    return result;
  }

  private unloggedCount(): number {
    return Object.values(this.picks).filter((pick) => !pick.logged).length;
  }

  private updateBatchTabLabel(): void {
    const btn = this.panel.querySelector<HTMLButtonElement>('[data-tune-view="batch"]');
    if (!btn) return;
    const n = this.unloggedCount();
    btn.textContent = n > 0 ? `Batch (${n})` : 'Batch';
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
    if (this.ctx.id === 'overseer_briefing') {
      return proposalsForPhase(this.ctx.briefingPhase).map((p, index) => ({
        id: String(index),
        label: p.label,
        cfg: resolveSceneLook(this.ctx.id, { overseerProposal: p.id }, this.ctx.briefingPhase),
      }));
    }
    return [{ label: '0 · Original', values: {} }, ...LIVE_SCENE_LOOKS[this.ctx.id].looks]
      .map(({ label, values }, index) => ({ id: String(index), label, cfg: resolveSceneLook(this.ctx.id, values, this.ctx.briefingPhase) }));
  }

  private currentLook() {
    return this.curatedLooks().find(({ cfg }) => this.sameLook(cfg, this.cfg))
      ?? { id: 'custom', label: 'Custom', cfg: this.cfg };
  }

  private setLook(cfg: LiveTuneConfig, rerender = true): void {
    this.cfg = cfg;
    if (this.currentLook().id === 'custom') this.custom = cfg;
    this.status = '';
    this.syncPreview();
    if (rerender) this.render();
  }

  private buildSavedPick(noteOverride?: string): SavedScenePick {
    const look = this.currentLook();
    const existing = this.picks[this.ctx.key];
    const basedOn = look.id === 'custom' ? this.customBase ?? existing?.basedOn : undefined;
    const note = noteOverride !== undefined ? noteOverride : (existing?.note ?? '');
    return {
      ...pickSceneLook(this.ctx.id, this.cfg),
      basedOn,
      lookLabel: look.label,
      sceneLabel: this.ctx.label,
      sectionId: this.ctx.id,
      warmthPct: this.ctx.warmthPct,
      note,
      logged: false,
      updatedAt: new Date().toISOString(),
    };
  }

  private pickCurrentLook(): void {
    const look = this.currentLook();
    this.picks[this.ctx.key] = this.buildSavedPick();
    this.batchSelected.add(this.ctx.key);
    saveSceneLooks(this.picks);
    this.status = `${look.label} saved to Batch.`;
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
        ${escapeTuneHtml(label)}${this.picks[this.ctx.key] && this.sameLook(cfg, this.pickedLook()) ? '<small>Saved</small>' : ''}
      </button>`).join('')}
    </div>`;
  }

  private renderField(key: LookFieldKey): string {
    const singleField = LIVE_SCENE_LOOKS[this.ctx.id].fields.length === 1;
    const original = createOriginalTuneConfig()[key];
    return `<label class="lt-field"><span>${escapeTuneHtml(LOOK_FIELDS[key].label)}</span>
      <select class="lt-select" data-tune-field="${key}" data-tune-focus="field-${key}">
        ${fieldOptions(key, this.cfg, this.ctx.briefingPhase).map(({ id, label }) => `<option value="${id}" ${this.cfg[key] === id ? 'selected' : ''}>
          ${escapeTuneHtml(singleField && id === original && key !== 'titleStyle' && key !== 'overseerProposal' ? '0 · Original' : label)}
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
    if (this.ctx.id === 'opening') return [VIEWS[0], VIEWS[2]];
    if (!LIVE_SCENE_LOOKS[this.ctx.id].fields.length) return [VIEWS[2]];
    const hasFine = this.fineFields().length > 0 || visibleFineTuneControls(this.ctx.id, this.cfg).length > 0;
    if (!hasFine) return [VIEWS[0], VIEWS[2]];
    return VIEWS;
  }

  private renderLookControls(): string {
    if (this.ctx.id === 'opening') {
      return '<p class="lt-feedback-look">Locked to <strong>0 · Original</strong> (approved). Add a note below only if you want to reopen it.</p>';
    }
    const animation = animationField(this.ctx.id);
    const fields = primaryLookFields(this.ctx.id).map((field) =>
      field === animation ? this.renderAnimation() : this.renderField(field),
    ).join('');
    const replayLabel =
      this.ctx.id === 'overseer_briefing' && this.ctx.briefingPhase === 'anim_aperture'
        ? '▶ Preview Transition → Title'
        : this.ctx.id === 'overseer_briefing' && this.ctx.briefingPhase === 'anim_epochs'
          ? '▶ Replay Count (0 → 41,802)'
          : 'Replay transition';
    const replayBtn = !animation && hasReplayAction(this.ctx.id, this.cfg, this.ctx.briefingPhase)
      ? `<button type="button" class="df-btn" data-tune-replay>${replayLabel}</button>`
      : '';
    const backBtn = this.ctx.id === 'title' && this.returnedFromAperture
      ? '<button type="button" class="df-btn" data-tune-back-aperture>↺ Return to 05 Aperture</button>'
      : '';
    const showList = LIVE_SCENE_LOOKS[this.ctx.id].fields.length > 1 || this.ctx.id === 'overseer_briefing';
    const propDesc = this.ctx.id === 'overseer_briefing'
      ? `<p class="lt-proposal-desc">${escapeTuneHtml(findOverseerProposal(this.cfg.overseerProposal, this.ctx.briefingPhase).desc)}</p>`
      : '';
    const inlineFine = this.fineFields().length === 0
      ? renderFineTuneControlsHtml(visibleFineTuneControls(this.ctx.id, this.cfg), this.cfg)
      : '';
    return fields + propDesc + replayBtn + backBtn + (showList ? this.renderLooks() : '') + inlineFine;
  }

  private renderFields(): string {
    const look = this.currentLook();
    const label = look.id === 'custom' && this.customBase ? 'Custom from ' + this.customBase : look.label;
    const selects = this.fineFields().map((key) => this.renderField(key)).join('');
    const fineControls = renderFineTuneControlsHtml(visibleFineTuneControls(this.ctx.id, this.cfg), this.cfg);
    return `<p class="lt-feedback-look">${escapeTuneHtml(label)}</p>${selects}${fineControls}`;
  }

  private buildBatchItems(): BatchItemSummary[] {
    const entries = Object.entries(this.picks);
    entries.sort(([ka, pa], [kb, pb]) => {
      const aa = LIVE_AREAS.find((a) => a.id === keyToAreaId(ka))?.order ?? 99;
      const ab = LIVE_AREAS.find((a) => a.id === keyToAreaId(kb))?.order ?? 99;
      if (aa !== ab) return aa - ab;
      return (pa.updatedAt ?? '').localeCompare(pb.updatedAt ?? '');
    });
    return entries.map(([key, pick]) => ({
      key,
      sceneLabel: pick.sceneLabel ?? key,
      lookLabel: pick.lookLabel ?? 'Custom',
      note: pick.note ?? '',
      logged: Boolean(pick.logged),
      canJump: Boolean(this.nav && keyToAreaId(key)),
    }));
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
    const unlogged = this.unloggedCount();
    const walking = this.ctx.id === 'dream_hub' && this.cfg.dreamBiome !== 'original_2d';
    const state = this.store.getState();
    const activePhase = this.root.querySelector<HTMLElement>('[data-wakeup-phase]')?.dataset.wakeupPhase ?? 'anim_transfer';
    const activePersona = this.ctx.id === 'intake' ? 'phantom_upload_witness' : state.activeDreamPersonaId || 'phantom_spouse';
    const activePruned = state.prunedPersonas.includes(activePersona);
    const currentNote = this.picks[this.ctx.key]?.note ?? '';
    const batchItems = this.view === 'batch' ? this.buildBatchItems() : [];

    this.panel.innerHTML = `
      <header class="lt-head">
        <div>
          <div class="lt-head-eyebrow">Area Tuner</div>
          <h2 class="lt-head-title" id="live-tune-scene">${escapeTuneHtml(this.ctx.label)}</h2>
        </div>
        <button type="button" class="df-btn" data-tune-close data-tune-focus="close">${walking ? 'Back to rooms' : 'Hide'}</button>
      </header>
      ${this.nav ? renderAreaSwitcherHtml({ activeAreaId: areaId, pickedAreas: this.pickedAreas() }) : ''}
      ${this.nav && this.view !== 'batch' ? renderSceneContextHtml({
        areaId,
        ctx: this.ctx,
        activeBriefingPhase: activePhase,
        activeShift: state.shift,
        activePersonaId: activePersona,
        activePruned,
      }) : ''}
      <nav class="lt-nav" aria-label="Scene tuning">
        ${views.map(([id, label]) => {
          const text = id === 'batch' && unlogged > 0 ? `${label} (${unlogged})` : label;
          return `<button type="button" class="df-btn" data-tune-view="${id}"
            data-tune-focus="view-${id}" aria-pressed="${this.view === id}">${escapeTuneHtml(text)}</button>`;
        }).join('')}
      </nav>
      <div class="lt-body">
        ${this.view === 'looks'
          ? this.renderLookControls()
          : this.view === 'fine'
            ? this.renderFields()
            : renderBatchViewHtml(batchItems, this.batchSelected)}
      </div>
      ${this.view !== 'batch' ? renderSceneNoteBoxHtml(currentNote) : ''}
      <footer class="lt-foot">
        ${this.view !== 'batch' ? '<button type="button" class="df-btn is-primary" data-tune-pick data-tune-focus="pick">Pick this look</button>' : ''}
        <button type="button" class="df-btn" data-tune-copy-area data-tune-focus="copy-area">Copy This</button>
        <span class="lt-status" role="status">${escapeTuneHtml(this.status)}</span>
      </footer>`;

    this.bindPanelEvents(areaId, activePersona, activePruned);
    if (this.view === 'batch') this.bindBatchEvents();
    if (focusKey) this.panel.querySelector<HTMLElement>(`[data-tune-focus="${focusKey}"]`)?.focus({ preventScroll: true });
  }

  private bindPanelEvents(areaId: LiveAreaId | null, activePersona: string, activePruned: boolean): void {
    this.panel.querySelector<HTMLButtonElement>('[data-tune-close]')!.onclick = () => this.setOpen(false, true);
    this.panel.querySelector<HTMLButtonElement>('[data-tune-pick]')?.addEventListener('click', () => this.pickCurrentLook());
    this.panel.querySelector<HTMLButtonElement>('[data-tune-copy-area]')?.addEventListener('click', () => void this.copyAreaConfig());
    this.panel.querySelector<HTMLButtonElement>('[data-tune-replay]')?.addEventListener('click', () => {
      if (this.ctx.id === 'overseer_briefing' && this.ctx.briefingPhase === 'anim_aperture') {
        this.status = 'Opening iris → Title…';
        const statusEl = this.panel.querySelector('.lt-status');
        if (statusEl) statusEl.textContent = this.status;
        this.bridge.previewApertureToTitle(this.cfg.overseerProposal, () => {
          this.returnedFromAperture = true;
          this.jumpToArea('title');
        });
        return;
      }
      this.bridge.replayAnimation(this.ctx, this.cfg);
    });
    this.panel.querySelector<HTMLButtonElement>('[data-tune-back-aperture]')?.addEventListener('click', () => {
      this.returnedFromAperture = false;
      this.jumpToArea('overseer');
      this.nav?.setBriefingPhase('anim_aperture');
      this.followScene();
      this.render();
    });

    const noteInput = this.panel.querySelector<HTMLTextAreaElement>('[data-tune-scene-note]');
    noteInput?.addEventListener('input', () => {
      this.picks[this.ctx.key] = this.buildSavedPick(noteInput.value);
      this.batchSelected.add(this.ctx.key);
      saveSceneLooks(this.picks);
      this.updateBatchTabLabel();
      const statusEl = this.panel.querySelector('.lt-status');
      if (statusEl) statusEl.textContent = 'Note saved';
    });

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
        const option = fieldOptions(key, this.cfg, this.ctx.briefingPhase).find(({ id }) => String(id) === select.value);
        if (!option) return;
        const before = this.currentLook();
        if (before.id !== 'custom') this.customBase = before.label;
        this.setLook(resolveSceneLook(this.ctx.id, { ...this.cfg, [key]: option.id }, this.ctx.briefingPhase));
      };
    });

    this.panel.querySelectorAll<HTMLInputElement>('[data-tune-fine]').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.dataset.tuneFine as FineTuneFieldKey;
        const next = resolveSceneLook(this.ctx.id, { ...this.cfg, [key]: Number(input.value) }, this.ctx.briefingPhase);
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

  private bindBatchEvents(): void {
    this.panel.querySelectorAll<HTMLInputElement>('[data-tune-batch-check]').forEach((cb) => {
      cb.onchange = () => {
        const key = cb.dataset.tuneBatchCheck!;
        if (cb.checked) this.batchSelected.add(key);
        else this.batchSelected.delete(key);
        this.render();
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-batch-sel]').forEach((btn) => {
      btn.onclick = () => {
        const mode = btn.dataset.tuneBatchSel;
        this.batchSelected.clear();
        if (mode === 'all') {
          Object.keys(this.picks).forEach((k) => this.batchSelected.add(k));
        } else if (mode === 'new') {
          Object.entries(this.picks).forEach(([k, p]) => { if (!p.logged) this.batchSelected.add(k); });
        }
        this.render();
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-batch-jump]').forEach((btn) => {
      btn.onclick = () => {
        const areaId = keyToAreaId(btn.dataset.tuneBatchJump!);
        if (areaId) this.jumpToArea(areaId);
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-batch-del]').forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.tuneBatchDel!;
        delete this.picks[key];
        this.batchSelected.delete(key);
        saveSceneLooks(this.picks);
        this.render();
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-batch-copy]').forEach((btn) => {
      btn.onclick = () => {
        const markLogged = btn.dataset.tuneBatchCopy === 'log';
        void this.copySelectedBatch(markLogged);
      };
    });
  }

  private async copyText(markdown: string, okMsg: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(markdown);
      this.status = okMsg;
      this.render();
      return true;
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
      return false;
    }
  }

  private async copyAreaConfig(): Promise<void> {
    const areaId = sectionToAreaId(this.ctx.id);
    const area = LIVE_AREAS.find((a) => a.id === areaId);
    const note = this.picks[this.ctx.key]?.note ?? '';
    const markdown = formatAreaConfigMarkdown(area, this.ctx, this.currentLook().label, this.cfg, note);
    const ok = await this.copyText(markdown, 'Config copied!');
    if (ok && this.picks[this.ctx.key]) {
      this.picks[this.ctx.key].logged = true;
      this.batchSelected.delete(this.ctx.key);
      saveSceneLooks(this.picks);
      this.render();
    }
  }

  private async copySelectedBatch(markLogged: boolean): Promise<void> {
    const chosenKeys = this.buildBatchItems()
      .map((item) => item.key)
      .filter((key) => this.batchSelected.has(key) && this.picks[key]);
    if (!chosenKeys.length) return;

    const entries = chosenKeys.map((key) => {
      const areaId = keyToAreaId(key);
      return { key, pick: this.picks[key], area: LIVE_AREAS.find((a) => a.id === areaId) };
    });
    const markdown = formatBatchConfigMarkdown(entries);
    if (markLogged) {
      for (const key of chosenKeys) {
        this.picks[key].logged = true;
        this.batchSelected.delete(key);
      }
      saveSceneLooks(this.picks);
    }
    await this.copyText(
      markdown,
      markLogged ? `Copied ${chosenKeys.length} & marked logged!` : `Copied ${chosenKeys.length}!`,
    );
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
