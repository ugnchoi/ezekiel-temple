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
