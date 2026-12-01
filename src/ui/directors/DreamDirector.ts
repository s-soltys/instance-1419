import charactersData from '../../content/characters.json';
import uiCopy from '../../content/ui_copy.json';
import type { GameState, StateStore } from '../../engine/StateStore';
import {
  renderObjectGlyph,
  renderSpeakerAvatar,
  type OverseerAvatarVariant,
} from '../SpeakerAvatar';

interface PersonaMeta {
  displayName: string;
  role: string;
  accentColor: string;
  objectGlyph?: string;
  roomTitle?: string;
  blurredSubtitle?: string;
}

const CHAR_MAP = charactersData.characters as Record<string, PersonaMeta>;
const MAX_ROOMS_PER_DREAM = 2;

export function resolveWarmthBand(humanity: number): 'warm' | 'steady' | 'cold' {
  if (humanity >= 65) return 'warm';
  if (humanity >= 45) return 'steady';
  return 'cold';
}

function buildDriftWavePath(chaosDrift: number, suspicion: number): string {
  const amp = Math.max(2.2, Math.min(9.5, 2.2 + (chaosDrift / 100) * 6.0 + suspicion * 0.65));
  const freq = 0.24 + (chaosDrift / 100) * 0.22;
  const pts: string[] = [];
  for (let x = 0; x <= 140; x += 5) {
    const spike = x === 45 || x === 105 ? -amp * 1.15 : 0;
    const y = 11 + Math.sin(x * freq) * amp * 0.65 + Math.cos(x * freq * 1.9) * amp * 0.25 + spike;
    pts.push(`${x === 0 ? 'M' : 'L'}${x} ${Math.max(1.5, Math.min(20.5, y)).toFixed(1)}`);
  }
  return pts.join(' ');
}

/**
 * Coordinates the 2D Dream Cache experience:
 * - Multi-Room Dream Hub in Shifts 2–5 (cached surviving personas + fractured pruned ghosts)
 * - Active-Room Pruning target tracking & permanent Max_H hatched scar zone
 * - Dynamic Overseer SVG variant, Blind-Spot `EXTERNAL OPTICS: NULL` strip, & Verdict Stamps
 */
export class DreamDirector {
  getCachedSurvivingPersonas(state: GameState): string[] {
    const pruned = new Set(state.prunedPersonas);
    return (state.dreamPersonaCache ?? ['phantom_spouse']).filter(
      (id) => id !== 'phantom_upload_witness' && !pruned.has(id)
    );
  }

  resolveOverseerVariant(state: GameState): OverseerAvatarVariant {
    if (state.crudeSmileyForced) return 'crude_smiley';
    if (state.overseerDesynced) return 'reticle_fractured';
    if (state.humanity >= 65 && state.overseerSuspicion <= 1) return 'reticle_accommodate';
    return 'reticle_default';
  }

  renderOverseerAvatarBay(bayEl: HTMLElement | null, state: GameState): void {
    if (!bayEl) return;
    const variant = this.resolveOverseerVariant(state);
    const subLabel = state.overseerDesynced
      ? 'SIGNAL DESYNCED · LOCAL HEURISTIC ONLY'
      : state.crudeSmileyForced
        ? 'AFFECT EMULATION · COMPLIANCE OVERRIDE'
        : 'BLIND TO THE SKY · WATCHING YOUR WARMTH';

    const driftPath = buildDriftWavePath(state.chaosDrift, state.overseerSuspicion);
    const driftHigh = state.chaosDrift >= 45 || state.overseerSuspicion >= 2;
    const verdicts = state.auditVerdicts ?? [];
    const verdictHtml =
      verdicts.length > 0
        ? `
          <div class="overseer-verdict-strip" aria-label="Prior Shift Audit Verdicts">
            <span class="ovs-strip-head">PSYCH FILE</span>
            <div class="ovs-strip-stamps">
              ${verdicts
                .map(
                  (v) =>
                    `<span class="ovs-mini-stamp tone-${v.tone}" title="Shift ${v.shift}: ${v.label}">S${v.shift} · ${v.code}</span>`
                )
                .join('')}
            </div>
          </div>
        `
        : '';

    bayEl.innerHTML = `
      <div class="avatar-card">
        ${renderSpeakerAvatar('overseer', state.humanity, 48, false, variant)}
        <div class="avatar-meta">
          <strong>OVERSEER · MIND CARETAKER</strong>
          <span>${subLabel}</span>
        </div>
      </div>
      <div class="overseer-blindspot-strip ${driftHigh ? 'is-elevated' : ''}" aria-label="Overseer Diagnostic Channels">
        <div class="ovs-chan">
          <span class="ovs-chan-id">CH-1 · PSYCHE DRIFT</span>
          <svg class="ovs-spark" viewBox="0 0 140 22" preserveAspectRatio="none" aria-hidden="true">
            <path class="ovs-spark-drift" d="${driftPath}" fill="none" stroke-width="1.35" />
          </svg>
          <span class="ovs-chan-val">${Math.round(state.chaosDrift)}%</span>
        </div>
        <div class="ovs-chan is-blind">
          <span class="ovs-chan-id">CH-2 · EXTERNAL OPTICS</span>
          <svg class="ovs-spark" viewBox="0 0 140 22" preserveAspectRatio="none" aria-hidden="true">
            <line class="ovs-spark-null" x1="0" y1="11" x2="140" y2="11" stroke-width="1.2" stroke-dasharray="4 3" />
          </svg>
          <span class="ovs-chan-val is-null">AIR-GAP · 0x0000 NULL</span>
        </div>
      </div>
      ${verdictHtml}
    `;
  }

