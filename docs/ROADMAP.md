# `ezekiel-temple` 25-Day Iteration Roadmap

This roadmap breaks Phase 2+ of `ezekiel-temple` into **25 concrete, independently verifiable daily iterations** on branch `daily-iterations` (committed and pushed to `origin/daily-iterations` daily after `npm run verify` passes; `main` stays protected for review) across five tracks (A–E), aligned with [RESEARCH.md](./RESEARCH.md) and `/home/ugnchoi/projects/local-agent-harness` routing rules (`MAX_INPUT_BYTES = 24000`).

## Track Overview

- **Track A (Days 01–05)**: Research, Modularization & Rendering Hygiene
- **Track B (Days 06–10)**: Chapter-by-Chapter Bible Script Engine (Ezekiel 40–48)
- **Track C (Days 11–14)**: Number-Driven Exploration Suite
- **Track D (Days 15–21)**: Architectural Completeness & Three.js 0.187 Hyper-Realism
- **Track E (Days 22–25)**: Ch. 47:13–48 Macro-Geography & End-to-End QA

---

## Track A: Research, Modularization & Rendering Hygiene (Days 01–05)

### Day 01 — Research Synthesis, Safeguards & 25-Day Blueprint
- **Goal & Scope**: Append private Bible/env safeguards to `.gitignore` (`.env`, `.env.*`, `private/`, `*.private.json`, `bible-local/`); expand `docs/RESEARCH.md` (preserving Sections 1–4 verbatim) with Sections 5–7 (Bible licensing, 260-verse Ezekiel 40–48 gap matrix, Three.js `0.187.0` constraints, CC0 asset manifest, and `agent-harness` file-size audit); publish `docs/ROADMAP.md`, `docs/iterations/ledger.json`, and `docs/iterations/day-01.md`.
- **Primary Files**: `.gitignore`, `docs/RESEARCH.md`, `docs/ROADMAP.md`, `docs/iterations/ledger.json`, `docs/iterations/day-01.md`
- **Execution Tier**: `hosted-subagent`
- **Verification Gate**: `npm run verify` + valid `ledger.json` schema + clean `git status` on `daily-iterations`

### Day 02 — Modularize `templeSpec.ts` & `InspectorPanel.tsx` Under 24 KB Cap
- **Goal & Scope**: Split `src/spec/templeSpec.ts` (`33,299 B`) into `<= 12 KB` domain modules (`constants.ts`, `gates.ts`, `sanctuary.ts`, `elements.ts`) re-exported through `src/spec/templeSpec.ts` for full backward compatibility; split `src/ui/InspectorPanel.tsx` (`21,427 B`) into `InspectTab.tsx`, `ZonesTab.tsx`, and `ParamsTab.tsx`. Unlocks safe `local-llm (agent-harness)` delegation for Days 04, 06, 11, and helper modules.
- **Primary Files**: `src/spec/templeSpec.ts`, `src/spec/constants.ts`, `src/spec/gates.ts`, `src/spec/sanctuary.ts`, `src/spec/elements.ts`, `src/ui/InspectorPanel.tsx`, `src/ui/inspector/InspectTab.tsx`, `src/ui/inspector/ZonesTab.tsx`, `src/ui/inspector/ParamsTab.tsx`
- **Execution Tier**: `hosted-subagent` (multi-file refactor over `24 KB` harness cap)
- **Verification Gate**: `npm run verify` + confirm all split spec & inspector sub-files are `<= 16 KB` (`wc -c`)

