import type { GameState, IntroStage, StateStore } from '../engine/StateStore';
import type { Intent } from '../ui/input';
import type { MinigameHostView } from '../ui/views/MinigameHostView';

/**
 * `window.__i1419` — a console API for automated (AI) playtests.
 *
 * Installed only by the Director Overlay chunk (`?dev=1` or `npm run dev`), so it never ships in
 * release builds (`scripts/check-release-bundle.mjs` asserts the global name is absent).
 * It reads state and finishes instruments through each game's own SolvabilityHarness, which runs
 * the real win predicate and the normal completion path, so story flow continues as if a player
 * had solved the stage.
 */
export const PLAYTEST_CONSOLE_GLOBAL = '__i1419';

export interface PlaytestConsoleHost {
  store: StateStore;
  minigameHost: MinigameHostView;
  jumpToIntroStage?: (stage: IntroStage) => void;
  /** The game's intent dispatcher: the same entry point buttons and the keyboard use. */
  dispatch?: (intent: Intent) => boolean;
}

/** Shift 1 scene checkpoints, in play order (same jumps as the overlay's Scenes tab). */
export const PLAYTEST_JUMP_STAGES: readonly IntroStage[] = [
  'prologue',
  'title',
  'scan_target_1',
  'scan_target_calib2',
  'mg_1_done',
  'scan_target_2',
  'mg_2_done',
  'complete',
];

export interface PlaytestMinigameStatus {
  minigameId: string;
  targetId: string | null;
  stage: number;
  stageCount: number;
  stageProgress: number;
  completed: boolean;
  variantId: string;
  briefingHold: boolean;
}

export interface PlaytestStatus {
  mode: GameState['mode'];
  introStage: GameState['introStage'];
  shift: number;
  humanity: number;
  maxHumanity: number;
  opticalFidelity: number;
  decodedTargets: string[];
  decodedGrades: GameState['decodedGrades'];
  prunedPersonas: string[];
  minigame: PlaytestMinigameStatus | null;
}

export interface PlaytestActionResult {
  ok: boolean;
  message: string;
  status: PlaytestStatus;
}

export interface PlaytestConsoleApi {
  help(): string;
  status(): PlaytestStatus;
  solveStage(): PlaytestActionResult;
  solveMinigame(): PlaytestActionResult;
  jump(stage: IntroStage): PlaytestActionResult;
  dispatch(intent: Intent): PlaytestActionResult;
}

const HELP = [
  'window.__i1419 — dev-only playtest console',
  '  status()        current mode, shift, H%, decoded targets/grades, and the live instrument (stage, progress 0..1)',
  '  solveStage()    solve the current stage of the live instrument with its real win condition',
  '  solveMinigame() solve every remaining stage; the instrument completes through its normal path',
  `  jump(stage)     skip to a Shift 1 checkpoint: ${PLAYTEST_JUMP_STAGES.join(', ')}`,
  "  dispatch(intent) send a player intent, e.g. dispatch({ type: 'codex.toggle' }) or { type: 'confirm' }",
  'Dismiss the instrument brief first: solving is refused while it holds input.',
].join('\n');

function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

export function createPlaytestConsole(host: PlaytestConsoleHost): PlaytestConsoleApi {
  const readMinigame = (): PlaytestMinigameStatus | null => {
    const handle = host.minigameHost.getActiveDevHandle();
    if (!handle) return null;
    const diag = handle.harness?.getDiagnostics();
    return {
      minigameId: handle.minigameId,
      targetId: handle.targetId,
      stage: diag?.stage ?? 0,
      stageCount: diag?.stageCount ?? 0,
      stageProgress: round3(diag?.stageProgress ?? 0),
      completed: diag?.completed ?? false,
      variantId: diag?.variantId ?? '',
      briefingHold: handle.briefingHold,
    };
  };

  const status = (): PlaytestStatus => {
    const s = host.store.getState();
    return {
      mode: s.mode,
      introStage: s.introStage,
      shift: s.shift,
      humanity: s.humanity,
      maxHumanity: s.maxHumanity,
      opticalFidelity: round3(s.opticalFidelity),
      decodedTargets: [...s.decodedMinigameTargets],
      decodedGrades: { ...s.decodedGrades },
      prunedPersonas: [...s.prunedPersonas],
      minigame: readMinigame(),
    };
  };

  const result = (ok: boolean, message: string): PlaytestActionResult => ({ ok, message, status: status() });

  const solveOne = (): PlaytestActionResult => {
    const handle = host.minigameHost.getActiveDevHandle();
    if (!handle) return result(false, 'No instrument is active.');
    if (!handle.harness) return result(false, `${handle.minigameId} has no solvability harness.`);
    if (handle.briefingHold) return result(false, 'The instrument brief is still up. Dismiss it, then retry.');
    const diag = handle.harness.getDiagnostics();
    if (diag.completed) return result(false, `${handle.minigameId} is already complete.`);
    const stage = diag.stage as 1 | 2 | 3 | 4;
    try {
      handle.harness.solveStage(stage);
    } catch (err) {
      return result(false, `Solve failed on stage ${stage}: ${err instanceof Error ? err.message : String(err)}`);
    }
    return result(true, `Solved ${handle.minigameId} stage ${stage}/${diag.stageCount}.`);
  };

  return {
    help: () => HELP,
    status,
    solveStage: solveOne,
    solveMinigame: () => {
      const handle = host.minigameHost.getActiveDevHandle();
      if (!handle) return result(false, 'No instrument is active.');
      const id = handle.minigameId;
      let solved = 0;
      for (let guard = 0; guard < 4; guard++) {
        const live = host.minigameHost.getActiveDevHandle();
        if (!live || live.minigameId !== id || live.harness?.getDiagnostics().completed) break;
        const r = solveOne();
        if (!r.ok) return solved > 0 ? result(false, `Solved ${solved} stage(s), then: ${r.message}`) : r;
        solved++;
      }
      return result(true, `Completed ${id} (${solved} stage(s) solved by console).`);
    },
    jump: (stage) => {
      if (!host.jumpToIntroStage) return result(false, 'Scene jumps are unavailable.');
      if (!PLAYTEST_JUMP_STAGES.includes(stage)) {
        return result(false, `Unknown stage "${stage}". Use one of: ${PLAYTEST_JUMP_STAGES.join(', ')}.`);
      }
      host.jumpToIntroStage(stage);
      return result(true, `Jumped to ${stage}.`);
    },
    dispatch: (intent) => {
      if (!host.dispatch) return result(false, 'Intent dispatch is unavailable.');
      if (!intent || typeof intent !== 'object' || typeof intent.type !== 'string') {
        return result(false, 'Pass an intent object such as { type: "confirm" }.');
      }
      const handled = host.dispatch(intent);
      return result(handled, handled ? `Dispatched ${intent.type}.` : `${intent.type} had no effect here.`);
    },
  };
}

/** Installs the console on `window` (dev builds only; called from the Director Overlay chunk). */
export function installPlaytestConsole(host: PlaytestConsoleHost): PlaytestConsoleApi {
  const api = createPlaytestConsole(host);
  (window as unknown as Record<string, unknown>)[PLAYTEST_CONSOLE_GLOBAL] = api;
  return api;
}
