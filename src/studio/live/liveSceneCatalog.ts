import type { WakeupAnimPhase } from '../../ui/views/WakeupBriefingCanvas';
import {
  MINIGAME_VIEW_CATALOG,
  type MinigameViewCatalogEntry,
} from '../minigames/views/minigameViewCatalog';
import type { LiveSectionContext, LiveSectionId } from './liveGameDetector';

export type LiveAreaId =
  | 'opening'
  | 'overseer'
  | 'sky'
  | 'comms'
  | 'dream_dialogue'
  | 'dream_hub'
  | 'minigames'
  | 'cryo'
  | 'endgame';

export type EndingSceneMode =
  | 'composer'
  | 'cinema_warm'
  | 'cinema_cold'
  | 'ending_sweet_spot'
  | 'ending_cold_complete'
  | 'ending_whole_incomplete';

export interface LiveSceneSpec {
  id: string;
  typeId: LiveAreaId;
  label: string;
  shortLabel: string;
  sectionKey: string;
  groupLabel?: string;
  minigameId?: string;
  briefingPhase?: WakeupAnimPhase;
  shift?: number;
  personaId?: string;
  commsKnot?: string;
  transitionId?: 'sleep_dive' | 'memory_crossing';
  endingMode?: EndingSceneMode;
}

export interface LiveAreaSpec {
  id: LiveAreaId;
  order: number;
  shortLabel: string;
  title: string;
  description: string;
  scenes: readonly LiveSceneSpec[];
}

export const DREAM_PREVIEW_PERSONAS: ReadonlyArray<{ id: string; label: string }> = [
  { id: 'phantom_spouse', label: 'Former Partner' },
  { id: 'phantom_younger_self', label: 'Younger Self' },
  { id: 'phantom_parent', label: 'Elder Parent' },
  { id: 'phantom_afternoon_stranger', label: 'Afternoon Stranger' },
  { id: 'phantom_rival', label: 'Academic Rival' },
  { id: 'phantom_skeptic', label: 'Old Skeptic' },
  { id: 'phantom_technician', label: 'Lab Technician' },
  { id: 'phantom_waiting_room', label: 'Clinic Acquaintance' },
];

const MG_GROUP_LABELS: Readonly<Record<MinigameViewCatalogEntry['group'], string>> = {
  wave_spectrum: 'Wave & Spectrum',
  gravity_orbits: 'Gravity & Orbits',
  deep_sky_optics: 'Deep-Sky Optics',
  horizon_survey: 'Horizon & Survey',
};

const OPENING_SCENES: readonly LiveSceneSpec[] = [
  { id: 'opening', typeId: 'opening', label: 'Opening Breath', shortLabel: 'Opening Breath', sectionKey: 'opening' },
  { id: 'intake', typeId: 'opening', label: 'Intake Assistant', shortLabel: 'Intake Assistant', sectionKey: 'intake' },
  { id: 'overseer_handoff', typeId: 'opening', label: 'Transfer Standby', shortLabel: 'Transfer Standby', sectionKey: 'overseer_handoff' },
  { id: 'title', typeId: 'opening', label: 'Title Screen', shortLabel: 'Title Screen', sectionKey: 'title' },
];

const OVERSEER_SCENES: readonly LiveSceneSpec[] = [
  { id: 'overseer_transfer', typeId: 'overseer', label: '01 · Archive Transfer', shortLabel: '01 Transfer', sectionKey: 'overseer_briefing_anim_transfer', briefingPhase: 'anim_transfer' },
  { id: 'overseer_epochs', typeId: 'overseer', label: '02 · Deep Time', shortLabel: '02 Deep Time', sectionKey: 'overseer_briefing_anim_epochs', briefingPhase: 'anim_epochs' },
  { id: 'overseer_shell', typeId: 'overseer', label: '03 · Survey Baseline', shortLabel: '03 Survey Net', sectionKey: 'overseer_briefing_anim_shell', briefingPhase: 'anim_shell' },
  { id: 'overseer_blind_clock', typeId: 'overseer', label: '04 · Caretaker Boundary', shortLabel: '04 Boundary', sectionKey: 'overseer_briefing_anim_blind_clock', briefingPhase: 'anim_blind_clock' },
  { id: 'overseer_aperture', typeId: 'overseer', label: '05 · Opening the Aperture', shortLabel: '05 Aperture', sectionKey: 'overseer_briefing_anim_aperture', briefingPhase: 'anim_aperture' },
  { id: 'overseer_audit', typeId: 'overseer', label: '06 · Dream Audit Interrogation', shortLabel: '06 Dream Audit', sectionKey: 'overseer_audit' },
];

