import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom';
import { Clapperboard, Heart, House, Library, Menu, PanelLeftClose, PanelLeftOpen, PanelsTopLeft, Search, X } from 'lucide-react';
import { categoriesFor, techniqueById, techniques, techniquesIn, type SectionId } from '../data';
import { MOD_KEY, useModal } from '../lib/modal';
import { actions, useUserData } from '../lib/store';
import { useSearch } from './SearchPalette';
import { buttonClass, HUB_NAME } from './ui';

/** Desktop sidebar widths. The rail fits one icon centred in the link padding. */
export const SIDEBAR_W = 272;
export const RAIL_W = 74;

/** Hides text while the sidebar is collapsed; the overflow clip does the rest. */
const fade = (collapsed: boolean) => `whitespace-nowrap transition-opacity duration-200 ${collapsed ? 'opacity-0' : 'opacity-100'}`;

export function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={collapsed ? 'VisualCraft home' : undefined}>
      <span className="relative h-8 w-8 shrink-0">
        <span className="absolute left-0 top-0 h-[19px] w-[19px] rounded-[6px] bg-iris" />
        <span className="absolute bottom-0 right-0 h-[19px] w-[19px] rounded-full bg-tungsten mix-blend-screen" />
      </span>
      <span className={`display text-[25px] font-extrabold ${fade(collapsed)}`}>VisualCraft</span>
    </Link>
  );
}

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `flex h-10 items-center gap-3 rounded-xl px-3 text-[15px] transition-colors ${isActive ? 'bg-raised text-paper' : 'text-mute hover:bg-raised/60 hover:text-paper'}`;

