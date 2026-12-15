import { Y_GROUND, Y_INNER, Y_OUTER } from './constants';
import type { GatePlacement } from './types';

// ---------------------------------------------------------------------------
// Gatehouse modular breakdown (Ezek 40:6-16): 50c length × 25c width
// ---------------------------------------------------------------------------
export const GATE_SPEC = {
  length: 50,
  width: 25,
  outerThreshold: 6,
  guardroomLength: 6, // × 3 = 18
  pierLength: 5, // × 2 = 10
  innerThreshold: 6,
  vestibuleDepth: 8,
  vestibuleEndJamb: 2,
  guardroomDepth: 6, // each side (6 + 13 + 6 = 25)
  corridorWidth: 13,
  doorOpening: 10,
  curbWidth: 1,
  curbHeight: 1,
} as const;

export const GATE_PLACEMENTS: GatePlacement[] = [
  {
    id: 'gate-outer-east',
    kind: 'outer',
    direction: 'east',
    centerX: 225,
    centerZ: 0,
    rotationY: 0, // local +X points East (exterior)
    baseY: Y_GROUND,
    stepCount: 7,
    stepRiseTotal: Y_OUTER - Y_GROUND,
    sealed: true,
    bounds: { minX: 200, maxX: 250, minZ: -12.5, maxZ: 12.5 },
  },
  {
    id: 'gate-outer-north',
    kind: 'outer',
    direction: 'north',
    centerX: 0,
    centerZ: -225,
    rotationY: Math.PI / 2, // local +X points -Z (North exterior)
    baseY: Y_GROUND,
    stepCount: 7,
    stepRiseTotal: Y_OUTER - Y_GROUND,
    bounds: { minX: -12.5, maxX: 12.5, minZ: -250, maxZ: -200 },
  },
  {
    id: 'gate-outer-south',
    kind: 'outer',
    direction: 'south',
    centerX: 0,
    centerZ: 225,
    rotationY: -Math.PI / 2, // local +X points +Z (South exterior)
    baseY: Y_GROUND,
    stepCount: 7,
    stepRiseTotal: Y_OUTER - Y_GROUND,
    bounds: { minX: -12.5, maxX: 12.5, minZ: 200, maxZ: 250 },
  },
  {
    id: 'gate-inner-east',
    kind: 'inner',
    direction: 'east',
    centerX: 75,
    centerZ: 0,
    rotationY: 0, // local +X points outward (+X) where vestibule & 8 steps sit
    baseY: Y_OUTER,
    stepCount: 8,
    stepRiseTotal: Y_INNER - Y_OUTER,
    bounds: { minX: 50, maxX: 100, minZ: -12.5, maxZ: 12.5 },
  },
  {
    id: 'gate-inner-north',
    kind: 'inner',
    direction: 'north',
    centerX: 0,
    centerZ: -75,
    rotationY: Math.PI / 2,
    baseY: Y_OUTER,
    stepCount: 8,
    stepRiseTotal: Y_INNER - Y_OUTER,
    hasSacrificeTables: true,
    bounds: { minX: -12.5, maxX: 12.5, minZ: -100, maxZ: -50 },
  },
  {
    id: 'gate-inner-south',
    kind: 'inner',
    direction: 'south',
    centerX: 0,
    centerZ: 75,
    rotationY: -Math.PI / 2,
    baseY: Y_OUTER,
    stepCount: 8,
    stepRiseTotal: Y_INNER - Y_OUTER,
    bounds: { minX: -12.5, maxX: 12.5, minZ: 50, maxZ: 100 },
  },
];
