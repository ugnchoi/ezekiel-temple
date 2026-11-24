import { BookOpen, MapPin, SlidersHorizontal, X } from 'lucide-react';
import { getElementById, HEIGHT_PRESETS, TEMPLE_ELEMENTS, ZONE_LABELS } from '../spec/templeSpec';
import type {
  ConfidenceLevel,
  CubitStandardId,
  DisplayUnit,
  EnclosureMode,
  HeightPresetId,
} from '../spec/types';
import { CUBIT_STANDARDS, formatDimension } from '../spec/units';
import { useTempleStore } from '../store/useTempleStore';

const CONFIDENCE_STYLES: Record<ConfidenceLevel, { en: string; ko: string; badgeClass: string }> = {
  explicit: {
    en: 'Explicit in Scripture',
    ko: '성경 직접 명시',
    badgeClass: 'border-emerald-500/40 bg-emerald-500/12 text-emerald-300',
  },
  derived: {
    en: 'Arithmetically Derived',
    ko: '치수 합산 도출',
    badgeClass: 'border-amber-400/40 bg-amber-400/12 text-amber-200',
  },
  reconstructed: {
    en: 'Scholarly Reconstruction',
    ko: '학술적 재구성',
    badgeClass: 'border-sky-400/40 bg-sky-400/12 text-sky-200',
  },
};

