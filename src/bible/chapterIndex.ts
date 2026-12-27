import type {
  ChapterMeta,
  ChapterSectionMeta,
  EzekielChapter,
  TranslationId,
  TranslationMeta,
  VerseCrossLinkIndex,
  VerseKey,
} from './types';

export const EZEKIEL_CHAPTERS: readonly EzekielChapter[] = [40, 41, 42, 43, 44, 45, 46, 47, 48];

export const EZEKIEL_CHAPTER_VERSE_COUNTS: Readonly<Record<EzekielChapter, number>> = {
  40: 49,
  41: 26,
  42: 20,
  43: 27,
  44: 31,
  45: 25,
  46: 24,
  47: 23,
  48: 35,
};

export const TOTAL_EZEKIEL_TEMPLE_VERSES = 260;

export const TRANSLATION_CATALOG: Readonly<Record<TranslationId, TranslationMeta>> = {
  web: {
    id: 'web',
    lang: 'en',
    badge: 'WEB',
    name: { en: 'World English Bible', ko: 'World English Bible (영문)' },
    isPublicDomain: true,
    storageScope: 'bundled',
    attribution: {
      en: 'Public Domain — World English Bible (unmodified text).',
      ko: '퍼블릭 도메인 — World English Bible (원문 무수정).',
    },
    sourceUrl: 'https://worldenglish.bible',
  },
  krv: {
    id: 'krv',
    lang: 'ko',
    badge: '개역한글',
    name: { en: 'Korean Revised Version (1961)', ko: '개역한글판 (1961)' },
    isPublicDomain: true,
    storageScope: 'bundled',
    attribution: {
      en: 'Public Domain — Korean Revised Version (1961; economic copyright expired 2011-12-31).',
      ko: '퍼블릭 도메인 — 개역한글판 (1961, 저작재산권 2011-12-31 만료).',
    },
  },
  esv: {
    id: 'esv',
    lang: 'en',
    badge: 'ESV',
    name: { en: 'English Standard Version', ko: 'English Standard Version (ESV)' },
    isPublicDomain: false,
    storageScope: 'private-local',
    attribution: {
      en: 'Scripture quotations are from the ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved. (https://www.esv.org)',
      ko: 'ESV® 성경 인용 (© 2001 Crossway, Good News Publishers). 개인 로컬 불러오기 전용이며 재배포되지 않습니다. (https://www.esv.org)',
    },
    sourceUrl: 'https://www.esv.org',
  },
  nkrv: {
    id: 'nkrv',
    lang: 'ko',
    badge: '개역개정',
    name: { en: 'New Korean Revised Version (1998)', ko: '개역개정판 (1998)' },
    isPublicDomain: false,
    storageScope: 'private-local',
    attribution: {
      en: 'Copyright © Korean Bible Society (대한성서공회). Local user-imported copy only; not bundled or redistributed.',
      ko: '저작권 © 대한성서공회 (bskorea.or.kr). 개인 로컬 불러오기 전용이며 저장소에 포함·재배포되지 않습니다.',
    },
    sourceUrl: 'https://www.bskorea.or.kr',
  },
};

