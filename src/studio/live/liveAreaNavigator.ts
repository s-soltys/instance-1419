import { resolveDreamKnotForPersona } from '../../engine/flow/shiftRules';
import type { AppShell } from '../../ui/shell/AppShell';
import type { WakeupAnimPhase } from '../../ui/views/WakeupBriefingCanvas';
import type { LiveSectionId } from './liveGameDetector';

export type LiveAreaId =
  | 'opening'
  | 'title'
  | 'overseer'
  | 'sky'
  | 'comms'
  | 'dream_dialogue'
  | 'dream_hub'
  | 'cryo';

export interface LiveAreaSpec {
  id: LiveAreaId;
  order: number;
  shortLabel: string;
  title: string;
  description: string;
}

export const LIVE_AREAS: readonly LiveAreaSpec[] = [
  { id: 'opening', order: 1, shortLabel: '1 · Opening', title: '1 · Opening & Wake', description: 'Prologue wake animation, duration, and tone.' },
  { id: 'title', order: 2, shortLabel: '2 · Title', title: '2 · Title Screen', description: '3D cosmic centerpiece, spectral palette, framing, and reveal.' },
  { id: 'overseer', order: 3, shortLabel: '3 · Overseer', title: '3 · Overseer Briefing', description: '5 briefing phases, 3D diagrams, and optical overlays.' },
  { id: 'sky', order: 4, shortLabel: '4 · Sky', title: '4 · Sky Optics', description: 'Zeiss reticle ring across Shifts 1–6 and warmth states.' },
  { id: 'comms', order: 5, shortLabel: '5 · Comms', title: '5 · Sibling Comms', description: '14-light-minute relay signal overlays & warmth states.' },
  { id: 'dream_dialogue', order: 6, shortLabel: '6 · Portraits', title: '6 · Dream Portraits', description: 'Wiped-impasto conversations, motes, warmth, and pruned state.' },
  { id: 'dream_hub', order: 7, shortLabel: '7 · Dream 3D', title: '7 · Dream Hub / 3D', description: '2D cloud vs 17 3D worlds, 19 shaders, phenomena & lenses.' },
  { id: 'cryo', order: 8, shortLabel: '8 · Cryo', title: '8 · Transitions & Cryo', description: 'Hibernation backdrop, interferometer & replayable transitions.' },
];

const AREA_ALIASES: Readonly<Record<string, LiveAreaId>> = {
  opening: 'opening',
  wake: 'opening',
  prologue: 'opening',
  title: 'title',
  cosmos: 'title',
  overseer: 'overseer',
  briefing: 'overseer',
  overseer_briefing: 'overseer',
  sky: 'sky',
  sky_optics: 'sky',
  optics: 'sky',
  reticles: 'sky',
  comms: 'comms',
  sibling: 'comms',
  sibling_comms: 'comms',
  '1420': 'comms',
  dream_dialogue: 'dream_dialogue',
  portraits: 'dream_dialogue',
  dream_portraits: 'dream_dialogue',
  intake: 'dream_dialogue',
  dream_hub: 'dream_hub',
  dream_worlds: 'dream_hub',
  dreams: 'dream_hub',
  cloud: 'dream_hub',
  cryo: 'cryo',
  hibernation: 'cryo',
  transitions: 'cryo',
  sleep: 'cryo',
};

export const DREAM_PREVIEW_PERSONAS: ReadonlyArray<{ id: string; label: string }> = [
  { id: 'phantom_spouse', label: 'Former Partner' },
  { id: 'phantom_younger_self', label: 'Younger Self' },
  { id: 'phantom_parent', label: 'Elder Parent' },
  { id: 'phantom_upload_witness', label: 'Intake Assistant' },
];

export function parseAreaParam(search: string): LiveAreaId | null {
  const raw = new URLSearchParams(search).get('area');
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  return AREA_ALIASES[normalized] ?? null;
}

