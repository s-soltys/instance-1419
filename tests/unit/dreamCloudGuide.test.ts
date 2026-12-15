import { describe, expect, it, vi } from 'vitest';
import { dreamWorld } from '../../src/content';
import type { GameState } from '../../src/engine/StateStore';
import { guideCloudAfterRoom, resetCloudHint } from '../../src/ui/scenes/dream/dreamHud';

// Sprint 1, Tue: the Dec 14 AI playtest finished one Shift 1 dream room and then found no way on.
// Back in the cloud, the game now glides to the room still required, or to the wake threshold.
function setup(shift: number, visited: string[]) {
  const root = document.createElement('div');
  root.innerHTML = '<div id="dream-cloud-explore-hint" class="is-faded">x</div>';
  const world = { setActive: vi.fn(), panToPrimaryPersona: vi.fn(), panToWakeThreshold: vi.fn() };
  const state = { shift, dreamVisitedRoomsThisShift: visited } as unknown as GameState;
  guideCloudAfterRoom(root, world, state);
  return { hint: root.querySelector<HTMLElement>('#dream-cloud-explore-hint')!, world, root };
}

describe('dream cloud guide', () => {
  it('Shift 1, one room done: glides to the next room and says one is waiting', () => {
    const { hint, world } = setup(1, ['phantom_younger_self']);
    expect(world.setActive).toHaveBeenCalledWith(true);
    expect(world.panToPrimaryPersona).toHaveBeenCalled();
    expect(world.panToWakeThreshold).not.toHaveBeenCalled();
    expect(hint.textContent).toBe((dreamWorld.uiCopy as { nextRoomHint: string }).nextRoomHint);
    expect(hint.classList.contains('is-faded')).toBe(false);
  });

  it('Shift 1, both rooms done: glides to the wake threshold', () => {
    const { hint, world } = setup(1, ['phantom_younger_self', 'phantom_spouse']);
    expect(world.panToWakeThreshold).toHaveBeenCalled();
    expect(world.panToPrimaryPersona).not.toHaveBeenCalled();
    expect(hint.textContent).toBe(dreamWorld.uiCopy.wakeThresholdCue);
  });

  it('Shift 2 needs one room before waking', () => {
    const { world } = setup(2, ['phantom_parent']);
    expect(world.panToWakeThreshold).toHaveBeenCalled();
  });

  it('a new dream starts with the plain explore hint', () => {
    const { root, hint } = setup(1, ['phantom_spouse', 'phantom_younger_self']);
    resetCloudHint(root);
    expect(hint.textContent).toBe(dreamWorld.uiCopy.exploreHint);
  });
});
