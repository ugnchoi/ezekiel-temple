# Day 04 — InspectorPanel `heightPreset` Sync, Cutaway Range & Dual-Scale `DimensionGuides`

- **Date**: 2026-12-25
- **Branch**: `daily-iterations`
- **Track**: Track A — Research, Modularization & Rendering Hygiene
- **Execution Tier**: `hosted-subagent` (multi-file UI, bilingual Korean/English copy, and 3D scene guide positioning)
- **Status**: `completed`

## Summary of Changes

1. **Dynamic Height Resolution & Dual-Scale Formatting (`src/spec/units.ts`)**:
   - Added `resolveElementHeight(element, heightPreset)` mapping preset-driven elements (`outer-wall`, all 6 gatehouses, `outer-court-chambers`, `corner-kitchens`, `sanctuary-ulam`, `sanctuary-hekhal`, `sanctuary-side-chambers`, `priests-blocks`, `western-building`) to `HEIGHT_PRESETS[heightPreset]`, while keeping invariant elements (`altar-burnt-offering`, `sanctuary-debir` 20×20×20 inner cube, `inner-court`, `temple-river`) at their spec values.
   - Added `formatDualScaleReedLabel(displayUnit, cubitMeters, lang)` to format the 3,000-cubit / 500-reed precinct span without duplicating `"500 rd"` when `displayUnit === 'reeds'`.
2. **Inspector `heightPreset` Sync (`src/ui/inspector/InspectTab.tsx`)**:
   - Subscribed `InspectTab` to `heightPreset` from `useTempleStore` and resolved the displayed `Height` axis via `resolveElementHeight(selected, heightPreset)` so toggling `solomonic` ↔ `monumental` updates inspector measurements immediately.
3. **Cutaway Range Ceiling (`src/ui/inspector/ParamsTab.tsx`)**:
   - Raised the Section Cutaway slider `max` from `45` (`45c`) to `70` (`70c`) to cover Monumental gatehouses (`63.5c`–`67.5c` above grade) and Ulam (`61.5c`).
4. **Dual-Scale `DimensionGuides` (`src/scene/DimensionGuides.tsx`)**:
   - Added the `100c` Outer Court span guide (`X ∈ [100, 200]`, `Y = Y_OUTER + 0.6`, `Z = -22`) with end ticks and bilingual label (`Outer Court` / `바깥뜰`).
   - Added the `3,000c / 500 reeds` outer precinct span guide (`X = REED_PRECINCT_HALF + 65`, `Z ∈ [-1500, 1500]`) rendered when `enclosureMode === 'dual-scale-500-reeds'`.
5. **Unit Tests (`src/spec/__tests__/templeSpec.test.ts`)**:
   - Added tests covering `resolveElementHeight` across `solomonic` and `monumental` presets and `formatDualScaleReedLabel` across `cubits`, `reeds`, and `meters` in `en` and `ko`.

## Verification Results

- `npm run verify` (`biome check .`, `tsc --noEmit`, `vitest run`, `tsc --noEmit && vite build`): passed (`3` test files, `15` tests).

## Next Step

- **Day 05 (`hybrid`)**: Offline `PMREMGenerator` Levantine IBL (`src/scene/SkyEnvironment.tsx`, `src/scene/TempleScene.tsx`) and `scaleBoxGeometryUVs` utility (`src/scene/uvUtils.ts`, `src/scene/__tests__/uvUtils.test.ts`).
