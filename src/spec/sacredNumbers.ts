import type { EzekielChapter, VerseKey } from '../bible/types';
import {
  ALTAR_TIERS,
  COMPLEX_SIZE,
  CORNER_KITCHENS,
  INNER_COURT_BOUNDS,
  MIGRASH_STRIP,
  OUTER_CHAMBERS,
  OUTER_WALL_THICKNESS,
  PRIESTS_BLOCKS,
  REED_PRECINCT_SIZE,
  WESTERN_BUILDING_SPEC,
  Y_INNER,
  Y_OUTER,
  Y_TEMPLE,
} from './constants';
import { GATE_PLACEMENTS, GATE_SPEC } from './gates';
import { SANCTUARY_SPEC } from './sanctuary';
import type { BilingualText, ConfidenceLevel } from './types';

export type SacredNumberCategory = 'dimensions' | 'counts' | 'elevations' | 'proportions';

export type SacredNumberUnit = 'cubits' | 'reeds' | 'steps' | 'count' | 'ratio' | 'handbreadths';

export interface SacredNumberEntry {
  id: string;
  category: SacredNumberCategory;
  value: number;
  secondaryValue?: number;
  unit: SacredNumberUnit;
  cubitValue?: number;
  label: BilingualText;
  formula: string;
  verses: BilingualText;
  anchorVerseKey: VerseKey;
  chapter: EzekielChapter;
  confidence: ConfidenceLevel;
  hebrewTerm?: string;
  elementIds: readonly string[];
  cameraTarget: [number, number, number];
  cameraOffset: [number, number, number];
  description: BilingualText;
}

export const SACRED_NUMBER_CATEGORY_LABELS: Record<SacredNumberCategory, BilingualText> = {
  dimensions: { en: 'Dimensions', ko: '치수' },
  counts: { en: 'Counts', ko: '개수' },
  elevations: { en: 'Elevations', ko: '높이/계단' },
  proportions: { en: 'Proportions', ko: '비례' },
};

const INNER_COURT_SIZE = INNER_COURT_BOUNDS.maxX - INNER_COURT_BOUNDS.minX;
const SANCTUARY_LENGTH_EW =
  SANCTUARY_SPEC.ewSegments.ulamWall +
  SANCTUARY_SPEC.ewSegments.ulam +
  SANCTUARY_SPEC.ewSegments.hekhalWall +
  SANCTUARY_SPEC.ewSegments.hekhal +
  SANCTUARY_SPEC.ewSegments.partitionWall +
  SANCTUARY_SPEC.ewSegments.debir +
  SANCTUARY_SPEC.ewSegments.rearWall +
  SANCTUARY_SPEC.ewSegments.rearChamber +
  SANCTUARY_SPEC.ewSegments.rearOuterWall;
const SANCTUARY_WIDTH_NS =
  (SANCTUARY_SPEC.nsSegments.outerWall +
    SANCTUARY_SPEC.nsSegments.sideChamber +
    SANCTUARY_SPEC.nsSegments.mainWall) *
    2 +
  SANCTUARY_SPEC.nsSegments.interior;
const ALTAR_TOTAL_HEIGHT = ALTAR_TIERS.reduce((sum, tier) => sum + tier.height, 0);
const WESTERN_EXT_EW =
  WESTERN_BUILDING_SPEC.exteriorBounds.maxX - WESTERN_BUILDING_SPEC.exteriorBounds.minX;
const WESTERN_EXT_NS =
  WESTERN_BUILDING_SPEC.exteriorBounds.maxZ - WESTERN_BUILDING_SPEC.exteriorBounds.minZ;
const PRIESTS_BLOCK_EW = PRIESTS_BLOCKS.north.maxX - PRIESTS_BLOCKS.north.minX;
const PRIESTS_BLOCK_NS = PRIESTS_BLOCKS.north.maxZ - PRIESTS_BLOCKS.north.minZ;

