import { tourDirection } from '../minigames/views/instrumentVariants';
import '../shared/directorFeedback.css';
import './liveGameTuner.css';
import './directorStudio.css';
import { anomalies } from '../../content';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import { FeedbackStore } from '../../engine/feedback/FeedbackStore';
import {
  blobToDataUrl,
  buildAgentHandoffPrompt,
  buildFeedbackArtifacts,
  buildFeedbackZip,
} from '../../engine/feedback/feedbackExporter';
import type {
  DirectorReviewDiffItem,
  DirectorReviewKind,
  FeedbackContextSnapshot,
  FeedbackNoteRecord,
  FeedbackScreenshotResult,
} from '../../engine/feedback/types';
import type { StateStore } from '../../engine/StateStore';
import { platform } from '../../platform/PlatformAdapter';
import type { AppShell } from '../../ui/shell/AppShell';
import { findMinigameViewEntry } from '../minigames/views/minigameViewCatalog';
import { buildDirectorAgentPrompt } from './directorPromptExporter';
import { renderVisualVaultHtml } from './directorVaultView';
import {
  renderInspectorHtml,
  renderReviewQueueHtml,
  renderSceneTreeHtml,
  renderTopBarHtml,
  renderTransportHtml,
  type StudioFrameMode,
  type StudioLod,
  type StudioRailTab,
} from './directorWorkbenchViews';
import {
  findSceneByContext,
  findSceneSpec,
  LIVE_AREAS,
  LiveAreaNavigator,
  parseSceneUrl,
  scenesForType,
  sectionToAreaId,
  type LiveAreaId,
} from './liveAreaNavigator';
import { detectLiveSection, type LiveSectionContext } from './liveGameDetector';
import {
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
  sameFullLook,
  visibleFineTuneControls,
  visibleLookFields,
  type FineTuneFieldKey,
  type LiveTuneConfig,
  type LookFieldKey,
} from './liveGameLooks';
import { LiveGameRenderBridge } from './liveGameRenderBridge';
import { escapeTuneHtml } from './liveTunePanelView';
import { proposalsForPhase } from './overseerProposals';
import {
  findMatchingVaultItem,
  findVaultItem,
  VisualVaultStore,
  type VaultFilter,
  type VisualVaultItem,
} from './visualVault';

const ANOMALY_LABELS = new Map(anomalies.map((a) => [a.id, a.label]));
const APP_VERSION = '0.4.0 (director-studio)';

