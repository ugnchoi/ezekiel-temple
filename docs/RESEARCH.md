# Ezekiel's Temple Research Notes (Ezekiel 40–48)

This document records the prior art, asset licensing audit, scholarly reconstructions, and architectural ambiguities informing `ezekiel-temple`.

## 1. Existing 3D Projects & Repositories

### Interactive 3D Web Projects for Ezekiel 40–48
- **`melaniesigrid/mikdash`** (`https://github.com/melaniesigrid/mikdash`, live `https://melaniesigrid.github.io/mikdash/`): React + Three.js (`1 unit = 1 cubit`), procedural canvas PBR textures, orbit + walk modes, covers Ezekiel 40–48 + river. No open-source license specified (all rights reserved; UX reference only).
- **`Adiel-Sharabi/third-temple`** (`https://github.com/Adiel-Sharabi/third-temple`, live `https://adiel-sharabi.github.io/third-temple/`): Hebrew-only RTL study viewer (Rashi–Ramchal). Notable for tagging dimensions with `confidence_levels` and selectable `cubit_options`. Build output only, no open-source license.
- **`gertzogmladshiy/Ezekiel-Temple-Layout-An-Applied-Engineering-Analysis`** (`https://github.com/gertzogmladshiy/Ezekiel-Temple-Layout-An-Applied-Engineering-Analysis`, **MIT**): Applied structural/engineering preprint analyzing Ezekiel 40–48 loads, cantilevers, and volumes.

### Downloadable 3D Models
- **Project 1534** (`https://ezekiel-temple.narod.ru/index/downloads/0-11`, mirror on 3D Warehouse): Only verified **Public Domain** 3D Ezekiel's Temple mesh (`.skp`, heavy monolithic mesh with Judean Desert terrain thesis).
- **SketchUp 3D Warehouse** (Wayne O., Aryeh B., Terbear) & **Sketchfab** (`alexokov`): Visual reference only; Trimble ToS / non-downloadable status prohibits bundling into open repositories.
- **BibliaPrints / FreeBibleimages** (`CC BY-NC-ND`): Pre-rendered teaching stills/videos, non-derivative.
- **Korean 3D Visualizations (`에스겔 성전 3D`)**: Pre-rendered ministry videos based on Rev. Abraham Park's *History of Redemption* Vol. 11 (`1 long cubit = 53.2 cm`); visual reference only.

### MIT-Licensed Sibling Architectural Repositories
- `drewarrowood/solomon-temple` (**MIT**): Parametric Python → glTF + browser cutaway & label viewer pattern.
- `openbibleinfo/3D-Temple-Mount` (**MIT**): Procedural WebGL + Blender Cycles parity.
- `Fours/tabernacle` (**MIT**): Modern Three.js walkable controller.
- `yinonov/temple-site` (**MIT**): Source-attributed notes + CC0 ambientCG materials.

## 2. Authoritative Architectural References

- **Charles Chipiez & Georges Perrot** (1889), *Le Temple de Jérusalem* — Scaled plans/elevations (Wikimedia Commons `Category:Temple_of_Ezekiel`).
- **Henry Sulley** (1887 / 1892), *The Temple of Ezekiel's Prophecy* — Digitized public-domain plates (Internet Archive).
- **T. A. Busink** (1980), *Der Tempel von Jerusalem*, Vol. 2 — Critical Levantine architectural comparison.
- **Walther Zimmerli** (1983), *Ezekiel 2* (Hermeneia) — MT vs. LXX textual analysis.
- **Daniel I. Block** (1998), *The Book of Ezekiel, Chapters 25–48* (NICOT) — Detailed dimension breakdowns and Ezek 42 terraced setback profile.
- **Leen Ritmeyer** (`ritmeyer.com`) — Dual-scale reconciliation (500 × 500 cubit temple core inside 500 × 500 reed consecrated precinct).
- **John W. Schmitt & J. Carl Laney** (1997 / 2014), *Messiah's Coming Temple* — Physical scale reconstruction of all 37 Hebrew architectural terms.

