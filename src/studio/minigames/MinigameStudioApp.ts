import './minigameStudio.css';
import { anomalies, shiftsData } from '../../content';
import { AudioEngine } from '../../engine/AudioEngine';
import { TargetShowcaseScene } from '../../engine/TargetShowcaseScene';
import { MinigameRegistry } from '../../engine/minigames/MinigameRegistry';
import { preloadCosmicPlateReady } from '../../engine/minigames/render/BackdropCachePipeline';
import { getUnifiedVibeTheme } from '../../engine/minigames/tactilePhysics';
import type { FieldLook, HudHeartbeatSnapshot, IMinigame, MinigameResult, MinigameStateVector } from '../../engine/minigames/types';
import { OpticalIrisStageView } from '../../ui/views/OpticalIrisStageView';
import { renderPass, fillInstrumentGuide, setGuideOpen } from '../../ui/kit/instrumentPanel';
import { InstrumentHintView } from '../../ui/scenes/instrument/InstrumentHintView';
import { buildStudioMetaMap, type MinigameStudioMeta } from './minigameStudioMeta';
import { bindCatalog } from './studioCatalog';
import { bindComparison } from './exposureCompare';
import { renderMinigameStudioHtml } from './studioTemplate';

type Stage = 1 | 2 | 3 | 4;

interface StudioDebugApi {
  launch(id: string, opts?: { h?: number; shift?: number; clarity?: number; variant?: number; stage?: number; look?: FieldLook }): Promise<void>;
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
    look: FieldLook;
  };
  listIds(): string[];
}

declare global {
  interface Window {
    __mgStudio?: StudioDebugApi;
  }
}

const isTouch = () => typeof window !== 'undefined' && (window.matchMedia?.('(pointer: coarse)').matches ?? false);

