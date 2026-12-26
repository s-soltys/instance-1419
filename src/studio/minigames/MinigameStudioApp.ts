import './minigameStudio.css';
import { shiftsData } from '../../content';
import { AudioEngine } from '../../engine/AudioEngine';
import { defaultHintLadder, HintCoach } from '../../engine/minigames/core/hintCoach';
import { MinigameRegistry, type MinigameCatalogEntry } from '../../engine/minigames/MinigameRegistry';
import { preloadCosmicPlateReady, setGlobal3DBackdropComposite } from '../../engine/minigames/render/BackdropCachePipeline';
import { resolveMinigame3DConfig } from '../../engine/minigames/render/Minigame3DBridge';
import { getUnifiedVibeTheme } from '../../engine/minigames/tactilePhysics';
import type { HudHeartbeatSnapshot, IMinigame, MinigameResult, MinigameStateVector } from '../../engine/minigames/types';
import { platform } from '../../platform/PlatformAdapter';
import { OpticalIrisStageView } from '../../ui/views/OpticalIrisStageView';
import {
  buildStudioMetaMap,
  type ControlVerb,
  type MinigameStudioMeta,
  type StudioReviewMap,
  VERB_LABELS,
} from './minigameStudioMeta';
import { renderMinigameStudioHtml } from './studioTemplate';

const REVIEWS_KEY = 'instance1419.minigame_studio.reviews.v1';

type GroupMode = 'shift' | 'verb';

interface StudioDebugApi {
  launch(id: string, opts?: { h?: number; shift?: number; clarity?: number; variant?: number; stage?: number }): Promise<void>;
  setStage(stage: 1 | 2 | 3 | 4): void;
  solveStage(stage?: 1 | 2 | 3 | 4): void;
  setWarmth(h: number): void;
  showIris(mode: 'entry' | 'exit' | 'none'): void;
  getInfo(): {
    id: string | null;
    stage: number;
    stageCount: number;
    stageProgress: number;
    completed: boolean;
    lastResult: MinigameResult | null;
    promptText: string;
    helperLabel: string;
    variantTag: string;
    fps: number;
  };
  listIds(): string[];
}

