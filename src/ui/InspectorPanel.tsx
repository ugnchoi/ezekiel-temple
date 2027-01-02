import { BookOpen, Hash, MapPin, ScrollText, SlidersHorizontal, X } from 'lucide-react';
import type React from 'react';
import { useTempleStore } from '../store/useTempleStore';
import { InspectTab } from './inspector/InspectTab';
import { NumbersTab } from './inspector/NumbersTab';
import { ParamsTab } from './inspector/ParamsTab';
import { ScriptureTab } from './inspector/ScriptureTab';
import { ZonesTab } from './inspector/ZonesTab';

export function InspectorPanel() {
  const lang = useTempleStore((s) => s.lang);
  const inspectorOpen = useTempleStore((s) => s.inspectorOpen);
  const setInspectorOpen = useTempleStore((s) => s.setInspectorOpen);
  const inspectorTab = useTempleStore((s) => s.inspectorTab);
  const setInspectorTab = useTempleStore((s) => s.setInspectorTab);

  if (!inspectorOpen) return null;

  return (
    <aside className="pointer-events-auto flex h-full w-[348px] max-w-[92vw] flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-panel)] backdrop-blur-md">
      {/* Panel Tabs */}
      <div className="flex items-center justify-between gap-1 border-b border-[var(--border-hairline)] px-2.5 py-2">
        <div className="flex flex-wrap gap-0.5">
          <TabButton
            active={inspectorTab === 'inspect'}
            onClick={() => setInspectorTab('inspect')}
            icon={<BookOpen className="h-3 w-3" />}
            label={lang === 'ko' ? '해설' : 'Inspect'}
          />
          <TabButton
            active={inspectorTab === 'scripture'}
            onClick={() => setInspectorTab('scripture')}
            icon={<ScrollText className="h-3 w-3" />}
            label={lang === 'ko' ? '성경' : 'Scripture'}
          />
          <TabButton
            active={inspectorTab === 'numbers'}
            onClick={() => setInspectorTab('numbers')}
            icon={<Hash className="h-3 w-3" />}
            label={lang === 'ko' ? '수치' : 'Numbers'}
          />
          <TabButton
            active={inspectorTab === 'zones'}
            onClick={() => setInspectorTab('zones')}
            icon={<MapPin className="h-3 w-3" />}
            label={lang === 'ko' ? '구역' : 'Zones'}
          />
          <TabButton
            active={inspectorTab === 'params'}
            onClick={() => setInspectorTab('params')}
            icon={<SlidersHorizontal className="h-3 w-3" />}
            label={lang === 'ko' ? '치수' : 'Params'}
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
        {inspectorTab === 'inspect' && <InspectTab />}
        {inspectorTab === 'scripture' && <ScriptureTab />}
        {inspectorTab === 'numbers' && <NumbersTab />}
        {inspectorTab === 'zones' && <ZonesTab />}
        {inspectorTab === 'params' && <ParamsTab />}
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
      className={`flex items-center gap-0.5 rounded px-1.5 py-1 text-[10.5px] font-medium transition-colors ${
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
