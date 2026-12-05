import { DEFAULT_SITE_CONTENT } from '../data/defaultContent';
import type { SiteContentState, StorageStatus, ThemeMode } from '../types/site';
import {
  exportSiteContentJson as exportSchemaJson,
  parseImportedSiteContentJson as parseSchemaJson,
  validateSiteContentState as validateSchemaState,
} from './contentSchema';

const DB_NAME = 'iconic_construction_demo_db';
const DB_VERSION = 1;
const STORE_CONTENT = 'site_content';
const STORE_MEDIA = 'media_blobs';
const CONTENT_KEY = 'primary_site_state';

export const THEME_STORAGE_KEY = 'iconic_theme_preference';
export const ADMIN_UNLOCK_KEY = 'iconic_admin_demo_unlocked';
export const MAX_IMAGE_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB
export const MAX_VIDEO_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB

export interface MediaBlobEntry {
  id: string;
  blob: Blob;
  name: string;
  mimeType: string;
  byteSize: number;
  createdAtIso: string;
}

export function isLocalStorageAvailable(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    const probe = '__iconic_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

export function isIndexedDbAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
  } catch {
    return false;
  }
}

export function readStoredTheme(): ThemeMode | null {
  try {
    if (!isLocalStorageAvailable()) return null;
    const val = window.localStorage.getItem(THEME_STORAGE_KEY);
    return val === 'dark' || val === 'light' ? val : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(theme: ThemeMode): void {
  try {
    if (isLocalStorageAvailable()) {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  } catch {
    // Ignore restricted storage errors gracefully
  }
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!isIndexedDbAvailable()) {
      reject(new Error('IndexedDB is unavailable in this browser environment.'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_CONTENT)) {
        db.createObjectStore(STORE_CONTENT);
      }
      if (!db.objectStoreNames.contains(STORE_MEDIA)) {
        db.createObjectStore(STORE_MEDIA, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Unable to open browser IndexedDB storage.'));
  });
}

export function validateSiteContentState(candidate: unknown): SiteContentState | null {
  return validateSchemaState(candidate, DEFAULT_SITE_CONTENT.config);
}

export async function loadSiteContentFromStorage(): Promise<{
  content: SiteContentState;
  status: StorageStatus;
  recoveredFromCorruption: boolean;
}> {
  const localOk = isLocalStorageAvailable();
  const idbOk = isIndexedDbAvailable();

  if (!idbOk) {
    return {
      content: DEFAULT_SITE_CONTENT,
      recoveredFromCorruption: false,
      status: {
        indexedDbAvailable: false,
        localStorageAvailable: localOk,
        warningMessage:
          'Browser IndexedDB storage is disabled or unavailable in this session. Edits will stay active until you reload the page.',
      },
    };
  }

  try {
    const db = await openDatabase();
    const stored = await new Promise<unknown>((resolve, reject) => {
      const tx = db.transaction(STORE_CONTENT, 'readonly');
      const store = tx.objectStore(STORE_CONTENT);
      const req = store.get(CONTENT_KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    db.close();

    if (stored === undefined) {
      return {
        content: DEFAULT_SITE_CONTENT,
        recoveredFromCorruption: false,
        status: {
          indexedDbAvailable: true,
          localStorageAvailable: localOk,
          warningMessage: null,
        },
      };
    }

    const validated = validateSiteContentState(stored);
    if (!validated) {
      return {
        content: DEFAULT_SITE_CONTENT,
        recoveredFromCorruption: true,
        status: {
          indexedDbAvailable: true,
          localStorageAvailable: localOk,
          warningMessage:
            'Saved browser demo data was invalid or corrupted and has been safely restored to default content.',
        },
      };
    }

    return {
      content: validated,
      recoveredFromCorruption: false,
      status: {
        indexedDbAvailable: true,
        localStorageAvailable: localOk,
        warningMessage: null,
      },
    };
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : 'Unable to read saved browser demo content.';
    return {
      content: DEFAULT_SITE_CONTENT,
      recoveredFromCorruption: false,
      status: {
        indexedDbAvailable: false,
        localStorageAvailable: localOk,
        warningMessage: `Browser storage fallback active: ${msg}`,
      },
    };
  }
}

export async function saveSiteContentToStorage(
  content: SiteContentState
): Promise<{ ok: boolean; errorMessage?: string }> {
  if (!isIndexedDbAvailable()) {
    return {
      ok: false,
      errorMessage:
        'IndexedDB is unavailable in this browser session. Export JSON to keep a backup of your edits.',
    };
  }

  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_CONTENT, 'readwrite');
      const store = tx.objectStore(STORE_CONTENT);
      store.put(content, CONTENT_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to save site content.'));
      tx.onabort = () => reject(tx.error ?? new Error('Storage transaction aborted.'));
    });
    db.close();
    return { ok: true };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'QuotaExceededError') {
      return {
        ok: false,
        errorMessage:
          'Browser storage quota exceeded. Remove large uploaded videos or images before saving.',
      };
    }
    return {
      ok: false,
      errorMessage:
        err instanceof Error
          ? err.message
          : 'Could not save changes to browser storage.',
    };
  }
}

export async function clearStoredSiteContent(): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_CONTENT, STORE_MEDIA], 'readwrite');
      tx.objectStore(STORE_CONTENT).clear();
      tx.objectStore(STORE_MEDIA).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Ignore cleanup failures cleanly
  }
}

