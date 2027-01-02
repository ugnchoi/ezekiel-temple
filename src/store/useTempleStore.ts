import { create } from 'zustand';
import { makeVerseKey, parseVerseKey } from '../bible/chapterIndex';
import type { EzekielChapter, TranslationId, VerseKey } from '../bible/types';
import { resolveElementToScripture, resolveVerseToElements } from '../bible/verseLookup';
import { getSacredNumberById } from '../spec/sacredNumbers';
import { getElementById } from '../spec/templeSpec';
import type {
  CubitStandardId,
  DisplayUnit,
  EnclosureMode,
  HeightPresetId,
  Language,
  ViewMode,
} from '../spec/types';
import { getChapterBookmark, getScriptureSpanForTourStop } from '../tour/chapterBookmarks';
import { TOUR_STOPS, type TourStop } from '../tour/tourStops';

export type InspectorTab = 'inspect' | 'scripture' | 'numbers' | 'zones' | 'params';

export interface FocusRequest {
  target: [number, number, number];
  offset: [number, number, number];
  nonce: number;
}

export interface PreTourSnapshot {
  viewMode: ViewMode;
  cutawayEnabled: boolean;
  cutawayHeightCubits: number;
  explodeAmount: number;
  showRiver: boolean;
}

function clampStopIndex(index: number): number {
  return Math.max(0, Math.min(TOUR_STOPS.length - 1, index));
}

function directivesForStop(stop: TourStop, fallbackCutawayHeight: number) {
  return {
    cutawayEnabled: stop.sceneDirectives?.cutawayEnabled ?? false,
    cutawayHeightCubits: stop.sceneDirectives?.cutawayHeightCubits ?? fallbackCutawayHeight,
    explodeAmount: stop.sceneDirectives?.explodeAmount ?? 0,
    showRiver: stop.sceneDirectives?.showRiver ?? true,
  };
}

interface TempleStoreState {
  lang: Language;
  cubitStandard: CubitStandardId;
  enclosureMode: EnclosureMode;
  heightPreset: HeightPresetId;
  displayUnit: DisplayUnit;
  viewMode: ViewMode;
  selectedElementId: string | null;
  highlightedElementIds: string[];
  activeSacredNumberId: string | null;
  hoveredElementId: string | null;
  cutawayEnabled: boolean;
  cutawayHeightCubits: number;
  explodeAmount: number;
  showEdges: boolean;
  showRiver: boolean;
  showDimensions: boolean;
  sunTime: number;
  inspectorOpen: boolean;
  inspectorTab: InspectorTab;
  scriptureChapter: EzekielChapter;
  activeVerseKey: VerseKey | null;
  scriptureTranslation: TranslationId | null;
  exportRequestCounter: number;
  exportStatus: 'idle' | 'exporting' | 'done';
  focusRequest: FocusRequest | null;

  // Audio-Assisted Guided Walkthrough state
  tourActive: boolean;
  tourPlaying: boolean;
  tourStopIndex: number;
  tourSentenceIndex: number;
  tourProgress: number;
  tourCameraFollow: boolean;
  tourVoiceMuted: boolean;
  tourAmbientMuted: boolean;
  tourRate: number;
  tourVoiceURI: string | null;
  tourAutoAdvance: boolean;
  tourCaptionsOpen: boolean;
  preTourSnapshot: PreTourSnapshot | null;

  setLang: (lang: Language) => void;
  setCubitStandard: (id: CubitStandardId) => void;
  setEnclosureMode: (mode: EnclosureMode) => void;
  setHeightPreset: (preset: HeightPresetId) => void;
  setDisplayUnit: (unit: DisplayUnit) => void;
  setViewMode: (mode: ViewMode) => void;
  selectElement: (id: string | null) => void;
  selectAndFocus: (id: string) => void;
  setHighlightedElements: (ids: string[]) => void;
  clearHighlightedElements: () => void;
  focusSacredNumber: (id: string) => void;
  setHoveredElement: (id: string | null) => void;
  setCutawayEnabled: (enabled: boolean) => void;
  setCutawayHeightCubits: (cubits: number) => void;
  setExplodeAmount: (amount: number) => void;
  setShowEdges: (show: boolean) => void;
  setShowRiver: (show: boolean) => void;
  setShowDimensions: (show: boolean) => void;
  setSunTime: (hour: number) => void;
  setInspectorOpen: (open: boolean) => void;
  setInspectorTab: (tab: InspectorTab) => void;
  setScriptureChapter: (chapter: EzekielChapter) => void;
  setActiveVerseKey: (key: VerseKey | null) => void;
  setScriptureTranslation: (id: TranslationId | null) => void;
  focusVerseInScene: (chapter: EzekielChapter, verse: number) => void;
  openScriptureForElement: (elementId: string) => void;
  requestExportGlb: () => void;
  setExportStatus: (status: 'idle' | 'exporting' | 'done') => void;
  resetCamera: () => void;

