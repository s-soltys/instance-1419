import { beforeEach, describe, expect, it } from 'vitest';
import { CodexEngine } from '../../src/engine/CodexEngine';
import { DialogueRunner } from '../../src/engine/DialogueRunner';
import { SettingsStore } from '../../src/engine/SettingsStore';
import { StateStore } from '../../src/engine/StateStore';

describe('SettingsStore persistence and sanitization', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('persists music, voice, display, and haptic preferences across store instances independently of run state', () => {
    const defaults = new SettingsStore().getSettings();
    expect(defaults.dialoguePacing).toBe('contemplative');
    expect(defaults.autoEngageInstrument).toBe(false);

    const settingsA = new SettingsStore();
    settingsA.patch({
      musicEnabled: false,
      musicVolume: 0.45,
      voiceEnabled: false,
      voiceVolume: 0.6,
      textSize: 'large',
      dialoguePacing: 'instant',
      autoEngageInstrument: true,
      hapticsEnabled: false,
    });

    // Resetting GameState must NOT clear user preferences
    const gameStore = new StateStore();
    gameStore.reset();

    const settingsB = new SettingsStore();
    const s = settingsB.getSettings();
    expect(s.musicEnabled).toBe(false);
    expect(s.musicVolume).toBe(0.45);
    expect(s.voiceEnabled).toBe(false);
    expect(s.voiceVolume).toBe(0.6);
    expect(s.textSize).toBe('large');
    expect(s.dialoguePacing).toBe('instant');
    expect(s.autoEngageInstrument).toBe(true);
    expect(s.hapticsEnabled).toBe(false);
    expect('reducedMotion' in s).toBe(false);
    expect('graphicsQuality' in s).toBe(false);

    // Legacy keys saved by older versions are safely ignored on load
    localStorage.setItem(
      'instance_1419_settings_v1',
      JSON.stringify({
        textSize: 'large',
        reducedMotion: true,
        graphicsQuality: 'performance',
      })
    );
    const settingsLegacy = new SettingsStore().getSettings();
    expect(settingsLegacy.textSize).toBe('large');
    expect('reducedMotion' in settingsLegacy).toBe(false);
    expect('graphicsQuality' in settingsLegacy).toBe(false);

    settingsB.resetToDefaults();
    expect(settingsB.getSettings().musicEnabled).toBe(true);
    expect(settingsB.getSettings().voiceEnabled).toBe(true);
  });
});

