import fs from 'node:fs';
import path from 'node:path';
import { Story } from 'inkjs';
// Shared with the runtime StateStore, so the simulation exercises the rules the player gets.
// Node runs this .ts module through its built-in type stripping.
import {
  applyPrune as applyPruneRule,
  applyScanPayout,
  applyShiftAdvance,
  evaluateEnding as evaluateEndingRule,
  firstDecodePayout,
} from '../src/engine/rules/economy.ts';
import { FlowDirector } from '../src/engine/flow/FlowDirector.ts';
import { MAIN_FLOW } from '../src/engine/flow/mainFlow.ts';

const ROOT = path.resolve(process.cwd());
const balance = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/balance.json'), 'utf8'));
const shiftsData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/shifts.json'), 'utf8'));
const anomaliesData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/anomalies.json'), 'utf8'));
const storyletsData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/storylets.json'), 'utf8'));
const COMPILED_DIR = path.join(ROOT, 'src/content/dialogue/compiled');
const compiledInkFiles = fs.existsSync(COMPILED_DIR)
  ? fs.readdirSync(COMPILED_DIR).filter((f) => f.endsWith('.ink.json')).sort()
  : [];
const compiledStories = compiledInkFiles.map((file) => ({
  file,
  json: JSON.parse(fs.readFileSync(path.join(COMPILED_DIR, file), 'utf8')),
}));

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function evaluateEnding(state) {
  return evaluateEndingRule(state, shiftsData.endings);
}

const anomalyById = new Map(anomaliesData.anomalies.map((a) => [a.id, a]));