export async function saveMediaBlob(
  file: File
): Promise<{ ok: boolean; entry?: MediaBlobEntry; errorMessage?: string }> {
  if (!isIndexedDbAvailable()) {
    return {
      ok: false,
      errorMessage: 'IndexedDB is unavailable; local media uploads cannot be persisted.',
    };
  }

  const id = `media_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const entry: MediaBlobEntry = {
    id,
    blob: file,
    name: file.name,
    mimeType: file.type || 'application/octet-stream',
    byteSize: file.size,
    createdAtIso: new Date().toISOString(),
  };

  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readwrite');
      tx.objectStore(STORE_MEDIA).put(entry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Media upload failed.'));
      tx.onabort = () => reject(tx.error ?? new Error('Media upload aborted.'));
    });
    db.close();
    return { ok: true, entry };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'QuotaExceededError') {
      return {
        ok: false,
        errorMessage:
          'Browser storage quota exceeded. Please delete unused uploaded media or choose a smaller file.',
      };
    }
    return {
      ok: false,
      errorMessage:
        err instanceof Error ? err.message : 'Unable to save uploaded media to IndexedDB.',
    };
  }
}

export async function loadAllMediaBlobs(): Promise<Record<string, Blob>> {
  if (!isIndexedDbAvailable()) return {};
  try {
    const db = await openDatabase();
    const entries = await new Promise<MediaBlobEntry[]>((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readonly');
      const req = tx.objectStore(STORE_MEDIA).getAll();
      req.onsuccess = () => resolve((req.result as MediaBlobEntry[]) ?? []);
      req.onerror = () => reject(req.error);
    });
    db.close();

    const map: Record<string, Blob> = {};
    for (const item of entries) {
      if (item && item.id && item.blob instanceof Blob) {
        map[item.id] = item.blob;
      }
    }
    return map;
  } catch {
    return {};
  }
}

export async function deleteMediaBlob(blobId: string): Promise<void> {
  if (!isIndexedDbAvailable() || !blobId) return;
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readwrite');
      tx.objectStore(STORE_MEDIA).delete(blobId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Ignore delete failures cleanly
  }
}

export function isIdbMediaUrl(url: string | undefined): boolean {
  return typeof url === 'string' && url.startsWith('idb://');
}

export function extractIdbMediaId(url: string): string {
  return url.replace(/^idb:\/\//, '');
}

export function exportSiteContentJson(content: SiteContentState): string {
  return exportSchemaJson(content);
}

export function parseImportedSiteContentJson(jsonString: string): {
  ok: boolean;
  content?: SiteContentState;
  error?: string;
} {
  return parseSchemaJson(jsonString, DEFAULT_SITE_CONTENT.config);
}
