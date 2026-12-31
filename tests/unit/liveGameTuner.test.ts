// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createInitialState } from '../../src/engine/gameState';
import { buildAreaUrl, LIVE_AREAS, parseAreaParam, sectionToAreaId } from '../../src/studio/live/liveAreaNavigator';
import { detectLiveSection } from '../../src/studio/live/liveGameDetector';
import {
  fieldOptions,
  hasReplayAction,
  loadSceneLooks,
  primaryLookFields,
  resolveSceneLook,
  visibleFineTuneControls,
  visibleLookFields,
} from '../../src/studio/live/liveGameLooks';
import { formatAreaConfigMarkdown, formatBatchConfigMarkdown } from '../../src/studio/live/liveTunePanelView';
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
    const title = resolveSceneLook('title', { titleStyle: 'engraved_seal_ornate', titleHorizonScale: 0.75, titleHorizonOffset: 28 });
    expect(visibleLookFields('title', title)).toEqual(['titleStyle']);
    expect(title).toMatchObject({ titleStyle: 'engraved_seal_ornate', titleHorizonScale: 0.75, titleHorizonOffset: 28, cosmicSpeed: 1.2 });
    const cryo = resolveSceneLook('hibernation', { cryoSubject: 'gargantua_tidal', cryoOverlay: 'instrument_quantum_interferometer' });
    expect(cryo.cryoOverlay).toBe('none');
    const dream = resolveSceneLook('dream_hub', { dreamBiome: 'original_2d', dreamLens: 9 });
    expect(visibleLookFields('dream_hub', dream)).toEqual(['dreamBiome']);
    expect(dream.dreamLens).toBe(0);
  });

  it('gates Overseer proposals strictly by active briefing phase', () => {
    const transferOk = resolveSceneLook('overseer_briefing', { overseerProposal: 'transfer_sine_ribbon' }, 'anim_transfer');
    expect(transferOk.overseerProposal).toBe('transfer_sine_ribbon');
    const wrongPhase = resolveSceneLook('overseer_briefing', { overseerProposal: 'transfer_sine_ribbon' }, 'anim_epochs');
    expect(wrongPhase.overseerProposal).toBe('original');
    expect(fieldOptions('overseerProposal', wrongPhase, 'anim_shell').map(({ id }) => id)).toEqual([
      'original', 'shell_hybrid_net', 'shell_rim_constellation',
    ]);
    const epochsMatrix = resolveSceneLook('overseer_briefing', { overseerProposal: 'epochs_matrix_dots' }, 'anim_epochs');
    expect(hasReplayAction('overseer_briefing', wrongPhase, 'anim_aperture')).toBe(true);
    expect(hasReplayAction('overseer_briefing', epochsMatrix, 'anim_epochs')).toBe(true);
    expect(hasReplayAction('overseer_briefing', wrongPhase, 'anim_epochs')).toBe(false);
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
    expect(primaryLookFields('minigame')).toEqual(['minigameShell']);
    expect(primaryLookFields('sky_optics')).toEqual(['skyOverlay']);
    expect(primaryLookFields('dream_hub')).toEqual(['dreamBiome']);
  });

  it('parses all 8 canonical area params, aliases, and builds clean URLs', () => {
    expect(LIVE_AREAS).toHaveLength(8);
    for (const area of LIVE_AREAS) {
      expect(parseAreaParam(`?tune=1&area=${area.id}`)).toBe(area.id);
    }
    expect(parseAreaParam('?tune=1&area=prologue')).toBe('opening');
    expect(parseAreaParam('?tune=1&area=cosmos')).toBe('title');
    expect(parseAreaParam('?tune=1&area=briefing')).toBe('overseer');
    expect(parseAreaParam('?tune=1&area=1420')).toBe('comms');
    expect(parseAreaParam('?tune=1&area=portraits')).toBe('dream_dialogue');
    expect(parseAreaParam('?tune=1&area=cloud')).toBe('dream_hub');
    expect(parseAreaParam('?tune=1&area=hibernation')).toBe('cryo');
    expect(parseAreaParam('?tune=1&area=minigames')).toBeNull();
    expect(parseAreaParam('?tune=1&area=instruments')).toBeNull();
    expect(parseAreaParam('?tune=1&area=nonexistent')).toBeNull();

    expect(sectionToAreaId('overseer_briefing')).toBe('overseer');
    expect(sectionToAreaId('intake')).toBe('dream_dialogue');
    expect(sectionToAreaId('minigame')).toBeNull();
    expect(sectionToAreaId('ending')).toBeNull();
    expect(buildAreaUrl('cryo', '?foo=bar')).toBe('?foo=bar&tune=1&area=cryo');
  });

  it('clamps fine-tune sliders, validates Overseer proposals & Cryo transitions, and gates controls', () => {
    const opening = resolveSceneLook('opening', { openingAnimation: 'blink', wakeDurationSec: 9.9, imageGrade: 'warm', gradeStrength: -10 });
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

    const overseer = resolveSceneLook('overseer_briefing', { overseerProposal: 'shell_hybrid_net', cosmicOpacity: 500, cosmicSpeed: 0.05 }, 'anim_shell');
    expect(overseer.overseerProposal).toBe('shell_hybrid_net');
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
    expect(md).toContain('### Area: 7 · Dream Hub / 3D');
    expect(md).toContain('Filter intensity:** 70%');
    expect(md).toContain('Split Before / After:** On');
    expect(md).toContain('Feels serene');
  });

  it('starts from a clean slate and ignores previous v1/v2 studio picks in localStorage', () => {
    localStorage.clear();
    localStorage.setItem('i1419_live_tune_v1', JSON.stringify({ titleSubject: 'first_signal' }));
    localStorage.setItem('i1419_live_tune_scenes_v2', JSON.stringify({ title: { titleSubject: 'gargantua_tidal' } }));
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
          lookLabel: 'Double blink',
          openingAnimation: 'blink',
          wakeDurationSec: 3.6,
          warmthPct: 90,
          note: 'Line 1\nUse softer fade from Title screen here.',
        },
      },
      {
        key: 'title',
        area: LIVE_AREAS.find((a) => a.id === 'title'),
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
    expect(areaMd).toContain('### 1 · Opening & Wake');
    expect(areaMd).toContain('Use softer fade from Title screen here.');
    expect(areaMd).toContain('### 2 · Title Screen');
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
  });
});
