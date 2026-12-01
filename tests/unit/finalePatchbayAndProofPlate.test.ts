import { describe, expect, it, vi } from 'vitest';
import {
  createInitialState,
  migrateSavedState,
  StateStore,
} from '../../src/engine/StateStore';
import {
  classifyCarrierRegister,
  SignalComposerView,
} from '../../src/ui/views/SignalComposerView';
import { EndingView } from '../../src/ui/views/EndingView';
import { buildWatchTrajectory } from '../../src/ui/WatchProofPlateRenderer';
import type { AudioEngine } from '../../src/engine/AudioEngine';

function createMockAudio(): AudioEngine {
  return {
    playCue: vi.fn(),
    playSolenoidClack: vi.fn(),
    playPhaseLock: vi.fn(),
    playCarrierPreview: vi.fn(),
    updateProbeSignal: vi.fn(),
  } as unknown as AudioEngine;
}

describe('Shift 6 Zeiss Harmonic Patchbay (#4)', () => {
  it('classifies carrier legibility into HUMAN PLEA, MIXED LEDGER, and STERILE MATH', () => {
    expect(classifyCarrierRegister('warm_harmonic', 2, 3, 72).code).toBe('HUMAN PLEA');
    expect(classifyCarrierRegister('mixed_ledger', 1, 3, 56).code).toBe('MIXED LEDGER');
    expect(classifyCarrierRegister('sparse_geometric', 2, 4, 80).code).toBe('STERILE MATH');
    expect(classifyCarrierRegister('warm_harmonic', 0, 4, 80).code).toBe('STERILE MATH');
  });

  it('mounts 2-column patchbay with geodesic canvas, persona glyphs, register badge, and AUDITION CARRIER', () => {
    const container = document.createElement('div');
    const store = new StateStore();
    store.patch({
      shift: 6,
      humanity: 74,
      maxHumanity: 90,
      anomalyProgress: 86,
      dreamPersonaCache: ['phantom_spouse', 'phantom_parent', 'phantom_rival', 'phantom_younger_self'],
      prunedPersonas: [],
      proofDossier: [
        {
          id: 'proof_cluster_j1419_a',
          targetId: 'cluster_j1419_a',
          instrumentCode: 'LNS-04',
          title: 'Cluster J1419-A',
          principle: 'Lensing periodicity across 41,802-year baseline.',
          snippet: 'Right-angle bend repeats.',
          grade: 'clean',
        },
      ],
    });
    const audio = createMockAudio();
    const view = new SignalComposerView(container, store, audio, {
      onTransmit: vi.fn(),
      onClose: vi.fn(),
    });
    view.open();

    expect(container.querySelector('#sig-patchbay-canvas')).not.toBeNull();
    expect(container.querySelector('#sig-legibility-code')?.textContent).toBe('HUMAN PLEA');
    expect(container.querySelectorAll('.sig-motif-icon svg').length).toBeGreaterThanOrEqual(2);

    // Switch modulation to sparse_geometric -> reception register updates to STERILE MATH
    const sparseBtn = container.querySelector<HTMLButtonElement>('[data-tone="sparse_geometric"]');
    expect(sparseBtn).not.toBeNull();
    sparseBtn!.click();
    expect(container.querySelector('#sig-legibility-code')?.textContent).toBe('STERILE MATH');

    // Click AUDITION CARRIER -> invokes AudioEngine.playCarrierPreview
    const auditionBtn = container.querySelector<HTMLButtonElement>('#btn-sig-preview');
    expect(auditionBtn).not.toBeNull();
    auditionBtn!.click();
    expect(audio.playCarrierPreview).toHaveBeenCalledWith('sparse_geometric', 2, 1);

    view.close();
  });
});

describe('Watch #1419 Optical Proof Plate & Shift History (#7)', () => {
  it('keeps SAVE_SCHEMA_VERSION = 8 and defaults shiftHistory safely on legacy v8 saves', () => {
    const init = createInitialState(1419);
    expect(init.saveSchemaVersion).toBe(8);
    expect(init.shiftHistory).toEqual([]);

    const migrated = migrateSavedState({
      saveSchemaVersion: 8,
      shift: 3,
      humanity: 64,
    });
    expect(migrated.saveSchemaVersion).toBe(8);
    expect(Array.isArray(migrated.shiftHistory)).toBe(true);
  });

  it('records shiftHistory snapshots on advanceShift and recordEnding', () => {
    const store = new StateStore();
    store.reset();
    store.patch({ shift: 1, humanity: 72, maxHumanity: 90, anomalyProgress: 20 });
    store.advanceShift({ silent: true });
    expect(store.getState().shiftHistory.length).toBe(1);
    expect(store.getState().shiftHistory[0].shift).toBe(1);
    expect(store.getState().shiftHistory[0].humanity).toBe(72);

    store.patch({ humanity: 66, maxHumanity: 82, anomalyProgress: 48 });
    store.recordEnding('ending_sweet_spot', 'warm_complete');
    const hist = store.getState().shiftHistory;
    expect(hist.length).toBe(2);
    expect(hist[1].shift).toBe(2);
    expect(hist[1].maxHumanity).toBe(82);
  });

  it('synthesizes faithful 6-shift fallback curves and mounts proof plate canvas + PNG export button in EndingView', () => {
    const state = createInitialState(1419);
    const coldCurve = buildWatchTrajectory(state, 'ending_cold_complete');
    expect(coldCurve.length).toBe(6);
    expect(coldCurve[5].maxHumanity).toBeLessThan(coldCurve[0].maxHumanity);
    expect(coldCurve[5].anomalyProgress).toBeGreaterThanOrEqual(75);

    const warmCurve = buildWatchTrajectory(state, 'ending_sweet_spot');
    expect(warmCurve.length).toBe(6);
    expect(warmCurve[5].humanity).toBeGreaterThanOrEqual(65);

    const container = document.createElement('div');
    const audio = createMockAudio();
    const view = new EndingView(container, audio, {
      onReturnToTitle: vi.fn(),
      onStartNewRun: vi.fn(),
    });
    view.show(state, 'ending_sweet_spot');

    const canvas = container.querySelector<HTMLCanvasElement>('#ending-proof-plate');
    expect(canvas).not.toBeNull();
    expect(canvas?.width).toBe(1200);
    expect(canvas?.height).toBe(675);
    expect(container.querySelector('#btn-ending-save-plate')?.textContent).toContain('SAVE WATCH PLATE');
  });
});
