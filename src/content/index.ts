/**
 * Typed content layer: the single entry point from code into `src/content/*.json`.
 *
 * Import content from here (`import { shifts, characters } from '../content'`), never from the JSON
 * files directly. Every cast from raw JSON to a code-side type lives in this file, and
 * `tests/unit/contentContracts.test.ts` checks the JSON against these types at test time.
 *
 * Code-side types that already lived next to their engine module (AnomalySpec, StoryletSpec, ...)
 * are imported type-only, so this module adds no runtime dependency on the engine.
 */
import anomaliesJson from './anomalies.json';
import balanceJson from './balance.json';
import charactersJson from './characters.json';
import codexJson from './codex.json';
import dreamWorldJson from './dream_world.json';
import endgameJson from './endgame.json';
import minigamesJson from './minigames.json';
import musicCatalogJson from './music_catalog.json';
import pacingJson from './pacing.json';
import pronunciationJson from './pronunciation.json';
import shiftsJson from './shifts.json';
import storyletsJson from './storylets.json';
import uiCopyJson from './ui_copy.json';
import voiceProfilesJson from './voice_profiles.json';
import type { MusicCatalog } from '../engine/audio/MusicDirector';
import type { CodexCategorySpec, CodexEntrySpec } from '../engine/CodexEngine';
import type { AnomalySpec } from '../engine/OpticsScene';
import type { StoryletSpec } from '../engine/StoryletScheduler';
import type { VoiceProfile } from '../engine/voice/VoiceEngine';
import type { CharacterSpec, DreamPersonaRoom, ShiftDef } from './types';

export type { CharacterSpec, DreamPersonaRoom, ShiftDef, TableauVariant } from './types';

// ---- Plain catalogs: the inferred JSON types are already precise enough. ----
export const balance = balanceJson;
export const pacing = pacingJson;
export const uiCopy = uiCopyJson;
export const endgame = endgameJson;
export const dreamWorld = dreamWorldJson;
export const pronunciation = pronunciationJson;
/** Shift definitions plus ending thresholds and catalog. */
export const shiftsData = shiftsJson;
/** Instrument copy and metadata, bound to loaders by `MinigameRegistry`. */
export const minigamesData = minigamesJson;

// ---- Catalogs typed with code-side types. ----
export const shifts: readonly ShiftDef[] = shiftsJson.shifts;
export const endings = shiftsJson.endings;
/** The scripted intro: home-bearing target and the three guided scans with their instruments. */
export const introSequence = shiftsJson.intro;
/** Fixed dream personas (every run) and the rotating pool one extra persona is drawn from. */
export const dreamPersonaPools = charactersJson.dreamPersonaPools;
/** The persona a dream falls back to when none is active (first fixed persona). */
export const defaultDreamPersonaId = charactersJson.dreamPersonaPools.fixed[0];
export const anomalies = anomaliesJson.anomalies as readonly AnomalySpec[];
export const characters = charactersJson.characters as Readonly<Record<string, CharacterSpec>>;
export const storylets = storyletsJson.storylets as readonly StoryletSpec[];
export const codexCategories = codexJson.categories as readonly CodexCategorySpec[];
export const codexEntries = codexJson.entries as readonly CodexEntrySpec[];
export const codexTemplates = codexJson.dynamicTemplates;
export const voiceProfiles = voiceProfilesJson.profiles as Readonly<Record<string, VoiceProfile>>;
export const voiceProfilesData = voiceProfilesJson;
export const musicCatalog = musicCatalogJson as unknown as MusicCatalog;
export const dreamPersonaRooms = dreamWorldJson.personaRooms as Readonly<Record<string, DreamPersonaRoom>>;
export const contentSchemaVersion = uiCopyJson.schema_version;
