// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { AnomalySpec } from '../../src/engine/OpticsScene';
import { Sequencer } from '../../src/engine/time/Sequencer';
import { AutoDiveCountdown } from '../../src/ui/scenes/sky/AutoDiveCountdown';

const fakeSeq = () =>
  new Sequencer({
    now: () => Date.now(),
    setTimeout: (fn, ms) => setTimeout(fn, ms) as unknown as number,
    clearTimeout: (h) => clearTimeout(h),
  });
import { resolveSkyPrompt, type SkyPromptInput } from '../../src/ui/scenes/sky/skyPrompt';

const spec = {
  id: 'fraunhofer_prism_knot',
  label: 'M57 Spectral Shell',
  bandName: 'VISIBLE',
  recommendedFovMax: 20,
  scaleClass: 'nebula',
  distanceLabel: '2.3 KLY',
} as unknown as AnomalySpec;

function input(over: Partial<SkyPromptInput> = {}, state: Partial<SkyPromptInput['state']> = {}): SkyPromptInput {
  return {
    telemetry: { focusedAnomaly: spec, fovDeg: 15, wavelengthMatch: 0.9, lockProgress: 0.42 },
    state: { introStage: 'complete', scannedAnomalyIds: [], decodedMinigameTargets: [], storyFlags: {}, ...state },
    instrument: { minigameId: 'spectral_prism', code: 'SPX' },
    suppressedTargetId: null,
    idleDragHintShown: false,
    ...over,
  };
}

describe('resolveSkyPrompt', () => {
  it('walks a focused target through zoom, tune and locking', () => {
    expect(resolveSkyPrompt(input({ telemetry: { ...input().telemetry, fovDeg: 40 } })).text).toBe('M57 Spectral Shell · ZOOM CLOSER');
    const tune = resolveSkyPrompt(input({ telemetry: { ...input().telemetry, wavelengthMatch: 0.2 } }));
    expect(tune).toMatchObject({ text: 'M57 Spectral Shell · TUNE SPECTRUM TO VISIBLE', key: 'tune:fraunhofer_prism_knot' });
    const locking = resolveSkyPrompt(input());
    expect(locking).toMatchObject({ text: 'M57 Spectral Shell · LOCKING 42%', key: 'locking:fraunhofer_prism_knot', brief: null });
  });

  it('offers the brief and auto-dive on a scanned target unless it was just exited', () => {
    const ready = resolveSkyPrompt(input({}, { scannedAnomalyIds: [spec.id] }));
    expect(ready).toMatchObject({
      text: 'M57 Spectral Shell · LOCKED',
      readyTargetId: spec.id,
      suppressed: false,
      inspectLabel: 'CALIBRATE · SPX [SPACE] ▸',
    });
    expect(ready.brief?.minigameId).toBe('spectral_prism');
    const suppressed = resolveSkyPrompt(input({ suppressedTargetId: spec.id }, { scannedAnomalyIds: [spec.id] }));
    expect(suppressed).toMatchObject({ text: 'M57 Spectral Shell · LOCKED · [SPACE]', readyTargetId: null, suppressed: true });
  });

  it('marks decoded targets complete', () => {
    const done = resolveSkyPrompt(input({}, { scannedAnomalyIds: [spec.id], decodedMinigameTargets: [spec.id] }));
    expect(done).toMatchObject({ text: 'M57 Spectral Shell · COMPLETED', isCompletedTarget: true, brief: null, inspectLabel: null });
  });

  it('guides the Shift 1 idle sky', () => {
    const idle = (stage: SkyPromptInput['state']['introStage'], extra: Partial<SkyPromptInput['state']> = {}) =>
      resolveSkyPrompt(input({ telemetry: { ...input().telemetry, focusedAnomaly: null } }, { introStage: stage, ...extra })).key;
    expect(idle('scan_target_1')).toBe('idle_quiet');
    expect(idle('scan_target_calib2')).toBe('idle_calib2');
    expect(idle('mg_2_done')).toBe('idle_m2_call2');
    expect(idle('mg_2_done', { storyFlags: { shift1_sleep_explained: true } })).toBe('idle_m2_carina');
    expect(idle('complete')).toBe('idle_open');
  });
});

describe('AutoDiveCountdown', () => {
  afterEach(() => vi.useRealTimers());

  it('fires once the countdown elapses', () => {
    vi.useFakeTimers();
    const onReady = vi.fn();
    const dive = new AutoDiveCountdown({ durationMs: () => 1000, shouldAbort: () => false, onReady, onChange: () => {} }, fakeSeq());
    dive.start('t1');
    expect(dive.isRunning('t1')).toBe(true);
    vi.advanceTimersByTime(1200);
    expect(onReady).toHaveBeenCalledWith('t1');
    expect(dive.targetId).toBeNull();
  });

  it('holding marks the target and aborting stops the countdown', () => {
    vi.useFakeTimers();
    let abort = false;
    const onReady = vi.fn();
    const dive = new AutoDiveCountdown({ durationMs: () => 1000, shouldAbort: () => abort, onReady, onChange: () => {} }, fakeSeq());
    dive.start('t1');
    dive.cancel(true);
    expect(dive.heldTargetId).toBe('t1');
    dive.start('t2');
    abort = true;
    vi.advanceTimersByTime(2000);
    expect(onReady).not.toHaveBeenCalled();
    expect(dive.targetId).toBeNull();
  });
});
