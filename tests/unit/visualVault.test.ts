// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { StateStore } from '../../src/engine/StateStore';
import { createOriginalTuneConfig, visibleLookFields } from '../../src/studio/live/liveGameLooks';
import { buildDirectorAgentPrompt } from '../../src/studio/live/directorPromptExporter';
import {
  findMatchingVaultItem,
  VISUAL_VAULT_CATALOG,
  VisualVaultStore,
} from '../../src/studio/live/visualVault';

describe('Freeform Visual Vault registry', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useRealTimers();
  });

  it('catalogs minigame concepts, shells, lenses, dream stages, dream effects, and overlays', () => {
    const categories = new Set(VISUAL_VAULT_CATALOG.map((i) => i.category));
    expect(categories).toEqual(
      new Set([
        'minigame_concept',
        'minigame_shell',
        'minigame_lens',
        'dream_stage',
        'dream_effect',
        'optical_overlay',
      ]),
    );
    expect(VISUAL_VAULT_CATALOG.length).toBeGreaterThan(100);
  });

  it('pre-parks Title and all retained instrument concepts by default', () => {
    const store = new VisualVaultStore('test_vault_defaults_v1');
    for (const id of [
      'cosmic:title_black_hole',
      'mg_concept:michelson_fringe:d',
      'mg_concept:polarization_filter:c',
      'mg_concept:polarization_filter:d',
      'mg_concept:gravity_slingshot:b',
      'mg_concept:pulsar_echo:c',
      'mg_concept:coronagraph_mask:b',
      'mg_concept:wave_shaper:c',
      'mg_concept:wave_shaper:d',
      'mg_concept:multiband_loupe:c',
    ]) {
      expect(store.isParked(id)).toBe(true);
      expect(store.getItemState(id)?.assignedSceneIds).toEqual([]);
    }
    expect(store.parkedCount()).toBeGreaterThanOrEqual(4);
  });

  it('treats optical refinements as live shell views, not 3D grade views', () => {
    const base = createOriginalTuneConfig();
    for (const mgId of ['parallax_depth', 'multiband_loupe', 'horizon_seam_stitcher', 'cepheid_ladder']) {
      for (const view of ['0', 'field', 'exposure', 'analysis'] as const) {
        const fields = visibleLookFields('minigame', { ...base, minigameView: view }, mgId);
        expect(fields).toContain('minigameShell');
        expect(fields).not.toContain('minigameGrade');
      }
    }
  });

  it('parks/unassigns an effect from a minigame, persists across reloads, assigns elsewhere, and restores', () => {
    const key = 'test_vault_store_v1';
    const store = new VisualVaultStore(key);
    const id = 'mg_concept:lens_focus:field';
    const baseParked = store.parkedCount();
    expect(store.isParked(id)).toBe(false);

    store.parkItem(id, {
      sourceSceneId: 'mg_lens_focus',
      note: 'Great silhouette, wrong instrument.',
      tags: ['gravity', '3d'],
    });
    expect(store.isParked(id)).toBe(true);
    expect(store.parkedCount()).toBe(baseParked + 1);
    expect(store.parkedCountForScene('mg_lens_focus')).toBe(1);
    expect(store.getItemState(id)?.assignedSceneIds).not.toContain('mg_lens_focus');

    // Reloaded store keeps parked state and note
    const reloaded = new VisualVaultStore(key);
    expect(reloaded.listParked().map((e) => e.item.id)).toContain(id);
    expect(reloaded.getItemState(id)?.note).toBe('Great silhouette, wrong instrument.');

    // Reassign to a different scene
    reloaded.assignItem(id, 'mg_cepheid_ladder');
    expect(reloaded.isParked(id)).toBe(false);
    expect(reloaded.getItemState(id)?.assignedSceneIds).toContain('mg_cepheid_ladder');

    // Restore back to origin
    reloaded.restoreToOrigin(id);
    expect(reloaded.getItemState(id)?.assignedSceneIds).toEqual(['mg_lens_focus']);
  });

  it('matches active non-default previews to parkable vault entries', () => {
    const base = createOriginalTuneConfig();
    expect(
      findMatchingVaultItem(
        { id: 'minigame', key: 'minigame_lens_focus', label: 'LNS-04', activeMinigameId: 'lens_focus', warmthPct: 90 },
        { ...base, minigameView: 'field' },
      )?.id,
    ).toBe('mg_concept:lens_focus:field');
    expect(
      findMatchingVaultItem(
        { id: 'dream_hub', key: 'dream_hub', label: 'Dream', activeMinigameId: null, warmthPct: 90 },
        { ...base, dreamBiome: 'amber_sakura_observatory' },
      )?.id,
    ).toBe('dream_stage:amber_sakura_observatory');
    expect(
      findMatchingVaultItem(
        { id: 'dream_hub', key: 'dream_hub', label: 'Dream', activeMinigameId: null, warmthPct: 90 },
        { ...base, dreamFilter: 'velvet_phosphene', dreamAtmosphere: 'none', dreamLens: 0 },
      ),
    ).toBeUndefined();
  });

  it('generates a unified Director Agent Prompt covering decisions, vault parks/assigns, and notes', () => {
    const prompt = buildDirectorAgentPrompt([
      {
        id: '1',
        sessionId: 's',
        createdAtIso: '2026-12-01T10:00:00.000Z',
        updatedAtIso: '2026-12-01T10:00:00.000Z',
        comment: 'Keep slow.',
        categories: ['visual'],
        pin: null,
        screenshotBlob: null,
        screenshotMime: null,
        screenshotWidth: 0,
        screenshotHeight: 0,
        context: {
          capturedAtIso: '2026-12-01T10:00:00.000Z',
          url: '',
          viewport: { width: 1280, height: 720, dpr: 1 },
          screenSummary: 'Survey',
          gameState: {},
          activeSurfaces: {},
          dialogue: null,
          optics: null,
          minigame: null,
          audio: { activeMusicCueLabel: '', muted: false, voiceEnabled: true, dialoguePacing: 'normal' },
          perf: null,
          recentConsole: [],
          recentTelemetryEvents: [],
        },
        directorReview: {
          kind: 'vault_park',
          sceneId: 'mg_wave_shaper',
          areaId: 'minigames',
          areaTitle: '7 · Minigames (20)',
          sceneLabel: 'WAV-01 · Carina Wave Tuner',
          sectionKey: 'minigame_wave_shaper',
          lookLabel: 'B',
          settingsDiff: [],
          vaultItemId: 'mg_concept:wave_shaper:b',
          vaultItemLabel: 'WAV-01 B',
          sourceSceneId: 'mg_wave_shaper',
        },
      },
    ]);
    expect(prompt).toContain('Freeform Visual Vault · Park / Unassign');
    expect(prompt).toContain('Unassign from `mg_wave_shaper`');
  });
});

describe('StateStore preview save isolation', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  it('suppresses localStorage autosave writes while persistenceSuppressed is true', () => {
    const store = new StateStore();
    store.setPersistenceSuppressed(true);
    expect(store.isPersistenceSuppressed()).toBe(true);
    store.devPatch({ shift: 6, humanity: 20 });
    vi.advanceTimersByTime(1000);
    store.flushSave();
    expect(localStorage.length).toBe(0);

    store.setPersistenceSuppressed(false);
    expect(store.isPersistenceSuppressed()).toBe(false);
    store.devPatch({ humanity: 64 });
    vi.advanceTimersByTime(500);
    expect(localStorage.length).toBeGreaterThan(0);
    store.dispose();
    vi.useRealTimers();
  });
});
