import { HEIGHT_PRESETS } from '../spec/templeSpec';
import { CUBIT_STANDARDS, formatDimension } from '../spec/units';
import { useTempleStore } from '../store/useTempleStore';

export function ScaleHud() {
  const lang = useTempleStore((s) => s.lang);
  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const heightPreset = useTempleStore((s) => s.heightPreset);
  const enclosureMode = useTempleStore((s) => s.enclosureMode);
  const displayUnit = useTempleStore((s) => s.displayUnit);
  const viewMode = useTempleStore((s) => s.viewMode);

  const cubitStd = CUBIT_STANDARDS[cubitStandard];
  const cubitMeters = cubitStd.meters;

  return (
    <div className="pointer-events-none flex flex-col gap-2">
      {viewMode === 'walk' && (
        <div className="rounded border border-[#c89d54]/45 bg-[var(--bg-panel)] px-3 py-2 text-xs text-[#f0ebe1] backdrop-blur-md">
          {lang === 'ko'
            ? '도보 모드 (눈높이 1.7m) · WASD / 방향키 이동 · 드래그 시선 회전 · Shift 가속'
            : 'Walk mode (1.7m eye level) · WASD / Arrows to move · Drag to look · Shift to sprint'}
        </div>
      )}

      <div className="flex items-center gap-3 rounded border border-[var(--border-hairline)] bg-[var(--bg-panel)] px-3 py-2 backdrop-blur-md">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-4 font-mono-tabular text-[11px] text-[#f0ebe1]">
            <span>{formatDimension(50, displayUnit, cubitMeters, lang)}</span>
            <span className="text-[#a8a298]">{(50 * cubitMeters).toFixed(1)} m</span>
          </div>
          <div className="flex h-1.5 w-28 overflow-hidden rounded-xs border border-[#f0ebe1]/35">
            <div className="w-1/2 bg-[#f0ebe1]/80" />
            <div className="w-1/2 bg-transparent" />
          </div>
        </div>

        <div className="h-6 w-px bg-[var(--border-hairline)]" />

        <div className="font-mono-tabular text-[11px] leading-tight text-[#a8a298]">
          <div>
            1c = {cubitStd.centimeters} cm ·{' '}
            {enclosureMode === 'dual-scale-500-reeds'
              ? lang === 'ko'
                ? '500척 이중경계'
                : '500-Reed Dual'
              : lang === 'ko'
                ? '500규빗 정사각'
                : '500-Cubit Core'}
          </div>
          <div>{HEIGHT_PRESETS[heightPreset].label[lang]}</div>
        </div>
      </div>
    </div>
  );
}
