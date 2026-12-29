import { describe, expect, it } from 'vitest';
import { getAllVerseKeys } from '../chapterIndex';
import {
  clearAllPrivateScriptures,
  createLocalStorageAdapter,
  createMemoryPrivateStorage,
  importPrivateScriptureJson,
  listImportedPrivateTranslations,
  loadPrivateScripture,
  type PrivateTranslationId,
  parsePrivateScriptureJson,
  removePrivateScripture,
} from '../privateStore';

function buildSyntheticPayload(translationId: string, override?: Record<string, unknown>) {
  const verses: Record<string, string> = {};
  for (const key of getAllVerseKeys()) {
    verses[key] = `  Synthetic test verse ${key}  `;
  }
  return {
    translationId,
    book: 'Ezekiel',
    version: `Synthetic ${translationId.toUpperCase()}`,
    verses,
    ...override,
  };
}

function createFakeStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    rawMap: store,
  };
}

describe('privateStore', () => {
  it('accepts valid esv and nkrv 260-verse payloads and trims verse text', () => {
    for (const id of ['esv', 'nkrv'] satisfies PrivateTranslationId[]) {
      const json = JSON.stringify(buildSyntheticPayload(id));
      const dataset = parsePrivateScriptureJson(json, id);
      expect(dataset.translationId).toBe(id);
      expect(Object.keys(dataset.verses)).toHaveLength(260);
      expect(dataset.verses['40:1']).toBe('Synthetic test verse 40:1');
    }
  });

  it('rejects malformed, public, mismatched, incomplete, and credential-bearing payloads', () => {
    expect(() => parsePrivateScriptureJson('{bad-json')).toThrow();
    expect(() => parsePrivateScriptureJson('[]')).toThrow();

    expect(() => parsePrivateScriptureJson(JSON.stringify(buildSyntheticPayload('web')))).toThrow();
    expect(() => parsePrivateScriptureJson(JSON.stringify(buildSyntheticPayload('krv')))).toThrow();

    expect(() =>
      parsePrivateScriptureJson(JSON.stringify(buildSyntheticPayload('esv')), 'nkrv'),
    ).toThrow();

    const missing = buildSyntheticPayload('esv');
    delete (missing.verses as Record<string, string>)['48:35'];
    expect(() => parsePrivateScriptureJson(JSON.stringify(missing))).toThrow();

    const blank = buildSyntheticPayload('esv');
    blank.verses['40:1'] = '   ';
    expect(() => parsePrivateScriptureJson(JSON.stringify(blank))).toThrow();

    const extra = buildSyntheticPayload('esv');
    extra.verses['39:1'] = 'Out of range';
    expect(() => parsePrivateScriptureJson(JSON.stringify(extra))).toThrow();

    expect(() =>
      parsePrivateScriptureJson(JSON.stringify(buildSyntheticPayload('esv', { apiKey: 'x' }))),
    ).toThrow(/credential/i);
    expect(() =>
      parsePrivateScriptureJson(JSON.stringify(buildSyntheticPayload('esv', { esv_api_key: 'x' }))),
    ).toThrow(/credential/i);
    expect(() =>
      parsePrivateScriptureJson(JSON.stringify(buildSyntheticPayload('nkrv', { token: 'x' }))),
    ).toThrow(/credential/i);
  });

  it('supports full import/load/list/remove/clear lifecycle with memory and localStorage adapters', async () => {
    const fakeStorage = createFakeStorage();
    const adapters = [createMemoryPrivateStorage(), createLocalStorageAdapter(fakeStorage)];

    for (const adapter of adapters) {
      expect(await listImportedPrivateTranslations(adapter)).toEqual([]);

      const esvRecord = await importPrivateScriptureJson(
        JSON.stringify(buildSyntheticPayload('esv')),
        { expectedTranslation: 'esv', sourceLabel: 'local-esv.json', adapter },
      );
      expect(esvRecord.sourceLabel).toBe('local-esv.json');
      expect(esvRecord.importedAt.length).toBeGreaterThan(0);

      await importPrivateScriptureJson(JSON.stringify(buildSyntheticPayload('nkrv')), {
        expectedTranslation: 'nkrv',
        adapter,
      });

      expect(await listImportedPrivateTranslations(adapter)).toEqual(['esv', 'nkrv']);
      expect((await loadPrivateScripture('esv', adapter))?.dataset.translationId).toBe('esv');

      await removePrivateScripture('esv', adapter);
      expect(await loadPrivateScripture('esv', adapter)).toBeNull();
      expect(await listImportedPrivateTranslations(adapter)).toEqual(['nkrv']);

      await clearAllPrivateScriptures(adapter);
      expect(await listImportedPrivateTranslations(adapter)).toEqual([]);
    }
  });

  it('returns null safely when localStorage contains corrupted JSON', async () => {
    const fakeStorage = createFakeStorage();
    fakeStorage.setItem('ezekiel-temple:private-scripture:esv', '{corrupted');
    const adapter = createLocalStorageAdapter(fakeStorage);
    expect(await loadPrivateScripture('esv', adapter)).toBeNull();
  });
});