// ============================================================================
// PART 1: 500-Run 6-Shift Economy Simulation (2 required + 0..2 optional scans)
// ============================================================================
function runArchetype(archetype, rand) {
  const s0 = balance.startingState;
  const state = {
    humanity: s0.humanity,
    maxHumanity: s0.maxHumanity,
    chaosDrift: s0.chaosDrift,
    subjectiveMonthsLeft: s0.subjectiveMonthsLeft,
    opticalFidelity: s0.opticalFidelity,
    anomalyProgress: s0.anomalyProgress,
    overseerSuspicion: s0.overseerSuspicion,
    prunedCount: 0,
    ceilingDropped: false,
  };

  const applyPrune = (delta) => {
    Object.assign(state, applyPruneRule(state, balance, delta));
    state.ceilingDropped = state.maxHumanity < balance.startingState.maxHumanity;
    state.prunedCount++;

    if (state.humanity > state.maxHumanity) {
      throw new Error(`Invariant violated: humanity ${state.humanity} > maxHumanity ${state.maxHumanity}`);
    }
    if (state.maxHumanity >= balance.startingState.maxHumanity) {
      throw new Error(
        `Invariant violated: maxHumanity ${state.maxHumanity} stayed >= ${balance.startingState.maxHumanity} after pruning`
      );
    }
  };

  for (let i = 0; i < shiftsData.shifts.length; i++) {
    const shiftDef = shiftsData.shifts[i];
    const reqTargets = shiftDef.requiredTargets ?? [];
    const optTargets = shiftDef.optionalTargets ?? [];
    const maxReq = shiftDef.shift === 1 ? 3 : 2;
    if (reqTargets.length < 2 || reqTargets.length > maxReq) {
      throw new Error(`Shift ${shiftDef.shift} must define 2..${maxReq} requiredTargets (found ${reqTargets.length})`);
    }
    if (state.subjectiveMonthsLeft <= 0) {
      throw new Error(`Soft-lock: subjectiveMonthsLeft depleted before Shift ${shiftDef.shift}`);
    }

    // One scan = optics lock (anomalies.json anomalyGain) + first minigame decode payout.
    let reqIdx = 0;
    let optIdx = 0;
    const applyScan = (grade, isOptional = false) => {
      const targetId = isOptional ? optTargets[optIdx++] : reqTargets[reqIdx++];
      const lockGain = anomalyById.get(targetId)?.anomalyGain ?? 0;
      state.anomalyProgress = Math.min(100, state.anomalyProgress + lockGain);
      const payout = firstDecodePayout({ grade, isOptional, opticalFidelity: state.opticalFidelity }, balance);
      Object.assign(state, applyScanPayout(state, payout));
    };

    // Complete required targets + 0..optionalTargets.length push-your-luck optional targets
    if (archetype === 'pure_warmth') {
      // Pure warmth completes required scans cleanly but skips optional risks & never prunes -> <75% (Ending 1)
      for (let r = 0; r < reqTargets.length; r++) {
        applyScan('clean', false);
      }
    } else if (archetype === 'cautious_sleeper') {
      for (let r = 0; r < reqTargets.length; r++) {
        applyScan('clean', false);
      }
      if (optTargets.length > 0 && rand() < 0.45) {
        applyScan('clean', true);
      }
    } else if (archetype === 'balanced_sweet_spot') {
      for (let r = 0; r < reqTargets.length; r++) {
        applyScan('clean', false);
      }
      const optToRun = Math.min(optTargets.length, rand() < 0.65 ? 1 : 0);
      for (let o = 0; o < optToRun; o++) {
        applyScan('clean', true);
      }
    } else if (archetype === 'ruthless_pruner') {
      for (let r = 0; r < reqTargets.length; r++) {
        applyScan('clean', false);
      }
      for (let o = 0; o < optTargets.length; o++) {
        if (rand() < 0.65) applyScan('clean', true);
      }
    } else {
      // reckless_scanner: pushes every optional scan
      for (let r = 0; r < reqTargets.length; r++) {
        applyScan('clean', false);
      }
      for (let o = 0; o < optTargets.length; o++) {
        applyScan('clean', true);
      }
    }

    // Dream / Overseer Audit resolution (One-Way Memory Defense from 90%)
    if (archetype === 'pure_warmth') {
      state.chaosDrift = Math.max(0, state.chaosDrift - 10);
      state.overseerSuspicion += 1;
    } else if (archetype === 'ruthless_pruner') {
      if (state.humanity > 20) {
        applyPrune();
      }
    } else if (archetype === 'balanced_sweet_spot') {
      if (state.chaosDrift >= shiftDef.overseerAuditChaosThreshold && state.humanity > 72) {
        applyPrune();
      } else {
        state.chaosDrift = Math.max(0, state.chaosDrift - 10);
      }
    } else if (archetype === 'reckless_scanner') {
      if (state.chaosDrift > 52 && state.humanity > 54) {
        applyPrune();
      } else {
        state.overseerSuspicion += 1;
      }
    } else if (archetype === 'cautious_sleeper') {
      if (state.chaosDrift > 38 && state.humanity > 72) {
        applyPrune();
      } else {
        state.chaosDrift = Math.max(0, state.chaosDrift - 12);
      }
    }

    // Hibernation transition to next shift
    if (i < shiftsData.shifts.length - 1) {
      const nextDef = shiftsData.shifts[i + 1];
      Object.assign(state, applyShiftAdvance(state, shiftDef, nextDef, balance));
    }

    if (state.chaosDrift < 0 || state.chaosDrift > 100) {
      throw new Error(`Chaos out of bounds: ${state.chaosDrift}`);
    }
    if (state.prunedCount > 0 && !state.ceilingDropped) {
      throw new Error('Canon invariant failed: pruned without dropping maxHumanity');
    }
  }

  return {
    archetype,
    ending: evaluateEnding(state),
    humanity: state.humanity,
    maxHumanity: state.maxHumanity,
    anomalyProgress: state.anomalyProgress,
    chaosDrift: state.chaosDrift,
    monthsLeft: state.subjectiveMonthsLeft,
  };
}

const ARCHETYPES = [
  'pure_warmth',
  'ruthless_pruner',
  'balanced_sweet_spot',
  'reckless_scanner',
  'cautious_sleeper',
];

const rand = mulberry32(1419);
const endingCounts = {
  ending_whole_incomplete: 0,
  ending_cold_complete: 0,
  ending_sweet_spot: 0,
};

const TOTAL_RUNS = 500;
for (let r = 0; r < TOTAL_RUNS; r++) {
  const arch = ARCHETYPES[r % ARCHETYPES.length];
  const res = runArchetype(arch, rand);
  endingCounts[res.ending]++;
}

for (const [endingId, count] of Object.entries(endingCounts)) {
  if (count === 0) {
    console.error(`[sim-playthroughs] FAILED: Unreachable ending "${endingId}" across ${TOTAL_RUNS} runs.`);
    process.exit(1);
  }
}