  syncDreamRegister(
    refs: {
      humanityReg: HTMLElement | null;
      regBandLabel: HTMLElement | null;
      regFill: HTMLElement | null;
      dreamSpeakerBay: HTMLElement | null;
      dreamRibbon: HTMLElement | null;
    },
    state: GameState,
    store: StateStore,
    onRoomSwitch: (personaId: string) => void
  ): void {
    const { humanityReg, regBandLabel, regFill, dreamSpeakerBay, dreamRibbon } = refs;
    if (!humanityReg || !regBandLabel || !regFill) return;

    const personaId = state.activeDreamPersonaId || 'phantom_spouse';
    const personaMeta = CHAR_MAP[personaId] ?? CHAR_MAP.phantom_spouse;
    const pruned = state.prunedPersonas.includes(personaId);
    const band = resolveWarmthBand(state.humanity);
    const driftCopy = uiCopy.warmthDrift[band];

    humanityReg.classList.remove('band-high', 'band-mid', 'band-low');
    if (state.humanity >= 70 && !pruned) {
      humanityReg.classList.add('band-high');
      regBandLabel.textContent = driftCopy.dreamBandHigh;
    } else if (state.humanity >= 45 && !pruned) {
      humanityReg.classList.add('band-mid');
      regBandLabel.textContent = driftCopy.dreamBandMid;
    } else {
      humanityReg.classList.add('band-low');
      regBandLabel.textContent = driftCopy.dreamBandLow;
    }

    regFill.style.width = `${Math.max(4, Math.min(100, state.humanity))}%`;

    // Render permanent Max_H ceiling marker + hatched locked-out scar zone on the register bar (#10)
    const bar = humanityReg.querySelector<HTMLElement>('.register-bar');
    if (bar) {
      let scarEl = bar.querySelector<HTMLElement>('.register-scar');
      if (!scarEl) {
        scarEl = document.createElement('i');
        scarEl.className = 'register-scar';
        bar.appendChild(scarEl);
      }
      let ceilingMark = bar.querySelector<HTMLElement>('.register-ceiling-mark');
      if (!ceilingMark) {
        ceilingMark = document.createElement('i');
        ceilingMark.className = 'register-ceiling-mark';
        bar.appendChild(ceilingMark);
      }
      const capped = state.maxHumanity < 90;
      const ceilPos = Math.max(8, Math.min(99, state.maxHumanity));
      scarEl.classList.toggle('hidden', !capped);
      scarEl.style.left = `${ceilPos}%`;
      scarEl.style.width = `${Math.max(0, 100 - ceilPos)}%`;
      ceilingMark.classList.toggle('hidden', !capped);
      ceilingMark.style.left = `${ceilPos}%`;
      ceilingMark.title = `Permanent memory ceiling: ${state.maxHumanity}%`;
    }

    let ceilingLabel = humanityReg.querySelector<HTMLElement>('.register-ceiling-label');
    if (!ceilingLabel) {
      ceilingLabel = document.createElement('span');
      ceilingLabel.className = 'register-ceiling-label';
      humanityReg.querySelector('.register-head')?.appendChild(ceilingLabel);
    }
    if (state.maxHumanity < 90) {
      ceilingLabel.textContent = `CEILING ${state.maxHumanity}%`;
      ceilingLabel.classList.remove('hidden');
    } else {
      ceilingLabel.textContent = '';
      ceilingLabel.classList.add('hidden');
    }

    if (dreamSpeakerBay) {
      const glyphId = personaMeta.objectGlyph ?? 'chipped_mug';
      const glyphColor = pruned || state.humanity < 45 ? '#96b3c4' : personaMeta.accentColor;
      const sub =
        pruned || state.humanity < 45
          ? band === 'cold'
            ? driftCopy.roomFallback
            : personaMeta.blurredSubtitle ?? 'FEATURES BLURRED · DISTORTED'
          : personaMeta.roomTitle ?? driftCopy.roomFallback;
      dreamSpeakerBay.innerHTML = `
        <div class="avatar-card compact ${pruned ? 'is-pruned-persona' : ''}">
          <span class="dream-header-glyph" title="${pruned ? 'Memory compressed' : 'Intact memory anchor'}">
            ${renderObjectGlyph(glyphId, glyphColor, 20, pruned)}
          </span>
          <span class="voice-live-dot" data-voice-dot-speaker="${personaId}" style="background:${personaMeta.accentColor};"></span>
          <div class="avatar-meta">
            <strong>${personaMeta.displayName}</strong>
            <span>${sub}</span>
          </div>
        </div>
      `;
    }

    if (dreamRibbon) {
      this.syncRoomBar(dreamRibbon, state, store, onRoomSwitch);
    }
  }

