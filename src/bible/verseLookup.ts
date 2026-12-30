import type { Language } from '../spec/types';
import {
  getChapterMeta,
  getElementsForVerse,
  getSectionForVerse,
  getVersesForElement,
  makeVerseKey,
  parseVerseKey,
} from './chapterIndex';
import type { PrivateTranslationId } from './privateStore';
import { type ChapterVerseEntry, getPublicTranslationForLanguage } from './publicScripture';
import type { ChapterSectionMeta, EzekielChapter, TranslationId, VerseKey } from './types';

export interface ResolvedVerseReference {
  key: VerseKey;
  chapter: EzekielChapter;
  verse: number;
  section: ChapterSectionMeta | undefined;
  primaryElementId: string | null;
  elementIds: readonly string[];
}

export interface ElementScriptureAnchor {
  elementId: string;
  primaryVerseKey: VerseKey;
  chapter: EzekielChapter;
  verse: number;
  allVerseKeys: readonly VerseKey[];
  chapters: readonly EzekielChapter[];
}

export function resolveVerseToElements(
  chapter: EzekielChapter,
  verse: number,
): ResolvedVerseReference {
  const key = makeVerseKey(chapter, verse);
  const elementIds = getElementsForVerse(chapter, verse);
  const section = getSectionForVerse(chapter, verse);
  return {
    key,
    chapter,
    verse,
    section,
    primaryElementId: elementIds[0] ?? null,
    elementIds,
  };
}

export function resolveElementToScripture(elementId: string): ElementScriptureAnchor | null {
  const allVerseKeys = getVersesForElement(elementId);
  const primaryVerseKey = allVerseKeys[0];
  if (!primaryVerseKey) return null;

  const parsed = parseVerseKey(primaryVerseKey);
  if (!parsed) return null;

  const chapterSet = new Set<EzekielChapter>();
  for (const key of allVerseKeys) {
    const entry = parseVerseKey(key);
    if (entry) chapterSet.add(entry.chapter);
  }

  return {
    elementId,
    primaryVerseKey,
    chapter: parsed.chapter,
    verse: parsed.verse,
    allVerseKeys,
    chapters: Array.from(chapterSet),
  };
}

export function getPrimaryElementForChapter(chapter: EzekielChapter): string | null {
  const meta = getChapterMeta(chapter);
  for (const section of meta.sections) {
    const first = section.elementIds[0];
    if (first) return first;
  }
  return null;
}

export function filterChapterVersesByQuery(
  entries: readonly ChapterVerseEntry[],
  query: string,
): readonly ChapterVerseEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return entries;
  return entries.filter(
    (entry) =>
      entry.text.toLowerCase().includes(normalized) || entry.key.toLowerCase().includes(normalized),
  );
}

export function resolveActiveTranslation(
  preferred: TranslationId | null,
  lang: Language,
  availablePrivate: readonly PrivateTranslationId[],
): TranslationId {
  if (preferred === 'web' || preferred === 'krv') {
    return preferred;
  }
  if (preferred && availablePrivate.includes(preferred)) {
    return preferred;
  }
  return getPublicTranslationForLanguage(lang);
}