if (anomaliesData.anomalies.length === 0) {
  console.error('[sim-playthroughs] FAILED: anomalies.json empty.');
  process.exit(1);
}

// ============================================================================
// PART 2: Real Compiled Ink Traversal, Implemented Shifts & Storylet Conditions
// ============================================================================
if (compiledStories.length === 0) {
  console.error('[sim-playthroughs] FAILED: no compiled .ink.json files found.');
  process.exit(1);
}

function findStoryJsonForKnot(knotName) {
  for (const item of compiledStories) {
    const dict = item.json?.root?.[2] ?? {};
    if (knotName in dict) return item.json;
  }
  return null;
}

function createInkHarnessStory(storyJson = compiledStories[0].json) {
  const simState = {
    humanity: balance.startingState.humanity,
    maxHumanity: balance.startingState.maxHumanity,
    chaosDrift: balance.startingState.chaosDrift,
    overseerSuspicion: balance.startingState.overseerSuspicion,
    prunedPersonas: [],
    lastAuditOutcome: 'none',
    shift: 1,
    primarySiblingH: balance.startingState.primarySiblingH ?? 68,
    storyFlags: new Map(),
    codexUnlocked: new Set(),
    activeDreamPersonaId: 'phantom_spouse',
    dreamVisitedRooms: new Set(),
    secondarySiblingFound: false,
    overseerDesynced: false,
    crudeSmileyForced: false,
    endingId: null,
  };

  const story = new Story(storyJson);
  const safeSetVar = (name, value) => {
    try {
      if (story.variablesState.GlobalVariableExistsWithName?.(name) || name in story.variablesState) {
        story.variablesState.$(name, value);
      }
    } catch {
      // Variable not declared in this compiled Ink file
    }
  };
  story.BindExternalFunction(
    'prune_humanity',
    (delta, personaId) => {
      const next = applyPruneRule(
        { ...simState, subjectiveMonthsLeft: 0, opticalFidelity: 0, anomalyProgress: 0 },
        balance,
        Number(delta)
      );
      simState.humanity = next.humanity;
      simState.maxHumanity = next.maxHumanity;
      const pid = (personaId ? String(personaId).trim() : '') || simState.activeDreamPersonaId;
      if (!simState.prunedPersonas.includes(pid)) {
        simState.prunedPersonas.push(pid);
      }
    },
    false
  );
  story.BindExternalFunction(
    'shift_chaos',
    (delta) => {
      simState.chaosDrift = Math.max(0, Math.min(100, simState.chaosDrift + Number(delta)));
    },
    false
  );
  story.BindExternalFunction(
    'record_suspicion',
    (delta) => {
      simState.overseerSuspicion += Number(delta);
    },
    false
  );
  story.BindExternalFunction(
    'set_audit_outcome',
    (outcome) => {
      simState.lastAuditOutcome = String(outcome);
    },
    false
  );
  story.BindExternalFunction(
    'set_flag',
    (flagName, value) => {
      simState.storyFlags.set(String(flagName), Boolean(value));
    },
    false
  );
  story.BindExternalFunction(
    'unlock_codex',
    (codexId) => {
      simState.codexUnlocked.add(String(codexId));
    },
    false
  );
  story.BindExternalFunction(
    'set_active_persona',
    (personaId) => {
      simState.activeDreamPersonaId = String(personaId);
    },
    false
  );
  story.BindExternalFunction(
    'record_room_visit',
    (personaId) => {
      const pid = String(personaId);
      simState.activeDreamPersonaId = pid;
      simState.dreamVisitedRooms.add(pid);
    },
    false
  );
  story.BindExternalFunction(
    'mark_secondary_found',
    () => {
      simState.secondarySiblingFound = true;
    },
    false
  );
  story.BindExternalFunction(
    'adjust_sibling_h',
    (delta) => {
      simState.primarySiblingH = Math.max(5, Math.min(95, simState.primarySiblingH + Number(delta)));
    },
    false
  );
  story.BindExternalFunction(
    'set_overseer_desync',
    (flag) => {
      simState.overseerDesynced = Boolean(flag);
    },
    false
  );
  story.BindExternalFunction(
    'force_crude_smiley',
    (flag) => {
      simState.crudeSmileyForced = Boolean(flag);
    },
    false
  );
  story.BindExternalFunction(
    'enter_ending',
    (endingId) => {
      simState.endingId = String(endingId);
    },
    false
  );

  const syncVars = (overrides = {}) => {
    Object.assign(simState, overrides);
    safeSetVar('humanity', simState.humanity);
    safeSetVar('max_humanity', simState.maxHumanity);
    safeSetVar('chaos_drift', simState.chaosDrift);
    safeSetVar('anomaly_progress', 25);
    safeSetVar('primary_sibling_h', simState.primarySiblingH);
    safeSetVar('overseer_suspicion', simState.overseerSuspicion);
    safeSetVar('subjective_months', 24);
    safeSetVar('spouse_pruned', simState.prunedPersonas.includes('phantom_spouse'));
    safeSetVar('last_audit_outcome', simState.lastAuditOutcome);
    safeSetVar('current_shift', simState.shift);
    safeSetVar('shift_required_done', 2);
    safeSetVar('shift_optional_done', 0);
    safeSetVar('shift_mandate_met', true);
    safeSetVar('total_decoded', 2);
    safeSetVar('secondary_sibling_found', simState.secondarySiblingFound);
    safeSetVar('overseer_desynced', simState.overseerDesynced);
    safeSetVar('crude_smiley_forced', simState.crudeSmileyForced);
    safeSetVar('dream_rooms_visited', simState.dreamVisitedRooms.size);
    safeSetVar('active_dream_persona', simState.activeDreamPersonaId);
    safeSetVar('visited_spouse', simState.dreamVisitedRooms.has('phantom_spouse'));
    safeSetVar('visited_younger_self', simState.dreamVisitedRooms.has('phantom_younger_self'));
    safeSetVar('elapsed_real_years', (simState.shift - 1) * 0.6);
    safeSetVar('optical_fidelity_pct', 55);
  };

  return { story, simState, syncVars };
}

