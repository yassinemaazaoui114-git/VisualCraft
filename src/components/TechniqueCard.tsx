import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import type { Technique } from '../data';
import { Stage } from '../demos/Stage';
import { useUserData } from '../lib/store';
import { CategoryLabel, FavoriteButton } from './ui';

export function TechniqueCard({ t, showSection = false, showAliases = false }: { t: Technique; showSection?: boolean; showAliases?: boolean }) {
  const aka = showAliases && t.aliases?.length ? t.aliases.slice(0, 2).join(', ') : '';
  const learned = useUserData((d) => d.learned.includes(t.id));
  return (
    <article className="group">
      <Link to={`/t/${t.id}`} className="block overflow-hidden rounded-2xl ring-1 ring-white/[.06] transition-[box-shadow] duration-300 group-hover:ring-white/[.16]" aria-label={`Open ${t.name}`}>
        <Stage id={t.id} />
      </Link>
      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link to={`/t/${t.id}`} className="flex items-center gap-2">
            <h3 className="truncate text-[19px] font-semibold leading-tight">{t.name}</h3>
            {learned && (
              <span title="Learned" className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
                <Check size={11} strokeWidth={3} />
              </span>
            )}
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

export function TechniqueGrid({ items, showSection = false, showAliases = false }: { items: Technique[]; showSection?: boolean; showAliases?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((t) => (
        <TechniqueCard key={t.id} t={t} showSection={showSection} showAliases={showAliases} />
      ))}
    </div>
  );
}