function makeId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `ds-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* fallback */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export class LiveGameTuner {
  private readonly bridge: LiveGameRenderBridge;
  private readonly nav: LiveAreaNavigator | null;
  private readonly feedbackStore: FeedbackStore;
  private readonly vaultStore = new VisualVaultStore();
  private readonly getContextFn: () => Promise<FeedbackContextSnapshot>;
  private readonly captureShotFn: () => Promise<FeedbackScreenshotResult | null>;
  private readonly getTelemetryFn: () => Record<string, unknown>;
  private readonly openF8Fn: (tab?: 'capture' | 'log') => void;

  private readonly topbar = document.createElement('header');
  private readonly rail = document.createElement('aside');
  private readonly viewportSlot = document.createElement('div');
  private readonly transport = document.createElement('div');
  private readonly panel = document.createElement('aside');
  private readonly trigger = document.createElement('button');

  private readonly timer: number;
  private readonly unsubFeedback: () => void;
  private readonly slotObserver: ResizeObserver | null = null;
  private readonly onWindowResizeBound = () => this.syncViewportScale();
  private ctx: LiveSectionContext;
  private cfg: LiveTuneConfig;
  private lastSceneId: string | null = null;
  private lastActiveMgRef: object | null = null;

  private lod: StudioLod;
  private frameMode: StudioFrameMode = 'macbook';
  private railOpen = true;
  private railTab: StudioRailTab = 'scenes';
  private queueOpen = false;
  private advancedOpen = false;
  private previewIsolated = true;
  private comparing = false;
  private compareHold?: AbortController;
  private currentScale = 1;
  private lastRenderedInspectorSceneId: string | null = null;
  private lastRenderedPanelMode: 'inspector' | 'queue' | null = null;
  private lastRenderedRailTab: StudioRailTab | null = null;

  private sceneSearch = '';
  private readonly expandedAreas = new Set<LiveAreaId>();
  private readonly draftNotesByScene = new Map<string, string>();
  private vaultFilter: VaultFilter = { mode: 'parked', category: 'all', query: '' };
  private editingVaultNoteId: string | null = null;

  private notesCache: FeedbackNoteRecord[] = [];
  private editingQueueId: string | null = null;
  private queueStatus = '';
  private queueThumbUrls: Map<string, string> = new Map();
  private workspaceAvailable = false;

  private toast = '';
  private lastUndoNoteId: string | null = null;
  private toastTimer: number | null = null;
  private lastSkyTargetIndex = -1;
  private readonly detailTour = tourDirection(location.search);

  private sceneDefault(ctx: LiveSectionContext, sceneId?: string) {
    if (this.detailTour && ctx.id === 'minigame') {
      return resolveSceneLook(ctx.id, { minigameView: this.detailTour }, undefined, ctx.activeMinigameId);
    }
    const saved = sceneId && this.recordedCfgFor(sceneId);
    return saved || resolveSceneLook(ctx.id, {}, ctx.briefingPhase, ctx.activeMinigameId);
  }

  constructor(
    private readonly root: HTMLElement,
    private readonly store: StateStore,
    dream: DreamCanvas,
    private readonly ui?: AppShell,
  ) {
    this.bridge = new LiveGameRenderBridge(
      root, dream, ui?.parts.r.optics, ui?.parts.minigameHost, ui?.parts.wakeupCanvas, ui?.parts.dreamWorld,
    );
    this.nav = ui ? new LiveAreaNavigator(ui) : null;

    const fbSvc = ui?.getFeedbackServices();
    this.feedbackStore = fbSvc?.store ?? new FeedbackStore();
    this.getContextFn = fbSvc?.getContext ?? (async () => this.buildFallbackContext());
    this.captureShotFn = fbSvc?.captureScreenshot ?? (async () => null);
    this.getTelemetryFn = fbSvc?.getTelemetrySummary ?? (() => ({}));
    this.openF8Fn = fbSvc?.openFeedbackOverlay ?? (() => {});

    const initial = parseSceneUrl(window.location.search);
    const initialSpec = initial && this.nav ? this.nav.jumpToScene(initial.sceneId) : undefined;
    if (initialSpec) this.lastSceneId = initialSpec.id;

    this.ctx = detectLiveSection(root, store.getState());
    const activeScene = this.activeSceneSpec();
    this.expandedAreas.add(activeScene?.typeId ?? sectionToAreaId(this.ctx.id));
    this.cfg = this.sceneDefault(this.ctx);

    this.lod = window.innerWidth >= 1024 ? 'director' : 'cinema';
    this.store.setPersistenceSuppressed(this.previewIsolated);

    this.topbar.className = 'ds-topbar';
    this.topbar.setAttribute('aria-label', 'Director Studio toolbar');
    this.rail.className = 'ds-rail';
    this.rail.setAttribute('aria-label', 'Scene browser and Visual Vault');
    this.viewportSlot.className = 'ds-viewport-slot';
    this.viewportSlot.setAttribute('aria-hidden', 'true');
    this.transport.className = 'ds-transport';
    this.panel.id = 'live-tune-panel';
    this.panel.className = 'lt-panel';
    this.panel.setAttribute('aria-labelledby', 'live-tune-scene');

    this.trigger.type = 'button';
    this.trigger.className = 'lt-pill';
    this.trigger.setAttribute('aria-controls', 'live-tune-panel');
    this.trigger.title = 'Open Director Studio (Shift+T)';
    this.trigger.textContent = 'Director Studio [Shift+T]';
    this.trigger.onclick = () => this.setLod('director');

    document.body.prepend(this.topbar, this.rail, this.viewportSlot, this.transport);
    document.body.append(this.panel, this.trigger);
    window.addEventListener('resize', this.onWindowResizeBound);
    if (typeof ResizeObserver !== 'undefined') {
      this.slotObserver = new ResizeObserver(() => this.syncViewportScale());
      this.slotObserver.observe(this.viewportSlot);
    }

    this.bindGlobalEvents();
    this.unsubFeedback = this.feedbackStore.subscribe(() => { void this.refreshNotesCache(); });
    void this.migrateLegacyPicks();
    void this.refreshNotesCache();
    void this.probeWorkspaceEndpoint();

    this.timer = window.setInterval(() => this.followScene(), 180);
    this.applyBodyClasses();
    this.syncPreview();
    if (initialSpec?.transitionId) this.bridge.playTransition(initialSpec.transitionId);
    this.render();
    this.requestViewportResize();
  }

  private buildFallbackContext(): FeedbackContextSnapshot {
    const s = this.store.getState();
    return {
      capturedAtIso: new Date().toISOString(),
      url: window.location.href,
      viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio || 1 },
      screenSummary: this.ctx.label,
      gameState: { ...s },
      activeSurfaces: {},
      dialogue: null,
      optics: null,
      minigame: null,
      audio: { activeMusicCueLabel: '', muted: false, voiceEnabled: true, dialoguePacing: 'normal' },
      perf: null,
      recentConsole: [],
      recentTelemetryEvents: [],
    };
  }

  private bindGlobalEvents(): void {
    window.addEventListener('keydown', this.handleShortcut);
    window.addEventListener('i1419:qa-drawer-state', this.handleQaState);
    this.panel.addEventListener('keydown', (ev) => {
      const target = ev.target instanceof HTMLElement ? ev.target : null;
      const inInput = Boolean(target?.closest('input, textarea, select, [contenteditable="true"]'));
      if (inInput && (ev.metaKey || ev.ctrlKey) && ev.key === 'Enter' && target?.matches('[data-tune-scene-note]')) {
        ev.preventDefault();
        void this.recordDecision();
        return;
      }
      if (ev.key === 'Escape') {
        if (inInput && target) { target.blur(); return; }
        ev.preventDefault();
        this.setLod('cinema');
        return;
      }
      if (!inInput && this.isShortcut(ev)) {
        ev.preventDefault();
        this.setLod(this.lod === 'cinema' ? 'director' : 'cinema');
      }
    });
  }

  private isShortcut(ev: KeyboardEvent): boolean {
    return ev.shiftKey && ev.key.toLowerCase() === 't' && !ev.repeat;
  }

  private readonly handleShortcut = (ev: KeyboardEvent): void => {
    const target = ev.target instanceof HTMLElement ? ev.target : null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (this.isShortcut(ev)) {
      ev.preventDefault();
      this.setLod(this.lod === 'cinema' ? 'director' : 'cinema');
    }
  };

  private readonly handleQaState = (ev: Event): void => {
    const open = Boolean((ev as CustomEvent<{ open?: boolean }>).detail?.open);
    if (open && this.lod === 'director') {
      this.lod = 'qa';
      this.applyBodyClasses();
      this.renderTopBar();
      this.requestViewportResize();
    } else if (!open && this.lod === 'qa') {
      this.lod = 'director';
      this.applyBodyClasses();
      this.renderTopBar();
      this.requestViewportResize();
    }
  };

  private applyBodyClasses(): void {
    const active = this.lod !== 'cinema';
    document.body.classList.toggle('ds-studio-active', active);
    document.body.classList.toggle('ds-lod-director', this.lod === 'director');
    document.body.classList.toggle('ds-lod-qa', this.lod === 'qa');
    document.body.classList.toggle('ds-rail-collapsed', !this.railOpen);
    document.body.classList.toggle('ds-queue-open', this.queueOpen);
    document.body.dataset.dsFrame = this.frameMode;
    this.panel.hidden = !active;
    this.trigger.hidden = active;
  }

  private frameDimensions(): { width: number; height: number } {
    if (this.frameMode === '16x9') return { width: 1280, height: 720 };
    if (this.frameMode === 'phone') return { width: 844, height: 390 };
    return { width: 1440, height: 900 };
  }

  private syncViewportScale(): void {
    if (this.lod === 'cinema') {
      this.currentScale = 1;
      document.body.style.removeProperty('--ds-virtual-w');
      document.body.style.removeProperty('--ds-virtual-h');
      document.body.style.removeProperty('--ds-stage-scale');
      document.body.style.removeProperty('--ds-vp-cx');
      document.body.style.removeProperty('--ds-vp-cy');
      return;
    }
    const { width, height } = this.frameDimensions();
    const rect = this.viewportSlot.getBoundingClientRect();
    const availW = Math.max(200, rect.width - 16);
    const availH = Math.max(160, rect.height - 16);
    const scale = Math.min(availW / width, availH / height, 1);
    this.currentScale = scale;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    document.body.style.setProperty('--ds-virtual-w', `${width}px`);
    document.body.style.setProperty('--ds-virtual-h', `${height}px`);
    document.body.style.setProperty('--ds-stage-scale', scale.toFixed(4));
    document.body.style.setProperty('--ds-vp-cx', `${cx.toFixed(1)}px`);
    document.body.style.setProperty('--ds-vp-cy', `${cy.toFixed(1)}px`);
    const scaleEl = this.transport.querySelector<HTMLElement>('.ds-tr-scale');
    if (scaleEl) scaleEl.textContent = `${width}×${height} · ${Math.round(scale * 100)}%`;
  }

  private requestViewportResize(): void {
    requestAnimationFrame(() => {
      this.syncViewportScale();
      window.dispatchEvent(new Event('resize'));
    });
  }

  setLod(next: StudioLod): void {
    if (this.lod === next) return;
    this.lod = next;
    this.applyBodyClasses();
    if (next === 'qa') {
      window.dispatchEvent(new CustomEvent('i1419:qa-drawer', { detail: { open: true } }));
    } else {
      window.dispatchEvent(new CustomEvent('i1419:qa-drawer', { detail: { open: false } }));
    }
    this.render();
    this.requestViewportResize();
  }

  toggle(forceOpen?: boolean): void {
    if (forceOpen === true) this.setLod(this.lod === 'cinema' ? 'director' : this.lod);
    else if (forceOpen === false) this.setLod('cinema');
    else this.setLod(this.lod === 'cinema' ? 'director' : 'cinema');
  }

  private async migrateLegacyPicks(): Promise<void> {
    const legacy = loadSceneLooks();
    const keys = Object.keys(legacy);
    if (!keys.length) return;
    const existing = await this.feedbackStore.listNotes();
    const alreadyHasIds = new Set(existing.map((n) => n.directorReview?.sceneId).filter(Boolean));
    for (const key of keys) {
      const pick = legacy[key];
      const sceneId = pick.specificSceneId ?? key;
      if (alreadyHasIds.has(sceneId)) continue;
      const areaId = pick.sceneTypeId ?? 'opening';
      const area = LIVE_AREAS.find((a) => a.id === areaId);
      const nowIso = pick.updatedAt ?? new Date().toISOString();
      await this.feedbackStore.saveNote({
        id: makeId(),
        sessionId: this.feedbackStore.getSessionId(),
        createdAtIso: nowIso,
        updatedAtIso: nowIso,
        comment: pick.note ?? '',
        categories: ['visual'],
        pin: null,
        screenshotBlob: null,
        screenshotMime: null,
        screenshotWidth: 0,
        screenshotHeight: 0,
        context: await this.getContextFn(),
        directorReview: {
          kind: 'decision',
          sceneId,
          areaId,
          areaTitle: area?.title ?? areaId,
          sceneLabel: pick.sceneLabel ?? sceneId,
          sectionKey: key,
          lookLabel: pick.lookLabel ?? 'Saved Pick',
          settingsDiff: [],
          warmthPct: pick.warmthPct,
          configSnapshot: { ...pick },
        },
      });
    }
    clearAllSceneLooks();
  }

  private async refreshNotesCache(): Promise<void> {
    this.notesCache = await this.feedbackStore.listNotes();
    this.renderTopBar();
    this.renderRail();
    if (this.queueOpen) this.renderQueue();
    else this.renderInspector();
  }

  private async probeWorkspaceEndpoint(): Promise<void> {
    try {
      const res = await fetch('/__dev/feedback/status', { method: 'GET' });
      if (res.ok) {
        const data = (await res.json()) as { ok?: boolean };
        this.workspaceAvailable = Boolean(data?.ok);
      }
    } catch {
      this.workspaceAvailable = false;
    }
    if (this.queueOpen) this.renderQueue();
  }

  private activeSceneSpec() {
    return findSceneByContext(this.ctx, this.store.getState().shift, this.lastSceneId);
  }

  private activeSceneId(): string {
    return this.activeSceneSpec()?.id ?? this.ctx.key;
  }

  private recordedDecisionFor(sceneId: string): FeedbackNoteRecord | undefined {
    for (let i = this.notesCache.length - 1; i >= 0; i--) {
      const n = this.notesCache[i];
      if (n.directorReview?.kind === 'decision' && n.directorReview.sceneId === sceneId) return n;
    }
    return undefined;
  }

  private recordedSceneIds(): Set<string> {
    const out = new Set<string>();
    for (const n of this.notesCache) {
      if (n.directorReview?.kind === 'decision') out.add(n.directorReview.sceneId);
    }
    return out;
  }

  private recordedCfgFor(sceneId: string): LiveTuneConfig | null {
    const rec = this.recordedDecisionFor(sceneId);
    const snap = rec?.directorReview?.configSnapshot as Partial<LiveTuneConfig> | undefined;
    if (!snap) return null;
    const restored = resolveSceneLook(this.ctx.id, snap, this.ctx.briefingPhase, this.ctx.activeMinigameId);
    // Keep retired notes in the review queue without marking the fallback as an approved pick.
    return this.ctx.id === 'minigame' && snap.minigameView && snap.minigameView !== restored.minigameView ? null : restored;
  }

  private followScene(): void {
    const next = detectLiveSection(this.root, this.store.getState());
    const activeMgRef = this.ui?.parts.minigameHost.getActiveMinigame() ?? null;
    const mgChanged = activeMgRef !== this.lastActiveMgRef;
    this.lastActiveMgRef = activeMgRef;
    if (next.key === this.ctx.key && next.briefingPhase === this.ctx.briefingPhase && next.warmthPct === this.ctx.warmthPct) {
      if (mgChanged && next.id === 'minigame') this.syncPreview();
      return;
    }
    const keyChanged = next.key !== this.ctx.key || next.briefingPhase !== this.ctx.briefingPhase;
    this.ctx = next;
    if (keyChanged) {
      this.comparing = false;
      this.compareHold?.abort();
      this.bridge.setTitleBlackHolePreview(false);
      const spec = this.activeSceneSpec();
      if (spec) this.expandedAreas.add(spec.typeId);
      this.cfg = this.sceneDefault(next, this.activeSceneId());
      this.syncPreview();
      this.render();
    } else {
      this.syncPreview();
      const out = this.panel.querySelector<HTMLOutputElement>('[data-tune-warmth-out]');
      if (out) out.textContent = `${next.warmthPct}%`;
    }
  }

  private curatedLooks() {
    if (this.ctx.id === 'overseer_briefing') {
      return proposalsForPhase(this.ctx.briefingPhase).map((p, index) => ({
        id: String(index),
        label: p.label,
        cfg: resolveSceneLook(this.ctx.id, { overseerProposal: p.id }, this.ctx.briefingPhase),
        vaultId: undefined as string | undefined,
      }));
    }
    if (this.ctx.id === 'minigame') {
      const mgId = this.ctx.activeMinigameId ?? 'wave_shaper';
      const entry = findMinigameViewEntry(mgId);
      const items = entry.choices.map((c) => {
        const vals: Partial<LiveTuneConfig> = { minigameView: c.key };
        return {
          id: c.key,
          label: c.key === '0' ? '0 · Approved build' : `${c.badge} · ${c.name}`,
          cfg: resolveSceneLook(this.ctx.id, vals, this.ctx.briefingPhase, mgId),
          vaultId: c.key === '0' ? undefined : `mg_concept:${mgId}:${c.key}`,
        };
      });
      return items;
    }
    const sky = this.ctx.id === 'sky_optics';
    const base = sky ? (this.store.getState().shift === 1 ? '0 · Canon · Liquid Glass' : '0 · Canon · Liquid Glass + Travelling Caustic') : '0 · Current Build';
    const options = sky && this.store.getState().shift === 1 ? [] : LIVE_SCENE_LOOKS[this.ctx.id].looks;
    return [{ label: base, values: {} }, ...options]
      .map(({ label, values }, index) => ({
        id: String(index),
        label,
        cfg: resolveSceneLook(this.ctx.id, values, this.ctx.briefingPhase, this.ctx.activeMinigameId),
        vaultId: undefined as string | undefined,
      }));
  }

  private currentLook() {
    const looks = this.curatedLooks();
    return looks.find(({ cfg }) => sameFullLook(this.ctx.id, cfg, this.cfg, this.ctx.activeMinigameId))
      ?? { id: 'custom', label: 'Custom', cfg: this.cfg, vaultId: undefined };
  }

  private syncPreview(): void {
    const effective = this.comparing
      ? resolveSceneLook(this.ctx.id, {}, this.ctx.briefingPhase, this.ctx.activeMinigameId)
      : this.cfg;
    this.bridge.sync(this.ctx, effective);
  }

  private computeSettingsDiff(cfg: LiveTuneConfig): DirectorReviewDiffItem[] {
    const base = createOriginalTuneConfig();
    const diff: DirectorReviewDiffItem[] = [];
    for (const key of visibleLookFields(this.ctx.id, cfg, this.ctx.activeMinigameId)) {
      if (cfg[key] !== base[key]) {
        const opt = fieldOptions(key, cfg, this.ctx.briefingPhase, this.ctx.activeMinigameId)
          .find((o) => o.id === cfg[key]);
        diff.push({ label: LOOK_FIELDS[key].label, value: opt?.label ?? String(cfg[key]), code: String(cfg[key]) });
      }
    }
    for (const ctrl of visibleFineTuneControls(this.ctx.id, cfg, this.ctx.activeMinigameId)) {
      if (cfg[ctrl.key] !== base[ctrl.key]) {
        diff.push({ label: ctrl.label, value: formatFineTuneValue(ctrl, cfg[ctrl.key]), code: ctrl.key });
      }
    }
    return diff;
  }

  private async saveReviewRecord(kind: DirectorReviewKind, extra: {
    comment: string;
    lookLabel?: string;
    vaultItem?: VisualVaultItem;
    sourceSceneId?: string;
    targetSceneId?: string;
    pruneAlternatives?: boolean;
  }): Promise<FeedbackNoteRecord> {
    const sceneId = this.activeSceneId();
    const spec = this.activeSceneSpec();
    const areaId = spec?.typeId ?? sectionToAreaId(this.ctx.id);
    const area = LIVE_AREAS.find((a) => a.id === areaId);
    const ctxSnap = await this.getContextFn();
    const shot = await this.captureShotFn();
    const nowIso = new Date().toISOString();
    const curLook = this.currentLook();
    const record: FeedbackNoteRecord = {
      id: makeId(),
      sessionId: this.feedbackStore.getSessionId(),
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
      comment: extra.comment,
      categories: ['visual'],
      pin: null,
      screenshotBlob: shot?.blob ?? null,
      screenshotMime: shot?.mime ?? null,
      screenshotWidth: shot?.width ?? 0,
      screenshotHeight: shot?.height ?? 0,
      context: ctxSnap,
      directorReview: {
        kind,
        sceneId,
        areaId,
        areaTitle: area?.title ?? areaId,
        sceneLabel: spec?.label ?? this.ctx.label,
        sectionKey: this.ctx.key,
        lookLabel: extra.lookLabel ?? curLook.label,
        proposalId: this.ctx.id === 'overseer_briefing' ? this.cfg.overseerProposal : undefined,
        settingsDiff: this.computeSettingsDiff(this.cfg),
        warmthPct: this.ctx.warmthPct,
        pruneAlternatives: extra.pruneAlternatives,
        vaultItemId: extra.vaultItem?.id,
        vaultItemLabel: extra.vaultItem?.label,
        sourceSceneId: extra.sourceSceneId,
        targetSceneId: extra.targetSceneId,
        configSnapshot: pickSceneLook(this.ctx.id, this.cfg, this.ctx.activeMinigameId) as Record<string, unknown>,
      },
    };
    const existingDec = kind === 'decision' ? this.recordedDecisionFor(sceneId) : undefined;
    if (existingDec) {
      await this.feedbackStore.updateNote(existingDec.id, {
        comment: record.comment,
        directorReview: record.directorReview,
      });
      return existingDec;
    }
    await this.feedbackStore.saveNote(record);
    return record;
  }

  private flashToast(message: string, undoId: string | null = null): void {
    this.toast = message;
    this.lastUndoNoteId = undoId;
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toast = '';
      this.lastUndoNoteId = null;
      this.toastTimer = null;
      this.panel.querySelector('.ds-toast')?.remove();
    }, 4500);
    if (!this.queueOpen) this.renderInspector();
  }

  private async recordDecision(): Promise<void> {
    const sceneId = this.activeSceneId();
    const note = (this.draftNotesByScene.get(sceneId) ?? '').trim();
    const hadExisting = Boolean(this.recordedDecisionFor(sceneId));
    const saved = await this.saveReviewRecord('decision', { comment: note, pruneAlternatives: true });
    this.flashToast(hadExisting ? '✓ Decision updated' : '✓ Decision recorded', hadExisting ? null : saved.id);
  }

  private async addNoteOnly(): Promise<void> {
    const sceneId = this.activeSceneId();
    const note = (this.draftNotesByScene.get(sceneId) ?? '').trim();
    if (!note) {
      this.panel.querySelector<HTMLTextAreaElement>('[data-tune-scene-note]')?.focus();
      return;
    }
    const saved = await this.saveReviewRecord('note', { comment: note });
    this.draftNotesByScene.set(sceneId, '');
    this.flashToast('✓ Note added to queue', saved.id);
  }

  private async parkActiveItem(explicitId?: string): Promise<void> {
    const item = explicitId ? findVaultItem(explicitId) : findMatchingVaultItem(this.ctx, this.cfg);
    if (!item) return;
    const sceneId = this.activeSceneId();
    const note = (this.draftNotesByScene.get(sceneId) ?? '').trim();
    this.vaultStore.parkItem(item.id, { sourceSceneId: sceneId, note });
    await this.saveReviewRecord('vault_park', {
      comment: note || `Park and unassign from ${this.activeSceneSpec()?.label ?? sceneId}.`,
      vaultItem: item,
      sourceSceneId: sceneId,
    });
    if (!explicitId) {
      this.cfg = resolveSceneLook(this.ctx.id, {}, this.ctx.briefingPhase);
      this.syncPreview();
    }
    this.flashToast(`✓ Parked "${item.label}" in Vault`);
    this.render();
  }

  private async assignVaultItemHere(itemId: string): Promise<void> {
    const item = findVaultItem(itemId);
    if (!item) return;
    const sceneId = this.activeSceneId();
    this.vaultStore.assignItem(item.id, sceneId);
    if (item.previewSectionId === this.ctx.id) {
      this.cfg = resolveSceneLook(this.ctx.id, { ...this.cfg, ...item.previewPatch }, this.ctx.briefingPhase);
      this.syncPreview();
    }
    await this.saveReviewRecord('vault_assign', {
      comment: `Assign/adapt "${item.label}" for ${this.activeSceneSpec()?.label ?? sceneId}.`,
      vaultItem: item,
      targetSceneId: sceneId,
    });
    this.flashToast(`✓ Assigned "${item.label}" here`);
    this.render();
  }

  private previewVaultItem(itemId: string): void {
    const item = findVaultItem(itemId);
    if (!item) return;
    if (item.customPreviewAction === 'title_black_hole') {
      if (this.ctx.id !== 'title' && this.nav) {
        this.lastSceneId = 'title';
        this.nav.jumpToScene('title');
        this.ctx = detectLiveSection(this.root, this.store.getState());
      }
      this.bridge.setTitleBlackHolePreview(true);
      this.flashToast('✓ Previewing parked Black Hole on Title');
      this.render();
      return;
    }
    this.bridge.setTitleBlackHolePreview(false);
    if (item.previewSectionId !== this.ctx.id && this.nav) {
      const targetSceneId = item.originSceneId
        ?? (item.previewSectionId === 'minigame' ? 'mg_wave_shaper'
          : item.previewSectionId === 'dream_hub' ? 'dream_hub_s1'
          : item.previewSectionId === 'sibling_comms' ? 'comms_hub'
          : item.previewSectionId === 'sky_optics' ? 'sky_s1'
          : item.previewSectionId === 'hibernation' ? 'cryo_sleep'
          : undefined);
      if (targetSceneId) {
        this.lastSceneId = targetSceneId;
        this.nav.jumpToScene(targetSceneId);
        this.ctx = detectLiveSection(this.root, this.store.getState());
      }
    }
    this.cfg = resolveSceneLook(this.ctx.id, { ...this.cfg, ...item.previewPatch }, this.ctx.briefingPhase);
    this.syncPreview();
    this.render();
  }

  private jumpToScene(sceneId: string): void {
    if (!this.nav) return;
    this.bridge.setTitleBlackHolePreview(false);
    const spec = this.nav.jumpToScene(sceneId);
    if (!spec) return;
    this.lastSceneId = spec.id;
    this.expandedAreas.add(spec.typeId);
    this.ctx = detectLiveSection(this.root, this.store.getState());
    this.cfg = this.sceneDefault(this.ctx, spec.id);
    this.comparing = false;
    this.syncPreview();
    if (spec.transitionId) this.bridge.playTransition(spec.transitionId);
    this.render();
  }

  private stepScene(delta: number): void {
    const spec = this.activeSceneSpec();
    const list = scenesForType(spec?.typeId ?? sectionToAreaId(this.ctx.id));
    if (!list.length) return;
    const idx = Math.max(0, list.findIndex((s) => s.id === spec?.id));
    const next = list[(idx + delta + list.length) % list.length];
    if (next) this.jumpToScene(next.id);
  }

  private render(): void {
    this.renderTopBar();
    this.renderRail();
    this.renderTransport();
    if (this.queueOpen) this.renderQueue();
    else this.renderInspector();
  }

  private renderTopBar(): void {
    this.topbar.innerHTML = renderTopBarHtml({
      lod: this.lod,
      frameMode: this.frameMode,
      previewIsolated: this.previewIsolated,
      railOpen: this.railOpen,
      railTab: this.railTab,
      parkedCount: this.vaultStore.parkedCount(),
      queueCount: this.notesCache.length,
      queueOpen: this.queueOpen,
    });
    this.topbar.querySelectorAll<HTMLButtonElement>('[data-ds-lod]').forEach((btn) => {
      btn.onclick = () => this.setLod(btn.dataset.dsLod as StudioLod);
    });
    this.topbar.querySelectorAll<HTMLButtonElement>('[data-ds-frame-mode]').forEach((btn) => {
      btn.onclick = () => {
        this.frameMode = btn.dataset.dsFrameMode as StudioFrameMode;
        this.applyBodyClasses();
        this.renderTopBar();
        this.requestViewportResize();
      };
    });
    this.topbar.querySelector<HTMLButtonElement>('[data-ds-toggle-rail]')!.onclick = () => {
      this.railOpen = !this.railOpen;
      this.applyBodyClasses();
      this.renderTopBar();
      this.requestViewportResize();
    };
    this.topbar.querySelector<HTMLButtonElement>('[data-ds-toggle-isolated]')!.onclick = () => {
      this.previewIsolated = !this.previewIsolated;
      this.store.setPersistenceSuppressed(this.previewIsolated);
      this.renderTopBar();
    };
    this.topbar.querySelector<HTMLButtonElement>('[data-ds-open-vault]')!.onclick = () => {
      this.railOpen = true;
      this.railTab = 'vault';
      this.applyBodyClasses();
      this.renderTopBar();
      this.renderRail();
      this.requestViewportResize();
    };
    this.topbar.querySelector<HTMLButtonElement>('[data-ds-toggle-queue]')!.onclick = () => {
      this.queueOpen = !this.queueOpen;
      this.applyBodyClasses();
      this.renderTopBar();
      if (this.queueOpen) this.renderQueue();
      else this.renderInspector();
      this.requestViewportResize();
    };
  }

  private renderRail(): void {
    const prevRailScroll = this.lastRenderedRailTab === this.railTab
      ? (this.rail.querySelector<HTMLElement>('.ds-rail-body')?.scrollTop ?? 0)
      : 0;
    const activeSpec = this.activeSceneSpec();
    const parkedCount = this.vaultStore.parkedCount();
    const tabs = `<div class="ds-rail-tabs" role="tablist">
      <button type="button" class="ds-seg-btn ${this.railTab === 'scenes' ? 'is-active' : ''}" data-ds-rail-tab="scenes">Scenes (62)</button>
      <button type="button" class="ds-seg-btn ${this.railTab === 'vault' ? 'is-active' : ''}" data-ds-rail-tab="vault">Vault (${parkedCount})</button>
    </div>`;
    const body = this.railTab === 'scenes'
      ? renderSceneTreeHtml({
          activeSceneId: activeSpec?.id ?? '',
          searchQuery: this.sceneSearch,
          expandedAreas: this.expandedAreas,
          recordedSceneIds: this.recordedSceneIds(),
          parkedCountByScene: (id) => this.vaultStore.parkedCountForScene(id),
        })
      : renderVisualVaultHtml({
          filter: this.vaultFilter,
          entries: this.vaultStore.listAll(this.vaultFilter),
          parkedCount,
          activeSceneId: this.activeSceneId(),
          activeSceneLabel: activeSpec?.label ?? this.ctx.label,
          editingNoteId: this.editingVaultNoteId,
        });
    this.rail.innerHTML = `${tabs}<div class="ds-rail-body">${body}</div>`;
    const nextRailBody = this.rail.querySelector<HTMLElement>('.ds-rail-body');
    if (nextRailBody && prevRailScroll > 0) nextRailBody.scrollTop = prevRailScroll;
    this.lastRenderedRailTab = this.railTab;

    this.rail.querySelectorAll<HTMLButtonElement>('[data-ds-rail-tab]').forEach((b) => {
      b.onclick = () => { this.railTab = b.dataset.dsRailTab as StudioRailTab; this.renderRail(); this.renderTopBar(); };
    });
    const sceneSearch = this.rail.querySelector<HTMLInputElement>('[data-ds-scene-search]');
    if (sceneSearch) {
      sceneSearch.oninput = () => { this.sceneSearch = sceneSearch.value; this.renderRail(); const el = this.rail.querySelector<HTMLInputElement>('[data-ds-scene-search]'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } };
    }
    // Expanding/collapsing a group NEVER launches a scene.
    this.rail.querySelectorAll<HTMLButtonElement>('[data-ds-toggle-area]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.dsToggleArea as LiveAreaId;
        if (this.expandedAreas.has(id)) this.expandedAreas.delete(id);
        else this.expandedAreas.add(id);
        this.renderRail();
      };
    });
    this.rail.querySelectorAll<HTMLButtonElement>('[data-ds-jump-scene]').forEach((b) => {
      b.onclick = () => this.jumpToScene(b.dataset.dsJumpScene!);
    });
    this.rail.querySelectorAll<HTMLButtonElement>('[data-vault-mode]').forEach((b) => {
      b.onclick = () => { this.vaultFilter.mode = b.dataset.vaultMode as 'parked' | 'all'; this.renderRail(); };
    });
    this.rail.querySelectorAll<HTMLButtonElement>('[data-vault-cat]').forEach((b) => {
      b.onclick = () => { this.vaultFilter.category = b.dataset.vaultCat as VaultFilter['category']; this.renderRail(); };
    });
    const vSearch = this.rail.querySelector<HTMLInputElement>('[data-vault-search]');
    if (vSearch) {
      vSearch.oninput = () => { this.vaultFilter.query = vSearch.value; this.renderRail(); const el = this.rail.querySelector<HTMLInputElement>('[data-vault-search]'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } };
    }
    this.rail.querySelectorAll<HTMLButtonElement>('[data-vault-preview]').forEach((b) => {
      b.onclick = () => this.previewVaultItem(b.dataset.vaultPreview!);
    });
    this.rail.querySelectorAll<HTMLButtonElement>('[data-vault-park]').forEach((b) => {
      b.onclick = () => void this.parkActiveItem(b.dataset.vaultPark!);
    });
    this.rail.querySelectorAll<HTMLButtonElement>('[data-vault-assign]').forEach((b) => {
      b.onclick = () => void this.assignVaultItemHere(b.dataset.vaultAssign!);
    });
    this.rail.querySelectorAll<HTMLButtonElement>('[data-vault-restore]').forEach((b) => {
      b.onclick = () => { this.vaultStore.restoreToOrigin(b.dataset.vaultRestore!); this.render(); };
    });
    this.rail.querySelectorAll<HTMLButtonElement>('[data-vault-note-edit]').forEach((b) => {
      b.onclick = () => { this.editingVaultNoteId = b.dataset.vaultNoteEdit!; this.renderRail(); };
    });
    this.rail.querySelectorAll<HTMLButtonElement>('[data-vault-note-cancel]').forEach((b) => {
      b.onclick = () => { this.editingVaultNoteId = null; this.renderRail(); };
    });
    this.rail.querySelectorAll<HTMLButtonElement>('[data-vault-note-save]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.vaultNoteSave!;
        const val = this.rail.querySelector<HTMLTextAreaElement>(`[data-vault-note-input="${id}"]`)?.value ?? '';
        this.vaultStore.updateNote(id, val);
        this.editingVaultNoteId = null;
        this.renderRail();
      };
    });
  }

  private renderTransport(): void {
    const sceneId = this.activeSceneId();
    const recCfg = this.recordedCfgFor(sceneId);
    const isLiveDefault = sameFullLook(this.ctx.id, this.cfg, resolveSceneLook(this.ctx.id, {}, this.ctx.briefingPhase, this.ctx.activeMinigameId), this.ctx.activeMinigameId);
    const matchesRec = recCfg ? sameFullLook(this.ctx.id, this.cfg, recCfg, this.ctx.activeMinigameId) : false;
    const statusKind = matchesRec ? 'recorded' : isLiveDefault ? 'live' : 'preview';
    const statusText = this.comparing ? 'LIVE · COMPARING' : matchesRec ? 'RECORDED' : isLiveDefault ? 'LIVE' : 'PREVIEW';
    const parkable = findMatchingVaultItem(this.ctx, this.cfg);
    const dims = this.frameDimensions();
    this.transport.innerHTML = renderTransportHtml({
      statusKind,
      statusText,
      sceneLabel: this.activeSceneSpec()?.label ?? this.ctx.label,
      frameReadout: `${dims.width}×${dims.height} · ${Math.round(this.currentScale * 100)}%`,
      canCompare: !isLiveDefault,
      comparing: this.comparing,
      canReplay: hasReplayAction(this.ctx.id, this.cfg, this.ctx.briefingPhase),
      parkableLabel: parkable?.label ?? null,
    });
    const cmpBtn = this.transport.querySelector<HTMLButtonElement>('[data-ds-compare]');
    if (cmpBtn) {
      cmpBtn.onpointerdown = (event) => {
        if (event.button !== 0 || !event.isPrimary || this.comparing) return;
        // The toolbar replaces the pressed button when it redraws. Track release
        // on the window so a drag, cancellation or lost focus always ends comparison.
        this.compareHold?.abort();
        const hold = this.compareHold = new AbortController();
        const end = (release: PointerEvent | Event) => {
          if ('pointerId' in release && release.pointerId !== event.pointerId) return;
          hold.abort();
          if (!this.comparing) return;
          this.comparing = false;
          this.syncPreview();
          this.renderTransport();
        };
        window.addEventListener('pointerup', end, { signal: hold.signal, capture: true });
        window.addEventListener('pointercancel', end, { signal: hold.signal, capture: true });
        window.addEventListener('blur', end, { signal: hold.signal });
        this.comparing = true;
        this.syncPreview();
        this.renderTransport();
      };
    }
    this.transport.querySelector<HTMLButtonElement>('[data-ds-replay]')?.addEventListener('click', () => {
      this.bridge.replayAnimation(this.ctx, this.cfg);
    });
    this.transport.querySelector<HTMLButtonElement>('[data-ds-park-active]')?.addEventListener('click', () => {
      void this.parkActiveItem();
    });
    this.transport.querySelector<HTMLButtonElement>('[data-ds-quick-f8]')?.addEventListener('click', () => {
      this.openF8Fn('capture');
    });
  }

  private renderInspector(): void {
    const spec = this.activeSceneSpec();
    const areaId = spec?.typeId ?? sectionToAreaId(this.ctx.id);
    const area = LIVE_AREAS.find((a) => a.id === areaId);
    const list = scenesForType(areaId);
    const sceneIdx = Math.max(0, list.findIndex((s) => s.id === spec?.id));
    const sceneId = this.activeSceneId();
    const keepInspScroll = this.lastRenderedPanelMode === 'inspector' && this.lastRenderedInspectorSceneId === sceneId;
    const prevInspScroll = keepInspScroll
      ? (this.panel.querySelector<HTMLElement>('.ds-insp-scroll')?.scrollTop ?? 0)
      : 0;
    const activeNote = document.activeElement instanceof HTMLTextAreaElement && document.activeElement.matches('[data-tune-scene-note]') && this.panel.contains(document.activeElement)
      ? { start: document.activeElement.selectionStart, end: document.activeElement.selectionEnd }
      : null;
    const rec = this.recordedDecisionFor(sceneId);
    const recCfg = this.recordedCfgFor(sceneId);
    const curLook = this.currentLook();
    const isLiveDefault = sameFullLook(this.ctx.id, this.cfg, resolveSceneLook(this.ctx.id, {}, this.ctx.briefingPhase, this.ctx.activeMinigameId), this.ctx.activeMinigameId);
    const matchesRec = recCfg ? sameFullLook(this.ctx.id, this.cfg, recCfg, this.ctx.activeMinigameId) : false;

    const statusTone: 'live' | 'preview' | 'recorded' = matchesRec ? 'recorded' : isLiveDefault ? 'live' : 'preview';
    const statusLine = rec
      ? (matchesRec ? `RECORDED · ${rec.directorReview?.lookLabel ?? curLook.label}` : `PREVIEWING ${curLook.label} · ${rec.directorReview?.lookLabel} recorded`)
      : (isLiveDefault ? 'LIVE · Current build default' : `PREVIEW · ${curLook.label}`);
    const primaryCtaLabel = rec
      ? (matchesRec ? 'Update Decision Note' : `Replace Decision with ${curLook.label.split(' · ')[0]}`)
      : 'Record Decision';

    const primFields = primaryLookFields(this.ctx.id);
    const advFields = visibleLookFields(this.ctx.id, this.cfg, this.ctx.activeMinigameId).filter((k) => !primFields.includes(k));
    const fineControls = visibleFineTuneControls(this.ctx.id, this.cfg, this.ctx.activeMinigameId);
    const parkable = findMatchingVaultItem(this.ctx, this.cfg) ?? null;
    const activePersona = this.store.getState().activeDreamPersonaId;
    const activePruned = this.store.getState().prunedPersonas.includes(activePersona);

    this.panel.innerHTML = renderInspectorHtml({
      areaTitle: area?.title ?? this.ctx.id,
      sceneLabel: spec?.label ?? this.ctx.label,
      sceneIndex: sceneIdx,
      sceneCount: Math.max(1, list.length),
      ctx: this.ctx,
      cfg: this.cfg,
      statusLine,
      statusTone,
      looks: this.curatedLooks().map((lk) => ({
        id: lk.id,
        label: lk.label,
        isSelected: curLook.id === lk.id,
        isRecorded: Boolean(recCfg && sameFullLook(this.ctx.id, lk.cfg, recCfg, this.ctx.activeMinigameId)),
        isParked: Boolean(lk.vaultId && this.vaultStore.isParked(lk.vaultId)),
        vaultId: lk.vaultId,
      })),
      primaryFields: primFields,
      advancedFields: advFields,
      fineControls,
      fieldOptionsHtml: (key: LookFieldKey) => {
        const opts = fieldOptions(key, this.cfg, this.ctx.briefingPhase, this.ctx.activeMinigameId);
        return opts.map((o) => `<option value="${escapeTuneHtml(String(o.id))}" ${this.cfg[key] === o.id ? 'selected' : ''}>${escapeTuneHtml(o.label)}</option>`).join('');
      },
      fieldMeta: (key: LookFieldKey) => {
        const opts = fieldOptions(key, this.cfg, this.ctx.briefingPhase, this.ctx.activeMinigameId);
        return { count: opts.length, selectedIndex: Math.max(0, opts.findIndex((o) => o.id === this.cfg[key])) };
      },
      advancedOpen: this.advancedOpen,
      warmthPct: this.ctx.warmthPct,
      showWarmth: ['sky', 'comms', 'dream_dialogue', 'dream_hub', 'minigames'].includes(areaId),
      activePruned,
      showPruned: areaId === 'dream_dialogue',
      skyTargets: areaId === 'sky' ? [...ANOMALY_LABELS.entries()].map(([id, label]) => ({ id, label })) : [],
      showTransitions: areaId === 'cryo',
      noteDraft: this.draftNotesByScene.get(sceneId) ?? rec?.comment ?? '',
      primaryCtaLabel,
      hasRecordedDecision: Boolean(rec),
      recordedNoteMatches: true,
      parkableItem: parkable,
      toast: this.toast,
      canUndo: Boolean(this.lastUndoNoteId),
    });
    const nextInspScroll = this.panel.querySelector<HTMLElement>('.ds-insp-scroll');
    if (nextInspScroll && prevInspScroll > 0) nextInspScroll.scrollTop = prevInspScroll;
    if (activeNote) {
      const restored = this.panel.querySelector<HTMLTextAreaElement>('[data-tune-scene-note]');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(activeNote.start, activeNote.end);
      }
    }
    this.lastRenderedInspectorSceneId = sceneId;
    this.lastRenderedPanelMode = 'inspector';

    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-look]').forEach((btn) => {
      btn.onclick = () => {
        const lk = this.curatedLooks().find((item) => item.id === btn.dataset.tuneLook);
        if (!lk) return;
        this.cfg = lk.cfg;
        this.syncPreview();
        this.renderTransport();
        this.renderInspector();
      };
    });
    this.panel.querySelectorAll<HTMLSelectElement>('[data-tune-field]').forEach((sel) => {
      sel.onchange = () => {
        const key = sel.dataset.tuneField as LookFieldKey;
        const raw = sel.value;
        const val = key === 'dreamLens' ? Number(raw) : raw;
        this.cfg = resolveSceneLook(this.ctx.id, { ...this.cfg, [key]: val }, this.ctx.briefingPhase, this.ctx.activeMinigameId);
        this.syncPreview();
        this.renderTransport();
        this.renderInspector();
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-field-step]').forEach((btn) => {
      btn.onclick = () => {
        const [keyRaw, deltaRaw] = (btn.dataset.tuneFieldStep ?? '').split(':');
        const key = keyRaw as LookFieldKey;
        const delta = Number(deltaRaw);
        const opts = fieldOptions(key, this.cfg, this.ctx.briefingPhase, this.ctx.activeMinigameId);
        if (opts.length === 0 || !Number.isFinite(delta)) return;
        const curIdx = Math.max(0, opts.findIndex((o) => o.id === this.cfg[key]));
        const nextIdx = (curIdx + delta + opts.length) % opts.length;
        this.cfg = resolveSceneLook(
          this.ctx.id,
          { ...this.cfg, [key]: opts[nextIdx].id },
          this.ctx.briefingPhase,
          this.ctx.activeMinigameId,
        );
        this.syncPreview();
        this.renderTransport();
        this.renderInspector();
      };
    });
    this.panel.querySelectorAll<HTMLInputElement>('[data-tune-fine]').forEach((inp) => {
      inp.oninput = () => {
        const key = inp.dataset.tuneFine as FineTuneFieldKey;
        this.cfg = resolveSceneLook(this.ctx.id, { ...this.cfg, [key]: Number(inp.value) }, this.ctx.briefingPhase, this.ctx.activeMinigameId);
        const ctrl = visibleFineTuneControls(this.ctx.id, this.cfg, this.ctx.activeMinigameId).find((c) => c.key === key);
        const out = this.panel.querySelector<HTMLOutputElement>(`[data-tune-fine-out="${key}"]`);
        if (ctrl && out) out.textContent = formatFineTuneValue(ctrl, this.cfg[key]);
        this.syncPreview();
        this.renderTransport();
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-toggle]').forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.tuneToggle as 'dreamSplitCompare' | 'dreamAutoGlide';
        this.cfg = resolveSceneLook(this.ctx.id, { ...this.cfg, [key]: !this.cfg[key] }, this.ctx.briefingPhase, this.ctx.activeMinigameId);
        this.syncPreview();
        this.renderTransport();
        this.renderInspector();
      };
    });
    this.panel.querySelector<HTMLButtonElement>('[data-ds-toggle-adv]')?.addEventListener('click', () => {
      this.advancedOpen = !this.advancedOpen;
      this.renderInspector();
    });
    const noteEl = this.panel.querySelector<HTMLTextAreaElement>('[data-tune-scene-note]');
    if (noteEl) {
      noteEl.oninput = () => { this.draftNotesByScene.set(sceneId, noteEl.value); };
    }
    this.panel.querySelector<HTMLInputElement>('[data-tune-warmth]')?.addEventListener('input', (ev) => {
      const val = Number((ev.target as HTMLInputElement).value);
      this.nav?.setWarmth(val);
      const out = this.panel.querySelector<HTMLOutputElement>('[data-tune-warmth-out]');
      if (out) out.textContent = `${val}%`;
    });
    this.panel.querySelector<HTMLButtonElement>('[data-tune-pruned]')?.addEventListener('click', () => {
      this.nav?.setDreamPersona(activePersona, !activePruned);
      this.renderInspector();
    });
    this.panel.querySelector<HTMLSelectElement>('[data-tune-sky-target]')?.addEventListener('change', (ev) => {
      const val = (ev.target as HTMLSelectElement).value;
      if (val) {
        this.lastSkyTargetIndex = [...ANOMALY_LABELS.keys()].indexOf(val);
        this.nav?.slewToSkyTarget(val);
      }
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-sky-target-step]').forEach((btn) => {
      btn.onclick = () => {
        const keys = [...ANOMALY_LABELS.keys()];
        if (keys.length === 0) return;
        const delta = Number(btn.dataset.tuneSkyTargetStep);
        if (!Number.isFinite(delta)) return;
        const nextIdx = this.lastSkyTargetIndex < 0
          ? (delta > 0 ? 0 : keys.length - 1)
          : (this.lastSkyTargetIndex + delta + keys.length) % keys.length;
        this.lastSkyTargetIndex = nextIdx;
        const id = keys[nextIdx];
        const sel = this.panel.querySelector<HTMLSelectElement>('[data-tune-sky-target]');
        if (sel) sel.value = id;
        this.nav?.slewToSkyTarget(id);
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-transition]').forEach((btn) => {
      btn.onclick = () => this.bridge.playTransition(btn.dataset.tuneTransition as 'sleep_dive' | 'memory_crossing');
    });
    this.panel.querySelector<HTMLButtonElement>('[data-ds-record-decision]')?.addEventListener('click', () => void this.recordDecision());
    this.panel.querySelector<HTMLButtonElement>('[data-ds-add-note]')?.addEventListener('click', () => void this.addNoteOnly());
    this.panel.querySelector<HTMLButtonElement>('[data-ds-park-active]')?.addEventListener('click', () => void this.parkActiveItem());
    this.panel.querySelector<HTMLButtonElement>('[data-ds-undo]')?.addEventListener('click', () => {
      if (!this.lastUndoNoteId) return;
      const id = this.lastUndoNoteId;
      this.lastUndoNoteId = null;
      this.toast = '';
      void this.feedbackStore.deleteNote(id);
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-tune-scene-step]').forEach((btn) => {
      btn.onclick = () => this.stepScene(Number(btn.dataset.tuneSceneStep));
    });
  }

  private revokeQueueThumbs(): void {
    for (const url of this.queueThumbUrls.values()) URL.revokeObjectURL(url);
    this.queueThumbUrls.clear();
  }

  private renderQueue(): void {
    const prevQScroll = this.lastRenderedPanelMode === 'queue'
      ? (this.panel.querySelector<HTMLElement>('.ds-insp-scroll')?.scrollTop ?? 0)
      : 0;
    this.revokeQueueThumbs();
    for (const item of this.notesCache) {
      if (item.screenshotBlob && item.screenshotBlob.size > 0) {
        this.queueThumbUrls.set(item.id, URL.createObjectURL(item.screenshotBlob));
      }
    }
    this.panel.innerHTML = renderReviewQueueHtml({
      items: this.notesCache,
      thumbUrls: this.queueThumbUrls,
      workspaceAvailable: this.workspaceAvailable,
      editingId: this.editingQueueId,
      statusBanner: this.queueStatus,
    });
    const nextQScroll = this.panel.querySelector<HTMLElement>('.ds-insp-scroll');
    if (nextQScroll && prevQScroll > 0) nextQScroll.scrollTop = prevQScroll;
    this.lastRenderedPanelMode = 'queue';
    this.panel.querySelector<HTMLButtonElement>('[data-ds-toggle-queue]')?.addEventListener('click', () => {
      this.queueOpen = false;
      this.applyBodyClasses();
      this.renderTopBar();
      this.renderInspector();
      this.requestViewportResize();
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-ds-q-jump]').forEach((b) => {
      b.onclick = () => {
        const sid = b.dataset.dsQJump!;
        if (findSceneSpec(sid)) this.jumpToScene(sid);
      };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-ds-q-del]').forEach((b) => {
      b.onclick = () => void this.feedbackStore.deleteNote(b.dataset.dsQDel!);
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-ds-q-edit]').forEach((b) => {
      b.onclick = () => { this.editingQueueId = b.dataset.dsQEdit!; this.renderQueue(); };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-ds-q-cancel]').forEach((b) => {
      b.onclick = () => { this.editingQueueId = null; this.renderQueue(); };
    });
    this.panel.querySelectorAll<HTMLButtonElement>('[data-ds-q-save]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.dsQSave!;
        const val = this.panel.querySelector<HTMLTextAreaElement>(`[data-ds-q-input="${id}"]`)?.value ?? '';
        this.editingQueueId = null;
        void this.feedbackStore.updateNote(id, { comment: val.trim() });
      };
    });
    this.panel.querySelector<HTMLButtonElement>('[data-ds-export-prompt]')?.addEventListener('click', async () => {
      const prompt = buildDirectorAgentPrompt(this.notesCache);
      const ok = await copyText(prompt);
      this.queueStatus = ok
        ? `Copied prompt (${this.notesCache.length} item${this.notesCache.length === 1 ? '' : 's'})! Queue unchanged.`
        : 'Clipboard blocked — use Download .zip instead.';
      this.renderQueue();
    });
    this.panel.querySelector<HTMLButtonElement>('[data-ds-export-zip]')?.addEventListener('click', async () => {
      const { filename, blob } = await buildFeedbackZip(this.notesCache, {
        sessionId: this.feedbackStore.getSessionId(),
        appVersion: APP_VERSION,
        telemetrySummary: this.getTelemetryFn(),
      });
      platform.exportBlobFile(filename, blob);
      this.queueStatus = `Downloaded ${filename}.`;
      this.renderQueue();
    });
    this.panel.querySelector<HTMLButtonElement>('[data-ds-export-workspace]')?.addEventListener('click', async () => {
      const artifacts = await buildFeedbackArtifacts(this.notesCache, {
        sessionId: this.feedbackStore.getSessionId(),
        appVersion: APP_VERSION,
        telemetrySummary: this.getTelemetryFn(),
      });
      const encodedShots = await Promise.all(
        artifacts.screenshots.map(async (s) => ({ filename: s.filename, dataUrl: await blobToDataUrl(s.blob) })),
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
      if (!res.ok) { this.queueStatus = `Workspace save failed (${res.status}).`; this.renderQueue(); return; }
      const result = (await res.json()) as { markdownPath?: string };
      const mdPath = result.markdownPath ?? `.feedback-sessions/${artifacts.sessionId}/FEEDBACK.md`;
      await copyText(buildAgentHandoffPrompt(mdPath, this.notesCache.length));
      this.queueStatus = `Saved to ${mdPath} & prompt copied!`;
      this.renderQueue();
    });
  }

  dispose(): void {
    this.compareHold?.abort();
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    window.clearInterval(this.timer);
    window.removeEventListener('keydown', this.handleShortcut);
    window.removeEventListener('resize', this.onWindowResizeBound);
    window.removeEventListener('i1419:qa-drawer-state', this.handleQaState);
    this.slotObserver?.disconnect();
    this.unsubFeedback();
    this.revokeQueueThumbs();
    this.store.setPersistenceSuppressed(false);
    document.body.classList.remove('ds-studio-active', 'ds-lod-director', 'ds-lod-qa', 'ds-rail-collapsed', 'ds-queue-open');
    document.body.style.removeProperty('--ds-virtual-w');
    document.body.style.removeProperty('--ds-virtual-h');
    document.body.style.removeProperty('--ds-stage-scale');
    document.body.style.removeProperty('--ds-vp-cx');
    document.body.style.removeProperty('--ds-vp-cy');
    this.bridge.dispose();
    this.topbar.remove();
    this.rail.remove();
    this.viewportSlot.remove();
    this.transport.remove();
    this.panel.remove();
    this.trigger.remove();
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
