import type { BilingualText, Language, ZoneId } from '../spec/types';

export type EzekielChapter = 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48;

export type TranslationId = 'web' | 'krv' | 'esv' | 'nkrv';

export type VerseKey = `${EzekielChapter}:${number}`;

export type TranslationStorageScope = 'bundled' | 'private-local';

export interface TranslationMeta {
  id: TranslationId;
  lang: Language;
  badge: string;
  name: BilingualText;
  isPublicDomain: boolean;
  storageScope: TranslationStorageScope;
  attribution: BilingualText;
  sourceUrl?: string;
}

export interface ScriptureDataset {
  translationId: TranslationId;
  book: 'Ezekiel';
  version?: string;
  verses: Partial<Record<VerseKey, string>>;
}

export interface CompleteScriptureDataset {
  translationId: TranslationId;
  book: 'Ezekiel';
  version?: string;
  verses: Record<VerseKey, string>;
}

export type ChapterSectionKind =
  | 'architecture'
  | 'furnishing'
  | 'ordinance'
  | 'vision'
  | 'geography';

export interface ChapterSectionMeta {
  id: string;
  chapter: EzekielChapter;
  startVerse: number;
  endVerse: number;
  title: BilingualText;
  elementIds: readonly string[];
  zoneIds: readonly ZoneId[];
  kind: ChapterSectionKind;
  keyMeasurements?: readonly string[];
}

export interface ChapterMeta {
  chapter: EzekielChapter;
  verseCount: number;
  title: BilingualText;
  summary: BilingualText;
  sections: readonly ChapterSectionMeta[];
}

export interface VerseCrossLinkIndex {
  verseToElements: ReadonlyMap<VerseKey, readonly string[]>;
  elementToVerses: ReadonlyMap<string, readonly VerseKey[]>;
  verseToSection: ReadonlyMap<VerseKey, ChapterSectionMeta>;
}
