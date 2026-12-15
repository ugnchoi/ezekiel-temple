import {
  INNER_COURT_BOUNDS,
  PRIESTS_BLOCKS,
  requirePlacementBounds,
  WESTERN_BUILDING_SPEC,
} from './constants';
import { GATE_PLACEMENTS } from './gates';
import { SANCTUARY_SPEC } from './sanctuary';
import type { TempleElementSpec } from './types';

export const INNER_TEMPLE_ELEMENTS: TempleElementSpec[] = [
  {
    id: 'gate-inner-east',
    zone: 'inner-gates',
    name: { en: 'East Inner Gate', ko: '동쪽 안뜰 문간' },
    verses: { en: 'Ezek 40:32–34; 46:1–2', ko: '겔 40:32–34; 46:1–2' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 50,
      width: 25,
      height: 20,
      note: {
        en: '8 steps ascending from Outer Court · vestibule faces East',
        ko: '바깥뜰에서 오르는 8계단 · 현관이 바깥뜰(동쪽)을 향함',
      },
    },
    summary: {
      en: 'Eastern threshold into the priests’ Inner Court, raised 8 steps above the Outer Court with its vestibule oriented outward.',
      ko: '바깥뜰에서 8계단 올라가 제사장들의 안뜰로 들어가는 동쪽 문간으로, 현관이 바깥뜰 쪽을 향합니다.',
    },
    cameraTarget: [75, 13, 0],
    cameraOffset: [60, 42, 60],
    bounds: requirePlacementBounds(GATE_PLACEMENTS, 'gate-inner-east'),
  },
  {
    id: 'gate-inner-north',
    zone: 'inner-gates',
    name: { en: 'North Inner Gate & Sacrificial Tables', ko: '북쪽 안뜰 문간과 제물 상' },
    verses: { en: 'Ezek 40:35–43', ko: '겔 40:35–43' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 50,
      width: 25,
      height: 20,
      note: {
        en: '8 slaughtering tables + 4 hewn stone tables (1.5×1.5×1c) + washing room',
        ko: '도살용 상 8개 + 다듬은 돌 상 4개(1.5×1.5×1) + 씻는 방',
      },
    },
    summary: {
      en: 'Primary sacrificial preparation gate featuring an adjoining washing chamber, 8 slaughtering tables, and 4 hewn-stone instrument tables.',
      ko: '제물을 씻는 방과 8개의 제물 잡는 상, 4개의 다듬은 돌 상(1.5×1.5×1규빗)이 배치된 북쪽 안뜰 문간입니다.',
    },
    cameraTarget: [0, 12, -75],
    cameraOffset: [55, 38, -55],
    bounds: requirePlacementBounds(GATE_PLACEMENTS, 'gate-inner-north'),
  },
  {
    id: 'gate-inner-south',
    zone: 'inner-gates',
    name: { en: 'South Inner Gate', ko: '남쪽 안뜰 문간' },
    verses: { en: 'Ezek 40:28–31', ko: '겔 40:28–31' },
    confidence: 'explicit',
    dimensionsCubits: { length: 50, width: 25, height: 20 },
    summary: {
      en: 'Southern 50×25 cubit inner gatehouse ascended by 8 steps from the South Outer Court.',
      ko: '남쪽 바깥뜰에서 8계단을 올라 안뜰로 진입하는 50×25규빗 문간입니다.',
    },
    cameraTarget: [0, 12, 75],
    cameraOffset: [55, 38, 55],
    bounds: requirePlacementBounds(GATE_PLACEMENTS, 'gate-inner-south'),
  },
  {
    id: 'inner-court',
    zone: 'inner-court',
    name: {
      en: 'Inner Court (100 × 100) & Priests’ Chambers',
      ko: '안뜰 (100 × 100 규빗)과 제사장 방',
    },
    verses: { en: 'Ezek 40:44–47', ko: '겔 40:44–47' },
    confidence: 'explicit',
    dimensionsCubits: { length: 100, width: 100 },
    summary: {
      en: '100 × 100 cubit paved terrace reserved for the Zadokite priesthood, containing two chambers near the inner gates and centered on the Altar.',
      ko: '사독 자손 제사장들을 위해 구별된 100×100규빗 정사각형 뜰로, 북문과 남문 곁의 방들과 중앙 번제단을 품고 있습니다.',
    },
    cameraTarget: [0, 9, 0],
    cameraOffset: [95, 75, 95],
    bounds: INNER_COURT_BOUNDS,
  },
  {
    id: 'altar-burnt-offering',
    zone: 'altar',
    name: { en: 'Altar of Burnt Offering (Har’el)', ko: '번제단 (하르엘 / 아리엘)' },
    verses: { en: 'Ezek 43:13–17', ko: '겔 43:13–17' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 18,
      width: 18,
      height: 11,
      note: {
        en: 'Stepped tiers: 18×18×1 base · 16×16×2 · 14×14×4 · 12×12×4 hearth + 4 horns · east steps',
        ko: '계단식 단: 밑단 18×18×1 · 2단 16×16×2 · 3단 14×14×4 · 화덕 12×12×4 + 네 뿔 · 동향 계단',
      },
    },
    summary: {
      en: 'Ziggurat-stepped stone altar standing at the geometric center of the temple square, crowned with four corner horns and ascended from the east.',
      ko: '성전 전체 구역의 기하학적 중심에 서 있는 4단 계단식 석조 제단으로, 네 모서리 뿔과 동쪽을 향한 계단을 갖추고 있습니다.',
    },
    cameraTarget: [0, 13, 0],
    cameraOffset: [26, 18, 26],
    bounds: { minX: -9, maxX: 9, minZ: -9, maxZ: 9 },
  },
  {
    id: 'sanctuary-ulam',
    zone: 'sanctuary',
    name: { en: 'Ulam (Temple Vestibule & Pillars)', ko: '울람 (성소 현관과 두 기둥)' },
    verses: { en: 'Ezek 40:48–49; 41:25–26', ko: '겔 40:48–49; 41:25–26' },
    confidence: 'derived',
    dimensionsCubits: {
      length: 12,
      width: 20,
      height: 34,
      note: {
        en: '10 steps ascending 6c platform · 14c doorway · 2 flanking pillars · wooden overhang',
        ko: '6규빗 지대 위 10계단 · 14규빗 출입구 · 양옆 두 기둥 · 나무 현관 들보',
      },
    },
    summary: {
      en: 'Monumental portico raised 6 cubits above the Inner Court on 10 wide steps, framed by two free-standing pillars and a 14-cubit portal.',
      ko: '안뜰보다 6규빗 높은 기단 위에 10계단으로 올라가는 현관으로, 양옆에 세운 두 기둥과 14규빗 너비의 문이 있습니다.',
    },
    scholarlyNote: {
      en: 'LXX reads 12 cubits deep and 10 steps (completing the exact 100c sanctuary length and 25 total steps); MT reads 11 cubits.',
      ko: 'LXX는 깊이 12규빗과 10계단을 기록하여 성소 총 길이 100규빗 및 총 25계단과 정확히 맞아떨어집니다(MT는 11규빗).',
    },
    cameraTarget: [-56, 22, 0],
    cameraOffset: [42, 24, 40],
    bounds: { minX: -67, maxX: -40, minZ: -15, maxZ: 15 },
  },
  {
    id: 'sanctuary-hekhal',
    zone: 'sanctuary',
    name: { en: 'Hekhal (Holy Place · 40 × 20)', ko: '헤칼 (성소 · 40 × 20 규빗)' },
    verses: { en: 'Ezek 41:1–2, 15–24', ko: '겔 41:1–2, 15–24' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 40,
      width: 20,
      height: 30,
      note: {
        en: '6c thick front wall · 10c folding double doors · 3×2×2c wooden table before Debir',
        ko: '전면 벽 두께 6규빗 · 10규빗 접이식 이중문 · 지성소 앞 3×2×2 나무 제단/상',
      },
    },
    summary: {
      en: 'Cedar-paneled main sanctuary hall (40 × 20 cubits) housing only the 3-cubit-high wooden altar/table before the Most Holy Place.',
      ko: '백향목으로 판벽을 두른 40×20규빗의 성소 본당으로, 지성소 앞에 높이 3규빗의 나무 제단(상)만이 놓여 있습니다.',
    },
    scholarlyNote: {
      en: 'Unlike Exodus/1 Kings, Ezekiel omits the Menorah, Table of Showbread, and Ark, mentioning only the wooden altar/table (41:22). Vertical height (30c) follows 1 Kgs 6:2.',
      ko: '출애굽기·열왕기상과 달리 에스겔서는 등잔대·떡상·언약궤를 언급하지 않고 오직 나무 단(41:22)만 기록합니다. 높이 30규빗은 왕상 6:2 비례입니다.',
    },
    cameraTarget: [-93, 24, 0],
    cameraOffset: [58, 38, 58],
    bounds: { minX: -113, maxX: -73, minZ: -10, maxZ: 10 },
  },
  {
    id: 'sanctuary-debir',
    zone: 'sanctuary',
    name: { en: 'Debir (Most Holy Place · 20 × 20)', ko: '드비르 (지성소 · 20 × 20 규빗)' },
    verses: { en: 'Ezek 41:3–4, 23–24', ko: '겔 41:3–4, 23–24' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 20,
      width: 20,
      height: 20,
      note: {
        en: '2c partition wall · 6c doorway with folding cedar leaves',
        ko: '2규빗 칸막이 벽 · 6규빗 접이식 백향목 문',
      },
    },
    summary: {
      en: 'Innermost 20 × 20 cubit square sanctuary entered through a 6-cubit doorway in the 2-cubit partition wall.',
      ko: '2규빗 두께의 벽과 6규빗 문을 통해 들어가는 20×20규빗 정사각형의 가장 거룩한 지성소입니다.',
    },
    cameraTarget: [-125, 22, 0],
    cameraOffset: [42, 30, 42],
    bounds: { minX: -135, maxX: -115, minZ: -10, maxZ: 10 },
  },
  {
    id: 'sanctuary-side-chambers',
    zone: 'sanctuary',
    name: { en: '3-Story Side Chambers (90 Rooms)', ko: '3층 골방 (총 90개 방)' },
    verses: { en: 'Ezek 41:5–11', ko: '겔 41:5–11' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 100,
      width: 50,
      height: 18,
      note: {
        en: '30 chambers × 3 stories wrapping N, W, S · widths widen 4c → 5c → 6c on stepped ledges',
        ko: '북·서·남 삼면 3층 × 30개 = 90방 · 턱진 벽을 따라 위층으로 갈수록 4→5→6규빗으로 확장',
      },
    },
    summary: {
      en: 'Three tiers of 30 chambers wrapping the North, West, and South walls of the Sanctuary. Upper floors widen inward onto recessed stone ledges so beams never pierce the holy wall.',
      ko: '성소의 북·서·남 삼면을 감싸는 3층 각 30개의 골방입니다. 들보가 성소 벽을 뚫지 않도록 벽체 턱에 얹혀 위층일수록 넓어집니다.',
    },
    cameraTarget: [-105, 22, 0],
    cameraOffset: [-75, 58, 75],
    bounds: SANCTUARY_SPEC.bounds,
  },
  {
    id: 'priests-blocks',
    zone: 'priests-blocks',
    name: { en: 'Twin Priests’ Chambers (North & South)', ko: '남북 제사장 방 (3층 계단식)' },
    verses: { en: 'Ezek 42:1–14', ko: '겔 42:1–14' },
    confidence: 'derived',
    dimensionsCubits: {
      length: 100,
      width: 50,
      height: 18,
      note: {
        en: 'Mirror-image 3-story terraced blocks flanking the Sanctuary · 10c central walkway (LXX)',
        ko: '성소 남북 대칭 3층 테라스식 구조 · 중앙 10규빗 통로(LXX)',
      },
    },
    summary: {
      en: 'Pair of three-story priestly refectories and vestries flanking the north and south 20-cubit yards, with receding upper galleries and no ground-floor pillars.',
      ko: '성소 북쪽과 남쪽 20규빗 뜰 너머에 대칭으로 서 있는 3층 건물로, 위층으로 갈수록 좁아지는 회랑(난간)을 두며 거룩한 제물을 먹고 성의를 갈아입는 곳입니다.',
    },
    cameraTarget: [-100, 18, -75],
    cameraOffset: [80, 58, -80],
    bounds: PRIESTS_BLOCKS.north,
  },
  {
    id: 'western-building',
    zone: 'western-building',
    name: { en: 'Western Building (Binyān · 70 × 90)', ko: '서쪽 건물 (빈얀 · 외곽 80 × 100)' },
    verses: { en: 'Ezek 41:12–15', ko: '겔 41:12–15' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 80,
      width: 100,
      height: 22,
      note: {
        en: 'Interior 70 × 90c surrounded by 5c walls · separated from Temple by 20c Gizrâ yard',
        ko: '내부 70×90규빗 + 5규빗 외벽 · 성전과는 20규빗 빈 터(기즈라)로 분리',
      },
    },
    summary: {
      en: 'Monumental 80 × 100 cubit rectangular building behind the 20-cubit Separate Area at the western edge of the 500-cubit complex.',
      ko: '성전 서쪽 20규빗 빈 터 너머 500규빗 구역의 서쪽 끝을 채우는 80×100규빗(내부 70×90규빗) 건물입니다.',
    },
    scholarlyNote: {
      en: 'Scripture records its exact plan dimensions (70×90 interior, 5c walls) but omits its function, doors, and height.',
      ko: '성경은 평면 치수(내부 70×90, 벽 5규빗)만 명시하고 용도·출입문·높이는 침묵합니다.',
    },
    cameraTarget: [-210, 14, 0],
    cameraOffset: [85, 65, 85],
    bounds: WESTERN_BUILDING_SPEC.exteriorBounds,
  },
  {
    id: 'temple-river',
    zone: 'river',
    name: { en: 'River Flowing from the Threshold', ko: '성전 문지방에서 흐르는 생명수 강' },
    verses: { en: 'Ezek 47:1–12', ko: '겔 47:1–12' },
    confidence: 'derived',
    dimensionsCubits: {
      note: {
        en: 'Emerges under Sanctuary threshold → south of Altar → under south side of East Gate → eastward',
        ko: '성소 문지방 밑에서 발원 → 제단 남쪽 → 동문 남쪽 곁을 지나 동쪽으로 흘러나감',
      },
    },
    summary: {
      en: 'Healing stream trickling from beneath the eastern threshold of the Sanctuary, passing south of the Altar and exiting south of the East Gate before deepening toward the Jordan Rift.',
      ko: '성소 동쪽 문지방 아래에서 솟아나 제단 남쪽과 동문 남쪽을 지나 동쪽으로 흐르며 나무들을 살리는 생명수의 물줄기입니다.',
    },
    cameraTarget: [110, 8, 18],
    cameraOffset: [95, 60, 105],
    bounds: { minX: -50, maxX: 370, minZ: 0, maxZ: 40 },
  },
];
