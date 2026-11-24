import { create } from 'zustand';
import { getElementById } from '../spec/templeSpec';
import type {
  CubitStandardId,
  DisplayUnit,
  EnclosureMode,
  HeightPresetId,
  Language,
  ViewMode,
} from '../spec/types';

export interface FocusRequest {
  target: [number, number, number];
  offset: [number, number, number];
  nonce: number;
}

interface TempleStoreState {
  lang: Language;
  cubitStandard: CubitStandardId;
  enclosureMode: EnclosureMode;
  heightPreset: HeightPresetId;
  displayUnit: DisplayUnit;
  viewMode: ViewMode;
  selectedElementId: string | null;
  hoveredElementId: string | null;
  cutawayEnabled: boolean;
  cutawayHeightCubits: number;
  explodeAmount: number;
  showEdges: boolean;
  showRiver: boolean;
  showDimensions: boolean;
  sunTime: number;
  inspectorOpen: boolean;
  inspectorTab: 'inspect' | 'zones' | 'params';
  exportRequestCounter: number;
  exportStatus: 'idle' | 'exporting' | 'done';
  focusRequest: FocusRequest | null;

  setLang: (lang: Language) => void;
  setCubitStandard: (id: CubitStandardId) => void;
  setEnclosureMode: (mode: EnclosureMode) => void;
  setHeightPreset: (preset: HeightPresetId) => void;
  setDisplayUnit: (unit: DisplayUnit) => void;
  setViewMode: (mode: ViewMode) => void;
  selectElement: (id: string | null) => void;
  selectAndFocus: (id: string) => void;
  setHoveredElement: (id: string | null) => void;
  setCutawayEnabled: (enabled: boolean) => void;
  setCutawayHeightCubits: (cubits: number) => void;
  setExplodeAmount: (amount: number) => void;
  setShowEdges: (show: boolean) => void;
  setShowRiver: (show: boolean) => void;
  setShowDimensions: (show: boolean) => void;
  setSunTime: (hour: number) => void;
  setInspectorOpen: (open: boolean) => void;
  setInspectorTab: (tab: 'inspect' | 'zones' | 'params') => void;
  requestExportGlb: () => void;
  setExportStatus: (status: 'idle' | 'exporting' | 'done') => void;
  resetCamera: () => void;
}

export const useTempleStore = create<TempleStoreState>((set, get) => ({
  lang: 'en',
  cubitStandard: 'royal-52.5',
  enclosureMode: 'lxx-500-cubits',
  heightPreset: 'solomonic',
  displayUnit: 'cubits',
  viewMode: 'orbit',
  selectedElementId: null,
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
  exportRequestCounter: 0,
  exportStatus: 'idle',
  focusRequest: null,

  setLang: (lang) => set({ lang }),
  setCubitStandard: (cubitStandard) => set({ cubitStandard }),
  setEnclosureMode: (enclosureMode) => set({ enclosureMode }),
  setHeightPreset: (heightPreset) => set({ heightPreset }),
  setDisplayUnit: (displayUnit) => set({ displayUnit }),
  setViewMode: (viewMode) => set({ viewMode }),
  selectElement: (selectedElementId) =>
    set((state) => ({
      selectedElementId,
      inspectorOpen: selectedElementId ? true : state.inspectorOpen,
      inspectorTab: selectedElementId ? 'inspect' : state.inspectorTab,
    })),
  selectAndFocus: (id) => {
    const spec = getElementById(id);
    if (!spec) return;
    const prevNonce = get().focusRequest?.nonce ?? 0;
    set({
      selectedElementId: id,
      inspectorOpen: true,
      inspectorTab: 'inspect',
      viewMode: get().viewMode === 'walk' ? 'orbit' : get().viewMode,
      focusRequest: {
        target: spec.cameraTarget,
        offset: spec.cameraOffset,
        nonce: prevNonce + 1,
      },
    });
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
  requestExportGlb: () =>
    set((state) => ({
      exportRequestCounter: state.exportRequestCounter + 1,
      exportStatus: 'exporting',
    })),
  setExportStatus: (exportStatus) => set({ exportStatus }),
  resetCamera: () => {
    const prevNonce = get().focusRequest?.nonce ?? 0;
    set({
      viewMode: 'orbit',
      focusRequest: {
        target: [-20, 10, 0],
        offset: [255, 190, 260],
        nonce: prevNonce + 1,
      },
    });
  },
}));