export function sectionToAreaId(sectionId: LiveSectionId): LiveAreaId | null {
  switch (sectionId) {
    case 'opening':
      return 'opening';
    case 'title':
      return 'title';
    case 'overseer_handoff':
    case 'overseer_briefing':
    case 'overseer_audit':
      return 'overseer';
    case 'sky_optics':
      return 'sky';
    case 'sibling_comms':
      return 'comms';
    case 'intake':
    case 'dream_dialogue':
      return 'dream_dialogue';
    case 'dream_hub':
      return 'dream_hub';
    case 'hibernation':
      return 'cryo';
    case 'minigame':
    case 'ending':
      return null;
  }
}

export function buildAreaUrl(areaId: LiveAreaId, currentSearch = window.location.search): string {
  const params = new URLSearchParams(currentSearch);
  params.set('tune', '1');
  params.set('area', areaId);
  return `?${params.toString()}`;
}

export interface JumpToAreaOptions {
  shift?: number;
  briefingPhase?: WakeupAnimPhase;
  personaId?: string;
  pruned?: boolean;
}

/**
 * Jumps the real playable Instance-1419 AppShell straight to any of the 9 visual review areas
 * without altering game logic or shipping any studio code in release builds.
 */
export class LiveAreaNavigator {
  constructor(private readonly ui: AppShell) {}

  private haltAllSurfaces(): void {
    const p = this.ui.parts;
    p.timers.cancelAll();
    p.dialogueFeed.clearReplyBeatTimer();
    p.prologue.clearTimers();
    p.sky.clearTimers();
    p.comms.cancelProactiveTimer();
    p.dreamCtl.clearTimers();
    p.voice.stop();
    p.instrument.tearDown();
    p.instrument.hideBrief();
    p.comms.closeSiblingComms();
    p.comms.hideCommsToast();
    p.wakeupCanvas.setActive(false);
    p.hibernationInterlude.hide();
    p.endgameCinema.hide();
    p.endingView.hide();
    p.signalComposerView.close();
    p.dreamWorld.setActive(false);
    p.r.dream.setActive(false);
  }

