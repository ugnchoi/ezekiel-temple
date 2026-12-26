import { describe, expect, it } from 'vitest';
import { computeLevantineSun } from '../SkyEnvironment';

const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;

describe('computeLevantineSun', () => {
  it('computes unit-length sunDirection and valid hex colors across the day', () => {
    for (const hour of [6.5, 12.25, 18.0]) {
      const state = computeLevantineSun(hour);
      const len = Math.hypot(state.sunDirection[0], state.sunDirection[1], state.sunDirection[2]);
      expect(len).toBeCloseTo(1, 6);
      expect(state.sunColorHex).toMatch(HEX_COLOR_RE);
      expect(state.fogColorHex).toMatch(HEX_COLOR_RE);
      expect(state.exposure).toBeGreaterThanOrEqual(0.95);
      expect(state.exposure).toBeLessThanOrEqual(1.15);
      expect(state.turbidity).toBeGreaterThanOrEqual(2.3);
      expect(state.turbidity).toBeLessThanOrEqual(4.6);
    }
  });

  it('peaks sun elevation and intensity at midday compared to dawn and dusk', () => {
    const dawn = computeLevantineSun(6.5);
    const noon = computeLevantineSun(12.25);
    const dusk = computeLevantineSun(18.0);

    expect(noon.sunPos[1]).toBeGreaterThan(dawn.sunPos[1]);
    expect(noon.sunPos[1]).toBeGreaterThan(dusk.sunPos[1]);
    expect(noon.sunIntensity).toBeGreaterThan(dawn.sunIntensity);
    expect(noon.sunIntensity).toBeGreaterThan(dusk.sunIntensity);
    expect(noon.exposure).toBeLessThan(dawn.exposure);
    expect(noon.turbidity).toBeLessThan(dusk.turbidity);
  });
});
