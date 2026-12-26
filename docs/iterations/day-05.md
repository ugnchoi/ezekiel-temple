# Day 05 — Offline `PMREMGenerator` Levantine IBL & `scaleBoxGeometryUVs` Utility

- **Date**: 2026-12-26
- **Branch**: `daily-iterations`
- **Track**: Track A — Research, Modularization & Rendering Hygiene (complete)
- **Execution Tier**: `hybrid` (bounded edits applied directly; see operational note below)
- **Status**: `completed`

## Summary of Changes

1. **Uniform World-Cubit Box UV Utility (`src/scene/uvUtils.ts`)**:
   - Added `scaleBoxGeometryUVs(geometry, sx, sy, sz, tileCubits = 4)` matching Three.js `BoxGeometry.buildPlane` axis orientation (`±X` → `(sz, sy)`, `±Y` → `(sx, sz)`, `±Z` → `(sx, sy)`), with finite positive input validation (`RangeError`).
   - Added `createTiledBoxGeometry(sx, sy, sz, tileCubits, widthSegments, heightSegments, depthSegments)` helper ready for Track D PBR material integration.
2. **Offline Procedural Levantine Sky & PMREM IBL (`src/scene/SkyEnvironment.tsx`)**:
   - Added `computeLevantineSun(sunTime)` computing sun position, normalized direction, intensity, sun/fog color ramp (`#b89476` low sun ↔ `#cfc7b8` midday), Preetham atmospheric parameters (`turbidity`, `rayleigh`, `mieCoefficient`, `mieDirectionalG`), and dynamic `toneMappingExposure` (`1.12` low sun ↔ `0.96` midday).
   - Built `SkyEnvironment()` using `three/examples/jsm/objects/Sky.js` (no remote CDN `<Environment preset>` fetches) with an offscreen `PMREMGenerator.fromScene(envScene, 0.04)` environment map combining a sun-disc-free sky and a warm limestone lower bounce hemisphere (`#b9aa90`), bucketed at 0.25h intervals with full WebGL resource disposal on update/unmount.
   - Tuned key sunlight (`castShadow`, `shadow-radius={2.5}`), hemisphere fill, ambient fill, and atmospheric fog.
3. **Scene Wiring (`src/scene/TempleScene.tsx`)**:
   - Replaced inline `SunAndSky` with `<SkyEnvironment />` mounted outside `<TempleRoot />` so sky domes and lights never enter `.glb` exports.
   - Removed the unused `useMemo` import from `TempleScene.tsx`.
4. **Unit Tests (`src/scene/__tests__/uvUtils.test.ts`, `src/scene/__tests__/skyEnvironment.test.ts`)**:
   - `uvUtils.test.ts` (4 tests): verifies all 6 faces of an asymmetric `20×12×6` box at `tileCubits = 4`, multi-segment midpoint scaling, `createTiledBoxGeometry`, and `RangeError` guards.
   - `skyEnvironment.test.ts` (2 tests): verifies unit-length `sunDirection`, hex colors, exposure/turbidity bounds, and midday peaks vs. dawn/dusk.

## Local LLM (`agent-harness`) Operational Note

- This run executed via headless `agy -p` triggered by `ezekiel-daily.timer`. Because local CPU Ollama `agent-harness` previously timed out at `240.121s` on Day 03 (`d315be9d4771477ea1a4eb535522559a`) and exceeds the synchronous headless execution budget, the bounded edits for `uvUtils.ts` and `SkyEnvironment.tsx` were applied directly in this run without invoking a background `agent-harness` job.

## Verification Results

- `npm run format`: `51` files checked (`2` formatted cleanly).
- `npm run check` (`biome check .`): passed (`52` files checked, 0 fixes applied).
- `npm run typecheck` (`tsc --noEmit`): passed.
- `npm test` (`vitest run`): passed (`5` test files, `21` tests: `materials.test.ts` `2/2`, `uvUtils.test.ts` `4/4`, `tourStops.test.ts` `3/3`, `templeSpec.test.ts` `10/10`, `skyEnvironment.test.ts` `2/2`).
- `npm run build` (`tsc --noEmit && vite build`): passed (`2,745` modules transformed in `5.10s`, zero `> 1200 kB` chunk warnings, zero circular chunk warnings).

### `dist/assets/` Chunk Breakdown
- `dist/index.html`: `1.27 kB` (gzip `0.61 kB`)
- `dist/assets/index-CtN_ycOP.css`: `22.41 kB` (gzip `5.11 kB`)
- `dist/assets/ui-vendor-LsiOSYJh.js`: `19.02 kB` (gzip `5.37 kB`)
- `dist/assets/exportGlb-CZTy7dT3.js`: `37.96 kB` (gzip `11.39 kB`, lazy async chunk)
- `dist/assets/index-CUONN0Kz.js`: `120.92 kB` (gzip `37.02 kB`)
- `dist/assets/react-vendor-BYimVCKH.js`: `223.28 kB` (gzip `69.30 kB`)
- `dist/assets/r3f-drei-702NoGio.js`: `366.11 kB` (gzip `118.19 kB`)
- `dist/assets/three-core-HSItiVtw.js`: `752.91 kB` (gzip `193.01 kB`)

## Next Step

- **Day 06 (Track B Start — Ezekiel 40–48 Scripture Schema, Verse Index & Zone Cross-Links)**: Create `src/bible/types.ts`, `src/bible/chapterIndex.ts`, and `src/bible/__tests__/chapterIndex.test.ts` covering all 9 chapters (`260` verses).
