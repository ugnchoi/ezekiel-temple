import type React from 'react';
import { HEIGHT_PRESETS } from '../../spec/templeSpec';
import type { CubitStandardId, DisplayUnit, EnclosureMode, HeightPresetId } from '../../spec/types';
import { CUBIT_STANDARDS } from '../../spec/units';
import { useTempleStore } from '../../store/useTempleStore';

const ENCLOSURE_MODES: ReadonlyArray<{ id: EnclosureMode; en: string; ko: string }> = [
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
];

const DISPLAY_UNITS: ReadonlyArray<{ id: DisplayUnit; en: string; ko: string }> = [
  { id: 'cubits', en: 'Cubits', ko: '규빗' },
  { id: 'reeds', en: 'Reeds', ko: '척' },
  { id: 'handbreadths', en: 'Handbr.', ko: '손바닥' },
  { id: 'meters', en: 'Meters', ko: '미터' },
  { id: 'feet', en: 'Feet', ko: '피트' },
];

export function ParamsTab() {
  const lang = useTempleStore((s) => s.lang);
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

  const formattedSunTime = `${Math.floor(sunTime)}:${String(Math.round((sunTime % 1) * 60)).padStart(2, '0')}`;

  return (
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
          lang === 'ko' ? '외곽 경계 해석 (겔 42:16–20)' : 'Outer Precinct Scale (Ezek 42:16–20)'
        }
      >
        <div className="grid grid-cols-2 gap-1.5">
          {ENCLOSURE_MODES.map((mode) => (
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
        <div className="grid grid-cols-5 gap-1">
          {DISPLAY_UNITS.map((u) => (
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
            max={70}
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
            ? `태양 고도/시간 (${formattedSunTime})`
            : `Solar Azimuth (${formattedSunTime})`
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
