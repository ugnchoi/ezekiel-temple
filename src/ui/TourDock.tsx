import {
  Captions,
  ChevronLeft,
  ChevronRight,
  Compass,
  Pause,
  Play,
  Repeat,
  ScrollText,
  Volume2,
  VolumeX,
  Wind,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getAvailableVoices } from '../audio/narrationEngine';
import { makeVerseKey, TRANSLATION_CATALOG } from '../bible/chapterIndex';
import {
  listImportedPrivateTranslations,
  loadPrivateScripture,
  type PrivateTranslationId,
} from '../bible/privateStore';
import { loadPublicScripture } from '../bible/publicScripture';
import type { CompleteScriptureDataset } from '../bible/types';
import { resolveActiveTranslation } from '../bible/verseLookup';
import { useTempleStore } from '../store/useTempleStore';
import { CHAPTER_BOOKMARKS, getScriptureSpanForTourStop } from '../tour/chapterBookmarks';
import { splitIntoSentences, TOUR_STOPS } from '../tour/tourStops';

const PLAYBACK_RATES = [0.85, 1.0, 1.15, 1.25] as const;

export function TourDock() {
  const lang = useTempleStore((s) => s.lang);
  const tourActive = useTempleStore((s) => s.tourActive);
  const tourPlaying = useTempleStore((s) => s.tourPlaying);
  const tourStopIndex = useTempleStore((s) => s.tourStopIndex);
  const tourSentenceIndex = useTempleStore((s) => s.tourSentenceIndex);
  const tourProgress = useTempleStore((s) => s.tourProgress);
  const scriptureChapter = useTempleStore((s) => s.scriptureChapter);
  const activeVerseKey = useTempleStore((s) => s.activeVerseKey);
  const scriptureTranslation = useTempleStore((s) => s.scriptureTranslation);
  const tourCameraFollow = useTempleStore((s) => s.tourCameraFollow);
  const tourVoiceMuted = useTempleStore((s) => s.tourVoiceMuted);
  const tourAmbientMuted = useTempleStore((s) => s.tourAmbientMuted);
  const tourRate = useTempleStore((s) => s.tourRate);
  const tourVoiceURI = useTempleStore((s) => s.tourVoiceURI);
  const tourAutoAdvance = useTempleStore((s) => s.tourAutoAdvance);
  const tourCaptionsOpen = useTempleStore((s) => s.tourCaptionsOpen);

  const stopTour = useTempleStore((s) => s.stopTour);
  const setTourPlaying = useTempleStore((s) => s.setTourPlaying);
  const goToTourStop = useTempleStore((s) => s.goToTourStop);
  const nextTourStop = useTempleStore((s) => s.nextTourStop);
  const prevTourStop = useTempleStore((s) => s.prevTourStop);
  const jumpToChapterBookmark = useTempleStore((s) => s.jumpToChapterBookmark);
  const setInspectorOpen = useTempleStore((s) => s.setInspectorOpen);
  const setInspectorTab = useTempleStore((s) => s.setInspectorTab);
  const setTourCameraFollow = useTempleStore((s) => s.setTourCameraFollow);
  const setTourVoiceMuted = useTempleStore((s) => s.setTourVoiceMuted);
  const setTourAmbientMuted = useTempleStore((s) => s.setTourAmbientMuted);
  const setTourRate = useTempleStore((s) => s.setTourRate);
  const setTourVoiceURI = useTempleStore((s) => s.setTourVoiceURI);
  const setTourAutoAdvance = useTempleStore((s) => s.setTourAutoAdvance);
  const setTourCaptionsOpen = useTempleStore((s) => s.setTourCaptionsOpen);

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [importedPrivate, setImportedPrivate] = useState<PrivateTranslationId[]>([]);
  const [scriptureDataset, setScriptureDataset] = useState<CompleteScriptureDataset | null>(null);

  const activeTranslation = resolveActiveTranslation(scriptureTranslation, lang, importedPrivate);

  useEffect(() => {
    const refresh = () => setVoices(getAvailableVoices(lang));
    refresh();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', refresh);
      return () => window.speechSynthesis.removeEventListener('voiceschanged', refresh);
    }
    return undefined;
  }, [lang]);

  useEffect(() => {
    if (!tourActive) return;
    let active = true;
    listImportedPrivateTranslations()
      .then((list) => {
        if (active) setImportedPrivate(list);
      })
      .catch(() => {
        if (active) setImportedPrivate([]);
      });
    return () => {
      active = false;
    };
  }, [tourActive]);

  useEffect(() => {
    if (!tourActive || !tourCaptionsOpen) return;
    let active = true;
    const promise =
      activeTranslation === 'web' || activeTranslation === 'krv'
        ? loadPublicScripture(activeTranslation)
        : loadPrivateScripture(activeTranslation).then((record) => record?.dataset ?? null);

    promise
      .then((loaded) => {
        if (active) setScriptureDataset(loaded);
      })
      .catch(() => {
        if (active) setScriptureDataset(null);
      });

    return () => {
      active = false;
    };
  }, [tourActive, tourCaptionsOpen, activeTranslation]);

  const stop = TOUR_STOPS[tourStopIndex] ?? TOUR_STOPS[0];
  const sentences = useMemo(
    () => (stop ? splitIntoSentences(stop.narration[lang]) : []),
    [stop, lang],
  );

  if (!tourActive || !stop) return null;

  const stopSpan = getScriptureSpanForTourStop(stop.id);
  const fallbackVerseKey = makeVerseKey(stopSpan.chapter, stopSpan.startVerse);
  const captionVerseKey =
    activeVerseKey && scriptureDataset?.verses[activeVerseKey] ? activeVerseKey : fallbackVerseKey;
  const captionVerseText = scriptureDataset?.verses[captionVerseKey] ?? null;
  const translationBadge = TRANSLATION_CATALOG[activeTranslation].badge;

  const cycleRate = () => {
    const idx = PLAYBACK_RATES.indexOf(tourRate as (typeof PLAYBACK_RATES)[number]);
    const next = PLAYBACK_RATES[(idx + 1) % PLAYBACK_RATES.length] ?? 1.0;
    setTourRate(next);
  };

  return (
    <section
      aria-label={lang === 'ko' ? '음성 안내 투어 컨트롤' : 'Audio-assisted walkthrough controls'}
      className="pointer-events-auto w-[min(700px,calc(100vw-2rem))] rounded-md border border-[var(--border-hairline)] bg-[var(--bg-panel)] px-4 py-3 shadow-2xl backdrop-blur-md"
    >
      {/* Header Row: Stop index, title, scripture ref, follow-camera & exit */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tabular rounded border border-[#c89d54]/45 bg-[#c89d54]/14 px-1.5 py-0.5 text-[11px] font-medium text-[#f7d58b]">
              {stop.order} / {TOUR_STOPS.length}
            </span>
            <span className="font-mono-tabular text-[11px] text-[#c89d54]">
              {stop.verses[lang]}
            </span>
          </div>
          <h2 className="font-display mt-1 truncate text-lg leading-tight text-[#f0ebe1]">
            {stop.title[lang]}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setInspectorOpen(true);
              setInspectorTab('scripture');
            }}
            className="flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[#111418] px-2 py-1 text-[11px] font-medium text-[#d6d0c4] transition-colors hover:border-[#c89d54]/50 hover:text-[#f7d58b]"
          >
            <ScrollText className="h-3.5 w-3.5" />
            <span>{lang === 'ko' ? '성경 보기' : 'Scripture'}</span>
          </button>
          {!tourCameraFollow && (
            <button
              type="button"
              onClick={() => setTourCameraFollow(true)}
              className="flex items-center gap-1 rounded border border-[#c89d54]/55 bg-[#c89d54]/18 px-2 py-1 text-[11px] font-medium text-[#f7d58b] transition-colors hover:bg-[#c89d54]/28"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{lang === 'ko' ? '투어 시점 복귀' : 'Follow camera'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={stopTour}
            title={lang === 'ko' ? '투어 종료 (Esc)' : 'Exit walkthrough (Esc)'}
            aria-label={lang === 'ko' ? '투어 종료' : 'Exit walkthrough'}
            className="rounded border border-[var(--border-hairline)] bg-[#111418] p-1 text-[#a8a298] transition-colors hover:text-[#f0ebe1]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Chapter 40–48 Quick-Jump Bar */}
      <div className="mt-2 flex items-center gap-1 overflow-x-auto">
        {CHAPTER_BOOKMARKS.map((bookmark) => {
          const isActive = bookmark.chapter === scriptureChapter;
          return (
            <button
              key={bookmark.chapter}
              type="button"
              onClick={() => jumpToChapterBookmark(bookmark.chapter)}
              title={`${bookmark.label[lang]} — ${bookmark.title[lang]}`}
              aria-label={`${bookmark.label[lang]} — ${bookmark.title[lang]}`}
              className={`font-mono-tabular shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-medium transition-colors ${
                isActive
                  ? 'border-[#c89d54]/60 bg-[#c89d54]/22 text-[#f7d58b]'
                  : 'border-[var(--border-hairline)] bg-[#111418]/70 text-[#a8a298] hover:text-[#f0ebe1]'
              }`}
            >
              {bookmark.chapter}
            </button>
          );
        })}
      </div>

      {/* Synchronized Narration & Live Scripture Captions */}
      {tourCaptionsOpen && (
        <div className="mt-2 space-y-2 rounded border border-[var(--border-hairline)] bg-[#111418]/75 px-3 py-2">
          <p className="text-[13px] leading-relaxed text-[#d6d0c4]">
            {sentences.map((sentence, idx) => (
              <span
                key={`${stop.id}-${sentence}`}
                className={
                  idx === tourSentenceIndex ? 'text-[#f7d58b] transition-colors' : 'text-[#c9c3b8]'
                }
              >
                {sentence}
                {idx < sentences.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
          {captionVerseText && (
            <div className="border-t border-[var(--border-hairline)] pt-1.5 text-[11px] leading-relaxed text-[#dfd9cc]">
              <span className="font-mono-tabular mr-1.5 rounded border border-[#c89d54]/40 bg-[#c89d54]/12 px-1 py-0.5 text-[10px] font-medium text-[#f7d58b]">
                {lang === 'ko' ? `겔 ${captionVerseKey}` : `Ezek ${captionVerseKey}`}
              </span>
              <span className="mr-1.5 text-[10px] text-[#a8a298]">{translationBadge}</span>
              <span>{captionVerseText}</span>
            </div>
          )}
        </div>
      )}

      {/* Progress Bar & 12 Chapter Scrubber Dots */}
      <div className="mt-3">
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-[#c89d54] transition-[width] duration-100 ease-linear"
            style={{ width: `${Math.round(tourProgress * 100)}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between gap-1">
          {TOUR_STOPS.map((item, idx) => {
            const isCurrent = idx === tourStopIndex;
            const isDone = idx < tourStopIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goToTourStop(idx)}
                title={`${item.order}. ${item.title[lang]}`}
                aria-label={`${item.order}. ${item.title[lang]}`}
                className="group flex flex-1 flex-col items-center py-0.5"
              >
                <span
                  className={`h-2 w-full rounded-full transition-colors ${
                    isCurrent
                      ? 'bg-[#c89d54]'
                      : isDone
                        ? 'bg-[#c89d54]/45 group-hover:bg-[#c89d54]/75'
                        : 'bg-white/15 group-hover:bg-white/35'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Transport & Audio Controls */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={prevTourStop}
            disabled={tourStopIndex === 0}
            title={lang === 'ko' ? '이전 구간 (←)' : 'Previous stop (←)'}
            aria-label={lang === 'ko' ? '이전 구간' : 'Previous stop'}
            className="rounded border border-[var(--border-hairline)] bg-[#111418] p-1.5 text-[#f0ebe1] transition-colors hover:bg-white/8 disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setTourPlaying(!tourPlaying)}
            aria-label={
              tourPlaying ? (lang === 'ko' ? '일시정지' : 'Pause') : lang === 'ko' ? '재생' : 'Play'
            }
            className="flex items-center gap-1.5 rounded bg-[#c89d54] px-3 py-1.5 text-xs font-semibold text-[#14171b] transition-colors hover:bg-[#d7ad63]"
          >
            {tourPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>
              {tourPlaying
                ? lang === 'ko'
                  ? '일시정지'
                  : 'Pause'
                : lang === 'ko'
                  ? '재생'
                  : 'Play'}
            </span>
          </button>

          <button
            type="button"
            onClick={nextTourStop}
            disabled={tourStopIndex === TOUR_STOPS.length - 1}
            title={lang === 'ko' ? '다음 구간 (→)' : 'Next stop (→)'}
            aria-label={lang === 'ko' ? '다음 구간' : 'Next stop'}
            className="rounded border border-[var(--border-hairline)] bg-[#111418] p-1.5 text-[#f0ebe1] transition-colors hover:bg-white/8 disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={cycleRate}
            title={lang === 'ko' ? '낭독 속도' : 'Narration speed'}
            className="font-mono-tabular rounded border border-[var(--border-hairline)] bg-[#111418] px-2 py-1 text-[11px] font-medium text-[#f0ebe1] hover:bg-white/8"
          >
            {tourRate.toFixed(2).replace(/\.00$/, '.0')}x
          </button>

          <button
            type="button"
            onClick={() => setTourVoiceMuted(!tourVoiceMuted)}
            title={lang === 'ko' ? '음성 음소거' : 'Mute narration'}
            className={`flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
              !tourVoiceMuted
                ? 'border-[#c89d54]/55 bg-[#c89d54]/14 text-[#f7d58b]'
                : 'border-[var(--border-hairline)] bg-[#111418] text-[#a8a298] hover:text-[#f0ebe1]'
            }`}
          >
            {tourVoiceMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
            <span>{lang === 'ko' ? '음성' : 'Voice'}</span>
          </button>

          <button
            type="button"
            onClick={() => setTourAmbientMuted(!tourAmbientMuted)}
            title={lang === 'ko' ? '배경 공간음' : 'Ambient soundscape'}
            className={`flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
              !tourAmbientMuted
                ? 'border-[#4fa6a8]/55 bg-[#4fa6a8]/14 text-[#9ad8da]'
                : 'border-[var(--border-hairline)] bg-[#111418] text-[#a8a298] hover:text-[#f0ebe1]'
            }`}
          >
            <Wind className="h-3.5 w-3.5" />
            <span>{lang === 'ko' ? '공간음' : 'Ambience'}</span>
          </button>

          <button
            type="button"
            onClick={() => setTourAutoAdvance(!tourAutoAdvance)}
            title={lang === 'ko' ? '자동 다음 이동' : 'Auto-advance stops'}
            className={`flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
              tourAutoAdvance
                ? 'border-[#c89d54]/55 bg-[#c89d54]/14 text-[#f7d58b]'
                : 'border-[var(--border-hairline)] bg-[#111418] text-[#a8a298] hover:text-[#f0ebe1]'
            }`}
          >
            <Repeat className="h-3.5 w-3.5" />
            <span>{lang === 'ko' ? '연속' : 'Auto'}</span>
          </button>

          <button
            type="button"
            onClick={() => setTourCaptionsOpen(!tourCaptionsOpen)}
            title={lang === 'ko' ? '자막 표시' : 'Toggle captions'}
            className={`flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
              tourCaptionsOpen
                ? 'border-white/25 bg-white/12 text-[#f0ebe1]'
                : 'border-[var(--border-hairline)] bg-[#111418] text-[#a8a298] hover:text-[#f0ebe1]'
            }`}
          >
            <Captions className="h-3.5 w-3.5" />
            <span>CC</span>
          </button>

          {voices.length > 1 && (
            <select
              value={tourVoiceURI ?? ''}
              onChange={(e) => setTourVoiceURI(e.target.value || null)}
              aria-label={lang === 'ko' ? '음성 선택' : 'Select voice'}
              className="max-w-[130px] truncate rounded border border-[var(--border-hairline)] bg-[#111418] px-2 py-1 text-[11px] text-[#f0ebe1] outline-none focus:border-[#c89d54]"
            >
              <option value="">{lang === 'ko' ? '자동 음성' : 'Auto voice'}</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>
    </section>
  );
}
