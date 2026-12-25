# Day 03 — Three.js 0.187 Shadow Upgrade, Uniform Clipping & Clean `.glb` Export

- **Date**: 2026-12-25
- **Branch**: `daily-iterations`
- **Track**: Track A — Research, Modularization & Rendering Hygiene
- **Execution Tier**: `hybrid` (local Ollama `agent-harness` attempted for `src/scene/materials.ts`; hosted edits for remaining files and fallback completion)
- **Status**: `completed`

## Summary of Changes

1. **Three.js 0.187 Shadow Upgrade (`src/scene/TempleScene.tsx`)**:
   - Switched `<Canvas shadows>` to `<Canvas shadows="percentage">` (maps to `THREE.PCFShadowMap` in `@react-three/fiber@9.8.2`), eliminating the Three.js `0.187.0` `PCFSoftShadowMap` deprecation warning.
2. **Uniform Clipping Planes (`src/scene/materials.ts`)**:
   - Added `clippingPlanes: SHARED_CLIPPING_PLANES` and `clipShadows: true` to `water`, `foliage`, and `terrainSand` so all 13 `TEMPLE_MATERIALS` obey `SECTION_CLIP_PLANE` during section cutaways.
3. **Clean `.glb` Export & Lazy Loading (`src/scene/TempleRoot.tsx`)**:
   - Moved `<DimensionGuides />` out of `<group ref={rootRef} name="EzekielTemple" scale={cubitMeters}>` into a sibling `<group name="EzekielTempleGuides" scale={cubitMeters}>` so `troika-three-text` `ShaderMaterial` nodes never enter `GLTFExporter`.
   - Replaced the static `exportObjectAsGlb` import with dynamic `import('./exportGlb')` inside the export `useEffect`.
4. **Vite Chunk Splitting (`vite.config.ts`)**:
   - Added `build.rollupOptions.output.manualChunks(id)` separating `three-core` (`/node_modules/three/build/` only, keeping `GLTFExporter` lazy inside `exportGlb`), `r3f-drei`, `react-vendor`, and `ui-vendor`.
5. **Unit Tests (`src/scene/__tests__/materials.test.ts`)**:
   - Added 2 Vitest unit tests verifying all 13 `TEMPLE_MATERIALS` include `SECTION_CLIP_PLANE` with `clipShadows: true` and verifying `updateClipPlane` toggles `SECTION_CLIP_PLANE.constant` (`7.35` when enabled at `14c * 0.525`, reset to `1e6` when disabled).

## Local LLM (`agent-harness`) Evidence

- **Run ID**: `d315be9d4771477ea1a4eb535522559a` (`codex-local:latest` via Ollama, `local_context_tokens: 4096`, `allowed_files: ["src/scene/materials.ts"]`)
- **Outcome**: `status: "working"` (interrupted), `verification.passed: false`, `attempts: 2`, `elapsed_seconds: 240.121`, `usage_known: false`, `error: "TimeoutError: timed out"`
- **Action Taken**: Because the local CPU worker timed out returning a full-file JSON rewrite of `src/scene/materials.ts` (~3.3 KB) within the 240s per-call budget, applied the exact 6-line fallback edit directly and verified with `npm run verify`.

## Verification Results

- `npm run check` (`biome check .`): passed (`48` files checked, 0 fixes applied).
- `npm run typecheck` (`tsc --noEmit`): passed.
- `npm test` (`vitest run`): passed (`3` test files, `13` tests: `materials.test.ts` `2/2`, `templeSpec.test.ts` `8/8`, `tourStops.test.ts` `3/3`).
- `npm run build` (`tsc --noEmit && vite build`): passed (`2,743` modules transformed in `5.31s`, zero `> 1200 kB` chunk warnings, zero circular chunk warnings).

### `dist/assets/` Chunk Breakdown
- `dist/index.html`: `1.27 kB` (gzip `0.61 kB`)
- `dist/assets/index-CtN_ycOP.css`: `22.41 kB` (gzip `5.11 kB`)
- `dist/assets/ui-vendor-LsiOSYJh.js`: `19.02 kB` (gzip `5.37 kB`)
- `dist/assets/exportGlb-DwkduRXl.js`: `37.96 kB` (gzip `11.39 kB`, lazy async chunk)
- `dist/assets/index-CvF_UiQU.js`: `107.76 kB` (gzip `32.14 kB`)
- `dist/assets/react-vendor-BYimVCKH.js`: `223.28 kB` (gzip `69.30 kB`)
- `dist/assets/r3f-drei-6OFW1T3n.js`: `366.11 kB` (gzip `118.19 kB`)
- `dist/assets/three-core-DgETe9FD.js`: `752.88 kB` (gzip `193.00 kB`)

## Next Step

- **Day 04 (`local-llm (agent-harness)`)**: `InspectorPanel` `heightPreset` sync, cutaway ceiling `45c -> 70c`, and dual-scale `DimensionGuides` (`100c` Outer Court guide + `3,000c / 500 reeds` guide).
