// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createInitialState } from '../../src/engine/gameState';
import { detectLiveSection } from '../../src/studio/live/liveGameDetector';
import { resolveSceneLook, visibleLookFields } from '../../src/studio/live/liveGameLooks';

describe('Play & Tune scene boundaries', () => {
  it('distinguishes Intake, the individual Overseer phases, and Title in the same boot mode', () => {
    const root = document.createElement('main');
    root.innerHTML = '<div id="boot-screen" data-boot-visual="prologue_assistant"><canvas data-wakeup-phase="anim_transfer"></canvas></div>';
    const state = createInitialState();
    const boot = root.querySelector<HTMLElement>('#boot-screen')!;
    const canvas = root.querySelector('canvas')!;
    expect(detectLiveSection(root, state).key).toBe('intake');
    boot.dataset.bootVisual = 'prologue_wakeup';
    expect(detectLiveSection(root, state).key).toBe('overseer_briefing_anim_transfer');
    canvas.dataset.wakeupPhase = 'anim_epochs';
    expect(detectLiveSection(root, state).key).toBe('overseer_briefing_anim_epochs');
    boot.dataset.bootVisual = 'title';
    expect(detectLiveSection(root, state).key).toBe('title');
  });

  it('keys feedback by the running instrument, independent of the title displayed by the HUD', () => {
    const root = document.createElement('main');
    root.innerHTML = '<section><div id="minigame-overlay" data-minigame-id="horizon_seam_stitcher"><b id="mg-instrument-title">A window</b></div></section>';
    const state = { ...createInitialState(), mode: 'waking_3d' as const };
    expect(detectLiveSection(root, state)).toMatchObject({
      key: 'minigame_horizon_seam_stitcher', label: 'A window',
    });
    root.querySelector('section')!.classList.add('hidden');
    expect(detectLiveSection(root, state).key).toBe('sky_optics');
  });

  it('drops settings that do not apply to the scene or its active visual mode', () => {
    const intake = resolveSceneLook('intake', {
      imageGrade: 'warm', titleSubject: 'first_signal', overseerOverlay: 'overseer_harmonic_scope',
    });
    expect(intake).toMatchObject({ imageGrade: 'warm', titleSubject: 'original', overseerOverlay: 'none' });
    const title = resolveSceneLook('title', { titleSubject: 'gargantua_tidal', titleSpectral: 'infrared' });
    expect(visibleLookFields('title', title)).toEqual(['titleSubject']);
    expect(title.titleSpectral).toBe('default');
    const cryo = resolveSceneLook('hibernation', { cryoSubject: 'chrono_jade_ring', cryoOverlay: 'instrument_cryo_frost' });
    expect(cryo.cryoOverlay).toBe('none');
    const dream = resolveSceneLook('dream_hub', { dreamBiome: 'original_2d', dreamLens: 9 });
    expect(visibleLookFields('dream_hub', dream)).toEqual(['dreamBiome']);
    expect(dream.dreamLens).toBe(0);
  });
});