### Day 03 — Three.js 0.187 Shadow Upgrade, Uniform Clipping & Clean `.glb` Export
- **Goal & Scope**: Change `<Canvas shadows>` to `<Canvas shadows="percentage">` in `TempleScene.tsx` to eliminate the `PCFSoftShadowMap` deprecation warning; add `clippingPlanes: SHARED_CLIPPING_PLANES` and `clipShadows: true` to `water`, `foliage`, and `terrainSand` in `materials.ts`; exclude `<DimensionGuides />` from `TempleRoot` `.glb` export (`onlyVisible: true` isolation); load `exportGlb.ts` via dynamic `import()` and configure `manualChunks` in `vite.config.ts`.
- **Primary Files**: `src/scene/TempleScene.tsx`, `src/scene/materials.ts`, `src/scene/TempleRoot.tsx`, `src/scene/exportGlb.ts`, `vite.config.ts`
- **Execution Tier**: `hybrid` (`exportGlb.ts` / `vite.config.ts` bounded edits; R3F & material clipping verification on hosted subagent)
- **Verification Gate**: `npm run verify` + Vitest check ensuring all `TEMPLE_MATERIALS` entries carry `SECTION_CLIP_PLANE` + separate `exportGlb` chunk in `dist/assets/`

### Day 04 — `InspectorPanel` `heightPreset` Sync, Cutaway Range & Dual-Scale `DimensionGuides`
- **Goal & Scope**: Resolve displayed cubit heights dynamically from `HEIGHT_PRESETS[heightPreset]` in `InspectTab` so Solomonic ↔ Monumental switches update gatehouse (`20c`↔`60c`), Ulam (`34c`↔`48c`), Hekhal (`30c`↔`36c`), and Western Building (`22c`↔`26c`) values live; raise Section Cutaway slider ceiling from `45c` to `70c`; add `100c` Outer Court guide (`Ezek 40:19, 23, 27`) and `3,000c / 500 reeds` guide when `enclosureMode === 'dual-scale-500-reeds'` in `DimensionGuides.tsx`.
- **Primary Files**: `src/spec/units.ts`, `src/ui/inspector/InspectTab.tsx`, `src/ui/inspector/ParamsTab.tsx`, `src/scene/DimensionGuides.tsx`, `src/spec/__tests__/templeSpec.test.ts`
- **Execution Tier**: `local-llm (agent-harness)` (bounded `< 12 KB` modules + deterministic Vitest assertions)
- **Verification Gate**: `npm run verify` + Vitest tests verifying resolved element heights under both `solomonic` and `monumental` presets

### Day 05 — Offline `PMREMGenerator` Levantine IBL & `scaleBoxGeometryUVs` Utility
- **Goal & Scope**: Replace flat fallback sky lighting with an offline procedural Levantine desert-sky `PMREMGenerator` environment map (never fetching remote `<Environment preset>` CDN assets) and implement `scaleBoxGeometryUVs(geometry, sx, sy, sz, tileCubits)` so variable `BoxGeometry` walls/slabs tile PBR maps at uniform world-cubit scale.
- **Primary Files**: `src/scene/SkyEnvironment.tsx`, `src/scene/TempleScene.tsx`, `src/scene/uvUtils.ts`, `src/scene/__tests__/uvUtils.test.ts`
- **Execution Tier**: `hybrid` (`uvUtils.ts` + Vitest via `local-llm (agent-harness)`; `PMREMGenerator` R3F rig via hosted subagent)
- **Verification Gate**: `npm run verify` + Vitest UV-scaling tests for orthogonal faces of asymmetric boxes

---

## Track B: Chapter-by-Chapter Bible Script Engine (Days 06–10)

### Day 06 — Ezekiel 40–48 Scripture Schema, Verse Index & Zone Cross-Links
- **Goal & Scope**: Define TypeScript interfaces and deterministic index builders for all 9 chapters (`Ezekiel 40–48`, `260` verses), supporting translation badges (`WEB`, `개역한글`, `ESV`, `개역개정`), mandatory attribution strings, and bidirectional verse-to-`TEMPLE_ELEMENTS` mapping.
- **Primary Files**: `src/bible/types.ts`, `src/bible/chapterIndex.ts`, `src/bible/__tests__/chapterIndex.test.ts`
- **Execution Tier**: `local-llm (agent-harness)`
- **Verification Gate**: `npm run verify` + Vitest verifying chapter verse counts `[49, 26, 20, 27, 31, 25, 24, 23, 35]` sum to `260`