export function mountMinigameStudio(root: HTMLElement): void {
  const registry = new MinigameRegistry();
  const audio = new AudioEngine();
  const metaMap = buildStudioMetaMap();
  const catalog = registry.listCatalog();
  const params = new URLSearchParams(window.location.search);

  let activeId = params.get('mg') || 'constellation_recall';
  if (!registry.listIds().includes(activeId)) activeId = catalog[0]?.id ?? 'wave_shaper';
  let humanity = Math.max(10, Math.min(95, Number(params.get('h') ?? 85) || 85));
  let shift = Math.max(1, Math.min(6, Math.round(Number(params.get('shift') ?? metaMap.get(activeId)?.shift ?? 1) || 1)));
  let clarity = Math.max(0.25, Math.min(1.0, Number(params.get('clarity') ?? 0.72) || 0.72));
  let variantIdx = Math.max(0, Math.min(3, Math.floor(Number(params.get('v')) || 0)));
  const initialStage = Math.max(1, Math.min(4, Math.floor(Number(params.get('stage')) || 1))) as Stage;
  let mobilePreview = params.get('mobile') === '1';
  let railHidden = params.get('rail') === '0';
  let cleanMode = params.get('clean') === '1';
  let look: FieldLook = params.get('look') === 'darkroom' ? 'darkroom' : 'observatory';
  let readingGuide = false;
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
  audio.setMuted(muted);
  root.innerHTML = renderMinigameStudioHtml({ catalogCount: catalog.length, railHidden, mobilePreview });

  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const rootEl = $('#mgs-root');
  if (cleanMode) rootEl.classList.add('clean-mode');
  const scenario = $<HTMLSelectElement>('#mgs-variant');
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
  const settings = $('#mgs-settings');
  const entryBriefEl = $('#reticle-brief');
  const exitFinaleEl = $('#mg-capture-finale');
  const metaLine = $('#mgs-meta-line');
  const resultLine = $('#mgs-result-line');
  const hSlider = $<HTMLInputElement>('#mgs-h-slider');
  const hVal = $('#mgs-h-val');
  const clrSlider = $<HTMLInputElement>('#mgs-clr-slider');
  const clrVal = $('#mgs-clr-val');
  const shiftSel = $<HTMLSelectElement>('#mgs-shift-sel');
  const fpsEl = $('#mgs-fps');
  const viewportWrap = $('#mgs-viewport-wrap');

  const showcase = new TargetShowcaseScene($('#mgs-sky'));
  const resizeObserver = new ResizeObserver(() => showcase.resize());
  resizeObserver.observe($('#mgs-stage-frame'));
  const comparison = bindComparison(root, showcase);
  const library = bindCatalog(root, catalog, metaMap, () => ({ id: activeId, variant: variantIdx, look }),
    id => { shift = metaMap.get(id)?.shift ?? shift; comparison.close(); void launch(id); },
    params.get('group') === 'verb' ? 'verb' : 'shift', syncUrl);
  const hints = new InstrumentHintView(hintEl, {
    activeMinigame: () => activeMg,
    isHeld: () => readingGuide || !!lastResult || irisOpen() || document.hidden,
    isTouch,
  });

  const irisOpen = () => !entryBriefEl.classList.contains('hidden') || !exitFinaleEl.classList.contains('hidden');
  function syncPause() {
    const held = readingGuide || irisOpen() || document.hidden;
    activeMg?.setPaused?.(held);
    showcase.setActive(!held && look === 'observatory');
    if (held) audio.stopInstrumentAudio();
    $<HTMLButtonElement>('#mgs-compare').disabled = irisOpen() || !activeMg;
  }
  function guide(open: boolean) {
    readingGuide = open && !irisOpen();
    setGuideOpen(root, readingGuide);
    syncPause();
  }
  function setup(open: boolean) {
    settings.hidden = !open;
    $('#mgs-setup').setAttribute('aria-expanded', String(open));
  }

  function buildStateVector(meta: MinigameStudioMeta | undefined): MinigameStateVector {
    const shiftDef = shiftsData.shifts.find((s) => s.shift === shift) ?? shiftsData.shifts[0];
    const baseBleed = shiftDef?.anomalyPhase?.minigameBleedIntensity ?? 0;
    const role = meta?.anomalyRole ?? 'baseline';
    const scale = role === 'direct_anomaly' ? 1 : role === 'boundary_bleed' ? 0.65 : 0.25;
    return {
      humanity,
      fieldLook: look,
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

  function syncToolbar(): void {
    hSlider.value = String(Math.round(humanity));
    hVal.textContent = `${Math.round(humanity)}%`;
    clrSlider.value = String(Math.round(clarity * 100));
    clrVal.textContent = `${Math.round(clarity * 100)}%`;
    shiftSel.value = String(shift);
    overlayEl.setAttribute('data-vibe', getUnifiedVibeTheme(humanity).mode);
    for (const b of root.querySelectorAll<HTMLButtonElement>('[data-h]')) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.h) === humanity));
    }
    for (const b of root.querySelectorAll<HTMLButtonElement>('[data-look]')) {
      b.setAttribute('aria-pressed', String(b.dataset.look === look));
    }
    $('.mgs-rail').inert = railHidden || cleanMode;
    $('#mgs-btn-rail').setAttribute('aria-expanded', String(!railHidden));
    metaLine.textContent = 'S' + shift + ' · H ' + Math.round(humanity) + '% · Clarity ' + Math.round(clarity * 100) + '%';
    helperBtn.disabled = readingGuide;
  }

  function applyHud(hud: HudHeartbeatSnapshot): void {
    const changed = hud.stageIndex !== lastHud?.stageIndex;
    lastHud = hud;
    renderPass(stagePips, stageLabelEl, hud);
    hints.onHeartbeat(hud);
    if (changed) {
      root.querySelectorAll<HTMLButtonElement>('.mgs-pass [data-stage]').forEach(b => {
        b.hidden = Number(b.dataset.stage) > (hud.stageCount ?? 3);
        b.setAttribute('aria-pressed', String(Number(b.dataset.stage) === hud.stageIndex));
      });
      syncUrl();
    }
    if (cueEl.textContent !== hud.promptText) cueEl.textContent = hud.promptText;
    if (hud.actionButton) {
      helperActionId = hud.actionButton.id;
      helperBtn.textContent = hud.actionButton.label;
      helperBtn.classList.remove('hidden');
      helperBtn.classList.toggle('active', Boolean(hud.actionButton.active));
    } else {
      helperActionId = null;
      helperBtn.classList.add('hidden');
    }
  }

  const hideIrises = () => {
    entryBriefEl.classList.add('hidden');
    exitFinaleEl.classList.add('hidden');
    entryIris?.hide();
    exitIris?.hide();
    syncPause();
  };

  function showEntryIris(): void {
    const entry = registry.getEntry(activeId);
    const meta = metaMap.get(activeId);
    if (!entry) return;
    exitFinaleEl.classList.add('hidden');
    exitIris?.hide();
    entryBriefEl.classList.remove('hidden');
    comparison.close();
    guide(false);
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
    comparison.close();
    guide(false);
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
    next.searchParams.set('stage', String(lastHud?.stageIndex ?? 1));
    next.searchParams.set('clarity', String(clarity));
    next.searchParams.set('look', look);
    next.searchParams.set('group', library.group());
    for (const [k, v] of [['clean', cleanMode ? '1' : ''], ['rail', railHidden ? '0' : ''], ['mobile', mobilePreview ? '1' : '']]) {
      if (v) next.searchParams.set(k, v);
      else next.searchParams.delete(k);
    }
    next.searchParams.delete('iris');
    window.history.replaceState({}, '', next.toString());
  }

  async function launch(id: string, stageOverride?: 1 | 2 | 3 | 4): Promise<void> {
    if (!registry.listIds().includes(id)) return;
    if (id !== activeId) comparison.close();
    const token = ++launchToken;
    hints.stop();
    activeMg?.destroy();
    activeMg = null;
    hideIrises();
    guide(false);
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
    const spec = anomalies.find(a => a.id === meta?.targetId);
    if (spec) showcase.enterTarget(spec, clarity);
    scenario.replaceChildren(...entry.variants.map((v, i) => new Option('V' + (i + 1) + '  ·  ' + v.label, String(i))));
    scenario.value = String(variantIdx);
    const variant = entry.variants[variantIdx];
    codeEl.textContent = mg.instrumentCode;
    titleEl.textContent = (meta?.targetTitle ?? mg.title).toUpperCase();
    subEl.textContent = mg.title;
    library.render(true);
    syncToolbar();
    hints.start(mg);
    fillInstrumentGuide(root, mg, variant?.label, spec?.preScanBrief?.instrumentAction);

    mg.mount({
      container: mountEl,
      targetId: meta?.targetId ?? id,
      targetName: meta?.targetTitle ?? mg.title,
      minigameId: id,
      state: buildStateVector(meta),
      iterationIndex: variantIdx,
      showcase: showcase.getInstrumentBridge(),
      audio: audio.getInstrumentHandle(),
      onTelemetry: applyHud,
      onComplete: (res) => {
        lastResult = res;
        resultLine.textContent = `${res.grade.toUpperCase()} · ${Math.round(res.accuracy * 100)}% · ${res.elapsedSec.toFixed(1)}s`;
        showExitIris(res);
      },
    });

    syncPause();
    if (stageOverride && stageOverride > 1) advanceToStage(stageOverride);
    if (pendingIris === 'entry') { pendingIris = null; showEntryIris(); }
    else if (pendingIris === 'exit') { pendingIris = null; showExitIris(null); }
  }

  function advanceToStage(target: Stage): void {
    const h = activeMg?.getSolvabilityHarness?.();
    if (!h || target > (h.getDiagnostics().stageCount ?? 3)) return;
    for (let n = 0; n < 3 && h.getDiagnostics().stage < target; n++) {
      h.solveStage(h.getDiagnostics().stage as Stage);
    }
  }

  function jumpToStage(target: Stage): void {
    if (!activeMg) return;
    if (lastResult || target <= (lastHud?.stageIndex ?? 1)) void launch(activeId, target);
    else {
      hideIrises();
      guide(false);
      advanceToStage(target);
    }
  }

  function updateLiveProfile() {
    activeMg?.updateState?.(buildStateVector(metaMap.get(activeId)));
    showcase.setOpticalFidelity(clarity);
    syncToolbar();
    syncUrl();
  }
  function setLook(next: FieldLook) {
    look = next;
    updateLiveProfile();
    syncPause();
    library.render();
  }
  const fpsTimer = window.setInterval(() => {
    const stats = activeMg?.getRenderStats?.();
    currentFps = stats?.frameMs ? Math.round(1000 / stats.frameMs) : 0;
    fpsEl.textContent = readingGuide || irisOpen() ? 'HOLD' : currentFps ? currentFps + ' FPS' : '—';
    fpsEl.title = stats ? 'Render scale ' + Math.round(stats.resolutionScale * 100) + '% · DPR ' + stats.dpr.toFixed(2) : '';
  }, 500);

  function expand(value: boolean) {
    cleanMode = value;
    setup(false);
    comparison.close();
    rootEl.classList.toggle('clean-mode', cleanMode);
    syncToolbar();
    syncUrl();
  }
  $('#mgs-btn-rail').onclick = () => {
    railHidden = !railHidden;
    rootEl.classList.toggle('rail-hidden', railHidden);
    comparison.close();
    syncToolbar();
    syncUrl();
    if (!railHidden) library.render(true);
  };
  root.querySelectorAll<HTMLButtonElement>('[data-h]').forEach(b => b.onclick = () => {
    humanity = Number(b.dataset.h); updateLiveProfile();
  });
  hSlider.oninput = () => { humanity = Number(hSlider.value); updateLiveProfile(); };
  clrSlider.oninput = () => { clarity = Number(clrSlider.value) / 100; updateLiveProfile(); };
  shiftSel.onchange = () => { shift = Number(shiftSel.value); updateLiveProfile(); shiftSel.blur(); };
  scenario.onchange = () => {
    variantIdx = Number(scenario.value);
    scenario.blur();
    void launch(activeId, lastHud?.stageIndex);
  };
  root.querySelectorAll<HTMLButtonElement>('[data-look]').forEach(b => b.onclick = () => setLook(b.dataset.look as FieldLook));
  root.querySelectorAll<HTMLButtonElement>('.mgs-pass [data-stage]').forEach(b => b.onclick = () => jumpToStage(Number(b.dataset.stage) as Stage));
  $('#mgs-btn-solve').onclick = () => {
    if (irisOpen() || readingGuide) return;
    const h = activeMg?.getSolvabilityHarness?.();
    if (h) h.solveStage(h.getDiagnostics().stage as Stage);
  };
  $('#mgs-btn-entry-iris').onclick = () => { setup(false); showEntryIris(); };
  $('#mgs-btn-exit-iris').onclick = () => { setup(false); showExitIris(lastResult); };
  $('#btn-enter-inspect').onclick = hideIrises;
  $('#mg-btn-log-dossier').onclick = () => void launch(activeId, 1);
  $('#mgs-expand').onclick = () => expand(true);
  $('#mgs-setup').onclick = () => setup(settings.hidden);
  $('#mgs-compare').onclick = () => {
    if (comparison.active()) { comparison.close(); return; }
    if (readingGuide) guide(false);
    const label = [look, 'V' + (variantIdx + 1), 'Pass ' + lastHud?.stageIndex, 'H ' + humanity + '%'].join(' · ');
    if (comparison.capture(label)) setLook(look === 'observatory' ? 'darkroom' : 'observatory');
  };
  $('#mgs-btn-mobile').onclick = () => {
    comparison.close();
    mobilePreview = !mobilePreview;
    viewportWrap.classList.toggle('is-mobile', mobilePreview);
    $('#mgs-btn-mobile').textContent = mobilePreview ? 'Desktop' : '844×390';
    syncUrl();
  };
  $('#mgs-btn-mute').onclick = () => {
    muted = !muted;
    if (!muted) audio.unlock();
    audio.setMuted(muted);
    $('#mgs-btn-mute').textContent = muted ? 'SFX off' : 'SFX on';
  };
  $('#mgs-btn-restart').onclick = $('#mg-btn-close').onclick = () => { setup(false); void launch(activeId); };
  $('#mg-btn-guide').onclick = () => guide(!readingGuide);
  $('#mg-btn-guide-close').onclick = () => guide(false);
  helperBtn.onclick = () => { if (!readingGuide && !irisOpen() && helperActionId) activeMg?.onHelperAction?.(helperActionId); };

  document.addEventListener('visibilitychange', syncPause);
  root.addEventListener('pointerdown', e => {
    if (!(e.target as Element).closest('#mgs-settings, #mgs-setup')) setup(false);
  });
  // A mouse click on a toolbar button must not eat the next Space in a timing game.
  root.addEventListener('click', e => {
    if (e.detail && document.activeElement instanceof HTMLButtonElement) document.activeElement.blur();
  });
  window.addEventListener('keydown', e => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.isComposing || e.defaultPrevented) return;
    if (e.key === 'Escape') {
      if (!settings.hidden) setup(false);
      else if (readingGuide) guide(false);
      else if (irisOpen() && lastResult) void launch(activeId);
      else if (irisOpen()) hideIrises();
      else if (comparison.active()) comparison.close();
      else if (cleanMode) expand(false);
    } else if (irisOpen() && (e.code === 'Space' || e.key === 'Enter')) {
      e.preventDefault();
      if (!e.repeat) {
        if (exitFinaleEl.classList.contains('hidden')) hideIrises();
        else void launch(activeId);
      }
    } else if ((e.key === '?' || e.key === '/') && !e.repeat) guide(!readingGuide);
    else if (e.altKey && e.code === 'KeyL') { e.preventDefault(); $('#mgs-btn-rail').click(); }
    else if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      library.cycle(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });

  window.__mgStudio = {
    async launch(id, opts) {
      if (!registry.listIds().includes(id)) throw new Error('Unknown instrument');
      if (id !== activeId) shift = metaMap.get(id)?.shift ?? shift;
      if (opts?.look) look = opts.look;
      if (opts?.h !== undefined) humanity = opts.h;
      if (opts?.shift !== undefined) shift = opts.shift;
      if (opts?.clarity !== undefined) clarity = opts.clarity;
      if (opts?.variant !== undefined) variantIdx = Math.min(3, Math.max(0, Math.floor(opts.variant) || 0));
      await launch(id, opts?.stage as 1 | 2 | 3 | 4 | undefined);
    },
    setStage: jumpToStage,
    solveStage(stage) { const h = activeMg?.getSolvabilityHarness?.(); if (h) h.solveStage(stage ?? (h.getDiagnostics().stage as 1 | 2 | 3 | 4)); },
    setWarmth(h) { humanity = h; updateLiveProfile(); },
    showIris(mode) { if (mode === 'entry') showEntryIris(); else if (mode === 'exit') showExitIris(lastResult); else hideIrises(); },
    getInfo() {
      const d = activeMg?.getSolvabilityHarness?.().getDiagnostics();
      return { id: activeMg?.id ?? null, stage: d?.stage ?? 1, stageCount: d?.stageCount ?? 3, stageProgress: d?.stageProgress ?? 0, completed: d?.completed ?? false, lastResult, promptText: lastHud?.promptText ?? '', helperLabel: lastHud?.actionButton?.label ?? '', variantTag: lastHud?.variantTag ?? '', fps: currentFps, look };
    },
    listIds: () => registry.listIds(),
  };

  window.addEventListener('beforeunload', () => {
    hints.stop();
    resizeObserver.disconnect();
    window.clearInterval(fpsTimer);
    activeMg?.destroy();
    showcase.dispose();
    entryIris?.dispose();
    exitIris?.dispose();
  });

  void launch(activeId, initialStage);
}
