import { describe, expect, it } from 'vitest';
import { TEMPLE_ELEMENTS } from '../../spec/templeSpec';
import {
  EZEKIEL_CHAPTER_META,
  EZEKIEL_CHAPTER_VERSE_COUNTS,
  EZEKIEL_CHAPTERS,
  getAllVerseKeys,
  getElementsForVerse,
  getSectionForVerse,
  getVersesForElement,
  makeVerseKey,
  parseVerseKey,
  TOTAL_EZEKIEL_TEMPLE_VERSES,
  TRANSLATION_CATALOG,
  VERSE_CROSS_LINK_INDEX,
} from '../chapterIndex';

describe('Ezekiel 40–48 chapterIndex', () => {
  it('matches exact per-chapter verse counts summing to 260', () => {
    const counts = EZEKIEL_CHAPTERS.map((ch) => EZEKIEL_CHAPTER_VERSE_COUNTS[ch]);
    expect(counts).toEqual([49, 26, 20, 27, 31, 25, 24, 23, 35]);
    expect(counts.reduce((sum, n) => sum + n, 0)).toBe(TOTAL_EZEKIEL_TEMPLE_VERSES);
    expect(TOTAL_EZEKIEL_TEMPLE_VERSES).toBe(260);
  });

  it('produces 260 unique canonical verse keys from 40:1 to 48:35', () => {
    const keys = getAllVerseKeys();
    expect(keys).toHaveLength(260);
    expect(new Set(keys).size).toBe(260);
    expect(keys[0]).toBe('40:1');
    expect(keys[keys.length - 1]).toBe('48:35');
  });

  it('partitions every chapter 1..verseCount contiguously without gaps or overlaps', () => {
    for (const meta of EZEKIEL_CHAPTER_META) {
      expect(meta.verseCount).toBe(EZEKIEL_CHAPTER_VERSE_COUNTS[meta.chapter]);
      let cursor = 1;
      for (const section of meta.sections) {
        expect(section.chapter).toBe(meta.chapter);
        expect(section.startVerse).toBe(cursor);
        expect(section.endVerse).toBeGreaterThanOrEqual(section.startVerse);
        cursor = section.endVerse + 1;
      }
      expect(cursor).toBe(meta.verseCount + 1);
    }

    for (const key of getAllVerseKeys()) {
      const parsed = parseVerseKey(key);
      expect(parsed).not.toBeNull();
      if (!parsed) continue;
      expect(getSectionForVerse(parsed.chapter, parsed.verse)).toBeDefined();
    }
  });

  it('references only valid TEMPLE_ELEMENTS and covers all 18 elements', () => {
    const validIds = new Set(TEMPLE_ELEMENTS.map((el) => el.id));
    expect(validIds.size).toBe(18);

    for (const meta of EZEKIEL_CHAPTER_META) {
      for (const section of meta.sections) {
        for (const id of section.elementIds) {
          expect(validIds.has(id)).toBe(true);
        }
      }
    }

    for (const el of TEMPLE_ELEMENTS) {
      expect(getVersesForElement(el.id).length).toBeGreaterThan(0);
    }
  });

  it('maintains bidirectional symmetry between verseToElements and elementToVerses', () => {
    for (const [verseKey, elementIds] of VERSE_CROSS_LINK_INDEX.verseToElements.entries()) {
      for (const elementId of elementIds) {
        expect(VERSE_CROSS_LINK_INDEX.elementToVerses.get(elementId)).toContain(verseKey);
      }
    }

    for (const [elementId, verseKeys] of VERSE_CROSS_LINK_INDEX.elementToVerses.entries()) {
      for (const verseKey of verseKeys) {
        expect(VERSE_CROSS_LINK_INDEX.verseToElements.get(verseKey)).toContain(elementId);
      }
    }
  });

  it('resolves canonical spot checks accurately', () => {
    expect(getElementsForVerse(40, 5)).toContain('outer-wall');
    expect(getElementsForVerse(40, 6)).toContain('gate-outer-east');
    expect(getElementsForVerse(43, 13)).toContain('altar-burnt-offering');
    expect(getElementsForVerse(46, 22)).toContain('corner-kitchens');
    expect(getElementsForVerse(47, 1)).toContain('temple-river');
    expect(getElementsForVerse(48, 1)).toEqual([]);
  });

  it('enforces licensing and attribution invariants in TRANSLATION_CATALOG', () => {
    expect(TRANSLATION_CATALOG.web.isPublicDomain).toBe(true);
    expect(TRANSLATION_CATALOG.web.storageScope).toBe('bundled');
    expect(TRANSLATION_CATALOG.krv.isPublicDomain).toBe(true);
    expect(TRANSLATION_CATALOG.krv.storageScope).toBe('bundled');

    expect(TRANSLATION_CATALOG.esv.isPublicDomain).toBe(false);
    expect(TRANSLATION_CATALOG.esv.storageScope).toBe('private-local');
    expect(TRANSLATION_CATALOG.esv.attribution.en).toContain('Crossway');
    expect(TRANSLATION_CATALOG.esv.attribution.en).toContain('esv.org');

    expect(TRANSLATION_CATALOG.nkrv.isPublicDomain).toBe(false);
    expect(TRANSLATION_CATALOG.nkrv.storageScope).toBe('private-local');

    for (const meta of Object.values(TRANSLATION_CATALOG)) {
      expect(meta.attribution.en.length).toBeGreaterThan(0);
      expect(meta.attribution.ko.length).toBeGreaterThan(0);
    }
  });

  it('validates bounds and rejects malformed inputs in makeVerseKey and parseVerseKey', () => {
    expect(makeVerseKey(40, 1)).toBe('40:1');
    expect(makeVerseKey(48, 35)).toBe('48:35');
    expect(() => makeVerseKey(40, 0)).toThrow(RangeError);
    expect(() => makeVerseKey(40, 50)).toThrow(RangeError);
    expect(() => makeVerseKey(48, 36)).toThrow(RangeError);
    expect(() => makeVerseKey(40, 1.5)).toThrow(RangeError);

    expect(parseVerseKey('43:13')).toEqual({ chapter: 43, verse: 13 });
    expect(parseVerseKey(' 47:12 ')).toEqual({ chapter: 47, verse: 12 });
    expect(parseVerseKey('39:1')).toBeNull();
    expect(parseVerseKey('40:0')).toBeNull();
    expect(parseVerseKey('40:50')).toBeNull();
    expect(parseVerseKey('48:36')).toBeNull();
    expect(parseVerseKey('abc')).toBeNull();
    expect(parseVerseKey('40:1.5')).toBeNull();
  });
});
