export type Language = 'en' | 'ko';

export type BilingualText = {
  en: string;
  ko: string;
};

export type ConfidenceLevel = 'explicit' | 'derived' | 'reconstructed';

export type CubitStandardId = 'royal-52.5' | 'judean-51.8' | 'park-53.2' | 'common-45.0';

export type EnclosureMode = 'lxx-500-cubits' | 'dual-scale-500-reeds';

export type HeightPresetId = 'solomonic' | 'monumental';

export type DisplayUnit = 'cubits' | 'reeds' | 'meters' | 'feet' | 'handbreadths';

export type ViewMode = 'orbit' | 'plan' | 'elevation-east' | 'elevation-south' | 'walk';

export type ZoneId =
  | 'outer-enclosure'
  | 'outer-gates'
  | 'outer-court'
  | 'inner-gates'
  | 'inner-court'
  | 'altar'
  | 'sanctuary'
  | 'priests-blocks'
  | 'western-building'
  | 'river';

export interface Bounds2D {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface TempleElementSpec {
  id: string;
  zone: ZoneId;
  name: BilingualText;
  verses: BilingualText;
  confidence: ConfidenceLevel;
  dimensionsCubits: {
    length?: number;
    width?: number;
    height?: number;
    note?: BilingualText;
  };
  summary: BilingualText;
  scholarlyNote?: BilingualText;
  cameraTarget: [number, number, number];
  cameraOffset: [number, number, number];
  bounds: Bounds2D;
}

export interface GatePlacement {
  id: string;
  kind: 'outer' | 'inner';
  direction: 'east' | 'north' | 'south';
  /** Center of the 50×25 footprint in local cubits */
  centerX: number;
  centerZ: number;
  /** Y rotation in radians so local +X points toward the exterior approach */
  rotationY: number;
  baseY: number;
  stepCount: number;
  stepRiseTotal: number;
  sealed?: boolean;
  hasSacrificeTables?: boolean;
  bounds: Bounds2D;
}

export interface RectPlacement {
  id: string;
  centerX: number;
  centerZ: number;
  sizeX: number;
  sizeZ: number;
  bounds: Bounds2D;
}
