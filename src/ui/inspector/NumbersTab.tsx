import { Search, Sparkles, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  getSacredNumbersByCategory,
  SACRED_NUMBER_CATEGORY_LABELS,
  type SacredNumberCategory,
} from '../../spec/sacredNumbers';
import { CUBIT_STANDARDS, formatAllUnitConversions } from '../../spec/units';
import { useTempleStore } from '../../store/useTempleStore';
import { CONFIDENCE_STYLES } from './confidenceStyles';

type CategoryFilter = SacredNumberCategory | 'all';

const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  'all',
  'dimensions',
  'counts',
  'elevations',
  'proportions',
];

export function NumbersTab() {
  const lang = useTempleStore((s) => s.lang);
  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const activeSacredNumberId = useTempleStore((s) => s.activeSacredNumberId);
  const highlightedElementIds = useTempleStore((s) => s.highlightedElementIds);
  const focusSacredNumber = useTempleStore((s) => s.focusSacredNumber);
  const clearHighlightedElements = useTempleStore((s) => s.clearHighlightedElements);
  const setActiveVerseKey = useTempleStore((s) => s.setActiveVerseKey);
  const setInspectorTab = useTempleStore((s) => s.setInspectorTab);

  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');

  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;

  const filteredEntries = useMemo(() => {
    const byCat = getSacredNumbersByCategory(category);
    const normalized = query.trim().toLowerCase();
    if (!normalized) return byCat;
    return byCat.filter((entry) => {
      const hay = [
        entry.label.en,
        entry.label.ko,
        entry.formula,
        entry.hebrewTerm ?? '',
        entry.verses.en,
        entry.verses.ko,
        entry.description.en,
        entry.description.ko,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalized);
    });
  }, [category, query]);

  return (
    <div className="space-y-3">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1">
        {CATEGORY_FILTERS.map((cat) => {
          const isActive = category === cat;
          const label =
            cat === 'all'
              ? lang === 'ko'
                ? '전체'
                : 'All'
              : SACRED_NUMBER_CATEGORY_LABELS[cat][lang];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                isActive
                  ? 'border-[#c89d54]/60 bg-[#c89d54]/20 text-[#f7d58b]'
                  : 'border-[var(--border-hairline)] bg-[#111418]/70 text-[#a8a298] hover:text-[#f0ebe1]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Search Filter */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3 w-3 -translate-y-1/2 text-[#a8a298]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === 'ko'
              ? '수치, 히브리어 용어, 구절 검색...'
              : 'Filter numbers, terms, or verses...'
          }
          className="w-full rounded border border-[var(--border-hairline)] bg-[#111418]/80 py-1.5 pr-7 pl-7 text-xs text-[#f0ebe1] placeholder:text-[#6f6a61] focus:border-[#c89d54]/50 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded p-0.5 text-[#a8a298] hover:text-[#f0ebe1]"
            aria-label={lang === 'ko' ? '검색 지우기' : 'Clear search'}
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* Multi-Zone Spotlight Banner */}
      {highlightedElementIds.length > 0 && (
        <div className="flex items-center justify-between gap-2 rounded border border-[#c89d54]/45 bg-[#c89d54]/12 px-2.5 py-1.5 text-[11px] text-[#f7d58b]">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="h-3 w-3 shrink-0" />
            <span>
              {lang === 'ko'
                ? `${highlightedElementIds.length}개 구역 강조 표시 중`
                : `${highlightedElementIds.length} zone${highlightedElementIds.length === 1 ? '' : 's'} spotlighted`}
            </span>
          </span>
          <button
            type="button"
            onClick={clearHighlightedElements}
            className="rounded border border-[#c89d54]/40 px-1.5 py-0.5 text-[10px] hover:bg-[#c89d54]/20"
          >
            {lang === 'ko' ? '강조 해제' : 'Clear'}
          </button>
        </div>
      )}

      {/* Sacred Number Cards */}
      {filteredEntries.length === 0 ? (
        <div className="rounded border border-[var(--border-hairline)] bg-[#111418]/60 p-4 text-center text-xs text-[#a8a298]">
          {lang === 'ko' ? '일치하는 수치가 없습니다.' : 'No measurements match this filter.'}
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredEntries.map((entry) => {
            const isSelected = activeSacredNumberId === entry.id;
            const conversions =
              entry.cubitValue !== undefined
                ? formatAllUnitConversions(entry.cubitValue, cubitMeters, lang)
                : null;

            return (
              <div
                key={entry.id}
                className={`rounded border p-2.5 transition-colors ${
                  isSelected
                    ? 'border-[#c89d54]/65 bg-[#c89d54]/14'
                    : 'border-[var(--border-hairline)] bg-[#111418]/65 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => focusSacredNumber(entry.id)}
                  className="block w-full space-y-1.5 text-left"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-medium text-[#f0ebe1]">{entry.label[lang]}</span>
                    <span
                      className={`shrink-0 rounded border px-1.5 py-0.5 text-[9.5px] font-medium ${CONFIDENCE_STYLES[entry.confidence].badgeClass}`}
                    >
                      {CONFIDENCE_STYLES[entry.confidence][lang]}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1 font-mono-tabular text-[10px]">
                    <span className="rounded bg-white/6 px-1.5 py-0.5 text-[#dcd5c7]">
                      {entry.formula}
                    </span>
                    {entry.hebrewTerm && (
                      <span className="rounded border border-[#4fa6a8]/35 bg-[#4fa6a8]/10 px-1.5 py-0.5 text-[#9ad8da]">
                        {entry.hebrewTerm}
                      </span>
                    )}
                    {entry.elementIds.length > 1 && (
                      <span className="rounded border border-[#c89d54]/35 bg-[#c89d54]/10 px-1.5 py-0.5 text-[#f7d58b]">
                        {entry.elementIds.length} {lang === 'ko' ? '구역' : 'zones'}
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] leading-relaxed text-[#b9b3a7]">
                    {entry.description[lang]}
                  </p>

                  {conversions && (
                    <div className="flex flex-wrap gap-1 pt-0.5 font-mono-tabular text-[10px]">
                      {conversions.map((conv) => (
                        <span
                          key={conv.unit}
                          className="rounded border border-[var(--border-hairline)] bg-[#0d1014] px-1.5 py-0.5 text-[#e6e0d4]"
                        >
                          {conv.formatted}
                        </span>
                      ))}
                    </div>
                  )}
                </button>

                <div className="mt-2 flex items-center justify-between border-t border-[var(--border-hairline)] pt-1.5">
                  <span className="text-[10px] text-[#8a847a]">
                    {SACRED_NUMBER_CATEGORY_LABELS[entry.category][lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveVerseKey(entry.anchorVerseKey);
                      setInspectorTab('scripture');
                    }}
                    className="font-mono-tabular rounded border border-[#c89d54]/35 bg-[#c89d54]/10 px-1.5 py-0.5 text-[10px] text-[#d8b46d] hover:bg-[#c89d54]/20"
                  >
                    {entry.verses[lang]}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
