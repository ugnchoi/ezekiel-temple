import type { Language } from '../spec/types';
import {
  EZEKIEL_CHAPTER_VERSE_COUNTS,
  getAllVerseKeys,
  makeVerseKey,
  TRANSLATION_CATALOG,
} from './chapterIndex';
import type { CompleteScriptureDataset, EzekielChapter, TranslationId, VerseKey } from './types';

export type PublicTranslationId = 'web' | 'krv';

export interface ChapterVerseEntry {
  verse: number;
  key: VerseKey;
  text: string;
}

const datasetCache = new Map<PublicTranslationId, CompleteScriptureDataset>();

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validateScriptureDataset(
  raw: unknown,
  expectedTranslation?: TranslationId,
): CompleteScriptureDataset {
  if (!isPlainObject(raw)) {
    throw new Error('Scripture dataset must be a plain JSON object.');
  }

  const { book, translationId, version, verses } = raw;

  if (book !== 'Ezekiel') {
    throw new Error(`Invalid scripture book "${String(book)}"; expected "Ezekiel".`);
  }

  if (typeof translationId !== 'string' || !(translationId in TRANSLATION_CATALOG)) {
    throw new Error(`Unknown translationId "${String(translationId)}".`);
  }

  const typedTranslationId = translationId as TranslationId;
  if (expectedTranslation && typedTranslationId !== expectedTranslation) {
    throw new Error(
      `Translation mismatch: expected "${expectedTranslation}", received "${typedTranslationId}".`,
    );
  }

  if (!isPlainObject(verses)) {
    throw new Error('Scripture dataset "verses" field must be an object.');
  }

  const expectedKeys = getAllVerseKeys();
  const actualKeys = Object.keys(verses);
  if (actualKeys.length !== expectedKeys.length) {
    throw new Error(
      `Expected ${expectedKeys.length} verses for Ezekiel 40–48, received ${actualKeys.length}.`,
    );
  }

  const normalizedVerses = {} as Record<VerseKey, string>;
  for (const key of expectedKeys) {
    const value = verses[key];
    if (typeof value !== 'string') {
      throw new Error(`Missing or non-string verse text for Ezekiel ${key}.`);
    }
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      throw new Error(`Empty verse text for Ezekiel ${key}.`);
    }
    normalizedVerses[key] = trimmed;
  }

  const dataset: CompleteScriptureDataset = {
    translationId: typedTranslationId,
    book: 'Ezekiel',
    verses: normalizedVerses,
  };
  if (typeof version === 'string' && version.trim().length > 0) {
    dataset.version = version.trim();
  }
  return dataset;
}

export async function loadPublicScripture(
  translationId: PublicTranslationId,
): Promise<CompleteScriptureDataset> {
  const cached = datasetCache.get(translationId);
  if (cached) {
    return cached;
  }

  const mod =
    translationId === 'web'
      ? await import('./data/web-ezek-40-48.json')
      : await import('./data/krv-ezek-40-48.json');

  const validated = validateScriptureDataset(mod.default, translationId);
  datasetCache.set(translationId, validated);
  return validated;
}

export function getPublicTranslationForLanguage(lang: Language): PublicTranslationId {
  return lang === 'ko' ? 'krv' : 'web';
}

export function getVerseText(
  dataset: CompleteScriptureDataset,
  chapter: EzekielChapter,
  verse: number,
): string {
  const key = makeVerseKey(chapter, verse);
  const text = dataset.verses[key];
  if (typeof text !== 'string') {
    throw new Error(`Missing verse text for Ezekiel ${key} in "${dataset.translationId}".`);
  }
  return text;
}

export function getChapterVerses(
  dataset: CompleteScriptureDataset,
  chapter: EzekielChapter,
): readonly ChapterVerseEntry[] {
  const count = EZEKIEL_CHAPTER_VERSE_COUNTS[chapter];
  const entries: ChapterVerseEntry[] = [];
  for (let verse = 1; verse <= count; verse += 1) {
    const key = makeVerseKey(chapter, verse);
    const text = dataset.verses[key];
    if (typeof text !== 'string') {
      throw new Error(`Missing verse text for Ezekiel ${key} in "${dataset.translationId}".`);
    }
    entries.push({
      verse,
      key,
      text,
    });
  }
  return entries;
}
