import { makeVerseKey } from '../bible/chapterIndex';
import type { EzekielChapter, VerseKey } from '../bible/types';
import type { BilingualText } from '../spec/types';

export interface ChapterBookmark {
  chapter: EzekielChapter;
  label: BilingualText;
  title: BilingualText;
  elementId: string;
  anchorVerseKey: VerseKey;
  verseRange: { start: number; end: number };
  tourStopIndex: number;
  camera: {
    pos: [number, number, number];
    target: [number, number, number];
  };
}

export interface TourStopScriptureSpan {
  chapter: EzekielChapter;
  startVerse: number;
  endVerse: number;
}

export const CHAPTER_BOOKMARKS: readonly ChapterBookmark[] = [
  {
    chapter: 40,
    label: { en: 'Ch. 40', ko: '40장' },
    title: { en: 'Outer Wall, Gates & Courts', ko: '외곽 담장, 문간과 뜰' },
    elementId: 'outer-wall',
    anchorVerseKey: '40:1',
    verseRange: { start: 1, end: 5 },
    tourStopIndex: 0,
    camera: { pos: [360, 210, 280], target: [-20, 12, 0] },
  },
  {
    chapter: 41,
    label: { en: 'Ch. 41', ko: '41장' },
    title: { en: 'Sanctuary & Side Chambers', ko: '성소와 삼층 골방' },
    elementId: 'sanctuary-hekhal',
    anchorVerseKey: '41:1',
    verseRange: { start: 1, end: 4 },
    tourStopIndex: 7,
    camera: { pos: [-105, 52, 58], target: [-110, 18, 0] },
  },
  {
    chapter: 42,
    label: { en: 'Ch. 42', ko: '42장' },
    title: { en: 'Priests’ Blocks & Outer Scale', ko: '제사장의 방과 외곽 측량' },
    elementId: 'priests-blocks',
    anchorVerseKey: '42:1',
    verseRange: { start: 1, end: 5 },
    tourStopIndex: 10,
    camera: { pos: [-115, 48, -130], target: [-100, 14, -72] },
  },
  {
    chapter: 43,
    label: { en: 'Ch. 43', ko: '43장' },
    title: { en: 'Glory & Altar of Burnt Offering', ko: '여호와의 영광과 번제단' },
    elementId: 'altar-burnt-offering',
    anchorVerseKey: '43:13',
    verseRange: { start: 13, end: 17 },
    tourStopIndex: 5,
    camera: { pos: [22, 13, 18], target: [0, 12, 0] },
  },
  {
    chapter: 44,
    label: { en: 'Ch. 44', ko: '44장' },
    title: { en: 'Sealed East Gate & Ordinances', ko: '닫힌 동문과 제사장 규례' },
    elementId: 'gate-outer-east',
    anchorVerseKey: '44:1',
    verseRange: { start: 1, end: 3 },
    tourStopIndex: 1,
    camera: { pos: [268, 12, 16], target: [222, 8, 0] },
  },
  {
    chapter: 45,
    label: { en: 'Ch. 45', ko: '45장' },
    title: { en: 'Holy District & 50c Migrash', ko: '거룩한 구역과 50규빗 빈 땅' },
    elementId: 'outer-wall',
    anchorVerseKey: '45:2',
    verseRange: { start: 1, end: 2 },
    tourStopIndex: 0,
    camera: { pos: [340, 200, 260], target: [0, 10, 0] },
  },
  {
    chapter: 46,
    label: { en: 'Ch. 46', ko: '46장' },
    title: { en: 'Corner Kitchens & Gate Rules', ko: '네 모퉁이 부엌과 출입 규례' },
    elementId: 'corner-kitchens',
    anchorVerseKey: '46:21',
    verseRange: { start: 21, end: 24 },
    tourStopIndex: 3,
    camera: { pos: [182, 26, -182], target: [224, 5, -229] },
  },
  {
    chapter: 47,
    label: { en: 'Ch. 47', ko: '47장' },
    title: { en: 'River from the Threshold', ko: '성전 문지방의 생명수 강' },
    elementId: 'temple-river',
    anchorVerseKey: '47:1',
    verseRange: { start: 1, end: 5 },
    tourStopIndex: 11,
    camera: { pos: [315, 48, 82], target: [280, 4, 24] },
  },
  {
    chapter: 48,
    label: { en: 'Ch. 48', ko: '48장' },
    title: { en: 'Sacred Oblation & 12-Gate City', ko: '거룩한 땅과 열두 문 성읍' },
    elementId: 'outer-wall',
    anchorVerseKey: '48:8',
    verseRange: { start: 8, end: 12 },
    tourStopIndex: 0,
    camera: { pos: [390, 230, 300], target: [0, 8, 0] },
  },
];

export const TOUR_STOP_SCRIPTURE_MAP: Readonly<Record<string, TourStopScriptureSpan>> = {
  'tour-01-outer-wall': { chapter: 40, startVerse: 1, endVerse: 5 },
  'tour-02-east-gate': { chapter: 44, startVerse: 1, endVerse: 3 },
  'tour-03-north-gate-chambers': { chapter: 40, startVerse: 17, endVerse: 23 },
  'tour-04-kitchens': { chapter: 46, startVerse: 21, endVerse: 24 },
  'tour-05-inner-north-gate': { chapter: 40, startVerse: 35, endVerse: 43 },
  'tour-06-altar': { chapter: 43, startVerse: 13, endVerse: 17 },
  'tour-07-ulam': { chapter: 40, startVerse: 48, endVerse: 49 },
  'tour-08-hekhal-debir': { chapter: 41, startVerse: 1, endVerse: 4 },
  'tour-09-side-chambers': { chapter: 41, startVerse: 5, endVerse: 11 },
  'tour-10-western-building': { chapter: 41, startVerse: 12, endVerse: 15 },
  'tour-11-priests-blocks': { chapter: 42, startVerse: 1, endVerse: 14 },
  'tour-12-river': { chapter: 47, startVerse: 1, endVerse: 12 },
};

const DEFAULT_SCRIPTURE_SPAN: TourStopScriptureSpan = {
  chapter: 40,
  startVerse: 1,
  endVerse: 5,
};

export function getChapterBookmark(chapter: EzekielChapter): ChapterBookmark {
  const bookmark = CHAPTER_BOOKMARKS.find((entry) => entry.chapter === chapter);
  if (!bookmark) {
    throw new RangeError(`Missing chapter bookmark for Ezekiel ${chapter}`);
  }
  return bookmark;
}

export function getScriptureSpanForTourStop(stopId: string): TourStopScriptureSpan {
  return TOUR_STOP_SCRIPTURE_MAP[stopId] ?? DEFAULT_SCRIPTURE_SPAN;
}

export function getChapterForTourStop(stopId: string): EzekielChapter {
  return getScriptureSpanForTourStop(stopId).chapter;
}

export function getActiveVerseForTourProgress(stopId: string, progressFraction: number): VerseKey {
  const span = getScriptureSpanForTourStop(stopId);
  const clamped = Math.max(
    0,
    Math.min(1, Number.isFinite(progressFraction) ? progressFraction : 0),
  );
  const count = span.endVerse - span.startVerse + 1;
  const offset = Math.min(count - 1, Math.floor(clamped * count));
  return makeVerseKey(span.chapter, span.startVerse + offset);
}
