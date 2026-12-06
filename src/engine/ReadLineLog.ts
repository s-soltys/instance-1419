import type { PlatformAdapter } from '../platform/PlatformAdapter';

const STORAGE_KEY = 'i1419_read_lines_v1';
const MAX_IDS = 20000;
const SAVE_DELAY_MS = 1500;

/**
 * Dialogue line ids (Ink `#id:` tags) the player has already seen, kept across runs so a replay
 * can skip lines already read. Not part of run state: a new run keeps it.
 */
export class ReadLineLog {
  private readonly ids: Set<string>;
  private saveTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly storage: Pick<PlatformAdapter, 'loadState' | 'saveState'>,
    private readonly key = STORAGE_KEY
  ) {
    const saved = storage.loadState<string[]>(key);
    this.ids = new Set(Array.isArray(saved) ? saved : []);
  }

  has(lineId: string | undefined): boolean {
    return Boolean(lineId && this.ids.has(lineId));
  }

  markRead(lineId: string | undefined): void {
    if (!lineId || this.ids.has(lineId) || this.ids.size >= MAX_IDS) return;
    this.ids.add(lineId);
    if (this.saveTimer === null) {
      this.saveTimer = setTimeout(() => this.flush(), SAVE_DELAY_MS);
    }
  }

  flush(): void {
    if (this.saveTimer !== null) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    this.storage.saveState(this.key, [...this.ids]);
  }

  get size(): number {
    return this.ids.size;
  }
}
