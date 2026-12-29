import { TRANSLATION_CATALOG } from './chapterIndex';
import { validateScriptureDataset } from './publicScripture';
import type { CompleteScriptureDataset } from './types';

export type PrivateTranslationId = 'esv' | 'nkrv';

export const PRIVATE_TRANSLATION_IDS: readonly PrivateTranslationId[] = ['esv', 'nkrv'];

export interface StoredPrivateScripture {
  dataset: CompleteScriptureDataset;
  importedAt: string;
  sourceLabel?: string;
}

export interface PrivateScriptureStorageAdapter {
  get(id: PrivateTranslationId): Promise<StoredPrivateScripture | null>;
  set(id: PrivateTranslationId, record: StoredPrivateScripture): Promise<void>;
  delete(id: PrivateTranslationId): Promise<void>;
  clear(): Promise<void>;
}

const FORBIDDEN_TOP_LEVEL_KEYS = new Set([
  'apikey',
  'api_key',
  'token',
  'authorization',
  'esv_api_key',
  'secret',
]);

const LOCAL_STORAGE_PREFIX = 'ezekiel-temple:private-scripture:';
const INDEXED_DB_STORE = 'scriptures';
const INDEXED_DB_VERSION = 1;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isPrivateTranslationId(id: string): id is PrivateTranslationId {
  return id === 'esv' || id === 'nkrv';
}

function validateStoredRecord(
  raw: unknown,
  expectedId: PrivateTranslationId,
): StoredPrivateScripture | null {
  if (!isPlainObject(raw)) return null;
  if (typeof raw.importedAt !== 'string' || raw.importedAt.trim().length === 0) {
    return null;
  }
  try {
    const dataset = validateScriptureDataset(raw.dataset, expectedId);
    if (!isPrivateTranslationId(dataset.translationId)) return null;
    if (TRANSLATION_CATALOG[dataset.translationId].storageScope !== 'private-local') {
      return null;
    }
    const record: StoredPrivateScripture = {
      dataset,
      importedAt: raw.importedAt,
    };
    if (typeof raw.sourceLabel === 'string' && raw.sourceLabel.trim().length > 0) {
      record.sourceLabel = raw.sourceLabel.trim();
    }
    return record;
  } catch {
    return null;
  }
}

export function parsePrivateScriptureJson(
  jsonText: string,
  expectedTranslation?: PrivateTranslationId,
): CompleteScriptureDataset {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`Invalid JSON payload for private scripture import: ${message}`);
  }

  if (!isPlainObject(parsed)) {
    throw new Error('Private scripture JSON must be a plain object.');
  }

  for (const key of Object.keys(parsed)) {
    if (FORBIDDEN_TOP_LEVEL_KEYS.has(key.toLowerCase())) {
      throw new Error(`Private scripture JSON must not contain credential field "${key}".`);
    }
  }

  const dataset = validateScriptureDataset(parsed, expectedTranslation);
  if (
    !isPrivateTranslationId(dataset.translationId) ||
    TRANSLATION_CATALOG[dataset.translationId].storageScope !== 'private-local'
  ) {
    throw new Error(
      `Translation "${dataset.translationId}" is bundled publicly and cannot be imported as a private pack.`,
    );
  }

  return dataset;
}

export function createMemoryPrivateStorage(): PrivateScriptureStorageAdapter {
  const map = new Map<PrivateTranslationId, StoredPrivateScripture>();
  return {
    async get(id) {
      return map.get(id) ?? null;
    },
    async set(id, record) {
      map.set(id, record);
    },
    async delete(id) {
      map.delete(id);
    },
    async clear() {
      map.clear();
    },
  };
}

export function createLocalStorageAdapter(
  storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>,
): PrivateScriptureStorageAdapter {
  return {
    async get(id) {
      const raw = storage.getItem(`${LOCAL_STORAGE_PREFIX}${id}`);
      if (!raw) return null;
      try {
        return validateStoredRecord(JSON.parse(raw), id);
      } catch {
        return null;
      }
    },
    async set(id, record) {
      storage.setItem(`${LOCAL_STORAGE_PREFIX}${id}`, JSON.stringify(record));
    },
    async delete(id) {
      storage.removeItem(`${LOCAL_STORAGE_PREFIX}${id}`);
    },
    async clear() {
      for (const id of PRIVATE_TRANSLATION_IDS) {
        storage.removeItem(`${LOCAL_STORAGE_PREFIX}${id}`);
      }
    },
  };
}

