# Design & Architectural Specification — `ezekiel-temple`

## 1. Visual System: Levantine Limestone & Mineral Slate

- **Chrome Palette** (drafting HUD):
  - Mineral Slate Canvas/Backdrop: `#14171b`
  - Elevated Surface: `#1c2026`
  - Hairline Rule: `rgba(240, 235, 225, 0.12)`
  - Warm Parchment Ink: `#f0ebe1`
  - Muted Stone Ink: `#a8a298`
  - Brass Selection / Focus Accent: `#c89d54`
  - Turquoise River Accent: `#4fa6a8`
- **3D Material Palette**:
  - Primary Ashlar Limestone: warm pale Jerusalem limestone (`#d8cdb8`, `#e3dac7`, `#c7baa3`)
  - Stone Pavement (`riṣpâ`): weathered travertine slate (`#b9ae9a`)
  - Cedar Woodwork & Doors (Ezek 41:16–25): warm cedar (`#7a4c2d`)
  - Sealed Bronze / Gold Trim (Ezek 44:1–2; Altar horns): burnished bronze (`#9c7338`)
  - Ezekiel 47 Watercourse: mineral turquoise (`#3f989c`)

## 2. Coordinate Convention & Parametric Scaling

- **Unit Kernel**: `1 local scene unit = 1 Ezekiel long cubit` inside the `EzekielTemple` root `<group>`, scaled uniformly to meters by `cubitMeters` (default `0.525 m`, making the 500×500 cubit complex `262.5 m × 262.5 m`).
- **Axes**:
  - `+X`: East (toward Outer East Gate & Kidron/Arabah outflow)
  - `-X`: West (toward Sanctuary Debir & Western Building *Binyān*)
  - `-Z`: North
  - `+Z`: South
  - `+Y`: Up
- **Origin `(0, 0)`**: Horizontal center of the Inner Court and the Altar of Burnt Offering (`X = 0, Z = 0`).

### Elevation Terrace Schedule (Long Cubits)

| Level | Elevation `Y` (cubits) | Steps Ascending | Scripture |
|---|---:|---|---|
| Exterior Grade | `0.0` | — | — |
| Outer Court & Lower Pavement | `3.5` | `7` steps (`× 0.5c`) | Ezek 40:22, 26 |
| Inner Court | `7.5` | `8` steps (`× 0.5c`) | Ezek 40:31, 34, 37 |
| Sanctuary Raised Platform (*gōbah*) | `13.5` | `10` steps (`× 0.6c`) | Ezek 41:8; LXX 40:49 |

## 3. Epistemic Confidence Taxonomy

Every element in `src/spec/templeSpec.ts` carries an explicit confidence classification:

- **`explicit`**: Directly stated numeric measurements in Ezekiel 40–48 (e.g., `50 × 25` cubit gatehouses, `40 × 20` Hekhal, `20 × 20` Debir, `18→16→14→12` Altar tiers).
- **`derived`**: Arithmetically forced by surrounding explicit dimensions or textual cross-reference (e.g., `100 × 50` overall Sanctuary footprint summing `5+12+6+40+2+20+6+4+5 = 100`; LXX 12-cubit Ulam depth).
- **`reconstructed`**: Omitted by Scripture or textually disputed; parameterized cleanly via toggles (e.g., vertical building heights, 20c vs 60c gatehouse height, 500 cubits vs 500 reeds outer precinct, 30 outer chamber placement).
