import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import anomaliesData from '../../src/content/anomalies.json';
import { MinigameRegistry } from '../../src/engine/minigames/MinigameRegistry';
import type { AnomalySpec } from '../../src/engine/OpticsScene';
import { StateStore } from '../../src/engine/StateStore';
import { TelemetryLogger } from '../../src/engine/TelemetryLogger';
import { MinigameHostView } from '../../src/ui/views/MinigameHostView';
import { OpticalIrisStageView } from '../../src/ui/views/OpticalIrisStageView';
import {
  createMockAudioEngine,
  createMockShowcaseScene,
  installJsdomCanvasAndObservers,
} from './domTestHelpers';

function buildOverlayDom(): HTMLElement {
  const root = document.createElement('div');
  root.innerHTML = `
    <div class="stage">
      <div class="minigame-overlay hidden" id="minigame-overlay" data-vibe="warm">
        <div class="mg-top-hud">
          <span id="mg-instrument-code"></span>
          <span id="mg-instrument-title"></span>
          <span id="mg-instrument-sub"></span>
          <div id="mg-stage-pips">
            <span class="mg-pip" data-stage="1"></span>
            <span class="mg-pip" data-stage="2"></span>
            <span class="mg-pip" data-stage="3"></span>
            <span class="mg-pip hidden" data-stage="4"></span>
          </div>
          <span id="mg-stage-label"></span>
          <i id="mg-stage-fill" style="width:0%"></i>
          <span id="mg-vibe-pill"></span>
          <button id="mg-btn-recenter"></button>
          <button id="mg-btn-guide"></button>
        </div>
        <div id="mg-calibration-banner" class="hidden">
          <strong id="mg-cal-title"></strong>
          <span id="mg-cal-detail"></span>
        </div>
        <aside id="mg-field-guide-card" class="hidden">
          <strong id="mg-guide-title"></strong>
          <p id="mg-guide-target-action-wrap" class="hidden"><span id="mg-guide-target-action"></span></p>
          <span id="mg-guide-principle"></span>
          <span id="mg-guide-goal"></span>
          <span id="mg-guide-warmth"></span>
          <span id="mg-guide-controls"></span>
          <button id="mg-btn-guide-close"></button>
        </aside>
        <div id="minigame-mount"></div>
        <div id="mg-extra-controls" class="hidden"></div>
        <div class="mg-capture-finale iris-stage hidden" id="mg-capture-finale">
          <div class="iris-stage-canvas-mount" id="mg-finale-canvas-mount"></div>
          <div class="iris-stage-content">
            <div class="iris-meridian-top iris-meridian-top-exit">
              <div class="mg-finale-pips sr-only" id="mg-finale-visual"></div>
              <div class="mg-finale-status-row">
                <span id="mg-finale-grade"></span>
                <span id="mg-finale-outcome"></span>
              </div>
              <div id="mg-finale-gain"></div>
            </div>
            <div class="iris-lens-window"></div>
            <div class="iris-meridian-bottom iris-meridian-bottom-exit">
              <div id="mg-finale-snippet" class="hidden"></div>
              <div class="mg-finale-timer hidden"><span id="mg-finale-timer-fill"></span></div>
              <button class="iris-shutter-cta is-mint" id="mg-btn-log-dossier"></button>
            </div>
          </div>
        </div>
        <div class="mg-bottom-console">
          <div id="mg-band-bar">
            <button class="mg-band-btn" data-band-idx="0"></button>
            <button class="mg-band-btn active" data-band-idx="1"></button>
            <button class="mg-band-btn" data-band-idx="2"></button>
            <button class="mg-band-btn" data-band-idx="3"></button>
          </div>
          <div id="mg-readout"></div>
          <div id="mg-cue-whisper"></div>
          <button id="mg-btn-raw"></button>
          <button id="mg-btn-partial" class="hidden"></button>
          <i id="mg-latch-fill" style="width:0%"></i>
          <button id="mg-btn-latch"></button>
          <button id="mg-btn-close"></button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(root);
  return root;
}

describe('MinigameHostView lifecycle & crash regressions', () => {
  let root: HTMLElement;
  let host: MinigameHostView;
  let store: StateStore;

  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = '';
    installJsdomCanvasAndObservers();
    root = buildOverlayDom();
    store = new StateStore();
  });

  afterEach(() => {
    host?.destroy();
    document.body.innerHTML = '';
  });

  async function launchInstrument(id: string) {
    const logger = new TelemetryLogger(store.getState());
    const record = vi.spyOn(logger, 'record');
    const decoded = vi.fn();
    host = new MinigameHostView(root, store, createMockAudioEngine() as never, new MinigameRegistry(), logger);
    const start = host.launch(anomaliesData.anomalies[0] as AnomalySpec, id, decoded);
    return { start, decoded, record };
  }

  const touch = (type: string, pointerId: number, clientX: number) => {
    root.querySelector('canvas')!.dispatchEvent(new PointerEvent(type, {
      bubbles: true, clientX, clientY: 325, pointerId, pointerType: 'touch',
    }));
  };

  it('only the owning finger can launch the probe, and pause cancels the drag', async () => {
    const { start } = await launchInstrument('gravity_slingshot');
    await start;
    const game = host.getActiveMinigame() as unknown as { probeActive: boolean };
    const aim = () => { touch('pointerdown', 1, 710); touch('pointermove', 1, 490); };
    aim();
    touch('pointerdown', 2, 600);
    touch('pointermove', 2, 370);
    touch('pointerup', 2, 370);
    expect(game.probeActive).toBe(false);
    host.setPaused(true);
    touch('pointerup', 1, 490);
    host.setPaused(false);
    expect(game.probeActive).toBe(false);
    aim();
    touch('pointerup', 1, 490);
    expect(game.probeActive).toBe(true);
  });

  it('keeps intentional two-finger gestures and clears both on pause', async () => {
    const { start } = await launchInstrument('coronagraph_mask');
    await start;
    const game = host.getActiveMinigame() as unknown as { activeTouchPts: Map<number, unknown> };
    host.getActiveMinigame()!.getSolvabilityHarness!().solveStage(1);
    touch('pointerdown', 1, 400);
    touch('pointerdown', 2, 480);
    expect(game.activeTouchPts.size).toBe(2);
    host.setPaused(true);
    expect(game.activeTouchPts.size).toBe(0);
  });

  it('inherits a pause during loading and excludes suspended frames and time from the scan', async () => {
    vi.useFakeTimers();
    try {
      const { start, record, decoded } = await launchInstrument('constellation_recall');
      host.setPaused(true);
      await start;
      const game = host.getActiveMinigame()!;
      const draw = vi.spyOn(game as unknown as { onRender(): void }, 'onRender');
      vi.advanceTimersByTime(10000);
      expect(draw).not.toHaveBeenCalled();
      host.setPaused(false);
      vi.advanceTimersByTime(100);
      expect(draw).toHaveBeenCalled();
      const harness = game.getSolvabilityHarness!();
      for (const stage of [1, 2, 3] as const) harness.solveStage(stage);
      expect(record.mock.calls.find(c => c[0] === 'minigame_complete')?.[2]?.durationSec).toBeCloseTo(0.1);
      const finale = root.querySelector('#mg-capture-finale')!;
      vi.advanceTimersByTime(350);
      host.setPaused(true);
      vi.advanceTimersByTime(5000);
      expect(finale.classList.contains('hidden')).toBe(true);
      host.setPaused(false);
      vi.advanceTimersByTime(1000);
      expect(finale.classList.contains('hidden')).toBe(false);
      const text = document.createElement('textarea');
      root.append(text);
      const space = () => new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, cancelable: true });
      expect(text.dispatchEvent(space())).toBe(true);
      host.setPaused(true);
      window.dispatchEvent(space());
      expect(decoded).not.toHaveBeenCalled();
      host.setPaused(false);
      window.dispatchEvent(space());
      expect(decoded).toHaveBeenCalledTimes(1);
    } finally { vi.useRealTimers(); }
  });

  it('launches safely even when attachShowcase has not been called yet (graceful null guard)', async () => {
    const mockAudio = createMockAudioEngine();
    const reg = new MinigameRegistry();
    const spec = anomaliesData.anomalies[0] as AnomalySpec;
    host = new MinigameHostView(
      root,
      store,
      mockAudio as never,
      reg,
      new TelemetryLogger(store.getState())
    );

    await expect(host.launch(spec)).resolves.toBeUndefined();
    expect(root.querySelector('#minigame-overlay')?.classList.contains('hidden')).toBe(false);
    expect(root.querySelector('#minigame-mount canvas.minigame-canvas')).not.toBeNull();
  });

  it('mounts, populates Field Guide, bridges 3D showcase, and destroys cleanly for all 6 instruments', async () => {
    const mockAudio = createMockAudioEngine();
    const mockShowcase = createMockShowcaseScene();
    const reg = new MinigameRegistry();
    const spec = anomaliesData.anomalies[2] as AnomalySpec;

    host = new MinigameHostView(
      root,
      store,
      mockAudio as never,
      reg,
      new TelemetryLogger(store.getState())
    );
    host.attachShowcase(mockShowcase as never);

    for (const meta of reg.listCatalog()) {
      mockShowcase.getInstrumentBridge.mockClear();
      await host.launch(spec, meta.id);

      expect(mockShowcase.getInstrumentBridge).toHaveBeenCalled();
      expect(root.querySelector('#mg-instrument-code')?.textContent).toBe(meta.instrumentCode);
      expect(root.querySelector('#minigame-mount canvas.minigame-canvas')).not.toBeNull();
      expect(root.querySelector('#mg-guide-principle')?.textContent?.length).toBeGreaterThan(15);

      host.destroy();

      expect(root.querySelector('#minigame-overlay')?.classList.contains('hidden')).toBe(true);
      expect(root.querySelector('#minigame-mount canvas.minigame-canvas')).toBeNull();
      expect(mockShowcase._bridge.resetInstrumentState).toHaveBeenCalled();
    }
  });

  it('updates an active instrument in-place on H% or fidelity shifts without resetting canvas or stage', async () => {
    const mockAudio = createMockAudioEngine();
    const mockShowcase = createMockShowcaseScene();
    const reg = new MinigameRegistry();
    const spec = anomaliesData.anomalies[2] as AnomalySpec;

    host = new MinigameHostView(
      root,
      store,
      mockAudio as never,
      reg,
      new TelemetryLogger(store.getState())
    );
    host.attachShowcase(mockShowcase as never);

    await host.launch(spec, 'wave_shaper');
    const firstCanvas = root.querySelector('#minigame-mount canvas');

    store.devPatch({ wavelengthNm: 1580 });
    host.updateSignalProfile(store.getState().humanity, store.getState().opticalFidelity);
    expect(root.querySelector('#minigame-mount canvas')).toBe(firstCanvas);

    store.devPatch({ humanity: 28, opticalFidelity: 0.88 });
    host.updateSignalProfile(28, 0.88);
    expect(root.querySelector<HTMLElement>('#minigame-overlay')?.dataset.vibe).toBe('cold');
    expect(root.querySelector('#minigame-mount canvas')).toBe(firstCanvas);
  });

  it('configures selective 3D backdrop mode per game and restores cleanly on destroy', async () => {
    const mockAudio = createMockAudioEngine();
    const mockShowcase = createMockShowcaseScene();
    const reg = new MinigameRegistry();
    const spec = anomaliesData.anomalies[1] as AnomalySpec;

    host = new MinigameHostView(
      root,
      store,
      mockAudio as never,
      reg,
      new TelemetryLogger(store.getState())
    );
    host.attachShowcase(mockShowcase as never);

    // Spatial game (wave_shaper) enables lightweight single-pass 3D backdrop mode
    await host.launch(spec, 'wave_shaper', undefined, { iterationIndex: 2 });
    expect(mockShowcase._bridge.setMinigameBackdropMode).toHaveBeenCalledWith(
      expect.objectContaining({ mode: 'ambient_stars', propRig: 'dust_wisps' })
    );
    expect(root.querySelector('#mg-guide-title')?.textContent).toContain('Rho Ophiuchi Dust Echo');

    // Pure-plate game (lens_focus) suspends 3D WebGL cleanly (mode: 'off')
    vi.mocked(mockShowcase._bridge.setMinigameBackdropMode!).mockClear();
    await host.launch(spec, 'lens_focus');
    expect(mockShowcase._bridge.setMinigameBackdropMode).toHaveBeenCalledWith(
      expect.objectContaining({ mode: 'off' })
    );

    // Destroy restores full showcase mode (null)
    vi.mocked(mockShowcase._bridge.setMinigameBackdropMode!).mockClear();
    host.destroy();
    expect(mockShowcase._bridge.setMinigameBackdropMode).toHaveBeenCalledWith(null);
  });

  it('renders visual horizon gain, dossier finding, required/optional nodes, and baseline closure on completion', async () => {
    vi.useFakeTimers();
    try {
      const mockAudio = createMockAudioEngine();
      const reg = new MinigameRegistry();
      const spec = anomaliesData.anomalies[0] as AnomalySpec;

      host = new MinigameHostView(
        root,
        store,
        mockAudio as never,
        reg,
        new TelemetryLogger(store.getState())
      );

      await host.launch(spec, spec.minigameId);
      expect(root.querySelector('#mg-instrument-title')?.textContent).toBe(spec.label);
      expect(root.querySelector('#mg-instrument-sub')?.textContent?.toUpperCase()).toBe(
        'STELLAR CONSTELLATION'
      );
      expect(root.querySelector('#mg-guide-target-action')?.textContent).toBe(
        spec.preScanBrief?.instrumentAction
      );

      const mg = (host as unknown as { activeMinigame: { getSolvabilityHarness: () => { solveStage: (s: 1 | 2 | 3) => void } } }).activeMinigame;
      const harness = mg.getSolvabilityHarness();
      harness.solveStage(1);
      harness.solveStage(2);
      harness.solveStage(3);

      expect(root.querySelector('#mg-finale-grade')?.textContent).toBe('SHIFT 1 · 1 OF 3 TARGETS');
      expect(root.querySelector('#mg-finale-gain')?.textContent).toBe(spec.label);
      expect(root.querySelector('#mg-finale-outcome')?.getAttribute('data-grade')).toBe('clean');
      expect(root.querySelector('#mg-finale-outcome')?.textContent).toContain('CLEAN LOCK');
      expect(root.querySelector('#mg-finale-snippet')?.classList.contains('hidden')).toBe(false);
      expect(root.querySelector('#mg-finale-snippet')?.textContent).toBe(
        spec.postScanEcho?.dossierFinding
      );
      expect(root.querySelector('#mg-btn-log-dossier')?.textContent).toContain('RETURN TO SKY');
      expect(root.querySelector('#mg-btn-log-dossier')?.textContent).toContain('SPACE');
      // Zero confusing % progress ring or raw anomalyProgress percentage on completion screen
      expect(root.querySelector('#mg-capture-finale')?.textContent).not.toContain('%');
      expect(root.querySelector('.mg-finale-ring-pct')).toBeNull();
      expect(root.querySelectorAll('#mg-finale-visual .mg-finale-node').length).toBe(4);
      expect(root.querySelectorAll('#mg-finale-visual .mg-finale-node.is-required').length).toBe(3);
      expect(root.querySelectorAll('#mg-finale-visual .mg-finale-node.is-optional').length).toBe(1);
      expect(root.querySelectorAll('#mg-finale-visual .mg-finale-node.is-just-earned').length).toBe(1);

      vi.advanceTimersByTime(1400);
      expect(root.querySelector('#mg-capture-finale')?.classList.contains('hidden')).toBe(false);
      expect(root.querySelector('#mg-finale-canvas-mount canvas.iris-stage-canvas')).not.toBeNull();

      // Pressing [Space] on visible Exit Iris Stage cleanly triggers return-to-sky callback
      const onExitReq = vi.fn();
      host.setExitRequestCallback(onExitReq);
      window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space' }));
      expect(onExitReq).toHaveBeenCalledWith(true, spec);
    } finally {
      vi.useRealTimers();
    }
  });

  it('supports 3-stage baseline completion (hiding pip 4) and 4-stage LNS-04 completion (all 4 pips visible)', async () => {
    vi.useFakeTimers();
    try {
      const mockAudio = createMockAudioEngine();
      const reg = new MinigameRegistry();
      const spec = anomaliesData.anomalies.find((a) => a.id === 'sol_centauri_bearing') as AnomalySpec;
      store.devPatch({ shift: 1, introStage: 'complete' });

      host = new MinigameHostView(
        root,
        store,
        mockAudio as never,
        reg,
        new TelemetryLogger(store.getState())
      );

      await host.launch(spec, spec.minigameId);
      let pips = root.querySelectorAll('#mg-stage-pips .mg-pip');
      expect(pips[2]?.classList.contains('hidden')).toBe(false);
      expect(pips[3]?.classList.contains('hidden')).toBe(true);
      let mg = (host as unknown as { activeMinigame: { getSolvabilityHarness: () => { solveStage: (s: 1 | 2 | 3 | 4) => void } } }).activeMinigame;
      let harness = mg.getSolvabilityHarness();
      harness.solveStage(1);
      harness.solveStage(2);
      harness.solveStage(3);

      expect(store.getState().decodedGrades.sol_centauri_bearing).toBe('clean');
      expect(root.querySelector('#mg-finale-outcome')?.getAttribute('data-grade')).toBe('clean');
      expect(root.querySelector('#mg-finale-outcome')?.textContent).toContain('CLEAN LOCK');

      vi.advanceTimersByTime(1400);
      expect(root.querySelector('#mg-capture-finale')?.classList.contains('hidden')).toBe(false);

      // LNS-04 displays all 4 stage pips and completes after Stage 4
      const lensSpec = anomaliesData.anomalies.find((a) => a.id === 'cluster_j1419_a') as AnomalySpec;
      await host.launch(lensSpec, 'lens_focus');
      pips = root.querySelectorAll('#mg-stage-pips .mg-pip');
      expect(pips[3]?.classList.contains('hidden')).toBe(false);
      mg = (host as unknown as { activeMinigame: { getSolvabilityHarness: () => { solveStage: (s: 1 | 2 | 3 | 4) => void } } }).activeMinigame;
      harness = mg.getSolvabilityHarness();
      harness.solveStage(1);
      harness.solveStage(2);
      harness.solveStage(3);
      harness.solveStage(4);
      expect(store.getState().decodedGrades.cluster_j1419_a).toBe('clean');
    } finally {
      vi.useRealTimers();
    }
  });

  it('renders Proposal C OpticalIrisStageView across all 21 instruments in entry, dive, and exit modes, and pauses rAF on hide', () => {
    const reg = new MinigameRegistry();
    const hostEl = document.createElement('div');
    const mountEl = document.createElement('div');
    hostEl.appendChild(mountEl);
    document.body.appendChild(hostEl);

    const view = new OpticalIrisStageView(hostEl, mountEl);
    expect(OpticalIrisStageView.computeRadius(1920, 1080)).toBeGreaterThanOrEqual(320);
    expect(OpticalIrisStageView.computeRadius(1280, 720)).toBeGreaterThanOrEqual(220);
    expect(OpticalIrisStageView.computeRadius(844, 390)).toBeLessThanOrEqual(178);

    const catalog = reg.listCatalog();
    expect(catalog.length).toBe(21);

    for (const meta of catalog) {
      expect(() =>
        view.show({
          mode: 'entry',
          minigameId: meta.id,
          phase: 'locked',
          accentTone: 'warm',
          autoDiveProgress: 0.35,
        })
      ).not.toThrow();
      expect(() => view.triggerDive(meta.id)).not.toThrow();
      expect(() =>
        view.show({
          mode: 'exit',
          minigameId: meta.id,
          phase: 'exit',
          grade: 'clean',
          shiftPips: [
            { required: true, done: true, justEarned: true, grade: 'clean' },
            { required: true, done: false, justEarned: false },
            { required: false, done: false, justEarned: false },
          ],
        })
      ).not.toThrow();
    }

    expect(view.isActive()).toBe(true);
    view.hide();
    expect(view.isActive()).toBe(false);
    view.dispose();
  });
});
