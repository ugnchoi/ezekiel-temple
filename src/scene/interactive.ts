import type { ThreeEvent } from '@react-three/fiber';
import { getElementById } from '../spec/templeSpec';
import { useTempleStore } from '../store/useTempleStore';
import { TEMPLE_MATERIALS } from './materials';

export function buildElementUserData(elementId: string, extra?: Record<string, unknown>) {
  const spec = getElementById(elementId);
  if (!spec) {
    return { elementId, ...extra };
  }
  return {
    elementId: spec.id,
    zone: spec.zone,
    name: spec.name.en,
    nameKo: spec.name.ko,
    verses: spec.verses.en,
    versesKo: spec.verses.ko,
    confidence: spec.confidence,
    dimensionsCubits: spec.dimensionsCubits,
    ...extra,
  };
}

export function useElementInteraction(elementId: string) {
  const selectedId = useTempleStore((s) => s.selectedElementId);
  const highlightedIds = useTempleStore((s) => s.highlightedElementIds);
  const hoveredId = useTempleStore((s) => s.hoveredElementId);
  const viewMode = useTempleStore((s) => s.viewMode);
  const selectElement = useTempleStore((s) => s.selectElement);
  const setHoveredElement = useTempleStore((s) => s.setHoveredElement);
  const showEdges = useTempleStore((s) => s.showEdges);

  const isSelected = selectedId === elementId;
  const isMultiHighlighted = highlightedIds.includes(elementId);
  const isHighlighted = isSelected || isMultiHighlighted;
  const isHovered = hoveredId === elementId;

  const handlers = {
    onClick: (e: ThreeEvent<MouseEvent>) => {
      if (viewMode === 'walk') return;
      e.stopPropagation();
      selectElement(elementId);
    },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      if (viewMode === 'walk') return;
      e.stopPropagation();
      setHoveredElement(elementId);
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: (e: ThreeEvent<PointerEvent>) => {
      if (viewMode === 'walk') return;
      e.stopPropagation();
      if (useTempleStore.getState().hoveredElementId === elementId) {
        setHoveredElement(null);
      }
      document.body.style.cursor = 'auto';
    },
  };

  const pickMaterial = (base: typeof TEMPLE_MATERIALS.limestone) =>
    isHighlighted ? TEMPLE_MATERIALS.highlightOverlay : base;

  return {
    isSelected,
    isMultiHighlighted,
    isHighlighted,
    isHovered,
    showEdges,
    handlers,
    pickMaterial,
    userData: buildElementUserData(elementId),
  };
}