describe('CodexEngine 3-section editorial articles, cross-links, and progressive unlocks', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('exposes systems, instruments, and world sections with 21 systems and 21 instruments', () => {
    const store = new StateStore();
    const codex = new CodexEngine();
    const snap = codex.resolve(store.getState());

    expect(snap.categories.map((c) => c.id)).toEqual(['systems', 'instruments', 'world']);
    const systems = snap.entries.filter((e) => e.spec.category === 'systems');
    const instruments = snap.entries.filter((e) => e.spec.category === 'instruments');
    const world = snap.entries.filter((e) => e.spec.category === 'world');

    expect(systems).toHaveLength(21);
    expect(instruments).toHaveLength(21);
    expect(world.some((e) => e.spec.id === 'inst_prior_copies')).toBe(true);
    expect(world.some((e) => e.spec.id === 'horizon_enclosure')).toBe(true);

    // Every system links to a valid instrument and maps a manifest astro plate
    for (const sys of systems) {
      expect(sys.spec.plateAsset).toMatch(/^assets\/astro\/.+\.webp$/);
      expect(sys.linkedInstrument).not.toBeNull();
    }
    expect(snap.totalUnread).toBe(0);
  });

  it('gradually unlocks star systems, paired instruments, cross-links, and unread tracking', () => {
    const store = new StateStore();
    const codex = new CodexEngine();

    // During prologue, Shift 1 sky targets remain locked
    const prologueSnap = codex.resolve(store.getState());
    expect(prologueSnap.entries.find((e) => e.spec.id === 'sol_centauri_bearing')!.unlocked).toBe(false);
    expect(prologueSnap.entries.find((e) => e.spec.id === 'constellation_recall')!.unlocked).toBe(false);

    // Entering Shift 1 sky opens Sol-Centauri and CON-02 cleanly
    store.devPatch({ introStage: 'complete', shift: 1 });
    const skySnap = codex.resolve(store.getState());
    const sol = skySnap.entries.find((e) => e.spec.id === 'sol_centauri_bearing')!;
    const con = skySnap.entries.find((e) => e.spec.id === 'constellation_recall')!;
    const j1419Init = skySnap.entries.find((e) => e.spec.id === 'cluster_j1419_a')!;
    const lnsInit = skySnap.entries.find((e) => e.spec.id === 'lens_focus')!;

    expect(sol.unlocked).toBe(true);
    expect(con.unlocked).toBe(true);
    expect(con.linkedSystems.map((s) => s.id)).toEqual(['sol_centauri_bearing']);
    expect(j1419Init.unlocked).toBe(false);
    expect(lnsInit.unlocked).toBe(false);

    // Scanning Cluster J1419-A unlocks both the system (Stage 1) and LNS-04 instrument
    store.recordAnomalyScan('cluster_j1419_a', 3, 'CLUSTER J1419-A');
    const afterScan = codex.resolve(store.getState());
    const j1419Scanned = afterScan.entries.find((e) => e.spec.id === 'cluster_j1419_a')!;
    const lnsScanned = afterScan.entries.find((e) => e.spec.id === 'lens_focus')!;

    expect(j1419Scanned.unlocked).toBe(true);
    expect(j1419Scanned.unlockedStages).toHaveLength(1);
    expect(j1419Scanned.statusLabel).toBe('NEW');
    expect(j1419Scanned.hasUnread).toBe(true);
    expect(j1419Scanned.linkedInstrument?.id).toBe('lens_focus');

    expect(lnsScanned.unlocked).toBe(true);
    expect(lnsScanned.unlockedStages).toHaveLength(2);
    expect(lnsScanned.linkedSystems.map((s) => s.id)).toEqual(['cluster_j1419_a']);

    // Viewing marks Stage 1 seen cleanly
    store.markCodexEntrySeen('cluster_j1419_a', 1);
    const afterRead = codex.resolve(store.getState());
    const j1419Read = afterRead.entries.find((e) => e.spec.id === 'cluster_j1419_a')!;
    expect(j1419Read.statusLabel).toBe('READ');
    expect(j1419Read.hasUnread).toBe(false);

    // Decoding appends Stage 2 Survey Finding and flips status to UPDATED
    store.recordMinigameCompletion('cluster_j1419_a', 'CLUSTER J1419-A', {
      grade: 'clean',
      instrumentCode: 'LNS-04',
      physicalPrinciple: 'Thin-lens gravitational shear inversion.',
    });
    const afterDecode = codex.resolve(store.getState());
    const j1419Decoded = afterDecode.entries.find((e) => e.spec.id === 'cluster_j1419_a')!;
    expect(j1419Decoded.unlockedStages).toHaveLength(2);
    expect(j1419Decoded.statusLabel).toBe('UPDATED');
    expect(j1419Decoded.hasUnread).toBe(true);
    expect(j1419Decoded.hasMoreStages).toBe(false);

    // Direct calibration unlocks an instrument even if no target is scanned yet
    store.devPatch({ calibratedInstruments: ['wave_shaper'] });
    const afterCalib = codex.resolve(store.getState());
    const wav = afterCalib.entries.find((e) => e.spec.id === 'wave_shaper')!;
    expect(wav.unlocked).toBe(true);
    expect(wav.linkedSystems).toEqual([]);

    // Pruning shifts annotation band from warm -> cold on world entries
    store.pruneHumanity(55, 'phantom_spouse');
    const afterPrune = codex.resolve(store.getState());
    const probeNet = afterPrune.entries.find((e) => e.spec.id === 'world_probe_net')!;
    expect(probeNet.annotationBand).toBe('cold');
  });

  it('unlocks Ink-driven codex revisions via # codex:<key> and gates Shift 2+ predecessor archive logs', () => {
    const store = new StateStore();
    const runner = new DialogueRunner(store, () => {});
    const codex = new CodexEngine();

    // Starting intro_sibling_second_call emits # codex:intro_anomaly_glimpse (and no Shift-1 archive echo)
    runner.startKnot('intro_sibling_second_call');
    expect(store.getState().codexUnlocks).toContain('intro_anomaly_glimpse');
    expect(store.getState().codexUnlocks).not.toContain('archive_1406_echo');

    const s1Snap = codex.resolve(store.getState());
    const horizon = s1Snap.entries.find((e) => e.spec.id === 'horizon_enclosure')!;
    expect(horizon.spec.category).toBe('world');
    expect(horizon.unlockedStages.some((st) => st.id === 'boot_baseline')).toBe(true);

    // One-Way Memory Defense copy never mentions unsealing/regaining memories
    store.unlockCodexKey('dream_cache_visited');
    const probeNet = codex.resolve(store.getState()).entries.find((e) => e.spec.id === 'world_probe_net')!;
    const probeText = probeNet.unlockedStages.map((s) => s.body).join(' ');
    expect(probeText).not.toMatch(/\bunseal|regain/i);

    // Predecessor archive logs remain locked during Shift 1 even if keyed, surfacing silently in Shift 2+
    store.unlockCodexKey('archive_1406_echo');
    const priorS1 = codex.resolve(store.getState()).entries.find((e) => e.spec.id === 'inst_prior_copies')!;
    expect(priorS1.spec.category).toBe('world');
    expect(priorS1.unlockedStages.some((st) => st.id === 'echo_1406')).toBe(false);

    store.devPatch({ shift: 2 });
    const priorS2 = codex.resolve(store.getState()).entries.find((e) => e.spec.id === 'inst_prior_copies')!;
    expect(priorS2.unlockedStages.some((st) => st.id === 'echo_1406')).toBe(true);
  });
});
