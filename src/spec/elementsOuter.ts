import { CORNER_KITCHENS, requirePlacementBounds } from './constants';
import { GATE_PLACEMENTS } from './gates';
import type { TempleElementSpec } from './types';

const OUTER_PLACEMENTS = [...GATE_PLACEMENTS, ...CORNER_KITCHENS];

export const OUTER_TEMPLE_ELEMENTS: TempleElementSpec[] = [
  {
    id: 'outer-wall',
    zone: 'outer-enclosure',
    name: { en: 'Outer Perimeter Wall (500 × 500)', ko: '바깥 담장 (500 × 500 규빗)' },
    verses: { en: 'Ezek 40:5; 42:15–20; 45:2', ko: '겔 40:5; 42:15–20; 45:2' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 500,
      width: 6,
      height: 6,
      note: {
        en: '1 reed (6 cubits) thick × 1 reed high; 500×500 square precinct',
        ko: '두께 1척(6규빗) × 높이 1척(6규빗); 500×500 정사각형 구역',
      },
    },
    summary: {
      en: 'Surrounding stone wall separating the holy precinct from the common area. Measured one reed thick and one reed high.',
      ko: '거룩한 구역과 속된 땅을 구별하는 외곽 석조 담장으로, 두께와 높이가 각각 한 장대(6규빗)입니다.',
    },
    scholarlyNote: {
      en: 'MT Ezek 42:16–19 reads 500 reeds (3,000 cubits), whereas LXX and Ezek 45:2 read 500 cubits. Switch the Enclosure toggle in Parameters to preview the dual-scale 500-reed outer precinct.',
      ko: '마소라 본문(겔 42:16–19)은 500척(갈대=3,000규빗), 칠십인역(LXX)과 겔 45:2은 500규빗으로 읽습니다. 설정에서 이중 스케일 500척 모드를 전환해 비교할 수 있습니다.',
    },
    cameraTarget: [0, 6, 0],
    cameraOffset: [310, 220, 310],
    bounds: { minX: -250, maxX: 250, minZ: -250, maxZ: 250 },
  },
  {
    id: 'gate-outer-east',
    zone: 'outer-gates',
    name: { en: 'East Outer Gate (Sealed)', ko: '동쪽 바깥 문간 (닫힌 문)' },
    verses: { en: 'Ezek 40:6–16; 44:1–3; 46:1–2', ko: '겔 40:6–16; 44:1–3; 46:1–2' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 50,
      width: 25,
      height: 20,
      note: {
        en: '7 approach steps · 6 guardrooms (6×6) · 8c inner vestibule',
        ko: '7계단 · 문지기 방 6개(6×6) · 8규빗 안쪽 현관',
      },
    },
    summary: {
      en: 'Monumental 50×25 cubit gatehouse facing east. Its outer bronze-clad doors remain shut because the glory of the LORD entered through it.',
      ko: '동쪽을 향한 50×25규빗의 장대한 문간입니다. 여호와의 영광이 이 문으로 들어왔기 때문에 바깥 문은 닫혀 있습니다.',
    },
    scholarlyNote: {
      en: 'Exact longitudinal sum: 6 (outer threshold) + 18 (3 guardrooms) + 10 (2 piers) + 6 (inner threshold) + 8 (vestibule) + 2 (jambs) = 50 cubits. Height is 20c (LXX) or 60c jambs (MT 40:14).',
      ko: '길이 합계: 6(문지방)+18(문지기방 3)+10(벽기둥 2)+6(안쪽 문지방)+8(현관)+2(문벽)=50규빗. 높이는 LXX 20규빗 / MT 60규빗으로 나뉩니다.',
    },
    cameraTarget: [225, 10, 0],
    cameraOffset: [75, 45, 65],
    bounds: requirePlacementBounds(OUTER_PLACEMENTS, 'gate-outer-east'),
  },
  {
    id: 'gate-outer-north',
    zone: 'outer-gates',
    name: { en: 'North Outer Gate', ko: '북쪽 바깥 문간' },
    verses: { en: 'Ezek 40:20–23; 46:9', ko: '겔 40:20–23; 46:9' },
    confidence: 'explicit',
    dimensionsCubits: { length: 50, width: 25, height: 20 },
    summary: {
      en: 'Identical in layout to the East Outer Gate, approached by 7 exterior steps and opening into the North Outer Court.',
      ko: '동쪽 바깥 문간과 동일한 50×25규빗 구조로, 바깥 7계단을 통해 북쪽 바깥뜰로 진입합니다.',
    },
    cameraTarget: [0, 10, -225],
    cameraOffset: [65, 45, -75],
    bounds: requirePlacementBounds(OUTER_PLACEMENTS, 'gate-outer-north'),
  },
  {
    id: 'gate-outer-south',
    zone: 'outer-gates',
    name: { en: 'South Outer Gate', ko: '남쪽 바깥 문간' },
    verses: { en: 'Ezek 40:24–27; 46:9', ko: '겔 40:24–27; 46:9' },
    confidence: 'explicit',
    dimensionsCubits: { length: 50, width: 25, height: 20 },
    summary: {
      en: 'Southern 50×25 cubit outer gatehouse with 7 steps. Pilgrims entering by the North Gate exit by the South Gate, and vice versa.',
      ko: '7계단이 있는 남쪽 바깥 문간입니다. 북문으로 들어온 순례자는 남문으로 나가도록 동선이 규정되어 있습니다.',
    },
    cameraTarget: [0, 10, 225],
    cameraOffset: [65, 45, 75],
    bounds: requirePlacementBounds(OUTER_PLACEMENTS, 'gate-outer-south'),
  },
  {
    id: 'outer-court-chambers',
    zone: 'outer-court',
    name: { en: 'Lower Pavement & 30 Outer Chambers', ko: '아래 박석과 바깥뜰 30개 방' },
    verses: { en: 'Ezek 40:17–19', ko: '겔 40:17–19' },
    confidence: 'reconstructed',
    dimensionsCubits: {
      length: 50,
      width: 24,
      height: 10,
      note: {
        en: '50c-deep stone pavement wrapping inside E, N, S walls; 30 chambers',
        ko: '동·북·남 담장 안쪽 50규빗 박석 위 30개 방 배치',
      },
    },
    summary: {
      en: 'Stone pavement running 50 cubits deep along the outer perimeter, supporting 30 dining/assembly chambers for worshippers.',
      ko: '바깥 담장 안쪽으로 50규빗 너비의 돌 박석이 깔려 있으며, 그 위에 백성들이 모이는 30개의 방이 배치됩니다.',
    },
    scholarlyNote: {
      en: 'Scripture states the count (30) and location on the lower pavement, not individual room sizes. Modeled symmetrically as 5 chambers flanking each side of the 3 outer gates.',
      ko: '성경은 방의 개수(30개)와 박석 위 위치만 명시하고 각 방의 치수는 생략하므로, 세 바깥 문 양옆에 대칭(각 5개씩)으로 재구성했습니다.',
    },
    cameraTarget: [215, 8, -95],
    cameraOffset: [-95, 65, 75],
    bounds: { minX: 200, maxX: 244, minZ: -200, maxZ: 200 },
  },
  {
    id: 'corner-kitchens',
    zone: 'outer-court',
    name: { en: '4 Corner Boiling Kitchens (40 × 30)', ko: '네 모퉁이 부엌 (40 × 30 규빗)' },
    verses: { en: 'Ezek 46:21–24', ko: '겔 46:21–24' },
    confidence: 'explicit',
    dimensionsCubits: { length: 40, width: 30, height: 8 },
    summary: {
      en: 'Four open-roofed walled courts tucked into the four corners of the Outer Court, lined with stone hearths for boiling the people’s sacrifices.',
      ko: '바깥뜰 네 모퉁이마다 자리한 40×30규빗의 지붕 없는 뜰로, 백성의 제물을 삶는 부뚜막이 둘레에 설치되어 있습니다.',
    },
    cameraTarget: [224, 8, -229],
    cameraOffset: [-75, 55, 70],
    bounds: requirePlacementBounds(OUTER_PLACEMENTS, 'kitchen-ne'),
  },
];