## 3. Core Scriptural Ambiguities Parameterized in This App

1. **Cubit Length (Ezek 40:5; 43:13)**: `52.5 cm` Egyptian/Royal 7-handbreadth consensus vs. `51.8 cm` Judean vs. `53.2 cm` Park vs. `45.0 cm` common 6-handbreadth cubit.
2. **Outer Enclosure (Ezek 42:15–20 vs. 45:2)**: `500 × 500 cubits` (LXX, `262.5 m`) vs. `500 × 500 reeds` (MT, `3,000 cubits / 1,575 m`) via dual-scale perimeter toggle.
3. **Omitted Vertical Heights & Gatehouse Height (Ezek 40:14; 41)**: `Solomonic` baseline (`20c` gatehouses per LXX 40:14, `30c` Hekhal per 1 Kgs 6:2, `18c` 3-story side chambers) vs. `Monumental` preset (`60c` gatehouse jambs per MT 40:14, `36c` Hekhal, `48c` Ulam pylon).
4. **Ulam Depth & Temple Steps**: LXX `12c` Ulam depth & `10` steps (summing cleanly to `100c` length and `25` total steps) vs. MT `11c` / omitted step count.
5. **Omitted Furnishings**: Only the `3 × 2` cubit wooden altar/table (Ezek 41:22) is rendered inside the Sanctuary; Ark, Menorah, and Laver are intentionally omitted to remain faithful to Ezekiel's text.

## 4. Safe CC0 Material & Relief Pipeline (Phase 2+)