  jumpToArea(areaId: LiveAreaId, opts: JumpToAreaOptions = {}): void {
    const p = this.ui.parts;
    this.haltAllSurfaces();

    switch (areaId) {
      case 'opening': {
        p.prologue.enterPrologueBreath();
        p.store.devPatch({ mode: 'boot', introStage: 'prologue', activeTargetId: null, overseerAuditActive: false });
        break;
      }
      case 'title': {
        p.prologue.enterTitleOverlay(true);
        p.store.devPatch({ mode: 'boot', introStage: 'title', activeTargetId: null, overseerAuditActive: false });
        break;
      }
      case 'overseer': {
        p.root.querySelector('#optics-layer')?.classList.add('hidden');
        p.root.querySelector('#dream-layer')?.classList.add('hidden');
        p.r.optics.setAmbientDrift(false);
        p.r.optics.setActive(false);
        p.r.dream.setActive(false);
        p.prologue.startPrologueWakeup();
        if (opts.briefingPhase) p.wakeupCanvas.setPhase(opts.briefingPhase);
        p.store.devPatch({ mode: 'boot', introStage: 'prologue', activeTargetId: null, overseerAuditActive: false });
        p.voice.stop();
        break;
      }
      case 'sky': {
        p.r.optics.setAmbientDrift(false);
        p.store.devPatch({
          mode: 'waking_3d',
          introStage: 'complete',
          shift: opts.shift ?? p.store.getState().shift,
          activeTargetId: null,
          overseerAuditActive: false,
        });
        p.comms.cancelProactiveTimer();
        break;
      }
      case 'comms': {
        p.r.optics.setAmbientDrift(false);
        p.store.devPatch({ mode: 'waking_3d', introStage: 'complete', activeTargetId: null, overseerAuditActive: false });
        p.comms.cancelProactiveTimer();
        p.comms.activeCommsSnapshot = null;
        p.comms.openSiblingComms();
        p.voice.stop();
        break;
      }
      case 'dream_dialogue': {
        const personaId = opts.personaId ?? 'phantom_spouse';
        if (personaId === 'phantom_upload_witness') {
          p.prologue.startPrologueAssistant();
          p.store.devPatch({ mode: 'boot', introStage: 'prologue', activeTargetId: null, overseerAuditActive: false });
          p.voice.stop();
          break;
        }
        const curr = p.store.getState();
        const without = curr.prunedPersonas.filter((id) => id !== personaId);
        const pruned = Boolean(opts.pruned);
        const nextPruned = pruned ? [...without, personaId] : without;
        p.r.optics.setAmbientDrift(false);
        p.dreamWorld.setActive(false);
        p.dreamCtl.hideOverseerPanel();
        p.dreamCtl.setDreamSubmode('dialogue');
        p.store.devPatch({
          mode: 'dream_2d',
          introStage: 'complete',
          activeTargetId: null,
          activeDreamPersonaId: personaId,
          prunedPersonas: nextPruned,
          overseerAuditActive: false,
          lastAuditOutcome: 'none',
        });
        const hasDedicatedKnot = personaId === 'phantom_spouse' || personaId === 'phantom_younger_self';
        const knot = hasDedicatedKnot
          ? resolveDreamKnotForPersona(Math.max(1, curr.shift), personaId)
          : personaId === 'phantom_parent'
            ? resolveDreamKnotForPersona(Math.max(2, curr.shift), personaId)
            : 'dream_shift1_audit';
        p.dreamCtl.startDreamDialogue(knot, !hasDedicatedKnot && personaId !== 'phantom_parent');
        p.r.dream.triggerEntranceReveal?.(0.9);
        p.voice.stop();
        break;
      }
      case 'dream_hub': {
        p.r.optics.setAmbientDrift(false);
        p.dreamCtl.hideOverseerPanel();
        p.dreamCtl.setDreamSubmode('cloud');
        p.store.devPatch({
          mode: 'dream_2d',
          introStage: 'complete',
          activeTargetId: null,
          overseerAuditActive: false,
          lastAuditOutcome: 'none',
        });
        p.dreamCtl.lastDreamCloudConfigSig = '';
        p.dreamCtl.configureDreamWorldFromState(p.store.getState());
        p.dreamWorld.resetCamera();
        p.dreamWorld.setActive(true);
        p.r.dream.setActive(false);
        break;
      }
      case 'cryo': {
        p.r.optics.setAmbientDrift(false);
        p.store.devPatch({ mode: 'waking_3d', introStage: 'complete', activeTargetId: null, overseerAuditActive: false });
        p.comms.cancelProactiveTimer();
        void p.hibernationInterlude.play({
          yearsSlept: 5.2,
          totalYearsElapsed: 5.2,
          nextShift: 2,
          nextTitle: 'Dust Penetration',
          monthsLeft: 20,
          humanity: p.store.getState().humanity,
          persist: true,
        });
        break;
      }
    }
  }

  setWarmth(humanityPct: number): void {
    const p = this.ui.parts;
    const clamped = Math.max(10, Math.min(90, Math.round(humanityPct)));
    const curr = p.store.getState();
    p.store.devPatch({ humanity: clamped, maxHumanity: Math.max(curr.maxHumanity, clamped) });
    if (p.minigameHost.isActive()) {
      p.instrument.withPullbackSuppressed(() => p.minigameHost.updateSignalProfile(clamped, curr.opticalFidelity));
    }
    if (curr.mode === 'dream_2d' && p.dreamCtl.dreamSubmode === 'dialogue') {
      const persona = curr.activeDreamPersonaId || 'phantom_spouse';
      p.r.dream.setState(clamped, curr.prunedPersonas.includes(persona), curr.overseerAuditActive, persona, 'base');
    }
  }

  setShift(shift: number): void {
    const clamped = Math.max(1, Math.min(6, Math.round(shift)));
    const p = this.ui.parts;
    p.r.optics.setAmbientDrift(false);
    p.store.devPatch({
      mode: 'waking_3d',
      introStage: 'complete',
      shift: clamped,
      activeTargetId: null,
      overseerAuditActive: false,
    });
    p.comms.cancelProactiveTimer();
  }

  setBriefingPhase(phase: WakeupAnimPhase): void {
    const p = this.ui.parts;
    p.wakeupCanvas.setPhase(phase);
    p.store.devPatch({ mode: 'boot' });
  }

  setDreamPersona(personaId: string, pruned: boolean): void {
    this.jumpToArea('dream_dialogue', { personaId, pruned });
  }
}
