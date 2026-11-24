import { describe, expect, it } from 'vitest';
import { getElementById } from '../../spec/templeSpec';
import { estimateSpeechDurationSec, splitIntoSentences, TOUR_STOPS } from '../tourStops';

describe('Ezekiel Temple 12-stop audio walkthrough specification', () => {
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
});
