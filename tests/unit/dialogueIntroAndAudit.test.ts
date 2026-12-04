import fs from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import charactersData from '../../src/content/characters.json';
import dreamWorldData from '../../src/content/dream_world.json';
import uiCopyData from '../../src/content/ui_copy.json';
import { DialogueRunner, type DialogueSnapshot } from '../../src/engine/DialogueRunner';
import { StateStore } from '../../src/engine/StateStore';
import {
  DialogueFeedView,
  filterVisibleDialogueEntries,
  formatInlineHighlights,
  renderChoicePlatesHtml,
  stripInlineHighlights,
} from '../../src/ui/views/DialogueFeedView';

describe('DialogueRunner intro knots, tags, and Shift-1 soft Dream audit', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('runs interactive intro_prologue_assistant with phantom_upload_witness, calibration wave, Q&A hubs, and psyche whispers', () => {
    const store = new StateStore();
    const runner = new DialogueRunner(store, () => {});

    let snap = runner.startKnot('intro_prologue_assistant');
    expect(snap.entries.length).toBeGreaterThanOrEqual(2);
    expect(snap.entries.some((e) => e.visualCue === 'prologue_assistant')).toBe(true);

    let choiceTurns = 0;
    let askTurns = 0;
    const allSpeakers = new Set<string>(snap.entries.map((e) => e.speaker));
    const seenWeights = new Set<string>();
    const seenHWaves = new Set<string>();
    const seenTableaus = new Set<string>();

    const collectMeta = (entries: typeof snap.entries) => {
      for (const e of entries) {
        allSpeakers.add(e.speaker);
        if (e.hWaveCue) seenHWaves.add(e.hWaveCue);
        if (e.tableauCue) seenTableaus.add(e.tableauCue);
      }
    };
    collectMeta(snap.entries);

    const allTexts: string[] = snap.entries.map((e) => e.text);
    while (!snap.ended && snap.choices.length > 0 && choiceTurns < 24) {
      choiceTurns++;
      for (const ch of snap.choices) {
        if (ch.weight) seenWeights.add(ch.weight);
      }
      const ask =
        askTurns < 3 && (choiceTurns === 2 || choiceTurns === 4 || choiceTurns === 6)
          ? snap.choices.find((c) => c.kind === 'ask')
          : undefined;
      if (ask) askTurns++;
      const pick =
        ask ??
        snap.choices.find((c) => c.kind !== 'ask') ??
        snap.choices[0];
      snap = runner.choose(pick.index);
      collectMeta(snap.lastAddedEntries);
      allTexts.push(...snap.lastAddedEntries.map((e) => e.text));
    }

    expect(snap.ended).toBe(true);
    expect(choiceTurns).toBeGreaterThanOrEqual(5);
    expect(askTurns).toBeGreaterThanOrEqual(2);
    expect(allSpeakers.has('phantom_upload_witness')).toBe(true);
    expect(allSpeakers.has('psyche_warmth')).toBe(true);
    expect(allSpeakers.has('psyche_clinical')).toBe(true);
    expect(seenWeights.has('explore')).toBe(true);
    expect(seenWeights.has('consequential')).toBe(true);
    expect(seenHWaves.has('hold_100')).toBe(true);
    expect(seenHWaves.has('sweep')).toBe(true);
    expect(seenHWaves.has('settle_90')).toBe(true);
    expect(seenHWaves.has('settle_70')).toBe(false);
    expect(allTexts.join(' ').toLowerCase()).not.toContain('warmth check');
    expect(allTexts.join(' ').toLowerCase()).not.toContain('settling you at seventy');
    expect(seenTableaus.has('base')).toBe(true);
    const allowedDeskPostures = new Set(['base', 'lean', 'cup', 'listen']);
    expect([...seenTableaus].every((t) => allowedDeskPostures.has(t))).toBe(true);
    expect(seenTableaus.has('beat2')).toBe(false);
    expect(seenTableaus.has('beat3_strained')).toBe(false);
    expect(seenTableaus.has('beat3_warm')).toBe(false);
    store.dispose();
  });

  it('drives all 5 # anim: phases on intro_overseer_wakeup including optional Q&A hub', () => {
    const store = new StateStore();
    const cues: string[] = [];
    const runner = new DialogueRunner(store, (cue) => cues.push(cue));

    let snap = runner.startKnot('intro_overseer_wakeup');
    const seenAnims = new Set<string>();
    const seenKinds = new Set<string>();
    const collect = () => {
      for (const e of snap.entries) {
        if (e.animCue) seenAnims.add(e.animCue);
      }
      for (const ch of snap.choices) {
        if (ch.kind) seenKinds.add(ch.kind);
      }
    };

    collect();
    let turns = 0;
    let askTurns = 0;
    while (!snap.ended && snap.choices.length > 0 && turns < 24) {
      turns++;
      // Exercise multiple optional Q&A questions, then advance via reply/action
      const ask =
        askTurns < 2 && (turns === 1 || turns === 3)
          ? snap.choices.find((c) => c.kind === 'ask')
          : undefined;
      if (ask) askTurns++;
      const adv =
        ask ??
        snap.choices.find((c) => c.kind !== 'ask') ??
        snap.choices[0];
      snap = runner.choose(adv.index);
      collect();
    }

    expect(snap.ended).toBe(true);
    expect(turns).toBeGreaterThanOrEqual(5);
    expect(askTurns).toBeGreaterThanOrEqual(2);
    expect(cues).toContain('overseer_chime');
    expect(seenKinds.has('ask')).toBe(true);
    expect(seenKinds.has('action')).toBe(true);
    expect([...seenAnims]).toEqual(
      expect.arrayContaining([
        'anim_transfer',
        'anim_epochs',
        'anim_shell',
        'anim_blind_clock',
        'anim_aperture',
      ])
    );
    store.dispose();
  });

  it('runs intro_sibling_first_call, intro_sibling_second_call (no Archive Bleed), and shift1_optional_scan_echo cleanly', () => {
    const store = new StateStore();
    const runner = new DialogueRunner(store, () => {});

    // Retired active Archive Bleed knots must be completely absent
    expect(runner.hasKnot('intro_post_target2_overseer')).toBe(false);
    expect(runner.hasKnot('sibling_topic_archive')).toBe(false);

    let sib = runner.startKnot('intro_sibling_first_call');
    let sibTurns = 0;
    while (!sib.ended && sib.choices.length > 0 && sibTurns < 12) {
      sibTurns++;
      const adv =
        (sibTurns === 2 ? sib.choices.find((c) => c.kind === 'ask') : undefined) ??
        sib.choices.find((c) => c.weight === 'consequential') ??
        sib.choices[0];
      sib = runner.choose(adv.index);
    }
    expect(sib.ended).toBe(true);
    expect(sibTurns).toBeGreaterThanOrEqual(3);
    expect(store.getState().codexUnlocks).toContain('sibling_1420_contact');
    expect(sib.entries.some((e) => e.speaker === 'psyche_warmth')).toBe(true);

    // Path A: intro_sibling_second_call -> Q&A hub -> optional Carina Rift Nursery detour
    let call2 = runner.startKnot('intro_sibling_second_call');
    expect(call2.entries.every((e) => e.speaker === 'sibling_primary')).toBe(true);
    expect(call2.entries.some((e) => e.speaker === 'archive_echo')).toBe(false);
    expect(call2.entries.some((e) => e.speaker === 'overseer')).toBe(false);
    expect(store.getState().codexUnlocks).toContain('intro_anomaly_glimpse');
    expect(store.getState().codexUnlocks).not.toContain('archive_1406_echo');

    // Reply to J1419-A corroboration -> enters sleep explanation & Q&A hub
    call2 = runner.choose(call2.choices[0].index);
    expect(store.getState().storyFlags.shift1_sleep_explained).toBe(true);
    expect(call2.choices.some((c) => c.kind === 'ask')).toBe(true);

    // Explore all 3 ◇ ASK questions (dreams, caretaker, probe net)
    let asksDone = 0;
    while (asksDone < 3) {
      const ask = call2.choices.find((c) => c.kind === 'ask');
      if (!ask) break;
      call2 = runner.choose(ask.index);
      asksDone++;
      expect(call2.ended).toBe(false);
    }
    expect(asksDone).toBe(3);

    // Pick Carina dust-control detour
    const carinaChoice = call2.choices.find((c) => c.text.toLowerCase().includes('dust'))!;
    call2 = runner.choose(carinaChoice.index);
    expect(call2.ended).toBe(true);
    expect(
      call2.lastAddedEntries.some((e) => e.text.includes('[[target:carina_rift_nebula::Carina Rift Nursery]]'))
    ).toBe(true);

    // Path B: intro_sibling_second_call -> direct sleep handoff choice
    let call2Sleep = runner.startKnot('intro_sibling_second_call');
    call2Sleep = runner.choose(call2Sleep.choices[0].index);
    const directSleepChoice = call2Sleep.choices.find((c) => c.kind === 'action')!;
    call2Sleep = runner.choose(directSleepChoice.index);
    expect(call2Sleep.ended).toBe(true);
    expect(store.getState().storyFlags.shift1_sleep_explained).toBe(true);

    // Post-Carina wrap-up sets shift1_sleep_explained and offers direct sleep action
    let optEcho = runner.startKnot('shift1_optional_scan_echo');
    expect(optEcho.choices.some((c) => c.kind === 'action')).toBe(true);
    const optSleep = optEcho.choices.find((c) => c.kind === 'action')!;
    optEcho = runner.choose(optSleep.index);
    expect(optEcho.ended).toBe(true);
    expect(store.getState().storyFlags.shift1_sleep_explained).toBe(true);

    // Shift 2+ sibling_comms_hub & sibling_topic_checkin avoid banned mechanic-naming across warmth/erosion states
    store.patch({ shift: 2, humanity: 90, primarySiblingH: 38 });
    let hub = runner.startKnot('sibling_comms_hub');
    const hubTexts = hub.entries.map((e) => e.text);
    const checkinAsk = hub.choices.find((c) => c.text.toLowerCase().includes('holding up'))!;
    hub = runner.choose(checkinAsk.index);
    hubTexts.push(...hub.lastAddedEntries.map((e) => e.text));
    const joinedHub = hubTexts.join(' ').toLowerCase();
    for (const banned of [
      'you still sound warm',
      'compressed two caches',
      'four subjective months',
      'cleared the infrared feed',
      'optical noise',
      'drift meter',
      'buffer',
    ]) {
      expect(joinedHub).not.toContain(banned);
    }

    store.dispose();
  });

  it('runs Shift 1 Spouse (4 beats, # return_cloud:1, seated poses) and Younger Self (4 beats, # return_cloud:1, mirror poses)', () => {
    const store = new StateStore();
    store.patch({ shift: 1, humanity: 90, maxHumanity: 90 });
    const runner = new DialogueRunner(store, () => {});
    const rawInk = fs.readFileSync(path.resolve(process.cwd(), 'src/content/dialogue/spike_shift1.ink'), 'utf8');

    // 1. Shift 1 Spouse (Sunday Kitchen)
    let spouseSnap = runner.startKnot('dream_shift1_audit');
    const spouseTableaus = new Set<string>();
    const collectTableaus = (entries: typeof spouseSnap.entries, set: Set<string>) => {
      for (const e of entries) {
        if (e.tableauCue) set.add(e.tableauCue);
      }
    };
    collectTableaus(spouseSnap.entries, spouseTableaus);

    let spouseTurns = 0;
    let spouseAsks = 0;
    while (!spouseSnap.ended && spouseSnap.choices.length > 0 && spouseTurns < 16) {
      spouseTurns++;
      const ask =
        spouseAsks < 2
          ? spouseSnap.choices.find((c) => c.kind === 'ask')
          : undefined;
      if (ask) spouseAsks++;
      const pick = ask ?? spouseSnap.choices.find((c) => c.kind !== 'ask') ?? spouseSnap.choices[0];
      spouseSnap = runner.choose(pick.index);
      collectTableaus(spouseSnap.lastAddedEntries, spouseTableaus);
    }

    expect(spouseSnap.ended).toBe(true);
    expect(spouseSnap.autoInterruptKnot).toBeUndefined();
    expect(spouseTurns).toBeGreaterThanOrEqual(4);
    expect(spouseAsks).toBeGreaterThanOrEqual(1);
    const allowedSpousePoses = new Set(['base', 'lean', 'mug', 'window']);
    expect([...spouseTableaus].length).toBeGreaterThan(0);
    expect([...spouseTableaus].every((t) => allowedSpousePoses.has(t))).toBe(true);
    expect(rawInk).toContain('# id:dream_s1_close_2');
    expect(rawInk).toMatch(/# return_cloud:1 # id:dream_s1_close_2/);
    if ('returnCloud' in spouseSnap) {
      expect((spouseSnap as { returnCloud?: boolean }).returnCloud).toBe(true);
    }

    // Shift 2+ Spouse escalates into dream_turn_2/3 and auto_interrupts into overseer_interrogation
    store.patch({ shift: 2, humanity: 90, maxHumanity: 90 });
    let s2Spouse = runner.startKnot('dream_shift1_audit');
    for (let i = 0; i < 4 && !s2Spouse.ended && s2Spouse.choices.length > 0; i++) {
      const pick = s2Spouse.choices.find((c) => c.kind !== 'ask') ?? s2Spouse.choices[0];
      s2Spouse = runner.choose(pick.index);
    }
    expect(s2Spouse.ended).toBe(true);
    expect(s2Spouse.autoInterruptKnot).toBe('overseer_interrogation');

    // 2. Shift 1 Younger Self (Steamed Bathroom Mirror)
    store.patch({ shift: 1, humanity: 90, maxHumanity: 90 });
    let ysSnap = runner.startKnot('dream_shift1_younger_self');
    expect(ysSnap.entries.some((e) => e.visualCue === 'dream_younger_self')).toBe(true);
    expect(ysSnap.entries.some((e) => e.speaker === 'phantom_younger_self')).toBe(true);
    const ysTableaus = new Set<string>();
    collectTableaus(ysSnap.entries, ysTableaus);

    let ysTurns = 0;
    let ysAsks = 0;
    while (!ysSnap.ended && ysSnap.choices.length > 0 && ysTurns < 16) {
      ysTurns++;
      const ask =
        ysAsks < 2
          ? ysSnap.choices.find((c) => c.kind === 'ask')
          : undefined;
      if (ask) ysAsks++;
      const pick = ask ?? ysSnap.choices.find((c) => c.kind !== 'ask') ?? ysSnap.choices[0];
      ysSnap = runner.choose(pick.index);
      collectTableaus(ysSnap.lastAddedEntries, ysTableaus);
    }

    expect(ysSnap.ended).toBe(true);
    expect(ysSnap.autoInterruptKnot).toBeUndefined();
    expect(ysTurns).toBeGreaterThanOrEqual(4);
    expect(ysAsks).toBeGreaterThanOrEqual(1);
    const allowedYsPoses = new Set(['base', 'wipe', 'sink', 'watch']);
    expect([...ysTableaus].length).toBeGreaterThan(0);
    expect([...ysTableaus].every((t) => allowedYsPoses.has(t))).toBe(true);
    expect(rawInk).toMatch(/# return_cloud:1 # id:dream_ys_close_2/);
    if ('returnCloud' in ysSnap) {
      expect((ysSnap as { returnCloud?: boolean }).returnCloud).toBe(true);
    }

    store.dispose();
  });

  it('enforces One-Way Memory Defense on Shift 1 Wake Threshold (no upward unseal, no resume_dream) and Shift 2+ Audit', () => {
    const store = new StateStore();
    store.patch({ shift: 1, humanity: 90, maxHumanity: 90 });
    const runner = new DialogueRunner(store, () => {});

    // Shift 1 Wake Threshold Audit: no repeated starfield-blindness in opening, no upward unseal choice
    const s1Audit = runner.startKnot('overseer_interrogation');
    const openingText = s1Audit.entries.map((e) => e.text).join(' ').toLowerCase();
    expect(openingText).not.toContain('cannot see your starfield');
    expect(openingText).not.toContain('telemetry');
    expect(s1Audit.choices.length).toBe(4);
    for (const choice of s1Audit.choices) {
      expect(choice.text.toLowerCase()).not.toContain('unseal');
      expect(choice.text.toLowerCase()).not.toContain('wider');
      expect(choice.text).not.toMatch(/\d+%/);
    }
    expect(s1Audit.choices.filter((c) => c.kind === 'ask' && c.weight === 'explore').length).toBe(2);
    expect(s1Audit.choices.some((c) => c.kind === 'reply' && c.weight === 'consequential')).toBe(true);
    expect(s1Audit.choices.some((c) => c.kind === 'prune' && c.weight === 'permanent')).toBe(true);

    // Path A: Hold both rooms intact -> guides awake (no resume_dream)
    const maxBeforeHold = store.getState().maxHumanity;
    const s1Hold = s1Audit.choices.find((c) => c.kind === 'reply')!;
    const s1HeldSnap = runner.choose(s1Hold.index);
    expect(s1HeldSnap.ended).toBe(true);
    expect(s1HeldSnap.resumeDreamKnot).toBeUndefined();
    expect(store.getState().maxHumanity).toBe(maxBeforeHold);
    expect(store.getState().lastAuditOutcome).toBe('held');

    // Path B: First One-Way Prune -> permanently lowers humanity & maxHumanity, guides awake (no resume_dream)
    const s1AuditB = runner.startKnot('overseer_interrogation');
    const maxBeforeS1Prune = store.getState().maxHumanity;
    const hBeforeS1Prune = store.getState().humanity;
    const s1Prune = s1AuditB.choices.find((c) => c.kind === 'prune')!;
    const s1PrunedSnap = runner.choose(s1Prune.index);
    expect(s1PrunedSnap.ended).toBe(true);
    expect(s1PrunedSnap.resumeDreamKnot).toBeUndefined();
    expect(store.getState().humanity).toBeLessThan(hBeforeS1Prune);
    expect(store.getState().maxHumanity).toBeLessThan(maxBeforeS1Prune);
    expect(store.getState().lastAuditOutcome).toBe('pruned');

    // Shift 2+: full Overseer interrogation reaches 2-way one-way decision (Prune vs Hold, zero unseal)
    store.patch({ shift: 2, humanity: 90, maxHumanity: 90 });
    const s2Audit = runner.startKnot('overseer_interrogation');
    expect(s2Audit.choices.length).toBeGreaterThanOrEqual(1);
    const s2Follow = runner.choose(s2Audit.choices[0].index);
    expect(s2Follow.choices.length).toBeGreaterThanOrEqual(2);
    const s2Decision = runner.choose(s2Follow.choices[0].index);
    expect(s2Decision.choices.length).toBe(2);
    for (const ch of s2Decision.choices) {
      expect(ch.text.toLowerCase()).not.toContain('unseal');
    }

    const pruneChoice = s2Decision.choices.find((c) => c.kind === 'prune');
    expect(pruneChoice).toBeDefined();
    expect(pruneChoice?.weight).toBe('permanent');
    expect(pruneChoice?.costHint).toBeTruthy();

    const platesHtml = renderChoicePlatesHtml(s2Decision.choices);
    expect(platesHtml).toContain('is-tier-permanent');
    expect(platesHtml).toContain('is-tier-consequential');
    expect(platesHtml).not.toContain('choice-affinity-dot');

    const maxBeforePrune = store.getState().maxHumanity;
    const afterPruneSnap = runner.choose(pruneChoice!.index);
    expect(afterPruneSnap.resumeDreamKnot).toBe('dream_partner_aftermath');
    expect(store.getState().maxHumanity).toBeLessThan(maxBeforePrune);
    expect(store.getState().lastAuditOutcome).toBe('pruned');

    // Verify ui_copy.json & dream_world.json copy contracts
    expect((uiCopyData.statusAlerts as Record<string, unknown>).unseal).toBeUndefined();
    expect((uiCopyData.statusAlerts as Record<string, unknown>).petitionDenied).toBeUndefined();
    expect(dreamWorldData.uiCopy).toMatchObject({
      wakeThresholdLabel: 'WAKE THRESHOLD · RETURN TO SKY',
      wakeThresholdCue: 'STEP THROUGH TO WAKE',
      roomVisitedTag: 'VISITED',
      returnCloudCta: 'Step back into the mist',
    });

    store.dispose();
  });

  it('safely formats and strips inline [[warm:...]], [[cold:...]], and [[target:...]] highlights without XSS', () => {
    const raw =
      'Remember [[warm:your laugh]] vs [[cold:<b>archive</b> zero]] toward [[target:cluster_j1419_a::Cluster <script>J1419-A]].';
    const html = formatInlineHighlights(raw);
    expect(html).toContain('<span class="hl-warm">your laugh</span>');
    expect(html).toContain('<span class="hl-cold">&lt;b&gt;archive&lt;/b&gt; zero</span>');
    expect(html).toContain('class="dialogue-target-link"');
    expect(html).toContain('data-target-link="cluster_j1419_a"');
    expect(html).toContain('Cluster &lt;script&gt;J1419-A');
    expect(html).not.toContain('<script>');
    expect(stripInlineHighlights(raw)).toBe(
      'Remember your laugh vs <b>archive</b> zero toward Cluster <script>J1419-A.'
    );
  });
});

describe('DialogueFeedView auto-scroll behavior', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('updates choices before scrolling to the latest entry and settles remaining offset', () => {
    vi.useFakeTimers();
    localStorage.clear();
    const store = new StateStore();
    const audioStub = { playHoverTick: vi.fn(), playCue: vi.fn() } as never;
    const voiceStub = { speakQueue: vi.fn(), speakSingle: vi.fn(), stop: vi.fn() } as never;
    const telemetryStub = { record: vi.fn() } as never;

    const root = document.createElement('div');
    root.innerHTML = '<div id="dream-scroll"></div><div id="dream-choices"></div>';
    const scrollEl = root.querySelector<HTMLElement>('#dream-scroll')!;
    const choicesEl = root.querySelector<HTMLElement>('#dream-choices')!;

    Object.defineProperty(scrollEl, 'scrollHeight', { value: 920, configurable: true });
    Object.defineProperty(scrollEl, 'clientHeight', { value: 320, configurable: true });

    let choicesCountAtScrollCall = -1;
    let firstCall = true;
    const scrollSpy = vi.fn((opts?: ScrollToOptions | number) => {
      choicesCountAtScrollCall = choicesEl.querySelectorAll('.choice-line').length;
      if (typeof opts === 'object' && opts !== null && typeof opts.top === 'number') {
        // Simulate first-frame flex clamp stopping early before settle re-pins
        scrollEl.scrollTop = firstCall ? Math.round(opts.top * 0.45) : opts.top;
        firstCall = false;
      }
    });
    scrollEl.scrollTo = scrollSpy as unknown as HTMLElement['scrollTo'];

    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      return window.setTimeout(() => cb(16), 16);
    });
    vi.stubGlobal('cancelAnimationFrame', (id: number) => window.clearTimeout(id));

    const feed = new DialogueFeedView(root, store, audioStub, voiceStub, telemetryStub);
    const snap: DialogueSnapshot = {
      knot: 'dream_shift1_audit',
      entries: [
        { speaker: 'phantom_spouse', text: 'First line.', lineId: 'l1' },
        { speaker: 'phantom_spouse', text: 'Latest line.', lineId: 'l2' },
      ],
      lastAddedEntries: [{ speaker: 'phantom_spouse', text: 'Latest line.', lineId: 'l2' }],
      choices: [
        { index: 0, text: 'Answer warmly', weight: 'consequential' },
        { index: 1, text: 'Stay quiet', weight: 'consequential' },
      ],
      ended: false,
    };

    // deferScroll: true must not trigger scroll until scrollToLatest runs
    feed.renderEntriesOnly(scrollEl, snap.entries, { deferScroll: true });
    expect(scrollSpy).not.toHaveBeenCalled();

    feed.renderInto('#dream-scroll', '#dream-choices', snap, { onChoose: vi.fn() });
    // Before rAF fires, choices are already rendered
    expect(choicesEl.querySelectorAll('.choice-line').length).toBe(2);

    vi.advanceTimersByTime(16);
    expect(scrollSpy).toHaveBeenCalledWith({ top: 920, behavior: 'auto' });
    expect(choicesCountAtScrollCall).toBe(2);

    // Advance past second rAF + 180ms settle timeout: remaining gap is pinned cleanly to bottom
    vi.advanceTimersByTime(200);
    expect(scrollEl.scrollTop).toBe(920);

    store.dispose();
  });

  it('hides internal Psyche inclinations, color-codes RPG choices (? vs forward vs prune), and unlocks choices via unified click-to-advance', () => {
    localStorage.clear();
    const store = new StateStore();
    const audioStub = { playHoverTick: vi.fn(), playCue: vi.fn() } as never;
    const voiceStub = { speakQueue: vi.fn(), speakSingle: vi.fn(), stop: vi.fn() } as never;
    const telemetryStub = { record: vi.fn() } as never;

    const root = document.createElement('div');
    root.innerHTML = '<div id="comms-scroll"></div><div id="comms-choices"></div>';
    const scrollEl = root.querySelector<HTMLElement>('#comms-scroll')!;
    const choicesEl = root.querySelector<HTMLElement>('#comms-choices')!;

    const rawEntries = [
      { speaker: 'psyche_warmth', text: 'Internal whisper should stay hidden.' },
      { speaker: 'sibling_primary', text: 'First spoken line.', lineId: 's1' },
      { speaker: 'sibling_primary', text: 'Second spoken line.', lineId: 's2' },
    ];
    expect(filterVisibleDialogueEntries(rawEntries).length).toBe(2);

    const feed = new DialogueFeedView(root, store, audioStub, voiceStub, telemetryStub);
    const snap: DialogueSnapshot = {
      knot: 'intro_sibling_first_call',
      entries: rawEntries,
      lastAddedEntries: rawEntries,
      choices: [
        { index: 0, text: 'Ask about the Overseer?', kind: 'ask', weight: 'explore' },
        { index: 1, text: 'Move conversation forward', kind: 'reply', weight: 'explore' },
        { index: 2, text: 'Permanent cut', kind: 'prune', weight: 'permanent' },
      ],
      ended: false,
    };

    feed.renderInto('#comms-scroll', '#comms-choices', snap, { onChoose: vi.fn() });

    // Zero internal Psyche entries rendered
    expect(scrollEl.querySelectorAll('.role-psyche').length).toBe(0);
    expect(scrollEl.querySelectorAll('.dialogue-entry').length).toBe(2);

    // Classic RPG choice color-coding: ? ask vs forward reply vs permanent prune
    const askBtn = choicesEl.querySelector<HTMLButtonElement>('[data-choice-index="0"]')!;
    const forwardBtn = choicesEl.querySelector<HTMLButtonElement>('[data-choice-index="1"]')!;
    const pruneBtn = choicesEl.querySelector<HTMLButtonElement>('[data-choice-index="2"]')!;
    expect(askBtn.classList.contains('is-tier-ask')).toBe(true);
    expect(askBtn.querySelector('.choice-num')?.textContent).toBe('?');
    expect(forwardBtn.classList.contains('is-tier-consequential')).toBe(true);
    expect(pruneBtn.classList.contains('is-tier-permanent')).toBe(true);
    expect(pruneBtn.querySelector('.choice-num')?.textContent).toBe('✕');

    // Unified click-to-advance: 2 lines -> 1st line live, 2nd pending, Continue bar visible
    expect(feed.isRevealing()).toBe(true);
    expect(choicesEl.classList.contains('is-awaiting-reveal')).toBe(true);
    const continueBtn = choicesEl.querySelector<HTMLButtonElement>('.dialogue-reveal-cue');
    expect(continueBtn).not.toBeNull();

    // One click on Continue reveals the 2nd line and unlocks all choices immediately (no timer wait)
    continueBtn!.click();
    expect(feed.isRevealing()).toBe(false);
    expect(choicesEl.classList.contains('is-awaiting-reveal')).toBe(false);
    expect(scrollEl.querySelectorAll('.is-reveal-pending').length).toBe(0);

    // Register check for the 3 new Intake Assistant sitting pose tableaus
    const intakeTableaus = charactersData.characters.phantom_upload_witness.tableaus as Record<string, unknown>;
    expect(intakeTableaus.lean).toBeDefined();
    expect(intakeTableaus.cup).toBeDefined();
    expect(intakeTableaus.listen).toBeDefined();

    store.dispose();
  });
});
