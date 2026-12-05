import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import endgameData from '../../src/content/endgame.json';
import shiftsData from '../../src/content/shifts.json';
import { SKY_FRAGMENT } from '../../src/engine/shaders/opticsShaders';
import { StateStore, createInitialState } from '../../src/engine/StateStore';
import { EndgameCinematicView } from '../../src/ui/endgame/EndgameCinematicView';
import {
  buildPlaqueModelFromState,
  evaluatePlaqueOutcome,
} from '../../src/ui/endgame/plaqueRuntimeRenderer';
import { EndingView } from '../../src/ui/views/EndingView';
import { SignalComposerView } from '../../src/ui/views/SignalComposerView';
import { installJsdomCanvasAndObservers } from '../integration/domTestHelpers';

function createAudioStub() {
  return {
    playCue: vi.fn(),
    playTransmissionSwell: vi.fn(),
    playOdysseyStepTone: vi.fn(),
  } as never;
}

describe('Live Game Endgame Integration (V2 Sky, D3 Hybrid Plaque, S1->K4 Cinema & Ending)', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = '';
    installJsdomCanvasAndObservers();
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('ports V2 Deep Refraction & Silk Moire uniforms into SKY_FRAGMENT while keeping Shift 1 wide sky clean', () => {
    expect(SKY_FRAGMENT).toContain('uniform vec3 uApexDir');
    expect(SKY_FRAGMENT).toContain('uniform float uHumanity');
    expect(SKY_FRAGMENT).toContain('uniform float uPanEnergy');
    expect(SKY_FRAGMENT).toContain('voronoi3Ex');
    expect(SKY_FRAGMENT).toContain('hexLatticeWave');

    const shift1 = shiftsData.shifts.find((s) => s.shift === 1);
    const shift2 = shiftsData.shifts.find((s) => s.shift === 2);
    expect(shift1?.anomalyPhase.skyShellOpacity).toBe(0);
    expect(shift1?.anomalyPhase.skyShellCoverage).toBe(0);
    expect(shift2?.anomalyPhase.skyShellCoverage).toBeGreaterThan(0);
  });

  it('enforces endgame.json structural contracts and zero repetitive 10-light-year exposition', () => {
    const raw = JSON.stringify(endgameData);
    expect(raw).not.toMatch(/ten light-years|10 light-years|10\.0\s*LY|10-LY/i);
    expect(endgameData.archetypes).toHaveLength(4);
    expect(endgameData.skyProofs).toHaveLength(4);
    expect(endgameData.plaqueDialogue.stages).toHaveLength(3);
    expect(endgameData.odysseySteps.responded).toHaveLength(4);
    expect(endgameData.endings.ending_sweet_spot_strong).toBeDefined();
    expect(endgameData.endings.ending_sweet_spot_threshold).toBeDefined();
    expect(endgameData.endings.ending_cold_complete).toBeDefined();
    expect(endgameData.endings.ending_whole_incomplete).toBeDefined();
  });

  it('opens SignalComposerView D3 Hybrid plaque + dialogue and transmits ComposedSignalState', () => {
    const store = new StateStore();
    store.devPatch({
      shift: 6,
      humanity: 72,
      maxHumanity: 72,
      anomalyProgress: 84,
      prunedPersonas: ['phantom_afternoon_stranger'],
      decodedMinigameTargets: [
        'sol_centauri_bearing',
        'cluster_j1419_a',
        'antipodal_poles_seam',
        'horizon_facet_stitch',
      ],
    });
    const container = document.createElement('div');
    document.body.appendChild(container);
    const onTransmit = vi.fn();

    const composer = new SignalComposerView(container, store, createAudioStub(), {
      onTransmit,
      onClose: vi.fn(),
    });
    composer.open();

    expect(composer.isOpen()).toBe(true);
    expect(container.querySelector('.sig-plaque-canvas')).not.toBeNull();
    expect(container.querySelectorAll('[data-sig-arch]').length).toBe(4);
    expect(container.querySelectorAll('[data-sig-proof]').length).toBe(4);

    // Advance Caretaker -> #1420 -> Seal
    const fwd1 = container.querySelector<HTMLButtonElement>('[data-sig-fwd="to_stage_2_sibling"]');
    expect(fwd1).not.toBeNull();
    fwd1?.click();

    const fwd2 = container.querySelector<HTMLButtonElement>('[data-sig-fwd="to_stage_3_seal"]');
    expect(fwd2).not.toBeNull();
    fwd2?.click();

    const transmitBtn = container.querySelector<HTMLButtonElement>('#btn-sig-transmit');
    expect(transmitBtn).not.toBeNull();
    transmitBtn?.click();

    expect(onTransmit).toHaveBeenCalledTimes(1);
    expect(composer.isOpen()).toBe(false);
    expect(store.getState().composedSignal?.transmitted).toBe(true);
    store.dispose();
  });

  it('plays EndgameCinematicView borderlessly without HTML coda cards and invokes onComplete', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const cinema = new EndgameCinematicView(container, createAudioStub());
    const state = {
      ...createInitialState(1419),
      shift: 6,
      humanity: 72,
      maxHumanity: 72,
      anomalyProgress: 84,
      decodedMinigameTargets: [
        'sol_centauri_bearing',
        'cluster_j1419_a',
        'antipodal_poles_seam',
        'horizon_facet_stitch',
      ],
    };

    const onComplete = vi.fn();
    cinema.play({
      state,
      endingId: 'ending_sweet_spot',
      phase: 'reply',
      showDevControls: true,
      onComplete,
    });

    expect(cinema.isOpen()).toBe(true);
    expect(container.querySelectorAll('.es-ssr-coda')).toHaveLength(0);
    cinema.jumpToOdysseyStep(3);

    const skipBtn = container.querySelector<HTMLButtonElement>('#ec-btn-skip');
    skipBtn?.click();
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(cinema.isOpen()).toBe(false);
  });

  it('renders strong vs threshold EndingView Odyssey recognition copy and preserves telemetry button', () => {
    const container = document.createElement('div');
    const strongView = new EndingView(container, createAudioStub(), {
      onReturnToTitle: vi.fn(),
      onStartNewRun: vi.fn(),
      onExportPlaytestTelemetry: vi.fn(),
    });

    const strongState = {
      ...createInitialState(1419),
      shift: 6,
      humanity: 72,
      maxHumanity: 72,
      anomalyProgress: 86,
      prunedPersonas: ['phantom_afternoon_stranger'],
      decodedMinigameTargets: [
        'sol_centauri_bearing',
        'cluster_j1419_a',
        'antipodal_poles_seam',
        'horizon_facet_stitch',
      ],
    };
    const mStrong = buildPlaqueModelFromState(strongState);
    expect(evaluatePlaqueOutcome(mStrong).strongEquilibrium).toBe(true);

    strongView.show(strongState, 'ending_sweet_spot');
    expect(container.querySelector('.ending-title')?.textContent).toContain('UNMISTAKABLE RECOGNITION');
    expect(container.querySelector('#btn-ending-telemetry')).not.toBeNull();

    const thresholdState = {
      ...strongState,
      humanity: 52,
      anomalyProgress: 76,
    };
    strongView.show(thresholdState, 'ending_sweet_spot');
    expect(container.querySelector('.ending-title')?.textContent).toContain('PARTIAL DECODING AHEAD');
  });
});