function SectionLink({ section, icon, label, collapsed }: { section: SectionId; icon: React.ReactNode; label: string; collapsed: boolean }) {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  // A technique page counts as being in its section and category.
  const [, first, id] = pathname.split('/');
  const technique = first === 't' ? techniqueById[id] : undefined;
  const onLibrary = pathname === `/${section}`;
  const active = onLibrary || technique?.section === section;
  const current = onLibrary ? params.get('category') : technique?.category;
  return (
    <div>
      <Link to={`/${section}`} aria-current={onLibrary ? 'page' : undefined} className={linkCls({ isActive: active })} title={collapsed ? label : undefined}>
        {icon}
        <span className={`flex-1 ${fade(collapsed)}`}>{label}</span>
        <span className={`text-xs text-faint ${fade(collapsed)}`}>{techniquesIn(section).length}</span>
      </Link>
      {active && !collapsed && (
        <div className="ml-[22px] mt-1 space-y-0.5 border-l border-line pb-2 pl-3">
          {categoriesFor(section).map((c) => (
            <Link
              key={c.id}
              to={`/${section}?category=${c.id}`}
              aria-current={onLibrary && current === c.id ? 'page' : undefined}
              className={`block whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[14px] transition-colors ${current === c.id ? 'text-[var(--accent)]' : 'text-faint hover:text-paper'}`}
            >
              {c.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function NavBody({ collapsed = false }: { collapsed?: boolean }) {
  const { open } = useSearch();
  const favCount = useUserData((d) => d.favorites.length);
  const colCount = useUserData((d) => d.collections.length);
  const learned = useUserData((d) => d.learned.length);
  const pct = Math.round((learned / techniques.length) * 100);
  const tip = (label: string) => (collapsed ? label : undefined);
  return (
    <div className="flex h-full flex-col gap-6 overflow-hidden px-4 py-6">
      <div className="px-2"><Logo collapsed={collapsed} /></div>
      <button onClick={() => open()} title={tip('Search')} className="flex h-11 shrink-0 items-center gap-3 rounded-xl border border-line bg-dusk/60 px-3 text-[15px] text-faint transition-colors hover:border-faint hover:text-paper">
        <Search size={17} className="shrink-0" />
        <span className={`flex-1 text-left ${fade(collapsed)}`}>Search</span>
        <kbd className={`rounded-md border border-line px-1.5 text-[11px] ${fade(collapsed)}`}>{MOD_KEY} K</kbd>
      </button>
      <nav className="flex flex-col gap-1" aria-label="Main">
        <NavLink to="/" end className={linkCls} title={tip('Home')}>
          <House size={18} className="shrink-0" /> <span className={fade(collapsed)}>Home</span>
        </NavLink>
        <SectionLink section="frontend" icon={<PanelsTopLeft size={18} className="shrink-0 text-iris" />} label="Frontend Design" collapsed={collapsed} />
        <SectionLink section="video" icon={<Clapperboard size={18} className="shrink-0 text-tungsten" />} label="Video Editing" collapsed={collapsed} />
        <div className="my-2 h-px bg-line" />
        <NavLink to="/favorites" className={linkCls} title={tip('Favorites')}>
          <Heart size={18} className="shrink-0" /> <span className={`flex-1 ${fade(collapsed)}`}>Favorites</span>
          {favCount > 0 && <span className={`text-xs text-faint ${fade(collapsed)}`}>{favCount}</span>}
        </NavLink>
        <NavLink to="/collections" className={linkCls} title={tip(HUB_NAME)}>
          <Library size={18} className="shrink-0" /> <span className={`flex-1 ${fade(collapsed)}`}>{HUB_NAME}</span>
          {colCount > 0 && <span className={`text-xs text-faint ${fade(collapsed)}`}>{colCount}</span>}
        </NavLink>
      </nav>
      <div
        className={`mt-auto shrink-0 rounded-2xl border border-line transition-[padding] duration-300 ease-out-soft ${collapsed ? 'px-2 py-3' : 'p-4'}`}
        title={tip(`Learned ${learned} of ${techniques.length}`)}
      >
        <div className={`flex items-baseline justify-between text-sm ${fade(collapsed)}`}>
          <span className="text-mute">Learned</span>
          <span className="tabular-nums">{learned} of {techniques.length}</span>
        </div>
        <div className={`h-1.5 overflow-hidden rounded-full bg-raised transition-[margin] duration-300 ${collapsed ? 'mt-0' : 'mt-2.5'}`}>
          <div className="h-full rounded-full bg-sage transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const collapsed = useUserData((d) => d.sidebarCollapsed);
  const { pathname, search } = useLocation();
  const { open: openSearch } = useSearch();
  const drawer = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [pathname, search]);
  useModal(drawer, open, () => setOpen(false));
  // A closed drawer stays out of the tab order and the accessibility tree.
  useLayoutEffect(() => {
    drawer.current!.inert = !open;
  }, [open]);
  // The drawer only exists below lg, so widening the window closes it.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return (
    <>
      <aside
        id="desktop-sidebar"
        className="fixed inset-y-0 left-0 z-30 hidden border-r border-line bg-dusk/80 backdrop-blur-xl transition-[width] duration-300 ease-out-soft motion-reduce:transition-none lg:block"
        style={{ width: collapsed ? RAIL_W : SIDEBAR_W }}
      >
        <NavBody collapsed={collapsed} />
        <button
          onClick={actions.toggleSidebar}
          aria-expanded={!collapsed}
          aria-controls="desktop-sidebar"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="absolute -right-3.5 top-[30px] flex h-7 w-7 items-center justify-center rounded-full border border-line bg-dusk text-mute transition-colors hover:border-faint hover:text-paper"
        >
          {collapsed ? <PanelLeftOpen size={14} /> : <PanelLeftClose size={14} />}
        </button>
      </aside>
      <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-dusk/85 px-4 backdrop-blur-xl lg:hidden">
        <Logo />
        <div className="flex gap-1">
          <button onClick={() => openSearch()} className={buttonClass({ variant: 'quiet', icon: true })} aria-label="Search"><Search size={19} /></button>
          <button onClick={() => setOpen(true)} className={buttonClass({ variant: 'quiet', icon: true })} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-drawer"><Menu size={20} /></button>
        </div>
      </div>
      <div ref={drawer} id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Menu" className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} onClick={() => setOpen(false)} />
        <div className={`absolute inset-y-0 left-0 w-[290px] border-r border-line bg-dusk transition-transform duration-300 ease-out-soft ${open ? 'translate-x-0' : '-translate-x-full'}`}>
          <button onClick={() => setOpen(false)} className={`absolute right-3 top-5 ${buttonClass({ variant: 'quiet', size: 'sm', icon: true })}`} aria-label="Close menu"><X size={18} /></button>
          <NavBody />
        </div>
      </div>
    </>
  );
}
