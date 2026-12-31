import { afterEach, describe, expect, it } from 'vitest';
import {
  EZEKIEL_CHAPTER_VERSE_COUNTS,
  EZEKIEL_CHAPTERS,
  parseVerseKey,
} from '../../bible/chapterIndex';
import { getElementById } from '../../spec/templeSpec';
import { useTempleStore } from '../../store/useTempleStore';
import {
  CHAPTER_BOOKMARKS,
  getActiveVerseForTourProgress,
  TOUR_STOP_SCRIPTURE_MAP,
} from '../chapterBookmarks';
import { estimateSpeechDurationSec, splitIntoSentences, TOUR_STOPS } from '../tourStops';

describe('Ezekiel Temple 12-stop audio walkthrough specification', () => {
  afterEach(() => {
    useTempleStore.setState({
      tourActive: false,
      tourPlaying: false,
      tourStopIndex: 0,
      tourSentenceIndex: 0,
      tourProgress: 0,
      tourCameraFollow: true,
      preTourSnapshot: null,
      selectedElementId: null,
      inspectorOpen: true,
      inspectorTab: 'zones',
      scriptureChapter: 40,
      activeVerseKey: '40:1',
      focusRequest: null,
      viewMode: 'orbit',
    });
  });
  it('defines 12 sequential stops linked to valid TEMPLE_ELEMENTS', () => {
    expect(TOUR_STOPS).toHaveLength(12);
    const seenIds = new Set<string>();

    TOUR_STOPS.forEach((stop, idx) => {
      expect(stop.order).toBe(idx + 1);
      expect(seenIds.has(stop.id)).toBe(false);
      seenIds.add(stop.id);

      const element = getElementById(stop.elementId);
      expect(element).toBeDefined();

      expect(stop.title.en.trim().length).toBeGreaterThan(0);
      expect(stop.title.ko.trim().length).toBeGreaterThan(0);
      expect(stop.verses.en.trim().length).toBeGreaterThan(0);
      expect(stop.verses.ko.trim().length).toBeGreaterThan(0);
      expect(stop.narration.en.trim().length).toBeGreaterThan(30);
      expect(stop.narration.ko.trim().length).toBeGreaterThan(30);

      for (const vec of [
        stop.camera.fromPos,
        stop.camera.toPos,
        stop.camera.fromTarget,
        stop.camera.toTarget,
      ]) {
        expect(vec).toHaveLength(3);
        for (const n of vec) {
          expect(Number.isFinite(n)).toBe(true);
        }
      }
    });
  });

  it('splits English and Korean narration into non-empty sentences', () => {
    const enParts = splitIntoSentences(
      'First sentence here. Second question? Third exclamation! Trailing clause',
    );
    expect(enParts).toEqual([
      'First sentence here.',
      'Second question?',
      'Third exclamation!',
      'Trailing clause',
    ]);

    const koParts = splitIntoSentences(
      '첫 번째 문장입니다. 두 번째 문장도 이어집니다! 마지막 문장입니다.',
    );
    expect(koParts).toEqual([
      '첫 번째 문장입니다.',
      '두 번째 문장도 이어집니다!',
      '마지막 문장입니다.',
    ]);

    expect(splitIntoSentences('   ')).toEqual([]);
  });

  it('estimates realistic speech duration inversely scaled by playback rate', () => {
    const sample = TOUR_STOPS[0];
    expect(sample).toBeDefined();
    if (!sample) return;
    const normalEn = estimateSpeechDurationSec(sample.narration.en, 'en', 1.0);
    const fastEn = estimateSpeechDurationSec(sample.narration.en, 'en', 1.25);
    const slowKo = estimateSpeechDurationSec(sample.narration.ko, 'ko', 0.85);
    const normalKo = estimateSpeechDurationSec(sample.narration.ko, 'ko', 1.0);

    expect(normalEn).toBeGreaterThan(10);
    expect(fastEn).toBeLessThan(normalEn);
    expect(slowKo).toBeGreaterThan(normalKo);
    expect(estimateSpeechDurationSec('Short.', 'en', 1.0)).toBeGreaterThanOrEqual(5);
  });

  it('defines sequential chapter bookmarks for all 9 chapters (40..48)', () => {
    expect(CHAPTER_BOOKMARKS).toHaveLength(9);
    expect(CHAPTER_BOOKMARKS.map((b) => b.chapter)).toEqual([...EZEKIEL_CHAPTERS]);

    for (const bookmark of CHAPTER_BOOKMARKS) {
      const maxVerse = EZEKIEL_CHAPTER_VERSE_COUNTS[bookmark.chapter];
      expect(getElementById(bookmark.elementId)).toBeDefined();

      const parsed = parseVerseKey(bookmark.anchorVerseKey);
      expect(parsed).not.toBeNull();
      expect(parsed?.chapter).toBe(bookmark.chapter);

      expect(bookmark.verseRange.start).toBeGreaterThanOrEqual(1);
      expect(bookmark.verseRange.end).toBeGreaterThanOrEqual(bookmark.verseRange.start);
      expect(bookmark.verseRange.end).toBeLessThanOrEqual(maxVerse);

      expect(bookmark.tourStopIndex).toBeGreaterThanOrEqual(0);
      expect(bookmark.tourStopIndex).toBeLessThan(TOUR_STOPS.length);

      for (const n of [...bookmark.camera.pos, ...bookmark.camera.target]) {
        expect(Number.isFinite(n)).toBe(true);
      }
    }
  });

  it('maps every tour stop to a valid scripture span and resolves progress verses safely', () => {
    for (const stop of TOUR_STOPS) {
      const span = TOUR_STOP_SCRIPTURE_MAP[stop.id];
      expect(span).toBeDefined();
      if (!span) continue;
      const maxVerse = EZEKIEL_CHAPTER_VERSE_COUNTS[span.chapter];
      expect(span.startVerse).toBeGreaterThanOrEqual(1);
      expect(span.endVerse).toBeGreaterThanOrEqual(span.startVerse);
      expect(span.endVerse).toBeLessThanOrEqual(maxVerse);
    }

    expect(getActiveVerseForTourProgress('tour-06-altar', 0)).toBe('43:13');
    expect(getActiveVerseForTourProgress('tour-06-altar', 1)).toBe('43:17');
    expect(getActiveVerseForTourProgress('tour-06-altar', -0.5)).toBe('43:13');
    expect(getActiveVerseForTourProgress('tour-06-altar', 1.5)).toBe('43:17');
  });

  it('syncs tour stops and chapter bookmarks cleanly inside useTempleStore', () => {
    useTempleStore.getState().startTour(5);
    let state = useTempleStore.getState();
    expect(state.scriptureChapter).toBe(43);
    expect(state.activeVerseKey).toBe('43:13');
    expect(state.tourSentenceIndex).toBe(0);

    useTempleStore.getState().jumpToChapterBookmark(46);
    state = useTempleStore.getState();
    expect(state.scriptureChapter).toBe(46);
    expect(state.activeVerseKey).toBe('46:21');
    expect(state.selectedElementId).toBe('corner-kitchens');
  });
});