const SKY_SCENES: readonly LiveSceneSpec[] = [
  { id: 'sky_s1', typeId: 'sky', label: 'Shift 1 · Local Cluster', shortLabel: 'Shift 1', sectionKey: 'sky_optics', shift: 1 },
  { id: 'sky_s2', typeId: 'sky', label: 'Shift 2 · Dust Penetration', shortLabel: 'Shift 2', sectionKey: 'sky_optics', shift: 2 },
  { id: 'sky_s3', typeId: 'sky', label: 'Shift 3 · Antipodal Facet', shortLabel: 'Shift 3', sectionKey: 'sky_optics', shift: 3 },
  { id: 'sky_s4', typeId: 'sky', label: 'Shift 4 · Desynchronization', shortLabel: 'Shift 4', sectionKey: 'sky_optics', shift: 4 },
  { id: 'sky_s5', typeId: 'sky', label: 'Shift 5 · Off-Center Proof', shortLabel: 'Shift 5', sectionKey: 'sky_optics', shift: 5 },
  { id: 'sky_s6', typeId: 'sky', label: 'Shift 6 · Carrier & Freeze', shortLabel: 'Shift 6', sectionKey: 'sky_optics', shift: 6 },
];

const COMMS_SCENES: readonly LiveSceneSpec[] = [
  { id: 'comms_s1_first', typeId: 'comms', label: 'Shift 1 · First Call', shortLabel: 'S1 First Call', sectionKey: 'sibling_comms_intro_sibling_first_call', commsKnot: 'intro_sibling_first_call' },
  { id: 'comms_s1_second', typeId: 'comms', label: 'Shift 1 · Second Call', shortLabel: 'S1 Second Call', sectionKey: 'sibling_comms_intro_sibling_second_call', commsKnot: 'intro_sibling_second_call' },
  { id: 'comms_hub', typeId: 'comms', label: 'Sibling Comms Hub', shortLabel: 'Comms Hub', sectionKey: 'sibling_comms_sibling_comms_hub', commsKnot: 'sibling_comms_hub' },
  { id: 'comms_s2_wake', typeId: 'comms', label: 'Shift 2 · Waking Call', shortLabel: 'S2 Waking Call', sectionKey: 'sibling_comms_shift2_wake', commsKnot: 'shift2_wake' },
  { id: 'comms_future_echo', typeId: 'comms', label: 'Future Humanity Echo', shortLabel: 'Future Echo', sectionKey: 'sibling_comms_future_echo' },
];

const DREAM_PORTRAIT_SCENES: readonly LiveSceneSpec[] = DREAM_PREVIEW_PERSONAS.map((persona) => ({
  id: `dream_${persona.id.replace(/^phantom_/, '')}`,
  typeId: 'dream_dialogue',
  label: persona.label,
  shortLabel: persona.label,
  sectionKey: `dream_dialogue_${persona.id}`,
  personaId: persona.id,
}));