export const EZEKIEL_CHAPTER_META: readonly ChapterMeta[] = [
  {
    chapter: 40,
    verseCount: 49,
    title: {
      en: 'Outer Wall, Six Gates, Courts & Ulam',
      ko: '외곽 담장, 여섯 문간, 뜰과 현관(울람)',
    },
    summary: {
      en: 'Visionary guide measures the 6-cubit wall, three outer gates, thirty chambers, three inner gates, sacrificial tables, Inner Court, and Sanctuary porch.',
      ko: '측량하는 장대를 든 안내자가 여섯 규빗 담장, 바깥 세 문간, 서른 개의 방, 안뜰 세 문간, 제사 상, 안뜰과 성소 현관을 측량합니다.',
    },
    sections: [
      {
        id: 'ezek-40-01-05',
        chapter: 40,
        startVerse: 1,
        endVerse: 5,
        title: { en: 'Vision Arrival & Outer Wall', ko: '환상 도착과 외곽 담장' },
        elementIds: ['outer-wall'],
        zoneIds: ['outer-enclosure'],
        kind: 'vision',
        keyMeasurements: ['1 reed = 6 long cubits', 'wall 6c × 6c'],
      },
      {
        id: 'ezek-40-06-16',
        chapter: 40,
        startVerse: 6,
        endVerse: 16,
        title: { en: 'East Outer Gate', ko: '동쪽 바깥 문간' },
        elementIds: ['gate-outer-east'],
        zoneIds: ['outer-gates'],
        kind: 'architecture',
        keyMeasurements: ['7 steps', '50c × 25c', '6 guardrooms 6×6c'],
      },
      {
        id: 'ezek-40-17-19',
        chapter: 40,
        startVerse: 17,
        endVerse: 19,
        title: { en: 'Lower Pavement & Thirty Chambers', ko: '아래 박석과 서른 개의 방' },
        elementIds: ['outer-court-chambers'],
        zoneIds: ['outer-court'],
        kind: 'architecture',
        keyMeasurements: ['30 chambers', '50c pavement', '100c court span'],
      },
      {
        id: 'ezek-40-20-23',
        chapter: 40,
        startVerse: 20,
        endVerse: 23,
        title: { en: 'North Outer Gate', ko: '북쪽 바깥 문간' },
        elementIds: ['gate-outer-north'],
        zoneIds: ['outer-gates'],
        kind: 'architecture',
        keyMeasurements: ['7 steps', '50c × 25c', '100c to inner gate'],
      },
      {
        id: 'ezek-40-24-27',
        chapter: 40,
        startVerse: 24,
        endVerse: 27,
        title: { en: 'South Outer Gate', ko: '남쪽 바깥 문간' },
        elementIds: ['gate-outer-south'],
        zoneIds: ['outer-gates'],
        kind: 'architecture',
        keyMeasurements: ['7 steps', '50c × 25c', '100c to inner gate'],
      },
      {
        id: 'ezek-40-28-31',
        chapter: 40,
        startVerse: 28,
        endVerse: 31,
        title: { en: 'South Inner Gate', ko: '남쪽 안뜰 문간' },
        elementIds: ['gate-inner-south'],
        zoneIds: ['inner-gates'],
        kind: 'architecture',
        keyMeasurements: ['8 steps', '50c × 25c'],
      },
      {
        id: 'ezek-40-32-34',
        chapter: 40,
        startVerse: 32,
        endVerse: 34,
        title: { en: 'East Inner Gate', ko: '동쪽 안뜰 문간' },
        elementIds: ['gate-inner-east'],
        zoneIds: ['inner-gates'],
        kind: 'architecture',
        keyMeasurements: ['8 steps', '50c × 25c'],
      },
      {
        id: 'ezek-40-35-43',
        chapter: 40,
        startVerse: 35,
        endVerse: 43,
        title: { en: 'North Inner Gate & Sacrificial Tables', ko: '북쪽 안뜰 문간과 여덟 개의 상' },
        elementIds: ['gate-inner-north'],
        zoneIds: ['inner-gates'],
        kind: 'furnishing',
        keyMeasurements: ['8 steps', '8 slaughter tables', '4 stone tables 1.5×1.5×1c'],
      },
      {
        id: 'ezek-40-44-47',
        chapter: 40,
        startVerse: 44,
        endVerse: 47,
        title: { en: 'Inner Court Square & Priests’ Chambers', ko: '안뜰 정사각형과 제사장의 방' },
        elementIds: ['inner-court', 'altar-burnt-offering'],
        zoneIds: ['inner-court', 'altar'],
        kind: 'architecture',
        keyMeasurements: ['100c × 100c inner court'],
      },
      {
        id: 'ezek-40-48-49',
        chapter: 40,
        startVerse: 48,
        endVerse: 49,
        title: { en: 'Sanctuary Vestibule (Ulam)', ko: '성소 현관 (울람)' },
        elementIds: ['sanctuary-ulam'],
        zoneIds: ['sanctuary'],
        kind: 'architecture',
        keyMeasurements: ['20c × 11/12c', '14c portal', '10 steps', '2 pillars'],
      },
    ],
  },
  {
    chapter: 41,
    verseCount: 26,
    title: {
      en: 'Sanctuary, Side Chambers & Western Building',
      ko: '성소, 삼층 골방과 서쪽 건물',
    },
    summary: {
      en: 'Measures the Hekhal, Debir, ninety stepped side chambers, Western Building (Binyan), carved cherubim and palm woodwork, and the wooden table.',
      ko: '헤칼, 드비르(지성소), 아흔 개의 삼층 골방, 서쪽 건물(빈얀), 그룹과 종려나무 장식, 나무 상을 측량합니다.',
    },
    sections: [
      {
        id: 'ezek-41-01-02',
        chapter: 41,
        startVerse: 1,
        endVerse: 2,
        title: { en: 'Holy Place (Hekhal)', ko: '성소 (헤칼)' },
        elementIds: ['sanctuary-hekhal'],
        zoneIds: ['sanctuary'],
        kind: 'architecture',
        keyMeasurements: ['40c × 20c', '6c jambs', '10c portal'],
      },
      {
        id: 'ezek-41-03-04',
        chapter: 41,
        startVerse: 3,
        endVerse: 4,
        title: { en: 'Most Holy Place (Debir)', ko: '지성소 (드비르)' },
        elementIds: ['sanctuary-debir'],
        zoneIds: ['sanctuary'],
        kind: 'architecture',
        keyMeasurements: ['20c × 20c', '2c partition', '6c portal'],
      },
      {
        id: 'ezek-41-05-11',
        chapter: 41,
        startVerse: 5,
        endVerse: 11,
        title: { en: 'Ninety Stepped Side Chambers', ko: '삼면 삼층 90개 골방' },
        elementIds: ['sanctuary-side-chambers'],
        zoneIds: ['sanctuary'],
        kind: 'architecture',
        keyMeasurements: ['3 stories × 30 rooms', '4→5→6c width', '6c platform', '5c outer wall'],
      },
      {
        id: 'ezek-41-12-15',
        chapter: 41,
        startVerse: 12,
        endVerse: 15,
        title: { en: 'Separate Area & Western Building', ko: '성전 뒤 빈 터와 서쪽 건물' },
        elementIds: ['western-building'],
        zoneIds: ['western-building'],
        kind: 'architecture',
        keyMeasurements: ['70×90c interior', '5c walls', '100c axis'],
      },
      {
        id: 'ezek-41-16-26',
        chapter: 41,
        startVerse: 16,
        endVerse: 26,
        title: {
          en: 'Cedar Paneling, Carvings & Wooden Table',
          ko: '백향목 장식, 그룹·종려나무 조각과 나무 상',
        },
        elementIds: ['sanctuary-hekhal', 'sanctuary-debir', 'sanctuary-ulam'],
        zoneIds: ['sanctuary'],
        kind: 'furnishing',
        keyMeasurements: ['3×2×2c wooden table', 'double folding doors'],
      },
    ],
  },
  {
    chapter: 42,
    verseCount: 20,
    title: {
      en: 'Priests’ Blocks & Outer Perimeter Scale',
      ko: '제사장의 방 건물과 외곽 정사각형 측량',
    },
    summary: {
      en: 'Describes the twin north/south three-story priests’ chamber blocks and measures the four outer sides separating holy from common.',
      ko: '남북 대칭 삼층 제사장 방 건물을 기술하고 거룩한 곳과 속된 곳을 구별하는 외곽 네 변을 측량합니다.',
    },
    sections: [
      {
        id: 'ezek-42-01-14',
        chapter: 42,
        startVerse: 1,
        endVerse: 14,
        title: { en: 'Twin Terraced Priests’ Chambers', ko: '남북 대칭 삼층 제사장 방' },
        elementIds: ['priests-blocks'],
        zoneIds: ['priests-blocks'],
        kind: 'architecture',
        keyMeasurements: ['100c × 50c', '3 stories', '10c walkway'],
      },
      {
        id: 'ezek-42-15-20',
        chapter: 42,
        startVerse: 15,
        endVerse: 20,
        title: { en: 'Four Outer Sides (500 Reeds / Cubits)', ko: '성전 외곽 네 면 측량' },
        elementIds: ['outer-wall'],
        zoneIds: ['outer-enclosure'],
        kind: 'architecture',
        keyMeasurements: ['500×500 reeds (MT) / 500×500 cubits (LXX)'],
      },
    ],
  },
  {
    chapter: 43,
    verseCount: 27,
    title: {
      en: 'Return of Glory & Altar of Burnt Offering',
      ko: '여호와의 영광 귀환과 번제단',
    },
    summary: {
      en: 'The glory of the Lord enters through the East Gate, followed by the exact stepped Altar dimensions and seven-day consecration.',
      ko: '여호와의 영광이 동문으로 들어오시고, 사단 계단식 번제단의 치수와 칠 일간의 봉헌 규례가 주어집니다.',
    },
    sections: [
      {
        id: 'ezek-43-01-12',
        chapter: 43,
        startVerse: 1,
        endVerse: 12,
        title: { en: 'Glory Enters & Law of the House', ko: '영광의 임재와 성전의 법' },
        elementIds: ['gate-outer-east', 'sanctuary-hekhal'],
        zoneIds: ['outer-gates', 'sanctuary'],
        kind: 'vision',
      },
      {
        id: 'ezek-43-13-17',
        chapter: 43,
        startVerse: 13,
        endVerse: 17,
        title: { en: 'Altar of Burnt Offering Dimensions', ko: '번제단 치수' },
        elementIds: ['altar-burnt-offering'],
        zoneIds: ['altar'],
        kind: 'furnishing',
        keyMeasurements: ['18→16→14→12c tiers', '11c total height', '4 horns'],
      },
      {
        id: 'ezek-43-18-27',
        chapter: 43,
        startVerse: 18,
        endVerse: 27,
        title: { en: 'Seven-Day Altar Consecration', ko: '칠 일간 번제단 봉헌 규례' },
        elementIds: ['altar-burnt-offering'],
        zoneIds: ['altar'],
        kind: 'ordinance',
        keyMeasurements: ['7 days consecration'],
      },
    ],
  },
  {
    chapter: 44,
    verseCount: 31,
    title: {
      en: 'Shut East Gate & Priestly Ordinances',
      ko: '닫힌 동쪽 문과 제사장 규례',
    },
    summary: {
      en: 'Mandates that the East Outer Gate stay shut, defines access rules for Levites, and outlines the duties of the Zadokite priesthood.',
      ko: '동쪽 바깥 문은 닫혀 있어야 함을 명하고, 레위인과 사독 계열 제사장의 직무 및 성결 규례를 정합니다.',
    },
    sections: [
      {
        id: 'ezek-44-01-03',
        chapter: 44,
        startVerse: 1,
        endVerse: 3,
        title: { en: 'Sealed East Outer Gate & the Prince', ko: '닫힌 동쪽 바깥 문과 군주' },
        elementIds: ['gate-outer-east'],
        zoneIds: ['outer-gates'],
        kind: 'ordinance',
      },
      {
        id: 'ezek-44-04-14',
        chapter: 44,
        startVerse: 4,
        endVerse: 14,
        title: { en: 'Sanctuary Admission & Levite Service', ko: '성전 출입과 레위인의 직무' },
        elementIds: ['inner-court', 'outer-court-chambers'],
        zoneIds: ['inner-court', 'outer-court'],
        kind: 'ordinance',
      },
      {
        id: 'ezek-44-15-31',
        chapter: 44,
        startVerse: 15,
        endVerse: 31,
        title: { en: 'Zadokite Priesthood Regulations', ko: '사독 자손 제사장 규례' },
        elementIds: ['inner-court', 'priests-blocks'],
        zoneIds: ['inner-court', 'priests-blocks'],
        kind: 'ordinance',
      },
    ],
  },
  {
    chapter: 45,
    verseCount: 25,
    title: {
      en: 'Holy District, Just Weights & Feast Quotas',
      ko: '거룩한 예물 땅, 공정한 도량형과 절기 제물',
    },
    summary: {
      en: 'Sets aside the 25,000-cubit sacred district surrounding the 500-cubit sanctuary, standardizes measures, and establishes feast offerings.',
      ko: '500규빗 성전을 품은 25,000규빗 거룩한 땅을 구별하고 도량형 기준과 절기 제물을 정합니다.',
    },
    sections: [
      {
        id: 'ezek-45-01-08',
        chapter: 45,
        startVerse: 1,
        endVerse: 8,
        title: { en: 'Sacred District & 50c Open Space', ko: '거룩한 구역과 50규빗 빈 땅' },
        elementIds: ['outer-wall'],
        zoneIds: ['outer-enclosure'],
        kind: 'geography',
        keyMeasurements: ['500×500c + 50c migrash', '25,000c district'],
      },
      {
        id: 'ezek-45-09-17',
        chapter: 45,
        startVerse: 9,
        endVerse: 17,
        title: { en: 'Standard Weights, Measures & Tribute', ko: '공정한 도량형과 예물' },
        elementIds: [],
        zoneIds: [],
        kind: 'ordinance',
        keyMeasurements: ['1 shekel = 20 gerahs', '60 shekels = 1 mina'],
      },
      {
        id: 'ezek-45-18-25',
        chapter: 45,
        startVerse: 18,
        endVerse: 25,
        title: {
          en: 'Purification, Passover & Booths Offerings',
          ko: '정결례와 유월절·초막절 제물',
        },
        elementIds: ['altar-burnt-offering'],
        zoneIds: ['altar'],
        kind: 'ordinance',
      },
    ],
  },
  {
    chapter: 46,
    verseCount: 24,
    title: {
      en: 'Gate Protocols, Offerings & Boiling Kitchens',
      ko: '문 출입 규례, 상번제와 제물 삶는 부엌',
    },
    summary: {
      en: 'Governs Sabbath opening of the East Inner Gate, pilgrim flow, daily offerings, inner priests’ kitchens, and the four outer corner kitchens.',
      ko: '안식일 동쪽 안문 개폐, 순례자 동선, 상번제, 제사장 부엌과 바깥뜰 네 모퉁이 부엌을 규정합니다.',
    },
    sections: [
      {
        id: 'ezek-46-01-10',
        chapter: 46,
        startVerse: 1,
        endVerse: 10,
        title: { en: 'Sabbath Gate Protocol & Pilgrim Traffic', ko: '안식일 문 개폐와 출입 동선' },
        elementIds: ['gate-inner-east', 'gate-outer-north', 'gate-outer-south'],
        zoneIds: ['inner-gates', 'outer-gates'],
        kind: 'ordinance',
      },
      {
        id: 'ezek-46-11-18',
        chapter: 46,
        startVerse: 11,
        endVerse: 18,
        title: { en: 'Feast, Daily Offerings & Inheritance', ko: '절기·상번제와 기업 규례' },
        elementIds: ['altar-burnt-offering'],
        zoneIds: ['altar'],
        kind: 'ordinance',
      },
      {
        id: 'ezek-46-19-20',
        chapter: 46,
        startVerse: 19,
        endVerse: 20,
        title: { en: 'Priests’ Inner Boiling Place', ko: '제사장의 안쪽 삶는 곳' },
        elementIds: ['priests-blocks'],
        zoneIds: ['priests-blocks'],
        kind: 'architecture',
      },
      {
        id: 'ezek-46-21-24',
        chapter: 46,
        startVerse: 21,
        endVerse: 24,
        title: { en: 'Four Corner Boiling Kitchens', ko: '바깥뜰 네 모퉁이 부엌' },
        elementIds: ['corner-kitchens'],
        zoneIds: ['outer-court'],
        kind: 'architecture',
        keyMeasurements: ['4 courts × 40c × 30c'],
      },
    ],
  },
  {
    chapter: 47,
    verseCount: 23,
    title: {
      en: 'River from the Threshold & Land Borders',
      ko: '성전 문지방의 강과 땅의 경계',
    },
    summary: {
      en: 'A healing river flows eastward from beneath the Sanctuary threshold across four 1,000-cubit measurements, followed by the restored land borders.',
      ko: '성전 문지방에서 흐르는 생명수 강이 천 규빗씩 네 차례 깊어지며, 회복된 땅의 사방 경계가 제시됩니다.',
    },
    sections: [
      {
        id: 'ezek-47-01-12',
        chapter: 47,
        startVerse: 1,
        endVerse: 12,
        title: { en: 'Healing River Flowing Eastward', ko: '동쪽으로 흐르는 생명수 강' },
        elementIds: ['temple-river', 'sanctuary-ulam', 'altar-burnt-offering', 'gate-outer-east'],
        zoneIds: ['river', 'sanctuary', 'altar', 'outer-gates'],
        kind: 'vision',
        keyMeasurements: ['4 × 1,000c intervals (ankle → knee → waist → flood)'],
      },
      {
        id: 'ezek-47-13-23',
        chapter: 47,
        startVerse: 13,
        endVerse: 23,
        title: { en: 'Borders of the Restored Land', ko: '회복된 땅의 사방 경계' },
        elementIds: [],
        zoneIds: [],
        kind: 'geography',
      },
    ],
  },
  {
    chapter: 48,
    verseCount: 35,
    title: {
      en: 'Tribal Allotments, Oblation & 12-Gate City',
      ko: '열두 지파 기업 분배와 열두 문 성읍',
    },
    summary: {
      en: 'Assigns twelve east-west tribal strips, centers the 25,000×25,000 cubit Sacred Oblation, and names the twelve gates of YHWH Shammah.',
      ko: '열두 지파의 땅을 남북으로 배치하고 25,000×25,000규빗 거룩한 예물 땅과 여호와 삼마 성읍의 열두 문을 명명합니다.',
    },
    sections: [
      {
        id: 'ezek-48-01-07',
        chapter: 48,
        startVerse: 1,
        endVerse: 7,
        title: { en: 'Seven Northern Tribal Strips', ko: '북쪽 일곱 지파의 기업' },
        elementIds: [],
        zoneIds: [],
        kind: 'geography',
      },
      {
        id: 'ezek-48-08-22',
        chapter: 48,
        startVerse: 8,
        endVerse: 22,
        title: {
          en: 'Central 25,000×25,000 Sacred Oblation',
          ko: '중앙 25,000×25,000 거룩한 구역',
        },
        elementIds: ['outer-wall'],
        zoneIds: ['outer-enclosure'],
        kind: 'geography',
        keyMeasurements: ['25,000×25,000c oblation', '4,500×4,500c city + 250c pasture'],
      },
      {
        id: 'ezek-48-23-29',
        chapter: 48,
        startVerse: 23,
        endVerse: 29,
        title: { en: 'Five Southern Tribal Strips', ko: '남쪽 다섯 지파의 기업' },
        elementIds: [],
        zoneIds: [],
        kind: 'geography',
      },
      {
        id: 'ezek-48-30-35',
        chapter: 48,
        startVerse: 30,
        endVerse: 35,
        title: { en: 'Twelve Named City Gates (YHWH Shammah)', ko: '열두 문 성읍 (여호와 삼마)' },
        elementIds: [],
        zoneIds: [],
        kind: 'geography',
        keyMeasurements: ['4,500c/side', '18,000c perimeter', '12 gates'],
      },
    ],
  },
];

