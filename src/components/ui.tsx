import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, Copy, FolderPlus, Heart, Plus, CircleCheck } from 'lucide-react';
import { categoryById, sections, type Technique } from '../data';
import { actions, useUserData } from '../lib/store';

export const sectionColor = (s: Technique['section']) => (s === 'frontend' ? 'var(--color-iris)' : 'var(--color-tungsten)');

export function CategoryLabel({ t, withSection = false }: { t: Technique; withSection?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] text-mute">
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: sectionColor(t.section) }} />
      {withSection && <>{sections[t.section].short} / </>}
      {categoryById[t.category].name}
    </span>
  );
}

export function FavoriteButton({ id, size = 'md' }: { id: string; size?: 'md' | 'lg' }) {
  const on = useUserData((d) => d.favorites.includes(id));
  const [pop, setPop] = useState(false);
  const toggle = () => {
    actions.toggleFavorite(id);
    if (!on) {
      setPop(true);
      setTimeout(() => setPop(false), 320);
    }
  };
  if (size === 'lg')
    return (
      <button
        onClick={toggle}
        aria-pressed={on}
        className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${on ? 'border-rose/40 bg-rose/10 text-rose' : 'border-line text-paper hover:bg-raised'}`}
      >
        <Heart size={16} fill={on ? 'currentColor' : 'none'} className={pop ? 'scale-125 transition-transform' : 'transition-transform'} />
        {on ? 'Saved to favorites' : 'Add to favorites'}
      </button>
    );
  return (
    <button
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'Remove from favorites' : 'Add to favorites'}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${on ? 'text-rose' : 'text-faint hover:bg-raised hover:text-paper'}`}
    >
      <Heart size={17} fill={on ? 'currentColor' : 'none'} className={`transition-transform duration-300 ${pop ? 'scale-[1.3]' : 'scale-100'}`} />
    </button>
  );
}

export function LearnedButton({ id }: { id: string }) {
  const on = useUserData((d) => d.learned.includes(id));
  return (
    <button
      onClick={() => actions.toggleLearned(id)}
      aria-pressed={on}
      className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${on ? 'border-sage/40 bg-sage/10 text-sage' : 'border-line text-paper hover:bg-raised'}`}
    >
      <CircleCheck size={16} />
      {on ? 'Learned' : 'Mark as learned'}
    </button>
  );
}

export function CopyButton({ text, label = 'Copy prompt' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  };
  return (
    <button onClick={copy} className="inline-flex h-9 items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-sm font-semibold text-dusk transition-[filter,transform] hover:brightness-110 active:scale-[.97]">
      {done ? <Check size={15} strokeWidth={2.5} /> : <Copy size={15} />}
      {done ? 'Copied' : label}
    </button>
  );
}

function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && close();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);
  return ref;
}

export function CollectionPicker({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const collections = useUserData((d) => d.collections);
  const ref = useDismiss(open, () => setOpen(false));
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) setTimeout(() => field.current?.focus(), 60);
  }, [open]);
  const count = collections.filter((c) => c.ids.includes(id)).length;
  const create = () => {
    if (!name.trim()) return;
    actions.createCollection(name, id);
    setName('');
  };
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${count ? 'border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)]' : 'border-line text-paper hover:bg-raised'}`}
      >
        <FolderPlus size={16} />
        {count ? `In ${count} collection${count > 1 ? 's' : ''}` : 'Add to collection'}
      </button>
      <div
        className={`absolute left-0 top-12 z-40 w-72 origin-top-left rounded-2xl border border-line bg-plate p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,.8)] transition-[opacity,scale] duration-150 ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'}`}
      >
        {collections.length > 0 && (
          <div className="max-h-56 overflow-y-auto pb-1">
            {collections.map((c) => {
              const inIt = c.ids.includes(id);
              return (
                <button key={c.id} onClick={() => actions.toggleInCollection(c.id, id)} className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm hover:bg-raised">
                  <span className={`flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border ${inIt ? 'border-[var(--accent)] bg-[var(--accent)] text-dusk' : 'border-line'}`}>{inIt && <Check size={12} strokeWidth={3} />}</span>
                  <span className="flex-1 truncate">{c.name}</span>
                  <span className="text-xs text-faint">{c.ids.length}</span>
                </button>
              );
            })}
          </div>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            create();
          }}
          className={`flex items-center gap-2 p-1 ${collections.length ? 'border-t border-line pt-2' : ''}`}
        >
          <input ref={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="New collection name" className="h-9 min-w-0 flex-1 rounded-lg bg-dusk px-3 text-sm outline-none ring-1 ring-line placeholder:text-faint focus:ring-[var(--accent)]" />
          <button type="submit" disabled={!name.trim()} className="flex h-9 w-9 items-center justify-center rounded-lg bg-raised text-paper disabled:opacity-40" aria-label="Create collection">
            <Plus size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}

export function EmptyState({ icon, title, children, action }: { icon: ReactNode; title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-3xl border border-dashed border-line px-8 py-12">
      <div className="text-faint">{icon}</div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="max-w-md text-mute">{children}</p>
      {action}
    </div>
  );
}

export function PageHeader({ title, children, aside }: { title: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <header className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="display text-[clamp(44px,6vw,76px)] font-extrabold">{title}</h1>
        {children && <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-mute">{children}</p>}
      </div>
      {aside}
    </header>
  );
}