- **PBR Textures & HDRIs**: [Poly Haven](https://polyhaven.com) & [ambientCG](https://ambientcg.com) (100% CC0 1.0 Universal — safe for open repos and user `.glb` downloads; avoid Quixel/Fab due to standalone redistribution restrictions).
- **Iconography Reference**: [Met Museum Open Access](https://www.metmuseum.org/art/collection) (CC0 Neo-Assyrian Nimrud palm & winged-figure reliefs) for authoring custom Ezekiel 41:18–20 two-faced cherubim & palm-tree relief panels.

---

## 5. Bible Script Licensing & Safe Dual-Mode Architecture

To embed full Ezekiel 40–48 scripture alongside the 3D scene without violating copyright, API terms, or repository hygiene, the text subsystem uses a **Dual-Mode Architecture** separating zero-restriction Public Domain bundles from optional user-supplied or local-dev copyrighted translations.

### Translation Licensing Audit

| Translation | Language | Rights Holder / Status | Redistribution & Runtime Rules | App Mode |
|---|---|---|---|---|
| **WEB** (*World English Bible*) | EN | Worldwide Public Domain (Rainbow Missions) | Freely bundleable in public Git and `dist/`; must remain unmodified if labeled `WEB`. Preferred over **KJV** (which remains subject to UK Crown Copyright / Letters Patent). | **Public Bundled Default** |
| **개역한글** (*Korean Revised Version*, 1961) | KO | Korean Bible Society (`대한성서공회`); economic copyright expired **2011-12-31** (Public Domain) | Freely bundleable in public Git and `dist/`; preserve textual fidelity and moral-rights integrity (no unattributed edits). | **Public Bundled Default** |
| **ESV** (*English Standard Version*) | EN | Crossway (`api.esv.org` / `crossway.org/permissions/`) | Non-commercial study only; **no public Git redistribution**; **no permissive browser CORS**; capped at **500 verses or less than half a biblical book** (`Ezekiel 40–48` = **260 verses** across 9 of 48 chapters, safely under both caps); mandatory copyright attribution; private `Authorization: Token` header must **never** ship in client JS or Git. | **Private Local / User-Imported Only** |
| **개역개정** (*New Korean Revised Version*, 1998) | KO | Korean Bible Society (`대한성서공회`) | Active copyright requiring written permission and/or royalty even for non-commercial digital apps; **never** commit or bundle into public Git/`dist/`. | **Private User-Imported Only** |

### Dual-Mode Implementation Design

1. **Public Bundled Tier (`src/bible/data/` + `dist/`)**:
   - Ships normalized verse-indexed JSON modules for **WEB** and **개역한글** covering all 260 verses of Ezekiel 40–48.
   - Powers offline reading, verse-to-3D-zone deep linking, and chapter walkthroughs out of the box with zero API keys or network calls.
2. **Private Runtime & Local Dev Tier (Gitignored)**:
   - **Browser Runtime Import**: Users may import personal licensed JSON packs (schema-validated `ESV` or `개역개정` payloads) stored strictly inside browser **`IndexedDB` / `localStorage`**—never persisted to the repository or transmitted over the network.
   - **Local Dev Fetcher**: An optional local-only script / Vite dev middleware reads an `ESV_API_KEY` from `.env.local` (gitignored), queries `https://api.esv.org/v3/passage/text/` with `Authorization: Token <key>` server-side, and caches into `bible-local/` / `*.private.json` (both gitignored) for local developer study only.

---

## 6. Chapter-by-Chapter Ezekiel 40–48 Matrix (260 Verses) & Model Gaps

Ezekiel 40–48 totals **260 verses** across nine chapters. The matrix below records canonical measurements, current `ezekiel-temple` coverage, and verified structural or UI gaps.

| Ch. | Verses | Primary Architectural & Legal Scope | Key Explicit Numbers | Current Model Coverage & Verified Gaps |
|---|---:|---|---|---|
| **40** | 49 | Measuring reed (`6 long cubits`, `1c = 7 handbreadths`), outer wall (`6×6c`), 6 monumental gatehouses (`50×25c`), 30 outer chambers (`riṣpâ` `50c`), `100×100c` courts, preparation tables, Ulam entry (`10` steps LXX) | `6c` reed; `50×25c` gates (`6+18+10+6+8+2=50`, `6+13+6=25`); `7` outer / `8` inner / `10` Ulam steps; `30` outer chambers; `8` slaughtering + `4` hewn-stone tables (`1.5×1.5×1c`); `2` inner priests' chambers | **Modeled**: 500×500 grid, 6 gatehouses, steps, guardrooms, `1c` curbs, 30 outer chambers, North Inner tables, 2 inner priests' chambers, Ulam portal & 2 pillars. **Gaps**: splayed/latticed windows (`40:16, 22, 25, 29, 33, 36`), explicit washing chamber (`40:38`), `1`-handbreadth double-pronged hooks (`40:43`), `100c` Outer Court `DimensionGuide` (`40:19, 23, 27`). |
| **41** | 26 | Hekhal (`40×20c`, `6c` wall, `10c` door), Debir (`20×20c`, `2c` partition, `6c` door), 3-story side chambers (`30/floor = 90`, `4→5→6c`), `20c` Gizrâ, `70×90c` Binyān (`5c` wall), `3×2×2c` wooden altar/table, cherubim & palm reliefs | `100×50c` Sanctuary (`5+12+6+40+2+20+6+4+5=100`); `6c` platform (`gōbah`); `30×3` side chambers; `70×90c` (`80×100c` ext.) Binyān; `3×2c` wooden altar | **Modeled**: Exact `100×50c` Sanctuary, stepped `6→5→4c` wall ledges, `4→5→6c` side-chamber decks, Hekhal cedar double doors, `3×2c` wooden altar, Gizrâ, Binyān. **Gaps**: Debir folding double doors (`41:23–24`), splayed Sanctuary/upper windows (`41:16, 26`), winding staircase connecting 3 stories (`41:7`), carved two-faced cherubim & palm reliefs (`41:18–20, 25`). |
| **42** | 20 | Twin 3-story Priests' Chambers (`100×50c`, `10c` walkway LXX, `50c` outer wing + `50c` screen wall), 500-cubit (`LXX`) vs. 500-reed (`3,000c` MT) exterior boundary | `100×50c` blocks; `50c` screen wall; `10c` walkway; `500c` vs. `500` reeds (`3,000c`) per side | **Modeled**: Twin terraced 3-story blocks, `10c` walkway, `50c` outer wing & screen wall, `lxx-500-cubits` vs. `dual-scale-500-reeds` boundary wall. **Gaps**: `DimensionGuides` lacks a dual-scale `3,000c / 500 reeds` guide when MT reed mode is active (`DimensionGuides.tsx`); gallery columns/stairs detail. |
| **43** | 27 | Return of YHWH's glory from the East, Altar of Burnt Offering (`Har'el` / `Ari'el`), consecration ordinances (`7` days) | `18×18×1c` base (`ḥêq hāʾāreṣ`), `16×16×2c` lower ledge, `14×14×4c` upper ledge, `12×12×4c` hearth (`11c` total) + `4` `1c` horns + `1c` border rim (`gĕbûl`) + east steps | **Modeled**: 4 stepped altar tiers (`18→16→14→12`), `4` corner horns, recessed hearth basin, east steps (`43:17`). **Gaps**: explicit `1c` settling-ledge border rim (`gĕbûl`) and base drainage trench profile (`43:13, 17`), glory-entry tour/visual cue (`43:1–5`). |
| **44** | 31 | Sealed East Outer Gate for the Prince (`44:1–3`), sanctuary access boundary (uncircumcised / Levites vs. Zadokite priests), priestly vestments & linen chamber rules | Sealed East Gate; Zadokite vs. Levitical inner/outer court access boundary | **Modeled**: Sealed bronze/gold East Outer Gate doors (`Gatehouse.tsx`). **Gaps**: Ch. 44 ordinance metadata, Prince's porch dining context at East Outer Gate (`44:3`), holiness-gradient / access-tier spatial overlay. |
| **45** | 25 | Holy Oblation (`25,000×25,000c` subdivided `10,000` Zadokite + `10,000` Levites + `5,000` city), `50c` Migrash pasture (`45:2`), weights/measures (`ephah/bath/shekel`), Prince's offerings & festivals | `50c` Migrash; `25,000×25,000c` oblation (`10,000 / 10,000 / 5,000 × 25,000c`); `100` lambs/ram/grain ratios | **Modeled**: `50c` Migrash strip around `500×500c` complex (`OuterComplex.tsx`). **Gaps**: Ch. 45 macro Holy Oblation overlay, Prince's allotment flanking E/W, ordinance reference cards (`45:9–25`). |
| **46** | 24 | Sabbath & New Moon East Inner Gate opening (`46:1–12`), Prince's entry/exit rule, inner priests' boiling & baking kitchens (`46:19–20`), 4 corner people's kitchens (`40×30c`, `46:21–24`) | `4` corner kitchens (`40×30c`); perimeter hearth ledges (`46:23`); inner priests' kitchen west of twin blocks (`46:19–20`) | **Modeled**: 4 corner kitchens (`40×30c` walls + basalt slab in `OuterComplex.tsx`). **Gaps**: masonry hearth ledges & boiling cauldrons lining kitchen interiors (`46:23`), inner priests' boiling/baking rooms west of Priests' Blocks (`46:19–20`), East Inner Gate Sabbath open/shut state & festival circuit annotations (`46:1–12`). |
| **47** | 23 | Temple river (`47:1–12`) measured `4 × 1,000c` (`4,000c`: ankle, knee, waist, uncrossable) healing the Arabah/Dead Sea, evergreen trees (`12` harvests); tribal land borders (`47:13–23`) | `1,000c` × 4 (`4,000c`) river depth stations; healing trees on both banks; Israel outer borders (`47:13–20`) | **Modeled**: River rill from Sanctuary threshold (`-50`) south of Altar & East gates to `X=370` + `8` bank trees (`TempleRiver.tsx`). **Gaps**: `4,000c` (`4×1,000c`) 4-depth measurement stations (`47:3–5`), Arabah/Dead Sea outflow terrain, animated flow shader, Ch. 47:13–23 border map mode. |
| **48** | 35 | 12 Tribal horizontal strips (7 North: Dan–Judah; Sacred Oblation center; 5 South: Benjamin–Gad), `4,500×4,500c` city + `250c` pasture (`5,000×5,000c`), 12 named gates (`3` per side), `"YHWH Shammah"` | `12` tribes; `25,000×25,000c` oblation; `4,500×4,500c` city + `250c` open land; `18,000c` perimeter; `12` named city gates (`48:30–34`) | **Modeled**: Not yet modeled. **Gaps**: Macro-Geography mode for Ch. 47:13–48:35 (12 tribal strips, Sacred Oblation `terumah`, `4,500×4,500c` New City with 12 named tribal gates). |

### Cross-Cutting UI & Export Gaps Identified in Code Audit

- **Inspector Height Sync (`src/ui/InspectorPanel.tsx` + `src/spec/templeSpec.ts`)**: `TEMPLE_ELEMENTS` stores static `dimensionsCubits.height` values (`20c` gatehouses, `34c` Ulam, `30c` Hekhal, `18c` side chambers/priests blocks, `22c` Western Building) that do not update when `heightPreset` switches to `monumental` (`60c`, `48c`, `36c`, `21c`, `26c`). Additionally, the Section Cutaway slider caps at `45c`, below Monumental `48c`/`60c` elevations (`61.5c`/`67.5c` above grade).
- **GLB Export Cleanliness (`src/scene/TempleRoot.tsx` + `src/scene/exportGlb.ts`)**: `<DimensionGuides />` is currently mounted inside `rootRef` (`EzekielTemple`), so exporting with `onlyVisible: true` while dimensions are toggled on embeds guide lines and `<Text>` meshes inside `.glb` output.

---

## 7. Three.js 0.187 Hyper-Realism, CC0 Asset Manifest & Local-LLM Routing

### Verified CC0 Material & Sky Manifest

All Phase 2+ textures and HDRIs are strictly **CC0 1.0 Universal** (safe for open-source commits, Vite static bundling, and downstream `.glb` export):

- **Poly Haven (`polyhaven.com`) CC0 Slugs**:
  - Stone / Masonry / Pavement: `white_sandstone_blocks_02`, `sandstone_blocks_04`, `sandstone_blocks_05`, `pavement_01`, `monastery_stone_floor`
  - Cedar & Dark Woodwork: `japanese_cedar_planks`, `dark_paneled_wood`
  - Judean Terrain & Ground: `dry_ground_01`, `dry_ground_rocks`
  - Sky / Lighting HDRIs: `goegap`, `fouriesburg_mountain_midday`, `syferfontein_0d_clear_puresky`
- **ambientCG (`ambientcg.com`) CC0 Asset IDs** (filling Poly Haven's bronze/gold PBR and travertine tile gaps):
  - Travertine & Stone Tiles: `Travertine009`, `Tiles143`
  - Burnished Bronze & Gold Trim: `Metal008`, `Metal015`, `Metal048A`
- **Met Museum Open Access (`metmuseum.org`) CC0 Nimrud Relief References** (for authoring custom tileable height/normal bas-relief panels of Ezek 41:18–20 two-faced cherubim & sacred palm trees):
  - `322610` (`32.143.3`), `322595` (`31.72.3`), `322614` (`32.143.7`), `322615` (`32.143.8`), `322616` (`32.143.9`), `322617` (`32.143.10`), `322608` (`32.143.1`), `322609` (`32.143.2`).

### `three@0.187.0` + `@react-three/fiber@9.8.2` Technical Constraints

1. **Shadow Map Deprecation**: `<Canvas shadows>` in `TempleScene.tsx` triggers Three.js `0.187.0` `PCFSoftShadowMap` deprecation warnings. Use `<Canvas shadows="percentage">` (or explicit `PCFShadowMap` / `VSMShadowMap`) and verify zero console deprecation warnings.
2. **Offline IBL (`PMREMGenerator`)**: Never use `@react-three/drei`'s `<Environment preset="...">` (fetches remote CDN HDRs and fails offline/E2E). Compile a local bundled `.hdr`/`.exr` or procedural Levantine sky dome into an environment cubemap via `THREE.PMREMGenerator` inside the scene.
3. **Cutaway & GLB-Safe Water/PBR Shaders**: Do **not** mount `three/examples/jsm/objects/Water.js` or raw `ShaderMaterial` inside `TempleRoot`—they break `SECTION_CLIP_PLANE` clipping and fail `GLTFExporter`. Use `THREE.MeshPhysicalMaterial` + `onBeforeCompile` for animated flowing water ripples so standard PBR fallback exports cleanly to `.glb` while obeying clipping planes.
4. **Uniform Section Clipping**: Apply `clippingPlanes: SHARED_CLIPPING_PLANES` and `clipShadows: true` to **all** scene materials in `src/scene/materials.ts` (currently missing on `water`, `foliage`, and `terrainSand`) and verify `<Edges>` wireframe overlays obey clipping planes.
5. **World-Scale Box UV Normalization (`scaleBoxGeometryUVs`)**: Because assemblies use variable `boxGeometry` dimensions in cubits, normalize box face UVs to world-cubit dimensions so sandstone ashlar courses and cedar planks never stretch across long walls vs. short piers.
6. **Clean `.glb` Export Isolation**: Move `<DimensionGuides />` outside `rootRef` (or hide `DimensionGuides` before calling `GLTFExporter` and restore visibility in `finally`) so exported `.glb` files contain pure architectural geometry + `node.extras`.
7. **Bundle Splitting**: Configure Vite `build.rollupOptions.output.manualChunks` (separating `three`, `r3f/drei`, and UI/bible packs) and dynamically `import('./exportGlb')` only when export is triggered.
8. **Playwright WebGL E2E Environment**: Cached Playwright Chromium binaries exist in `~/.cache/ms-playwright` (`chromium-1254`, `chromium_headless_shell-1254`), but missing Ubuntu shared system libraries require `npx playwright install-deps` (or host package provisioning) before headless SwiftShader/GPU WebGL visual smoke tests can execute cleanly.

### File-Size Audit & Local-LLM (`agent-harness`) Routing Strategy

`/home/ugnchoi/projects/local-agent-harness/harness.py` enforces `MAX_INPUT_BYTES = 24000` per file and payload snapshot (`local_context_tokens` = `4096`–`8192`). Current codebase byte-size audit:

| File | Current Size | Harness Eligibility | Routing Action |
|---|---:|---|---|
| `src/spec/templeSpec.ts` | `33,299 B` | **Over 24 KB limit** | **Hosted subagent** modularizes into `<= 12 KB` domain modules (`constants.ts`, `gates.ts`, `sanctuary.ts`, `elements.ts`) before local edits. |
| `src/ui/InspectorPanel.tsx` | `21,427 B` | **Near 24 KB limit** | **Hosted subagent** splits into tab subcomponents (`InspectTab.tsx`, `ZonesTab.tsx`, `ParamsTab.tsx`) before local edits. |
| `src/tour/tourStops.ts` | `14,920 B` | Under cap, **nuanced Korean prose** | **Hosted subagent** (per global rule: nuanced Korean copy stays on hosted models). |
| `src/scene/assemblies/Sanctuary.tsx` | `16,266 B` | Complex multi-mesh R3F + reliefs | **Hosted subagent** or split sub-assemblies (`Ulam.tsx`, `Hekhal.tsx`, `SideChambers.tsx`). |
| `src/spec/units.ts` (`3,146 B`), `src/spec/types.ts` (`1,861 B`), `src/scene/exportGlb.ts` (`1,015 B`), `src/ui/ScaleHud.tsx` (`2,488 B`), pure test/data files | `1–6 KB` | **Ideal for `local-llm (agent-harness)`** | Route bounded 1–2 file edits with deterministic `vitest` / `tsc` / `biome` verification gates to `agent-harness` (`hybrid` mode). |