export function isEzekielChapter(value: number): value is EzekielChapter {
  return Number.isInteger(value) && value >= 40 && value <= 48;
}

export function makeVerseKey(chapter: EzekielChapter, verse: number): VerseKey {
  const maxVerse = EZEKIEL_CHAPTER_VERSE_COUNTS[chapter];
  if (!Number.isInteger(verse) || verse < 1 || verse > maxVerse) {
    throw new RangeError(
      `Verse ${String(verse)} is out of bounds for Ezekiel ${chapter} (1..${maxVerse})`,
    );
  }
  return `${chapter}:${verse}`;
}

const VERSE_KEY_RE = /^(\d+):(\d+)$/;

export function parseVerseKey(key: string): { chapter: EzekielChapter; verse: number } | null {
  const match = VERSE_KEY_RE.exec(key.trim());
  if (!match) return null;
  const chapterRaw = Number(match[1]);
  const verseRaw = Number(match[2]);
  if (!isEzekielChapter(chapterRaw)) return null;
  const maxVerse = EZEKIEL_CHAPTER_VERSE_COUNTS[chapterRaw];
  if (!Number.isInteger(verseRaw) || verseRaw < 1 || verseRaw > maxVerse) return null;
  return { chapter: chapterRaw, verse: verseRaw };
}

