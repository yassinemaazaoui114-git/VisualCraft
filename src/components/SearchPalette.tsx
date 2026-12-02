import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { CornerDownLeft, Search } from 'lucide-react';
import { techniqueById } from '../data';
import { search } from '../lib/search';
import { useModal } from '../lib/modal';
import { useUserData } from '../lib/store';
import { CategoryLabel } from './ui';

const SearchContext = createContext<{ open: (q?: string) => void }>({ open: () => {} });
export const useSearch = () => useContext(SearchContext);

const examples = ['elements appear one after another', 'camera moves toward the subject', 'blurry glass card', 'hear the next scene early', 'button follows the mouse'];

export function SearchProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [initial, setInitial] = useState('');
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof Element && e.target.closest('input, textarea, [contenteditable]');
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setInitial('');
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <SearchContext.Provider value={{ open: (q = '') => { setInitial(q); setOpen(true); } }}>
      {children}
      {isOpen && <Palette initial={initial} onClose={() => setOpen(false)} />}
    </SearchContext.Provider>
  );
}

function Palette({ initial, onClose }: { initial: string; onClose: () => void }) {
  const [q, setQ] = useState(initial);
  const [hi, setHi] = useState(0);
  const navigate = useNavigate();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const recentIds = useUserData((d) => d.recent);
  const results = useMemo(() => search(q, 8).map((r) => r.technique), [q]);
  const recent = useMemo(() => recentIds.slice(0, 5).map((r) => techniqueById[r.id]).filter(Boolean), [recentIds]);
  const items = q.trim() ? results : recent;

  // Focuses the input, its first focusable element.
  useModal(root, true, onClose);
  useEffect(() => setHi(0), [q]);
  useEffect(() => {
    list.current?.querySelector(`[data-i="${hi}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [hi]);

  const go = (id: string) => {
    navigate(`/t/${id}`);
    onClose();
  };
  const seeAll = () => {
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    onClose();
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHi((h) => Math.min(h + 1, items.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHi((h) => Math.max(h - 1, 0));
    } else if (e.key === 'Enter') {
      if (items[hi]) go(items[hi].id);
      else if (q.trim()) seeAll();
    }
  };

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search techniques">
      <div className="palette-backdrop absolute inset-0 bg-black/60 backdrop-blur-[3px]" onClick={onClose} />
      <div className="palette-panel relative w-full max-w-[640px] overflow-hidden rounded-[22px] border border-line bg-plate shadow-[0_40px_100px_-30px_rgba(0,0,0,.9)]" onKeyDown={onKey}>
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search size={19} className="shrink-0 text-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Describe what you picture, or type a name"
            className="h-16 flex-1 bg-transparent text-[17px] outline-none placeholder:text-faint"
            aria-label="Search"
          />
          <kbd className="rounded-md border border-line px-1.5 py-0.5 text-xs text-faint">Esc</kbd>
        </div>
        <div ref={list} className="max-h-[52vh] overflow-y-auto p-2">
          {!q.trim() && <div className="px-3 pb-1 pt-2 text-[13px] text-faint">{recent.length ? 'Recently viewed' : 'Try describing it'}</div>}
          {!q.trim() && !recent.length && (
            <div className="flex flex-wrap gap-2 px-3 pb-3 pt-1">
              {examples.map((ex) => (
                <button key={ex} onClick={() => setQ(ex)} className="rounded-full border border-line px-3 py-1.5 text-sm text-mute hover:border-faint hover:text-paper">{ex}</button>
              ))}
            </div>
          )}
          {items.map((t, i) => (
            <button
              key={t.id}
              data-i={i}
              onMouseMove={() => setHi(i)}
              onClick={() => go(t.id)}
              className={`flex w-full items-center gap-4 rounded-xl px-3 py-2.5 text-left ${hi === i ? 'bg-raised' : ''}`}
            >
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{t.name}</div>
                <div className="truncate text-sm text-mute">
                  {t.aliases?.length ? `Also called ${t.aliases.slice(0, 2).join(', ')}. ` : ''}{t.summary}
                </div>
              </div>
              <div className="hidden shrink-0 sm:block"><CategoryLabel t={t} withSection /></div>
              {hi === i && <CornerDownLeft size={15} className="shrink-0 text-faint" />}
            </button>
          ))}
          {q.trim() && !items.length && (
            <div className="px-4 py-8 text-mute">
              Nothing matches “{q}” yet. Try fewer words, or describe the movement: “slides in”, “blurs”, “zooms”.
            </div>
          )}
        </div>
        {q.trim() && items.length > 0 && (
          <button onClick={seeAll} className="flex w-full items-center justify-between border-t border-line px-5 py-3 text-sm text-mute hover:text-paper">
            See all results for “{q.trim()}”
            <span className="text-faint">with filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
