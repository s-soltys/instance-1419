import { describe, expect, it, beforeEach } from 'vitest';
import {
  addFreeformFeedback,
  countDirectorFeedback,
  deleteFreeformFeedback,
  exportDirectorReviewMarkdown,
  loadDirectorLedger,
  saveDirectorLedger,
  upsertAspectFeedback,
  upsertConceptSummary,
} from '../../src/studio/shared/DirectorFeedbackStore';
import {
  VISUAL_THEME_PACKS,
  buildGuidedConceptDecks,
  resolveThemePackStageVariant,
} from '../../src/studio/visual/VisualThemePacks';
import {
  DREAM_ATMOSPHERE_FX,
  EERIE_FILTERS,
  findStage,
} from '../../src/studio/visual/catalog';
import {
  MINIGAME_LAYOUT_SHELLS,
  MINIGAME_OPTICAL_GRADES,
  MINIGAME_VIEW_CATALOG,
} from '../../src/studio/minigames/views/minigameViewCatalog';
import { MINIGAME_3D_BACKDROPS } from '../../src/studio/minigames/views/mg3dStageBackdrop';
import {
  GAMEPLAY_MODES,
  MinigameGameplayLab,
} from '../../src/studio/minigames/views/MinigameGameplayLab';
import {
  LIVE_FEEL_MUTATORS,
  applyLiveFeelMutator,
} from '../../src/studio/minigames/views/MinigameFeelMutator';
import { DreamGameplayPrototype } from '../../src/studio/visual/DreamGameplayPrototype';
import { DialogueInteractiveLab } from '../../src/studio/visual/DialogueInteractiveLab';
import { SkyOpticsGameplayLab } from '../../src/studio/visual/SkyOpticsGameplayLab';
import { StudioTransitionLab, STUDIO_TRANSITIONS } from '../../src/studio/visual/StudioTransitionLab';
import { HybridVariantMixer } from '../../src/studio/visual/HybridVariantMixer';
import { ShiftWarmthArcModal, SHIFT_ARC_MILESTONES } from '../../src/studio/visual/ShiftWarmthArcModal';
import { DreamSequenceDirector, DREAM_SEQUENCES } from '../../src/studio/visual/DreamSequenceDirector';
import { StudioAudioLab } from '../../src/studio/visual/StudioAudioLab';
import { VariantCompareBar } from '../../src/studio/visual/VariantCompareBar';
import { CryoDriftLab } from '../../src/studio/visual/CryoDriftLab';
import { StudioQuickFinder } from '../../src/studio/visual/StudioQuickFinder';

