/* eslint-disable no-restricted-globals, no-restricted-properties --
   Feedback notes need IndexedDB (screenshots exceed localStorage quotas); every name is scoped via
   platform.scopedStorageName() so PR previews stay separate. */
import { platform } from '../../platform/PlatformAdapter';
import type { FeedbackNoteRecord } from './types';

const DB_NAME = 'instance_1419_feedback_v1';
const DB_VERSION = 1;
const STORE_NAME = 'notes';
const FALLBACK_KEY = 'instance_1419_feedback_fallback_v1';
const SESSION_ID_KEY = 'instance_1419_feedback_session_id';

function makeSessionStamp(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
}

interface SerializedFallbackNote extends Omit<FeedbackNoteRecord, 'screenshotBlob'> {
  screenshotDataUrl: string | null;
}

async function blobToDataUrlSafe(blob: Blob): Promise<string | null> {
  if (typeof FileReader === 'undefined') return null;
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(blob);
  });
}

function dataUrlToBlobSafe(dataUrl: string | null): Blob | null {
  if (!dataUrl) return null;
  const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
  if (!match) return null;
  try {
    const bin = atob(match[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new Blob([bytes], { type: match[1] });
  } catch {
    return null;
  }
}

/**
 * Durable zero-database feedback persistence backed by browser IndexedDB,
 * with automatic localStorage fallback when IndexedDB is unavailable.
 */
export class FeedbackStore {
  private dbPromise: Promise<IDBDatabase | null> | null = null;
  private storageKind: 'indexeddb' | 'localstorage' = 'indexeddb';
  private sessionId: string;
  private readonly listeners = new Set<() => void>();

  constructor() {
    this.sessionId = this.loadOrCreateSessionId();
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }

  private loadOrCreateSessionId(): string {
    try {
      const existing = window.sessionStorage?.getItem(platform.scopedStorageName(SESSION_ID_KEY));
      if (existing && /^[a-zA-Z0-9_-]{1,64}$/.test(existing)) {
        return existing;
      }
      const fresh = makeSessionStamp();
      window.sessionStorage?.setItem(platform.scopedStorageName(SESSION_ID_KEY), fresh);
      return fresh;
    } catch {
      return makeSessionStamp();
    }
  }

  private rotateSessionId(): string {
    const fresh = makeSessionStamp();
    this.sessionId = fresh;
    try {
      window.sessionStorage?.setItem(platform.scopedStorageName(SESSION_ID_KEY), fresh);
    } catch {
      // Ignore restricted sessionStorage
    }
    return fresh;
  }

  getSessionId(): string {
    return this.sessionId;
  }

  getStorageKind(): 'indexeddb' | 'localstorage' {
    return this.storageKind;
  }

  private async getDb(): Promise<IDBDatabase | null> {
    if (typeof indexedDB === 'undefined') {
      this.storageKind = 'localstorage';
      return null;
    }
    if (!this.dbPromise) {
      this.dbPromise = new Promise<IDBDatabase | null>((resolve) => {
        try {
          const req = indexedDB.open(platform.scopedStorageName(DB_NAME), DB_VERSION);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
              const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
              store.createIndex('createdAtIso', 'createdAtIso', { unique: false });
            }
          };
          req.onsuccess = () => {
            this.storageKind = 'indexeddb';
            resolve(req.result);
          };
          req.onerror = () => {
            this.storageKind = 'localstorage';
            resolve(null);
          };
        } catch {
          this.storageKind = 'localstorage';
          resolve(null);
        }
      });
    }
    return this.dbPromise;
  }

  private readFallbackNotes(): FeedbackNoteRecord[] {
    try {
      const parsed = platform.loadState<SerializedFallbackNote[]>(FALLBACK_KEY);
      if (!parsed) return [];
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map((n) => ({
          id: n.id,
          sessionId: n.sessionId,
          createdAtIso: n.createdAtIso,
          updatedAtIso: n.updatedAtIso,
          comment: n.comment,
          categories: Array.isArray(n.categories) ? n.categories : [],
          pin: n.pin ?? null,
          screenshotBlob: dataUrlToBlobSafe(n.screenshotDataUrl),
          screenshotMime: n.screenshotMime ?? null,
          screenshotWidth: n.screenshotWidth ?? 0,
          screenshotHeight: n.screenshotHeight ?? 0,
          context: n.context,
          ...(n.directorReview ? { directorReview: n.directorReview } : {}),
        }))
        .sort((a, b) => a.createdAtIso.localeCompare(b.createdAtIso));
    } catch {
      return [];
    }
  }

  private async writeFallbackNotes(notes: FeedbackNoteRecord[]): Promise<void> {
    const serialized: SerializedFallbackNote[] = [];
    for (const note of notes) {
      const screenshotDataUrl = note.screenshotBlob ? await blobToDataUrlSafe(note.screenshotBlob) : null;
      serialized.push({
        id: note.id,
        sessionId: note.sessionId,
        createdAtIso: note.createdAtIso,
        updatedAtIso: note.updatedAtIso,
        comment: note.comment,
        categories: note.categories,
        pin: note.pin,
        screenshotMime: note.screenshotMime,
        screenshotWidth: note.screenshotWidth,
        screenshotHeight: note.screenshotHeight,
        context: note.context,
        ...(note.directorReview ? { directorReview: note.directorReview } : {}),
        screenshotDataUrl,
      });
    }
    if (!platform.saveState(FALLBACK_KEY, serialized)) {
      // Retry without screenshots if the storage quota is tight; give up after that.
      const compact = serialized.map((s) => ({ ...s, screenshotDataUrl: null }));
      platform.saveState(FALLBACK_KEY, compact);
    }
  }

  async listNotes(): Promise<FeedbackNoteRecord[]> {
    const db = await this.getDb();
    if (!db) {
      return this.readFallbackNotes();
    }
    return new Promise<FeedbackNoteRecord[]>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => {
          const rows = (Array.isArray(req.result) ? req.result : []) as FeedbackNoteRecord[];
          rows.sort((a, b) => a.createdAtIso.localeCompare(b.createdAtIso));
          resolve(rows);
        };
        req.onerror = () => resolve(this.readFallbackNotes());
      } catch {
        resolve(this.readFallbackNotes());
      }
    });
  }

  async saveNote(note: FeedbackNoteRecord): Promise<void> {
    const db = await this.getDb();
    if (!db) {
      const notes = this.readFallbackNotes();
      notes.push(note);
      await this.writeFallbackNotes(notes);
      this.notify();
      return;
    }
    await new Promise<void>((resolve, reject) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(note);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      } catch (err) {
        reject(err);
      }
    }).catch(async () => {
      this.storageKind = 'localstorage';
      const notes = this.readFallbackNotes();
      notes.push(note);
      await this.writeFallbackNotes(notes);
    });
    this.notify();
  }

  async updateNote(
    id: string,
    patch: Partial<Pick<FeedbackNoteRecord, 'comment' | 'categories' | 'pin' | 'directorReview'>>
  ): Promise<FeedbackNoteRecord | null> {
    const notes = await this.listNotes();
    const target = notes.find((n) => n.id === id);
    if (!target) return null;
    const updated: FeedbackNoteRecord = {
      ...target,
      ...patch,
      updatedAtIso: new Date().toISOString(),
    };
    const db = await this.getDb();
    if (!db) {
      const next = notes.map((n) => (n.id === id ? updated : n));
      await this.writeFallbackNotes(next);
      this.notify();
      return updated;
    }
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(updated);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    }).catch(async () => {
      this.storageKind = 'localstorage';
      const next = notes.map((n) => (n.id === id ? updated : n));
      await this.writeFallbackNotes(next);
    });
    this.notify();
    return updated;
  }

  async deleteNote(id: string): Promise<void> {
    const db = await this.getDb();
    if (!db) {
      const next = this.readFallbackNotes().filter((n) => n.id !== id);
      await this.writeFallbackNotes(next);
      this.notify();
      return;
    }
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
    this.notify();
  }

  async clearAll(): Promise<void> {
    this.rotateSessionId();
    platform.clearState(FALLBACK_KEY);
    const db = await this.getDb();
    if (!db) {
      this.notify();
      return;
    }
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
    this.notify();
  }

  async getCount(): Promise<number> {
    const db = await this.getDb();
    if (!db) {
      return this.readFallbackNotes().length;
    }
    return new Promise<number>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).count();
        req.onsuccess = () => resolve(req.result || 0);
        req.onerror = () => resolve(this.readFallbackNotes().length);
      } catch {
        resolve(this.readFallbackNotes().length);
      }
    });
  }
}
