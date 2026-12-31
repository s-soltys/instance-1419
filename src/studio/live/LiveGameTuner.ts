import '../shared/directorFeedback.css';
import './liveGameTuner.css';
import { anomalies, shiftsData } from '../../content';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import type { StateStore } from '../../engine/StateStore';
import type { AppShell } from '../../ui/shell/AppShell';
import { findMinigameViewEntry } from '../minigames/views/minigameViewCatalog';
import {
  buildSceneUrl,
  findSceneByContext,
  findSceneSpec,
  keyMatchesScene,
  keyToAreaId,
  keyToSceneId,
  LIVE_AREAS,
  LiveAreaNavigator,
  parseSceneUrl,
  scenesForType,
  sectionToAreaId,
  type LiveAreaId,
} from './liveAreaNavigator';
import { detectLiveSection, type LiveSectionContext } from './liveGameDetector';
import {
  animationField,
  clearAllSceneLooks,
  createOriginalTuneConfig,
  fieldOptions,
  formatFineTuneValue,
  hasReplayAction,
  LIVE_SCENE_LOOKS,
  loadSceneLooks,
  LOOK_FIELDS,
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
import { LiveGameRenderBridge } from './liveGameRenderBridge';
import {
  escapeTuneHtml,
  formatAreaConfigMarkdown,
  formatBatchConfigMarkdown,
  renderBatchViewHtml,
  renderFineTuneControlsHtml,
  renderSceneContextHtml,
  renderSceneNavigatorHtml,
  renderSceneNoteBoxHtml,
  type BatchItemSummary,
} from './liveTunePanelView';
import { findOverseerProposal, proposalsForPhase } from './overseerProposals';
import { SIBLING_PROPOSALS } from './SiblingCommsProposalRenderer';

const VIEWS = [['looks', 'Looks'], ['fine', 'Fine-tune'], ['batch', 'Feedback']] as const;
type View = typeof VIEWS[number][0];

const ANOMALY_LABELS = new Map(anomalies.map((a) => [a.id, a.label]));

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
  private dockSide: 'auto' | 'left' | 'right' = 'auto';
  private lastSceneId: string | null = null;
  private lastActiveMgRef: object | null = null;
  private pendingUrlView: string | null = new URLSearchParams(window.location.search).get('view');
  private confirmClearAll = false;
  private clearAllTimer: number | null = null;

  constructor(
    private readonly root: HTMLElement,
    private readonly store: StateStore,
    dream: DreamCanvas,
    private readonly ui?: AppShell,
  ) {
    this.bridge = new LiveGameRenderBridge(
      root,
      dream,
      ui?.parts.r.optics,
      ui?.parts.minigameHost,
      ui?.parts.wakeupCanvas,
    );
    this.nav = ui ? new LiveAreaNavigator(ui) : null;

    for (const [k, pick] of Object.entries(this.picks)) {
      if (!pick.logged) this.batchSelected.add(k);
    }

    const initial = parseSceneUrl(window.location.search);
    const initialSpec = initial && this.nav ? this.nav.jumpToScene(initial.sceneId) : undefined;
    if (initialSpec) this.lastSceneId = initialSpec.id;

    this.ctx = detectLiveSection(root, store.getState());
    this.cfg = this.pickedLook();
    this.applyPendingUrlView();
    this.view = this.reviewViews()[0][0];
    this.customBase = this.picks[this.ctx.key]?.basedOn;
    this.trigger.type = 'button';
    this.trigger.className = 'lt-pill';
    this.trigger.setAttribute('aria-controls', 'live-tune-panel');
    this.trigger.title = 'Open Scene Tuner (Shift+T)';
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
    if (initialSpec?.transitionId) this.bridge.playTransition(initialSpec.transitionId);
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

  private autoDockSide(): 'left' | 'right' {
    const isDesktop = window.innerWidth >= 1050 && window.innerHeight >= 580;
    if (isDesktop && (this.ctx.id === 'intake' || this.ctx.id === 'dream_dialogue' || this.ctx.id === 'overseer_briefing')) {
      return 'right';
    }
    return 'left';
  }

  private effectiveDockSide(): 'left' | 'right' {
    return this.dockSide === 'auto' ? this.autoDockSide() : this.dockSide;
  }

  private pickedLook(): LiveTuneConfig {
    return resolveSceneLook(this.ctx.id, this.picks[this.ctx.key] ?? this.picks[this.ctx.id], this.ctx.briefingPhase);
  }

  private pickedAreas(): Set<LiveAreaId> {
    const keys = Object.keys(this.picks);
    const result = new Set<LiveAreaId>();
    for (const k of keys) {
      const areaId = this.picks[k]?.sceneTypeId ?? keyToAreaId(k);
      if (areaId) result.add(areaId);
    }
    return result;
  }

  private pickedScenes(typeId: LiveAreaId): Set<string> {
    const result = new Set<string>();
    const scenes = scenesForType(typeId);
    for (const [k, pick] of Object.entries(this.picks)) {
      if (pick.specificSceneId && scenes.some((s) => s.id === pick.specificSceneId)) {
        result.add(pick.specificSceneId);
        continue;
      }
      const match = scenes.find((s) => keyMatchesScene(k, s));
      if (match) result.add(match.id);
    }
    return result;
  }

  private unloggedCount(): number {
    return Object.values(this.picks).filter((pick) => !pick.logged).length;
  }

  private totalSavedCount(): number {
    return Object.keys(this.picks).length;
  }

  private feedbackTabLabel(): string {
    const unlogged = this.unloggedCount();
    const total = this.totalSavedCount();
    if (unlogged > 0) return `Feedback (${unlogged})`;
    if (total > 0) return `Feedback (${total})`;
    return 'Feedback';
  }

  private pickButtonLabel(): string {
    const existing = this.picks[this.ctx.key];
    if (!existing) return '+ Add to Feedback';
    return this.sameLook(this.pickedLook(), this.cfg) ? '✓ In Feedback' : 'Update Feedback';
  }

  private copyAllButtonLabel(): string {
    const unlogged = this.unloggedCount();
    const total = this.totalSavedCount();
    return unlogged > 0 ? `Copy All (${unlogged})` : `Copy All (${total})`;
  }

  private syncFooterAndTabCounters(): void {
    const tabBtn = this.panel.querySelector<HTMLButtonElement>('[data-tune-view="batch"]');
    if (tabBtn) tabBtn.textContent = this.feedbackTabLabel();
    const pickBtn = this.panel.querySelector<HTMLButtonElement>('[data-tune-pick]');
    if (pickBtn) {
      pickBtn.textContent = this.pickButtonLabel();
      pickBtn.classList.toggle('is-primary', !this.picks[this.ctx.key]);
    }
    const copyAllBtn = this.panel.querySelector<HTMLButtonElement>('[data-tune-copy-all]');
    const total = this.totalSavedCount();
    const unlogged = this.unloggedCount();
    if (copyAllBtn) {
      copyAllBtn.hidden = total === 0;
      copyAllBtn.textContent = this.copyAllButtonLabel();
      copyAllBtn.classList.toggle('is-primary', unlogged > 0);
    } else if (total > 0 && this.view !== 'batch') {
      const row = this.panel.querySelector('.lt-foot-actions');
      if (row) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = unlogged > 0 ? 'df-btn is-primary' : 'df-btn';
        btn.dataset.tuneCopyAll = '';
        btn.dataset.tuneFocus = 'copy-all';
        btn.textContent = this.copyAllButtonLabel();
        btn.addEventListener('click', () => void this.copyAllFeedback(true));
        const copyArea = row.querySelector('[data-tune-copy-area]');
        if (copyArea) {
          copyArea.textContent = 'Copy 1';
          row.insertBefore(btn, copyArea);
        } else {
          row.append(btn);
        }
      }
    }
  }

  private clearAllConfirmReset(): void {
    this.confirmClearAll = false;
    if (this.clearAllTimer !== null) {
      window.clearTimeout(this.clearAllTimer);
      this.clearAllTimer = null;
    }
  }

  private applyPendingUrlView(): void {
    const viewParam = this.pendingUrlView;
    if (!viewParam) return;
    if (this.ctx.id === 'minigame') {
      if (viewParam === 'hybrid') {
        const entry = findMinigameViewEntry(this.ctx.activeMinigameId ?? 'wave_shaper');
        if (entry.hybrid) {
          this.cfg = resolveSceneLook('minigame', {
            minigameView: 'hybrid',
            minigameShell: entry.hybrid.recommendedShell ?? 'fullbleed',
          });
        }
      }
      this.pendingUrlView = null;
    } else if (this.ctx.id === 'sibling_comms') {
      if (SIBLING_PROPOSALS.some((p) => p.id === viewParam)) {
        this.cfg = resolveSceneLook('sibling_comms', {
          siblingOverlay: viewParam as LiveTuneConfig['siblingOverlay'],
        });
      }
      this.pendingUrlView = null;
    }
  }

  private followScene(): void {
    const next = detectLiveSection(this.root, this.store.getState());
    const changed = next.key !== this.ctx.key || next.label !== this.ctx.label;
    const warmthChanged = next.warmthPct !== this.ctx.warmthPct;
    const mgRef = this.ui?.parts.minigameHost.getActiveMinigame() ?? null;
    const mgChanged = mgRef !== this.lastActiveMgRef;
    this.lastActiveMgRef = mgRef;
    this.ctx = next;
    if (changed) {
      this.cfg = this.pickedLook();
      this.applyPendingUrlView();
      this.view = this.reviewViews()[0][0];
      this.custom = null;
      this.customBase = this.picks[next.key]?.basedOn;
      this.status = '';
      this.clearAllConfirmReset();
      this.render();
    }
    if (changed || warmthChanged || mgChanged || (this.ctx.id === 'minigame' && this.cfg.minigameView === 'hybrid' && this.cfg.minigameShell !== 'fullbleed')) {
      this.syncPreview();
    }
  }

  private jumpToScene(sceneId: string): void {
    if (!this.nav) return;
    const jumped = this.nav.jumpToScene(sceneId);
    if (!jumped) return;
    this.lastSceneId = jumped.id;
    window.history.replaceState(null, '', buildSceneUrl(jumped.typeId, jumped.id));
    this.open = true;
    this.clearAllConfirmReset();
    this.followScene();
    if (jumped.transitionId) this.bridge.playTransition(jumped.transitionId);
    this.render();
  }

  private jumpToArea(areaId: LiveAreaId): void {
    const first = scenesForType(areaId)[0];
    if (first) this.jumpToScene(first.id);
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
    if (this.ctx.id === 'minigame') {
      const entry = findMinigameViewEntry(this.ctx.activeMinigameId ?? 'wave_shaper');
      const items = entry.choices.map((c) => {
        const vals: Partial<LiveTuneConfig> = { minigameView: c.key };
        if (c.key === '0') vals.minigameShell = 'fullbleed';
        else if (c.key === 'a') vals.minigameShell = c.recommendedShell ?? 'telemetry_arc';
        return {
          id: c.key,
          label: c.key === '0' ? '0 · Original Live Reticle' : `${c.badge} · ${c.name}`,
          cfg: resolveSceneLook(this.ctx.id, vals, this.ctx.briefingPhase),
        };
      });
      if (entry.hybrid) {
        items.splice(1, 0, {
          id: 'hybrid',
          label: `${entry.hybrid.badge} · ${entry.hybrid.name}`,
          cfg: resolveSceneLook(this.ctx.id, {
            minigameView: 'hybrid',
            minigameShell: entry.hybrid.recommendedShell ?? 'fullbleed',
          }, this.ctx.briefingPhase),
        });
      }
      return items;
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
    if (this.picks[this.ctx.key]) {
      this.picks[this.ctx.key] = this.buildSavedPick();
      this.batchSelected.add(this.ctx.key);
      saveSceneLooks(this.picks);
    }
    this.status = '';
    this.syncPreview();
    if (rerender) this.render();
    else this.syncFooterAndTabCounters();
  }

  private buildSavedPick(noteOverride?: string): SavedScenePick {
    const look = this.currentLook();
    const existing = this.picks[this.ctx.key];
    const basedOn = look.id === 'custom' ? this.customBase ?? existing?.basedOn : undefined;
    const note = noteOverride !== undefined ? noteOverride : (existing?.note ?? '');
    const activeScene = findSceneByContext(this.ctx, this.store.getState().shift, this.lastSceneId);
    return {
      ...pickSceneLook(this.ctx.id, this.cfg),
      basedOn,
      lookLabel: look.label,
      sceneLabel: this.ctx.label,
      sectionId: this.ctx.id,
      sceneTypeId: activeScene?.typeId ?? sectionToAreaId(this.ctx.id),
      specificSceneId: activeScene?.id,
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
    const total = this.totalSavedCount();
    this.status = `${look.label} added (${total} scene${total === 1 ? '' : 's'} gathered).`;
    this.render();
  }

  private clearCurrentFeedback(): void {
    if (!this.picks[this.ctx.key]) return;
    delete this.picks[this.ctx.key];
    this.batchSelected.delete(this.ctx.key);
    saveSceneLooks(this.picks);
    this.custom = null;
    this.customBase = undefined;
    this.cfg = resolveSceneLook(this.ctx.id, {}, this.ctx.briefingPhase);
    this.status = 'Cleared this scene.';
    this.syncPreview();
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
    const options = fieldOptions(key, this.cfg, this.ctx.briefingPhase, this.ctx.activeMinigameId);
    return `<label class="lt-field"><span>${escapeTuneHtml(LOOK_FIELDS[key].label)}</span>
      <select class="lt-select" data-tune-field="${key}" data-tune-focus="field-${key}">
        ${options.map(({ id, label }) => `<option value="${id}" ${this.cfg[key] === id ? 'selected' : ''}>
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
    if (this.ctx.id === 'opening' || !LIVE_SCENE_LOOKS[this.ctx.id].fields.length) return [VIEWS[0], VIEWS[2]];
    const hasFine = this.fineFields().length > 0 || visibleFineTuneControls(this.ctx.id, this.cfg).length > 0;
    if (!hasFine) return [VIEWS[0], VIEWS[2]];
    return VIEWS;
  }

  private renderLookControls(): string {
    if (this.ctx.id === 'opening') {
      return '<p class="lt-feedback-look">Locked to <strong>0 · Original</strong> (approved). Add a note below only if you want to reopen it.</p>';
    }
    if (!LIVE_SCENE_LOOKS[this.ctx.id].fields.length) {
      return '<p class="lt-feedback-look">No alternate presets for this scene yet. Add a note below to log feedback or cross-reference another area.</p>';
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
          : this.ctx.id === 'overseer_briefing' && this.ctx.briefingPhase === 'anim_shell'
            ? '▶ Replay Copy Reveal'
            : 'Replay transition';
    const replayBtn = !animation && hasReplayAction(this.ctx.id, this.cfg, this.ctx.briefingPhase)
      ? `<button type="button" class="df-btn" data-tune-replay>${replayLabel}</button>`
      : '';
    const backBtn = this.ctx.id === 'title' && this.returnedFromAperture
      ? '<button type="button" class="df-btn" data-tune-back-aperture>↺ Return to 05 Aperture</button>'
      : '';
    const showList = LIVE_SCENE_LOOKS[this.ctx.id].fields.length > 1
      || this.ctx.id === 'overseer_briefing'
      || this.ctx.id === 'minigame';
    const propDesc = this.ctx.id === 'overseer_briefing'
      ? `<p class="lt-proposal-desc">${escapeTuneHtml(findOverseerProposal(this.cfg.overseerProposal, this.ctx.briefingPhase).desc)}</p>`
      : this.ctx.id === 'sibling_comms'
        ? `<p class="lt-proposal-desc">${escapeTuneHtml(
            SIBLING_PROPOSALS.find((p) => p.id === this.cfg.siblingOverlay)?.desc ?? '',
          )}</p>`
        : this.ctx.id === 'minigame'
          ? `<p class="lt-proposal-desc">${escapeTuneHtml(
              this.cfg.minigameView === 'hybrid'
                ? (findMinigameViewEntry(this.ctx.activeMinigameId ?? 'wave_shaper').hybrid?.summary ?? '')
                : (findMinigameViewEntry(this.ctx.activeMinigameId ?? 'wave_shaper').choices.find((c) => c.key === this.cfg.minigameView)?.summary ?? ''),
            )}</p>`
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
      const areaA = pa.sceneTypeId ?? keyToAreaId(ka);
      const areaB = pb.sceneTypeId ?? keyToAreaId(kb);
      const aa = LIVE_AREAS.find((a) => a.id === areaA)?.order ?? 99;
      const ab = LIVE_AREAS.find((a) => a.id === areaB)?.order ?? 99;
      if (aa !== ab) return aa - ab;
      return (pa.updatedAt ?? '').localeCompare(pb.updatedAt ?? '');
    });
    return entries.map(([key, pick]) => ({
      key,
      sceneLabel: pick.sceneLabel ?? key,
      lookLabel: pick.lookLabel ?? 'Custom',
      note: pick.note ?? '',
      logged: Boolean(pick.logged),
      canJump: Boolean(this.nav && (pick.specificSceneId && findSceneSpec(pick.specificSceneId) || keyToSceneId(key))),
    }));
  }

  private resolveSkyTargets(shift: number): ReadonlyArray<{ id: string; label: string }> {
    const shiftDef = shiftsData.shifts.find((sh) => sh.shift === shift);
    const ids = shiftDef?.targetAnomalies ?? [];
    if (!ids.length) return anomalies.map((a) => ({ id: a.id, label: a.label }));
    return ids.map((id) => ({ id, label: ANOMALY_LABELS.get(id) ?? id }));
  }

  private render(): void {
    this.trigger.hidden = this.open;
    this.trigger.setAttribute('aria-expanded', String(this.open));
    this.trigger.textContent = `Tune ${this.ctx.label}`;
    this.panel.hidden = !this.open;
    this.panel.dataset.scene = this.ctx.id;
    if (this.dockSide === 'auto') delete this.panel.dataset.dock;
    else this.panel.dataset.dock = this.dockSide;
    if (!this.open) return;

    const focused = document.activeElement as HTMLElement | null;
    const focusKey = this.panel.contains(focused) ? focused?.dataset.tuneFocus : undefined;
    const views = this.reviewViews();
    if (!views.some(([id]) => id === this.view)) this.view = views[0][0];

    const state = this.store.getState();
    const activeScene = findSceneByContext(this.ctx, state.shift, this.lastSceneId);
    const areaId: LiveAreaId = activeScene?.typeId ?? sectionToAreaId(this.ctx.id);
    const typeScenes = scenesForType(areaId);
    const activeSceneId = activeScene?.id ?? typeScenes[0]?.id ?? '';
    const unlogged = this.unloggedCount();
    const totalSaved = this.totalSavedCount();
    const walking = this.ctx.id === 'dream_hub' && this.cfg.dreamBiome !== 'original_2d';
    const activePersona = this.ctx.id === 'intake' ? 'phantom_upload_witness' : state.activeDreamPersonaId || 'phantom_spouse';
    const activePruned = state.prunedPersonas.includes(activePersona);
    const currentNote = this.picks[this.ctx.key]?.note ?? '';
    const hasCurrentPick = Boolean(this.picks[this.ctx.key]);
    const batchItems = this.view === 'batch' ? this.buildBatchItems() : [];
    const skyTargets = areaId === 'sky' ? this.resolveSkyTargets(state.shift) : [];
    const footStatusText = this.status
      || (this.view !== 'batch' && totalSaved > 0
        ? `${totalSaved} scene${totalSaved === 1 ? '' : 's'} gathered · open Feedback tab to review`
        : '');

    this.panel.innerHTML = `
      <header class="lt-head">
        <div>
          <div class="lt-head-eyebrow">Scene Tuner</div>
          <h2 class="lt-head-title" id="live-tune-scene">${escapeTuneHtml(this.ctx.label)}</h2>
        </div>
        <div class="lt-head-actions">
          <button type="button" class="lt-icon-btn" data-tune-dock-flip data-tune-focus="dock-flip"
            title="Move sidebar to other side" aria-label="Move sidebar to other side">⇄</button>
          <button type="button" class="df-btn" data-tune-close data-tune-focus="close">${walking ? 'Back to rooms' : 'Hide'}</button>
        </div>
      </header>
      ${this.nav ? renderSceneNavigatorHtml({
        activeTypeId: areaId,
        activeSceneId,
        scenes: typeScenes,
        pickedAreas: this.pickedAreas(),
        pickedScenes: this.pickedScenes(areaId),
      }) : ''}
      ${this.nav && this.view !== 'batch' ? renderSceneContextHtml({
        areaId,
        ctx: this.ctx,
        skyTargets,
        activePruned,
      }) : ''}
      <nav class="lt-nav" aria-label="Scene tuning">
        ${views.map(([id, label]) => {
          const text = id === 'batch' ? this.feedbackTabLabel() : label;
          return `<button type="button" class="df-btn" data-tune-view="${id}"
            data-tune-focus="view-${id}" aria-pressed="${this.view === id}">${escapeTuneHtml(text)}</button>`;
        }).join('')}
      </nav>
      <div class="lt-body">
        ${this.view === 'looks'
          ? this.renderLookControls()
          : this.view === 'fine'
            ? this.renderFields()
            : renderBatchViewHtml(batchItems, this.batchSelected, this.confirmClearAll)}
      </div>
      ${this.view !== 'batch' ? renderSceneNoteBoxHtml(currentNote) : ''}
      <footer class="lt-foot">
        ${this.view !== 'batch' ? `<div class="lt-foot-actions">
          <button type="button" class="df-btn ${hasCurrentPick ? '' : 'is-primary'}" data-tune-pick data-tune-focus="pick">${escapeTuneHtml(this.pickButtonLabel())}</button>
          ${totalSaved > 0 ? `<button type="button" class="df-btn ${unlogged > 0 ? 'is-primary' : ''}" data-tune-copy-all data-tune-focus="copy-all">${escapeTuneHtml(this.copyAllButtonLabel())}</button>` : ''}
          <button type="button" class="df-btn" data-tune-copy-area data-tune-focus="copy-area">${totalSaved > 0 ? 'Copy 1' : 'Copy This'}</button>
          ${hasCurrentPick ? '<button type="button" class="df-btn is-danger" data-tune-clear-current data-tune-focus="clear-current">Clear</button>' : ''}
        </div>` : ''}
        ${footStatusText ? `<span class="lt-status ${this.status ? '' : 'is-hint'}" role="status">${escapeTuneHtml(footStatusText)}</span>` : ''}
      </footer>`;

    this.bindPanelEvents(areaId, activeSceneId, activePersona, activePruned);
    if (this.view === 'batch') this.bindBatchEvents();
    if (focusKey) this.panel.querySelector<HTMLElement>(`[data-tune-focus="${focusKey}"]`)?.focus({ preventScroll: true });
  }

  private bindPanelEvents(
    areaId: LiveAreaId,
    activeSceneId: string,
    activePersona: string,
    activePruned: boolean,
  ): void {
    this.panel.querySelector<HTMLButtonElement>('[data-tune-close]')!.onclick = () => this.setOpen(false, true);
    this.panel.querySelector<HTMLButtonElement>('[data-tune-dock-flip]')?.addEventListener('click', () => {
      const nextSide = this.effectiveDockSide() === 'right' ? 'left' : 'right';
      this.dockSide = nextSide === this.autoDockSide() ? 'auto' : nextSide;
      this.render();
    });
    this.panel.querySelector<HTMLButtonElement>('[data-tune-pick]')?.addEventListener('click', () => this.pickCurrentLook());
    this.panel.querySelector<HTMLButtonElement>('[data-tune-copy-all]')?.addEventListener('click', () => void this.copyAllFeedback(true));
    this.panel.querySelector<HTMLButtonElement>('[data-tune-copy-area]')?.addEventListener('click', () => void this.copyAreaConfig());
    this.panel.querySelector<HTMLButtonElement>('[data-tune-clear-current]')?.addEventListener('click', () => this.clearCurrentFeedback());
    this.panel.querySelector<HTMLButtonElement>('[data-tune-replay]')?.addEventListener('click', () => {
      if (this.ctx.id === 'overseer_briefing' && this.ctx.briefingPhase === 'anim_aperture') {
        this.status = 'Opening iris → Title…';
        const statusEl = this.panel.querySelector('.lt-status');
        if (statusEl) statusEl.textContent = this.status;
        this.bridge.previewApertureToTitle(this.cfg.overseerProposal, () => {
          this.returnedFromAperture = true;
          this.jumpToScene('title');
        });
        return;
      }
      this.bridge.replayAnimation(this.ctx, this.cfg);
    });
    this.panel.querySelector<HTMLButtonElement>('[data-tune-back-aperture]')?.addEventListener('click', () => {
      this.returnedFromAperture = false;
      this.jumpToScene('overseer_aperture');
    });

    const noteInput = this.panel.querySelector<HTMLTextAreaElement>('[data-tune-scene-note]');
    noteInput?.addEventListener('input', () => {
      this.picks[this.ctx.key] = this.buildSavedPick(noteInput.value);
      this.batchSelected.add(this.ctx.key);
      saveSceneLooks(this.picks);
      this.syncFooterAndTabCounters();
      const foot = this.panel.querySelector('.lt-foot');
      let statusEl = this.panel.querySelector<HTMLElement>('.lt-status');
      if (!statusEl && foot) {
        statusEl = document.createElement('span');
        statusEl.className = 'lt-status';
        statusEl.setAttribute('role', 'status');
        foot.append(statusEl);
      }
      if (statusEl) {
        statusEl.classList.remove('is-hint');
        const total = this.totalSavedCount();
        statusEl.textContent = `Saved to Feedback (${total} scene${total === 1 ? '' : 's'})`;
      }
    });

    this.panel.querySelector<HTMLSelectElement>('[data-tune-type]')?.addEventListener('change', (e) => {
      this.jumpToArea((e.currentTarget as HTMLSelectElement).value as LiveAreaId);
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-type-step]').forEach((btn) => {
      btn.onclick = () => {
        const idx = Math.max(0, LIVE_AREAS.findIndex((a) => a.id === areaId));
        const delta = Number(btn.dataset.tuneTypeStep ?? '0');
        const nextIdx = (idx + delta + LIVE_AREAS.length) % LIVE_AREAS.length;
        this.jumpToArea(LIVE_AREAS[nextIdx].id);
      };
    });

    this.panel.querySelector<HTMLSelectElement>('[data-tune-scene]')?.addEventListener('change', (e) => {
      this.jumpToScene((e.currentTarget as HTMLSelectElement).value);
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-scene-step]').forEach((btn) => {
      btn.onclick = () => {
        const scenes = scenesForType(areaId);
        if (!scenes.length) return;
        const idx = Math.max(0, scenes.findIndex((s) => s.id === activeSceneId));
        const delta = Number(btn.dataset.tuneSceneStep ?? '0');
        const nextIdx = (idx + delta + scenes.length) % scenes.length;
        this.jumpToScene(scenes[nextIdx].id);
      };
    });

    this.panel.querySelector<HTMLSelectElement>('[data-tune-sky-target]')?.addEventListener('change', (e) => {
      const targetId = (e.currentTarget as HTMLSelectElement).value;
      if (targetId) this.nav?.slewToSkyTarget(targetId);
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
        this.clearAllConfirmReset();
        this.render();
      };
    });
    const looks = this.curatedLooks();
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-look]').forEach((button) => {
      button.onclick = () => {
        const lookId = button.dataset.tuneLook;
        if (lookId === 'custom') {
          this.setLook(this.custom ?? this.cfg);
          return;
        }
        const match = looks.find((l) => l.id === lookId);
        if (match) this.setLook(match.cfg);
      };
    });
    this.panel.querySelectorAll<HTMLSelectElement>('[data-tune-field]').forEach((select) => {
      select.onchange = () => {
        const key = select.dataset.tuneField as LookFieldKey;
        const option = fieldOptions(key, this.cfg, this.ctx.briefingPhase, this.ctx.activeMinigameId)
          .find(({ id }) => String(id) === select.value);
        if (!option) return;
        const before = this.currentLook();
        if (before.id !== 'custom') this.customBase = before.label;
        const patch: Partial<LiveTuneConfig> = { ...this.cfg, [key]: option.id };
        if (this.ctx.id === 'minigame' && key === 'minigameView') {
          if (option.id === '0') {
            patch.minigameShell = 'fullbleed';
          } else if (option.id === 'hybrid') {
            const entry = findMinigameViewEntry(this.ctx.activeMinigameId ?? 'wave_shaper');
            patch.minigameShell = entry.hybrid?.recommendedShell ?? 'fullbleed';
          } else if (option.id === 'a') {
            const entry = findMinigameViewEntry(this.ctx.activeMinigameId ?? 'wave_shaper');
            patch.minigameShell = entry.choices[1].recommendedShell ?? 'telemetry_arc';
          }
        }
        this.setLook(resolveSceneLook(this.ctx.id, patch, this.ctx.briefingPhase));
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
        const key = btn.dataset.tuneBatchJump!;
        const pick = this.picks[key];
        const sceneId = pick?.specificSceneId && findSceneSpec(pick.specificSceneId)
          ? pick.specificSceneId
          : keyToSceneId(key);
        if (sceneId) this.jumpToScene(sceneId);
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
        const mode = btn.dataset.tuneBatchCopy;
        if (mode === 'all-log') {
          void this.copyAllFeedback(true, true);
          return;
        }
        void this.copySelectedBatch(mode === 'log');
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-batch-clear]').forEach((btn) => {
      btn.onclick = () => {
        const mode = btn.dataset.tuneBatchClear;
        if (mode === 'logged') {
          let removed = 0;
          for (const key of Object.keys(this.picks)) {
            if (this.picks[key]?.logged) {
              delete this.picks[key];
              this.batchSelected.delete(key);
              removed++;
            }
          }
          saveSceneLooks(this.picks);
          this.status = `Cleared ${removed} logged.`;
          this.render();
          return;
        }
        if (mode === 'selected') {
          let removed = 0;
          for (const key of [...this.batchSelected]) {
            if (this.picks[key]) {
              delete this.picks[key];
              removed++;
            }
            this.batchSelected.delete(key);
          }
          saveSceneLooks(this.picks);
          this.status = `Cleared ${removed} selected.`;
          this.render();
          return;
        }
        if (mode === 'all') {
          this.clearAllConfirmReset();
          this.confirmClearAll = true;
          this.clearAllTimer = window.setTimeout(() => {
            this.confirmClearAll = false;
            this.clearAllTimer = null;
            this.render();
          }, 4000);
          this.render();
          return;
        }
        if (mode === 'cancel') {
          this.clearAllConfirmReset();
          this.render();
          return;
        }
        if (mode === 'confirm-all') {
          this.clearAllConfirmReset();
          clearAllSceneLooks();
          for (const key of Object.keys(this.picks)) delete this.picks[key];
          this.batchSelected.clear();
          this.custom = null;
          this.customBase = undefined;
          this.cfg = resolveSceneLook(this.ctx.id, {}, this.ctx.briefingPhase);
          this.syncPreview();
          this.status = 'All feedback cleared.';
          this.render();
        }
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

  private async copyAllFeedback(markLogged: boolean, forceAll = false): Promise<void> {
    const allItems = this.buildBatchItems();
    const unloggedKeys = allItems.filter((item) => !item.logged).map((item) => item.key);
    const chosenKeys = forceAll || unloggedKeys.length === 0
      ? allItems.map((item) => item.key)
      : unloggedKeys;
    if (!chosenKeys.length) return;
    await this.copyKeys(chosenKeys, markLogged);
  }

  private async copySelectedBatch(markLogged: boolean): Promise<void> {
    const chosenKeys = this.buildBatchItems()
      .map((item) => item.key)
      .filter((key) => this.batchSelected.has(key) && this.picks[key]);
    if (!chosenKeys.length) return;
    await this.copyKeys(chosenKeys, markLogged);
  }

  private async copyKeys(chosenKeys: string[], markLogged: boolean): Promise<void> {
    const entries = chosenKeys.map((key) => {
      const areaId = this.picks[key]?.sceneTypeId ?? keyToAreaId(key);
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
    const label = `${chosenKeys.length} scene${chosenKeys.length === 1 ? '' : 's'}`;
    await this.copyText(
      markdown,
      markLogged ? `Copied ${label} & marked logged!` : `Copied ${label}!`,
    );
  }

  dispose(): void {
    this.clearAllConfirmReset();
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