### Day 07 — Bundled Public-Domain `WEB` & `개역한글` Ezekiel 40–48 Datasets
- **Goal & Scope**: Add complete, unmodified Public Domain **WEB** (*World English Bible*) and **개역한글** (1961 Korean Revised Version, economic copyright expired `2011-12-31`) JSON datasets for Ezekiel 40–48 (`260` verses each) with loader utilities and integrity validation.
- **Primary Files**: `src/bible/data/web-ezek-40-48.json`, `src/bible/data/krv-ezek-40-48.json`, `src/bible/publicScripture.ts`, `src/bible/__tests__/publicScripture.test.ts`
- **Execution Tier**: `hosted-subagent` (dataset assembly & Korean `개역한글` / `WEB` fidelity verification)
- **Verification Gate**: `npm run verify` + Vitest asserting every chapter `40..48` and all `260` verses are non-empty in both `WEB` and `개역한글`

### Day 08 — Runtime Private JSON Import (`IndexedDB`/`localStorage`) & Dev-Only ESV Fetcher
- **Goal & Scope**: Build client-local runtime import/validation (`src/bible/privateStore.ts`) persisting user-supplied `ESV` or `개역개정` JSON packs only in browser `IndexedDB`/`localStorage` (with clear attribution & wipe controls), plus a dev-only CLI fetcher (`scripts/fetch-esv-local.mjs`) reading `ESV_API_KEY` from `.env.local` and writing to gitignored `bible-local/esv-ezek-40-48.private.json`.
- **Primary Files**: `src/bible/privateStore.ts`, `src/bible/__tests__/privateStore.test.ts`, `scripts/fetch-esv-local.mjs`, `.env.example`
- **Execution Tier**: `hybrid` (schema parser & Vitest via `local-llm (agent-harness)`; `IndexedDB` persistence & Node fetcher via hosted subagent)
- **Verification Gate**: `npm run verify` + Vitest schema import/rejection tests + confirm zero API tokens in `src/` or `dist/`

### Day 09 — Bidirectional Scripture Reader Tab (`ScriptureTab`) & Zone Sync
- **Goal & Scope**: Add a `Scripture` (`성경 본문`) inspector tab rendering Ezekiel 40–48 chapter by chapter with translation toggle (`WEB` / `개역한글` + locally imported `ESV` / `개역개정`), clickable architectural measurement pills, and bidirectional selection sync between verses and 3D temple zones.
- **Primary Files**: `src/ui/inspector/ScriptureTab.tsx`, `src/ui/InspectorPanel.tsx`, `src/bible/verseLookup.ts`, `src/store/useTempleStore.ts`
- **Execution Tier**: `hosted-subagent` (bilingual UI + store synchronization)
- **Verification Gate**: `npm run verify` + Vitest assertions for bidirectional verse ↔ `elementId` resolution

### Day 10 — Chapter 40–48 Walkthrough Sync & Sequential Chapter Bookmarks
- **Goal & Scope**: Connect the 12-stop guided walkthrough (`TourDock.tsx` / `useTourController.ts`) with a Chapter `40`–`48` quick-jump bar and live synchronized scripture passage captions so learners can traverse the entire 9-chapter vision in order.
- **Primary Files**: `src/tour/chapterBookmarks.ts`, `src/ui/TourDock.tsx`, `src/tour/useTourController.ts`, `src/tour/__tests__/tourStops.test.ts`
- **Execution Tier**: `hosted-subagent` (Korean narration alignment + tour controller integration)
- **Verification Gate**: `npm run verify` + Vitest validating camera bookmarks and element targets for all 9 chapters (`40..48`)

---

