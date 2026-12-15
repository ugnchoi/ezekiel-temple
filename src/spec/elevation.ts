import {
  COMPLEX_HALF,
  INNER_COURT_BOUNDS,
  Y_GROUND,
  Y_INNER,
  Y_OUTER,
  Y_TEMPLE,
} from './constants';
import { GATE_PLACEMENTS } from './gates';
import { SANCTUARY_SPEC } from './sanctuary';
import type { Bounds2D } from './types';

// ---------------------------------------------------------------------------
// Surface height query for 1.7m human-scale walk mode
// ---------------------------------------------------------------------------
function inBounds(x: number, z: number, b: Bounds2D): boolean {
  return x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ;
}

/** Return the floor/step elevation in cubits at world XZ coordinates. */
export function getSurfaceHeightAt(x: number, z: number): number {
  // 10 Sanctuary steps (X [-50, -40], Z [-10, 10]) ascending Westward from Y_INNER to Y_TEMPLE
  if (x >= -50 && x <= -40 && z >= -10 && z <= 10) {
    const t = (-40 - x) / 10;
    return Y_INNER + Math.max(0, Math.min(1, t)) * (Y_TEMPLE - Y_INNER);
  }
  // Sanctuary raised platform
  if (inBounds(x, z, SANCTUARY_SPEC.platformBounds)) {
    return Y_TEMPLE;
  }

  // 8 Inner Gate steps
  // Inner East steps: X [100, 108], Z [-12.5, 12.5] ascending Westward
  if (x >= 100 && x <= 108 && z >= -12.5 && z <= 12.5) {
    const t = (108 - x) / 8;
    return Y_OUTER + Math.max(0, Math.min(1, t)) * (Y_INNER - Y_OUTER);
  }
  // Inner North steps: X [-12.5, 12.5], Z [-108, -100] ascending Southward
  if (x >= -12.5 && x <= 12.5 && z >= -108 && z <= -100) {
    const t = (z + 108) / 8;
    return Y_OUTER + Math.max(0, Math.min(1, t)) * (Y_INNER - Y_OUTER);
  }
  // Inner South steps: X [-12.5, 12.5], Z [100, 108] ascending Northward
  if (x >= -12.5 && x <= 12.5 && z >= 100 && z <= 108) {
    const t = (108 - z) / 8;
    return Y_OUTER + Math.max(0, Math.min(1, t)) * (Y_INNER - Y_OUTER);
  }

  // Inner Court + 3 Inner Gates floor
  if (
    inBounds(x, z, INNER_COURT_BOUNDS) ||
    GATE_PLACEMENTS.some((g) => g.kind === 'inner' && inBounds(x, z, g.bounds))
  ) {
    return Y_INNER;
  }

  // 7 Outer Gate steps
  // Outer East steps: X [250, 257], Z [-12.5, 12.5]
  if (x >= 250 && x <= 257 && z >= -12.5 && z <= 12.5) {
    const t = (257 - x) / 7;
    return Y_GROUND + Math.max(0, Math.min(1, t)) * (Y_OUTER - Y_GROUND);
  }
  // Outer North steps: X [-12.5, 12.5], Z [-257, -250]
  if (x >= -12.5 && x <= 12.5 && z >= -257 && z <= -250) {
    const t = (z + 257) / 7;
    return Y_GROUND + Math.max(0, Math.min(1, t)) * (Y_OUTER - Y_GROUND);
  }
  // Outer South steps: X [-12.5, 12.5], Z [250, 257]
  if (x >= -12.5 && x <= 12.5 && z >= 250 && z <= 257) {
    const t = (257 - z) / 7;
    return Y_GROUND + Math.max(0, Math.min(1, t)) * (Y_OUTER - Y_GROUND);
  }

  // Outer Court 500 × 500 complex
  if (x >= -COMPLEX_HALF && x <= COMPLEX_HALF && z >= -COMPLEX_HALF && z <= COMPLEX_HALF) {
    return Y_OUTER;
  }

  return Y_GROUND;
}
