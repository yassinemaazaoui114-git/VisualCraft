import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, Search, X } from 'lucide-react';
import type { Technique } from '../data';
import { search } from '../lib/search';
import { useUserData } from '../lib/store';

export type Status = 'all' | 'favorites' | 'learned' | 'unlearned';
export type Sort = 'library' | 'az' | 'added' | 'viewed';

const statusLabels: Record<Status, string> = { all: 'Everything', favorites: 'Favorites', learned: 'Learned', unlearned: 'Not learned yet' };
const sortLabels: Record<Sort, string> = { library: 'Library order', az: 'Name, A to Z', added: 'Recently added', viewed: 'Recently viewed' };

export function useFilteredTechniques(items: Technique[], opts: { status: Status; sort: Sort; text: string; keepOrder?: boolean }) {
  const favorites = useUserData((d) => d.favorites);
  const learned = useUserData((d) => d.learned);
  const recent = useUserData((d) => d.recent);
  return useMemo(() => {
    let out = items;
    if (opts.text.trim()) {
      const ranked = search(opts.text, 200).map((r) => r.technique.id);
      const set = new Set(items.map((t) => t.id));
      out = ranked.filter((id) => set.has(id)).map((id) => items.find((t) => t.id === id)!);
    }
    if (opts.status === 'favorites') out = out.filter((t) => favorites.includes(t.id));
    if (opts.status === 'learned') out = out.filter((t) => learned.includes(t.id));
    if (opts.status === 'unlearned') out = out.filter((t) => !learned.includes(t.id));
    if (opts.sort === 'az') out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    if (opts.sort === 'added') out = [...out].sort((a, b) => b.added.localeCompare(a.added));
    if (opts.sort === 'viewed') {
      const at = Object.fromEntries(recent.map((r) => [r.id, r.at]));
      out = [...out].sort((a, b) => (at[b.id] ?? 0) - (at[a.id] ?? 0));
    }
    return out;
  }, [items, opts.status, opts.sort, opts.text, favorites, learned, recent]);
}

function Select<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: Record<T, string>; label: string }) {
  return (
    <label className="relative inline-flex h-11 items-center rounded-xl border border-line bg-plate pl-3.5 pr-9 text-[15px] transition-colors hover:border-faint focus-within:border-faint">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value as T)} className="cursor-pointer appearance-none bg-transparent pr-1 outline-none">
        {(Object.keys(options) as T[]).map((k) => (
          <option key={k} value={k} className="bg-plate">{options[k]}</option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-3 text-faint" />
    </label>
  );
}

const pick = <T extends string>(value: string | null, options: Record<T, string>, fallback: T): T =>
  value !== null && Object.hasOwn(options, value) ? (value as T) : fallback;

/** The `section` chip on Favorites and Search: 'all', 'frontend' or 'video'. */
export const sectionParam = (params: URLSearchParams) => {
  const s = params.get('section');
  return s === 'frontend' || s === 'video' ? s : 'all';
};

/** Updates search params, dropping a key when it holds its default value. */
export function useParamSetter() {
  const [params, setParams] = useSearchParams();
  // Read at call time, so a delayed write doesn't undo a change made meanwhile.
  const latest = useRef(params);
  latest.current = params;
  return (changes: Record<string, string | null>, push = false) => {
    const next = new URLSearchParams(latest.current);
    for (const [k, v] of Object.entries(changes)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    setParams(next, { replace: !push });
  };
}

/**
 * Filter text, status and sort, kept in the URL so Back returns to the same view.
 * Text is typed into local state and written to the URL after a pause.
 */
export function useFilterState(textKey = 'filter') {
  const [params] = useSearchParams();
  const set = useParamSetter();
  const status = pick(params.get('show'), statusLabels, 'all');
  const sort = pick(params.get('sort'), sortLabels, 'library');
  const urlText = params.get(textKey) ?? '';
  const [text, setText] = useState(urlText);
  useEffect(() => setText(urlText), [urlText]);
  useEffect(() => {
    const t = setTimeout(() => text !== urlText && set({ [textKey]: text }), 300);
    return () => clearTimeout(t);
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps
  return {
    status,
    setStatus: (v: Status) => set({ show: v === 'all' ? null : v }),
    sort,
    setSort: (v: Sort) => set({ sort: v === 'library' ? null : v }),
    text,
    setText,
    /** Clears text and status in one URL update. */
    clear: () => {
      setText('');
      set({ [textKey]: null, show: null });
    },
  };
}

interface BarProps {
  state: ReturnType<typeof useFilterState>;
  chips?: { id: string; label: string; count?: number }[];
  chip?: string;
  onChip?: (id: string) => void;
  hideStatus?: boolean;
  hideText?: boolean;
  placeholder?: string;
}

export function FilterBar({ state, chips, chip, onChip, hideStatus, hideText, placeholder = 'Filter by name or description' }: BarProps) {
  return (
    <div className="mb-10 space-y-4">
      {chips && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Category">
          {chips.map((c) => {
            const on = chip === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={on}
                onClick={() => onChip?.(c.id)}
                className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[15px] transition-colors ${on ? 'border-transparent bg-paper text-dusk' : 'border-line text-mute hover:border-faint hover:text-paper'}`}
              >
                {c.label}
                {c.count !== undefined && <span className={on ? 'text-dusk/55' : 'text-faint'}>{c.count}</span>}
              </button>
            );
          })}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3">
        {!hideText && (
          <label className="flex h-11 min-w-[240px] flex-1 items-center gap-2.5 rounded-xl border border-line bg-plate px-3.5 transition-colors focus-within:border-faint">
            <Search size={16} className="shrink-0 text-faint" />
            <input value={state.text} onChange={(e) => state.setText(e.target.value)} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-faint" aria-label="Filter" />
            {state.text && (
              <button onClick={() => state.setText('')} className="text-faint hover:text-paper" aria-label="Clear filter"><X size={15} /></button>
            )}
          </label>
        )}
        {!hideStatus && <Select label="Show" value={state.status} onChange={state.setStatus} options={statusLabels} />}
        <Select label="Sort" value={state.sort} onChange={state.setSort} options={sortLabels} />
      </div>
    </div>
  );
}