const DREAM_HUB_SCENES: readonly LiveSceneSpec[] = [
  { id: 'dream_hub_s1', typeId: 'dream_hub', label: 'Shift 1 · Calm Cloud', shortLabel: 'S1 Calm Cloud', sectionKey: 'dream_hub', shift: 1 },
  { id: 'dream_hub_s3', typeId: 'dream_hub', label: 'Shift 3 · Mid Crack Bleed', shortLabel: 'S3 Mid Bleed', sectionKey: 'dream_hub', shift: 3 },
  { id: 'dream_hub_s6', typeId: 'dream_hub', label: 'Shift 6 · Deep Anomaly Bleed', shortLabel: 'S6 Deep Bleed', sectionKey: 'dream_hub', shift: 6 },
];

const MINIGAME_SCENES: readonly LiveSceneSpec[] = MINIGAME_VIEW_CATALOG.map((entry) => ({
  id: `mg_${entry.id}`,
  typeId: 'minigames',
  label: `${entry.code} · ${entry.title}`,
  shortLabel: `${entry.code} · ${entry.title}`,
  sectionKey: `minigame_${entry.id}`,
  groupLabel: MG_GROUP_LABELS[entry.group],
  minigameId: entry.id,
}));

const CRYO_SCENES: readonly LiveSceneSpec[] = [
  { id: 'cryo_sleep', typeId: 'cryo', label: 'Cryo Sleep Interlude', shortLabel: 'Cryo Sleep', sectionKey: 'hibernation' },
  { id: 'transition_sleep_dive', typeId: 'cryo', label: 'Transition · Sleep Dive', shortLabel: 'Sleep Dive', sectionKey: 'hibernation', transitionId: 'sleep_dive' },
  { id: 'transition_memory_crossing', typeId: 'cryo', label: 'Transition · Memory Crossing', shortLabel: 'Memory Crossing', sectionKey: 'hibernation', transitionId: 'memory_crossing' },
];

const ENDGAME_SCENES: readonly LiveSceneSpec[] = [
  { id: 'endgame_composer', typeId: 'endgame', label: 'Shift 6 · Signal Composer', shortLabel: 'Signal Composer', sectionKey: 'ending_signal_composer', endingMode: 'composer' },
  { id: 'endgame_cinema_warm', typeId: 'endgame', label: 'Cinema · Warm Sweet Spot', shortLabel: 'Cinema · Warm', sectionKey: 'ending_cinema_ending_sweet_spot', endingMode: 'cinema_warm' },
  { id: 'endgame_cinema_cold', typeId: 'endgame', label: 'Cinema · Cold Complete', shortLabel: 'Cinema · Cold', sectionKey: 'ending_cinema_ending_cold_complete', endingMode: 'cinema_cold' },
  { id: 'ending_sweet_spot', typeId: 'endgame', label: 'Ending · Warm Sweet Spot', shortLabel: 'Ending · Warm', sectionKey: 'ending_ending_sweet_spot', endingMode: 'ending_sweet_spot' },
  { id: 'ending_cold_complete', typeId: 'endgame', label: 'Ending · Cold Complete', shortLabel: 'Ending · Cold', sectionKey: 'ending_ending_cold_complete', endingMode: 'ending_cold_complete' },
  { id: 'ending_whole_incomplete', typeId: 'endgame', label: 'Ending · Whole Incomplete', shortLabel: 'Ending · Incomplete', sectionKey: 'ending_ending_whole_incomplete', endingMode: 'ending_whole_incomplete' },
];

