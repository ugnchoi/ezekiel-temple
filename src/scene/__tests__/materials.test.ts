import { afterEach, describe, expect, it } from 'vitest';
import { SECTION_CLIP_PLANE, TEMPLE_MATERIALS, updateClipPlane } from '../materials';

describe('TEMPLE_MATERIALS & SECTION_CLIP_PLANE', () => {
  afterEach(() => {
    updateClipPlane(false, 14, 0.525);
  });

  it('attaches SECTION_CLIP_PLANE and clipShadows to all 13 materials', () => {
    const materials = Object.values(TEMPLE_MATERIALS);
    expect(materials).toHaveLength(13);

    for (const material of materials) {
      expect(material.clippingPlanes).toContain(SECTION_CLIP_PLANE);
      expect(material.clipShadows).toBe(true);
    }
  });

  it('updates SECTION_CLIP_PLANE.constant based on cutaway state', () => {
    updateClipPlane(true, 14, 0.525);
    expect(SECTION_CLIP_PLANE.constant).toBeCloseTo(7.35, 6);

    updateClipPlane(false, 14, 0.525);
    expect(SECTION_CLIP_PLANE.constant).toBe(1e6);
  });
});
