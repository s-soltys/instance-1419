import { describe, expect, it, vi } from 'vitest';
import { installJsdomCanvasAndObservers } from '../integration/domTestHelpers';
import { LazyDreamScenes, type DreamScenesImporter } from '../../src/ui/dream/lazyDreamScenes';

function fakeModule() {
  const calls: string[] = [];
  class DreamRitualOverlay {
    active = false;
    constructor() {
      calls.push('ritual.new');
    }
    isActive() {
      return this.active;
    }
    cancel() {
      calls.push('ritual.cancel');
    }
    playSleepEntry() {
      this.active = true;
      calls.push('ritual.sleepEntry');
    }
    playSleepExit() {
      calls.push('ritual.sleepExit');
    }
    playRoomMelt() {
      calls.push('ritual.roomMelt');
    }
  }
  class DreamWorldScene {
    constructor() {
      calls.push('world.new');
    }
    configure(cfg: { personaId?: string }) {
      calls.push(`world.configure:${cfg.personaId}`);
    }
    setActive(active: boolean) {
      calls.push(`world.setActive:${active}`);
    }
    resetCamera() {
      calls.push('world.resetCamera');
    }
    renderForCapture() {
      return null;
    }
  }
  const mod = { DreamRitualOverlay, DreamWorldScene } as unknown as Awaited<ReturnType<DreamScenesImporter>>;
  return { calls, mod };
}

function make(importer: DreamScenesImporter) {
  const el = document.createElement('div');
  return new LazyDreamScenes(el, el, {} as never, importer);
}

describe('LazyDreamScenes', () => {
  it('builds nothing until preloaded, then builds once', async () => {
    const { calls, mod } = fakeModule();
    const importer = vi.fn(() => Promise.resolve(mod));
    const scenes = make(importer);
    expect(scenes.isLoaded).toBe(false);
    expect(calls).toEqual([]);
    await Promise.all([scenes.preload(), scenes.preload()]);
    expect(importer).toHaveBeenCalledTimes(1);
    expect(calls).toEqual(['ritual.new', 'world.new']);
    expect(scenes.isLoaded).toBe(true);
  });

  it('replays config, active state and a queued ritual when the chunk lands', async () => {
    const { calls, mod } = fakeModule();
    let resolve!: (m: typeof mod) => void;
    const scenes = make(() => new Promise((r) => (resolve = r)));
    scenes.world.configure({ personaId: 'phantom_parent' } as never);
    scenes.world.resetCamera();
    scenes.ritual.playSleepEntry({} as never);
    expect(scenes.ritual.isActive()).toBe(true);
    scenes.world.setActive(true);
    resolve(mod);
    await scenes.preload();
    expect(calls).toEqual([
      'ritual.new',
      'world.new',
      'world.configure:phantom_parent',
      'world.setActive:true',
      'ritual.sleepEntry',
    ]);
    expect(scenes.ritual.isActive()).toBe(true);
    scenes.world.setActive(false);
    expect(calls.at(-1)).toBe('world.setActive:false');
  });

  it('drops a queued ritual on cancel and reports idle', async () => {
    const { calls, mod } = fakeModule();
    const scenes = make(() => Promise.resolve(mod));
    scenes.ritual.playRoomMelt({} as never);
    scenes.ritual.cancel();
    expect(scenes.ritual.isActive()).toBe(false);
    await scenes.preload();
    expect(calls).not.toContain('ritual.roomMelt');
  });

  it('retries after a failed fetch', async () => {
    const { mod } = fakeModule();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const importer = vi
      .fn<DreamScenesImporter>()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce(mod);
    const scenes = make(importer);
    await scenes.preload();
    expect(scenes.isLoaded).toBe(false);
    await scenes.preload();
    expect(scenes.isLoaded).toBe(true);
    warn.mockRestore();
  });

  it('loads for real through the default importer', async () => {
    installJsdomCanvasAndObservers();
    const el = document.createElement('div');
    document.body.appendChild(el);
    const scenes = new LazyDreamScenes(el, el, {
      onEnterPersona: () => {},
      onMemoryFlash: () => {},
      onAudioCue: () => {},
      onWakeThreshold: () => {},
      onFirstExplore: () => {},
    } as never);
    await scenes.preload();
    expect(scenes.isLoaded).toBe(true);
  });
});
