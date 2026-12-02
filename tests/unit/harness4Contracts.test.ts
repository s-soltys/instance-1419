import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import charactersData from '../../src/content/characters.json';
import pronunciationData from '../../src/content/pronunciation.json';
import { createInitialState } from '../../src/engine/StateStore';
import { TelemetryLogger } from '../../src/engine/TelemetryLogger';
import { EndingView } from '../../src/ui/views/EndingView';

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
      max: 82,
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
  });
});
