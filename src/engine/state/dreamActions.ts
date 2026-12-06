import type { GameState } from '../gameState';
import type { StoreCore } from './storeCore';

/** Dream cache: active persona and visited rooms. StateStore exposes these through its facade. */
export class DreamActions {
  private readonly core: StoreCore;

  constructor(core: StoreCore) {
    this.core = core;
  }

  private get state(): GameState {
    return this.core.getState();
  }

  private update(partial: Partial<GameState>): void {
    this.core.update(partial);
  }




  setActiveDreamPersona(personaId: string): void {
    if (!personaId || this.state.activeDreamPersonaId === personaId) return;
    this.update({ activeDreamPersonaId: personaId });
  }


  recordDreamRoomVisit(personaId: string): void {
    if (!personaId) return;
    const visited = this.state.dreamVisitedRoomsThisShift.includes(personaId)
      ? this.state.dreamVisitedRoomsThisShift
      : [...this.state.dreamVisitedRoomsThisShift, personaId];
    const prevBeat = this.state.personaBeatIndex[personaId] ?? 0;
    const alreadyVisited = this.state.dreamVisitedRoomsThisShift.includes(personaId);
    const nextBeat = alreadyVisited ? prevBeat : Math.min(2, prevBeat + 1);
    this.update({
      activeDreamPersonaId: personaId,
      dreamVisitedRoomsThisShift: visited,
      personaBeatIndex: {
        ...this.state.personaBeatIndex,
        [personaId]: nextBeat,
      },
    });
  }
}
