import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Technique } from '../data';
import { Stage } from '../demos/Stage';
import { useUserData } from '../lib/store';
import { CategoryLabel, FavoriteButton, LearnedMark } from './ui';

type ShowSection = boolean | ((t: Technique) => boolean);

export function TechniqueCard({ t, showSection = false, showAliases = false, overlay }: { t: Technique; showSection?: boolean; showAliases?: boolean; overlay?: ReactNode }) {
  const aka = showAliases && t.aliases?.length ? t.aliases.slice(0, 2).join(', ') : '';
  const learned = useUserData((d) => d.learned.includes(t.id));
  return (
    <article className="group relative">
      <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/[.06] transition-[box-shadow] duration-300 group-hover:ring-white/[.16]">
        <Stage id={t.id} />
        {/* The title link below is the card's one tab stop; this one is a mouse shortcut over the plate, beside the demo rather than around it. */}
        <Link to={`/t/${t.id}`} tabIndex={-1} aria-hidden className="absolute inset-0" />
      </div>
      {overlay && <div className="absolute right-3 top-3 z-10">{overlay}</div>}
      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link to={`/t/${t.id}`} className="flex items-center gap-2">
            <h3 className="truncate text-[19px] font-semibold leading-tight">{t.name}</h3>
            {learned && <LearnedMark />}
          </Link>
          <div className="mt-1">
            <CategoryLabel t={t} withSection={showSection} />
          </div>
        </div>
        <FavoriteButton id={t.id} />
      </div>
      <p className="mt-2 line-clamp-2 text-[14.5px] leading-snug text-mute">{aka ? <span className="text-paper">Also called {aka}. </span> : null}{t.summary}</p>
    </article>
  );
}

/** The one card grid: 1, 2 or 3 columns. */
export function TechniqueGrid({ items, showSection = false, showAliases = false, overlay }: { items: Technique[]; showSection?: ShowSection; showAliases?: boolean; overlay?: (t: Technique) => ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((t) => (
        <TechniqueCard key={t.id} t={t} showSection={typeof showSection === 'function' ? showSection(t) : showSection} showAliases={showAliases} overlay={overlay?.(t)} />
      ))}
    </div>
  );
}

/**
 * The one compact listing: a small plate, then name, category and one line of detail.
 * Used wherever techniques are listed in a column instead of a grid.
 */
export function TechniqueRow({ t, detail, meta }: { t: Technique; detail?: ReactNode; meta?: ReactNode }) {
  const learned = useUserData((d) => d.learned.includes(t.id));
  return (
    <li className="group relative flex items-center gap-4 py-3.5">
      <div className="w-[120px] shrink-0 overflow-hidden rounded-xl ring-1 ring-white/[.06]"><Stage id={t.id} /></div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <Link to={`/t/${t.id}`} className="stretched truncate text-[17px] font-semibold transition-colors group-hover:text-[var(--accent)]">{t.name}</Link>
          {learned && <LearnedMark />}
        </div>
        <CategoryLabel t={t} withSection />
        {detail && <div className="mt-1 line-clamp-2 text-sm text-mute">{detail}</div>}
      </div>
      {meta && <span className="hidden shrink-0 text-sm text-faint sm:block">{meta}</span>}
    </li>
  );
}

export function TechniqueList({ children }: { children: ReactNode }) {
  return <ul className="divide-y divide-line border-y border-line">{children}</ul>;
}