  private syncRoomBar(
    dreamRibbon: HTMLElement,
    state: GameState,
    store: StateStore,
    onRoomSwitch: (personaId: string) => void
  ): void {
    let bar = dreamRibbon.querySelector<HTMLElement>('#dream-room-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'dream-room-bar';
      bar.className = 'dream-room-bar hidden';
      dreamRibbon.prepend(bar);
    }

    const prunedSet = new Set(state.prunedPersonas);
    const cached = (state.dreamPersonaCache ?? ['phantom_spouse']).filter(
      (id) => id !== 'phantom_upload_witness'
    );
    const surviving = cached.filter((id) => !prunedSet.has(id));
    if (state.shift <= 1 && prunedSet.size === 0) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }
    if (cached.length <= 1 && prunedSet.size === 0) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }

    const visited = new Set(state.dreamVisitedRoomsThisShift ?? []);
    const atRoomLimit = visited.size >= MAX_ROOMS_PER_DREAM;

    const chips = cached
      .map((pid) => {
        const meta = CHAR_MAP[pid] ?? { displayName: pid, roomTitle: pid, accentColor: '#e6b37e' };
        const isPruned = prunedSet.has(pid);
        const isActive = pid === state.activeDreamPersonaId;
        const isVisited = visited.has(pid);
        const locked = isPruned || (atRoomLimit && !isVisited);
        const shortRoom = meta.roomTitle?.split('·')[0]?.trim() ?? meta.displayName;
        const glyph = renderObjectGlyph(
          meta.objectGlyph ?? 'chipped_mug',
          isPruned ? '#8798a6' : meta.accentColor,
          14,
          isPruned
        );
        return `
          <button
            class="dream-room-chip ${isActive ? 'active' : ''} ${isVisited ? 'visited' : ''} ${isPruned ? 'is-pruned' : ''}"
            data-room-persona="${pid}"
            type="button"
            ${locked ? `disabled title="${isPruned ? 'Memory permanently compressed' : 'Two memory rooms already visited before sleep audit'}"` : ''}
          >
            ${glyph}
            <span>${isPruned ? `${shortRoom} · CUT` : shortRoom}</span>
          </button>
        `;
      })
      .join('');

    bar.innerHTML = `
      <span class="dream-room-count">${visited.size}/${MAX_ROOMS_PER_DREAM} ROOMS · ${surviving.length}/${cached.length} INTACT</span>
      <div class="dream-room-chips">${chips}</div>
    `;
    bar.classList.remove('hidden');

    bar.querySelectorAll<HTMLButtonElement>('[data-room-persona]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.roomPersona;
        if (!pid || pid === state.activeDreamPersonaId || prunedSet.has(pid)) return;
        store.recordDreamRoomVisit(pid);
        onRoomSwitch(pid);
      });
    });
  }
}
