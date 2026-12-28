import { describe, expect, it } from 'vitest';
import { EZEKIEL_CHAPTERS, getAllVerseKeys } from '../chapterIndex';
import {
  getChapterVerses,
  getPublicTranslationForLanguage,
  getVerseText,
  loadPublicScripture,
  validateScriptureDataset,
} from '../publicScripture';

const HTML_TAG_RE = /<[^>]+>/;

describe('publicScripture', () => {
  it('loads and validates both bundled WEB and KRV datasets with 260 canonical keys', async () => {
    const [web, krv] = await Promise.all([loadPublicScripture('web'), loadPublicScripture('krv')]);
    const expectedKeys = getAllVerseKeys();

    expect(web.translationId).toBe('web');
    expect(web.book).toBe('Ezekiel');
    expect(Object.keys(web.verses)).toEqual(expectedKeys);

    expect(krv.translationId).toBe('krv');
    expect(krv.book).toBe('Ezekiel');
    expect(Object.keys(krv.verses)).toEqual(expectedKeys);
  });

  it('returns exact chapter counts with trimmed, non-empty, tag-free verse text', async () => {
    const [web, krv] = await Promise.all([loadPublicScripture('web'), loadPublicScripture('krv')]);
    const expectedCounts = [49, 26, 20, 27, 31, 25, 24, 23, 35];

    for (const [index, chapter] of EZEKIEL_CHAPTERS.entries()) {
      const expectedCount = expectedCounts[index];
      const webVerses = getChapterVerses(web, chapter);
      const krvVerses = getChapterVerses(krv, chapter);

      expect(webVerses).toHaveLength(expectedCount ?? -1);
      expect(krvVerses).toHaveLength(expectedCount ?? -1);

      for (const entry of [...webVerses, ...krvVerses]) {
        expect(entry.text.length).toBeGreaterThan(0);
        expect(entry.text).toBe(entry.text.trim());
        expect(HTML_TAG_RE.test(entry.text)).toBe(false);
      }
    }
  });

  it('matches verbatim spot checks for WEB and KRV', async () => {
    const [web, krv] = await Promise.all([loadPublicScripture('web'), loadPublicScripture('krv')]);

    expect(getVerseText(web, 40, 1)).toContain('twenty-fifth year');
    expect(getVerseText(web, 48, 35)).toContain('Yahweh is there');
    expect(getVerseText(krv, 40, 1)).toContain('우리가 사로잡힌지');
    expect(getVerseText(krv, 48, 35)).toContain('여호와삼마');
  });

  it('caches loaded datasets and returns the same object reference', async () => {
    const first = await loadPublicScripture('web');
    const second = await loadPublicScripture('web');
    expect(second).toBe(first);
  });

  it('maps UI language to the matching bundled public translation', () => {
    expect(getPublicTranslationForLanguage('en')).toBe('web');
    expect(getPublicTranslationForLanguage('ko')).toBe('krv');
  });

  it('rejects malformed scripture payloads in validateScriptureDataset', async () => {
    const valid = await loadPublicScripture('web');

    expect(() => validateScriptureDataset(null)).toThrow();
    expect(() => validateScriptureDataset('not-an-object')).toThrow();
    expect(() => validateScriptureDataset([])).toThrow();
    expect(() => validateScriptureDataset({ ...valid, book: 'Isaiah' })).toThrow();
    expect(() => validateScriptureDataset(valid, 'krv')).toThrow();

    const missingVerses = { ...valid.verses } as Record<string, string>;
    delete missingVerses['48:35'];
    expect(() => validateScriptureDataset({ ...valid, verses: missingVerses })).toThrow();

    const blankVerses = { ...valid.verses, '40:1': '   ' };
    expect(() => validateScriptureDataset({ ...valid, verses: blankVerses })).toThrow();

    const extraVerses = { ...valid.verses, '39:1': 'Out of range' };
    expect(() => validateScriptureDataset({ ...valid, verses: extraVerses })).toThrow();
  });
});
