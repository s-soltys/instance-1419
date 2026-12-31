import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import charactersData from '../../src/content/characters.json';
import pronunciationData from '../../src/content/pronunciation.json';
import voiceProfilesData from '../../src/content/voice_profiles.json';
import voiceScriptData from '../../src/content/dialogue/compiled/voice_script.json';
import { createInitialState } from '../../src/engine/StateStore';
import { TelemetryLogger } from '../../src/engine/TelemetryLogger';
import { EndingView } from '../../src/ui/views/EndingView';
import {
  analyzePunctuationAlignment,
  computeWer,
  CUTOFF_DANGLING_WORDS,
  endsWithCutoffDash,
  normalizeWordsForWer,
} from '../../scripts/voice-qa-rules.mjs';

const ROOT = path.resolve(process.cwd());

describe('Harness 4.0 Contracts (H0-04)', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('enforces 1:1 [RELATION:*] key parity between characters.json and pronunciation.json', () => {
    const charRelations = new Set<string>();
    const charMap = charactersData.characters as Record<string, { displayName?: string }>;
    for (const charDef of Object.values(charMap)) {
      const match = charDef.displayName?.match(/^\[RELATION:([A-Z0-9_]+)\]$/);
      if (match) {
        charRelations.add(match[1]);
      }
    }

    const pronRelations = pronunciationData.relations as Record<
      string,
      { possessive?: string; noun?: string }
    >;
    const pronKeys = new Set(Object.keys(pronRelations));

    expect([...charRelations].sort()).toEqual([...pronKeys].sort());
    for (const key of pronKeys) {
      const entry = pronRelations[key];
      expect(entry.possessive?.trim().length, `Missing possessive for ${key}`).toBeGreaterThan(0);
      expect(entry.noun?.trim().length, `Missing noun for ${key}`).toBeGreaterThan(0);
    }
  });

  it('produces schemaVersion 2 TelemetryLogger summaries with v1 fields + v2 playtest metrics', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-30T00:00:00Z'));

    const initial = createInitialState(1419);
    const logger = new TelemetryLogger(initial);

    vi.advanceTimersByTime(12_500);
    const midWarm = {
      ...initial,
      humanity: 82,
    };
    logger.record('dialogue_choice', midWarm, { knot: 'intro_overseer_wakeup', choiceIndex: 0 });

    vi.advanceTimersByTime(5_000);
    const lowShift1 = {
      ...midWarm,
      humanity: 58,
      prunedPersonas: ['phantom_spouse'],
      decodedMinigameTargets: ['sol_centauri_bearing', 'carina_rift_nebula'],
    };
    logger.record('dialogue_choice', lowShift1, { knot: 'dream_shift1_audit', choiceIndex: 1 });

    // Advance to Shift 2 and spend 4s active there
    const shift2State = {
      ...lowShift1,
      shift: 2,
      humanity: 61,
      endingId: 'ending_sweet_spot' as const,
    };
    logger.observeMode(shift2State);

    vi.advanceTimersByTime(4_000);
    const summary = logger.exportSummary(shift2State) as Record<string, unknown>;

    // v1 compatibility fields
    expect(summary.schemaVersion).toBe(2);
    expect(typeof summary.startedAt).toBe('string');
    expect(typeof summary.exportedAt).toBe('string');
    expect(summary.elapsedSec).toBe(21.5);
    expect(typeof summary.eventCount).toBe('number');
    expect(summary.minigamesCompletedCount).toBe(0);
    expect(summary.finalStateSnapshot).toMatchObject({
      shift: 2,
      humanity: 61,
      decodedCount: 2,
      prunedPersonas: ['phantom_spouse'],
    });
    expect(Array.isArray(summary.events)).toBe(true);

    // v2 new fields
    expect(summary.endingId).toBe('ending_sweet_spot');
    expect(summary.shiftDurationsSec).toEqual({
      '1': 17.5,
      '2': 4,
    });
    expect(summary.requiredScansCount).toBe(1);
    expect(summary.optionalScansCount).toBe(1);
    expect(summary.prunedCount).toBe(1);
    expect(summary.dialogueChoiceCount).toBe(2);
    expect(summary.humanityTrajectory).toEqual({
      min: 58,
      max: 90,
      final: 61,
    });
  });

  it('renders EndingView playtest telemetry export button only when callback is provided', () => {
    const container = document.createElement('div');
    const audioStub = { playCue: vi.fn() } as never;
    const onExport = vi.fn();

    const viewWithExport = new EndingView(container, audioStub, {
      onReturnToTitle: vi.fn(),
      onStartNewRun: vi.fn(),
      onExportPlaytestTelemetry: onExport,
    });
    viewWithExport.show(createInitialState(1419), 'ending_sweet_spot');

    const btn = container.querySelector<HTMLButtonElement>('#btn-ending-telemetry');
    expect(btn).not.toBeNull();
    expect(btn?.textContent).toContain('EXPORT PLAYTEST LOG (.JSON)');
    btn?.click();
    expect(onExport).toHaveBeenCalledTimes(1);

    const containerNoExport = document.createElement('div');
    const viewWithoutExport = new EndingView(containerNoExport, audioStub, {
      onReturnToTitle: vi.fn(),
      onStartNewRun: vi.fn(),
    });
    viewWithoutExport.show(createInitialState(1419), 'ending_cold_complete');
    expect(containerNoExport.querySelector('#btn-ending-telemetry')).toBeNull();
  });

  it('validates .agents/hooks.json schema and pre-tool-guard.mjs deny/ask/allow decisions', () => {
    const hooksJsonPath = path.join(ROOT, '.agents', 'hooks.json');
    const guardScriptPath = path.join(ROOT, 'scripts', 'hooks', 'pre-tool-guard.mjs');

    expect(fs.existsSync(hooksJsonPath), 'Missing .agents/hooks.json').toBe(true);
    expect(fs.existsSync(guardScriptPath), 'Missing scripts/hooks/pre-tool-guard.mjs').toBe(true);

    const hooksConfig = JSON.parse(fs.readFileSync(hooksJsonPath, 'utf8')) as Record<
      string,
      {
        SessionStart?: Array<{ type: string; command: string }>;
        PreToolUse?: Array<{ matcher?: string; hooks?: Array<{ type: string; command: string }> }>;
        Stop?: Array<{ type: string; command: string }>;
      }
    >;

    const hookSet = hooksConfig['instance1419-factory'] ?? hooksConfig.hooks;
    expect(hookSet).toBeDefined();
    expect(Array.isArray(hookSet?.SessionStart)).toBe(true);
    expect(Array.isArray(hookSet?.PreToolUse)).toBe(true);
    expect(Array.isArray(hookSet?.Stop)).toBe(true);
    const preToolCmds = (hookSet?.PreToolUse ?? []).flatMap((g) =>
      (g.hooks ?? []).map((h) => h.command)
    );
    expect(preToolCmds.some((cmd) => cmd.includes('pre-tool-guard.mjs'))).toBe(true);

    const invokeGuard = (toolName: string, args: Record<string, unknown>) => {
      const payload = {
        hookEventName: 'PreToolUse',
        cwd: ROOT,
        toolCall: { id: 'toolu_test', name: toolName, args },
        stepIdx: 1,
      };
      const out = execFileSync(process.execPath, [guardScriptPath], {
        cwd: path.join(ROOT, '.agents'),
        input: JSON.stringify(payload),
        encoding: 'utf8',
      });
      return JSON.parse(out.trim()) as { decision: string; reason?: string };
    };

    const denyElectron = invokeGuard('edit_file', {
      Path: path.join(ROOT, 'package.json'),
      Target: '"devDependencies": {',
      Replacement: '"devDependencies": {\n    "electron": "^35.0.0",',
    });
    expect(denyElectron.decision).toBe('deny');

    const askVoices = invokeGuard('run_command', {
      CommandLine: 'npm run generate:voices -- --shift=2',
    });
    expect(askVoices.decision).toBe('ask');

    const allowFastVerify = invokeGuard('run_command', {
      CommandLine: 'npm run verify:fast',
    });
    expect(allowFastVerify.decision).toBe('allow');

    const allowNormalEdit = invokeGuard('edit_file', {
      Path: path.join(ROOT, 'src', 'ui', 'DevHarness.ts'),
      Target: 'foo',
      Replacement: 'bar',
    });
    expect(allowNormalEdit.decision).toBe('allow');
  });

  it('runs the same guards for Claude Code via .claude/settings.json and hookIO.mjs', () => {
    const settings = JSON.parse(fs.readFileSync(path.join(ROOT, '.claude', 'settings.json'), 'utf8')) as {
      hooks: Record<string, Array<{ matcher?: string; hooks: Array<{ command: string }> }>>;
    };
    const cmds = (event: string) => (settings.hooks[event] ?? []).flatMap((g) => g.hooks.map((h) => h.command));
    expect(cmds('SessionStart').some((c) => c.includes('session-start.mjs'))).toBe(true);
    expect(cmds('PreToolUse').some((c) => c.includes('pre-tool-guard.mjs'))).toBe(true);
    expect(cmds('Stop').some((c) => c.includes('stop-verify.mjs'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, '.claude', 'skills', 'flow-author', 'SKILL.md'))).toBe(true);

    const guard = path.join(ROOT, 'scripts', 'hooks', 'pre-tool-guard.mjs');
    const run = (tool_name: string, tool_input: Record<string, unknown>) =>
      execFileSync(process.execPath, [guard], {
        input: JSON.stringify({ hook_event_name: 'PreToolUse', cwd: ROOT, tool_name, tool_input }),
        encoding: 'utf8',
      }).trim();
    const decision = (out: string) =>
      out ? (JSON.parse(out) as { hookSpecificOutput: { permissionDecision: string } }).hookSpecificOutput.permissionDecision : 'allow';

    expect(decision(run('Bash', { command: 'npm run generate:voices -- --shift=2' }))).toBe('ask');
    expect(decision(run('Bash', { command: 'npm run verify:fast' }))).toBe('allow');
    expect(
      decision(run('Edit', { file_path: path.join(ROOT, 'package.json'), old_string: '{', new_string: '{ "electron": "^35.0.0",' }))
    ).toBe('deny');
    expect(decision(run('Write', { file_path: path.join(ROOT, 'src', 'x.ts'), content: 'export {}' }))).toBe('allow');
  });

  it('enforces >= 3 room-registered conversational postureVariants with on-disk WebPs for every dream_persona and shift_factory choreography', () => {
    const charMap = charactersData.characters as Record<
      string,
      {
        role?: string;
        postureVariants?: string[];
        tableaus?: Record<string, { label?: string; image?: string; faceAnchor?: number[] }>;
      }
    >;

    const dreamPersonas = Object.entries(charMap).filter(([, def]) => def.role === 'dream_persona');
    expect(dreamPersonas.length).toBeGreaterThanOrEqual(9);

    for (const [charId, def] of dreamPersonas) {
      const postures = def.postureVariants ?? [];
      expect(
        new Set(postures).size,
        `${charId} must define >= 3 unique room-registered postureVariants`
      ).toBeGreaterThanOrEqual(3);

      const tableaus = def.tableaus ?? {};
      expect(tableaus.base, `${charId} missing base tableau`).toBeDefined();

      for (const poseKey of postures) {
        const entry = tableaus[poseKey];
        expect(entry, `${charId} postureVariant "${poseKey}" missing in tableaus`).toBeDefined();
        expect(entry?.faceAnchor?.length, `${charId}.${poseKey} missing [x,y] faceAnchor`).toBe(2);
      }

      for (const [tKey, tDef] of Object.entries(tableaus)) {
        const imgPath = path.join(ROOT, tDef.image ?? '');
        expect(
          fs.existsSync(imgPath),
          `Missing on-disk asset for ${charId}.tableaus.${tKey}: ${tDef.image}`
        ).toBe(true);
      }
    }

    const factorySrc = fs.readFileSync(
      path.join(ROOT, 'scripts', 'workflows', 'shift_factory.py'),
      'utf8'
    );
    expect(factorySrc).toContain('postureVariants');
    expect(factorySrc).toContain('# tableau:');
    expect(factorySrc).toContain('cutoffCompletions');
    expect(factorySrc).toContain('voice-critic');
    expect(factorySrc).toContain('audit:voices:strict');
    expect(factorySrc).toContain('beat2*');

    const lintSrc = fs.readFileSync(path.join(ROOT, 'scripts', 'lint-narrative.mjs'), 'utf8');
    expect(lintSrc).toContain('Check 20b');
    expect(lintSrc).toContain('CROSS_ENCOUNTER_TABLEAU_RX');

    const spikeInk = fs.readFileSync(
      path.join(ROOT, 'src', 'content', 'dialogue', 'spike_shift1.ink'),
      'utf8'
    );
    const prologueEnd = spikeInk.indexOf('=== intro_overseer_wakeup ===');
    expect(prologueEnd).toBeGreaterThan(0);
    const prologueSection = spikeInk.slice(0, prologueEnd);
    const prologueTableaus = [...prologueSection.matchAll(/# *tableau:([a-zA-Z0-9_-]+)/g)].map((m) => m[1]);
    expect(prologueTableaus.length).toBeGreaterThan(0);
    for (const tKey of prologueTableaus) {
      expect(['base', 'lean', 'cup', 'listen']).toContain(tKey);
      expect(tKey).not.toMatch(/^(beat2.*|beat3_.*|farewell)$/);
    }
  });

  it('enforces the Single-Biological-Anchor Invariant, derived emotion prompts, and voice-critic skill wiring', () => {
    const vp = voiceProfilesData as unknown as {
      schema_version: number;
      voxcpm2?: {
        anchorsDir?: string;
        requireCommittedAnchors?: boolean;
        anchorLockMode?: boolean;
      };
      profiles: Record<
        string,
        {
          voiced?: boolean;
          qwen3?: { emotionAnchors?: Record<string, unknown> };
          voxcpm2?: {
            anchorFile?: string;
            anchorSha256?: string | null;
            derivedEmotionPrompts?: Record<
              string,
              { promptFile?: string; promptSha256?: string | null; promptText?: string; instruct?: string }
            >;
          };
        }
      >;
    };

    expect(vp.schema_version).toBeGreaterThanOrEqual(6);
    expect(vp.voxcpm2?.anchorsDir).toBe('assets/voice-anchors');
    expect(vp.voxcpm2?.requireCommittedAnchors).toBe(true);
    expect(vp.voxcpm2?.anchorLockMode).toBe(true);

    for (const [speaker, prof] of Object.entries(vp.profiles)) {
      expect(
        prof.qwen3?.emotionAnchors,
        `${speaker} must not use separate-seed qwen3.emotionAnchors (causes speaker swaps)`
      ).toBeUndefined();

      if (prof.voiced) {
        expect(
          prof.voxcpm2?.anchorFile?.endsWith('.wav'),
          `${speaker} missing canonical biological voxcpm2.anchorFile`
        ).toBe(true);
      }

      for (const [emo, dep] of Object.entries(prof.voxcpm2?.derivedEmotionPrompts ?? {})) {
        expect(
          dep.promptFile?.startsWith('prompts/') && dep.promptFile?.endsWith('.wav'),
          `${speaker}.${emo} derived prompt must live under prompts/*.wav`
        ).toBe(true);
        expect(dep.promptText?.trim().length, `${speaker}.${emo} missing promptText`).toBeGreaterThan(10);
      }
    }

    // Biological-original copy parity across Sibling Primary, Secondary, and retired Archive Echo (unvoiced Codex-only)
    expect(vp.profiles.sibling_primary.voxcpm2?.anchorFile).toBe(vp.profiles.archive_echo.voxcpm2?.anchorFile);
    expect(vp.profiles.sibling_primary.voxcpm2?.anchorFile).toBe(vp.profiles.sibling_secondary.voxcpm2?.anchorFile);
    expect(vp.profiles.archive_echo.voiced).toBe(false);

    const voiceCriticSkill = path.join(ROOT, '.agents', 'skills', 'voice-critic', 'SKILL.md');
    expect(fs.existsSync(voiceCriticSkill), 'Missing .agents/skills/voice-critic/SKILL.md').toBe(true);
  });

  it('requires pronunciation.json cutoffCompletions for every trailing-dash dangling-word spoken line', () => {
    const completions =
      (pronunciationData as unknown as { cutoffCompletions?: Record<string, { spokenFull?: string; cutAfterWord?: string }> })
        .cutoffCompletions ?? {};
    const lines = (voiceScriptData as { lines?: Array<{ lineId: string; text: string; spokenText?: string }> })
      .lines ?? [];

    let checkedCutoffs = 0;
    for (const line of lines) {
      if (!endsWithCutoffDash(line.text)) continue;
      const words = normalizeWordsForWer(line.spokenText ?? line.text);
      const lastWord = words[words.length - 1];
      if (lastWord && CUTOFF_DANGLING_WORDS.has(lastWord)) {
        checkedCutoffs++;
        const spec = completions[line.lineId];
        expect(
          spec?.spokenFull && spec?.cutAfterWord,
          `Cutoff line "${line.lineId}" ends on dangling word "${lastWord}" without pronunciation.json.cutoffCompletions entry`
        ).toBeTruthy();
      }
    }
    // The Shift 1 rewrite avoids dangling-word cut-offs (docs/STYLE_GUIDE.md §4), so zero is valid.
    expect(checkedCutoffs).toBeGreaterThanOrEqual(0);
  });

  it('verifies voice-qa-rules.mjs detects boundary migration, collapses, mid-clause stops, questions, and hallucinations without false positives', () => {
    // 1. Boundary migration ("You did not lose them. They were already gone.")
    const mig = analyzePunctuationAlignment(
      'You did not lose them. They were already gone.',
      'You did not lose them, they were. Already gone.'
    );
    expect(mig.issues.some((i: { code: string }) => i.code === 'BOUNDARY_MIGRATION')).toBe(true);
    expect(mig.severity).toBe('error');

    // 2. Sentence collapse ("Not a glitch. Not a tear.")
    const col = analyzePunctuationAlignment(
      'Not a glitch. Not a tear.',
      'Not a glitch, not a tear.'
    );
    expect(col.issues.some((i: { code: string }) => i.code === 'SENTENCE_COLLAPSE')).toBe(true);

    // 3. False mid-clause stop ("The shift goes smoother when you treat me like instrumentation.")
    const mid = analyzePunctuationAlignment(
      'The shift goes smoother when you treat me like instrumentation.',
      'The shift goes smoother. When you treat me like instrumentation.'
    );
    expect(mid.issues.some((i: { code: string }) => i.code === 'FALSE_MID_CLAUSE_STOP')).toBe(true);
    expect(mid.severity).toBe('error');

    // 4. Dropped question & extra rising question
    const dq = analyzePunctuationAlignment('Did you hear the bell?', 'Did you hear the bell.');
    expect(dq.issues.some((i: { code: string }) => i.code === 'DROPPED_QUESTION')).toBe(true);
    const eq = analyzePunctuationAlignment(
      'Hold steady on the margin.',
      'Hold steady? On the margin.'
    );
    expect(eq.issues.some((i: { code: string; severity: string }) => i.code === 'EXTRA_QUESTION' && i.severity === 'error')).toBe(
      true
    );
    const mq = analyzePunctuationAlignment(
      'Honestly? Having another me one radio hop away makes this shift bearable.',
      'Honestly, having another me one radio hop away makes this shift bearable?'
    );
    expect(mq.issues.some((i: { code: string; severity: string }) => i.code === 'MIGRATED_QUESTION' && i.severity === 'error')).toBe(
      true
    );

    // 5. Trailing hallucination ("dream_t3_mid_a" style extra gibberish word)
    const hall = analyzePunctuationAlignment(
      'Hey — look at me, do not let it pull the —',
      'Hey, look at me, do not let it pull the taxar.',
      { isCutoff: true }
    );
    expect(hall.issues.some((i: { code: string }) => i.code === 'TRAILING_HALLUCINATION')).toBe(true);

    // 6. Zero false positives on semicolon -> period and short interjection opener -> comma
    const cleanSemi = analyzePunctuationAlignment(
      'No. I am fine; check the ring.',
      'No, I am fine. Check the ring.'
    );
    expect(cleanSemi.severity).toBe('ok');

    // 7. Number & contraction normalization parity for WER
    expect(computeWer('One thousand four hundred and seventeen prior copies.', '1,417 prior copies.')).toBe(0);
    expect(computeWer('Cluster J fourteen nineteen A, too.', 'Cluster J1419A, too.')).toBe(0);
    expect(computeWer('Forty-one thousand years, hold onto it.', '41,000 years, hold on to it.')).toBe(0);
  });

  it('enforces single unified ?dev=1 mode with zero standalone studio routes and live hygiene guard', () => {
    const mainSrc = fs.readFileSync(path.join(ROOT, 'src', 'main.ts'), 'utf8');
    for (const route of ['review', 'effects', 'visualstudio', 'minigamestudio', 'endgamestudio', 'dreamstudio', 'studio', 'cast']) {
      expect(mainSrc).not.toMatch(new RegExp(`params\\.get\\(['"]${route}['"]\\)`));
    }
    const devSrc = fs.readFileSync(path.join(ROOT, 'src', 'dev', 'DevHarness.ts'), 'utf8');
    expect(devSrc).toContain('data-qa-open-tuner');
    const out = execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'check-hygiene.mjs')], {
      cwd: ROOT,
      encoding: 'utf8',
    });
    expect(out).toContain('[check-hygiene] PASS');
  });
});