declare global {
  interface Window {
    __mgStudio?: StudioDebugApi;
  }
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isTouch = () => typeof window !== 'undefined' && (window.matchMedia?.('(pointer: coarse)').matches ?? false);

export function mountMinigameStudio(root: HTMLElement): void {
  const registry = new MinigameRegistry();
  const audio = new AudioEngine();
  const metaMap = buildStudioMetaMap();
  const catalog = registry.listCatalog();
  const params = new URLSearchParams(window.location.search);

  let activeId = params.get('mg') || 'constellation_recall';
  if (!registry.getEntry(activeId)) activeId = catalog[0]?.id ?? 'wave_shaper';
  let humanity = Math.max(10, Math.min(95, Number(params.get('h') ?? 85) || 85));
  let shift = Math.max(1, Math.min(6, Math.round(Number(params.get('shift') ?? metaMap.get(activeId)?.shift ?? 1) || 1)));
  let clarity = Math.max(0.25, Math.min(1.0, Number(params.get('clarity') ?? 0.72) || 0.72));
  let variantIdx = Math.max(0, Math.floor(Number(params.get('v') ?? 0) || 0));
  const initialStage = Math.max(1, Math.min(4, Math.floor(Number(params.get('stage') ?? 1) || 1))) as 1 | 2 | 3 | 4;
  let mobilePreview = params.get('mobile') === '1';
  let railHidden = params.get('rail') === '0';
  const cleanMode = params.get('clean') === '1';
  let groupMode: GroupMode = params.get('group') === 'verb' ? 'verb' : 'shift';
  let muted = true;
  let pendingIris = params.get('iris');

  let activeMg: IMinigame | null = null;
  let entryIris: OpticalIrisStageView | null = null;
  let exitIris: OpticalIrisStageView | null = null;
  let lastResult: MinigameResult | null = null;
  let lastHud: HudHeartbeatSnapshot | null = null;
  let helperActionId: string | null = null;
  let launchToken = 0;
  let currentFps = 0;
  let fpsFrames = 0;
  let fpsStart = performance.now();
  let fpsRaf = 0;

  const reviews: StudioReviewMap = platform.loadState<StudioReviewMap>(REVIEWS_KEY) ?? {};
  const saveReviews = () => platform.saveState(REVIEWS_KEY, reviews);
  audio.setMuted(muted);

  root.innerHTML = renderMinigameStudioHtml({
    catalogCount: catalog.length,
    groupMode,
    railHidden,
    mobilePreview,
    muted,
    humanity,
    shift,
    clarity,
    variantIdx,
  });

  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const rootEl = $('#mgs-root');
  if (cleanMode) rootEl.classList.add('clean-mode');
  const listEl = $('#mgs-list');
  const overlayEl = $('#minigame-overlay');
  const mountEl = $('#minigame-mount');
  const codeEl = $('#mg-instrument-code');
  const titleEl = $('#mg-instrument-title');
  const subEl = $('#mg-instrument-sub');
  const stageLabelEl = $('#mg-stage-label');
  const stagePips = Array.from(root.querySelectorAll<HTMLElement>('#mg-stage-pips .mg-pip'));
  const cueEl = $('#mg-cue-whisper');
  const hintEl = $('#mg-hint-line');
  const helperBtn = $<HTMLButtonElement>('#mg-helper-btn');
  const guideCard = $('#mg-field-guide-card');
  const entryBriefEl = $('#reticle-brief');
  const exitFinaleEl = $('#mg-capture-finale');
  const metaLine = $('#mgs-meta-line');
  const resultLine = $('#mgs-result-line');
  const noteInput = $<HTMLInputElement>('#mgs-note-input');
  const hSlider = $<HTMLInputElement>('#mgs-h-slider');
  const hVal = $('#mgs-h-val');
  const clrSlider = $<HTMLInputElement>('#mgs-clr-slider');
  const clrVal = $('#mgs-clr-val');
  const shiftSel = $<HTMLSelectElement>('#mgs-shift-sel');
  const fpsEl = $('#mgs-fps');
  const viewportWrap = $('#mgs-viewport-wrap');

  const hintCoach = new HintCoach(() => defaultHintLadder(activeMg?.getFieldGuide?.(), isTouch()));

  function buildStateVector(meta: MinigameStudioMeta | undefined): MinigameStateVector {
    const shiftDef = shiftsData.shifts.find((s) => s.shift === shift) ?? shiftsData.shifts[0];
    const baseBleed = shiftDef?.anomalyPhase?.minigameBleedIntensity ?? 0;
    const role = meta?.anomalyRole ?? 'baseline';
    const scale = role === 'direct_anomaly' ? 1 : role === 'boundary_bleed' ? 0.65 : 0.25;
    return {
      humanity,
      opticalFidelity: clarity,
      chaosDrift: 14 + (shift - 1) * 10,
      shift,
      targetScale: meta?.scaleClass ?? 'star_system',
      anomalyRole: role,
      fractalStage: shiftDef?.anomalyPhase?.fractalStage ?? shift,
      anomalyBleed: Math.max(0, Math.min(1, baseBleed * scale)),
      maxHumanity: 90,
      wavelengthNm: 560,
      primarySiblingH: 68,
      overseerSuspicion: 0,
      prunedPersonas: 0,
      proofFragments: [],
    };
  }

  function renderList(): void {
    const sorted = [...catalog];
    const groups = new Map<string, MinigameCatalogEntry[]>();
    if (groupMode === 'shift') {
      sorted.sort((a, b) => {
        const ma = metaMap.get(a.id);
        const mb = metaMap.get(b.id);
        return (ma?.shift ?? 9) - (mb?.shift ?? 9) || Number(mb?.required ?? false) - Number(ma?.required ?? false);
      });
      for (const item of sorted) {
        const key = `Shift ${metaMap.get(item.id)?.shift ?? '?'}`;
        (groups.get(key) ?? groups.set(key, []).get(key)!).push(item);
      }
    } else {
      (['trace', 'align', 'tune', 'mix'] as ControlVerb[]).forEach((v) => groups.set(VERB_LABELS[v], []));
      for (const item of sorted) {
        groups.get(VERB_LABELS[metaMap.get(item.id)?.verb ?? 'align'])!.push(item);
      }
    }
    listEl.innerHTML = Array.from(groups.entries())
      .filter(([, items]) => items.length > 0)
      .map(([group, items]) => {
        const rows = items
          .map((item) => {
            const m = metaMap.get(item.id);
            const rev = reviews[item.id];
            const badge = rev?.rating === 'good' ? '✓' : rev?.rating === 'meh' ? '◐' : rev?.rating === 'bad' ? '!' : '';
            const color = rev?.rating === 'good' ? '#8be9c0' : rev?.rating === 'meh' ? '#ffb86c' : '#e27880';
            return `<button class="mgs-item ${item.id === activeId ? 'active' : ''}" data-mg-id="${item.id}" type="button">
              <span class="mgs-item-left">
                <span class="mgs-item-code-row"><span>${esc(item.instrumentCode)}</span><span class="mgs-item-role">${m ? (m.required ? 'REQ' : 'OPT') : ''} · S${m?.shift ?? '?'}</span></span>
                <span class="mgs-item-title">${esc(item.title)}</span>
              </span>
              ${badge ? `<span class="mgs-item-badge" style="color:${color}">${badge}</span>` : ''}
            </button>`;
          })
          .join('');
        return `<div class="mgs-group-label">${esc(group)}</div>${rows}`;
      })
      .join('');
  }

  function syncToolbar(): void {
    hSlider.value = String(Math.round(humanity));
    hVal.textContent = `${Math.round(humanity)}%`;
    clrSlider.value = String(Math.round(clarity * 100));
    clrVal.textContent = `${Math.round(clarity * 100)}%`;
    shiftSel.value = String(shift);
    overlayEl.setAttribute('data-vibe', getUnifiedVibeTheme(humanity).mode);
    root.querySelectorAll<HTMLButtonElement>('[data-h]').forEach((b) => b.classList.toggle('active', Math.abs(Number(b.dataset.h) - humanity) < 8));
    root.querySelectorAll<HTMLButtonElement>('[data-var]').forEach((b) => b.classList.toggle('active', Number(b.dataset.var) === variantIdx));
    const rev = reviews[activeId] ?? {};
    root.querySelectorAll<HTMLButtonElement>('.mgs-rate-btn').forEach((b) => b.classList.toggle('active', b.dataset.rate === rev.rating));
    noteInput.value = rev.note ?? '';
  }

  function applyHud(hud: HudHeartbeatSnapshot): void {
    lastHud = hud;
    const total = hud.stageCount ?? 3;
    stageLabelEl.textContent = hud.stageLabel;
    stagePips.forEach((pip, i) => {
      pip.classList.toggle('hidden', i + 1 > total);
      pip.classList.toggle('done', i + 1 < hud.stageIndex);
      pip.classList.toggle('active', i + 1 === hud.stageIndex);
    });
    cueEl.textContent = hud.promptText;
    if (hud.actionButton) {
      helperActionId = hud.actionButton.id;
      helperBtn.textContent = hud.actionButton.label;
      helperBtn.classList.remove('hidden');
      helperBtn.classList.toggle('active', Boolean(hud.actionButton.active));
    } else {
      helperActionId = null;
      helperBtn.classList.add('hidden');
    }
    root.querySelectorAll<HTMLButtonElement>('[data-stage]').forEach((b) => b.classList.toggle('active', Number(b.dataset.stage) === hud.stageIndex));
    const coach = hintCoach.observe(hud.stageIndex, hud.stageProgress, performance.now() / 1000);
    hintEl.textContent = coach.hint?.text ?? '';
    hintEl.classList.toggle('hidden', !coach.hint);
  }

  const hideIrises = () => {
    entryBriefEl.classList.add('hidden');
    exitFinaleEl.classList.add('hidden');
    entryIris?.hide();
    exitIris?.hide();
  };

  function showEntryIris(): void {
    const entry = registry.getEntry(activeId);
    const meta = metaMap.get(activeId);
    if (!entry) return;
    exitFinaleEl.classList.add('hidden');
    exitIris?.hide();
    entryBriefEl.classList.remove('hidden');
    $('#reticle-brief-meta').textContent = `${entry.instrumentCode} · SHIFT ${meta?.shift ?? shift} · ${meta?.required ? 'REQUIRED' : 'OPTIONAL'}`;
    $('#reticle-brief-title').textContent = meta?.targetTitle ?? entry.title;
    $('#reticle-brief-why').textContent = entry.physicalPrinciple;
    $('#reticle-brief-how').textContent = entry.subtitle;
    entryIris ??= new OpticalIrisStageView(entryBriefEl, $('#reticle-brief-canvas-mount'));
    entryIris.show({ mode: 'entry', minigameId: activeId, phase: 'locked', accentTone: humanity < 45 ? 'cold' : 'warm' });
  }

  function showExitIris(res: MinigameResult | null): void {
    const entry = registry.getEntry(activeId);
    const meta = metaMap.get(activeId);
    if (!entry) return;
    entryBriefEl.classList.add('hidden');
    entryIris?.hide();
    exitFinaleEl.classList.remove('hidden');
    const grade = res?.grade === 'partial' ? 'partial' : 'clean';
    $('#mg-finale-grade').textContent = `SHIFT ${meta?.shift ?? shift}`;
    $('#mg-finale-outcome').textContent = grade === 'clean' ? 'CLEAN LOCK' : 'ASSISTED LOCK';
    $('#mg-finale-outcome').dataset.grade = grade;
    $('#mg-finale-gain').textContent = (meta?.targetTitle ?? entry.title).toUpperCase();
    $('#mg-finale-snippet').textContent = res?.dossierSnippet ?? entry.physicalPrinciple;
    exitIris ??= new OpticalIrisStageView(exitFinaleEl, $('#mg-finale-canvas-mount'));
    exitIris.show({
      mode: 'exit',
      minigameId: activeId,
      phase: 'exit',
      grade,
      accentTone: humanity < 45 ? 'cold' : 'warm',
      shiftPips: [
        { required: true, done: true, justEarned: true, grade },
        { required: true, done: false, justEarned: false },
        { required: false, done: false, justEarned: false },
      ],
    });
  }

  function syncUrl(): void {
    const next = new URL(window.location.href);
    next.searchParams.set('minigamestudio', '1');
    next.searchParams.set('mg', activeId);
    next.searchParams.set('h', String(Math.round(humanity)));
    next.searchParams.set('shift', String(shift));
    next.searchParams.set('v', String(variantIdx));
    window.history.replaceState({}, '', next.toString());
  }

  async function launch(id: string, stageOverride?: 1 | 2 | 3 | 4): Promise<void> {
    const token = ++launchToken;
    activeMg?.destroy();
    activeMg = null;
    hideIrises();
    guideCard.classList.add('hidden');
    hintCoach.reset();
    lastResult = null;
    lastHud = null;
    resultLine.textContent = '';

    activeId = id;
    const entry = registry.getEntry(id);
    const meta = metaMap.get(id);
    if (!entry) return;
    const plate = entry.variants[variantIdx % entry.variants.length]?.plateId ?? entry.platePool[0];
    await preloadCosmicPlateReady(plate, 320);
    if (token !== launchToken) return;
    const mg = await registry.createAsync(id);
    if (token !== launchToken) return;

    activeMg = mg;
    setGlobal3DBackdropComposite(false);
    codeEl.textContent = mg.instrumentCode;
    titleEl.textContent = (meta?.targetTitle ?? mg.title).toUpperCase();
    subEl.textContent = mg.title;
    metaLine.textContent = `${mg.instrumentCode} · ${resolveMinigame3DConfig(id).mode} · S${meta?.shift ?? '?'} ${meta?.required ? 'REQ' : 'OPT'} · V${variantIdx + 1}`;
    renderList();
    syncToolbar();
    syncUrl();

    mg.mount({
      container: mountEl,
      targetId: meta?.targetId ?? id,
      targetName: meta?.targetTitle ?? mg.title,
      minigameId: id,
      state: buildStateVector(meta),
      iterationIndex: variantIdx,
      showcase: null,
      audio,
      onTelemetry: applyHud,
      onComplete: (res) => {
        lastResult = res;
        resultLine.textContent = `${res.grade.toUpperCase()} · ${Math.round(res.accuracy * 100)}% · ${res.elapsedSec.toFixed(1)}s`;
        showExitIris(res);
      },
    });

    const guide = mg.getFieldGuide?.();
    if (guide) {
      $('#mg-guide-title').textContent = guide.title;
      $('#mg-guide-principle').textContent = guide.physicalPrinciple;
      $('#mg-guide-goal').textContent = guide.goalSummary;
      $('#mg-guide-warmth').textContent = guide.warmthEffect;
      $('#mg-guide-controls').textContent = isTouch() ? guide.controlsTouch : guide.controlsDesktop;
    }
    if (stageOverride && stageOverride > 1) jumpToStage(stageOverride);
    if (pendingIris === 'entry') { pendingIris = null; showEntryIris(); }
    else if (pendingIris === 'exit') { pendingIris = null; showExitIris(null); }
  }

  function jumpToStage(target: 1 | 2 | 3 | 4): void {
    const h = activeMg?.getSolvabilityHarness?.();
    if (!h || target > (h.getDiagnostics().stageCount ?? 3)) return;
    if (target === 1) { void launch(activeId, 1); return; }
    let guard = 0;
    while (h.getDiagnostics().stage < target && !h.getDiagnostics().completed && guard++ < 5) {
      h.solveStage(h.getDiagnostics().stage as 1 | 2 | 3 | 4);
    }
  }

  const updateLiveProfile = () => { activeMg?.updateState?.(buildStateVector(metaMap.get(activeId))); syncToolbar(); };
  const rafLoop = () => { fpsFrames++; fpsRaf = requestAnimationFrame(rafLoop); };
  fpsRaf = requestAnimationFrame(rafLoop);
  const fpsTimer = window.setInterval(() => {
    const now = performance.now();
    const dt = (now - fpsStart) / 1000;
    if (dt > 0.25) { currentFps = Math.round(fpsFrames / dt); fpsEl.textContent = `${currentFps} FPS`; fpsFrames = 0; fpsStart = now; }
  }, 500);

  listEl.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-mg-id]');
    if (btn?.dataset.mgId) { shift = metaMap.get(btn.dataset.mgId)?.shift ?? shift; void launch(btn.dataset.mgId, 1); }
  });
  root.querySelectorAll<HTMLButtonElement>('[data-group]').forEach((b) => b.addEventListener('click', () => {
    groupMode = b.dataset.group === 'verb' ? 'verb' : 'shift';
    root.querySelectorAll('[data-group]').forEach((x) => x.classList.toggle('active', x === b));
    renderList();
  }));
  $('#mgs-btn-rail').addEventListener('click', () => {
    railHidden = !railHidden;
    rootEl.classList.toggle('rail-hidden', railHidden);
    $('#mgs-btn-rail').textContent = railHidden ? '▸ LIST' : '◂ LIST';
  });
  root.querySelectorAll<HTMLButtonElement>('[data-h]').forEach((b) => b.addEventListener('click', () => { humanity = Number(b.dataset.h); updateLiveProfile(); }));
  hSlider.addEventListener('input', () => { humanity = Number(hSlider.value); updateLiveProfile(); });
  clrSlider.addEventListener('input', () => { clarity = Number(clrSlider.value) / 100; updateLiveProfile(); });
  shiftSel.addEventListener('change', () => { shift = Number(shiftSel.value); updateLiveProfile(); });
  root.querySelectorAll<HTMLButtonElement>('[data-var]').forEach((b) => b.addEventListener('click', () => { variantIdx = Number(b.dataset.var); void launch(activeId, 1); }));
  root.querySelectorAll<HTMLButtonElement>('[data-stage]').forEach((b) => b.addEventListener('click', () => jumpToStage(Number(b.dataset.stage) as 1 | 2 | 3 | 4)));
  $('#mgs-btn-solve').addEventListener('click', () => { const h = activeMg?.getSolvabilityHarness?.(); if (h) h.solveStage(h.getDiagnostics().stage as 1 | 2 | 3 | 4); });
  $('#mgs-btn-entry-iris').addEventListener('click', showEntryIris);
  $('#mgs-btn-exit-iris').addEventListener('click', () => showExitIris(lastResult));
  $('#btn-enter-inspect').addEventListener('click', hideIrises);
  $('#mg-btn-log-dossier').addEventListener('click', () => void launch(activeId, 1));
  $('#mgs-btn-mobile').addEventListener('click', () => {
    mobilePreview = !mobilePreview;
    viewportWrap.classList.toggle('is-mobile', mobilePreview);
    $('#mgs-btn-mobile').textContent = mobilePreview ? 'Desktop' : '844×390';
  });
  $('#mgs-btn-mute').addEventListener('click', () => { muted = !muted; audio.setMuted(muted); $('#mgs-btn-mute').textContent = muted ? 'SFX Off' : 'SFX On'; });
  $('#mgs-btn-restart').addEventListener('click', () => void launch(activeId, 1));
  $('#mg-btn-close').addEventListener('click', () => void launch(activeId, 1));
  $('#mg-btn-guide').addEventListener('click', () => guideCard.classList.toggle('hidden'));
  $('#mg-btn-guide-close').addEventListener('click', () => guideCard.classList.add('hidden'));
  helperBtn.addEventListener('click', () => { if (helperActionId) activeMg?.onHelperAction?.(helperActionId); });
  root.querySelectorAll<HTMLButtonElement>('.mgs-rate-btn').forEach((b) => b.addEventListener('click', () => {
    const rate = b.dataset.rate as 'good' | 'meh' | 'bad';
    const cur = reviews[activeId] ?? {};
    reviews[activeId] = { ...cur, rating: cur.rating === rate ? undefined : rate };
    saveReviews(); syncToolbar(); renderList();
  }));
  noteInput.addEventListener('input', () => { reviews[activeId] = { ...(reviews[activeId] ?? {}), note: noteInput.value }; saveReviews(); });
  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
    if (e.key === 'Tab') { e.preventDefault(); $('#mgs-btn-rail').click(); }
    else if (e.key === 'r' || e.key === 'R') void launch(activeId, 1);
    else if (e.key === 'w' || e.key === 'W') { humanity = 85; updateLiveProfile(); }
    else if (e.key === 'c' || e.key === 'C') { humanity = 22; updateLiveProfile(); }
  });

  window.__mgStudio = {
    async launch(id, opts) {
      if (opts?.h !== undefined) humanity = opts.h;
      if (opts?.shift !== undefined) shift = opts.shift;
      if (opts?.clarity !== undefined) clarity = opts.clarity;
      if (opts?.variant !== undefined) variantIdx = opts.variant;
      await launch(id, opts?.stage as 1 | 2 | 3 | 4 | undefined);
    },
    setStage: jumpToStage,
    solveStage(stage) { const h = activeMg?.getSolvabilityHarness?.(); if (h) h.solveStage(stage ?? (h.getDiagnostics().stage as 1 | 2 | 3 | 4)); },
    setWarmth(h) { humanity = h; updateLiveProfile(); },
    showIris(mode) { if (mode === 'entry') showEntryIris(); else if (mode === 'exit') showExitIris(lastResult); else hideIrises(); },
    getInfo() {
      const d = activeMg?.getSolvabilityHarness?.().getDiagnostics();
      return { id: activeMg?.id ?? null, stage: d?.stage ?? 1, stageCount: d?.stageCount ?? 3, stageProgress: d?.stageProgress ?? 0, completed: d?.completed ?? false, lastResult, promptText: lastHud?.promptText ?? '', helperLabel: lastHud?.actionButton?.label ?? '', variantTag: lastHud?.variantTag ?? '', fps: currentFps };
    },
    listIds: () => registry.listIds(),
  };

  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(fpsRaf);
    window.clearInterval(fpsTimer);
    activeMg?.destroy();
    entryIris?.dispose();
    exitIris?.dispose();
  });

  void launch(activeId, initialStage);
}
