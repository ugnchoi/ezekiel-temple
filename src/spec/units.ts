import { HEIGHT_PRESETS } from './constants';
import type {
  BilingualText,
  CubitStandardId,
  DisplayUnit,
  HeightPresetId,
  Language,
  TempleElementSpec,
} from './types';

export interface CubitStandardInfo {
  id: CubitStandardId;
  meters: number;
  centimeters: number;
  label: BilingualText;
  note: BilingualText;
}

export const CUBIT_STANDARDS: Record<CubitStandardId, CubitStandardInfo> = {
  'royal-52.5': {
    id: 'royal-52.5',
    meters: 0.525,
    centimeters: 52.5,
    label: {
      en: '52.5 cm · Long / Royal (7 handbreadths)',
      ko: '52.5 cm · 긴 척 / 왕실 규빗 (7 손바닥)',
    },
    note: {
      en: 'Archaeological Egyptian/Levantine royal cubit consensus matching Ezek 40:5 ("cubit and a handbreadth").',
      ko: '겔 40:5("한 규빗에 손바닥 넓이 하나를 더한 것")에 부합하는 고고학 표준 왕실 규빗입니다.',
    },
  },
  'judean-51.8': {
    id: 'judean-51.8',
    meters: 0.518,
    centimeters: 51.8,
    label: {
      en: '51.8 cm · Judean Long Cubit (44.4 + 7.4 cm)',
      ko: '51.8 cm · 유다 긴 규빗 (44.4 + 7.4 cm)',
    },
    note: {
      en: 'Derived from Siloam Tunnel / Judean standard cubit (44.4 cm) plus one handbreadth.',
      ko: '실로암 터널 등 유다 표준 규빗(44.4 cm)에 한 손바닥 너비를 더한 환산값입니다.',
    },
  },
  'park-53.2': {
    id: 'park-53.2',
    meters: 0.532,
    centimeters: 53.2,
    label: {
      en: '53.2 cm · Redemption History (45.6 + 7.6 cm)',
      ko: '53.2 cm · 구속사 시리즈 기준 (45.6 + 7.6 cm)',
    },
    note: {
      en: 'Used in Rev. Abraham Park’s Korean Ezekiel’s Temple architectural studies (500 reeds = 1,596 m).',
      ko: '국내 《여호와 삼마 에스겔 성전》 도해에서 사용하는 긴 규빗 환산치(500척 = 1,596 m)입니다.',
    },
  },
  'common-45.0': {
    id: 'common-45.0',
    meters: 0.45,
    centimeters: 45.0,
    label: {
      en: '45.0 cm · Common Cubit (6 handbreadths)',
      ko: '45.0 cm · 일반 규빗 (6 손바닥)',
    },
    note: {
      en: 'Standard 6-handbreadth biblical cubit for side-by-side scale comparison.',
      ko: '6 손바닥 너비의 일반 성경 규빗과 비교하기 위한 기준값입니다.',
    },
  },
};

export const HANDBREADTHS_PER_LONG_CUBIT = 7;

export function cubitsToUnit(cubits: number, unit: DisplayUnit, cubitMeters: number): number {
  switch (unit) {
    case 'cubits':
      return cubits;
    case 'reeds':
      return cubits / 6;
    case 'handbreadths':
      return cubits * HANDBREADTHS_PER_LONG_CUBIT;
    case 'meters':
      return cubits * cubitMeters;
    case 'feet':
      return cubits * cubitMeters * 3.280839895;
  }
}

export function unitSuffix(unit: DisplayUnit, lang: Language): string {
  switch (unit) {
    case 'cubits':
      return lang === 'ko' ? '규빗' : 'c';
    case 'reeds':
      return lang === 'ko' ? '척(갈대)' : 'rd';
    case 'handbreadths':
      return lang === 'ko' ? '손바닥' : 'hb';
    case 'meters':
      return 'm';
    case 'feet':
      return 'ft';
  }
}

const ALL_DISPLAY_UNITS: readonly DisplayUnit[] = [
  'cubits',
  'reeds',
  'handbreadths',
  'meters',
  'feet',
];

export function formatAllUnitConversions(
  cubits: number,
  cubitMeters: number,
  lang: Language,
): ReadonlyArray<{ unit: DisplayUnit; formatted: string }> {
  return ALL_DISPLAY_UNITS.map((unit) => ({
    unit,
    formatted: formatDimension(cubits, unit, cubitMeters, lang),
  }));
}

export function formatDimension(
  cubits: number,
  unit: DisplayUnit,
  cubitMeters: number,
  lang: Language,
): string {
  const value = cubitsToUnit(cubits, unit, cubitMeters);
  const rounded = Math.abs(value - Math.round(value)) < 0.05 ? value.toFixed(0) : value.toFixed(1);
  return `${rounded} ${unitSuffix(unit, lang)}`;
}

export function resolveElementHeight(
  element: TempleElementSpec,
  heightPreset: HeightPresetId,
): number | undefined {
  const h = HEIGHT_PRESETS[heightPreset];
  switch (element.id) {
    case 'outer-wall':
      return h.outerWall;
    case 'gate-outer-east':
    case 'gate-outer-north':
    case 'gate-outer-south':
    case 'gate-inner-east':
    case 'gate-inner-north':
    case 'gate-inner-south':
      return h.gatehouse;
    case 'outer-court-chambers':
      return h.outerChamber;
    case 'corner-kitchens':
      return h.kitchenWall;
    case 'sanctuary-ulam':
      return h.ulam;
    case 'sanctuary-hekhal':
      return h.hekhal;
    case 'sanctuary-side-chambers':
      return h.sideChamberStories[0] + h.sideChamberStories[1] + h.sideChamberStories[2];
    case 'priests-blocks':
      return h.priestsBlockStories[0] + h.priestsBlockStories[1] + h.priestsBlockStories[2];
    case 'western-building':
      return h.westernBuilding;
    default:
      return element.dimensionsCubits.height;
  }
}

export function formatDualScaleReedLabel(
  displayUnit: DisplayUnit,
  cubitMeters: number,
  lang: Language,
): string {
  const reedText = formatDimension(3000, 'reeds', cubitMeters, lang);
  if (displayUnit === 'reeds') {
    return reedText;
  }
  return `${formatDimension(3000, displayUnit, cubitMeters, lang)} · ${reedText}`;
}
