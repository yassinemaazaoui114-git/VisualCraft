import { useEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, FolderPlus, Heart, Plus, CircleCheck } from 'lucide-react';
import { categoryById, sections, type Technique } from '../data';
import { actions, useUserData } from '../lib/store';

/** The personal hub's name everywhere it appears: sidebar, page title and breadcrumbs. */
export const HUB_NAME = 'Your Library';

export const sectionColor = (s: Technique['section']) => (s === 'frontend' ? 'var(--color-iris)' : 'var(--color-tungsten)');

/**
 * Buttons. Every button and button-styled link is a pill built from this.
 * primary: the one main action in a group. accent: the section's key action (copy prompt).
 * secondary: everything else. selected: a toggled-on secondary, colored by `toneColor`.
 * danger: a confirmed destructive action. quiet: icon-only or low emphasis.
 * overlay: sits on top of a demo plate.
 */
export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'selected' | 'danger' | 'quiet' | 'overlay';
export type ButtonSize = 'sm' | 'md' | 'lg';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-paper font-semibold text-dusk hover:brightness-95',
  accent: 'bg-[var(--accent)] font-semibold text-dusk hover:brightness-110',
  secondary: 'border border-line font-medium text-[var(--tone,var(--color-paper))] hover:bg-raised',
  selected: 'border border-[color-mix(in_srgb,var(--tone)_40%,transparent)] bg-[color-mix(in_srgb,var(--tone)_10%,transparent)] font-medium text-[var(--tone)]',
  danger: 'bg-rose font-semibold text-dusk hover:brightness-110',
  quiet: 'text-[var(--tone,var(--color-mute))] hover:bg-raised hover:text-[var(--tone,var(--color-paper))]',
  overlay: 'bg-black/60 text-paper backdrop-blur hover:bg-black/80',
};
const sizes: Record<ButtonSize, [string, string]> = {
  sm: ['h-9 px-4 text-sm', 'h-9 w-9'],
  md: ['h-10 px-4 text-sm', 'h-10 w-10'],
  lg: ['h-12 px-5 text-[15px]', 'h-12 w-12'],
};

export function buttonClass({ variant = 'secondary', size = 'md', icon = false }: { variant?: ButtonVariant; size?: ButtonSize; icon?: boolean } = {}) {
  return `inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full transition-[background-color,border-color,color,filter,scale] active:scale-[.97] disabled:pointer-events-none disabled:opacity-40 ${sizes[size][icon ? 1 : 0]} ${variants[variant]}`;
}

/** Sets the color the `secondary`, `selected` and `quiet` variants use. */
const tone = (color: string) => ({ ['--tone' as string]: color }) as CSSProperties;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize; icon?: boolean; toneColor?: string };

export function Button({ variant, size, icon, toneColor, className = '', style, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={`${buttonClass({ variant, size, icon })} ${className}`} style={toneColor ? { ...tone(toneColor), ...style } : style} {...rest} />;
}

export function ButtonLink({ to, variant, size, children }: { to: string; variant?: ButtonVariant; size?: ButtonSize; children: ReactNode }) {
  return <Link to={to} className={buttonClass({ variant, size })}>{children}</Link>;
}

/** The small check that marks a learned technique wherever a technique is listed. */
export function LearnedMark() {
  return (
    <span title="Learned" className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
      <Check size={11} strokeWidth={3} />
      <span className="sr-only">Learned</span>
    </span>
  );
}

/** The one way back: links to the parent pages, never to the current one. */
export function Breadcrumb({ items }: { items: { to: string; label: string }[] }) {
  return (
    <nav className="mb-8 flex flex-wrap items-center gap-2 text-[15px] text-mute" aria-label="Breadcrumb">
      {items.map((c, i) => (
        <span key={c.to} className="flex items-center gap-2">
          {i > 0 && <span className="text-faint" aria-hidden>/</span>}
          <Link to={c.to} className="hover:text-paper">{c.label}</Link>
        </span>
      ))}
    </nav>
  );
}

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
      <Button onClick={toggle} aria-pressed={on} variant={on ? 'selected' : 'secondary'} toneColor={on ? 'var(--color-rose)' : undefined}>
        <Heart size={16} fill={on ? 'currentColor' : 'none'} className={pop ? 'scale-125 transition-transform' : 'transition-transform'} />
        {on ? 'Saved to favorites' : 'Add to favorites'}
      </Button>
    );
  return (
    <Button onClick={toggle} aria-pressed={on} aria-label={on ? 'Remove from favorites' : 'Add to favorites'} variant="quiet" size="sm" icon toneColor={on ? 'var(--color-rose)' : undefined}>
      <Heart size={17} fill={on ? 'currentColor' : 'none'} className={`transition-transform duration-300 ${pop ? 'scale-[1.3]' : 'scale-100'}`} />
    </Button>
  );
}

export function LearnedButton({ id }: { id: string }) {
  const on = useUserData((d) => d.learned.includes(id));
  return (
    <Button onClick={() => actions.toggleLearned(id)} aria-pressed={on} variant={on ? 'selected' : 'secondary'} toneColor={on ? 'var(--color-sage)' : undefined}>
      <CircleCheck size={16} />
      {on ? 'Learned' : 'Mark as learned'}
    </Button>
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
    <Button onClick={copy} variant="accent">
      {done ? <Check size={15} strokeWidth={2.5} /> : <Copy size={15} />}
      {done ? 'Copied' : label}
    </Button>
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
      <Button onClick={() => setOpen((o) => !o)} aria-expanded={open} variant={count ? 'selected' : 'secondary'} toneColor={count ? 'var(--accent)' : undefined}>
        <FolderPlus size={16} />
        {count ? `In ${count} collection${count > 1 ? 's' : ''}` : 'Add to collection'}
      </Button>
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
          <Button type="submit" disabled={!name.trim()} variant="primary" size="sm" icon aria-label="Create collection">
            <Plus size={16} />
          </Button>
        </form>
      </div>
    </div>
  );
}

/**
 * The one empty state. Full size when a whole page has nothing to show,
 * `compact` inside one section of a page.
 */
export function EmptyState({ icon, title, children, action, compact = false }: { icon: ReactNode; title: string; children: ReactNode; action?: ReactNode; compact?: boolean }) {
  return (
    <div className={`flex flex-col items-start rounded-3xl border border-dashed border-line ${compact ? 'gap-2 px-6 py-7' : 'gap-3 px-8 py-12'}`}>
      <div className="text-faint">{icon}</div>
      <h3 className={`font-semibold ${compact ? 'text-[17px]' : 'text-xl'}`}>{title}</h3>
      <p className="max-w-md text-mute">{children}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

/** Every page's h1. `back` renders the breadcrumb above it; `color` tints the title with a section accent. */
export function PageHeader({ title, children, aside, back, color }: { title: ReactNode; children?: ReactNode; aside?: ReactNode; back?: { to: string; label: string }[]; color?: string }) {
  return (
    <>
      {back && <Breadcrumb items={back} />}
      <header className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <h1 className="title-page" style={color ? { color } : undefined}>{title}</h1>
          {children && <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-mute">{children}</p>}
        </div>
        {aside}
      </header>
    </>
  );
}
