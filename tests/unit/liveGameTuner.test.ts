// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createInitialState } from '../../src/engine/gameState';
import {
  ALL_LIVE_SCENES,
  buildAreaUrl,
  buildSceneUrl,
  LIVE_AREAS,
  parseAreaParam,
  parseSceneUrl,
  scenesForType,
  sectionToAreaId,
} from '../../src/studio/live/liveAreaNavigator';
import { detectLiveSection } from '../../src/studio/live/liveGameDetector';
import {
  clearAllSceneLooks,
  fieldOptions,
  hasReplayAction,
  loadSceneLooks,
  primaryLookFields,
  resolveSceneLook,
  sameFullLook,
  saveSceneLooks,
  visibleFineTuneControls,
  visibleLookFields,
} from '../../src/studio/live/liveGameLooks';
import { formatAreaConfigMarkdown, formatBatchConfigMarkdown, renderBatchViewHtml } from '../../src/studio/live/liveTunePanelView';
import { exportMinigameViewsMarkdown } from '../../src/studio/minigames/views/minigameViewCatalog';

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

  it('detects Signal Composer, Endgame Cinema, Ending Card, Future Echo, and specific Comms knots', () => {
    const root = document.createElement('main');
    const state = { ...createInitialState(), mode: 'waking_3d' as const, endingId: 'ending_cold_complete' as const };

    root.innerHTML = '<div id="signal-composer-overlay"></div>';
    expect(detectLiveSection(root, state)).toMatchObject({ id: 'ending', key: 'ending_signal_composer', label: 'Signal Composer' });

    root.innerHTML = '<div id="endgame-cinema-overlay"></div>';
    expect(detectLiveSection(root, state)).toMatchObject({ id: 'ending', key: 'ending_cinema_ending_cold_complete' });

    root.innerHTML = '<div id="ending-overlay"></div>';
    expect(detectLiveSection(root, state)).toMatchObject({ id: 'ending', key: 'ending_ending_cold_complete', label: 'Ending · Cold Complete' });

    root.innerHTML = '<div id="future-panel"></div>';
    expect(detectLiveSection(root, state)).toMatchObject({ id: 'sibling_comms', key: 'sibling_comms_future_echo', label: 'Future Humanity Echo' });

    root.innerHTML = '<div id="comms-panel" data-lt-comms-knot="intro_sibling_first_call"></div>';
    expect(detectLiveSection(root, state)).toMatchObject({ id: 'sibling_comms', key: 'sibling_comms_intro_sibling_first_call' });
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
      imageGrade: 'warm', overseerOverlay: 'overseer_orrery_rings',
    });
    expect(intake).toMatchObject({ imageGrade: 'warm', overseerOverlay: 'none' });
    expect(intake).not.toHaveProperty('titleSubject');
    expect(intake).not.toHaveProperty('openingAnimation');
    const title = resolveSceneLook('title', { titleStyle: 'engraved_seal_ornate', titleHorizonScale: 0.75, titleHorizonOffset: 28 });
    expect(visibleLookFields('title', title)).toEqual(['titleStyle']);
    expect(title).toMatchObject({ titleStyle: 'engraved_seal_ornate', titleHorizonScale: 0.75, titleHorizonOffset: 28, cosmicSpeed: 1.2 });
    const cryo = resolveSceneLook('hibernation', { cryoSubject: 'gargantua_tidal', cryoOverlay: 'instrument_quantum_interferometer' });
    expect(cryo.cryoOverlay).toBe('none');
    const dream = resolveSceneLook('dream_hub', { dreamBiome: 'original_2d', dreamLens: 9 });
    expect(visibleLookFields('dream_hub', dream)).toEqual(['dreamBiome', 'dreamFilter', 'dreamAtmosphere', 'dreamLens']);
    expect(dream.dreamLens).toBe(9);
    expect(visibleFineTuneControls('dream_hub', dream).map((c) => c.key)).toEqual([
      'dreamFilterIntensity', 'dreamSplitCompare', 'dreamAutoGlide', 'dreamSpeed',
    ]);
    const dreamMod = resolveSceneLook('dream_hub', { dreamBiome: 'original_2d', dreamLens: 9, dreamFilterIntensity: 45 });
    expect(sameFullLook('dream_hub', dream, dreamMod)).toBe(false);
    expect(sameFullLook('dream_hub', dream, { ...dream })).toBe(true);
  });

  it('gates minigame 0 / A / B / C / D proposals, layout shells, optical lenses, and Markdown export', () => {
    const orig = resolveSceneLook('minigame', { minigameView: '0', minigameShell: 'fullbleed', minigameGrade: 'infrared' });
    expect(visibleLookFields('minigame', orig)).toEqual(['minigameView', 'minigameShell']);
    expect(visibleFineTuneControls('minigame', orig)).toEqual([]);

    const shellA = resolveSceneLook('minigame', { minigameView: 'a', minigameShell: 'brass_ocular', minigameShellOpacity: 80 });
    expect(visibleLookFields('minigame', shellA)).toEqual(['minigameView', 'minigameShell']);
    expect(visibleFineTuneControls('minigame', shellA).map((c) => c.key)).toEqual(['minigameShellOpacity']);

    const stageB = resolveSceneLook('minigame', { minigameView: 'b', minigameShell: 'brass_ocular', minigameGrade: 'cyanotype' });
    expect(visibleLookFields('minigame', stageB)).toEqual(['minigameView', 'minigameGrade']);
    expect(visibleFineTuneControls('minigame', stageB)).toEqual([]);
    expect(stageB.minigameGrade).toBe('cyanotype');

    const plateD = resolveSceneLook('minigame', { minigameView: 'd', minigameGrade: 'infrared' });
    expect(visibleLookFields('minigame', plateD)).toEqual(['minigameView']);

    const opts = fieldOptions('minigameView', orig, undefined, 'constellation_recall');
    expect(opts).toHaveLength(5);
    expect(opts[2].label).toContain('3D Parallax Constellation Depth Cube');

    const waveOpts = fieldOptions('minigameView', orig, undefined, 'wave_shaper');
    expect(waveOpts).toHaveLength(6);
    expect(waveOpts[1]).toMatchObject({ id: 'hybrid', label: 'H · Playable 3D Standing-Wave Ribbon (3D LIVE)' });
    const transitOpts = fieldOptions('minigameView', orig, undefined, 'exoplanet_transit');
    expect(transitOpts).toHaveLength(6);
    expect(transitOpts[1]).toMatchObject({ id: 'hybrid', label: 'H · Playable 3D Star + Photometer Bench (3D LIVE)' });

    const hybridTransit = resolveSceneLook('minigame', { minigameView: 'hybrid', minigameShell: 'telemetry_arc', minigameShellOpacity: 90 });
    expect(visibleLookFields('minigame', hybridTransit)).toEqual(['minigameView', 'minigameShell']);
    expect(visibleFineTuneControls('minigame', hybridTransit).map((c) => c.key)).toEqual(['minigameShellOpacity']);
    const hybridMd = formatAreaConfigMarkdown(
      LIVE_AREAS.find((a) => a.id === 'minigames'),
      { id: 'minigame', key: 'minigame_exoplanet_transit', label: 'KEPLER TRANSIT ARC', activeMinigameId: 'exoplanet_transit', warmthPct: 90 },
      'H · Playable 3D Star + Photometer Bench',
      hybridTransit,
      'Great B+A merge.',
    );
    expect(hybridMd).toContain('H · Playable 3D Star + Photometer Bench (3D LIVE)');

    const siblingCfg = resolveSceneLook('sibling_comms', { siblingOverlay: 'sibling_ribbon_anchored', overlayOpacity: 85, cosmicSpeed: 1.3 });
    expect(visibleLookFields('sibling_comms', siblingCfg)).toEqual(['siblingOverlay']);
    expect(visibleFineTuneControls('sibling_comms', siblingCfg).map((c) => c.key)).toEqual(['overlayOpacity', 'cosmicSpeed']);
    expect(fieldOptions('siblingOverlay', siblingCfg).map((o) => o.id)).toEqual([
      'none', 'sibling_ribbon_anchored', 'sibling_ribbon_twin_orbit', 'sibling_ribbon_carrier',
    ]);
    const siblingMd = formatAreaConfigMarkdown(
      LIVE_AREAS.find((a) => a.id === 'comms'),
      { id: 'sibling_comms', key: 'sibling_comms_intro_sibling_first_call', label: 'Sibling · First Call', activeMinigameId: null, warmthPct: 84 },
      'Proposal A · Anchored Orbital Relay',
      siblingCfg,
      'Moves smoothly with Probe 1420.',
    );
    expect(siblingMd).toContain('Proposal A · Anchored Orbital Relay Ribbon (`sibling_ribbon_anchored`)');

    const md = formatAreaConfigMarkdown(
      LIVE_AREAS.find((a) => a.id === 'minigames'),
      { id: 'minigame', key: 'minigame_constellation_recall', label: 'Stellar Constellation', activeMinigameId: 'constellation_recall', warmthPct: 80 },
      'B · 3D Parallax Constellation Depth Cube',
      stageB,
      'Great depth cue.',
    );
    expect(md).toContain('### Area: 7 · Minigames (21)');
    expect(md).toContain('B · 3D Parallax Constellation Depth Cube (3D WEBGL)');
    expect(md).toContain('Prussian Cyanotype');
    expect(md).toContain('Great depth cue.');
  });

  it('gates Overseer proposals strictly by active briefing phase', () => {
    const appliedTransfer = resolveSceneLook('overseer_briefing', { overseerProposal: 'epochs_matrix_breath' }, 'anim_transfer');
    expect(appliedTransfer.overseerProposal).toBe('original');
    const epochsBreath = resolveSceneLook('overseer_briefing', { overseerProposal: 'epochs_matrix_breath' }, 'anim_epochs');
    expect(epochsBreath.overseerProposal).toBe('epochs_matrix_breath');
    const wrongPhase = resolveSceneLook('overseer_briefing', { overseerProposal: 'epochs_matrix_breath' }, 'anim_shell');
    expect(wrongPhase.overseerProposal).toBe('original');
    expect(fieldOptions('overseerProposal', wrongPhase, 'anim_shell').map(({ id }) => id)).toEqual([
      'original',
    ]);
    expect(fieldOptions('overseerProposal', wrongPhase, 'anim_blind_clock').map(({ id }) => id)).toEqual([
      'original', 'boundary_baffle_wall', 'boundary_baffle_vault', 'boundary_baffle_hemisphere',
    ]);
    expect(fieldOptions('overseerProposal', wrongPhase, 'anim_aperture').map(({ id }) => id)).toEqual([
      'original',
    ]);
    expect(hasReplayAction('overseer_briefing', wrongPhase, 'anim_aperture')).toBe(true);
    expect(hasReplayAction('overseer_briefing', wrongPhase, 'anim_epochs')).toBe(true);
    expect(hasReplayAction('overseer_briefing', epochsBreath, 'anim_epochs')).toBe(true);
    expect(hasReplayAction('overseer_briefing', wrongPhase, 'anim_shell')).toBe(true);
    expect(hasReplayAction('overseer_briefing', wrongPhase, 'anim_transfer')).toBe(false);
  });

  it('keeps the dialogue panel at its game default even with a legacy saved look', () => {
    const legacy = { imageGrade: 'warm' as const, overseerRibbon: 'dune' };
    const intake = resolveSceneLook('intake', legacy);
    expect(intake.imageGrade).toBe('warm');
    expect(intake).not.toHaveProperty('overseerRibbon');
    expect(visibleLookFields('intake', intake)).toEqual(['dreamPortraitOverlay', 'imageGrade']);
  });

  it('surfaces the relevant control on each scene’s Looks tab', () => {
    expect(primaryLookFields('title')).toEqual(['titleStyle']);
    expect(primaryLookFields('overseer_briefing')).toEqual(['overseerProposal']);
    expect(primaryLookFields('sibling_comms')).toEqual(['siblingOverlay']);
    expect(primaryLookFields('minigame')).toEqual(['minigameView']);
    expect(primaryLookFields('sky_optics')).toEqual(['skyOverlay']);
    expect(primaryLookFields('dream_hub')).toEqual(['dreamBiome']);
  });

  it('defines all 9 scene types, 62 specific scenes, and backwards-compatible URL parsing', () => {
    expect(LIVE_AREAS).toHaveLength(9);
    expect(ALL_LIVE_SCENES).toHaveLength(62);
    expect(scenesForType('minigames')).toHaveLength(21);
    const groups = new Set(scenesForType('minigames').map((s) => s.groupLabel));
    expect([...groups]).toEqual(['Wave & Spectrum', 'Gravity & Orbits', 'Deep-Sky Optics', 'Horizon & Survey']);

    for (const area of LIVE_AREAS) {
      expect(parseAreaParam(`?tune=1&area=${area.id}`)).toBe(area.id);
    }
    expect(parseSceneUrl('?tune=1&area=title')).toEqual({ typeId: 'opening', sceneId: 'title' });
    expect(parseSceneUrl('?tune=1&area=cosmos')).toEqual({ typeId: 'opening', sceneId: 'title' });
    expect(parseSceneUrl('?tune=1&area=intake')).toEqual({ typeId: 'opening', sceneId: 'intake' });
    expect(parseSceneUrl('?tune=1&area=overseer&scene=overseer_shell')).toEqual({ typeId: 'overseer', sceneId: 'overseer_shell' });
    expect(parseSceneUrl('?tune=1&area=minigames&mg=wave_shaper')).toEqual({ typeId: 'minigames', sceneId: 'mg_wave_shaper' });
    expect(parseSceneUrl('?tune=1&area=instruments')).toEqual({ typeId: 'minigames', sceneId: 'mg_wave_shaper' });
    expect(parseSceneUrl('?tune=1&area=endgame')).toEqual({ typeId: 'endgame', sceneId: 'endgame_composer' });
    expect(parseSceneUrl('?tune=1&scene=dream_rival')).toEqual({ typeId: 'dream_dialogue', sceneId: 'dream_rival' });
    expect(parseAreaParam('?tune=1&area=prologue')).toBe('opening');
    expect(parseAreaParam('?tune=1&area=briefing')).toBe('overseer');
    expect(parseAreaParam('?tune=1&area=1420')).toBe('comms');
    expect(parseAreaParam('?tune=1&area=portraits')).toBe('dream_dialogue');
    expect(parseAreaParam('?tune=1&area=cloud')).toBe('dream_hub');
    expect(parseAreaParam('?tune=1&area=hibernation')).toBe('cryo');
    expect(parseAreaParam('?tune=1&area=nonexistent')).toBeNull();

    expect(sectionToAreaId('overseer_briefing')).toBe('overseer');
    expect(sectionToAreaId('intake')).toBe('opening');
    expect(sectionToAreaId('title')).toBe('opening');
    expect(sectionToAreaId('minigame')).toBe('minigames');
    expect(sectionToAreaId('ending')).toBe('endgame');
    expect(buildAreaUrl('cryo', '?foo=bar')).toBe('?foo=bar&dev=1&area=cryo');
    expect(buildSceneUrl('minigames', 'mg_lens_focus', '?mg=old')).toBe('?dev=1&area=minigames&scene=mg_lens_focus');
  });

  it('clamps fine-tune sliders, validates Overseer proposals & Cryo transitions, and gates controls', () => {
    const opening = resolveSceneLook('opening', { imageGrade: 'warm', gradeStrength: -10 });
    expect(visibleLookFields('opening', opening)).toEqual([]);
    expect(visibleFineTuneControls('opening', opening)).toEqual([]);

    const title = resolveSceneLook('title', { titleHorizonScale: 4.5, titleHorizonOffset: 2, cosmicZeissTint: 120, cosmicSpeed: 0.05 });
    expect(title.titleHorizonScale).toBe(1.35);
    expect(title.titleHorizonOffset).toBe(8);
    expect(title.cosmicZeissTint).toBe(100);
    expect(title.cosmicSpeed).toBe(0.2);
    expect(visibleFineTuneControls('title', title).map((c) => c.key)).toEqual([
      'titleHorizonScale', 'titleHorizonOffset', 'cosmicZeissTint', 'cosmicSpeed',
    ]);

    const overseer = resolveSceneLook('overseer_briefing', { overseerProposal: 'boundary_baffle_wall', cosmicOpacity: 500, cosmicSpeed: 0.05 }, 'anim_blind_clock');
    expect(overseer.overseerProposal).toBe('boundary_baffle_wall');
    expect(overseer.cosmicOpacity).toBe(100);
    expect(overseer.cosmicSpeed).toBe(0.2);
    expect(visibleFineTuneControls('overseer_briefing', overseer).map((c) => c.key)).toEqual(['cosmicOpacity', 'cosmicSpeed']);

    const cryoOriginal = resolveSceneLook('hibernation', { cryoTransition: 'original' });
    expect(hasReplayAction('hibernation', cryoOriginal)).toBe(false);
    const cryoDive = resolveSceneLook('hibernation', { cryoTransition: 'sleep_dive', cryoSubject: 'gargantua_tidal', cosmicOpacity: 60 });
    expect(cryoDive.cryoTransition).toBe('sleep_dive');
    expect(cryoDive.cosmicOpacity).toBe(60);
    expect(hasReplayAction('hibernation', cryoDive)).toBe(true);

    const dream = resolveSceneLook('dream_hub', { dreamBiome: 'amber_sakura_observatory', dreamFilterIntensity: 70, dreamSplitCompare: true });
    expect(visibleFineTuneControls('dream_hub', dream).map((c) => c.key)).toEqual([
      'dreamFilterIntensity', 'dreamSplitCompare', 'dreamAutoGlide', 'dreamSpeed',
    ]);
    expect(dream.dreamFilterIntensity).toBe(70);
    expect(dream.dreamSplitCompare).toBe(true);

    const md = formatAreaConfigMarkdown(
      LIVE_AREAS.find((a) => a.id === 'dream_hub'),
      { id: 'dream_hub', key: 'dream_hub', label: 'Dream Rooms', activeMinigameId: null, warmthPct: 72 },
      'Custom',
      dream,
      'Feels serene',
    );
    expect(md).toContain('### Area: 6 · Dream Worlds');
    expect(md).toContain('Filter intensity:** 70%');
    expect(md).toContain('Split Before / After:** On');
    expect(md).toContain('Feels serene');
  });

  it('clears saved feedback and ignores legacy v1/v2 studio picks in localStorage', () => {
    localStorage.clear();
    localStorage.setItem('i1419_live_tune_v1', JSON.stringify({ titleSubject: 'first_signal' }));
    localStorage.setItem('i1419_live_tune_scenes_v2', JSON.stringify({ title: { titleSubject: 'gargantua_tidal' } }));
    expect(loadSceneLooks()).toEqual({});

    saveSceneLooks({ title: { sectionId: 'title', note: 'Keep gold seal' } });
    expect(loadSceneLooks()).toHaveProperty('title');
    clearAllSceneLooks();
    expect(loadSceneLooks()).toEqual({});
  });

  it('formats selective batch exports with multi-line cross-reference notes for areas and minigames', () => {
    const areaMd = formatBatchConfigMarkdown([
      {
        key: 'opening',
        area: LIVE_AREAS.find((a) => a.id === 'opening'),
        pick: {
          sectionId: 'opening',
          sceneLabel: 'Opening',
          lookLabel: '0 · Original',
          warmthPct: 90,
          note: 'Line 1\nUse softer fade from Title screen here.',
        },
      },
      {
        key: 'title',
        area: LIVE_AREAS.find((a) => a.id === 'opening'),
        pick: {
          sectionId: 'title',
          sceneLabel: 'Title Screen',
          lookLabel: 'Custom',
          titleStyle: 'golden_serif',
          titleHorizonScale: 0.85,
          note: 'Drop flare slightly.',
        },
      },
    ]);
    expect(areaMd).toContain('# Instance-1419 · Visual Direction Feedback');
    expect(areaMd).toContain('### 1 · Prologue & Title');
    expect(areaMd).toContain('Use softer fade from Title screen here.');
    expect(areaMd).toContain('**Black hole size:** 0.85×');
    expect(areaMd).toContain('Drop flare slightly.');

    const mgStore = {
      constellation_recall: {
        choice: 'b' as const,
        shell: 'fullbleed' as const,
        grade: 'prism_chromatic',
        backdrop: 'dome',
        note: 'Pair with brass rings from LNS-04.',
      },
      lens_focus: {
        choice: 'a' as const,
        shell: 'brass_ocular' as const,
        note: 'Keep subtle.',
      },
    };
    const selective = exportMinigameViewsMarkdown(mgStore, ['constellation_recall']);
    expect(selective).toContain('CON-02');
    expect(selective).toContain('Pair with brass rings from LNS-04.');
    expect(selective).not.toContain('LNS-04 · ');
    expect(selective).not.toContain('*(unpicked)*');

    const defaultPickedOnly = exportMinigameViewsMarkdown(mgStore);
    expect(defaultPickedOnly).toContain('CON-02');
    expect(defaultPickedOnly).toContain('LNS-04');
    expect(defaultPickedOnly).not.toContain('*(unpicked)*');

    const multiMd = formatBatchConfigMarkdown([
      {
        key: 'title',
        area: LIVE_AREAS.find((a) => a.id === 'opening'),
        pick: { sectionId: 'title', sceneLabel: 'Title Screen', lookLabel: 'Ornate Seal', titleStyle: 'engraved_seal', note: 'Keep centered.' },
      },
      {
        key: 'minigame_wave_shaper',
        area: LIVE_AREAS.find((a) => a.id === 'minigames'),
        pick: { sectionId: 'minigame', specificSceneId: 'mg_wave_shaper', sceneLabel: 'CARINA RIFT NURSERY', lookLabel: 'H · Playable 3D Standing-Wave Ribbon', minigameView: 'hybrid', note: 'Looks crisp.' },
      },
      {
        key: 'sibling_comms_intro_sibling_first_call',
        area: LIVE_AREAS.find((a) => a.id === 'comms'),
        pick: { sectionId: 'sibling_comms', sceneLabel: 'Sibling · First Call', lookLabel: 'Proposal A · Anchored Orbital Relay', siblingOverlay: 'sibling_ribbon_anchored', note: 'Like the rotation.' },
      },
    ]);
    expect(multiMd).toContain('Title Screen');
    expect(multiMd).toContain('CARINA RIFT NURSERY');
    expect(multiMd).toContain('Sibling · First Call');
    expect(multiMd).toContain('Keep centered.');
    expect(multiMd).toContain('Looks crisp.');
    expect(multiMd).toContain('Like the rotation.');

    const batchHtml = renderBatchViewHtml(
      [
        { key: 'title', sceneLabel: 'Title Screen', lookLabel: 'Ornate Seal', note: 'Keep centered.', logged: false, canJump: true },
        { key: 'minigame_wave_shaper', sceneLabel: 'CARINA RIFT NURSERY', lookLabel: 'H', note: 'Looks crisp.', logged: false, canJump: true },
        { key: 'sibling_comms_intro_sibling_first_call', sceneLabel: 'Sibling · First Call', lookLabel: 'Proposal A', note: '', logged: true, canJump: true },
      ],
      new Set(['title']),
    );
    expect(batchHtml).toContain('Copy All Feedback (3)');
    expect(batchHtml).toContain('data-tune-batch-copy="all-log"');
    expect(batchHtml).toContain('Copy Selected (1) &amp; Mark Logged');
  });
});
