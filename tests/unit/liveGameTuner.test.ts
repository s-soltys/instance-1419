// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createInitialState } from '../../src/engine/gameState';
import { detectLiveSection } from '../../src/studio/live/liveGameDetector';
import { fieldOptions, primaryLookFields, resolveSceneLook, visibleLookFields } from '../../src/studio/live/liveGameLooks';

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
      imageGrade: 'warm', titleSubject: 'first_signal', overseerOverlay: 'overseer_orrery_rings',
    });
    expect(intake).toMatchObject({ imageGrade: 'warm', titleSubject: 'original', overseerOverlay: 'none' });
    const title = resolveSceneLook('title', { titleSubject: 'gargantua_tidal', titleSpectral: 'infrared' });
    expect(visibleLookFields('title', title)).toEqual(['titleSubject', 'titleAnimation']);
    expect(title.titleSpectral).toBe('default');
    const cryo = resolveSceneLook('hibernation', { cryoSubject: 'gargantua_tidal', cryoOverlay: 'instrument_quantum_interferometer' });
    expect(cryo.cryoOverlay).toBe('none');
    const dream = resolveSceneLook('dream_hub', { dreamBiome: 'original_2d', dreamLens: 9 });
    expect(visibleLookFields('dream_hub', dream)).toEqual(['dreamBiome']);
    expect(dream.dreamLens).toBe(0);
  });

  it('only offers black-hole effects with that animated background and clears them when it changes', () => {
    const blackHole = resolveSceneLook('title', { titleSubject: 'first_signal', titleAnimation: 'bloom' });
    expect(blackHole.titleAnimation).toBe('bloom');
    expect(fieldOptions('titleAnimation', blackHole).map(({ id }) => id)).toContain('flare');
    const nebulaEye = resolveSceneLook('title', { ...blackHole, titleSubject: 'glass_nebula_eye' });
    expect(nebulaEye.titleAnimation).toBe('original');
    expect(fieldOptions('titleAnimation', nebulaEye).map(({ id }) => id)).toEqual(['original', 'fade', 'iris']);
  });

  it('keeps the dialogue panel at its game default even with a legacy saved look', () => {
    const legacy = { imageGrade: 'warm' as const, overseerRibbon: 'dune' };
    const intake = resolveSceneLook('intake', legacy);
    expect(intake.imageGrade).toBe('warm');
    expect(intake).not.toHaveProperty('overseerRibbon');
    expect(visibleLookFields('intake', intake)).toEqual(['dreamPortraitOverlay', 'imageGrade']);
  });

  it('surfaces the relevant control on each scene’s Looks tab', () => {
    expect(primaryLookFields('title')).toEqual(['titleSubject', 'titleAnimation']);
    expect(primaryLookFields('sibling_comms')).toEqual(['siblingOverlay']);
    expect(primaryLookFields('minigame')).toEqual(['minigameShell']);
    expect(primaryLookFields('sky_optics')).toEqual(['skyOverlay']);
    expect(primaryLookFields('dream_hub')).toEqual(['dreamBiome']);
  });
});