export function InspectorPanel() {
  const lang = useTempleStore((s) => s.lang);
  const inspectorOpen = useTempleStore((s) => s.inspectorOpen);
  const setInspectorOpen = useTempleStore((s) => s.setInspectorOpen);
  const inspectorTab = useTempleStore((s) => s.inspectorTab);
  const setInspectorTab = useTempleStore((s) => s.setInspectorTab);
  const selectedElementId = useTempleStore((s) => s.selectedElementId);
  const selectElement = useTempleStore((s) => s.selectElement);
  const selectAndFocus = useTempleStore((s) => s.selectAndFocus);

  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const setCubitStandard = useTempleStore((s) => s.setCubitStandard);
  const enclosureMode = useTempleStore((s) => s.enclosureMode);
  const setEnclosureMode = useTempleStore((s) => s.setEnclosureMode);
  const heightPreset = useTempleStore((s) => s.heightPreset);
  const setHeightPreset = useTempleStore((s) => s.setHeightPreset);
  const displayUnit = useTempleStore((s) => s.displayUnit);
  const setDisplayUnit = useTempleStore((s) => s.setDisplayUnit);
  const cutawayEnabled = useTempleStore((s) => s.cutawayEnabled);
  const setCutawayEnabled = useTempleStore((s) => s.setCutawayEnabled);
  const cutawayHeightCubits = useTempleStore((s) => s.cutawayHeightCubits);
  const setCutawayHeightCubits = useTempleStore((s) => s.setCutawayHeightCubits);
  const explodeAmount = useTempleStore((s) => s.explodeAmount);
  const setExplodeAmount = useTempleStore((s) => s.setExplodeAmount);
  const sunTime = useTempleStore((s) => s.sunTime);
  const setSunTime = useTempleStore((s) => s.setSunTime);

  if (!inspectorOpen) return null;

  const selected = getElementById(selectedElementId);
  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;

  return (
    <aside className="pointer-events-auto flex h-full w-[348px] max-w-[92vw] flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-panel)] backdrop-blur-md">
      {/* Panel Tabs */}
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-3 py-2">
        <div className="flex gap-1">
          <TabButton
            active={inspectorTab === 'inspect'}
            onClick={() => setInspectorTab('inspect')}
            icon={<BookOpen className="h-3.5 w-3.5" />}
            label={lang === 'ko' ? '성경 해설' : 'Inspect'}
          />
          <TabButton
            active={inspectorTab === 'zones'}
            onClick={() => setInspectorTab('zones')}
            icon={<MapPin className="h-3.5 w-3.5" />}
            label={lang === 'ko' ? '구역 목록' : 'Zones'}
          />
          <TabButton
            active={inspectorTab === 'params'}
            onClick={() => setInspectorTab('params')}
            icon={<SlidersHorizontal className="h-3.5 w-3.5" />}
            label={lang === 'ko' ? '치수/해석' : 'Parameters'}
          />
        </div>
        <button
          type="button"
          onClick={() => setInspectorOpen(false)}
          className="rounded p-1 text-[#a8a298] hover:bg-white/5 hover:text-[#f0ebe1]"
          aria-label="Close panel"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-4 text-sm">
        {inspectorTab === 'inspect' && (
          <div className="space-y-4">
            {selected ? (
              <>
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
                  <h2 className="font-display text-xl leading-snug text-[#f0ebe1]">
                    {selected.name[lang]}
                  </h2>
                  <p className="text-xs text-[#a8a298]">{ZONE_LABELS[selected.zone][lang]}</p>
                </div>

                {/* Dimension Table */}
                {(selected.dimensionsCubits.length ||
                  selected.dimensionsCubits.width ||
                  selected.dimensionsCubits.height ||
                  selected.dimensionsCubits.note) && (
                  <div className="rounded border border-[var(--border-hairline)] bg-[#111418]/90 p-3">
                    <div className="mb-2 text-[11px] font-medium text-[#a8a298]">
                      {lang === 'ko' ? '성경 규격 및 환산 치수' : 'Measured Dimensions'}
                    </div>
                    <div className="grid grid-cols-3 gap-2 font-mono-tabular text-xs">
                      {selected.dimensionsCubits.length !== undefined && (
                        <div>
                          <div className="text-[10px] text-[#a8a298]">
                            {lang === 'ko' ? '길이' : 'Length'}
                          </div>
                          <div className="text-[#f0ebe1]">
                            {formatDimension(
                              selected.dimensionsCubits.length,
                              displayUnit,
                              cubitMeters,
                              lang,
                            )}
                          </div>
                          {displayUnit !== 'cubits' && (
                            <div className="text-[10px] text-[#a8a298]">
                              {selected.dimensionsCubits.length} c
                            </div>
                          )}
                        </div>
                      )}
                      {selected.dimensionsCubits.width !== undefined && (
                        <div>
                          <div className="text-[10px] text-[#a8a298]">
                            {lang === 'ko' ? '너비' : 'Width'}
                          </div>
                          <div className="text-[#f0ebe1]">
                            {formatDimension(
                              selected.dimensionsCubits.width,
                              displayUnit,
                              cubitMeters,
                              lang,
                            )}
                          </div>
                          {displayUnit !== 'cubits' && (
                            <div className="text-[10px] text-[#a8a298]">
                              {selected.dimensionsCubits.width} c
                            </div>
                          )}
                        </div>
                      )}
                      {selected.dimensionsCubits.height !== undefined && (
                        <div>
                          <div className="text-[10px] text-[#a8a298]">
                            {lang === 'ko' ? '높이' : 'Height'}
                          </div>
                          <div className="text-[#f0ebe1]">
                            {formatDimension(
                              selected.dimensionsCubits.height,
                              displayUnit,
                              cubitMeters,
                              lang,
                            )}
                          </div>
                          {displayUnit !== 'cubits' && (
                            <div className="text-[10px] text-[#a8a298]">
                              {selected.dimensionsCubits.height} c
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    {selected.dimensionsCubits.note && (
                      <p className="mt-2 border-t border-[var(--border-hairline)] pt-2 text-xs leading-relaxed text-[#a8a298]">
                        {selected.dimensionsCubits.note[lang]}
                      </p>
                    )}
                  </div>
                )}

                <p className="text-[13px] leading-relaxed text-[#e2ddd3]">
                  {selected.summary[lang]}
                </p>

                {selected.scholarlyNote && (
                  <div className="rounded border border-[#c89d54]/30 bg-[#c89d54]/8 p-3">
                    <div className="mb-1 text-[11px] font-medium text-[#f7d58b]">
                      {lang === 'ko' ? '해석 및 본문 주해' : 'Scholarly & Textual Note'}
                    </div>
                    <p className="text-xs leading-relaxed text-[#dcd5c7]">
                      {selected.scholarlyNote[lang]}
                    </p>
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
              </>
            ) : (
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
            )}
          </div>
        )}

        {inspectorTab === 'zones' && (
          <div className="space-y-1.5">
            {TEMPLE_ELEMENTS.map((item) => {
              const active = selectedElementId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectAndFocus(item.id)}
                  className={`w-full rounded border px-3 py-2 text-left transition-colors ${
                    active
                      ? 'border-[#c89d54]/65 bg-[#c89d54]/14'
                      : 'border-[var(--border-hairline)] bg-[#111418]/65 hover:border-white/20 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium text-[#f0ebe1]">
                      {item.name[lang]}
                    </span>
                    <span
                      className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] ${CONFIDENCE_STYLES[item.confidence].badgeClass}`}
                    >
                      {item.confidence === 'explicit'
                        ? lang === 'ko'
                          ? '명시'
                          : 'Explicit'
                        : item.confidence === 'derived'
                          ? lang === 'ko'
                            ? '도출'
                            : 'Derived'
                          : lang === 'ko'
                            ? '추정'
                            : 'Recon'}
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono-tabular text-[11px] text-[#a8a298]">
                    {item.verses[lang]}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {inspectorTab === 'params' && (
          <div className="space-y-4">
            {/* Cubit Standard */}
            <FieldGroup
              label={lang === 'ko' ? '1규빗 길이 기준 (겔 40:5)' : 'Cubit Standard (Ezek 40:5)'}
            >
              <select
                value={cubitStandard}
                onChange={(e) => setCubitStandard(e.target.value as CubitStandardId)}
                className="w-full rounded border border-[var(--border-hairline)] bg-[#111418] px-2.5 py-1.5 text-xs text-[#f0ebe1] outline-none focus:border-[#c89d54]"
              >
                {Object.values(CUBIT_STANDARDS).map((std) => (
                  <option key={std.id} value={std.id}>
                    {std.label[lang]}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] leading-snug text-[#a8a298]">
                {CUBIT_STANDARDS[cubitStandard].note[lang]}
              </p>
            </FieldGroup>

            {/* Outer Enclosure Mode (500 cubits vs 500 reeds) */}
            <FieldGroup
              label={
                lang === 'ko'
                  ? '외곽 경계 해석 (겔 42:16–20)'
                  : 'Outer Precinct Scale (Ezek 42:16–20)'
              }
            >
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    {
                      id: 'lxx-500-cubits',
                      en: '500 Cubits (LXX)',
                      ko: '500규빗 (LXX)',
                    },
                    {
                      id: 'dual-scale-500-reeds',
                      en: '500 Reeds Dual (MT)',
                      ko: '500척 이중경계 (MT)',
                    },
                  ] satisfies Array<{ id: EnclosureMode; en: string; ko: string }>
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setEnclosureMode(mode.id)}
                    className={`rounded border px-2 py-1.5 text-xs font-medium ${
                      enclosureMode === mode.id
                        ? 'border-[#c89d54]/65 bg-[#c89d54]/18 text-[#f7d58b]'
                        : 'border-[var(--border-hairline)] bg-[#111418] text-[#a8a298] hover:text-[#f0ebe1]'
                    }`}
                  >
                    {mode[lang]}
                  </button>
                ))}
              </div>
            </FieldGroup>

            {/* Vertical Height Preset */}
            <FieldGroup
              label={lang === 'ko' ? '생략된 수직 높이 (겔 40:14; 41)' : 'Omitted Vertical Heights'}
            >
              <select
                value={heightPreset}
                onChange={(e) => setHeightPreset(e.target.value as HeightPresetId)}
                className="w-full rounded border border-[var(--border-hairline)] bg-[#111418] px-2.5 py-1.5 text-xs text-[#f0ebe1] outline-none focus:border-[#c89d54]"
              >
                {Object.values(HEIGHT_PRESETS).map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.label[lang]}
                  </option>
                ))}
              </select>
            </FieldGroup>

            {/* Display Unit */}
            <FieldGroup label={lang === 'ko' ? '치수 표시 단위' : 'Display Unit'}>
              <div className="grid grid-cols-4 gap-1">
                {(
                  [
                    { id: 'cubits', en: 'Cubits', ko: '규빗' },
                    { id: 'reeds', en: 'Reeds', ko: '척' },
                    { id: 'meters', en: 'Meters', ko: '미터' },
                    { id: 'feet', en: 'Feet', ko: '피트' },
                  ] satisfies Array<{ id: DisplayUnit; en: string; ko: string }>
                ).map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setDisplayUnit(u.id)}
                    className={`rounded border py-1 text-xs font-medium ${
                      displayUnit === u.id
                        ? 'border-[#c89d54]/65 bg-[#c89d54]/18 text-[#f7d58b]'
                        : 'border-[var(--border-hairline)] bg-[#111418] text-[#a8a298] hover:text-[#f0ebe1]'
                    }`}
                  >
                    {u[lang]}
                  </button>
                ))}
              </div>
            </FieldGroup>

            {/* Section Cutaway Slider */}
            <FieldGroup
              label={
                lang === 'ko'
                  ? `수평 단면 절개 높이 (${cutawayEnabled ? `${cutawayHeightCubits} 규빗` : '꺼짐'})`
                  : `Section Cut Height (${cutawayEnabled ? `${cutawayHeightCubits} c` : 'Off'})`
              }
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={cutawayEnabled}
                  onChange={(e) => setCutawayEnabled(e.target.checked)}
                  className="accent-[#c89d54]"
                />
                <input
                  type="range"
                  min={2}
                  max={45}
                  step={0.5}
                  value={cutawayHeightCubits}
                  onChange={(e) => {
                    if (!cutawayEnabled) setCutawayEnabled(true);
                    setCutawayHeightCubits(Number(e.target.value));
                  }}
                  className="w-full accent-[#c89d54]"
                />
              </div>
            </FieldGroup>

            {/* Explode Layers Slider */}
            <FieldGroup
              label={
                lang === 'ko'
                  ? `층별 수직 분해 (${Math.round(explodeAmount * 100)}%)`
                  : `Explode Vertical Layers (${Math.round(explodeAmount * 100)}%)`
              }
            >
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={explodeAmount}
                onChange={(e) => setExplodeAmount(Number(e.target.value))}
                className="w-full accent-[#c89d54]"
              />
            </FieldGroup>

            {/* Solar Time Slider */}
            <FieldGroup
              label={
                lang === 'ko'
                  ? `태양 고도/시간 (${Math.floor(sunTime)}:${String(Math.round((sunTime % 1) * 60)).padStart(2, '0')})`
                  : `Solar Azimuth (${Math.floor(sunTime)}:${String(Math.round((sunTime % 1) * 60)).padStart(2, '0')})`
              }
            >
              <input
                type="range"
                min={6.5}
                max={18}
                step={0.25}
                value={sunTime}
                onChange={(e) => setSunTime(Number(e.target.value))}
                className="w-full accent-[#c89d54]"
              />
            </FieldGroup>
          </div>
        )}
      </div>
    </aside>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
        active
          ? 'bg-white/12 text-[#f0ebe1]'
          : 'text-[#a8a298] hover:bg-white/5 hover:text-[#f0ebe1]'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 text-xs font-medium text-[#dcd5c7]">{label}</div>
      {children}
    </div>
  );
}