function countWords(text) {
  if (typeof text !== 'string') return 0;
  const cleaned = text
    .replace(/\[\[target:[a-z0-9_]+(?:::|\|)([^\]]+)\]\]/gi, '$1')
    .replace(/\[\[(?:warm|cold):([^\]]+)\]\]/gi, '$1');
  const m = cleaned.match(/\b[a-zA-Z0-9'’-]+\b/g);
  return m ? m.length : 0;
}

function traverseRealInkKnot(knotName, rng, stateOverrides = {}, { askRate = null } = {}) {
  const storyJson = findStoryJsonForKnot(knotName);
  if (!storyJson) {
    throw new Error(`[sim-playthroughs] Missing compiled Ink knot "${knotName}"`);
  }
  const { story, simState, syncVars } = createInkHarnessStory(storyJson);
  syncVars(stateOverrides);
  story.ChoosePathString(knotName);

  const lines = [];
  let readWords = 0;
  let steps = 0;
  let asksTaken = 0;
  const MAX_STEPS = 200;

  while (steps < MAX_STEPS) {
    while (story.canContinue) {
      const txt = story.Continue()?.trim();
      if (txt) {
        lines.push(txt);
        readWords += countWords(txt);
      }
      steps++;
      if (steps >= MAX_STEPS) {
        throw new Error(`[sim-playthroughs] Ink infinite loop in knot "${knotName}"`);
      }
    }
    const choices = story.currentChoices;
    if (choices.length === 0) break;

    const askChoices = choices.filter((c) => (c.tags ?? []).some((t) => t.trim() === 'kind:ask'));
    const nonAskChoices = choices.filter((c) => !(c.tags ?? []).some((t) => t.trim() === 'kind:ask'));

    let pick;
    if (askRate !== null) {
      if (askChoices.length > 0 && asksTaken < 10 && rng() < askRate) {
        pick = askChoices[Math.floor(rng() * askChoices.length)];
        asksTaken++;
      } else {
        const pool = nonAskChoices.length > 0 ? nonAskChoices : choices;
        pick = pool[Math.floor(rng() * pool.length)];
      }
    } else {
      // Avoid infinitely looping on optional # kind:ask choices by picking advancing choices after a couple asks
      const pool = steps > 40 && nonAskChoices.length > 0 ? nonAskChoices : choices;
      pick = pool[Math.floor(rng() * pool.length)];
    }
    readWords += countWords(pick.text ?? '');
    story.ChooseChoiceIndex(pick.index);
    syncVars();
    steps++;
  }

  if (lines.length === 0) {
    throw new Error(`[sim-playthroughs] Ink knot "${knotName}" produced 0 text lines`);
  }
  return { lines, simState, readWords };
}

// Dynamically iterate implemented shifts + verify StoryletScheduler-style conditions
const implementedShifts = shiftsData.shifts.filter((s) => s.status === 'implemented');
if (implementedShifts.length === 0) {
  throw new Error('[sim-playthroughs] No implemented shifts found in shifts.json');
}

const dynamicHookKnots = [];
for (const sh of implementedShifts) {
  const hooks = sh.narrativeHooks ?? {};
  for (const k of [hooks.openingKnot, hooks.postRequiredKnot, hooks.dreamKnot]) {
    if (k) dynamicHookKnots.push(k);
  }
}

const ENTRY_KNOTS = Array.from(
  new Set([
    'intro_prologue_assistant',
    'intro_sibling_first_call',
    'overseer_interrogation',
    'future_humanity_echo',
    ...(findStoryJsonForKnot('dream_shift1_younger_self') ? ['dream_shift1_younger_self'] : []),
    ...dynamicHookKnots,
    ...storyletsData.storylets.map((s) => s.knot),
  ])
);

function pickStoryletSim(simCtx, targetMode) {
  const shiftDef = shiftsData.shifts.find((s) => s.shift === simCtx.shift);
  const optIds = shiftDef?.optionalTargets ?? [];
  const optDone = optIds.filter((id) => simCtx.decodedTargets.includes(id)).length;
  const reqDone = (shiftDef?.requiredTargets ?? []).filter((id) => simCtx.decodedTargets.includes(id)).length;
  const eligible = storyletsData.storylets
    .filter((spec) => {
      if (spec.mode !== targetMode) return false;
      if (spec.once && simCtx.completedStorylets.includes(spec.id)) return false;
      const c = spec.conditions ?? {};
      if (c.exactShift !== undefined && simCtx.shift !== c.exactShift) return false;
      if (c.minShift !== undefined && simCtx.shift < c.minShift) return false;
      if (c.maxShift !== undefined && simCtx.shift > c.maxShift) return false;
      if (c.minAnomalyProgress !== undefined && simCtx.anomalyProgress < c.minAnomalyProgress) return false;
      if (c.minRequiredScansInShift !== undefined && reqDone < c.minRequiredScansInShift) return false;
      if (c.minOptionalScansThisShift !== undefined && optDone < c.minOptionalScansThisShift) return false;
      return true;
    })
    .sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
  return eligible[0] ?? null;
}

// Verify StoryletScheduler condition logic (e.g. shift1_optional_scan_echo priority & exactShift)
{
  const s1NoOpt = pickStoryletSim({ shift: 1, anomalyProgress: 25, decodedTargets: ['sol_centauri_bearing', 'cluster_j1419_a'], completedStorylets: [] }, 'waking_3d');
  if (s1NoOpt?.id !== 'sibling_first_contact') {
    throw new Error(`[sim-playthroughs] Expected sibling_first_contact when 0 optional scans done, got ${s1NoOpt?.id}`);
  }
  const s1WithOpt = pickStoryletSim(
    { shift: 1, anomalyProgress: 25, decodedTargets: ['sol_centauri_bearing', 'cluster_j1419_a', 'carina_rift_nebula'], completedStorylets: [] },
    'waking_3d'
  );
  if (s1WithOpt?.id !== 'shift1_optional_scan_echo') {
    throw new Error(`[sim-playthroughs] Expected shift1_optional_scan_echo when Shift 1 optional scan done, got ${s1WithOpt?.id}`);
  }
  const s2WithOpt = pickStoryletSim(
    { shift: 2, anomalyProgress: 25, decodedTargets: ['fomalhaut_glare_well', 'dust_polarized_veil', 'kepler_transit_arc'], completedStorylets: ['sibling_first_contact'] },
    'waking_3d'
  );
  if (s2WithOpt?.id === 'shift1_optional_scan_echo') {
    throw new Error('[sim-playthroughs] shift1_optional_scan_echo must not trigger on Shift 2');
  }
}

const implementedShiftNums = implementedShifts.map((s) => s.shift);
const inkRand = mulberry32(41802);
const HUM_PRESETS = [84, 70, 56, 32];
let inkTraversals = 0;
const sweepCount = Math.max(120, ENTRY_KNOTS.length * HUM_PRESETS.length * implementedShiftNums.length);
for (let i = 0; i < sweepCount; i++) {
  const knot = ENTRY_KNOTS[i % ENTRY_KNOTS.length];
  const hum = HUM_PRESETS[Math.floor(i / ENTRY_KNOTS.length) % HUM_PRESETS.length];
  const shift =
    implementedShiftNums[
      Math.floor(i / (ENTRY_KNOTS.length * HUM_PRESETS.length)) % implementedShiftNums.length
    ];
  traverseRealInkKnot(knot, inkRand, { humanity: hum, shift });
  inkTraversals++;
}

// Explicit deterministic Shift-2 prune check via real compiled Ink
{
  const { story, simState, syncVars } = createInkHarnessStory();
  syncVars({ humanity: 90, maxHumanity: 90, shift: 2 });
  story.ChoosePathString('overseer_interrogation');
  let guard = 0;
  while (guard++ < 40) {
    while (story.canContinue) story.Continue();
    if (story.currentChoices.length === 0) break;
    const pruneChoice = story.currentChoices.find((c) =>
      (c.tags ?? []).some((t) => t.trim().toLowerCase() === 'kind:prune')
    );
    const chosen = pruneChoice ?? story.currentChoices[story.currentChoices.length - 1];
    story.ChooseChoiceIndex(chosen.index);
  }
  if (simState.maxHumanity >= 90 || simState.humanity >= 90 || !simState.prunedPersonas.includes('phantom_spouse')) {
    throw new Error(
      `[sim-playthroughs] Real Ink Shift-2 prune branch failed to drop maxHumanity/prune phantom_spouse: ${JSON.stringify(simState)}`
    );
  }
}

// Unreachable / dead knot detection inside implemented .ink files (ignoring vars.ink & Ink functions)
{
  const DIALOGUE_DIR = path.join(ROOT, 'src', 'content', 'dialogue');
  const mainInkPath = path.join(DIALOGUE_DIR, 'main.ink');
  const includedInkFiles = [];
  if (fs.existsSync(mainInkPath)) {
    const mainRaw = fs.readFileSync(mainInkPath, 'utf8');
    for (const m of mainRaw.matchAll(/^\s*INCLUDE\s+(.+)\s*$/gm)) {
      const rel = m[1].trim().replace(/\\/g, '/');
      if (rel === 'shared/vars.ink' || rel.endsWith('/vars.ink')) continue;
      const abs = path.join(DIALOGUE_DIR, rel);
      if (fs.existsSync(abs)) includedInkFiles.push({ rel, abs });
    }
  }
  const declaredKnots = new Map();
  const knotEdges = new Map();
  for (const { rel, abs } of includedInkFiles) {
    const lines = fs.readFileSync(abs, 'utf8').split(/\r?\n/);
    let curKnot = null;
    let inFunc = false;
    for (const rawLine of lines) {
      const t = rawLine.trim();
      if (!t || t.startsWith('//')) continue;
      if (t.startsWith('===')) {
        const m = t.match(/^===\s*(function\s+)?([a-zA-Z0-9_]+)/);
        inFunc = Boolean(m?.[1]);
        curKnot = inFunc ? null : (m?.[2] ?? null);
        if (curKnot) {
          declaredKnots.set(curKnot, rel);
          if (!knotEdges.has(curKnot)) knotEdges.set(curKnot, new Set());
        }
        continue;
      }
      if (inFunc || !curKnot) continue;
      for (const m of t.matchAll(/->\s*([a-zA-Z0-9_.]+)/g)) {
        const target = m[1].split('.')[0];
        if (target && target !== 'DONE' && target !== 'END') {
          knotEdges.get(curKnot).add(target);
        }
      }
      for (const m of t.matchAll(/#\s*(?:auto_interrupt|resume_dream):([a-zA-Z0-9_]+)/g)) {
        knotEdges.get(curKnot).add(m[1]);
      }
    }
  }
  const reachQueue = [
    ...ENTRY_KNOTS,
    'intro_overseer_wakeup',
    'dream_shift1_younger_self',
    // shiftRules.resolveDreamKnotForPersona routes phantom_parent here from Shift 2 on,
    // before shifts.json marks Shift 2 implemented (which seeds it via dynamicHookKnots).
    'dream_shift2_parent',
  ].filter((k) => declaredKnots.has(k));
  const reachableKnots = new Set();
  while (reachQueue.length > 0) {
    const k = reachQueue.shift();
    if (reachableKnots.has(k)) continue;
    reachableKnots.add(k);
    for (const nxt of knotEdges.get(k) ?? []) {
      if (!reachableKnots.has(nxt)) reachQueue.push(nxt);
    }
  }
  const deadKnots = [...declaredKnots.entries()]
    .filter(([k]) => !reachableKnots.has(k))
    .map(([k, rel]) => `${k} (${rel})`);
  if (deadKnots.length > 0) {
    throw new Error(`[sim-playthroughs] Unreachable/dead Ink knot(s) detected: ${deadKnots.join(', ')}`);
  }
}

// Per-run read-path word count & estimated runtime across implemented shifts
function estimateImplementedReadPath() {
  const pacingRand = mulberry32(141900);
  const anomaliesById = new Map(anomaliesData.anomalies.map((a) => [a.id, a]));
  const sampleRuns = 12;
  let totalWordsAllRuns = 0;
  let totalMinigameMinsAllRuns = 0;
  let totalDreamTransitionMinsAllRuns = 0;

  for (let r = 0; r < sampleRuns; r++) {
    const hum = HUM_PRESETS[r % HUM_PRESETS.length];
    const askRate = r % 2 === 0 ? 0.75 : 0.45;
    let runWords = 0;
    let runMinigameMins = 0;
    let runDreamTransMins = 0;

    for (const sh of implementedShifts) {
      const hooks = sh.narrativeHooks ?? {};
      const shiftStorylets = storyletsData.storylets
        .filter((st) => {
          const c = st.conditions ?? {};
          if (c.exactShift !== undefined) return c.exactShift === sh.shift;
          return sh.shift >= (c.minShift ?? 1) && sh.shift <= (c.maxShift ?? 6);
        })
        .map((st) => st.knot);

      const shiftKnots = new Set();
      if (sh.shift === 1) {
        shiftKnots.add('intro_prologue_assistant');
        shiftKnots.add('intro_overseer_wakeup');
        shiftKnots.add('intro_sibling_first_call');
        if (findStoryJsonForKnot('dream_shift1_younger_self')) {
          shiftKnots.add('dream_shift1_younger_self');
        }
      }
      for (const hk of [hooks.openingKnot, hooks.postRequiredKnot, hooks.dreamKnot]) {
        if (hk) shiftKnots.add(hk);
      }
      for (const sk of shiftStorylets) shiftKnots.add(sk);
      shiftKnots.add('overseer_interrogation');
      shiftKnots.add('dream_partner_aftermath');
      if (sh.shift === 6) shiftKnots.add('future_humanity_echo');

      for (const k of shiftKnots) {
        if (!findStoryJsonForKnot(k)) continue;
        const { readWords } = traverseRealInkKnot(k, pacingRand, { humanity: hum, shift: sh.shift }, { askRate });
        runWords += readWords;
      }

      const reqIds = sh.requiredTargets ?? [];
      const optIds = sh.optionalTargets ?? [];
      const scannedIds = [...reqIds, ...optIds.filter((_, idx) => (r + idx) % 2 === 0)];
      for (const tid of scannedIds) {
        const a = anomaliesById.get(tid);
        if (!a) continue;
        runWords += countWords(a.preScanBrief?.objective ?? '');
        runWords += countWords(a.preScanBrief?.instrumentAction ?? '');
        runWords += countWords(a.preScanBrief?.whyNow ?? '');
        runWords += countWords(a.postScanEcho?.dossierFinding ?? '');
        runWords += countWords(a.postScanEcho?.psycheLine ?? '');
      }

      runMinigameMins += scannedIds.length * 2.5;
      runDreamTransMins += 3.0 + (sh.shift === 1 ? 1.5 : 0);
    }

    totalWordsAllRuns += runWords;
    totalMinigameMinsAllRuns += runMinigameMins;
    totalDreamTransitionMinsAllRuns += runDreamTransMins;
  }

  const avgWords = Math.round(totalWordsAllRuns / sampleRuns);
  const avgMgMins = totalMinigameMinsAllRuns / sampleRuns;
  const avgDreamMins = totalDreamTransitionMinsAllRuns / sampleRuns;
  const avgRuntimeMin = Number((avgWords / 145 + avgMgMins + avgDreamMins).toFixed(1));
  const scale = implementedShifts.length / 6;
  const targetWordMin = Math.round(12000 * scale);
  const targetWordMax = Math.round(16000 * scale);
  const targetMinMin = Math.round(105 * scale);
  const targetMinMax = Math.round(135 * scale);

  if (avgWords < Math.round(targetWordMin * 0.6) || avgWords > Math.round(targetWordMax * 1.5)) {
    console.warn(
      `[sim-playthroughs] WARN: Read-path word count (${avgWords} words) drifts far outside scaled target ${targetWordMin}..${targetWordMax} words for ${implementedShifts.length}/6 shift(s).`
    );
  }
  if (avgRuntimeMin < targetMinMin * 0.6 || avgRuntimeMin > targetMinMax * 1.5) {
    console.warn(
      `[sim-playthroughs] WARN: Estimated runtime (${avgRuntimeMin} min) drifts far outside scaled target ${targetMinMin}..${targetMinMax} min for ${implementedShifts.length}/6 shift(s).`
    );
  }

  return {
    avgWords,
    avgRuntimeMin,
    targetWordMin,
    targetWordMax,
    targetMinMin,
    targetMinMax,
  };
}

// ---------- Flow walk: the authored story flow reaches the survey with no soft-lock ----------
function walkMainFlow() {
  const state = { introStage: 'prologue', mode: 'boot', shift: 1, decodedMinigameTargets: [], storyFlags: {} };
  const fail = (msg) => {
    console.error(`[sim-playthroughs] FAIL flow: ${msg}`);
    process.exit(1);
  };
  const flow = new FlowDirector([MAIN_FLOW], {
    getState: () => state,
    setStage: (stage) => {
      state.introStage = stage;
    },
    markDone: (flag) => {
      state.storyFlags[flag] = true;
    },
    emit: () => {},
    isInstrumentActive: () => false,
  });
  const anomalyIds = new Set(anomaliesData.anomalies.map((a) => a.id));
  let steps = 0;
  for (;;) {
    const beat = flow.currentBeat();
    if (!beat) fail(`no current beat at stage ${state.introStage}`);
    if (beat.id === 'survey') break;
    if (++steps > 40) fail(`stuck at beat ${beat.id}`);
    if (beat.target && !anomalyIds.has(beat.target)) fail(`beat ${beat.id} names unknown target ${beat.target}`);
    if (beat.knot && !findStoryJsonForKnot(beat.knot)) fail(`beat ${beat.id} names missing knot ${beat.knot}`);
    let event;
    switch (beat.until?.on) {
      case 'prologue.finished':
      case 'title.begun':
      case 'dream.slept':
        event = { type: beat.until.on };
        break;
      case 'instrument.returned':
        state.mode = 'waking_3d';
        if (beat.target && !state.decodedMinigameTargets.includes(beat.target)) state.decodedMinigameTargets.push(beat.target);
        event = { type: 'instrument.returned', targetId: beat.target ?? null };
        break;
      case 'comms.closed':
        event = { type: 'comms.closed', knot: beat.knot };
        break;
      default:
        fail(`beat ${beat.id} waits on ${beat.until?.on ?? 'nothing'}, which the walk cannot drive`);
    }
    if (!flow.dispatch(event).advanced) fail(`beat ${beat.id} did not advance on ${event.type}`);
  }
  return steps;
}
const flowSteps = walkMainFlow();

const pacing = estimateImplementedReadPath();

console.log(
  `[sim-playthroughs] PASS (${TOTAL_RUNS} economy runs + ${inkTraversals} real-Ink traversals across ${ENTRY_KNOTS.length} knots & ${implementedShifts.length}/6 implemented shift(s); ` +
    `read-path ~${pacing.avgWords} words / ~${pacing.avgRuntimeMin} min est. [scaled target ${pacing.targetWordMin}..${pacing.targetWordMax}w, ${pacing.targetMinMin}..${pacing.targetMinMax}m], 0 dead knots, 0 soft-locks, flow walk ${flowSteps} beats, permanent ceiling verified): ` +
    JSON.stringify(endingCounts)
);
