import type {
  DreamRitualOverlay,
  DreamRoomMeltOptions,
  DreamSleepEntryOptions,
  DreamSleepExitOptions,
} from './DreamRitualOverlay';
import type { DreamWorldCallbacks, DreamWorldConfig, DreamWorldScene } from './DreamWorldScene';

/**
 * The dream cloud and its sleep/melt ritual are ~3.5k lines plus character art, used only from
 * the first dream on. They load as a separate chunk: `preload()` fetches it in the background
 * during Shift 1, and these handles stand in until it arrives, so callers keep a synchronous API.
 * Calls made before the chunk lands are remembered and replayed (a queued ritual counts as active).
 */
export type DreamWorldHandle = Pick<
  DreamWorldScene,
  'configure' | 'setActive' | 'resetCamera' | 'renderForCapture' | 'panToPrimaryPersona' | 'panToWakeThreshold' | 'setTemplePreview'
>;
export type DreamRitualHandle = Pick<
  DreamRitualOverlay,
  'isActive' | 'cancel' | 'playSleepEntry' | 'playSleepExit' | 'playRoomMelt'
>;

type DreamScenesModule = typeof import('./dreamScenes');
export type DreamScenesImporter = () => Promise<DreamScenesModule>;

export class LazyDreamScenes {
  readonly world: DreamWorldHandle;
  readonly ritual: DreamRitualHandle;
  private worldScene: DreamWorldScene | null = null;
  private ritualOverlay: DreamRitualOverlay | null = null;
  private loading: Promise<void> | null = null;
  private failed = false;
  private pendingConfig: DreamWorldConfig | null = null;
  private wantActive = false;
  private queuedRitual: ((overlay: DreamRitualOverlay) => void) | null = null;

  constructor(
    private readonly stageEl: HTMLElement,
    private readonly cloudMount: HTMLElement,
    private readonly callbacks: DreamWorldCallbacks,
    private readonly importer: DreamScenesImporter = () => import('./dreamScenes')
  ) {
    this.world = {
      configure: (config) => {
        if (this.worldScene) this.worldScene.configure(config);
        else this.pendingConfig = config;
      },
      setActive: (active) => {
        if (this.worldScene) {
          this.worldScene.setActive(active);
          return;
        }
        this.wantActive = active;
        if (active) void this.preload();
      },
      // A scene built after this call starts with a fresh camera, so nothing to remember.
      resetCamera: () => this.worldScene?.resetCamera(),
      renderForCapture: () => this.worldScene?.renderForCapture() ?? null,
      panToPrimaryPersona: () => this.worldScene?.panToPrimaryPersona(),
      panToWakeThreshold: () => this.worldScene?.panToWakeThreshold(),
      setTemplePreview: (opts) => this.worldScene?.setTemplePreview(opts),
    };
    this.ritual = {
      isActive: () => (this.ritualOverlay?.isActive() ?? false) || this.queuedRitual !== null,
      cancel: () => {
        this.queuedRitual = null;
        this.ritualOverlay?.cancel();
      },
      playSleepEntry: (opts: DreamSleepEntryOptions) => this.runRitual((o) => o.playSleepEntry(opts)),
      playSleepExit: (opts: DreamSleepExitOptions) => this.runRitual((o) => o.playSleepExit(opts)),
      playRoomMelt: (opts: DreamRoomMeltOptions) => this.runRitual((o) => o.playRoomMelt(opts)),
    };
  }

  get isLoaded(): boolean {
    return this.worldScene !== null;
  }

  /** Fetch and build the dream scene. Safe to call repeatedly; a failed fetch is retried on the next call. */
  preload(): Promise<void> {
    if (this.worldScene) return Promise.resolve();
    if (this.loading && !this.failed) return this.loading;
    this.failed = false;
    this.loading = this.importer()
      .then((mod) => this.build(mod))
      .catch((err: unknown) => {
        this.failed = true;
        console.warn('[dream] scene failed to load', err);
      });
    return this.loading;
  }

  /** Start `preload()` when the browser is idle (or after `timeoutMs` at the latest). */
  preloadWhenIdle(timeoutMs = 4000): void {
    if (this.worldScene || this.loading) return;
    const run = () => void this.preload();
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(run, { timeout: timeoutMs });
    } else {
      setTimeout(run, 200);
    }
  }

  private runRitual(play: (overlay: DreamRitualOverlay) => void): void {
    if (this.ritualOverlay) {
      play(this.ritualOverlay);
      return;
    }
    this.queuedRitual = play;
    void this.preload();
  }

  private build(mod: DreamScenesModule): void {
    if (this.worldScene) return;
    this.ritualOverlay = new mod.DreamRitualOverlay(this.stageEl);
    this.worldScene = new mod.DreamWorldScene(this.cloudMount, this.callbacks);
    if (this.pendingConfig) this.worldScene.configure(this.pendingConfig);
    this.pendingConfig = null;
    if (this.wantActive) this.worldScene.setActive(true);
    const queued = this.queuedRitual;
    this.queuedRitual = null;
    queued?.(this.ritualOverlay);
  }
}
