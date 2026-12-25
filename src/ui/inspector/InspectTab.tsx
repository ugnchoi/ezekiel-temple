import { getElementById, ZONE_LABELS } from '../../spec/templeSpec';
import { CUBIT_STANDARDS, formatDimension, resolveElementHeight } from '../../spec/units';
import { useTempleStore } from '../../store/useTempleStore';
import { CONFIDENCE_STYLES } from './confidenceStyles';

const DIMENSION_AXES: ReadonlyArray<{
  key: 'length' | 'width' | 'height';
  en: string;
  ko: string;
}> = [
  { key: 'length', en: 'Length', ko: '길이' },
  { key: 'width', en: 'Width', ko: '너비' },
  { key: 'height', en: 'Height', ko: '높이' },
];

export function InspectTab() {
  const lang = useTempleStore((s) => s.lang);
  const selectedElementId = useTempleStore((s) => s.selectedElementId);
  const selectElement = useTempleStore((s) => s.selectElement);
  const selectAndFocus = useTempleStore((s) => s.selectAndFocus);
  const setInspectorTab = useTempleStore((s) => s.setInspectorTab);
  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const displayUnit = useTempleStore((s) => s.displayUnit);
  const heightPreset = useTempleStore((s) => s.heightPreset);

  const selected = getElementById(selectedElementId);
  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;

  if (!selected) {
    return (
      <div className="space-y-4">
        <div className="space-y-3 rounded border border-[var(--border-hairline)] bg-[#111418]/70 p-4 text-xs leading-relaxed text-[#a8a298]">
          <p className="text-[#f0ebe1]">
            {lang === 'ko'
              ? '3D 모델의 문간, 번제단, 성소, 또는 강물을 클릭하면 해당 구역의 성경 구절과 정확한 규빗 치수가 표시됩니다.'
              : 'Click any gatehouse, court, altar, sanctuary hall, or river segment in the 3D scene to inspect its Ezekiel 40–48 reference and measurements.'}
          </p>
          <button
            type="button"
            onClick={() => setInspectorTab('zones')}
            className="rounded border border-[#c89d54]/45 bg-[#c89d54]/15 px-3 py-1.5 font-medium text-[#f7d58b] hover:bg-[#c89d54]/25"
          >
            {lang === 'ko' ? '전체 구역 목록 보기' : 'Browse temple zones'}
          </button>
        </div>
      </div>
    );
  }

  const resolvedHeight = selected ? resolveElementHeight(selected, heightPreset) : undefined;

  const hasDimensions = Boolean(
    selected.dimensionsCubits.length ||
      selected.dimensionsCubits.width ||
      resolvedHeight !== undefined ||
      selected.dimensionsCubits.note,
  );

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tabular text-[11px] text-[#c89d54]">
            {selected.verses[lang]}
          </span>
          <span
            className={`rounded border px-2 py-0.5 text-[11px] font-medium ${CONFIDENCE_STYLES[selected.confidence].badgeClass}`}
          >
            {CONFIDENCE_STYLES[selected.confidence][lang]}
          </span>
        </div>
        <h2 className="font-display text-xl leading-snug text-[#f0ebe1]">{selected.name[lang]}</h2>
        <p className="text-xs text-[#a8a298]">{ZONE_LABELS[selected.zone][lang]}</p>
      </div>

      {/* Dimension Table */}
      {hasDimensions && (
        <div className="rounded border border-[var(--border-hairline)] bg-[#111418]/90 p-3">
          <div className="mb-2 text-[11px] font-medium text-[#a8a298]">
            {lang === 'ko' ? '성경 규격 및 환산 치수' : 'Measured Dimensions'}
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono-tabular text-xs">
            {DIMENSION_AXES.map((axis) => {
              const value =
                axis.key === 'height' ? resolvedHeight : selected.dimensionsCubits[axis.key];
              if (value === undefined) return null;
              return (
                <div key={axis.key}>
                  <div className="text-[10px] text-[#a8a298]">{axis[lang]}</div>
                  <div className="text-[#f0ebe1]">
                    {formatDimension(value, displayUnit, cubitMeters, lang)}
                  </div>
                  {displayUnit !== 'cubits' && (
                    <div className="text-[10px] text-[#a8a298]">{value} c</div>
                  )}
                </div>
              );
            })}
          </div>
          {selected.dimensionsCubits.note && (
            <p className="mt-2 border-t border-[var(--border-hairline)] pt-2 text-xs leading-relaxed text-[#a8a298]">
              {selected.dimensionsCubits.note[lang]}
            </p>
          )}
        </div>
      )}

      <p className="text-[13px] leading-relaxed text-[#e2ddd3]">{selected.summary[lang]}</p>

      {selected.scholarlyNote && (
        <div className="rounded border border-[#c89d54]/30 bg-[#c89d54]/8 p-3">
          <div className="mb-1 text-[11px] font-medium text-[#f7d58b]">
            {lang === 'ko' ? '해석 및 본문 주해' : 'Scholarly & Textual Note'}
          </div>
          <p className="text-xs leading-relaxed text-[#dcd5c7]">{selected.scholarlyNote[lang]}</p>
        </div>
      )}

      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={() => selectAndFocus(selected.id)}
          className="flex-1 rounded border border-[#c89d54]/50 bg-[#c89d54]/15 px-3 py-1.5 text-xs font-medium text-[#f7d58b] hover:bg-[#c89d54]/25"
        >
          {lang === 'ko' ? '카메라 초점 맞추기' : 'Focus camera here'}
        </button>
        <button
          type="button"
          onClick={() => selectElement(null)}
          className="rounded border border-[var(--border-hairline)] px-3 py-1.5 text-xs text-[#a8a298] hover:text-[#f0ebe1]"
        >
          {lang === 'ko' ? '선택 해제' : 'Clear'}
        </button>
      </div>
    </div>
  );
}
