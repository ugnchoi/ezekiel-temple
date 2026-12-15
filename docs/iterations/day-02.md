# Day 02 — Modularize `templeSpec.ts` & `InspectorPanel.tsx` Under 16 KB

- **Date**: 2026-12-15
- **Branch**: `daily-iterations`
- **Track**: Track A — Research, Modularization & Rendering Hygiene
- **Execution Tier**: `hosted-subagent`
- **Status**: `completed`

## Summary of Changes

1. **Specification Modularization (`src/spec/`)**:
   - Split `src/spec/templeSpec.ts` (`33,299 B`) into single-purpose, acyclic submodules:
     - `src/spec/constants.ts`: grid/elevation constants (`Y_GROUND`, `Y_OUTER`, `Y_INNER`, `Y_TEMPLE`, `COMPLEX_*`, `REED_PRECINCT_*`), `HeightSchedule`, `HEIGHT_PRESETS`, `CORNER_KITCHENS`, `OUTER_CHAMBERS`, `INNER_COURT_BOUNDS`, `ALTAR_TIERS`, `SEPARATE_AREA_BOUNDS`, `WESTERN_BUILDING_SPEC`, `PRIESTS_BLOCKS`, `RIVER_PATH_POINTS`, `ZONE_LABELS`, and `requirePlacementBounds`.
     - `src/spec/gates.ts`: `GATE_SPEC` and `GATE_PLACEMENTS`.
     - `src/spec/sanctuary.ts`: `SANCTUARY_SPEC`.
     - `src/spec/elevation.ts`: `getSurfaceHeightAt` surface height query (separated to avoid circular imports with `gates.ts` and `sanctuary.ts`).
     - `src/spec/elementsOuter.ts`: outer perimeter, outer gate, outer chamber, and corner kitchen entries (`OUTER_TEMPLE_ELEMENTS`).
     - `src/spec/elementsInner.ts`: inner gate, inner court, altar, sanctuary, priests' blocks, western building, and temple river entries (`INNER_TEMPLE_ELEMENTS`).
     - `src/spec/elements.ts`: combines `OUTER_TEMPLE_ELEMENTS` and `INNER_TEMPLE_ELEMENTS` into `TEMPLE_ELEMENTS` plus `getElementById`.
     - `src/spec/templeSpec.ts`: clean barrel re-exporting every existing exported symbol (`export * from ...`) for 100% backward compatibility across all existing imports.

2. **Inspector UI Modularization (`src/ui/`)**:
   - Split `src/ui/InspectorPanel.tsx` (`21,427 B`) into:
     - `src/ui/inspector/confidenceStyles.ts`: shared `CONFIDENCE_STYLES` bilingual badge styling table.
     - `src/ui/inspector/InspectTab.tsx`: selected element biblical commentary, converted dimensions table, scholarly notes, and focus/clear controls.
     - `src/ui/inspector/ZonesTab.tsx`: full `TEMPLE_ELEMENTS` zone index with confidence badges.
     - `src/ui/inspector/ParamsTab.tsx`: cubit standard, outer precinct mode, height preset, display unit, section cutaway, explode layers, and solar azimuth controls.
     - `src/ui/InspectorPanel.tsx`: thin container shell managing panel visibility, tab navigation, and layout while preserving exact Tailwind styling, EN/KO labels, accessibility attributes, and Zustand bindings.

## Byte Count Comparison (`wc -c`, 16,384 B Cap)

### Before
| File | Bytes (`wc -c`) | Status |
| --- | ---: | --- |
| `src/spec/templeSpec.ts` | 33,299 | Over 24 KB harness cap |
| `src/ui/InspectorPanel.tsx` | 21,427 | Over 16 KB target |

### After
| File | Bytes (`wc -c`) | Status |
| --- | ---: | --- |
| `src/spec/templeSpec.ts` | 140 | <= 16,384 B |
| `src/spec/constants.ts` | 8,031 | <= 16,384 B |
| `src/spec/elevation.ts` | 2,892 | <= 16,384 B |
| `src/spec/gates.ts` | 2,623 | <= 16,384 B |
| `src/spec/sanctuary.ts` | 826 | <= 16,384 B |
| `src/spec/elements.ts` | 717 | <= 16,384 B |
| `src/spec/elementsOuter.ts` | 6,777 | <= 16,384 B |
| `src/spec/elementsInner.ts` | 13,027 | <= 16,384 B |
| `src/ui/InspectorPanel.tsx` | 2,929 | <= 16,384 B |
| `src/ui/inspector/confidenceStyles.ts` | 865 | <= 16,384 B |
| `src/ui/inspector/InspectTab.tsx` | 5,610 | <= 16,384 B |
| `src/ui/inspector/ZonesTab.tsx` | 1,611 | <= 16,384 B |
| `src/ui/inspector/ParamsTab.tsx` | 7,498 | <= 16,384 B |

## Verification (`npm run verify`)

- `biome check .`: passed (`47` files checked, 0 errors).
- `tsc --noEmit`: passed.
- `vitest run`: passed (`2` files, `11` tests: `templeSpec.test.ts` `8/8`, `tourStops.test.ts` `3/3`).
- `vite build`: passed (`2,743` modules transformed, `dist/assets/index-D0bI6oVh.js` `1,510.49 kB`).

## Next Step (Day 03 Preview)

- **Day 03**: Upgrade `<Canvas shadows="percentage">` in `src/scene/TempleScene.tsx`, apply `clippingPlanes: SHARED_CLIPPING_PLANES` and `clipShadows: true` across `water`/`foliage`/`terrainSand` in `src/scene/materials.ts`, isolate `<DimensionGuides />` from `.glb` export in `src/scene/TempleRoot.tsx`, dynamically import `src/scene/exportGlb.ts`, and configure `manualChunks` in `vite.config.ts`.