describe('Director Feedback Store, Curated Game Variants & Playable Prototypes', () => {
  beforeEach(() => {
    saveDirectorLedger({ version: 1, conceptSummaries: {}, aspectNotes: {}, freeformEntries: [] });
  });

  it('persists guided concept/aspect verdicts and freeform snapshots and exports structured Markdown', () => {
    upsertConceptSummary('dune_monumental', 'V2 · Singing Basalt & Amber Sun', {
      verdict: 'love',
      note: 'Monumental basalt scale feels incredible paired with 0xA Zeiss text.',
    });
    upsertAspectFeedback('dune_monumental', 'dream_hub', 'Dream Hub World & Atmosphere', {
      verdict: 'love',
      tags: ['3D Scale', 'Combine w/ 0×A'],
      note: 'Keep Wind-Organ Cathedral for Shift 2 hub.',
      deepLink: '?visualstudio=1&stage=dream_hub&variant=w',
    });
    upsertAspectFeedback('dune_monumental', 'minigames', 'Minigame Views, Layout & Gameplay', {
      verdict: 'keep',
      note: 'Rotary console shell + coronagraph 3D rig feels great.',
      deepLink: '?minigamestudio=1&pack=dune_monumental&guided=1',
    });
    const afterAdd = addFreeformFeedback({
      studio: 'minigame',
      title: 'MG-04 · Lyot Coronagraph — Choice B',
      stateSummary: 'choice=b · lens=eclipse_corona · gameplay=pulse_rhythm',
      verdict: 'love',
      tags: ['Shader/Filter', 'Gameplay Feel'],
      note: 'Syzygy Pulse capture feels electric on the solar corona.',
      deepLink: '?minigamestudio=1&mg=coronagraph_mask&view=b',
    });

    const counts = countDirectorFeedback(afterAdd);
    expect(counts).toEqual({ concepts: 1, aspects: 2, freeform: 1, total: 4 });

    const md = exportDirectorReviewMarkdown(afterAdd, [
      { id: 'dune_monumental', name: 'V2 · Singing Basalt & Amber Sun' },
    ]);
    expect(md).toContain('## Part 1 · Guided Game-Variant Concept Review');
    expect(md).toContain('V2 · Singing Basalt & Amber Sun — **★ LOVE**');
    expect(md).toContain('Keep Wind-Organ Cathedral for Shift 2 hub.');
    expect(md).toContain('## Part 2 · Freeform Experiment Feedback & Cherry-Picks');
    expect(md).toContain('MG-04 · Lyot Coronagraph — Choice B');

    const idToDelete = loadDirectorLedger().freeformEntries[0].id;
    const afterDel = deleteFreeformFeedback(idToDelete);
    expect(afterDel.freeformEntries).toHaveLength(0);
  });

  it('validates all 12 curated Game Variants across both Visual Studio and Minigame Studio catalogs', () => {
    expect(VISUAL_THEME_PACKS).toHaveLength(12);
    const decks = buildGuidedConceptDecks();
    expect(decks).toHaveLength(12);

    for (const pack of VISUAL_THEME_PACKS) {
      expect(EERIE_FILTERS.some((f) => f.id === pack.dreamFilter)).toBe(true);
      expect(DREAM_ATMOSPHERE_FX.some((a) => a.id === pack.dreamAtmosphere)).toBe(true);

      for (const stageId of ['title', 'overseer_wakeup', 'sky_optics', 'sibling_comms', 'dialogue_dream', 'dream_hub', 'dream_walk_mirror', 'hibernation_instruments'] as const) {
        const v = resolveThemePackStageVariant(pack, stageId);
        expect(findStage(stageId).variants.some((s) => s.key === v)).toBe(true);
      }

      const mp = pack.minigamePack;
      expect(MINIGAME_VIEW_CATALOG.some((m) => m.id === mp.sampleId)).toBe(true);
      expect(MINIGAME_LAYOUT_SHELLS.some((s) => s.id === mp.shell)).toBe(true);
      expect(MINIGAME_OPTICAL_GRADES.some((g) => g.id === mp.grade)).toBe(true);
      expect(MINIGAME_3D_BACKDROPS.some((b) => b.id === mp.backdrop)).toBe(true);
      expect(GAMEPLAY_MODES.some((g) => g.id === mp.gameplayMode)).toBe(true);
    }

    for (const deck of decks) {
      expect(deck.steps).toHaveLength(9);
      expect(deck.steps[7].id).toBe('minigames');
      expect(deck.steps[7].minigameLink).toContain(`pack=${deck.id}`);
    }
  });

  it('runs all 4 MinigameGameplayLab loops (Free, 3-Pass, Chaotic Drift Pursuit, Syzygy Pulse Gate)', () => {
    const lab = new MinigameGameplayLab();
    expect(lab.getMode()).toBe('free');
    expect(lab.isActive()).toBe(false);

    // 1. 3-Pass Optical Lock completes after 3 hold cycles
    lab.startMode('three_pass');
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < 12; i++) lab.tick(0.95, 0.08);
    }
    expect(lab.getSnapshot().completed).toBe(true);
    expect(lab.getSnapshot().grade).toBe('S');

    // 2. Chaotic Drift Pursuit integrates stability to 100% and computes live velocity
    lab.startMode('drift_pursuit');
    const [da0, db0] = lab.mapDialInputs(0.5, 0.5);
    lab.tick(0.92, 0.5);
    const [da1, db1] = lab.mapDialInputs(0.5, 0.5);
    expect(da0 !== da1 || db0 !== db1).toBe(true);
    expect(lab.getSnapshot().driftSpeed01).toBeGreaterThan(0);
    for (let i = 0; i < 35; i++) lab.tick(0.95, 0.12);
    expect(lab.getSnapshot().completed).toBe(true);

    // 3. Syzygy Pulse Gate opens capture window and scores 4 captures
    lab.startMode('pulse_rhythm');
    for (let c = 0; c < 4; c++) {
      // Advance into golden window (0.78..0.96 of 2.4s period -> ~2.09s)
      while (!lab.getSnapshot().pulseWindowOpen) lab.tick(0.9, 0.06);
      const res = lab.triggerPulseCapture();
      expect(res === 'perfect' || res === 'good').toBe(true);
      // Roll over to next pulse cycle
      if (c < 3) {
        for (let k = 0; k < 10; k++) lab.tick(0.9, 0.06);
      }
    }
    // 4. Harmonic Cascade (5 overtones)
    expect(GAMEPLAY_MODES).toHaveLength(6);
    lab.startMode('harmonic_cascade');
    for (let step = 0; step < 5; step++) {
      for (let i = 0; i < 14; i++) lab.tick(0.95, 0.08);
    }
    expect(lab.getSnapshot().completed).toBe(true);
    expect(lab.getSnapshot().harmonicLocked).toBe(5);

    // 5. Anomaly Bleed Rush (Shift-5 surge + Counter-Pulse)
    lab.startMode('anomaly_bleed_rush');
    lab.tick(0.85, 0.5);
    const cp = lab.triggerPulseCapture();
    expect(cp === 'perfect' || cp === 'good').toBe(true);
    for (let i = 0; i < 45; i++) lab.tick(0.95, 0.12);
    expect(lab.getSnapshot().completed).toBe(true);
    lab.dispose();
  });

  it('cycles DreamGameplayPrototype modes cleanly without DOM errors', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    let warmth = 90;
    const proto = new DreamGameplayPrototype(host, {
      triggerPulse: () => undefined,
      setWarmth: (w) => { warmth = w; },
      getWarmth: () => warmth,
      setTimeScale: () => undefined,
    });
    expect(proto.getMode()).toBe('off');
    proto.setMode('attunement');
    expect(proto.getMode()).toBe('attunement');
    proto.setMode('chaotic_era');
    expect(proto.getMode()).toBe('chaotic_era');
    proto.setMode('robed_encounter');
    expect(proto.getMode()).toBe('robed_encounter');
    proto.setMode('choir_resonance');
    expect(proto.getMode()).toBe('choir_resonance');
    proto.setMode('off');
    proto.dispose();
    host.remove();
  });

  it('modulates live minigame state cleanly across all 4 LiveFeelMutator profiles', () => {
    expect(LIVE_FEEL_MUTATORS).toHaveLength(4);
    const base = {
      humanity: 82, fieldLook: 'observatory' as const, opticalFidelity: 0.72, chaosDrift: 18,
      shift: 2, targetScale: 'star_system' as const, anomalyRole: 'baseline' as const,
      fractalStage: 2, anomalyBleed: 0.2, maxHumanity: 90, wavelengthNm: 560,
      primarySiblingH: 68, overseerSuspicion: 0, prunedPersonas: 0, proofFragments: [],
    };
    expect(applyLiveFeelMutator(base, 'canonical')).toEqual(base);
    const prec = applyLiveFeelMutator(base, 'zeiss_precision');
    expect(prec.opticalFidelity).toBeGreaterThanOrEqual(0.98);
    expect(prec.chaosDrift).toBeLessThanOrEqual(4);
    const bleed = applyLiveFeelMutator(base, 'dream_bleed_s5', 1.2);
    expect(bleed.anomalyBleed).toBeGreaterThanOrEqual(0.9);
    expect(bleed.chaosDrift).toBeGreaterThanOrEqual(56);
    const syz = applyLiveFeelMutator(base, 'syzygy_hyper', 1.0);
    expect(syz.chaosDrift).toBeGreaterThan(25);
    expect(syz.wavelengthNm).toBeGreaterThan(440);
  });

  it('auditions interactive dialogue choices, density modes, sky hunt gameplay, and transition seams', () => {
    // 1. DialogueInteractiveLab
    const overlay = document.createElement('div');
    overlay.className = 'vs-stage-overlay';
    overlay.innerHTML = `
      <div class="vs-dialogue-ribbon">
        <div class="vs-dialogue-feed">
          <div class="vs-entry is-current"><div class="vs-entry-speaker">ACROSS THE TABLE</div><p>Good morning.</p></div>
        </div>
        <div class="vs-choices">
          <button class="vs-choice is-ask" type="button"><span>◇</span><span>Did it rain last night?</span></button>
          <button class="vs-choice is-prune" type="button"><span>✂</span><span>Hold to Prune</span></button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    let pruned = 0;
    let resetCount = 0;
    const dlg = new DialogueInteractiveLab(overlay, {
      getStageId: () => 'dialogue_dream',
      onTriggerPrune: () => { pruned += 1; },
      onResetRequested: () => { resetCount += 1; },
    });
    expect(dlg.getDensity()).toBe('standard');
    dlg.setDensity('editorial');
    expect(overlay.dataset.dialogueDensity).toBe('editorial');
    expect(dlg.cycleDensity()).toBe('compact');
    overlay.querySelector<HTMLElement>('.vs-choice.is-ask')!.click();
    expect(overlay.querySelectorAll('.vs-entry.is-audition').length).toBeGreaterThanOrEqual(1);
    dlg.resetExchange();
    expect(resetCount).toBe(1);
    expect(pruned).toBe(0);
    dlg.dispose();
    overlay.remove();

    // 2. SkyOpticsGameplayLab
    const host = document.createElement('div');
    document.body.appendChild(host);
    const skyLab = new SkyOpticsGameplayLab(host);
    expect(skyLab.isActive()).toBe(false);
    expect(skyLab.toggle()).toBe(true);
    skyLab.setWarmth(36);
    skyLab.setActive(false);
    expect(skyLab.isActive()).toBe(false);
    skyLab.dispose();
    expect(host.children).toHaveLength(0);

    // 3. StudioTransitionLab
    expect(STUDIO_TRANSITIONS).toHaveLength(6);
    const tLab = new StudioTransitionLab(host, {
      switchStage: () => undefined,
    });
    tLab.toggleMenu();
    expect(tLab.isMenuOpen()).toBe(true);
    tLab.closeMenu();
    expect(tLab.isMenuOpen()).toBe(false);
    tLab.dispose();
    host.remove();

    // 4. HybridVariantMixer
    let previewed = 0;
    const mixer = new HybridVariantMixer({
      getCurrentMix: () => ({ dreamBiomeVariant: 'ac', robedFiguresOn: true, warmthPct: 88 }),
      onPreviewLive: () => { previewed += 1; },
      onSavedToFeedback: () => undefined,
    });
    expect(mixer.isOpen()).toBe(false);
    mixer.show();
    expect(mixer.isOpen()).toBe(true);
    mixer.hide();
    expect(mixer.isOpen()).toBe(false);
    expect(previewed).toBe(0);
    mixer.dispose();

    // 5. ShiftWarmthArcModal
    expect(SHIFT_ARC_MILESTONES.map((m) => m.warmthPct)).toEqual([90, 72, 54, 36, 18]);
    let arcWarmth = 90;
    const arc = new ShiftWarmthArcModal({
      getWarmthPct: () => arcWarmth,
      onSetWarmthPct: (pct) => { arcWarmth = pct; },
    });
    expect(arc.isOpen()).toBe(false);
    arc.show();
    expect(arc.isOpen()).toBe(true);
    arc.hide();
    expect(arc.isOpen()).toBe(false);
    arc.dispose();

    // 6. DreamSequenceDirector & StudioAudioLab
    expect(DREAM_SEQUENCES).toHaveLength(10);
    const seqHost = document.createElement('div');
    document.body.appendChild(seqHost);
    const seqDir = new DreamSequenceDirector(seqHost, {
      onSetupScene: () => undefined,
      onSetPose: () => undefined,
      onSetWarmth: () => undefined,
      onSetMirrorPruned: () => undefined,
      onTriggerPulse: () => undefined,
      onLogFeedback: () => undefined,
      onStateChange: () => undefined,
    });
    expect(seqDir.isPlaying()).toBe(false);
    seqDir.toggleMenu();
    expect(seqDir.isMenuOpen()).toBe(true);
    seqDir.closeMenu();
    expect(seqDir.isMenuOpen()).toBe(false);
    seqDir.dispose();
    seqHost.remove();

    const audioLab = new StudioAudioLab({ getWarmthPct: () => 86 });
    expect(audioLab.isOpen()).toBe(false);
    audioLab.show();
    expect(audioLab.isOpen()).toBe(true);
    audioLab.setPreset('robed_vigil_choir');
    expect(audioLab.getPreset()).toBe('robed_vigil_choir');
    audioLab.setPreset('chrono_jade_horology');
    expect(audioLab.getPreset()).toBe('chrono_jade_horology');
    audioLab.setPreset('mirror_hall_bell_drone');
    expect(audioLab.getPreset()).toBe('mirror_hall_bell_drone');
    audioLab.setWarmthPct(36);
    audioLab.playCue('prune_dissolve');
    audioLab.playCue('choir_bell_ring');
    audioLab.playCue('cryo_seal_engage');
    audioLab.hide();
    audioLab.dispose();

    // 7. VariantCompareBar (Live A/B Duel)
    let duelCalls = 0;
    let savedWinners = 0;
    const duel = new VariantCompareBar({
      onApplyPackAspect: () => { duelCalls += 1; },
      getCurrentDeepLink: () => '?visualstudio=1&stage=dream_hub',
      onFeedbackSaved: () => { savedWinners += 1; },
    });
    expect(duel.isOpen()).toBe(false);
    duel.show('hybrid_0xa', 'veiled_vigil_robed', 'dream_hub');
    expect(duel.isOpen()).toBe(true);
    expect(duel.getSide()).toBe('a');
    duel.flip();
    expect(duel.getSide()).toBe('b');
    expect(duelCalls).toBeGreaterThanOrEqual(2);
    document.querySelector<HTMLButtonElement>('[data-vc-win="b"]')?.click();
    expect(savedWinners).toBe(1);
    expect(countDirectorFeedback().freeform).toBeGreaterThanOrEqual(1);
    duel.hide();
    expect(duel.isOpen()).toBe(false);
    duel.dispose();

    // 8. CryoDriftLab (Playable 5-Year Cryo Hibernation Coda)
    const cryoHost = document.createElement('div');
    document.body.appendChild(cryoHost);
    const cryo = new CryoDriftLab(cryoHost);
    expect(cryo.isActive()).toBe(false);
    expect(cryo.toggle()).toBe(true);
    cryo.setWarmthPct(54);
    cryo.setActive(false);
    expect(cryo.isActive()).toBe(false);
    cryo.dispose();
    cryoHost.remove();

    // 9. StudioQuickFinder (⌘K Spotlight Explorer)
    let jumped = 0;
    const finder = new StudioQuickFinder({
      onJumpVariant: () => { jumped += 1; },
      onApplyFilter: () => undefined,
      onApplyAtmosphere: () => undefined,
      onApplyLens: () => undefined,
      onApplyThemePack: () => undefined,
      onPlaySequence: () => undefined,
      onPlayTransition: () => undefined,
      onApplyRecipe: () => undefined,
    });
    expect(finder.isOpen()).toBe(false);
    finder.show();
    expect(finder.isOpen()).toBe(true);
    finder.hide();
    expect(finder.isOpen()).toBe(false);
    expect(jumped).toBe(0);
    finder.dispose();
  });
});