export const LIVE_AREAS: readonly LiveAreaSpec[] = [
  { id: 'opening', order: 1, shortLabel: '1 · Prologue & Title', title: '1 · Prologue & Title', description: 'Opening breath, intake assistant, transfer standby, and title screen.', scenes: OPENING_SCENES },
  { id: 'overseer', order: 2, shortLabel: '2 · Overseer', title: '2 · Overseer Briefing', description: '5 briefing phases plus dream audit interrogation.', scenes: OVERSEER_SCENES },
  { id: 'sky', order: 3, shortLabel: '3 · Sky Optics', title: '3 · Sky Optics', description: 'Zeiss sky aperture across Shifts 1–6 and target slew preview.', scenes: SKY_SCENES },
  { id: 'comms', order: 4, shortLabel: '4 · Sibling Comms', title: '4 · Sibling Comms', description: '14-light-minute relay calls and Future Humanity Echo.', scenes: COMMS_SCENES },
  { id: 'dream_dialogue', order: 5, shortLabel: '5 · Dream Portraits', title: '5 · Dream Portraits', description: 'All 8 wiped-impasto personas, motes, warmth, and pruned state.', scenes: DREAM_PORTRAIT_SCENES },
  { id: 'dream_hub', order: 6, shortLabel: '6 · Dream Worlds', title: '6 · Dream Worlds', description: '2D dream cloud vs 17 3D worlds across shift crack-bleed tiers.', scenes: DREAM_HUB_SCENES },
  { id: 'minigames', order: 7, shortLabel: '7 · Minigames (20)', title: '7 · Minigames (20)', description: 'Compare the approved instrument with three live views of its physical field, exposure and signal.', scenes: MINIGAME_SCENES },
  { id: 'cryo', order: 8, shortLabel: '8 · Cryo & Transitions', title: '8 · Cryo & Transitions', description: 'Hibernation backdrop, interferometer, and replayable transitions.', scenes: CRYO_SCENES },
  { id: 'endgame', order: 9, shortLabel: '9 · Endgame & Endings', title: '9 · Endgame & Endings', description: 'Shift 6 Signal Composer, finale cinema, and all 3 ending cards.', scenes: ENDGAME_SCENES },
];

export const ALL_LIVE_SCENES: readonly LiveSceneSpec[] = LIVE_AREAS.flatMap((area) => area.scenes);

const SCENE_BY_ID = new Map(ALL_LIVE_SCENES.map((scene) => [scene.id, scene]));
const AREA_BY_ID = new Map(LIVE_AREAS.map((area) => [area.id, area]));

const AREA_ALIASES: Readonly<Record<string, { typeId: LiveAreaId; defaultSceneId?: string }>> = {
  opening: { typeId: 'opening', defaultSceneId: 'opening' },
  wake: { typeId: 'opening', defaultSceneId: 'opening' },
  prologue: { typeId: 'opening', defaultSceneId: 'opening' },
  intake: { typeId: 'opening', defaultSceneId: 'intake' },
  title: { typeId: 'opening', defaultSceneId: 'title' },
  cosmos: { typeId: 'opening', defaultSceneId: 'title' },
  overseer: { typeId: 'overseer', defaultSceneId: 'overseer_transfer' },
  briefing: { typeId: 'overseer', defaultSceneId: 'overseer_transfer' },
  overseer_briefing: { typeId: 'overseer', defaultSceneId: 'overseer_transfer' },
  sky: { typeId: 'sky', defaultSceneId: 'sky_s1' },
  sky_optics: { typeId: 'sky', defaultSceneId: 'sky_s1' },
  optics: { typeId: 'sky', defaultSceneId: 'sky_s1' },
  reticles: { typeId: 'sky', defaultSceneId: 'sky_s1' },
  comms: { typeId: 'comms', defaultSceneId: 'comms_hub' },
  sibling: { typeId: 'comms', defaultSceneId: 'comms_hub' },
  sibling_comms: { typeId: 'comms', defaultSceneId: 'comms_hub' },
  '1420': { typeId: 'comms', defaultSceneId: 'comms_hub' },
  dream_dialogue: { typeId: 'dream_dialogue' },
  portraits: { typeId: 'dream_dialogue' },
  dream_portraits: { typeId: 'dream_dialogue' },
  dream_hub: { typeId: 'dream_hub', defaultSceneId: 'dream_hub_s1' },
  dream_worlds: { typeId: 'dream_hub', defaultSceneId: 'dream_hub_s1' },
  dreams: { typeId: 'dream_hub', defaultSceneId: 'dream_hub_s1' },
  cloud: { typeId: 'dream_hub', defaultSceneId: 'dream_hub_s1' },
  minigames: { typeId: 'minigames' },
  minigame: { typeId: 'minigames' },
  instruments: { typeId: 'minigames' },
  cryo: { typeId: 'cryo', defaultSceneId: 'cryo_sleep' },
  hibernation: { typeId: 'cryo', defaultSceneId: 'cryo_sleep' },
  transitions: { typeId: 'cryo', defaultSceneId: 'transition_sleep_dive' },
  sleep: { typeId: 'cryo', defaultSceneId: 'cryo_sleep' },
  endgame: { typeId: 'endgame', defaultSceneId: 'endgame_composer' },
  ending: { typeId: 'endgame', defaultSceneId: 'ending_sweet_spot' },
  endings: { typeId: 'endgame', defaultSceneId: 'ending_sweet_spot' },
  composer: { typeId: 'endgame', defaultSceneId: 'endgame_composer' },
};