function openPrivateDb(dbName: string): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = globalThis.indexedDB.open(dbName, INDEXED_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(INDEXED_DB_STORE)) {
        db.createObjectStore(INDEXED_DB_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB.'));
  });
}

export function createIndexedDbAdapter(
  dbName = 'ezekiel-temple-private-scripture',
): PrivateScriptureStorageAdapter {
  return {
    async get(id) {
      const db = await openPrivateDb(dbName);
      try {
        const raw = await new Promise<unknown>((resolve, reject) => {
          const tx = db.transaction(INDEXED_DB_STORE, 'readonly');
          const req = tx.objectStore(INDEXED_DB_STORE).get(id);
          req.onsuccess = () => resolve(req.result ?? null);
          req.onerror = () => reject(req.error ?? new Error('IndexedDB read failed.'));
        });
        return validateStoredRecord(raw, id);
      } finally {
        db.close();
      }
    },
    async set(id, record) {
      const db = await openPrivateDb(dbName);
      try {
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction(INDEXED_DB_STORE, 'readwrite');
          tx.objectStore(INDEXED_DB_STORE).put({ id, ...record });
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error ?? new Error('IndexedDB write failed.'));
        });
      } finally {
        db.close();
      }
    },
    async delete(id) {
      const db = await openPrivateDb(dbName);
      try {
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction(INDEXED_DB_STORE, 'readwrite');
          tx.objectStore(INDEXED_DB_STORE).delete(id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error ?? new Error('IndexedDB delete failed.'));
        });
      } finally {
        db.close();
      }
    },
    async clear() {
      const db = await openPrivateDb(dbName);
      try {
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction(INDEXED_DB_STORE, 'readwrite');
          tx.objectStore(INDEXED_DB_STORE).clear();
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error ?? new Error('IndexedDB clear failed.'));
        });
      } finally {
        db.close();
      }
    },
  };
}

let cachedDefaultAdapter: PrivateScriptureStorageAdapter | null = null;

export function getDefaultPrivateStorage(): PrivateScriptureStorageAdapter {
  if (cachedDefaultAdapter) return cachedDefaultAdapter;
  if (typeof globalThis.indexedDB !== 'undefined') {
    cachedDefaultAdapter = createIndexedDbAdapter();
  } else if (typeof globalThis.localStorage !== 'undefined') {
    cachedDefaultAdapter = createLocalStorageAdapter(globalThis.localStorage);
  } else {
    cachedDefaultAdapter = createMemoryPrivateStorage();
  }
  return cachedDefaultAdapter;
}

export interface ImportPrivateScriptureOptions {
  expectedTranslation?: PrivateTranslationId;
  sourceLabel?: string;
  adapter?: PrivateScriptureStorageAdapter;
}

export async function importPrivateScriptureJson(
  jsonText: string,
  options: ImportPrivateScriptureOptions = {},
): Promise<StoredPrivateScripture> {
  const dataset = parsePrivateScriptureJson(jsonText, options.expectedTranslation);
  const id = dataset.translationId as PrivateTranslationId;
  const record: StoredPrivateScripture = {
    dataset,
    importedAt: new Date().toISOString(),
  };
  if (options.sourceLabel && options.sourceLabel.trim().length > 0) {
    record.sourceLabel = options.sourceLabel.trim();
  }
  const adapter = options.adapter ?? getDefaultPrivateStorage();
  await adapter.set(id, record);
  return record;
}

export async function loadPrivateScripture(
  id: PrivateTranslationId,
  adapter: PrivateScriptureStorageAdapter = getDefaultPrivateStorage(),
): Promise<StoredPrivateScripture | null> {
  return adapter.get(id);
}

export async function listImportedPrivateTranslations(
  adapter: PrivateScriptureStorageAdapter = getDefaultPrivateStorage(),
): Promise<PrivateTranslationId[]> {
  const imported: PrivateTranslationId[] = [];
  for (const id of PRIVATE_TRANSLATION_IDS) {
    const record = await adapter.get(id);
    if (record) {
      imported.push(id);
    }
  }
  return imported;
}

export async function removePrivateScripture(
  id: PrivateTranslationId,
  adapter: PrivateScriptureStorageAdapter = getDefaultPrivateStorage(),
): Promise<void> {
  await adapter.delete(id);
}

export async function clearAllPrivateScriptures(
  adapter: PrivateScriptureStorageAdapter = getDefaultPrivateStorage(),
): Promise<void> {
  await adapter.clear();
}
