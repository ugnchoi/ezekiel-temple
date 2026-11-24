import { TempleScene } from './scene/TempleScene';
import { InspectorPanel } from './ui/InspectorPanel';
import { ScaleHud } from './ui/ScaleHud';
import { TopBar } from './ui/TopBar';

export default function App() {
  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#14171b] text-[#f0ebe1]">
      <TopBar />
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <main className="relative min-w-0 flex-1">
          <TempleScene />
          <div className="pointer-events-none absolute bottom-3.5 left-3.5 z-10">
            <ScaleHud />
          </div>
        </main>
        <InspectorPanel />
      </div>
    </div>
  );
}
