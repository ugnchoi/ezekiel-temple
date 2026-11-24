# Ezekiel's Temple (`ezekiel-temple`)

A parametric, bilingual (**English / 한국어**) 3D architectural explorer and `.glb` exporter for the Temple Vision in **Ezekiel 40–48**.

Every gatehouse, court, step, chamber, altar tier, and sanctuary hall is generated procedurally from a single declarative specification in exact **biblical long cubits** (`1 local unit = 1 cubit`) and scaled by the active cubit standard (`52.5 cm` Royal default). Every geometric assembly carries its scriptural reference, dimension breakdown, and epistemic confidence tier (`explicit` | `derived` | `reconstructed`).

## Quick Start

```bash
npm install
npm run dev       # http://localhost:5175
npm run verify    # biome check, tsc, vitest, vite build
```

## Key Features (Phase 1)

- **Exact 500 × 500 Cubit Modular Grid**: Full East–West (`50 + 100 + 50 + 100 + 100 + 20 + 80 = 500`) and North–South (`50 + 100 + 50 + 100 + 50 + 100 + 50 = 500`) spatial alignment.
- **Toggleable Scholarly Interpretations**:
  - Cubit standard (`52.5 cm` Royal, `51.8 cm` Judean, `53.2 cm` Park, `45.0 cm` Common)
  - Outer enclosure (`500 × 500 cubits` LXX vs. `Dual-Scale 500 × 500 reeds` MT precinct)
  - Omitted vertical heights (`Solomonic` baseline vs. `Monumental 60-cubit gate jamb` MT reading)
- **Architectural Inspection Modes**: Perspective Orbit, Orthographic Plan & East/South Elevations, 1.7m Human-Scale Walkthrough (`WASD` / Arrows across the 7 + 8 + 10 steps), Horizontal Section Cutaway, Exploded Vertical Layers, Wireframe Edge Overlay, and Dimension Guides (`cubits`, `reeds`, `meters`, `feet`).
- **glTF / `.glb` Export**: Client-side binary `.glb` export embedding `userData` (verse ranges, confidence tier, cubit dimensions) in `node.extras` for downstream Blender or FreeCAD workflows.

## Documentation

- [DESIGN.md](./DESIGN.md) — Coordinate system, terrace schedule, visual palette, and epistemic schema.
- [docs/RESEARCH.md](./docs/RESEARCH.md) — Survey of existing 3D reconstructions, open datasets, CC0 material sources, and scriptural architectural ambiguities.