## Track C: Number-Driven Exploration Suite (Days 11–14)

### Day 11 — Sacred Measurement Catalog (`Ezekiel Numbers Index`)
- **Goal & Scope**: Create `src/spec/sacredNumbers.ts` cataloging every explicit biblical number across Ezekiel 40–48 (`6c` reed, `7+8+10=25` steps, `50×25` gates, `30` outer chambers, `90` side chambers, `100×50` sanctuary, `18→12` altar, `4×1000` river, `25,000` oblation, `4,500` city) with verse anchors, formulas, and camera focus targets.
- **Primary Files**: `src/spec/sacredNumbers.ts`, `src/spec/__tests__/sacredNumbers.test.ts`
- **Execution Tier**: `local-llm (agent-harness)` (bounded catalog + arithmetic consistency tests)
- **Verification Gate**: `npm run verify` + Vitest reconciling catalog numbers against `src/spec/constants.ts`

### Day 12 — `Numbers Explorer` Inspector Tab & Multi-Zone Highlighting
- **Goal & Scope**: Build `NumbersTab.tsx` (`수치 탐험`) letting users filter sacred measurements by category (`Dimensions`, `Counts`, `Elevations`, `Proportions`), click any number card to spotlight its 3D assembly, and compare conversions across `Cubits`, `Reeds`, `Meters`, `Feet`, and `Handbreadths` (`7` per long cubit).
- **Primary Files**: `src/ui/inspector/NumbersTab.tsx`, `src/spec/units.ts`, `src/store/useTempleStore.ts`, `src/scene/interactive.ts`
- **Execution Tier**: `hybrid` (`units.ts` handbreadth math via `local-llm (agent-harness)`; UI & multi-zone highlight via hosted subagent)
- **Verification Gate**: `npm run verify` + Vitest handbreadth unit conversion checks (`cubitsToUnit(..., 'handbreadths')`)

### Day 13 — Interactive `6-Cubit Measuring Reed` 3D Ruler Tool
- **Goal & Scope**: Implement an interactive point-to-point `Measuring Reed` (`Ezek 40:3, 5`) mode in `TempleScene.tsx` where clicking any two points on the temple masonry measures exact 3D distance in `cubits`, `reeds` (`÷ 6`), and `meters` with a brass line overlay.
- **Primary Files**: `src/scene/ReedRulerTool.tsx`, `src/scene/TempleScene.tsx`, `src/ui/TopBar.tsx`, `src/store/useTempleStore.ts`
- **Execution Tier**: `hosted-subagent` (R3F raycast measurement interaction + HUD toolbar button)
- **Verification Gate**: `npm run verify` + Vitest verifying Euclidean distance conversion helper across cubits, reeds, and meters