export function findAreaSpec(typeId: LiveAreaId): LiveAreaSpec | undefined {
  return AREA_BY_ID.get(typeId);
}

export function findSceneSpec(sceneId: string): LiveSceneSpec | undefined {
  return SCENE_BY_ID.get(sceneId);
}

export function scenesForType(typeId: LiveAreaId): readonly LiveSceneSpec[] {
  return AREA_BY_ID.get(typeId)?.scenes ?? [];
}

export function parseSceneUrl(search: string): { typeId: LiveAreaId; sceneId: string } | null {
  const params = new URLSearchParams(search);
  const rawScene = params.get('scene')?.trim().toLowerCase() ?? '';
  const rawArea = params.get('area')?.trim().toLowerCase() ?? '';
  const rawMg = params.get('mg')?.trim().toLowerCase() ?? '';

  if (rawScene && SCENE_BY_ID.has(rawScene)) {
    const spec = SCENE_BY_ID.get(rawScene)!;
    return { typeId: spec.typeId, sceneId: spec.id };
  }

  if (rawArea) {
    const alias = AREA_ALIASES[rawArea];
    if (!alias) return null;
    if (alias.typeId === 'minigames' && rawMg) {
      const mgScene = SCENE_BY_ID.get(`mg_${rawMg}`);
      if (mgScene) return { typeId: 'minigames', sceneId: mgScene.id };
    }
    const scenes = scenesForType(alias.typeId);
    const defaultId = alias.defaultSceneId && SCENE_BY_ID.has(alias.defaultSceneId)
      ? alias.defaultSceneId
      : scenes[0]?.id;
    return defaultId ? { typeId: alias.typeId, sceneId: defaultId } : null;
  }

  if (rawMg && SCENE_BY_ID.has(`mg_${rawMg}`)) {
    return { typeId: 'minigames', sceneId: `mg_${rawMg}` };
  }

  return null;
}

export function parseAreaParam(search: string): LiveAreaId | null {
  return parseSceneUrl(search)?.typeId ?? null;
}

export function buildSceneUrl(
  typeId: LiveAreaId,
  sceneId?: string,
  currentSearch = window.location.search,
): string {
  const params = new URLSearchParams(currentSearch);
  params.set('dev', '1');
  params.delete('tune');
  params.set('area', typeId);
  params.delete('mg');
  if (sceneId && SCENE_BY_ID.has(sceneId)) {
    params.set('scene', sceneId);
  } else {
    params.delete('scene');
  }
  return `?${params.toString()}`;
}

export function buildAreaUrl(areaId: LiveAreaId, currentSearch = window.location.search): string {
  return buildSceneUrl(areaId, undefined, currentSearch);
}

export function sectionToAreaId(sectionId: LiveSectionId): LiveAreaId {
  switch (sectionId) {
    case 'opening':
    case 'intake':
    case 'title':
    case 'overseer_handoff':
      return 'opening';
    case 'overseer_briefing':
    case 'overseer_audit':
      return 'overseer';
    case 'sky_optics':
      return 'sky';
    case 'sibling_comms':
      return 'comms';
    case 'dream_dialogue':
      return 'dream_dialogue';
    case 'dream_hub':
      return 'dream_hub';
    case 'minigame':
      return 'minigames';
    case 'hibernation':
      return 'cryo';
    case 'ending':
      return 'endgame';
  }
}

