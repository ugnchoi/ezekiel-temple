# Day 01 — Research Synthesis, Safeguards & 25-Day Iteration Blueprint

- **Date**: 2026-12-04
- **Branch**: `daily-iterations` (branched from `main`, local only)
- **Track**: Track A — Research, Modularization & Rendering Hygiene
- **Execution Tier**: `hosted-subagent`
- **Status**: `completed`

## Summary of Changes

1. **Git Safeguards (`.gitignore`)**:
   - Appended `.env`, `.env.*`, `private/`, `*.private.json`, and `bible-local/` so API keys (`ESV_API_KEY`) and copyrighted local Bible files (`ESV`, `개역개정`) are excluded from public commits.
2. **Research Expansion (`docs/RESEARCH.md`, preserving Sections 1–4 verbatim)**:
   - **Section 5 (Bible Script Licensing & Dual-Mode Architecture)**: Documented ESV (`api.esv.org`, non-commercial only, 500-verse / half-book cap covering Ezekiel 40–48's 260 verses, no Git redistribution), `개역개정` (active copyright), `개역한글` (1961 economic copyright expired 2011-12-31), and `WEB` (worldwide Public Domain, preferred over UK Crown-copyrighted `KJV`), plus the Public-Bundled (`WEB` + `개역한글`) vs. Private Runtime (`IndexedDB`/`localStorage` JSON import + local `.env.local` fetcher) split.
   - **Section 6 (260-Verse Ezekiel 40–48 Matrix & Model Gaps)**: Cataloged explicit measurements and missing/simplified assemblies across all 9 chapters (`40`: 49v, `41`: 26v, `42`: 20v, `43`: 27v, `44`: 31v, `45`: 25v, `46`: 24v, `47`: 23v, `48`: 35v), including splayed windows (`40:16; 41:16, 26`), washing chamber (`40:38`), `1`-handbreadth hooks (`40:43`), Debir doors (`41:23–24`), cherubim/palm reliefs (`41:18–20`), winding stair (`41:7`), `100c` Outer Court guide, `3,000c / 500 reeds` `DimensionGuide`, `InspectorPanel` `heightPreset` sync & cutaway ceiling (`45c`), hearth ledges (`46:23`), inner priests' boiling rooms (`46:19–20`), `4,000c` 4-depth river (`47:3–5`), Ch. `44–46` ordinances, and Ch. `47:13–48` macro-geography & 12-gate city.
   - **Section 7 (Three.js 0.187 Hyper-Realism, CC0 Manifest & Harness Routing)**: Recorded verified Poly Haven (`white_sandstone_blocks_02`, `sandstone_blocks_04`, `sandstone_blocks_05`, `pavement_01`, `monastery_stone_floor`, `japanese_cedar_planks`, `dark_paneled_wood`, `dry_ground_01`, `dry_ground_rocks`, `goegap`, `fouriesburg_mountain_midday`, `syferfontein_0d_clear_puresky`) and ambientCG (`Travertine009`, `Tiles143`, `Metal008`, `Metal015`, `Metal048A`) CC0 assets, Met Museum Open Access CC0 Nimrud relief references (`322610`, `322595`, `322614–322617`, `322608–322609`), Three.js `0.187.0` / R3F `9.8.2` rendering requirements (`shadows="percentage"`, offline `PMREMGenerator` IBL, `MeshPhysicalMaterial + onBeforeCompile`, uniform `clippingPlanes`, `scaleBoxGeometryUVs`, `DimensionGuides` `.glb` export isolation, `manualChunks`, Playwright `install-deps` note), and byte-size routing audit against `/home/ugnchoi/projects/local-agent-harness` (`MAX_INPUT_BYTES = 24000`, flagging `src/spec/templeSpec.ts` at `33,299 B` and `src/ui/InspectorPanel.tsx` at `21,427 B`).
3. **25-Day Roadmap & Iteration Ledger (`docs/ROADMAP.md`, `docs/iterations/ledger.json`)**:
   - Defined concrete, verifiable daily iterations (`day-01`..`day-25`) across Tracks A–E with explicit file targets, execution tiers (`local-llm (agent-harness)`, `hybrid`, `hosted-subagent`), and verification gates.

## Baseline Verification (`npm run verify`)

- `biome check .`: passed (`36` files checked, 0 errors).
- `tsc --noEmit`: passed.
- `vitest run`: passed (`2` files, `11` tests: `templeSpec.test.ts` `8/8`, `tourStops.test.ts` `3/3`).
- `vite build`: passed (`2,732` modules transformed, `dist/assets/index-DDfF692e.js` `1,510.82 kB`, confirming the `> 1200 kB` chunk-splitting target scheduled for Day 03).

## Next Step

- **Day 02**: Modularize `src/spec/templeSpec.ts` (`33,299 B`) and `src/ui/InspectorPanel.tsx` (`21,427 B`) into `<= 16 KB` domain modules so bounded edits in Days 04+ can route cleanly through `agent-harness`.