  // Audio-Assisted Guided Walkthrough actions
  startTour: (startIndex?: number) => void;
  stopTour: () => void;
  setTourPlaying: (playing: boolean) => void;
  goToTourStop: (index: number) => void;
  nextTourStop: () => void;
  prevTourStop: () => void;
  setTourSentenceIndex: (index: number) => void;
  setTourProgress: (progress: number) => void;
  jumpToChapterBookmark: (chapter: EzekielChapter) => void;
  setTourCameraFollow: (follow: boolean) => void;
  setTourVoiceMuted: (muted: boolean) => void;
  setTourAmbientMuted: (muted: boolean) => void;
  setTourRate: (rate: number) => void;
  setTourVoiceURI: (uri: string | null) => void;
  setTourAutoAdvance: (auto: boolean) => void;
  setTourCaptionsOpen: (open: boolean) => void;
}

export const useTempleStore = create<TempleStoreState>((set, get) => ({
  lang: 'en',
  cubitStandard: 'royal-52.5',
  enclosureMode: 'lxx-500-cubits',
  heightPreset: 'solomonic',
  displayUnit: 'cubits',
  viewMode: 'orbit',
  selectedElementId: null,
  highlightedElementIds: [],
  activeSacredNumberId: null,
  hoveredElementId: null,
  cutawayEnabled: false,
  cutawayHeightCubits: 14,
  explodeAmount: 0,
  showEdges: false,
  showRiver: true,
  showDimensions: true,
  sunTime: 10.2,
  inspectorOpen: true,
  inspectorTab: 'zones',
  scriptureChapter: 40,
  activeVerseKey: '40:1',
  scriptureTranslation: null,
  exportRequestCounter: 0,
  exportStatus: 'idle',
  focusRequest: null,

  tourActive: false,
  tourPlaying: false,
  tourStopIndex: 0,
  tourSentenceIndex: 0,
  tourProgress: 0,
  tourCameraFollow: true,
  tourVoiceMuted: false,
  tourAmbientMuted: false,
  tourRate: 1.0,
  tourVoiceURI: null,
  tourAutoAdvance: true,
  tourCaptionsOpen: true,
  preTourSnapshot: null,

  setLang: (lang) => set({ lang }),
  setCubitStandard: (cubitStandard) => set({ cubitStandard }),
  setEnclosureMode: (enclosureMode) => set({ enclosureMode }),
  setHeightPreset: (heightPreset) => set({ heightPreset }),
  setDisplayUnit: (displayUnit) => set({ displayUnit }),
  setViewMode: (viewMode) =>
    set((state) => ({
      viewMode,
      tourCameraFollow: state.tourActive && viewMode !== 'orbit' ? false : state.tourCameraFollow,
    })),
  selectElement: (selectedElementId) =>
    set((state) => {
      const anchor = selectedElementId ? resolveElementToScripture(selectedElementId) : null;
      return {
        selectedElementId,
        highlightedElementIds: [],
        activeSacredNumberId: null,
        inspectorOpen: selectedElementId ? true : state.inspectorOpen,
        inspectorTab: selectedElementId
          ? state.inspectorTab === 'scripture'
            ? 'scripture'
            : 'inspect'
          : state.inspectorTab,
        ...(anchor
          ? { scriptureChapter: anchor.chapter, activeVerseKey: anchor.primaryVerseKey }
          : {}),
      };
    }),
  selectAndFocus: (id) => {
    const spec = getElementById(id);
    if (!spec) return;
    const anchor = resolveElementToScripture(id);
    const prevNonce = get().focusRequest?.nonce ?? 0;
    set((state) => ({
      selectedElementId: id,
      highlightedElementIds: [],
      activeSacredNumberId: null,
      inspectorOpen: true,
      inspectorTab: state.inspectorTab === 'scripture' ? 'scripture' : 'inspect',
      viewMode: state.viewMode === 'walk' ? 'orbit' : state.viewMode,
      tourCameraFollow: state.tourActive ? false : state.tourCameraFollow,
      focusRequest: {
        target: spec.cameraTarget,
        offset: spec.cameraOffset,
        nonce: prevNonce + 1,
      },
      ...(anchor
        ? { scriptureChapter: anchor.chapter, activeVerseKey: anchor.primaryVerseKey }
        : {}),
    }));
  },
  setHighlightedElements: (highlightedElementIds) => set({ highlightedElementIds }),
  clearHighlightedElements: () => set({ highlightedElementIds: [], activeSacredNumberId: null }),
  focusSacredNumber: (id) => {
    const entry = getSacredNumberById(id);
    if (!entry) return;
    const prevNonce = get().focusRequest?.nonce ?? 0;
    set((state) => ({
      activeSacredNumberId: entry.id,
      highlightedElementIds: [...entry.elementIds],
      selectedElementId: entry.elementIds[0] ?? null,
      scriptureChapter: entry.chapter,
      activeVerseKey: entry.anchorVerseKey,
      viewMode: state.viewMode === 'walk' ? 'orbit' : state.viewMode,
      tourCameraFollow: state.tourActive ? false : state.tourCameraFollow,
      focusRequest: {
        target: entry.cameraTarget,
        offset: entry.cameraOffset,
        nonce: prevNonce + 1,
      },
    }));
  },
  setHoveredElement: (hoveredElementId) => set({ hoveredElementId }),
  setCutawayEnabled: (cutawayEnabled) => set({ cutawayEnabled }),
  setCutawayHeightCubits: (cutawayHeightCubits) => set({ cutawayHeightCubits }),
  setExplodeAmount: (explodeAmount) => set({ explodeAmount }),
  setShowEdges: (showEdges) => set({ showEdges }),
  setShowRiver: (showRiver) => set({ showRiver }),
  setShowDimensions: (showDimensions) => set({ showDimensions }),
  setSunTime: (sunTime) => set({ sunTime }),
  setInspectorOpen: (inspectorOpen) => set({ inspectorOpen }),
  setInspectorTab: (inspectorTab) => set({ inspectorTab }),
  setScriptureChapter: (scriptureChapter) =>
    set((state) => {
      const parsed = state.activeVerseKey ? parseVerseKey(state.activeVerseKey) : null;
      const keepActive = parsed !== null && parsed.chapter === scriptureChapter;
      return {
        scriptureChapter,
        activeVerseKey: keepActive ? state.activeVerseKey : makeVerseKey(scriptureChapter, 1),
      };
    }),
  setActiveVerseKey: (activeVerseKey) =>
    set((state) => {
      if (!activeVerseKey) return { activeVerseKey: null };
      const parsed = parseVerseKey(activeVerseKey);
      if (!parsed) return state;
      return {
        activeVerseKey,
        scriptureChapter: parsed.chapter,
      };
    }),
  setScriptureTranslation: (scriptureTranslation) => set({ scriptureTranslation }),
  focusVerseInScene: (chapter, verse) => {
    const resolved = resolveVerseToElements(chapter, verse);
    const spec = resolved.primaryElementId ? getElementById(resolved.primaryElementId) : undefined;
    const prevNonce = get().focusRequest?.nonce ?? 0;
    set((state) => ({
      scriptureChapter: chapter,
      activeVerseKey: resolved.key,
      ...(spec
        ? {
            selectedElementId: spec.id,
            viewMode: state.viewMode === 'walk' ? 'orbit' : state.viewMode,
            tourCameraFollow: state.tourActive ? false : state.tourCameraFollow,
            focusRequest: {
              target: spec.cameraTarget,
              offset: spec.cameraOffset,
              nonce: prevNonce + 1,
            },
          }
        : {}),
    }));
  },
  openScriptureForElement: (elementId) => {
    const anchor = resolveElementToScripture(elementId);
    if (!anchor) return;
    set({
      inspectorOpen: true,
      inspectorTab: 'scripture',
      scriptureChapter: anchor.chapter,
      activeVerseKey: anchor.primaryVerseKey,
    });
  },
  requestExportGlb: () =>
    set((state) => ({
      exportRequestCounter: state.exportRequestCounter + 1,
      exportStatus: 'exporting',
    })),
  setExportStatus: (exportStatus) => set({ exportStatus }),
  resetCamera: () => {
    const prevNonce = get().focusRequest?.nonce ?? 0;
    set((state) => ({
      viewMode: 'orbit',
      tourCameraFollow: state.tourActive ? false : state.tourCameraFollow,
      focusRequest: {
        target: [-20, 10, 0],
        offset: [255, 190, 260],
        nonce: prevNonce + 1,
      },
    }));
  },

  startTour: (startIndex = 0) => {
    const state = get();
    const clamped = clampStopIndex(startIndex);
    const stop = TOUR_STOPS[clamped];
    if (!stop) return;

    const snapshot: PreTourSnapshot = state.preTourSnapshot ?? {
      viewMode: state.viewMode,
      cutawayEnabled: state.cutawayEnabled,
      cutawayHeightCubits: state.cutawayHeightCubits,
      explodeAmount: state.explodeAmount,
      showRiver: state.showRiver,
    };

    const directives = directivesForStop(stop, snapshot.cutawayHeightCubits);
    const span = getScriptureSpanForTourStop(stop.id);

    set({
      preTourSnapshot: snapshot,
      tourActive: true,
      tourPlaying: true,
      tourStopIndex: clamped,
      tourSentenceIndex: 0,
      tourProgress: 0,
      tourCameraFollow: true,
      viewMode: 'orbit',
      selectedElementId: stop.elementId,
      inspectorOpen: true,
      inspectorTab: state.inspectorTab === 'scripture' ? 'scripture' : 'inspect',
      scriptureChapter: span.chapter,
      activeVerseKey: makeVerseKey(span.chapter, span.startVerse),
      ...directives,
      ...(stop.sceneDirectives?.sunTime !== undefined
        ? { sunTime: stop.sceneDirectives.sunTime }
        : {}),
    });
  },

  stopTour: () => {
    const snapshot = get().preTourSnapshot;
    set({
      tourActive: false,
      tourPlaying: false,
      tourSentenceIndex: 0,
      tourProgress: 0,
      tourCameraFollow: true,
      preTourSnapshot: null,
      ...(snapshot ?? {}),
    });
  },

  setTourPlaying: (tourPlaying) => set({ tourPlaying }),

  goToTourStop: (index) => {
    const state = get();
    const clamped = clampStopIndex(index);
    const stop = TOUR_STOPS[clamped];
    if (!stop) return;

    const baseCutaway = state.preTourSnapshot?.cutawayHeightCubits ?? 14;
    const directives = directivesForStop(stop, baseCutaway);
    const span = getScriptureSpanForTourStop(stop.id);

    set({
      tourStopIndex: clamped,
      tourSentenceIndex: 0,
      tourProgress: 0,
      tourCameraFollow: true,
      viewMode: 'orbit',
      selectedElementId: stop.elementId,
      inspectorOpen: true,
      inspectorTab: state.inspectorTab === 'scripture' ? 'scripture' : 'inspect',
      scriptureChapter: span.chapter,
      activeVerseKey: makeVerseKey(span.chapter, span.startVerse),
      ...directives,
      ...(stop.sceneDirectives?.sunTime !== undefined
        ? { sunTime: stop.sceneDirectives.sunTime }
        : {}),
    });
  },

  nextTourStop: () => {
    const { tourStopIndex, goToTourStop } = get();
    if (tourStopIndex < TOUR_STOPS.length - 1) {
      goToTourStop(tourStopIndex + 1);
    }
  },

  prevTourStop: () => {
    const { tourStopIndex, goToTourStop } = get();
    if (tourStopIndex > 0) {
      goToTourStop(tourStopIndex - 1);
    }
  },

  setTourSentenceIndex: (tourSentenceIndex) => set({ tourSentenceIndex }),
  setTourProgress: (tourProgress) => set({ tourProgress }),

  jumpToChapterBookmark: (chapter) => {
    const bookmark = getChapterBookmark(chapter);
    const state = get();
    if (state.tourActive) {
      state.goToTourStop(bookmark.tourStopIndex);
      set({
        scriptureChapter: bookmark.chapter,
        activeVerseKey: bookmark.anchorVerseKey,
        selectedElementId: bookmark.elementId,
      });
      return;
    }

    const spec = getElementById(bookmark.elementId);
    const prevNonce = state.focusRequest?.nonce ?? 0;
    set({
      inspectorOpen: true,
      inspectorTab: 'scripture',
      scriptureChapter: bookmark.chapter,
      activeVerseKey: bookmark.anchorVerseKey,
      ...(spec
        ? {
            selectedElementId: spec.id,
            viewMode: state.viewMode === 'walk' ? 'orbit' : state.viewMode,
            focusRequest: {
              target: spec.cameraTarget,
              offset: spec.cameraOffset,
              nonce: prevNonce + 1,
            },
          }
        : {}),
    });
  },

  setTourCameraFollow: (follow) =>
    set((state) => ({
      tourCameraFollow: follow,
      viewMode: follow ? 'orbit' : state.viewMode,
    })),

  setTourVoiceMuted: (tourVoiceMuted) => set({ tourVoiceMuted }),
  setTourAmbientMuted: (tourAmbientMuted) => set({ tourAmbientMuted }),
  setTourRate: (tourRate) => set({ tourRate }),
  setTourVoiceURI: (tourVoiceURI) => set({ tourVoiceURI }),
  setTourAutoAdvance: (tourAutoAdvance) => set({ tourAutoAdvance }),
  setTourCaptionsOpen: (tourCaptionsOpen) => set({ tourCaptionsOpen }),
}));
