import { TempleScene } from './scene/TempleScene';
import { useTempleStore } from './store/useTempleStore';
import { useTourController } from './tour/useTourController';
import { InspectorPanel } from './ui/InspectorPanel';
import { ScaleHud } from './ui/ScaleHud';
import { TopBar } from './ui/TopBar';
import { TourDock } from './ui/TourDock';

export default function App() {
  useTourController();
  const tourActive = useTempleStore((s) => s.tourActive);

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#14171b] text-[#f0ebe1]">
      <TopBar />
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <main className="relative min-w-0 flex-1">
          <TempleScene />
          {!tourActive && (
            <div className="pointer-events-none absolute bottom-3.5 left-3.5 z-10">
              <ScaleHud />
            </div>
          )}
          {tourActive && (
            <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-20 flex justify-center px-3">
              <TourDock />
            </div>
          )}
        </main>
        <InspectorPanel />
      </div>
    </div>
  );
}