export function getAllVerseKeys(): readonly VerseKey[] {
  const keys: VerseKey[] = [];
  for (const chapter of EZEKIEL_CHAPTERS) {
    const count = EZEKIEL_CHAPTER_VERSE_COUNTS[chapter];
    for (let verse = 1; verse <= count; verse += 1) {
      keys.push(`${chapter}:${verse}`);
    }
  }
  return keys;
}

export function getChapterMeta(chapter: EzekielChapter): ChapterMeta {
  const meta = EZEKIEL_CHAPTER_META.find((entry) => entry.chapter === chapter);
  if (!meta) {
    throw new RangeError(`Missing metadata for Ezekiel ${chapter}`);
  }
  return meta;
}

export function buildVerseCrossLinkIndex(
  chapters: readonly ChapterMeta[] = EZEKIEL_CHAPTER_META,
): VerseCrossLinkIndex {
  const verseToElementsMutable = new Map<VerseKey, string[]>();
  const elementToVersesMutable = new Map<string, VerseKey[]>();
  const verseToSection = new Map<VerseKey, ChapterSectionMeta>();

  for (const chapterMeta of chapters) {
    const maxVerse = EZEKIEL_CHAPTER_VERSE_COUNTS[chapterMeta.chapter];
    for (const section of chapterMeta.sections) {
      if (
        section.chapter !== chapterMeta.chapter ||
        !Number.isInteger(section.startVerse) ||
        !Number.isInteger(section.endVerse) ||
        section.startVerse < 1 ||
        section.endVerse > maxVerse ||
        section.startVerse > section.endVerse
      ) {
        throw new RangeError(
          `Invalid section range ${section.id}: ${section.chapter}:${section.startVerse}-${section.endVerse}`,
        );
      }

      const uniqueElements = Array.from(new Set(section.elementIds));
      for (let verse = section.startVerse; verse <= section.endVerse; verse += 1) {
        const key = makeVerseKey(chapterMeta.chapter, verse);
        if (verseToSection.has(key)) {
          throw new Error(`Overlapping section definition at Ezekiel ${key} (${section.id})`);
        }
        verseToSection.set(key, section);
        verseToElementsMutable.set(key, uniqueElements);

        for (const elementId of uniqueElements) {
          const list = elementToVersesMutable.get(elementId);
          if (list) {
            list.push(key);
          } else {
            elementToVersesMutable.set(elementId, [key]);
          }
        }
      }
    }
  }

  return {
    verseToElements: verseToElementsMutable,
    elementToVerses: elementToVersesMutable,
    verseToSection,
  };
}

export const VERSE_CROSS_LINK_INDEX: VerseCrossLinkIndex = buildVerseCrossLinkIndex();

export function getElementsForVerse(chapter: EzekielChapter, verse: number): readonly string[] {
  const key = makeVerseKey(chapter, verse);
  return VERSE_CROSS_LINK_INDEX.verseToElements.get(key) ?? [];
}

export function getVersesForElement(elementId: string): readonly VerseKey[] {
  return VERSE_CROSS_LINK_INDEX.elementToVerses.get(elementId) ?? [];
}

export function getSectionForVerse(
  chapter: EzekielChapter,
  verse: number,
): ChapterSectionMeta | undefined {
  const key = makeVerseKey(chapter, verse);
  return VERSE_CROSS_LINK_INDEX.verseToSection.get(key);
}