export const SACRED_NUMBERS: readonly SacredNumberEntry[] = [
  {
    id: 'measuring-reed',
    category: 'proportions',
    value: OUTER_WALL_THICKNESS,
    unit: 'cubits',
    cubitValue: OUTER_WALL_THICKNESS,
    label: { en: 'Measuring Reed (6 Long Cubits)', ko: '측량하는 장대 (6 긴 규빗)' },
    formula: '1 reed = 6 long cubits (each 1 cubit + 1 handbreadth)',
    verses: { en: 'Ezek 40:5', ko: '겔 40:5' },
    anchorVerseKey: '40:5',
    chapter: 40,
    confidence: 'explicit',
    hebrewTerm: 'qāneh',
    elementIds: ['outer-wall'],
    cameraTarget: [247, 4, 0],
    cameraOffset: [45, 22, 45],
    description: {
      en: 'Base surveying module governing the temple wall, thresholds, and guardrooms.',
      ko: '외곽 담장, 문턱, 문지기 방의 기본 단위가 되는 측량 장대입니다.',
    },
  },
  {
    id: 'outer-wall-section',
    category: 'dimensions',
    value: OUTER_WALL_THICKNESS,
    secondaryValue: OUTER_WALL_THICKNESS,
    unit: 'cubits',
    cubitValue: OUTER_WALL_THICKNESS,
    label: { en: 'Outer Wall Cross-Section (6×6c)', ko: '외곽 담장 단면 (6×6규빗)' },
    formula: '1 reed thick × 1 reed high = 6c × 6c',
    verses: { en: 'Ezek 40:5', ko: '겔 40:5' },
    anchorVerseKey: '40:5',
    chapter: 40,
    confidence: 'explicit',
    hebrewTerm: 'ḥômâ',
    elementIds: ['outer-wall'],
    cameraTarget: [247, 3, -90],
    cameraOffset: [55, 25, 45],
    description: {
      en: 'Perimeter boundary separating sacred ground from common space.',
      ko: '거룩한 곳과 속된 땅을 구별하는 정사각 단면 담장입니다.',
    },
  },
  {
    id: 'temple-square-500',
    category: 'proportions',
    value: COMPLEX_SIZE,
    secondaryValue: COMPLEX_SIZE,
    unit: 'cubits',
    cubitValue: COMPLEX_SIZE,
    label: { en: 'Temple Square (500×500c)', ko: '성전 정사각형 (500×500규빗)' },
    formula: '50 + 100 + 50 + 100 + 100 + 20 + 80 = 500c',
    verses: { en: 'Ezek 42:15–20; 45:2', ko: '겔 42:15–20; 45:2' },
    anchorVerseKey: '42:15',
    chapter: 42,
    confidence: 'explicit',
    elementIds: ['outer-wall'],
    cameraTarget: [0, 10, 0],
    cameraOffset: [340, 220, 320],
    description: {
      en: 'Exact modular square enclosing every gate, court, sanctuary hall, and western building.',
      ko: '모든 문간, 뜰, 성소와 서쪽 건물을 품는 정사각형 성전 구획입니다.',
    },
  },
  {
    id: 'dual-scale-reed-precinct',
    category: 'dimensions',
    value: REED_PRECINCT_SIZE,
    secondaryValue: 500,
    unit: 'cubits',
    cubitValue: REED_PRECINCT_SIZE,
    label: { en: 'MT Outer Precinct (500 Reeds)', ko: 'MT 외곽 경계 (500장대 = 3,000규빗)' },
    formula: '500 reeds × 6 cubits/reed = 3,000c',
    verses: { en: 'Ezek 42:16–20 (MT)', ko: '겔 42:16–20 (MT)' },
    anchorVerseKey: '42:16',
    chapter: 42,
    confidence: 'reconstructed',
    elementIds: ['outer-wall'],
    cameraTarget: [0, 10, 0],
    cameraOffset: [950, 720, 950],
    description: {
      en: 'Masoretic reading interpreting the four 500-unit sides in reeds rather than cubits.',
      ko: '사방 500을 규빗이 아닌 장대로 읽어 3,000규빗 정사각형으로 보는 해석입니다.',
    },
  },
  {
    id: 'migrash-open-strip',
    category: 'dimensions',
    value: MIGRASH_STRIP,
    unit: 'cubits',
    cubitValue: MIGRASH_STRIP,
    label: { en: 'Migrash Open Strip (50c)', ko: '미그라쉬 빈 땅 (50규빗)' },
    formula: '50c surrounding all four faces of the 500×500c square',
    verses: { en: 'Ezek 45:2', ko: '겔 45:2' },
    anchorVerseKey: '45:2',
    chapter: 45,
    confidence: 'explicit',
    hebrewTerm: 'migrāš',
    elementIds: ['outer-wall'],
    cameraTarget: [275, 2, 0],
    cameraOffset: [90, 65, 95],
    description: {
      en: 'Buffer strip encircling the entire 500-cubit sanctuary perimeter.',
      ko: '500규빗 성전 사방을 둘러싼 50규빗 폭의 빈 터입니다.',
    },
  },
  {
    id: 'gatehouse-50x25',
    category: 'dimensions',
    value: GATE_SPEC.length,
    secondaryValue: GATE_SPEC.width,
    unit: 'cubits',
    cubitValue: GATE_SPEC.length,
    label: { en: 'Gatehouse Footprint (50×25c)', ko: '문간 규격 (50×25규빗)' },
    formula: '6 + 3×6 + 2×5 + 6 + 8 + 2 = 50c; 6 + 13 + 6 = 25c',
    verses: { en: 'Ezek 40:15', ko: '겔 40:15' },
    anchorVerseKey: '40:15',
    chapter: 40,
    confidence: 'explicit',
    elementIds: [
      'gate-outer-east',
      'gate-outer-north',
      'gate-outer-south',
      'gate-inner-east',
      'gate-inner-north',
      'gate-inner-south',
    ],
    cameraTarget: [225, 10, 0],
    cameraOffset: [58, 30, 52],
    description: {
      en: 'Standardized footprint shared identically by all six outer and inner gatehouses.',
      ko: '바깥뜰과 안뜰의 여섯 문간이 모두 동일하게 따르는 평면 규격입니다.',
    },
  },
  {
    id: 'gate-guardrooms-6',
    category: 'counts',
    value: 6,
    unit: 'count',
    label: { en: 'Guardrooms per Gate (6)', ko: '문간당 문지기 방 (6개)' },
    formula: '3 chambers north + 3 chambers south = 6 (each 6×6c)',
    verses: { en: 'Ezek 40:7–12', ko: '겔 40:7–12' },
    anchorVerseKey: '40:7',
    chapter: 40,
    confidence: 'explicit',
    hebrewTerm: 'tāʾ',
    elementIds: ['gate-outer-east'],
    cameraTarget: [225, 10, 0],
    cameraOffset: [42, 34, 38],
    description: {
      en: 'Symmetrical one-reed square recesses flanking each gate corridor.',
      ko: '문간 통로 양옆에 세 개씩 마주 보는 1장대 정사각형 문지기 방입니다.',
    },
  },
  {
    id: 'ascent-25-steps',
    category: 'elevations',
    value: 7 + 8 + SANCTUARY_SPEC.steps.count,
    secondaryValue: Y_TEMPLE,
    unit: 'steps',
    cubitValue: Y_TEMPLE,
    label: { en: 'Total Ascent (25 Steps · 13.5c)', ko: '총 상승 계단 (25계단 · 13.5규빗)' },
    formula: '7 (outer) + 8 (inner) + 10 (sanctuary) = 25 steps',
    verses: { en: 'Ezek 40:22, 31; 41:8; LXX 40:49', ko: '겔 40:22, 31; 41:8; LXX 40:49' },
    anchorVerseKey: '40:22',
    chapter: 40,
    confidence: 'derived',
    elementIds: ['gate-outer-east', 'gate-inner-east', 'sanctuary-ulam'],
    cameraTarget: [-40, 11, 0],
    cameraOffset: [48, 20, 42],
    description: {
      en: 'Three terraced ascents rising from exterior grade (0c) to the Sanctuary platform (13.5c).',
      ko: '외부 지면(0)에서 바깥뜰(3.5), 안뜰(7.5), 성소 기단(13.5규빗)으로 오르는 계단입니다.',
    },
  },
  {
    id: 'outer-court-30-chambers',
    category: 'counts',
    value: OUTER_CHAMBERS.length,
    unit: 'count',
    label: { en: 'Outer Court Chambers (30)', ko: '바깥뜰 아래 박석 방 (30개)' },
    formula: '5 flanking each side × 3 outer gates = 30 chambers',
    verses: { en: 'Ezek 40:17–18', ko: '겔 40:17–18' },
    anchorVerseKey: '40:17',
    chapter: 40,
    confidence: 'explicit',
    hebrewTerm: 'riṣpâ',
    elementIds: ['outer-court-chambers'],
    cameraTarget: [235, 8, -110],
    cameraOffset: [95, 58, 95],
    description: {
      en: 'Festival chambers set along the 50-cubit lower stone pavement.',
      ko: '50규빗 폭의 아래 박석 위에 배치된 절기용 서른 개의 방입니다.',
    },
  },
  {
    id: 'sacrificial-tables-12',
    category: 'counts',
    value: 12,
    secondaryValue: 8,
    unit: 'count',
    label: { en: 'North Inner Gate Tables (8+4)', ko: '북쪽 안뜰 문간 상 (8+4개)' },
    formula: '8 slaughtering tables + 4 hewn-stone tables (1.5×1.5×1c)',
    verses: { en: 'Ezek 40:39–42', ko: '겔 40:39–42' },
    anchorVerseKey: '40:39',
    chapter: 40,
    confidence: 'explicit',
    elementIds: ['gate-inner-north'],
    cameraTarget: [0, 10, -58],
    cameraOffset: [26, 16, -32],
    description: {
      en: 'Sacrificial preparation tables arranged in and before the North Inner Gate vestibule.',
      ko: '북쪽 안뜰 문간 안팎에 놓인 제물용 여덟 상과 도구용 네 돌 상입니다.',
    },
  },
  {
    id: 'inner-court-100x100',
    category: 'proportions',
    value: INNER_COURT_SIZE,
    secondaryValue: INNER_COURT_SIZE,
    unit: 'cubits',
    cubitValue: INNER_COURT_SIZE,
    label: { en: 'Inner Court Square (100×100c)', ko: '안뜰 정사각형 (100×100규빗)' },
    formula: '100c E–W × 100c N–S = 10,000 sq cubits',
    verses: { en: 'Ezek 40:47', ko: '겔 40:47' },
    anchorVerseKey: '40:47',
    chapter: 40,
    confidence: 'explicit',
    elementIds: ['inner-court'],
    cameraTarget: [0, 9, 0],
    cameraOffset: [85, 85, 85],
    description: {
      en: 'Sacred square directly in front of the Sanctuary with the Altar at its center.',
      ko: '성소 정면 한가운데 번제단을 품는 백 규빗 정사각형 안뜰입니다.',
    },
  },
  {
    id: 'altar-tiers-18-to-12',
    category: 'elevations',
    value: ALTAR_TOTAL_HEIGHT,
    secondaryValue: 12,
    unit: 'cubits',
    cubitValue: ALTAR_TOTAL_HEIGHT,
    label: { en: 'Altar Tiers (18→12c · 11c high)', ko: '번제단 사단 (18→12 · 높이 11규빗)' },
    formula: '1 + 2 + 4 + 4 = 11c height; tiers 18→16→14→12c',
    verses: { en: 'Ezek 43:13–17', ko: '겔 43:13–17' },
    anchorVerseKey: '43:13',
    chapter: 43,
    confidence: 'explicit',
    hebrewTerm: 'ʾariʾēl',
    elementIds: ['altar-burnt-offering'],
    cameraTarget: [0, 12, 0],
    cameraOffset: [26, 14, 24],
    description: {
      en: 'Four stepped tiers crowned by a 12-cubit square hearth and four bronze horns.',
      ko: '18규빗 밑단에서 12규빗 화덕으로 좁아지며 네 뿔을 갖춘 번제단입니다.',
    },
  },
  {
    id: 'sanctuary-100x50',
    category: 'proportions',
    value: SANCTUARY_LENGTH_EW,
    secondaryValue: SANCTUARY_WIDTH_NS,
    unit: 'cubits',
    cubitValue: SANCTUARY_LENGTH_EW,
    label: { en: 'Sanctuary Footprint (100×50c)', ko: '성소 전체 규격 (100×50규빗)' },
    formula: '5+12+6+40+2+20+6+4+5 = 100c; (5+4+6)×2+20 = 50c',
    verses: { en: 'Ezek 41:1–13', ko: '겔 41:1–13' },
    anchorVerseKey: '41:13',
    chapter: 41,
    confidence: 'derived',
    elementIds: ['sanctuary-ulam', 'sanctuary-hekhal', 'sanctuary-debir'],
    cameraTarget: [-100, 22, 0],
    cameraOffset: [80, 75, 95],
    description: {
      en: 'Complete Sanctuary block summed from Ulam, Hekhal, Debir, walls, and side chambers.',
      ko: '울람·헤칼·드비르·벽체·골방을 합산해 정확히 100×50규빗을 이루는 성소입니다.',
    },
  },
  {
    id: 'side-chambers-90',
    category: 'counts',
    value: SANCTUARY_SPEC.sideChamberCountPerFloor * 3,
    secondaryValue: SANCTUARY_SPEC.sideChamberCountPerFloor,
    unit: 'count',
    label: { en: 'Stepped Side Chambers (90)', ko: '삼층 골방 (총 90개)' },
    formula: '3 stories × 30 chambers = 90 (widths 4→5→6c)',
    verses: { en: 'Ezek 41:5–7', ko: '겔 41:5–7' },
    anchorVerseKey: '41:6',
    chapter: 41,
    confidence: 'explicit',
    hebrewTerm: 'ṣēlāʿ',
    elementIds: ['sanctuary-side-chambers'],
    cameraTarget: [-110, 22, 0],
    cameraOffset: [-75, 52, 72],
    description: {
      en: 'Ninety rooms wrapping the north, west, and south flanks, widening inward by 1c per story.',
      ko: '성소 북·서·남 삼면을 감싸며 위층마다 1규빗씩 안으로 넓어지는 아흔 골방입니다.',
    },
  },
  {
    id: 'western-building-80x100',
    category: 'dimensions',
    value: WESTERN_EXT_EW,
    secondaryValue: WESTERN_EXT_NS,
    unit: 'cubits',
    cubitValue: WESTERN_EXT_EW,
    label: { en: 'Western Building (80×100c)', ko: '서쪽 건물 빈얀 (80×100규빗)' },
    formula: '70+2×5 = 80c E–W; 90+2×5 = 100c N–S (+20c yard)',
    verses: { en: 'Ezek 41:12–15', ko: '겔 41:12–15' },
    anchorVerseKey: '41:12',
    chapter: 41,
    confidence: 'explicit',
    hebrewTerm: 'binyān',
    elementIds: ['western-building'],
    cameraTarget: [-210, 14, 0],
    cameraOffset: [-70, 58, 95],
    description: {
      en: 'Thick-walled western hall completing the 500-cubit east-west temple axis.',
      ko: '5규빗 벽체로 70×90규빗 내부를 감싸며 동서 500규빗 축을 마감합니다.',
    },
  },
  {
    id: 'priests-blocks-100x50',
    category: 'dimensions',
    value: PRIESTS_BLOCK_EW,
    secondaryValue: PRIESTS_BLOCK_NS,
    unit: 'cubits',
    cubitValue: PRIESTS_BLOCK_EW,
    label: { en: 'Priests’ Chamber Blocks (100×50c)', ko: '제사장 방 건물 (100×50규빗)' },
    formula: 'Twin N/S 3-story blocks, 100c × 50c with 10c walkway',
    verses: { en: 'Ezek 42:1–14', ko: '겔 42:1–14' },
    anchorVerseKey: '42:2',
    chapter: 42,
    confidence: 'explicit',
    elementIds: ['priests-blocks'],
    cameraTarget: [-100, 14, -75],
    cameraOffset: [40, 52, -78],
    description: {
      en: 'Mirror-image three-story sacred refectories flanking the Sanctuary north and south.',
      ko: '성소 남북에 대칭으로 서 있는 100×50규빗 삼층 제사장 방입니다.',
    },
  },
  {
    id: 'corner-kitchens-4x40x30',
    category: 'counts',
    value: CORNER_KITCHENS.length,
    secondaryValue: 40,
    unit: 'count',
    label: { en: 'Corner Kitchens (4 × 40×30c)', ko: '네 모퉁이 부엌 (4 × 40×30규빗)' },
    formula: '4 open-air corner courts × (40c × 30c)',
    verses: { en: 'Ezek 46:21–24', ko: '겔 46:21–24' },
    anchorVerseKey: '46:22',
    chapter: 46,
    confidence: 'explicit',
    elementIds: ['corner-kitchens'],
    cameraTarget: [224, 5, -229],
    cameraOffset: [-45, 32, 48],
    description: {
      en: 'Four enclosed courts tucked into the corners of the Outer Court for boiling offerings.',
      ko: '바깥뜰 네 모퉁이에 마련된 40×30규빗 제물 삶는 부엌 뜰입니다.',
    },
  },
  {
    id: 'river-4x1000',
    category: 'elevations',
    value: 4000,
    secondaryValue: 1000,
    unit: 'cubits',
    cubitValue: 4000,
    label: { en: 'River Depth Intervals (4×1,000c)', ko: '강물 측량 구간 (4×1,000규빗)' },
    formula: '4 × 1,000c = 4,000c (ankle → knee → waist → flood)',
    verses: { en: 'Ezek 47:3–5', ko: '겔 47:3–5' },
    anchorVerseKey: '47:3',
    chapter: 47,
    confidence: 'explicit',
    elementIds: ['temple-river'],
    cameraTarget: [280, 4, 24],
    cameraOffset: [80, 46, 75],
    description: {
      en: 'Four eastward thousand-cubit measurements deepening into an uncrossable healing river.',
      ko: '동쪽으로 1,000규빗씩 네 번 측량하며 발목에서 헤엄칠 강으로 깊어집니다.',
    },
  },
  {
    id: 'sacred-oblation-25000',
    category: 'proportions',
    value: 25000,
    secondaryValue: 25000,
    unit: 'cubits',
    cubitValue: 25000,
    label: { en: 'Sacred Oblation (25,000×25,000c)', ko: '거룩한 예물 땅 (25,000×25,000규빗)' },
    formula: '10,000 (Priests) + 10,000 (Levites) + 5,000 (City) = 25,000c',
    verses: { en: 'Ezek 45:1–6; 48:20', ko: '겔 45:1–6; 48:20' },
    anchorVerseKey: '48:20',
    chapter: 48,
    confidence: 'explicit',
    elementIds: ['outer-wall'],
    cameraTarget: [0, 10, 0],
    cameraOffset: [420, 260, 420],
    description: {
      en: 'Macro consecrated square containing the Priests’, Levites’, and City portions.',
      ko: '제사장·레위인·성읍 구획을 모두 합쳐 이루는 중앙의 거룩한 정사각형입니다.',
    },
  },
  {
    id: 'new-city-4500-12-gates',
    category: 'dimensions',
    value: 4500,
    secondaryValue: 18000,
    unit: 'cubits',
    cubitValue: 4500,
    label: { en: 'New City (4,500c/side · 12 Gates)', ko: '새 성읍 (한 변 4,500규빗 · 12문)' },
    formula: '4 × 4,500c = 18,000c perimeter; 4,500 + 2×250 = 5,000c',
    verses: { en: 'Ezek 48:16–17, 30–35', ko: '겔 48:16–17, 30–35' },
    anchorVerseKey: '48:16',
    chapter: 48,
    confidence: 'explicit',
    elementIds: ['outer-wall'],
    cameraTarget: [0, 10, 0],
    cameraOffset: [420, 260, 420],
    description: {
      en: 'YHWH Shammah city square with three tribal gates along each of its four sides.',
      ko: '네 면에 세 문씩 열두 지파 이름을 단 여호와 삼마 성읍의 규격입니다.',
    },
  },
];

