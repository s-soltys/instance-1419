import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DialogueRunner } from '../../src/engine/DialogueRunner';
import { MinigameRegistry } from '../../src/engine/minigames/MinigameRegistry';
import {
  INTRO_TARGET_1_ID,
  INTRO_TARGET_1_MINIGAME,
  INTRO_TARGET_2_ID,
  INTRO_TARGET_2_MINIGAME,
  INTRO_TARGET_CALIB2_ID,
  INTRO_TARGET_CALIB2_MINIGAME,
  StateStore,
} from '../../src/engine/StateStore';
import { StoryletScheduler } from '../../src/engine/StoryletScheduler';
import { resetFrameScheduler } from '../../src/engine/render/RenderLoop';
import { AppShell } from '../../src/ui/shell/AppShell';
import {
  createMockAudioEngine,
  createMockDreamCanvas,
  createMockOpticsScene,
  createMockShowcaseScene,
  createMockVoiceEngine,
  installJsdomCanvasAndObservers,
} from './domTestHelpers';

describe('AppShell <-> MinigameHostView <-> DevHarness wiring', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    document.body.innerHTML = '<div id="app"></div>';
    installJsdomCanvasAndObservers();
  });

  afterEach(() => {
    resetFrameScheduler();
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('wires showcase directly into MinigameHostView without target_inspect or throwing TypeError', async () => {
    const appRoot = document.getElementById('app')!;
    const store = new StateStore();
    const audio = createMockAudioEngine();
    const voice = createMockVoiceEngine();
    const dialogue = new DialogueRunner(store, audio.playCue);
    const scheduler = new StoryletScheduler();
    const minigames = new MinigameRegistry();

    const ui = new AppShell(
      appRoot,
      store,
      audio as never,
      voice as never,
      dialogue,
      scheduler,
      minigames
    );

    const optics = Object.assign(createMockOpticsScene(), {
      setDecodedTargetIds: vi.fn(),
    });
    const showcase = createMockShowcaseScene();
    const dream = Object.assign(createMockDreamCanvas(), {
      setAnomalyState: vi.fn(),
    });

    ui.attachRenderers(optics as never, showcase as never, dream as never);
    await vi.waitFor(() => {
      expect(document.querySelector('[data-launch-mg="lens_focus"]')).not.toBeNull();
    });

    // #inspect-layer is completely removed overall
    expect(appRoot.querySelector('#inspect-layer')).toBeNull();
    expect(appRoot.querySelector('#minigame-layer')).not.toBeNull();

    // Verify all 6 scale marker glyphs exist in #sky-markers
    const scaleSet = new Set(
      Array.from(appRoot.querySelectorAll<HTMLElement>('#sky-markers .sky-marker')).map(
        (el) => el.dataset.scaleClass
      )
    );
    expect(scaleSet).toEqual(
      new Set(['planet', 'star_system', 'nebula', 'galaxy', 'galaxy_cluster', 'horizon_anomaly'])
    );
    expect(appRoot.querySelectorAll('#sky-markers .sky-marker svg.sky-glyph').length).toBe(21);

    // Clicking DevHarness launch button reproduces the direct sky -> minigame path with text-light 3.6s optical_dive
    const lensBtn = document.querySelector<HTMLButtonElement>('[data-launch-mg="lens_focus"]');
    expect(lensBtn).not.toBeNull();
    lensBtn!.click();

    const transLabel = appRoot.querySelector('#transition-label');
    expect(transLabel?.classList.contains('sr-only')).toBe(true);
    expect(appRoot.querySelector('#transition-stage')?.classList.contains('is-dive-brief')).toBe(false);

    // Advance optical_dive transition (3600ms) & dynamic import microtasks cleanly
    await vi.advanceTimersByTimeAsync(3700);
    await vi.waitFor(() => {
      expect(appRoot.querySelector('#minigame-overlay')?.classList.contains('hidden')).toBe(false);
    });

    expect(showcase.enterTarget).toHaveBeenCalled();
    expect(showcase.getInstrumentBridge).toHaveBeenCalled();
    expect(store.getState().mode).toBe('waking_3d');
    expect(appRoot.querySelector('#minigame-layer')?.classList.contains('hidden')).toBe(false);
    expect(appRoot.querySelector('#mg-instrument-code')?.textContent).toBe('LNS-04');

    // Switching to another instrument whose anomaly targets a different 3D showcase reloads target
    const waveBtn = document.querySelector<HTMLButtonElement>('[data-launch-mg="wave_shaper"]');
    expect(waveBtn).not.toBeNull();
    waveBtn!.click();
    await vi.advanceTimersByTimeAsync(3700);
    await vi.waitFor(() => {
      expect(appRoot.querySelector('#mg-instrument-code')?.textContent).toBe('WAV-01');
    });

    expect(showcase.enterTarget).toHaveBeenCalledTimes(2);
    expect(audio.syncMusicContext).toHaveBeenCalledWith(
      expect.objectContaining({ activeMinigameId: 'lens_focus' })
    );
    expect(audio.syncMusicContext).toHaveBeenCalledWith(
      expect.objectContaining({ activeMinigameId: 'wave_shaper' })
    );
    store.dispose();
  });

  it('opens Settings from top HUD, toggles music & voice, and enforces Wake-World-only Codex visibility', () => {
    const appRoot = document.getElementById('app')!;
    const store = new StateStore();
    const audio = createMockAudioEngine();
    const voice = createMockVoiceEngine();
    const dialogue = new DialogueRunner(store, audio.playCue);
    const scheduler = new StoryletScheduler();
    const minigames = new MinigameRegistry();

    const ui = new AppShell(
      appRoot,
      store,
      audio as never,
      voice as never,
      dialogue,
      scheduler,
      minigames
    );

    const optics = Object.assign(createMockOpticsScene(), {
      setDecodedTargetIds: vi.fn(),
    });
    const showcase = createMockShowcaseScene();
    const dream = Object.assign(createMockDreamCanvas(), {
      setAnomalyState: vi.fn(),
    });
    ui.attachRenderers(optics as never, showcase as never, dream as never);

    // Top-right HUD exposes single SETTINGS button (old VOICE ON / AUDIO ON buttons removed)
    expect(appRoot.querySelector('#btn-voice')).toBeNull();
    expect(appRoot.querySelector('#btn-mute')).toBeNull();
    const settingsBtn = appRoot.querySelector<HTMLButtonElement>('#btn-settings');
    expect(settingsBtn).not.toBeNull();

    settingsBtn!.click();
    expect(appRoot.querySelector('#settings-overlay')?.classList.contains('hidden')).toBe(false);
    expect(appRoot.querySelector('#toggle-reduced-motion')).toBeNull();
    expect(appRoot.querySelector('[data-quality]')).toBeNull();

    // Turning off Music and Voice propagates cleanly to AudioEngine and VoiceEngine
    appRoot.querySelector<HTMLButtonElement>('#toggle-music')!.click();
    appRoot.querySelector<HTMLButtonElement>('#toggle-voice')!.click();
    expect(audio.setMix).toHaveBeenLastCalledWith(
      expect.objectContaining({ musicEnabled: false })
    );
    expect(voice.setEnabled).toHaveBeenLastCalledWith(false);

    // Close Settings with Escape
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(appRoot.querySelector('#settings-overlay')?.classList.contains('hidden')).toBe(true);

    // Enter Wake World (complete intro) and open Survey Codex
    store.devPatch({ mode: 'waking_3d', introStage: 'complete' });
    appRoot.querySelector<HTMLButtonElement>('#btn-codex')!.click();
    expect(appRoot.querySelector('#codex-overlay')?.classList.contains('hidden')).toBe(false);

    // Entering Dream View automatically closes Codex and keeps Dream View free of Codex buttons
    store.devPatch({ mode: 'dream_2d' });
    expect(appRoot.querySelector('#codex-overlay')?.classList.contains('hidden')).toBe(true);
    expect(appRoot.querySelector('#dream-layer #btn-codex')).toBeNull();
    store.dispose();
  });

  it('routes Prologue -> Live Title -> Direct Sky -> Minigame -> mg_1_done -> Shift-1 Soft Dream transitions', async () => {
    const appRoot = document.getElementById('app')!;
    const store = new StateStore();
    const audio = createMockAudioEngine();
    const voice = createMockVoiceEngine();
    const dialogue = new DialogueRunner(store, audio.playCue);
    const scheduler = new StoryletScheduler();
    const minigames = new MinigameRegistry();

    const ui = new AppShell(
      appRoot,
      store,
      audio as never,
      voice as never,
      dialogue,
      scheduler,
      minigames
    );

    const optics = Object.assign(createMockOpticsScene(), {
      setDecodedTargetIds: vi.fn(),
    });
    const showcase = createMockShowcaseScene();
    const dream = Object.assign(createMockDreamCanvas(), {
      setAnomalyState: vi.fn(),
    });
    ui.attachRenderers(optics as never, showcase as never, dream as never);
    const firstActiveIdx = dream.setActive.mock.calls.findIndex((c) => c[0] === true);
    const firstWitnessIdx = dream.setState.mock.calls.findIndex(
      (c) => c[3] === 'phantom_upload_witness' && c[5] === false
    );
    expect(firstActiveIdx).toBeGreaterThanOrEqual(0);
    expect(firstWitnessIdx).toBeGreaterThanOrEqual(0);
    expect(dream.setState.mock.invocationCallOrder[firstWitnessIdx]).toBeLessThan(
      dream.setActive.mock.invocationCallOrder[firstActiveIdx]
    );
    await vi.waitFor(() => {
      expect(document.querySelector('[data-intro-jump="complete"]')).not.toBeNull();
    });

    const stageEl = appRoot.querySelector<HTMLElement>('#transition-stage')!;
    const bootEl = appRoot.querySelector<HTMLElement>('#boot-screen')!;
    expect(stageEl).not.toBeNull();
    expect(store.getState().humanity).toBe(90);
    expect(store.getState().maxHumanity).toBe(90);
    expect(appRoot.querySelector('#psyche-whisper')).toBeNull();
    expect(store.getState().introStage).toBe('prologue');
    expect(bootEl.dataset.bootVisual).toBe('breath');

    // 1. Step through interactive Prologue (Assistant w/ wake effect & oscillation -> Overseer 5-phase Wakeup -> Live Title)
    const seenVisuals = new Set<string>();
    // Unlock audio breath & trigger wake-up effect
    bootEl.click();
    await vi.advanceTimersByTimeAsync(1100);
    if (bootEl.dataset.bootVisual) seenVisuals.add(bootEl.dataset.bootVisual);

    let sawExploreTier = false;
    let sawConsequentialTier = false;
    for (let step = 0; step < 200; step++) {
      if (bootEl.dataset.bootVisual) seenVisuals.add(bootEl.dataset.bootVisual);
      if (store.getState().introStage === 'title') break;

      const continueBtn = appRoot.querySelector<HTMLButtonElement>('#prologue-choices .prologue-continue-bar');
      const choiceBtn =
        appRoot.querySelector<HTMLButtonElement>('#prologue-choices .choice-line:not([data-choice-kind="ask"])') ??
        appRoot.querySelector<HTMLButtonElement>('#prologue-choices .choice-line');
      if (choiceBtn) {
        if (appRoot.querySelector('#prologue-choices .is-tier-explore')) sawExploreTier = true;
        if (appRoot.querySelector('#prologue-choices .is-tier-consequential')) sawConsequentialTier = true;
        expect(appRoot.querySelector('#prologue-choices .choice-affinity-dot')).toBeNull();
        choiceBtn.click();
      } else if (continueBtn) {
        continueBtn.click();
      } else {
        bootEl.click();
      }
      await vi.advanceTimersByTimeAsync(2600);
    }

    expect(seenVisuals.has('prologue_assistant')).toBe(true);
    expect(seenVisuals.has('prologue_handoff')).toBe(true);
    expect(seenVisuals.has('prologue_wakeup')).toBe(true);
    expect(dream.setDrowsyPeek).toHaveBeenCalledWith(true);
    expect(dream.triggerWakeSequence).toHaveBeenCalled();
    expect(dream.triggerSleepClose).toHaveBeenCalled();
    expect(dream.setHumanityOscillation).toHaveBeenCalled();
    expect(sawExploreTier).toBe(true);
    expect(sawConsequentialTier).toBe(true);
    expect(store.getState().introStage).toBe('title');
    expect(optics.setAmbientDrift).toHaveBeenCalledWith(true);
    expect(appRoot.querySelector('#title-overlay')?.classList.contains('hidden')).toBe(false);

    // 2. Single primary CTA (`OPEN APERTURE`) pulls cleanly into scan_target_1 (Target #1 only + magnetic detent)
    appRoot.querySelector<HTMLButtonElement>('#btn-title-primary')!.click();
    await vi.advanceTimersByTimeAsync(4300);
    expect(store.getState().mode).toBe('waking_3d');
    expect(store.getState().introStage).toBe('scan_target_1');
    expect(optics.pullInToTarget1).toHaveBeenCalled();
    expect(optics.setVisibleTargetIds).toHaveBeenCalledWith([INTRO_TARGET_1_ID]);
    expect(optics.setMagneticDetentTarget).toHaveBeenCalledWith(INTRO_TARGET_1_ID);

    // 3. Locking Target #1 and clicking etched CTA dives DIRECTLY into fixed Target #1 starter (CON-02)
    const target1Spec = optics.getAnomalySpecs().find((a) => a.id === INTRO_TARGET_1_ID)!;
    store.recordAnomalyScan(target1Spec.id, target1Spec.anomalyGain, target1Spec.label);
    ui.onOpticsTelemetry({
      raDeg: target1Spec.raDeg,
      decDeg: target1Spec.decDeg,
      fovDeg: 22,
      zoomX: 3.2,
      zoomNorm: 0.72,
      zoomStage: 'DEEP FIELD',
      focusedAnomaly: target1Spec,
      alignmentScore: 0.96,
      wavelengthMatch: 0.98,
      lockProgress: 1,
      markers: [],
    });

    const calibrateBtn = appRoot.querySelector<HTMLButtonElement>('#btn-enter-inspect')!;
    const briefEl = appRoot.querySelector<HTMLElement>('#reticle-brief')!;
    expect(calibrateBtn.classList.contains('hidden')).toBe(false);
    expect(calibrateBtn.textContent).toContain('CON-02');
    // Integrated lower-chord CTA lives inside Proposal C Zeiss Iris Stage (zero detached bottom button!)
    expect(briefEl.contains(calibrateBtn)).toBe(true);
    expect(appRoot.querySelector('.reticle-readout #btn-enter-inspect')).toBeNull();
    expect(briefEl.classList.contains('hidden')).toBe(false);
    expect(briefEl.dataset.minigameId).toBe('constellation_recall');
    expect(appRoot.querySelector('#reticle-brief-meta')?.textContent).toContain('STAR SYSTEM');
    expect(appRoot.querySelector('#reticle-brief-meta')?.textContent).toContain('CON-02');
    expect(appRoot.querySelector('#reticle-brief-title')?.textContent).toContain('SOL–CENTAURI');
    expect(appRoot.querySelector('#reticle-brief-canvas-mount canvas.iris-stage-canvas')).not.toBeNull();
    expect(appRoot.querySelector('#reticle-brief-goal')?.textContent).toContain('GOAL');
    expect(appRoot.querySelector('#reticle-brief-countdown')?.classList.contains('hidden')).toBe(true);
    expect(appRoot.querySelector('#reticle-scale-etch')?.textContent).toContain('STAR SYSTEM');
    expect(appRoot.querySelector('.reticle')?.getAttribute('data-scale-class')).toBe('star_system');

    calibrateBtn.click();
    expect(stageEl.dataset.kind).toBe('optical_dive');
    expect(stageEl.classList.contains('is-dive-brief')).toBe(false);
    expect(appRoot.querySelector('#reticle-brief')?.classList.contains('hidden')).toBe(false);
    expect(appRoot.querySelector('#reticle-brief')?.getAttribute('data-brief-phase')).toBe('diving');
    expect(optics.triggerTransitionDive).toHaveBeenCalledTimes(1);
    expect(optics.triggerTransitionDive).toHaveBeenCalledWith(INTRO_TARGET_1_ID);

    // Re-entrant double-click + mid-dive telemetry must NOT re-trigger dive or stall brief in locked phase
    calibrateBtn.click();
    ui.onOpticsTelemetry({
      raDeg: target1Spec.raDeg,
      decDeg: target1Spec.decDeg,
      fovDeg: 22,
      zoomX: 3.2,
      zoomNorm: 0.72,
      zoomStage: 'DEEP FIELD',
      focusedAnomaly: target1Spec,
      alignmentScore: 0.96,
      wavelengthMatch: 0.98,
      lockProgress: 1,
      markers: [],
    });
    expect(optics.triggerTransitionDive).toHaveBeenCalledTimes(1);
    expect(appRoot.querySelector('#reticle-brief')?.getAttribute('data-brief-phase')).toBe('diving');

    // Brief shows engaging confirmation for 520ms, fades out over 320ms, and is completely hidden before minigame lands
    await vi.advanceTimersByTimeAsync(560);
    expect(appRoot.querySelector('#reticle-brief')?.getAttribute('data-brief-phase')).toBe('fading');
    await vi.advanceTimersByTimeAsync(360);
    expect(appRoot.querySelector('#reticle-brief')?.classList.contains('hidden')).toBe(true);

    await vi.advanceTimersByTimeAsync(1900);
    await vi.waitFor(() => {
      expect(appRoot.querySelector('#minigame-overlay')?.classList.contains('hidden')).toBe(false);
    });
    expect(appRoot.querySelector('#reticle-brief')?.classList.contains('hidden')).toBe(true);

    expect(appRoot.querySelector('#optics-layer')?.classList.contains('hidden')).toBe(true);
    expect(appRoot.querySelector('#minigame-layer')?.classList.contains('hidden')).toBe(false);
    expect(store.getMinigameIdForTarget(INTRO_TARGET_1_ID, 'fallback')).toBe(INTRO_TARGET_1_MINIGAME);
    expect(store.getMinigameIdForTarget(INTRO_TARGET_CALIB2_ID, 'fallback')).toBe(INTRO_TARGET_CALIB2_MINIGAME);
    expect(store.getMinigameIdForTarget(INTRO_TARGET_2_ID, 'fallback')).toBe(INTRO_TARGET_2_MINIGAME);
    expect(appRoot.querySelector('#mg-instrument-code')?.textContent).toBe('CON-02');

    // 4. Completing Target #1 advances scan_target_1 -> scan_target_calib2 with clickable M57 guidance whisper
    store.recordMinigameCompletion(INTRO_TARGET_1_ID, target1Spec.label, { grade: 'clean' });
    appRoot.querySelector<HTMLButtonElement>('#mg-btn-close')!.click();
    expect(stageEl.dataset.kind).toBe('optical_pullback');
    await vi.advanceTimersByTimeAsync(3000);
    expect(optics.triggerPullbackArrival).toHaveBeenCalled();
    expect(optics.setDecodedTargetIds).toHaveBeenCalledWith(new Set([INTRO_TARGET_1_ID]));
    expect(
      appRoot
        .querySelector(`.sky-marker[data-anomaly-id="${INTRO_TARGET_1_ID}"]`)
        ?.classList.contains('decoded')
    ).toBe(true);
    expect(appRoot.querySelector('#minigame-layer')?.classList.contains('hidden')).toBe(true);
    expect(appRoot.querySelector('#optics-layer')?.classList.contains('hidden')).toBe(false);
    expect(store.getState().mode).toBe('waking_3d');
    expect(store.getState().introStage).toBe('scan_target_calib2');
    expect(optics.setMagneticDetentTarget).toHaveBeenCalledWith(INTRO_TARGET_CALIB2_ID);
    expect(appRoot.querySelector('#sky-psyche-whisper')?.classList.contains('hidden')).toBe(true);

    // Completed system must show COMPLETED on reticle, set dotted completed state, silence probe audio, and keep #reticle-brief & scan CTA hidden (no rescan!)
    audio.updateProbeSignal.mockClear();
    ui.onOpticsTelemetry({
      raDeg: target1Spec.raDeg,
      decDeg: target1Spec.decDeg,
      fovDeg: 22,
      zoomX: 3.2,
      zoomNorm: 0.72,
      zoomStage: 'DEEP FIELD',
      focusedAnomaly: target1Spec,
      alignmentScore: 0.96,
      wavelengthMatch: 0.98,
      lockProgress: 1,
      markers: [],
    });
    expect(appRoot.querySelector('#reticle-brief')?.classList.contains('hidden')).toBe(true);
    expect(calibrateBtn.classList.contains('hidden')).toBe(true);
    expect(appRoot.querySelector('#reticle-target')?.textContent).toContain('COMPLETED');
    expect(appRoot.querySelector('#reticle-target')?.classList.contains('is-completed')).toBe(true);
    expect(appRoot.querySelector('.reticle')?.getAttribute('data-target-state')).toBe('completed');
    expect(Number(appRoot.querySelector('#reticle-lock-ring')?.getAttribute('stroke-dashoffset'))).toBeCloseTo(477.5, 1);
    expect(audio.updateProbeSignal).toHaveBeenLastCalledWith(0, 0, 0);

    await vi.advanceTimersByTimeAsync(2000);
    const whisperLink = appRoot.querySelector<HTMLButtonElement>(
      `#sky-psyche-whisper [data-target-link="${INTRO_TARGET_CALIB2_ID}"]`
    );
    expect(whisperLink).not.toBeNull();
    expect(appRoot.querySelector('#sky-psyche-whisper')?.classList.contains('hidden')).toBe(false);
    whisperLink!.click();
    expect(optics.slewToAnomaly).toHaveBeenCalledWith(INTRO_TARGET_CALIB2_ID);

    // 4a. Calibration #2 (PRM-09 M57 Spectral Shell) completes -> mg_1_done -> Sibling comms + [[target:...]] jump
    const calib2Spec = optics.getAnomalySpecs().find((a) => a.id === INTRO_TARGET_CALIB2_ID)!;
    store.recordAnomalyScan(calib2Spec.id, calib2Spec.anomalyGain, calib2Spec.label);
    ui.onOpticsTelemetry({
      raDeg: calib2Spec.raDeg,
      decDeg: calib2Spec.decDeg,
      fovDeg: 22,
      zoomX: 3.2,
      zoomNorm: 0.72,
      zoomStage: 'DEEP FIELD',
      focusedAnomaly: calib2Spec,
      alignmentScore: 0.96,
      wavelengthMatch: 0.98,
      lockProgress: 1,
      markers: [],
    });
    expect(calibrateBtn.textContent).toContain('PRM-09');
    calibrateBtn.click();
    await vi.advanceTimersByTimeAsync(2700);
    await vi.waitFor(() => {
      expect(appRoot.querySelector('#mg-instrument-code')?.textContent).toBe('PRM-09');
    });
    await vi.advanceTimersByTimeAsync(1200);
    expect(appRoot.querySelector('#reticle-brief')?.classList.contains('hidden')).toBe(true);

    store.recordMinigameCompletion(INTRO_TARGET_CALIB2_ID, calib2Spec.label, { grade: 'clean' });
    appRoot.querySelector<HTMLButtonElement>('#mg-btn-close')!.click();
    await vi.advanceTimersByTimeAsync(3000);
    expect(store.getState().introStage).toBe('mg_1_done');

    await vi.advanceTimersByTimeAsync(2500);
    appRoot.querySelector<HTMLButtonElement>('#btn-toast-open')!.click();
    expect(appRoot.querySelector('#comms-panel')?.classList.contains('hidden')).toBe(false);

    for (let step = 0; step < 12; step++) {
      if (appRoot.querySelector(`#comms-scroll [data-target-link="${INTRO_TARGET_2_ID}"]`)) break;
      const sibChoice =
        appRoot.querySelector<HTMLButtonElement>('#comms-choices .choice-line:not([data-choice-kind="ask"])') ??
        appRoot.querySelector<HTMLButtonElement>('#comms-choices .choice-line');
      if (!sibChoice) break;
      sibChoice.click();
      await vi.advanceTimersByTimeAsync(900);
    }

    const sibTargetLink = appRoot.querySelector<HTMLButtonElement>(
      `#comms-scroll [data-target-link="${INTRO_TARGET_2_ID}"]`
    );
    expect(sibTargetLink).not.toBeNull();
    sibTargetLink!.click();
    expect(appRoot.querySelector('#comms-panel')?.classList.contains('hidden')).toBe(true);
    expect(store.getState().introStage).toBe('scan_target_2');
    expect(optics.slewToAnomaly).toHaveBeenCalledWith(INTRO_TARGET_2_ID);

    // 4b. Shift 1 mg_2_done keeps shift === 1 and unlocks Shift 1 optional targets until Dream 1 wake advances to Shift 2
    store.devPatch({
      introStage: 'mg_2_done',
      decodedMinigameTargets: [INTRO_TARGET_1_ID, INTRO_TARGET_CALIB2_ID, INTRO_TARGET_2_ID],
    });
    expect(store.getState().shift).toBe(1);
    expect(optics.setVisibleTargetIds).toHaveBeenLastCalledWith([
      INTRO_TARGET_1_ID,
      INTRO_TARGET_CALIB2_ID,
      INTRO_TARGET_2_ID,
      'carina_rift_nebula',
    ]);

    // 5. Entering 2D Dream hides any locked #reticle-brief, prewarms DreamCanvas, and runs seamless 34s R2-A Sleep Entry -> Dream Cloud -> D2 Frosted Melt -> Dialogue
    document.querySelector<HTMLButtonElement>('[data-intro-jump="complete"]')!.click();
    await vi.advanceTimersByTimeAsync(400);
    // Lock an incomplete optional target so #reticle-brief is visible right before entering dream
    const carinaSpec = optics.getAnomalySpecs().find((a) => a.id === 'carina_rift_nebula')!;
    store.recordAnomalyScan(carinaSpec.id, carinaSpec.anomalyGain, carinaSpec.label);
    ui.onOpticsTelemetry({
      raDeg: carinaSpec.raDeg,
      decDeg: carinaSpec.decDeg,
      fovDeg: 22,
      zoomX: 3.2,
      zoomNorm: 0.72,
      zoomStage: 'DEEP FIELD',
      focusedAnomaly: carinaSpec,
      alignmentScore: 0.96,
      wavelengthMatch: 0.98,
      lockProgress: 1,
      markers: [],
    });
    expect(appRoot.querySelector('#reticle-brief')?.classList.contains('hidden')).toBe(false);

    appRoot.querySelector<HTMLButtonElement>('#btn-enter-dream')!.click();
    const ritualOverlay = appRoot.querySelector<HTMLElement>('#dream-ritual-overlay')!;
    expect(appRoot.querySelector('#reticle-brief')?.classList.contains('hidden')).toBe(true);
    expect(dream.prewarm).toHaveBeenCalled();
    expect(ritualOverlay.classList.contains('is-active')).toBe(true);
    expect(ritualOverlay.dataset.ritualKind).toBe('sleep_entry');
    // Late optics telemetry during sleep entry lead-in must NOT re-open #reticle-brief
    await vi.advanceTimersByTimeAsync(200);
    ui.onOpticsTelemetry({
      raDeg: carinaSpec.raDeg,
      decDeg: carinaSpec.decDeg,
      fovDeg: 22,
      zoomX: 3.2,
      zoomNorm: 0.72,
      zoomStage: 'DEEP FIELD',
      focusedAnomaly: carinaSpec,
      alignmentScore: 0.96,
      wavelengthMatch: 0.98,
      lockProgress: 1,
      markers: [],
    });
    expect(appRoot.querySelector('#reticle-brief')?.classList.contains('hidden')).toBe(true);
    // Hold Space fast-pass (6x) through closed-lid swap into live Dream Cloud
    window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space' }));
    await vi.advanceTimersByTimeAsync(7500);
    window.dispatchEvent(new KeyboardEvent('keyup', { key: ' ', code: 'Space' }));
    expect(ritualOverlay.classList.contains('is-active')).toBe(false);
    expect(appRoot.querySelector('#reticle-brief')?.classList.contains('hidden')).toBe(true);
    expect(appRoot.querySelector('#optics-layer')?.classList.contains('hidden')).toBe(true);
    expect(appRoot.querySelector('#dream-layer')?.classList.contains('hidden')).toBe(false);
    expect(appRoot.querySelector<HTMLElement>('#dream-layer')?.dataset.dreamSubmode).toBe('cloud');
    expect(appRoot.querySelector('#btn-dream-wake-threshold')?.classList.contains('hidden')).toBe(true);

    // Trigger D2 Frosted Surface Melt (6.5s) from Dream Cloud -> Layout-A Persona Dialogue (Room 1: spouse)
    document.querySelector<HTMLButtonElement>('[data-qa-action="dream-room-melt"]')!.click();
    expect(ritualOverlay.classList.contains('is-active')).toBe(true);
    expect(ritualOverlay.dataset.ritualKind).toBe('room_melt');
    await vi.advanceTimersByTimeAsync(7200);
    expect(ritualOverlay.classList.contains('is-active')).toBe(false);
    expect(appRoot.querySelector<HTMLElement>('#dream-layer')?.dataset.dreamSubmode).toBe('dialogue');
    expect(dream.setAnomalyState).toHaveBeenCalled();
    expect(store.getState().dreamVisitedRoomsThisShift).toContain('phantom_spouse');
    expect(appRoot.querySelector('#dream-scroll .dialogue-entry')?.getAttribute('data-channel')).toBe('dream');

    // Choice click triggers selection pulse during reply beat and settles cleanly
    const firstChoice = appRoot.querySelector<HTMLButtonElement>('#dream-choices .choice-line')!;
    firstChoice.click();
    expect(appRoot.querySelector('#dream-choices')?.classList.contains('is-locked')).toBe(true);
    expect(firstChoice.classList.contains('is-selected')).toBe(true);
    await vi.advanceTimersByTimeAsync(650);
    expect(appRoot.querySelector('#dream-choices')?.classList.contains('is-locked')).toBe(false);

    // Return to Mist -> visit Room 2 (phantom_younger_self) -> Return to Mist -> Wake Threshold unlocks -> Overseer Audit
    const uiPriv = ui.parts.dreamCtl as {
      activeDreamSnapshot: {
        knot: string;
        entries: Array<{ speaker: string; text: string }>;
        lastAddedEntries: Array<{ speaker: string; text: string }>;
        choices: [];
        ended: boolean;
        returnToCloud?: boolean;
      } | null;
      renderDreamDialogue: () => void;
      enterPersonaFromCloud: (personaId: string, originNorm?: { x: number; y: number }) => void;
    };
    uiPriv.activeDreamSnapshot = {
      knot: 'dream_shift1_audit',
      entries: [{ speaker: 'phantom_spouse', text: 'I will be right here by the sink.' }],
      lastAddedEntries: [{ speaker: 'phantom_spouse', text: 'I will be right here by the sink.' }],
      choices: [],
      ended: true,
      returnToCloud: true,
    };
    uiPriv.renderDreamDialogue();
    const returnCloudBtn = appRoot.querySelector<HTMLButtonElement>('#btn-return-cloud');
    expect(returnCloudBtn).not.toBeNull();
    returnCloudBtn!.click();
    expect(ritualOverlay.classList.contains('is-active')).toBe(true);
    expect(ritualOverlay.dataset.ritualKind).toBe('room_melt');
    await vi.advanceTimersByTimeAsync(7200);
    expect(appRoot.querySelector<HTMLElement>('#dream-layer')?.dataset.dreamSubmode).toBe('cloud');
    // Still only 1 of 2 required Shift 1 rooms visited -> Wake Threshold remains hidden
    expect(appRoot.querySelector('#btn-dream-wake-threshold')?.classList.contains('hidden')).toBe(true);

    // Enter Room 2 (phantom_younger_self), then return to cloud -> Wake Threshold unlocks
    uiPriv.enterPersonaFromCloud('phantom_younger_self', { x: 0.35, y: 0.45 });
    await vi.advanceTimersByTimeAsync(7200);
    expect(store.getState().dreamVisitedRoomsThisShift).toEqual([
      'phantom_spouse',
      'phantom_younger_self',
    ]);
    uiPriv.activeDreamSnapshot = {
      knot: 'dream_shift1_younger_self',
      entries: [{ speaker: 'phantom_younger_self', text: 'Door is down the hall.' }],
      lastAddedEntries: [{ speaker: 'phantom_younger_self', text: 'Door is down the hall.' }],
      choices: [],
      ended: true,
      returnToCloud: true,
    };
    uiPriv.renderDreamDialogue();
    appRoot.querySelector<HTMLButtonElement>('#btn-return-cloud')!.click();
    await vi.advanceTimersByTimeAsync(7200);
    const wakeThresholdBtn = appRoot.querySelector<HTMLButtonElement>('#btn-dream-wake-threshold');
    expect(wakeThresholdBtn).not.toBeNull();
    expect(wakeThresholdBtn!.classList.contains('hidden')).toBe(false);

    // 6. Clicking Wake Threshold triggers overseer_slice + Overseer audit directly
    wakeThresholdBtn!.click();
    expect(stageEl.dataset.kind).toBe('overseer_slice');
    expect(appRoot.querySelector('#reticle-brief')?.classList.contains('hidden')).toBe(true);
    await vi.advanceTimersByTimeAsync(1400);
    expect(appRoot.querySelector('#overseer-panel')?.classList.contains('hidden')).toBe(false);
    expect(appRoot.querySelector('#overseer-scroll .dialogue-entry')?.getAttribute('data-channel')).toBe('overseer');

    // 7. Waking from Dream 1 (including direct #btn-return-3d inside Overseer when no resumeDreamKnot) runs R2-A Sleep Exit
    const shiftStatusEvents: unknown[] = [];
    store.subscribeStatusShift((ev) => shiftStatusEvents.push(ev));
    const uiOvPriv = ui.parts.dreamCtl as {
      activeOverseerSnapshot: {
        knot: string;
        entries: Array<{ speaker: string; text: string }>;
        lastAddedEntries: Array<{ speaker: string; text: string }>;
        choices: [];
        ended: boolean;
      } | null;
      renderOverseerDialogue: () => void;
    };
    uiOvPriv.activeOverseerSnapshot = {
      knot: 'overseer_interrogation',
      entries: [{ speaker: 'overseer', text: 'Baseline held. Rest until next watch.' }],
      lastAddedEntries: [{ speaker: 'overseer', text: 'Baseline held. Rest until next watch.' }],
      choices: [],
      ended: true,
    };
    uiOvPriv.renderOverseerDialogue();
    const returnBtn = appRoot.querySelector<HTMLButtonElement>('#overseer-choices #btn-return-3d');
    expect(returnBtn).not.toBeNull();
    returnBtn!.click();
    expect(ritualOverlay.classList.contains('is-active')).toBe(true);
    expect(ritualOverlay.dataset.ritualKind).toBe('sleep_exit');
    expect(store.getState().shift).toBe(1);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space' }));
    await vi.advanceTimersByTimeAsync(7500);
    window.dispatchEvent(new KeyboardEvent('keyup', { key: ' ', code: 'Space' }));
    expect(ritualOverlay.classList.contains('is-active')).toBe(false);
    expect(store.getState().shift).toBe(2);
    expect(store.getState().mode).toBe('waking_3d');
    expect(shiftStatusEvents.length).toBe(0);
    store.dispose();
  });

  it('enforces streamlined dialogue chrome (#1/#10), Feedback mute (#4a), 15s prologue ramp (#3), Shift 2+ Codex archive hint (#12), Shift 1 sleep gate (#13), and New Run reticle reset (#9)', async () => {
    const appRoot = document.getElementById('app')!;
    const store = new StateStore();
    const audio = Object.assign(createMockAudioEngine(), {
      setModalAudioSuppression: vi.fn(),
    });
    const voice = Object.assign(createMockVoiceEngine(), {
      setSuppressed: vi.fn(),
    });
    const dialogue = new DialogueRunner(store, audio.playCue);
    const scheduler = new StoryletScheduler();
    const minigames = new MinigameRegistry();

    const ui = new AppShell(
      appRoot,
      store,
      audio as never,
      voice as never,
      dialogue,
      scheduler,
      minigames
    );

    const optics = Object.assign(createMockOpticsScene(), {
      setDecodedTargetIds: vi.fn(),
    });
    const showcase = createMockShowcaseScene();
    const dream = Object.assign(createMockDreamCanvas(), {
      setAnomalyState: vi.fn(),
    });
    ui.attachRenderers(optics as never, showcase as never, dream as never);
    await vi.waitFor(() => {
      expect(document.querySelector('[data-intro-jump="complete"]')).not.toBeNull();
    });

    // #1 & #10: Top-right speaker/avatar bays are dropped across every dialogue surface
    expect(appRoot.querySelector('#prologue-speaker-bay')).toBeNull();
    expect(appRoot.querySelector('#comms-avatar-bay')).toBeNull();
    expect(appRoot.querySelector('#dream-speaker-bay')).toBeNull();
    expect(appRoot.querySelector('#overseer-avatar-bay')).toBeNull();
    expect(appRoot.querySelector('#future-avatar-bay')).toBeNull();
    expect(appRoot.querySelector('#comms-header-title')?.textContent).toBe('14 LIGHT-MIN · 14m LAG');

    // #4a: Opening Feedback via F8 immediately suppresses VoiceEngine & mutes AudioEngine, and restores on close
    // (the overlay chunk loads on first use, so the dialog opens once that import resolves)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'F8' }));
    await vi.waitFor(() => {
      expect(document.querySelector('#fb-dialog')?.hasAttribute('open')).toBe(true);
    });
    expect(voice.setSuppressed).toHaveBeenCalledWith(true);
    expect(audio.setModalAudioSuppression).toHaveBeenCalledWith('muted');
    // Spacebar inside open Feedback dialog must not advance BootView prologue
    const visualBeforeSpace = appRoot.querySelector<HTMLElement>('#boot-screen')?.dataset.bootVisual;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    expect(appRoot.querySelector<HTMLElement>('#boot-screen')?.dataset.bootVisual).toBe(visualBeforeSpace);

    document.querySelector<HTMLButtonElement>('#fb-close-btn')!.click();
    expect(voice.setSuppressed).toHaveBeenLastCalledWith(false);
    expect(audio.setModalAudioSuppression).toHaveBeenLastCalledWith('none');

    // #3: Prologue assistant -> wakeup transition keeps ribbon hidden during 15s signal ramp and plays transfer_acquire
    appRoot.querySelector<HTMLElement>('#boot-screen')!.click();
    await vi.advanceTimersByTimeAsync(1300);
    // Advance assistant lines/choices until the handoff starts
    for (let step = 0; step < 40; step++) {
      const bootEl = appRoot.querySelector<HTMLElement>('#boot-screen')!;
      if (bootEl.dataset.bootVisual === 'prologue_handoff') break;
      const continueBtn = appRoot.querySelector<HTMLButtonElement>('#prologue-choices .prologue-continue-bar');
      const choiceBtn =
        appRoot.querySelector<HTMLButtonElement>('#prologue-choices .choice-line:not([data-choice-kind="ask"])') ??
        appRoot.querySelector<HTMLButtonElement>('#prologue-choices .choice-line');
      if (choiceBtn) choiceBtn.click();
      else if (continueBtn) continueBtn.click();
      await vi.advanceTimersByTimeAsync(400);
    }
    // Advance past 5.2s handoff static + 300ms slice midpoint -> enters 15s anim_transfer ramp
    await vi.advanceTimersByTimeAsync(5600);
    expect(audio.playCue).toHaveBeenCalledWith('transfer_acquire');
    // Midway through the 15s ramp (8s in): right-hand Overseer ribbon MUST stay hidden
    await vi.advanceTimersByTimeAsync(8000);
    expect(appRoot.querySelector('#prologue-convo-ribbon')?.classList.contains('hidden')).toBe(true);
    // Near the end of the 15s ramp (14.4s in): ribbon glides in, then Overseer wakeup begins at 15s
    await vi.advanceTimersByTimeAsync(6400);
    expect(appRoot.querySelector('#prologue-convo-ribbon')?.classList.contains('hidden')).toBe(false);
    await vi.advanceTimersByTimeAsync(800);
    expect(appRoot.querySelector<HTMLElement>('#boot-screen')?.dataset.bootVisual).toBe('prologue_wakeup');

    // #13: Shift 1 mg_2_done hides Sleep CTA until shift1_sleep_explained is true
    store.devPatch({
      mode: 'waking_3d',
      shift: 1,
      introStage: 'mg_2_done',
      scannedAnomalyIds: [INTRO_TARGET_1_ID, INTRO_TARGET_CALIB2_ID, INTRO_TARGET_2_ID],
      decodedMinigameTargets: [INTRO_TARGET_1_ID, INTRO_TARGET_CALIB2_ID, INTRO_TARGET_2_ID],
    });
    expect(appRoot.querySelector<HTMLElement>('.stage')?.dataset.sleepExplained).toBe('0');
    appRoot.querySelector<HTMLButtonElement>('#btn-enter-dream')!.click();
    // Clicking gated Sleep CTA does NOT launch sleep_entry ritual
    expect(appRoot.querySelector<HTMLElement>('#dream-ritual-overlay')?.dataset.ritualKind || '').not.toBe('sleep_entry');

    // Once shift1_sleep_explained is recorded, Sleep CTA unlocks cleanly
    store.setStoryFlag('shift1_sleep_explained', true);
    expect(appRoot.querySelector<HTMLElement>('.stage')?.dataset.sleepExplained).toBe('1');

    // #12: Quiet Codex-only archive indicator stays hidden in Shift 1, appears in Shift 2+ when archive unlocks, and opens inst_prior_copies
    store.devPatch({ codexUnlocks: ['archive_1406_echo'] });
    expect(appRoot.querySelector('#btn-archive-codex-hint')?.classList.contains('hidden')).toBe(true);

    store.devPatch({ shift: 2, introStage: 'complete' });
    const archiveHintBtn = appRoot.querySelector<HTMLButtonElement>('#btn-archive-codex-hint')!;
    expect(archiveHintBtn.classList.contains('hidden')).toBe(false);
    archiveHintBtn.click();
    expect(appRoot.querySelector('#codex-overlay')?.classList.contains('hidden')).toBe(false);
    // Flush queueMicrotask in CodexView that marks inst_prior_copies seen
    await Promise.resolve();
    expect(archiveHintBtn.classList.contains('hidden')).toBe(true);
    appRoot.querySelector<HTMLButtonElement>('#btn-codex-close')!.click();

    // #13 Guided comms -> Dream handoff when dialogue emits enterDream: true
    const commsCtrl = ui.parts.comms as {
      activeCommsSnapshot: {
        knot: string;
        entries: Array<{ speaker: string; text: string; enterDream?: boolean }>;
        lastAddedEntries: Array<{ speaker: string; text: string; enterDream?: boolean }>;
        choices: [];
        ended: boolean;
      } | null;
      renderCommsDialogue: () => void;
    };
    appRoot.querySelector('#comms-panel')?.classList.remove('hidden');
    commsCtrl.activeCommsSnapshot = {
      knot: 'intro_sibling_second_call',
      entries: [{ speaker: 'sibling_primary', text: 'Get some rest.', enterDream: true }],
      lastAddedEntries: [{ speaker: 'sibling_primary', text: 'Get some rest.', enterDream: true }],
      choices: [],
      ended: true,
    };
    commsCtrl.renderCommsDialogue();
    // In play the dream chunk is preloaded during Shift 1; do the same before the first dream here.
    await ui.parts.dreamScenes.preload();
    expect(ui.parts.dreamScenes.isLoaded).toBe(true);
    const enterDreamFromCommsBtn = appRoot.querySelector<HTMLButtonElement>('#btn-comms-enter-dream');
    expect(enterDreamFromCommsBtn).not.toBeNull();
    enterDreamFromCommsBtn!.click();
    expect(appRoot.querySelector('#comms-panel')?.classList.contains('hidden')).toBe(true);
    expect(appRoot.querySelector<HTMLElement>('#dream-ritual-overlay')?.dataset.ritualKind).toBe('sleep_entry');
    window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space' }));
    await vi.advanceTimersByTimeAsync(7500);
    window.dispatchEvent(new KeyboardEvent('keyup', { key: ' ', code: 'Space' }));
    expect(appRoot.querySelector<HTMLElement>('#dream-layer')?.dataset.dreamSubmode).toBe('cloud');

    // #1 Overseer header glyph preserves crude_smiley SVG morph inside compact .overseer-header
    document.querySelector<HTMLButtonElement>('[data-overseer-h="84"]')!.click();
    await vi.advanceTimersByTimeAsync(1400);
    expect(appRoot.querySelector('#overseer-header-glyph svg')).not.toBeNull();
    store.devPatch({ crudeSmileyForced: true });
    expect(appRoot.querySelector<HTMLElement>('#overseer-header-glyph')?.dataset.overseerVariant).toBe('crude_smiley');

    // #9 Bonus Bug A: New Run / reset clears OpticsScene decodedTargetIds explicitly
    optics.setDecodedTargetIds.mockClear();
    document.querySelector<HTMLButtonElement>('#qa-reset-btn')!.click();
    expect(optics.setDecodedTargetIds).toHaveBeenCalledWith(new Set());
    expect(appRoot.querySelector('.reticle')?.getAttribute('data-target-state')).toBeNull();

    store.dispose();
  });
});
