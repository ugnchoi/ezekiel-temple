import { TEMPLE_ELEMENTS } from '../../spec/templeSpec';
import { useTempleStore } from '../../store/useTempleStore';
import { CONFIDENCE_STYLES } from './confidenceStyles';

export function ZonesTab() {
  const lang = useTempleStore((s) => s.lang);
  const selectedElementId = useTempleStore((s) => s.selectedElementId);
  const selectAndFocus = useTempleStore((s) => s.selectAndFocus);

  return (
    <div className="space-y-1.5">
      {TEMPLE_ELEMENTS.map((item) => {
        const active = selectedElementId === item.id;
        const confidence = CONFIDENCE_STYLES[item.confidence];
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
              <span className="text-[13px] font-medium text-[#f0ebe1]">{item.name[lang]}</span>
              <span
                className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] ${confidence.badgeClass}`}
              >
                {confidence.short[lang]}
              </span>
            </div>
            <div className="mt-0.5 font-mono-tabular text-[11px] text-[#a8a298]">
              {item.verses[lang]}
            </div>
          </button>
        );
      })}
    </div>
  );
}