export function getSacredNumberById(id: string): SacredNumberEntry | undefined {
  return SACRED_NUMBERS.find((entry) => entry.id === id);
}

export function getSacredNumbersByCategory(
  category: SacredNumberCategory | 'all',
): readonly SacredNumberEntry[] {
  if (category === 'all') return SACRED_NUMBERS;
  return SACRED_NUMBERS.filter((entry) => entry.category === category);
}

export function getSacredNumbersForElement(elementId: string): readonly SacredNumberEntry[] {
  return SACRED_NUMBERS.filter((entry) => entry.elementIds.includes(elementId));
}

export function getSacredNumbersForChapter(chapter: EzekielChapter): readonly SacredNumberEntry[] {
  return SACRED_NUMBERS.filter((entry) => entry.chapter === chapter);
}

export function verifySacredNumbersArithmetic(): { ok: boolean; errors: string[] } {
  const errors: string[] = [];

  if (50 + 100 + 50 + 100 + 100 + 20 + 80 !== COMPLEX_SIZE) {
    errors.push('E-W complex modular sum does not equal COMPLEX_SIZE');
  }
  if (500 * OUTER_WALL_THICKNESS !== REED_PRECINCT_SIZE) {
    errors.push('500 reeds × 6 cubits does not equal REED_PRECINCT_SIZE');
  }
  const gateLengthSum =
    GATE_SPEC.outerThreshold +
    GATE_SPEC.guardroomLength * 3 +
    GATE_SPEC.pierLength * 2 +
    GATE_SPEC.innerThreshold +
    GATE_SPEC.vestibuleDepth +
    GATE_SPEC.vestibuleEndJamb;
  if (gateLengthSum !== GATE_SPEC.length) {
    errors.push(`Gate length sum ${gateLengthSum} !== ${GATE_SPEC.length}`);
  }
  if (GATE_SPEC.guardroomDepth * 2 + GATE_SPEC.corridorWidth !== GATE_SPEC.width) {
    errors.push('Gate width breakdown does not equal GATE_SPEC.width');
  }
  if (GATE_PLACEMENTS.length !== 6) {
    errors.push(`Expected 6 gate placements, found ${GATE_PLACEMENTS.length}`);
  }
  const outerGateSteps = GATE_PLACEMENTS.find((g) => g.kind === 'outer')?.stepCount ?? 0;
  const innerGateSteps = GATE_PLACEMENTS.find((g) => g.kind === 'inner')?.stepCount ?? 0;
  if (outerGateSteps + innerGateSteps + SANCTUARY_SPEC.steps.count !== 25) {
    errors.push('Total ascent steps do not sum to 25');
  }
  if (!(Y_OUTER < Y_INNER && Y_INNER < Y_TEMPLE && Y_TEMPLE === 13.5)) {
    errors.push('Terrace elevation schedule does not match 3.5 < 7.5 < 13.5');
  }
  if (OUTER_CHAMBERS.length !== 30) {
    errors.push(`Expected 30 outer chambers, found ${OUTER_CHAMBERS.length}`);
  }
  if (INNER_COURT_SIZE !== 100 || INNER_COURT_BOUNDS.maxZ - INNER_COURT_BOUNDS.minZ !== 100) {
    errors.push('Inner Court is not 100×100 cubits');
  }
  if (ALTAR_TOTAL_HEIGHT !== 11 || ALTAR_TIERS.length !== 4) {
    errors.push('Altar tiers do not sum to 11 cubits across 4 tiers');
  }
  if (SANCTUARY_LENGTH_EW !== 100 || SANCTUARY_WIDTH_NS !== 50) {
    errors.push(`Sanctuary dimensions ${SANCTUARY_LENGTH_EW}×${SANCTUARY_WIDTH_NS} !== 100×50`);
  }
  if (SANCTUARY_SPEC.sideChamberCountPerFloor * 3 !== 90) {
    errors.push('Side chambers do not total 90 across 3 stories');
  }
  if (WESTERN_EXT_EW !== 80 || WESTERN_EXT_NS !== 100) {
    errors.push('Western Building exterior is not 80×100 cubits');
  }
  if (PRIESTS_BLOCK_EW !== 100 || PRIESTS_BLOCK_NS !== 50) {
    errors.push('Priests’ block is not 100×50 cubits');
  }
  if (CORNER_KITCHENS.length !== 4) {
    errors.push(`Expected 4 corner kitchens, found ${CORNER_KITCHENS.length}`);
  }

  return { ok: errors.length === 0, errors };
}
