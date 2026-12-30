import { Search, Upload, X } from 'lucide-react';
import { type ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { EZEKIEL_CHAPTERS, getChapterMeta, TRANSLATION_CATALOG } from '../../bible/chapterIndex';
import {
  importPrivateScriptureJson,
  listImportedPrivateTranslations,
  loadPrivateScripture,
  type PrivateTranslationId,
  removePrivateScripture,
} from '../../bible/privateStore';
import { getChapterVerses, loadPublicScripture } from '../../bible/publicScripture';
import type { CompleteScriptureDataset, TranslationId, VerseKey } from '../../bible/types';
import { filterChapterVersesByQuery, resolveActiveTranslation } from '../../bible/verseLookup';
import { getElementById } from '../../spec/templeSpec';
import { useTempleStore } from '../../store/useTempleStore';

const ALL_TRANSLATIONS: readonly TranslationId[] = ['web', 'krv', 'esv', 'nkrv'];

export function ScriptureTab() {
  const lang = useTempleStore((s) => s.lang);
  const scriptureChapter = useTempleStore((s) => s.scriptureChapter);
  const activeVerseKey = useTempleStore((s) => s.activeVerseKey);
  const scriptureTranslation = useTempleStore((s) => s.scriptureTranslation);
  const selectedElementId = useTempleStore((s) => s.selectedElementId);
  const setScriptureChapter = useTempleStore((s) => s.setScriptureChapter);
  const setScriptureTranslation = useTempleStore((s) => s.setScriptureTranslation);
  const focusVerseInScene = useTempleStore((s) => s.focusVerseInScene);
  const selectAndFocus = useTempleStore((s) => s.selectAndFocus);

  const [importedPrivate, setImportedPrivate] = useState<PrivateTranslationId[]>([]);
  const [dataset, setDataset] = useState<CompleteScriptureDataset | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingImportId, setPendingImportId] = useState<PrivateTranslationId | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const verseRefs = useRef<Map<VerseKey, HTMLButtonElement>>(new Map());

  const activeTranslation = resolveActiveTranslation(scriptureTranslation, lang, importedPrivate);
  const chapterMeta = useMemo(() => getChapterMeta(scriptureChapter), [scriptureChapter]);

  // Discover already-imported local private packs (ESV / NKRV)
  useEffect(() => {
    let active = true;
    listImportedPrivateTranslations()
      .then((list) => {
        if (active) setImportedPrivate(list);
      })
      .catch(() => {
        if (active) setImportedPrivate([]);
      });
    return () => {
      active = false;
    };
  }, []);

  // Load active translation dataset lazily
  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMsg(null);

    const promise =
      activeTranslation === 'web' || activeTranslation === 'krv'
        ? loadPublicScripture(activeTranslation)
        : loadPrivateScripture(activeTranslation).then((record) => {
            if (!record) {
              throw new Error(
                lang === 'ko'
                  ? `${TRANSLATION_CATALOG[activeTranslation].badge} 로컬 JSON 파일이 불러와지지 않았습니다.`
                  : `${TRANSLATION_CATALOG[activeTranslation].badge} local JSON is not imported.`,
              );
            }
            return record.dataset;
          });

    promise
      .then((loaded) => {
        if (!active) return;
        setDataset(loaded);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setDataset(null);
        setErrorMsg(err instanceof Error ? err.message : String(err));
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeTranslation, lang]);

  // Scroll active verse into view when synced from 3D selection or chapter jump
  useEffect(() => {
    if (!activeVerseKey || !dataset) return;
    const node = verseRefs.current.get(activeVerseKey);
    if (node) {
      node.scrollIntoView({ block: 'nearest' });
    }
  }, [activeVerseKey, dataset]);

  const chapterEntries = useMemo(() => {
    if (!dataset) return [];
    return getChapterVerses(dataset, scriptureChapter);
  }, [dataset, scriptureChapter]);

  const filteredEntries = useMemo(
    () => filterChapterVersesByQuery(chapterEntries, searchQuery),
    [chapterEntries, searchQuery],
  );

  const visibleSections = useMemo(() => {
    return chapterMeta.sections
      .map((section) => ({
        section,
        verses: filteredEntries.filter(
          (entry) => entry.verse >= section.startVerse && entry.verse <= section.endVerse,
        ),
      }))
      .filter((group) => group.verses.length > 0);
  }, [chapterMeta.sections, filteredEntries]);

  function handleTranslationClick(id: TranslationId) {
    setErrorMsg(null);
    if (id === 'web' || id === 'krv' || importedPrivate.includes(id)) {
      setScriptureTranslation(id);
      return;
    }
    setPendingImportId(id);
    fileInputRef.current?.click();
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    const targetId = pendingImportId;
    setPendingImportId(null);
    if (!file || !targetId) return;

    try {
      const text = await file.text();
      await importPrivateScriptureJson(text, {
        expectedTranslation: targetId,
        sourceLabel: file.name,
      });
      const updated = await listImportedPrivateTranslations();
      setImportedPrivate(updated);
      setScriptureTranslation(targetId);
      setErrorMsg(null);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'ko'
            ? '로컬 성경 JSON을 불러오지 못했습니다.'
            : 'Failed to import local scripture JSON.',
      );
    }
  }

  async function handleRemovePrivate(id: PrivateTranslationId) {
    try {
      await removePrivateScripture(id);
      const updated = await listImportedPrivateTranslations();
      setImportedPrivate(updated);
      if (scriptureTranslation === id) {
        setScriptureTranslation(null);
      }
      setErrorMsg(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    }
  }

  const activeMeta = TRANSLATION_CATALOG[activeTranslation];

  return (
    <div className="space-y-3">
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        className="hidden"
        aria-label={lang === 'ko' ? '로컬 성경 JSON 불러오기' : 'Import local scripture JSON'}
        onChange={handleFileChange}
      />

      {/* Chapter Bar (40–48) */}
      <div className="grid grid-cols-9 gap-1">
        {EZEKIEL_CHAPTERS.map((ch) => {
          const active = ch === scriptureChapter;
          return (
            <button
              key={ch}
              type="button"
              onClick={() => setScriptureChapter(ch)}
              className={`rounded border py-1 font-mono-tabular text-[11px] font-medium transition-colors ${
                active
                  ? 'border-[#c89d54]/60 bg-[#c89d54]/20 text-[#f7d58b]'
                  : 'border-[var(--border-hairline)] bg-[#111418]/70 text-[#a8a298] hover:text-[#f0ebe1]'
              }`}
              aria-label={lang === 'ko' ? `에스겔 ${ch}장` : `Ezekiel ${ch}`}
            >
              {ch}
            </button>
          );
        })}
      </div>

      {/* Chapter Header */}
      <div className="space-y-1 rounded border border-[var(--border-hairline)] bg-[#111418]/70 p-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tabular text-[11px] font-medium text-[#c89d54]">
            {lang === 'ko' ? `에스겔 ${chapterMeta.chapter}장` : `Ezekiel ${chapterMeta.chapter}`}
          </span>
          <span className="font-mono-tabular text-[10px] text-[#a8a298]">
            {lang === 'ko' ? `${chapterMeta.verseCount}절` : `${chapterMeta.verseCount} verses`}
          </span>
        </div>
        <h3 className="text-xs font-medium text-[#f0ebe1]">{chapterMeta.title[lang]}</h3>
        <p className="text-[11px] leading-relaxed text-[#a8a298]">{chapterMeta.summary[lang]}</p>
      </div>

      {/* Translation Bar */}
      <div className="flex flex-wrap items-center gap-1">
        {ALL_TRANSLATIONS.map((id) => {
          const meta = TRANSLATION_CATALOG[id];
          const isPrivate = id === 'esv' || id === 'nkrv';
          const isImported = !isPrivate || importedPrivate.includes(id);
          const isActive = activeTranslation === id;

          return (
            <div key={id} className="inline-flex items-center">
              <button
                type="button"
                onClick={() => handleTranslationClick(id)}
                className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                  isActive
                    ? 'border-[#c89d54]/60 bg-[#c89d54]/20 text-[#f7d58b]'
                    : 'border-[var(--border-hairline)] bg-[#111418]/60 text-[#a8a298] hover:text-[#f0ebe1]'
                }`}
                title={
                  isImported
                    ? meta.name[lang]
                    : lang === 'ko'
                      ? `${meta.badge} 로컬 JSON 불러오기`
                      : `Import local ${meta.badge} JSON`
                }
              >
                {!isImported && <Upload className="h-2.5 w-2.5" />}
                <span>{meta.badge}</span>
              </button>
              {isPrivate && isImported && (
                <button
                  type="button"
                  onClick={() => handleRemovePrivate(id)}
                  className="ml-0.5 rounded p-0.5 text-[#a8a298] hover:bg-white/10 hover:text-[#f0ebe1]"
                  aria-label={lang === 'ko' ? `${meta.badge} 제거` : `Remove ${meta.badge}`}
                >
                  <X className="h-2.5 w-2.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Verse Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3 w-3 -translate-y-1/2 text-[#a8a298]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            lang === 'ko' ? '절 번호나 본문 검색...' : 'Filter verses or ref (e.g. 40:5)...'
          }
          className="w-full rounded border border-[var(--border-hairline)] bg-[#111418]/80 py-1.5 pr-7 pl-7 text-xs text-[#f0ebe1] placeholder:text-[#6f6a61] focus:border-[#c89d54]/50 focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded p-0.5 text-[#a8a298] hover:text-[#f0ebe1]"
            aria-label={lang === 'ko' ? '검색 지우기' : 'Clear filter'}
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="rounded border border-rose-500/40 bg-rose-950/30 p-2 text-[11px] text-rose-200">
          {errorMsg}
        </div>
      )}

      {/* Sectioned Verse List */}
      {loading ? (
        <div className="rounded border border-[var(--border-hairline)] bg-[#111418]/60 p-4 text-center text-xs text-[#a8a298]">
          {lang === 'ko' ? '본문을 불러오는 중...' : 'Loading scripture...'}
        </div>
      ) : visibleSections.length === 0 ? (
        <div className="rounded border border-[var(--border-hairline)] bg-[#111418]/60 p-4 text-center text-xs text-[#a8a298]">
          {lang === 'ko' ? '일치하는 절이 없습니다.' : 'No verses match this filter.'}
        </div>
      ) : (
        <div className="space-y-3">
          {visibleSections.map(({ section, verses }) => (
            <section
              key={section.id}
              className="space-y-1.5 rounded border border-[var(--border-hairline)] bg-[#111418]/60 p-2.5"
            >
              <div className="space-y-1 border-b border-[var(--border-hairline)] pb-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[11px] font-medium text-[#f0ebe1]">{section.title[lang]}</h4>
                  <span className="shrink-0 font-mono-tabular text-[10px] text-[#a8a298]">
                    {section.chapter}:{section.startVerse}–{section.endVerse}
                  </span>
                </div>
                {section.keyMeasurements && section.keyMeasurements.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {section.keyMeasurements.map((m) => (
                      <span
                        key={m}
                        className="rounded border border-[var(--border-hairline)] bg-white/5 px-1.5 py-0.5 font-mono-tabular text-[10px] text-[#dcd5c7]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                )}
                {section.elementIds.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {section.elementIds.map((elementId) => {
                      const el = getElementById(elementId);
                      if (!el) return null;
                      const isElSelected = selectedElementId === elementId;
                      return (
                        <button
                          key={elementId}
                          type="button"
                          onClick={() => selectAndFocus(elementId)}
                          className={`rounded border px-1.5 py-0.5 text-[10px] font-medium transition-colors ${
                            isElSelected
                              ? 'border-[#c89d54]/60 bg-[#c89d54]/25 text-[#f7d58b]'
                              : 'border-[#c89d54]/30 bg-[#c89d54]/10 text-[#d8b46d] hover:bg-[#c89d54]/20'
                          }`}
                        >
                          {el.name[lang]}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                {verses.map((entry) => {
                  const isActive = entry.key === activeVerseKey;
                  return (
                    <button
                      key={entry.key}
                      ref={(node) => {
                        if (node) {
                          verseRefs.current.set(entry.key, node);
                        } else {
                          verseRefs.current.delete(entry.key);
                        }
                      }}
                      type="button"
                      onClick={() => focusVerseInScene(scriptureChapter, entry.verse)}
                      className={`block w-full rounded px-2 py-1.5 text-left text-xs leading-relaxed transition-colors ${
                        isActive
                          ? 'bg-[#c89d54]/18 text-[#f0ebe1] ring-1 ring-[#c89d54]/45'
                          : 'text-[#d6d0c4] hover:bg-white/5'
                      }`}
                    >
                      <span className="mr-1.5 font-mono-tabular text-[10px] font-semibold text-[#c89d54]">
                        {entry.verse}
                      </span>
                      <span>{entry.text}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Mandatory Attribution Footer */}
      <p className="border-t border-[var(--border-hairline)] pt-2 text-[10px] leading-relaxed text-[#8a847a]">
        {activeMeta.attribution[lang]}
      </p>
    </div>
  );
}
