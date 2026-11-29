import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom';
import { Clapperboard, Heart, House, Library, Menu, PanelsTopLeft, Search, X } from 'lucide-react';
import { categoriesFor, techniques, techniquesIn, type SectionId } from '../data';
import { useUserData } from '../lib/store';
import { useSearch } from './SearchPalette';

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="relative h-8 w-8">
        <span className="absolute left-0 top-0 h-[19px] w-[19px] rounded-[6px] bg-iris" />
        <span className="absolute bottom-0 right-0 h-[19px] w-[19px] rounded-full bg-tungsten mix-blend-screen" />
      </span>
      <span className="display text-[25px] font-extrabold">VisualCraft</span>
    </Link>
  );
}

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `flex h-10 items-center gap-3 rounded-xl px-3 text-[15px] transition-colors ${isActive ? 'bg-raised text-paper' : 'text-mute hover:bg-raised/60 hover:text-paper'}`;

function SectionLink({ section, icon, label }: { section: SectionId; icon: React.ReactNode; label: string }) {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const active = pathname === `/${section}`;
  const current = params.get('category');
  return (
    <div>
      <NavLink to={`/${section}`} end className={linkCls}>
        {icon}
        <span className="flex-1">{label}</span>
        <span className="text-xs text-faint">{techniquesIn(section).length}</span>
      </NavLink>
      {active && (
        <div className="ml-[22px] mt-1 space-y-0.5 border-l border-line pb-2 pl-3">
          {categoriesFor(section).map((c) => (
            <Link
              key={c.id}
              to={`/${section}?category=${c.id}`}
              className={`block rounded-lg px-2.5 py-1.5 text-[14px] transition-colors ${current === c.id ? 'text-[var(--accent)]' : 'text-faint hover:text-paper'}`}
            >
              {c.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function NavBody() {
  const { open } = useSearch();
  const favCount = useUserData((d) => d.favorites.length);
  const colCount = useUserData((d) => d.collections.length);
  const learned = useUserData((d) => d.learned.length);
  const pct = Math.round((learned / techniques.length) * 100);
  return (
    <div className="flex h-full flex-col gap-6 px-4 py-6">
      <div className="px-2"><Logo /></div>
      <button onClick={() => open()} className="flex h-11 items-center gap-3 rounded-xl border border-line bg-dusk/60 px-3 text-[15px] text-faint transition-colors hover:border-faint hover:text-paper">
        <Search size={17} />
        <span className="flex-1 text-left">Search</span>
        <kbd className="rounded-md border border-line px-1.5 text-[11px]">Ctrl K</kbd>
      </button>
      <nav className="flex flex-col gap-1" aria-label="Main">
        <NavLink to="/" end className={linkCls}><House size={18} /> Home</NavLink>
        <SectionLink section="frontend" icon={<PanelsTopLeft size={18} className="text-iris" />} label="Frontend Design" />
        <SectionLink section="video" icon={<Clapperboard size={18} className="text-tungsten" />} label="Video Editing" />
        <div className="my-2 h-px bg-line" />
        <NavLink to="/favorites" className={linkCls}>
          <Heart size={18} /> <span className="flex-1">Favorites</span>
          {favCount > 0 && <span className="text-xs text-faint">{favCount}</span>}
        </NavLink>
        <NavLink to="/collections" className={linkCls}>
          <Library size={18} /> <span className="flex-1">My Collection</span>
          {colCount > 0 && <span className="text-xs text-faint">{colCount}</span>}
        </NavLink>
      </nav>
      <div className="mt-auto rounded-2xl border border-line p-4">
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-mute">Learned</span>
          <span className="tabular-nums">{learned} of {techniques.length}</span>
        </div>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-raised">
          <div className="h-full rounded-full bg-sage transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  const { open: openSearch } = useSearch();
  useEffect(() => setOpen(false), [pathname, search]);
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[272px] border-r border-line bg-dusk/80 backdrop-blur-xl lg:block">
        <NavBody />
      </aside>
      <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-dusk/85 px-4 backdrop-blur-xl lg:hidden">
        <Logo />
        <div className="flex gap-1">
          <button onClick={() => openSearch()} className="flex h-10 w-10 items-center justify-center rounded-xl text-mute hover:bg-raised" aria-label="Search"><Search size={19} /></button>
          <button onClick={() => setOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-xl text-mute hover:bg-raised" aria-label="Open menu"><Menu size={20} /></button>
        </div>
      </div>
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} onClick={() => setOpen(false)} />
        <div className={`absolute inset-y-0 left-0 w-[290px] border-r border-line bg-dusk transition-transform duration-300 ease-out-soft ${open ? 'translate-x-0' : '-translate-x-full'}`}>
          <button onClick={() => setOpen(false)} className="absolute right-3 top-5 flex h-9 w-9 items-center justify-center rounded-lg text-mute hover:bg-raised" aria-label="Close menu"><X size={18} /></button>
          <NavBody />
        </div>
      </div>
    </>
  );
}
