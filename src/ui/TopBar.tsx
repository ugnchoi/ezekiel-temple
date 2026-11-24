import {
  Compass,
  Download,
  Footprints,
  Headphones,
  Layers,
  PanelRightClose,
  PanelRightOpen,
  RotateCcw,
  Ruler,
  Scissors,
  SquareCode,
  Waves,
} from 'lucide-react';
import type { ViewMode } from '../spec/types';
import { CUBIT_STANDARDS, formatDimension } from '../spec/units';
import { useTempleStore } from '../store/useTempleStore';

export function TopBar() {
  const lang = useTempleStore((s) => s.lang);
  const setLang = useTempleStore((s) => s.setLang);
  const viewMode = useTempleStore((s) => s.viewMode);
  const setViewMode = useTempleStore((s) => s.setViewMode);
  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const enclosureMode = useTempleStore((s) => s.enclosureMode);
  const displayUnit = useTempleStore((s) => s.displayUnit);

  const cutawayEnabled = useTempleStore((s) => s.cutawayEnabled);
  const setCutawayEnabled = useTempleStore((s) => s.setCutawayEnabled);
  const explodeAmount = useTempleStore((s) => s.explodeAmount);
  const setExplodeAmount = useTempleStore((s) => s.setExplodeAmount);
  const showEdges = useTempleStore((s) => s.showEdges);
  const setShowEdges = useTempleStore((s) => s.setShowEdges);
  const showDimensions = useTempleStore((s) => s.showDimensions);
  const setShowDimensions = useTempleStore((s) => s.setShowDimensions);
  const showRiver = useTempleStore((s) => s.showRiver);
  const setShowRiver = useTempleStore((s) => s.setShowRiver);
  const inspectorOpen = useTempleStore((s) => s.inspectorOpen);
  const setInspectorOpen = useTempleStore((s) => s.setInspectorOpen);
  const requestExportGlb = useTempleStore((s) => s.requestExportGlb);
  const exportStatus = useTempleStore((s) => s.exportStatus);
  const resetCamera = useTempleStore((s) => s.resetCamera);
  const tourActive = useTempleStore((s) => s.tourActive);
  const startTour = useTempleStore((s) => s.startTour);
  const stopTour = useTempleStore((s) => s.stopTour);

  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;
  const totalCubits = enclosureMode === 'dual-scale-500-reeds' ? 3000 : 500;
  const spanDisplay = formatDimension(totalCubits, displayUnit, cubitMeters, lang);
  const metricDisplay = `${(totalCubits * cubitMeters).toFixed(1)} m`;

  const viewOptions: Array<{ id: ViewMode; labelEn: string; labelKo: string }> = [
    { id: 'orbit', labelEn: 'Orbit', labelKo: '3D 입체' },
    { id: 'plan', labelEn: 'Plan', labelKo: '평면도' },
    { id: 'elevation-east', labelEn: 'East', labelKo: '동측 입면' },
    { id: 'elevation-south', labelEn: 'South', labelKo: '남측 입면' },
    { id: 'walk', labelEn: 'Walk 1.7m', labelKo: '도보 1.7m' },
  ];

  return (
    <header className="pointer-events-auto flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-panel)] px-3.5 py-2 backdrop-blur-md">
      {/* Identity & live footprint readout */}
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 items-center justify-center rounded border border-[#c89d54]/45 bg-[#c89d54]/12 text-[#c89d54]">
          <Compass className="h-4 w-4" />
        </div>
        <div>
          <div className="flex items-baseline gap-2.5">
            <h1 className="font-display text-lg leading-none tracking-tight text-[#f0ebe1]">
              {lang === 'ko' ? '에스겔 성전 3D' : "Ezekiel's Temple"}
            </h1>
            <span className="font-mono-tabular text-[11px] text-[#a8a298]">
              {lang === 'ko' ? '겔 40–48장' : 'Ezekiel 40–48'}
            </span>
          </div>
          <p className="font-mono-tabular text-[11px] text-[#a8a298]">
            {spanDisplay} × {spanDisplay} · {metricDisplay}
          </p>
        </div>
      </div>

      {/* Camera View Modes */}
      <div className="flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[#111418] p-0.5">
        {viewOptions.map((opt) => {
          const active = viewMode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setViewMode(opt.id)}
              className={`flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                active
                  ? 'bg-[#c89d54] text-[#14171b]'
                  : 'text-[#a8a298] hover:bg-white/5 hover:text-[#f0ebe1]'
              }`}
            >
              {opt.id === 'walk' && <Footprints className="h-3.5 w-3.5" />}
              <span>{lang === 'ko' ? opt.labelKo : opt.labelEn}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={resetCamera}
          title={lang === 'ko' ? '시점 초기화' : 'Reset camera'}
          className="rounded p-1 text-[#a8a298] transition-colors hover:bg-white/5 hover:text-[#f0ebe1]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Audio-Assisted Guided Tour Trigger */}
      <button
        type="button"
        onClick={() => (tourActive ? stopTour() : startTour(0))}
        className={`flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
          tourActive
            ? 'border-[#c89d54] bg-[#c89d54] text-[#14171b]'
            : 'border-[#c89d54]/45 bg-[#c89d54]/12 text-[#f7d58b] hover:bg-[#c89d54]/22'
        }`}
      >
        <Headphones className="h-3.5 w-3.5" />
        <span>{lang === 'ko' ? '음성 투어' : 'Audio Tour'}</span>
      </button>

      {/* Inspection Tool Toggles + Export + Language */}
      <div className="flex flex-wrap items-center gap-1.5">
        <ToggleChip
          active={cutawayEnabled}
          onClick={() => setCutawayEnabled(!cutawayEnabled)}
          icon={<Scissors className="h-3.5 w-3.5" />}
          label={lang === 'ko' ? '단면 절개' : 'Cutaway'}
        />
        <ToggleChip
          active={explodeAmount > 0.01}
          onClick={() => setExplodeAmount(explodeAmount > 0.01 ? 0 : 0.65)}
          icon={<Layers className="h-3.5 w-3.5" />}
          label={lang === 'ko' ? '층별 분해' : 'Explode'}
        />
        <ToggleChip
          active={showEdges}
          onClick={() => setShowEdges(!showEdges)}
          icon={<SquareCode className="h-3.5 w-3.5" />}
          label={lang === 'ko' ? '도면선' : 'Edges'}
        />
        <ToggleChip
          active={showDimensions}
          onClick={() => setShowDimensions(!showDimensions)}
          icon={<Ruler className="h-3.5 w-3.5" />}
          label={lang === 'ko' ? '치수선' : 'Dims'}
        />
        <ToggleChip
          active={showRiver}
          onClick={() => setShowRiver(!showRiver)}
          icon={<Waves className="h-3.5 w-3.5" />}
          label={lang === 'ko' ? '생명수' : 'River'}
        />

        <div className="mx-0.5 h-4 w-px bg-[var(--border-hairline)]" />

        <button
          type="button"
          onClick={requestExportGlb}
          disabled={exportStatus === 'exporting'}
          className="flex items-center gap-1.5 rounded border border-[#c89d54]/45 bg-[#c89d54]/12 px-2.5 py-1 text-xs font-medium text-[#f0ebe1] transition-colors hover:bg-[#c89d54]/22 disabled:opacity-60"
        >
          <Download className="h-3.5 w-3.5 text-[#c89d54]" />
          <span>
            {exportStatus === 'exporting'
              ? lang === 'ko'
                ? '내보내는 중...'
                : 'Exporting...'
              : exportStatus === 'done'
                ? lang === 'ko'
                  ? 'GLB 저장됨'
                  : 'GLB Saved'
                : lang === 'ko'
                  ? 'GLB 내보내기'
                  : 'Export .glb'}
          </span>
        </button>

        {/* EN / 한국어 Switch */}
        <div className="flex items-center rounded border border-[var(--border-hairline)] bg-[#111418] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`rounded px-2 py-0.5 font-medium ${
              lang === 'en' ? 'bg-white/15 text-[#f0ebe1]' : 'text-[#a8a298] hover:text-[#f0ebe1]'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('ko')}
            className={`rounded px-2 py-0.5 font-medium ${
              lang === 'ko' ? 'bg-white/15 text-[#f0ebe1]' : 'text-[#a8a298] hover:text-[#f0ebe1]'
            }`}
          >
            한국어
          </button>
        </div>

        <button
          type="button"
          onClick={() => setInspectorOpen(!inspectorOpen)}
          title={lang === 'ko' ? '패널 열기/닫기' : 'Toggle inspector'}
          className="rounded border border-[var(--border-hairline)] bg-[#111418] p-1.5 text-[#a8a298] transition-colors hover:text-[#f0ebe1]"
        >
          {inspectorOpen ? (
            <PanelRightClose className="h-4 w-4" />
          ) : (
            <PanelRightOpen className="h-4 w-4" />
          )}
        </button>
      </div>
    </header>
  );
}

function ToggleChip({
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
      className={`flex items-center gap-1 rounded border px-2 py-1 text-xs font-medium transition-colors ${
        active
          ? 'border-[#c89d54]/60 bg-[#c89d54]/18 text-[#f7d58b]'
          : 'border-[var(--border-hairline)] bg-[#111418] text-[#a8a298] hover:text-[#f0ebe1]'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
