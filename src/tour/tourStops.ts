import type { BilingualText, Language } from '../spec/types';

export type AmbientProfile =
  | 'mountain-wind'
  | 'courtyard-stone'
  | 'sanctuary-stillness'
  | 'flowing-water';

export interface TourCameraChoreography {
  fromPos: [number, number, number];
  toPos: [number, number, number];
  fromTarget: [number, number, number];
  toTarget: [number, number, number];
}

export interface TourSceneDirectives {
  cutawayEnabled?: boolean;
  cutawayHeightCubits?: number;
  explodeAmount?: number;
  showRiver?: boolean;
  sunTime?: number;
}

export interface TourStop {
  id: string;
  order: number;
  elementId: string;
  title: BilingualText;
  verses: BilingualText;
  narration: BilingualText;
  camera: TourCameraChoreography;
  sceneDirectives?: TourSceneDirectives;
  ambient: AmbientProfile;
}

export const TOUR_STOPS: TourStop[] = [
  {
    id: 'tour-01-outer-wall',
    order: 1,
    elementId: 'outer-wall',
    title: {
      en: 'Arrival at the High Mountain Precinct',
      ko: '높은 산 성전 구역 도착과 외곽 담장',
    },
    verses: { en: 'Ezek 40:1–5', ko: '겔 40:1–5' },
    narration: {
      en: 'In a vision, Ezekiel is brought to a very high mountain and meets a guide holding a linen cord and a measuring reed. Before you stands an exact five-hundred-by-five-hundred cubit sanctuary square, bounded by a stone wall one reed thick and one reed high.',
      ko: '환상 가운데 에스겔은 매우 높은 산에 이르러 삼 줄과 측량하는 장대를 든 안내자를 만납니다. 눈앞에 펼쳐진 성전은 가로와 세로가 정확히 오백 규빗인 정사각형 구역이며, 두께와 높이가 각각 한 장대, 곧 여섯 규빗인 석조 담장이 성전과 속된 땅을 구별합니다.',
    },
    camera: {
      fromPos: [360, 210, 280],
      toPos: [265, 130, 180],
      fromTarget: [-20, 12, 0],
      toTarget: [60, 10, 0],
    },
    sceneDirectives: {
      cutawayEnabled: false,
      explodeAmount: 0,
      showRiver: true,
    },
    ambient: 'mountain-wind',
  },
  {
    id: 'tour-02-east-gate',
    order: 2,
    elementId: 'gate-outer-east',
    title: {
      en: 'The Sealed East Outer Gate',
      ko: '동쪽 바깥 문간과 닫힌 문',
    },
    verses: { en: 'Ezek 40:6–16; 44:1–3', ko: '겔 40:6–16; 44:1–3' },
    narration: {
      en: 'Seven exterior steps ascend to the monumental East Outer Gate, measuring fifty cubits long and twenty-five cubits wide with three guardrooms on each flank. Later in the vision, its bronze doors remain permanently shut because the glory of the Lord entered by this way.',
      ko: '바깥에서 일곱 계단을 오르면 길이 오십 규빗, 너비 이십오 규빗의 장대한 동쪽 바깥 문간에 닿습니다. 양옆으로 여섯 개의 문지기 방이 마주 보며, 훗날 여호와의 영광이 이 문으로 들어오셨기에 바깥 문은 영원히 닫혀 있게 됩니다.',
    },
    camera: {
      fromPos: [315, 28, 52],
      toPos: [268, 12, 16],
      fromTarget: [230, 8, 0],
      toTarget: [222, 8, 0],
    },
    ambient: 'mountain-wind',
  },
  {
    id: 'tour-03-north-gate-chambers',
    order: 3,
    elementId: 'gate-outer-north',
    title: {
      en: 'North Outer Gate & Thirty Chambers',
      ko: '북쪽 바깥 문간과 아래 박석의 30개 방',
    },
    verses: { en: 'Ezek 40:17–23', ko: '겔 40:17–23' },
    narration: {
      en: 'Moving around to the north face, an identical gatehouse opens onto the Outer Court and its fifty-cubit-deep stone pavement. Arranged along this lower pavement sit thirty chambers where worshippers gather during sacred festivals.',
      ko: '북쪽으로 돌아가면 동쪽 문간과 똑같은 크기의 북쪽 바깥 문간이 바깥뜰과 맞닿아 있습니다. 담장 안쪽 오십 규빗 너비의 아래 박석 위에는 백성들이 절기 제사를 함께 나누는 서른 개의 방이 자리합니다.',
    },
    camera: {
      fromPos: [85, 55, -310],
      toPos: [-45, 32, -165],
      fromTarget: [0, 10, -220],
      toTarget: [-25, 8, -195],
    },
    ambient: 'courtyard-stone',
  },
  {
    id: 'tour-04-kitchens',
    order: 4,
    elementId: 'corner-kitchens',
    title: {
      en: 'Four Corner Boiling Kitchens',
      ko: '네 모퉁이의 제물 삶는 부엌',
    },
    verses: { en: 'Ezek 46:21–24', ko: '겔 46:21–24' },
    narration: {
      en: 'Tucked neatly into each of the four inner corners of the Outer Court stands an open-air walled enclosure measuring forty cubits by thirty. Stone hearths line the base of these courts where ministers boil the people’s fellowship sacrifices.',
      ko: '바깥뜰 네 모퉁이마다 길이 사십 규빗, 너비 삼십 규빗의 지붕 없는 뜰이 배치되어 있습니다. 둘레 벽 아래 돌 선반마다 화덕이 마련되어, 성전 봉사자들이 백성의 화목제물을 삶는 부엌으로 쓰입니다.',
    },
    camera: {
      fromPos: [145, 48, -140],
      toPos: [182, 26, -182],
      fromTarget: [224, 6, -229],
      toTarget: [224, 5, -229],
    },
    ambient: 'courtyard-stone',
  },
  {
    id: 'tour-05-inner-north-gate',
    order: 5,
    elementId: 'gate-inner-north',
    title: {
      en: 'North Inner Gate & Sacrificial Tables',
      ko: '북쪽 안뜰 문간과 여덟 개의 상',
    },
    verses: { en: 'Ezek 40:35–43', ko: '겔 40:35–43' },
    narration: {
      en: 'Eight more steps rise from the Outer Court to the North Inner Gate, whose vestibule turns outward to greet those approaching. Flanking its approach and porch sit eight slaughtering tables alongside four hewn-stone tables for sacrificial instruments.',
      ko: '바깥뜰에서 여덟 계단을 더 올라가면 현관이 바깥뜰을 향해 열린 북쪽 안뜰 문간에 들어섭니다. 문간 안팎에는 제물을 잡는 여덟 개의 상과 도구를 올려두는 네 개의 다듬은 돌 상이 정갈하게 놓여 있습니다.',
    },
    camera: {
      fromPos: [28, 22, -135],
      toPos: [10, 14, -95],
      fromTarget: [0, 10, -75],
      toTarget: [0, 10, -58],
    },
    ambient: 'courtyard-stone',
  },
  {
    id: 'tour-06-altar',
    order: 6,
    elementId: 'altar-burnt-offering',
    title: {
      en: 'The Stepped Altar at the Center',
      ko: '성전의 중심, 사단 계단식 번제단',
    },
    verses: { en: 'Ezek 40:47; 43:13–17', ko: '겔 40:47; 43:13–17' },
    narration: {
      en: 'At the exact geometric heart of the entire complex stands the Altar of Burnt Offering inside the one-hundred-cubit Inner Court. Its ziggurat-like tiers step inward from an eighteen-cubit base to a twelve-cubit hearth crowned with four horns and east-facing steps.',
      ko: '백 규빗 정사각형 안뜰의 한가운데, 곧 전체 성전의 기하학적 중심에 번제단이 서 있습니다. 밑단 십팔 규빗에서 십육, 십사, 십이 규빗으로 좁아지는 계단식 단 위에는 네 모서리 뿔과 동쪽을 향한 계단이 자리합니다.',
    },
    camera: {
      fromPos: [36, 16, 30],
      toPos: [22, 13, 18],
      fromTarget: [0, 11, 0],
      toTarget: [0, 12, 0],
    },
    ambient: 'courtyard-stone',
  },
  {
    id: 'tour-07-ulam',
    order: 7,
    elementId: 'sanctuary-ulam',
    title: {
      en: 'Ten Steps to the Temple Vestibule',
      ko: '열 계단을 올라 성소 현관 울람으로',
    },
    verses: { en: 'Ezek 40:48–49; 41:25–26', ko: '겔 40:48–49; 41:25–26' },
    narration: {
      en: 'Ten wide steps ascend a six-cubit stone platform—bringing the total climb from the outside ground to twenty-five steps. Two towering bronze pillars flank the fourteen-cubit portal into the Ulam, the Sanctuary’s grand eastern vestibule.',
      ko: '열 계단을 오르면 안뜰보다 여섯 규빗 높은 성소 기단 위에 서게 되며, 바깥에서부터 총 스물다섯 계단을 오른 셈입니다. 웅장한 두 청동 기둥이 폭 십사 규빗의 문 입구를 지키며 성소 현관 울람으로 인도합니다.',
    },
    camera: {
      fromPos: [-22, 14, 14],
      toPos: [-36, 17, 6],
      fromTarget: [-54, 19, 0],
      toTarget: [-60, 20, 0],
    },
    ambient: 'sanctuary-stillness',
  },
  {
    id: 'tour-08-hekhal-debir',
    order: 8,
    elementId: 'sanctuary-hekhal',
    title: {
      en: 'Holy Place & Most Holy Place (Cutaway)',
      ko: '성소 헤칼과 지성소 드비르 (단면 투시)',
    },
    verses: { en: 'Ezek 41:1–4, 22–24', ko: '겔 41:1–4, 22–24' },
    narration: {
      en: 'Slicing open the upper walls reveals the cedar-paneled Holy Place, forty cubits by twenty, followed by the twenty-cubit-square Most Holy Place. Remarkably, Ezekiel’s vision names no menorah or ark here—only the three-cubit wooden table before the inner sanctuary.',
      ko: '상부 벽체를 단면으로 열어 보면 길이 사십, 너비 이십 규빗의 백향목 성소 헤칼과 안쪽 이십 규빗 정사각형 지성소가 드러납니다. 출애굽기와 달리 이 환상에는 등잔대나 언약궤 없이 오직 지성소 앞 높이 세 규빗의 나무 상만 놓여 있습니다.',
    },
    camera: {
      fromPos: [-65, 58, 72],
      toPos: [-105, 52, 58],
      fromTarget: [-100, 18, 0],
      toTarget: [-110, 18, 0],
    },
    sceneDirectives: {
      cutawayEnabled: true,
      cutawayHeightCubits: 24,
      explodeAmount: 0,
    },
    ambient: 'sanctuary-stillness',
  },
  {
    id: 'tour-09-side-chambers',
    order: 9,
    elementId: 'sanctuary-side-chambers',
    title: {
      en: 'Ninety Stepped Side Chambers (Exploded)',
      ko: '삼면 3층 구조의 90개 골방 (층별 분해)',
    },
    verses: { en: 'Ezek 41:5–11', ko: '겔 41:5–11' },
    narration: {
      en: 'Separating the stories vertically exposes ninety side chambers—thirty per floor—wrapping the north, west, and south sides of the Sanctuary. Because the main stone wall narrows in stepped ledges upward, each higher story widens inward without beams piercing the holy wall.',
      ko: '층을 수직으로 분해하면 성소의 북·서·남 삼면을 감싸는 삼층 각 서른 개, 총 아흔 개의 골방 구조가 나타납니다. 본당 외벽이 위로 갈수록 계단처럼 얇아져, 들보가 성소 벽을 뚫지 않고도 위층 골방이 안쪽으로 한 규빗씩 넓어집니다.',
    },
    camera: {
      fromPos: [-155, 72, 85],
      toPos: [-170, 62, -72],
      fromTarget: [-108, 22, 0],
      toTarget: [-112, 22, 0],
    },
    sceneDirectives: {
      cutawayEnabled: false,
      explodeAmount: 0.6,
    },
    ambient: 'sanctuary-stillness',
  },
  {
    id: 'tour-10-western-building',
    order: 10,
    elementId: 'western-building',
    title: {
      en: 'Separate Area & Western Building',
      ko: '성전 뒤 빈 터와 서쪽 건물',
    },
    verses: { en: 'Ezek 41:12–15', ko: '겔 41:12–15' },
    narration: {
      en: 'Behind the Sanctuary lies a twenty-cubit open yard separating it from the Western Building, or Binyan. With five-cubit walls surrounding a seventy-by-ninety interior, this structure brings the east-west architectural axis to exactly five hundred cubits.',
      ko: '성소 뒤쪽 이십 규빗 너비의 빈 터를 지나면 서쪽 건물 빈얀에 이릅니다. 다섯 규빗 두께의 벽이 내부 칠십 대 구십 규빗 공간을 감싸며, 동쪽 끝에서 서쪽 끝까지 정확히 오백 규빗의 축을 완성합니다.',
    },
    camera: {
      fromPos: [-155, 65, 115],
      toPos: [-235, 58, 95],
      fromTarget: [-195, 14, 0],
      toTarget: [-205, 14, 0],
    },
    sceneDirectives: {
      cutawayEnabled: false,
      explodeAmount: 0,
    },
    ambient: 'courtyard-stone',
  },
  {
    id: 'tour-11-priests-blocks',
    order: 11,
    elementId: 'priests-blocks',
    title: {
      en: 'Twin Terraced Priests’ Chambers',
      ko: '남북 대칭 3층 제사장 방',
    },
    verses: { en: 'Ezek 42:1–14', ko: '겔 42:1–14' },
    narration: {
      en: 'Mirror-image three-story blocks frame the Sanctuary on both the north and south sides, divided by a ten-cubit central walkway. Their upper galleries step inward without ground pillars—sacred refectories and vestries where priests eat the holy offerings and change linen garments.',
      ko: '성소의 북쪽과 남쪽에는 중앙 십 규빗 통로를 둔 삼층 제사장 방 건물이 대칭을 이룹니다. 아래층 기둥 없이 위층이 계단처럼 물러나 회랑을 이루며, 제사장들이 거룩한 제물을 먹고 성의를 갈아입고 나오는 공간입니다.',
    },
    camera: {
      fromPos: [-35, 58, -135],
      toPos: [-115, 48, -130],
      fromTarget: [-100, 14, -75],
      toTarget: [-100, 14, -72],
    },
    ambient: 'courtyard-stone',
  },
  {
    id: 'tour-12-river',
    order: 12,
    elementId: 'temple-river',
    title: {
      en: 'The River Flowing from the Threshold',
      ko: '성전 문지방에서 흐르는 생명수 강',
    },
    verses: { en: 'Ezek 47:1–12', ko: '겔 47:1–12' },
    narration: {
      en: 'Finally, a clear spring rises from beneath the eastern threshold of the Sanctuary, flowing south past the Altar and exiting beneath the south flank of the East Gate. Beyond the walls it deepens from ankle to uncrossable river, nourishing evergreen fruit trees and healing the waters eastward.',
      ko: '마지막으로 성소 동쪽 문지방 아래에서 맑은 물이 솟아올라 번제단 남쪽과 동문 남쪽 곁을 지나 밖으로 흘러나갑니다. 담장을 넘어 동쪽으로 갈수록 발목에서 헤엄칠 강으로 깊어지며, 양쪽 강변의 달마다 열매 맺는 나무와 바다를 살리는 생명수가 됩니다.',
    },
    camera: {
      fromPos: [-25, 42, 42],
      toPos: [315, 48, 82],
      fromTarget: [30, 8, 16],
      toTarget: [280, 4, 24],
    },
    sceneDirectives: {
      showRiver: true,
      cutawayEnabled: false,
      explodeAmount: 0,
    },
    ambient: 'flowing-water',
  },
];

export function splitIntoSentences(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  const parts = normalized.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g);
  if (!parts) return [normalized];
  return parts.map((s) => s.trim()).filter((s) => s.length > 0);
}

export function estimateSpeechDurationSec(text: string, lang: Language, rate: number): number {
  const safeRate = Math.max(0.5, Math.min(2.0, rate));
  const trimmed = text.trim();
  if (!trimmed) return 5;

  let baseSec: number;
  if (lang === 'ko') {
    const nonSpaceChars = trimmed.replace(/\s+/g, '').length;
    baseSec = nonSpaceChars / 5.0 + 1.2;
  } else {
    const words = trimmed.split(/\s+/).length;
    baseSec = words / 2.55 + 1.2;
  }

  return Math.max(5, baseSec / safeRate);
}