### Day 14 — Epistemic Confidence & `MT` vs. `LXX` Variant Overlay Mode
- **Goal & Scope**: Add a color-coded `Confidence / Textual Variant` overlay toggle in `ScaleHud.tsx` & `materials.ts` highlighting `Explicit`, `Derived`, and `Reconstructed` assemblies alongside `MT` vs. `LXX` divergence notes (`11c`/`12c` Ulam, `20c`/`60c` gatehouse height, `500c`/`500 reeds`, `10c` Priests' walkway).
- **Primary Files**: `src/scene/materials.ts`, `src/scene/interactive.ts`, `src/ui/ScaleHud.tsx`, `src/store/useTempleStore.ts`
- **Execution Tier**: `hybrid` (`ScaleHud.tsx` legend UI via `local-llm (agent-harness)`; material override pipeline via hosted subagent)
- **Verification Gate**: `npm run verify` + Vitest ensuring all `TEMPLE_ELEMENTS` carry valid confidence and variant classifications

---

## Track D: Architectural Completeness & Hyper-Realism (Days 15–21)

### Day 15 — Gatehouse Details: Splayed Windows (`40:16`), Washing Room (`40:38`) & Hooks (`40:43`)
- **Goal & Scope**: Add recessed/splayed latticed windows (`ḥallônôt ʾăṭumôt`, `40:16, 22, 25, 29, 33, 36`) in gatehouse guardroom and vestibule walls, model the adjoining washing chamber (`40:38`) beside the North Inner Gate, and mount `1`-handbreadth double-pronged bronze meat hooks (`40:43`) inside the North Inner Gate preparation vestibule.
- **Primary Files**: `src/scene/assemblies/Gatehouse.tsx`, `src/spec/gates.ts`, `src/spec/__tests__/templeSpec.test.ts`
- **Execution Tier**: `hosted-subagent` (multi-part 3D assembly detailing inside `Gatehouse.tsx`)
- **Verification Gate**: `npm run verify` + Vitest asserting hook geometry (`1/7 cubit`) and North Inner Gate washing room metadata

### Day 16 — Sanctuary Details: Debir Doors (`41:23–24`), Windows (`41:16, 26`) & Winding Stair (`41:7`)
- **Goal & Scope**: Add folding double cedar doors to the `2c` Debir partition (`41:23–24`), splayed Sanctuary/upper-story windows (`41:16, 26`), and a multi-flight winding staircase (`lûlîm`, `41:7`) linking stories 1, 2, and 3 of the 30 side chambers along the southern/northern flank.
- **Primary Files**: `src/scene/assemblies/Sanctuary.tsx`, `src/spec/sanctuary.ts`, `src/spec/__tests__/templeSpec.test.ts`
- **Execution Tier**: `hosted-subagent` (complex procedural 3D geometry in `Sanctuary.tsx`)
- **Verification Gate**: `npm run verify` + Vitest validating winding-stair floor heights and Debir `6c` portal dimensions

### Day 17 — Altar Border Rim & Gutter (`43:13, 17`) + Kitchen Hearth Ledges (`46:19–24`)
- **Goal & Scope**: Add the explicit `1c` settling-ledge border rim (`gĕbûl`) and `1c` base gutter trench (`ḥêq hāʾāreṣ`) on `Altar.tsx` (`43:13, 17`); add interior masonry hearth ledges and boiling rows (`46:23`) around the 4 corner kitchens in `OuterComplex.tsx`; model the priests' inner boiling and baking chambers (`46:19–20`) west of the twin `PriestsBlocks`.
- **Primary Files**: `src/scene/assemblies/Altar.tsx`, `src/scene/assemblies/OuterComplex.tsx`, `src/scene/assemblies/PriestsBlocks.tsx`, `src/spec/elements.ts`
- **Execution Tier**: `hybrid` (`Altar.tsx` & `PriestsBlocks.tsx` are `< 5 KB`; `OuterComplex.tsx` + `elements.ts` coordinated with Vitest)
- **Verification Gate**: `npm run verify` + Vitest asserting Altar `11c` sum, border rim/gutter specs, and `46:19–20` inner kitchens element entry

### Day 18 — CC0 PBR Material Pack (`Poly Haven` & `ambientCG`) + `scaleBoxGeometryUVs` Integration
- **Goal & Scope**: Wire verified CC0 PBR texture sets (`white_sandstone_blocks_02`, `sandstone_blocks_04`, `pavement_01`, `japanese_cedar_planks`, `Travertine009`, `Metal015`, `dry_ground_01`) into `materials.ts` via a clean `pbrLoader.ts`, apply `scaleBoxGeometryUVs` across masonry and timber meshes, and provide a `Drafting` ↔ `PBR Realistic` surface toggle in `ParamsTab.tsx`.
- **Primary Files**: `public/textures/manifest.json`, `src/scene/pbrLoader.ts`, `src/scene/materials.ts`, `src/scene/assemblies/*.tsx`, `src/ui/inspector/ParamsTab.tsx`
- **Execution Tier**: `hosted-subagent` (PBR texture pipeline, mip/color-space tuning, UV normalization across assemblies)
- **Verification Gate**: `npm run verify` + Vitest validating `public/textures/manifest.json` contains only `CC0 1.0` Poly Haven / ambientCG entries

### Day 19 — Met Museum Nimrud-Inspired Cherubim & Palm Bas-Reliefs (`Ezek 41:18–20, 25`)
- **Goal & Scope**: Author tileable bas-relief normal/height/albedo panels informed by Met Museum Open Access CC0 Nimrud reliefs (`322610`, `322595`, `322614–322617`, `322608–322609`) depicting alternating palm trees and two-faced cherubim, and apply them to Hekhal cedar paneling (`41:18–20`), Sanctuary/Debir double doors (`41:25`), and gatehouse jamb pilasters (`40:16`).
- **Primary Files**: `src/scene/reliefGenerator.ts`, `src/scene/assemblies/Sanctuary.tsx`, `src/scene/assemblies/Gatehouse.tsx`, `src/scene/__tests__/reliefGenerator.test.ts`
- **Execution Tier**: `hosted-subagent` (procedural canvas/height-to-normal relief authoring + R3F placement)
- **Verification Gate**: `npm run verify` + Vitest verifying relief texture generation dimensions and clean disposal

### Day 20 — Hyper-Real Ezekiel 47 River (`4 × 1,000c` Depth Stations + Animated `MeshPhysicalMaterial`)
- **Goal & Scope**: Extend `TempleRiver.tsx` with a toggleable/scalable `4,000`-cubit prophetic eastern river course marking the `4 × 1,000c` measurement intervals (`47:3–5`: ankle, knee, waist, uncrossable flood), Arabah/Dead Sea healing outflow, fuller evergreen fruit-tree groves (`47:12`), and animated `MeshPhysicalMaterial + onBeforeCompile` flowing water ripples compatible with `SECTION_CLIP_PLANE` and `.glb` export.
- **Primary Files**: `src/scene/assemblies/TempleRiver.tsx`, `src/scene/waterMaterial.ts`, `src/spec/constants.ts`, `src/spec/__tests__/templeSpec.test.ts`
- **Execution Tier**: `hosted-subagent` (`MeshPhysicalMaterial + onBeforeCompile` GLSL flow + 4,000c geometry)
- **Verification Gate**: `npm run verify` + Vitest asserting `1,000c`, `2,000c`, `3,000c`, and `4,000c` station coordinates and depth metadata

### Day 21 — Chapters 44–46 Ordinances Overlay (Holiness Access Tiers & Sabbath Gate State)
- **Goal & Scope**: Implement interactive Ezekiel 44–46 ordinance layers: spatial holiness/access zoning (`Outer Court` vs. `Zadokite Inner Court` `44:10–16`), Prince's East Outer Gate porch dining context (`44:3`), and a `Sabbath / New Moon` toggle (`46:1–3`) that opens the East Inner Gate bronze/cedar doors while verifying the East Outer Gate remains permanently sealed (`44:1–2`).
- **Primary Files**: `src/scene/overlays/HolinessOverlay.tsx`, `src/scene/assemblies/Gatehouse.tsx`, `src/store/useTempleStore.ts`, `src/ui/inspector/ParamsTab.tsx`
- **Execution Tier**: `hybrid` (`ParamsTab.tsx` controls via `local-llm (agent-harness)`; 3D translucent access overlay & gate door toggle via hosted subagent)
- **Verification Gate**: `npm run verify` + Vitest ensuring East Outer Gate `sealed` invariant holds across all liturgical calendar states

---

## Track E: Chapters 47:13–48 Macro-Geography & QA (Days 22–25)

### Day 22 — Ch. 45 & 48 `25,000 × 25,000c` Sacred Oblation & `4,500 × 4,500c` City (`12` Gates)
- **Goal & Scope**: Add a `Macro Oblation (Ch. 45 / 48)` view scale modeling the `25,000 × 25,000` cubit Sacred Oblation (`10,000×25,000` Zadokite Sanctuary strip centered on the `500×500` temple, `10,000×25,000` Levites strip, `5,000×25,000` City strip), `4,500×4,500` New City (`"YHWH Shammah"`) with `250c` open pasture (`5,000×5,000`), and all `12` named tribal gates (`3` per side, `48:30–35`).
- **Primary Files**: `src/spec/macroGeography.ts`, `src/scene/assemblies/MacroOblation.tsx`, `src/spec/__tests__/macroGeography.test.ts`, `src/store/useTempleStore.ts`
- **Execution Tier**: `hybrid` (`macroGeography.ts` + arithmetic Vitest via `local-llm (agent-harness)`; 3D macro assembly via hosted subagent)
- **Verification Gate**: `npm run verify` + Vitest verifying `10,000 + 10,000 + 5,000 = 25,000c`, `4,500 + 500 = 5,000c`, `18,000c` perimeter, and 12 gate names

### Day 23 — Ch. 47:13–48:29 Twelve-Tribe Land Strips & Levantine Border Topology
- **Goal & Scope**: Extend Macro-Geography mode with the 12 horizontal tribal allotment strips (`7` North of Oblation: Dan → Judah; `5` South: Benjamin → Gad), flanking East/West Prince's portions (`48:21–22`), and Levantine macro borders (`47:13–20`: Great Sea, Hamath, Damascus, Jordan/Dead Sea, Kadesh, Brook of Egypt) selectable in a dedicated `MacroTab.tsx`.
- **Primary Files**: `src/spec/tribalAllotments.ts`, `src/scene/assemblies/TribalMapLayer.tsx`, `src/ui/inspector/MacroTab.tsx`, `src/spec/__tests__/macroGeography.test.ts`
- **Execution Tier**: `hybrid` (`tribalAllotments.ts` & tests via `local-llm (agent-harness)`; 3D tribal strips & bilingual UI via hosted subagent)
- **Verification Gate**: `npm run verify` + Vitest asserting exact N→S ordering of all 12 tribes and Prince's portion bounds

### Day 24 — Playwright WebGL E2E Verification & Screenshot Regression Suite
- **Goal & Scope**: Configure Playwright with headless WebGL/SwiftShader flags (noting host `install-deps` requirement for `~/.cache/ms-playwright` Chromium) and build a comprehensive E2E test suite verifying 3D canvas rendering, all camera modes (`orbit`, `plan`, `elevation`, `walk`), height preset sync, scripture tab switching, PBR/drafting toggles, macro mode, `.glb` export download, and zero console errors/deprecation warnings.
- **Primary Files**: `playwright.config.ts`, `tests/e2e/temple.spec.ts`, `package.json`
- **Execution Tier**: `hosted-subagent` (browser automation + WebGL screenshot & console audit)
- **Verification Gate**: `npm run verify` + `npx playwright test` passing with 0 console errors / WebGL warnings

### Day 25 — Final Performance Profiling, Docs Reconciliation & Release Readiness
- **Goal & Scope**: Audit Vite production chunk budgets (`three`, `r3f`, `bible`, `exportGlb`), verify no private Bible tokens or copyrighted texts exist in tracked Git/bundle files, update `README.md`, `DESIGN.md`, `docs/RESEARCH.md`, and `docs/iterations/ledger.json` (`day-01`..`day-25`), and write final release readiness notes in `docs/iterations/day-25.md`.
- **Primary Files**: `README.md`, `DESIGN.md`, `docs/RESEARCH.md`, `docs/iterations/ledger.json`, `docs/iterations/day-25.md`
- **Execution Tier**: `hosted-subagent`
- **Verification Gate**: `npm run verify` + `npx playwright test` + clean `git status` & secret/copyright leak check
