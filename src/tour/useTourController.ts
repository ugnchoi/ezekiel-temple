import { useEffect, useRef } from 'react';
import { AmbientSoundEngine } from '../audio/ambientSound';
import { NarrationEngine } from '../audio/narrationEngine';
import { useTempleStore } from '../store/useTempleStore';
import { getActiveVerseForTourProgress } from './chapterBookmarks';
import { TOUR_STOPS } from './tourStops';

/**
 * Orchestrates Web Speech narration, procedural Web Audio ambience,
 * auto-advance sequencing, and keyboard shortcuts for the 12-stop tour.
 */
export function useTourController(): void {
  const narrationRef = useRef<NarrationEngine | null>(null);
  const ambientRef = useRef<AmbientSoundEngine | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const activeKeyRef = useRef<string | null>(null);
  const prevStopIndexRef = useRef<number | null>(null);

  const tourActive = useTempleStore((s) => s.tourActive);
  const tourPlaying = useTempleStore((s) => s.tourPlaying);
  const tourStopIndex = useTempleStore((s) => s.tourStopIndex);
  const lang = useTempleStore((s) => s.lang);
  const tourRate = useTempleStore((s) => s.tourRate);
  const tourVoiceURI = useTempleStore((s) => s.tourVoiceURI);
  const tourVoiceMuted = useTempleStore((s) => s.tourVoiceMuted);
  const tourAmbientMuted = useTempleStore((s) => s.tourAmbientMuted);

  if (!narrationRef.current) {
    narrationRef.current = new NarrationEngine();
  }
  if (!ambientRef.current) {
    ambientRef.current = new AmbientSoundEngine();
  }

  // Cleanup engines on unmount
  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
      narrationRef.current?.stop();
      ambientRef.current?.dispose();
    };
  }, []);

  // Sync ambience mute state independently
  useEffect(() => {
    const ambient = ambientRef.current;
    if (!ambient) return;
    ambient.setMuted(!tourActive || !tourPlaying || tourAmbientMuted);
  }, [tourActive, tourPlaying, tourAmbientMuted]);

  // Trigger or pause narration + ambience per stop/lang/rate/voice changes
  useEffect(() => {
    const narration = narrationRef.current;
    const ambient = ambientRef.current;
    if (!narration || !ambient) return;

    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    if (!tourActive) {
      activeKeyRef.current = null;
      prevStopIndexRef.current = null;
      narration.stop();
      ambient.setMuted(true);
      return;
    }

    const stop = TOUR_STOPS[tourStopIndex];
    if (!stop) return;

    const speechKey = `${tourStopIndex}:${lang}:${tourRate}:${tourVoiceURI ?? 'auto'}:${tourVoiceMuted ? 'm' : 'u'}`;

    if (tourPlaying) {
      ambient.start(stop.ambient, tourAmbientMuted);
      ambient.setProfile(stop.ambient);

      if (prevStopIndexRef.current !== null && prevStopIndexRef.current !== tourStopIndex) {
        ambient.playTransitionChime();
      }
      prevStopIndexRef.current = tourStopIndex;

      if (activeKeyRef.current === speechKey) {
        narration.resume();
      } else {
        activeKeyRef.current = speechKey;
        narration.speak(stop.narration[lang], {
          lang,
          rate: tourRate,
          voiceURI: tourVoiceURI,
          muted: tourVoiceMuted,
          onProgress: (fraction, sentenceIndex) => {
            const store = useTempleStore.getState();
            store.setTourProgress(fraction);
            if (sentenceIndex !== store.tourSentenceIndex) {
              store.setTourSentenceIndex(sentenceIndex);
            }
            const nextVerseKey = getActiveVerseForTourProgress(stop.id, fraction);
            if (nextVerseKey !== store.activeVerseKey) {
              store.setActiveVerseKey(nextVerseKey);
            }
          },
          onEnd: () => {
            const state = useTempleStore.getState();
            if (!state.tourActive || !state.tourPlaying) return;
            if (state.tourAutoAdvance && state.tourStopIndex < TOUR_STOPS.length - 1) {
              advanceTimerRef.current = window.setTimeout(() => {
                const latest = useTempleStore.getState();
                if (latest.tourActive && latest.tourPlaying) {
                  latest.nextTourStop();
                }
              }, 1100);
            } else {
              state.setTourPlaying(false);
            }
          },
        });
      }
    } else {
      narration.pause();
    }
  }, [
    tourActive,
    tourPlaying,
    tourStopIndex,
    lang,
    tourRate,
    tourVoiceURI,
    tourVoiceMuted,
    tourAmbientMuted,
  ]);

  // Keyboard shortcuts while guided tour is open
  useEffect(() => {
    if (!tourActive) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      const state = useTempleStore.getState();
      if (e.code === 'Space') {
        e.preventDefault();
        state.setTourPlaying(!state.tourPlaying);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        state.nextTourStop();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        state.prevTourStop();
      } else if (e.code === 'Escape') {
        e.preventDefault();
        state.stopTour();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tourActive]);
}