export function keyMatchesScene(key: string, scene: LiveSceneSpec): boolean {
  if (key === scene.sectionKey) return true;
  if (scene.typeId === 'comms' && key === 'sibling_comms' && scene.id === 'comms_hub') return true;
  return false;
}

export function keyToSceneId(key: string): string | null {
  const exact = ALL_LIVE_SCENES.find((scene) => scene.sectionKey === key);
  if (exact) return exact.id;
  if (key === 'sibling_comms') return 'comms_hub';
  if (key.startsWith('minigame_')) {
    const id = `mg_${key.slice('minigame_'.length)}`;
    if (SCENE_BY_ID.has(id)) return id;
  }
  if (key.startsWith('overseer_briefing_')) {
    const phase = key.slice('overseer_briefing_'.length);
    const match = OVERSEER_SCENES.find((s) => s.briefingPhase === phase);
    if (match) return match.id;
  }
  if (key.startsWith('dream_dialogue_')) {
    const persona = key.slice('dream_dialogue_'.length);
    const match = DREAM_PORTRAIT_SCENES.find((s) => s.personaId === persona);
    if (match) return match.id;
  }
  if (key === 'dream_dialogue') return DREAM_PORTRAIT_SCENES[0].id;
  if (key === 'ending') return 'ending_sweet_spot';
  return null;
}

export function keyToAreaId(key: string): LiveAreaId | null {
  const sceneId = keyToSceneId(key);
  if (sceneId) return SCENE_BY_ID.get(sceneId)?.typeId ?? null;
  if (key.startsWith('overseer_')) return 'overseer';
  if (key.startsWith('sibling_comms')) return 'comms';
  if (key.startsWith('dream_dialogue')) return 'dream_dialogue';
  if (key.startsWith('minigame')) return 'minigames';
  if (key.startsWith('ending')) return 'endgame';
  return null;
}

export function findSceneByContext(
  ctx: LiveSectionContext,
  activeShift: number,
  lastSceneId?: string | null,
): LiveSceneSpec | undefined {
  if (ctx.id === 'sky_optics') {
    const clamped = Math.max(1, Math.min(6, Math.round(activeShift)));
    return SCENE_BY_ID.get(`sky_s${clamped}`);
  }
  if (ctx.id === 'dream_hub') {
    if (lastSceneId && SCENE_BY_ID.get(lastSceneId)?.typeId === 'dream_hub') {
      return SCENE_BY_ID.get(lastSceneId);
    }
    if (activeShift >= 5) return SCENE_BY_ID.get('dream_hub_s6');
    if (activeShift >= 3) return SCENE_BY_ID.get('dream_hub_s3');
    return SCENE_BY_ID.get('dream_hub_s1');
  }
  if (ctx.id === 'hibernation') {
    if (lastSceneId && SCENE_BY_ID.get(lastSceneId)?.typeId === 'cryo') {
      return SCENE_BY_ID.get(lastSceneId);
    }
    return SCENE_BY_ID.get('cryo_sleep');
  }
  if (ctx.id === 'minigame' && ctx.activeMinigameId) {
    return SCENE_BY_ID.get(`mg_${ctx.activeMinigameId}`);
  }
  const byKey = ALL_LIVE_SCENES.find((s) => s.sectionKey === ctx.key);
  if (byKey) return byKey;
  if (ctx.id === 'sibling_comms') return SCENE_BY_ID.get('comms_hub');
  if (ctx.id === 'dream_dialogue') return DREAM_PORTRAIT_SCENES[0];
  if (ctx.id === 'ending') return SCENE_BY_ID.get('ending_sweet_spot');
  return scenesForType(sectionToAreaId(ctx.id))[0];
}
