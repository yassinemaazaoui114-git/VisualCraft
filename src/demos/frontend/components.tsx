import { useRef, useState } from 'react';
import {
  Bell, Bold, Check, ChevronDown, Folder, Heart, Home, Inbox, Italic, Link2, MoreHorizontal, PanelLeft, PanelLeftClose, PanelLeftOpen, Search, Settings, Trash2, Underline, UserPlus, FileText, Moon, Plus,
} from 'lucide-react';
import { FakeCursor, lerp, useCycle, useLoop } from '../runtime';
import { Window } from './kit';

export function Buttons() {
  const [i] = useCycle(4, 1100);
  const items = [
    { cls: 'd-btn-primary', label: 'Save changes', name: 'Primary' },
    { cls: 'd-btn-secondary', label: 'Preview', name: 'Secondary' },
    { cls: 'd-btn-ghost', label: 'Cancel', name: 'Ghost' },
    { cls: 'd-btn-icon', label: <Heart size={16} />, name: 'Icon' },
  ];
  return (
    <div className="flex h-full items-center justify-center gap-4">
      {items.map((b, k) => (
        <div key={b.name} className="flex flex-col items-center gap-3">
          <button className={`d-btn ${b.cls} ${i === k ? 'is-active' : ''}`}>{b.label}</button>
          <span className="text-[11px] text-[var(--d-mute)]">{b.name}</span>
        </div>
      ))}
    </div>
  );
}

export function Cards() {
  const [i] = useCycle(3, 1300);
  const cards = [
    { t: 'Field jacket', p: '$180', g: 'linear-gradient(135deg,#6e7fd6,#b7a1e8)' },
    { t: 'Canvas tote', p: '$45', g: 'linear-gradient(135deg,#e7a46f,#e7c98f)' },
    { t: 'Wool beanie', p: '$32', g: 'linear-gradient(135deg,#5fa597,#9fd1b8)' },
  ];
  return (
    <div className="flex h-full items-center justify-center gap-4 px-6">
      {cards.map((c, k) => (
        <div key={c.t} className={`d-card ${i === k ? 'is-active' : ''}`}>
          <div className="h-[86px] rounded-t-[12px]" style={{ background: c.g }} />
          <div className="px-3 py-2.5">
            <div className="text-[13px] font-semibold text-[var(--d-ink)]">{c.t}</div>
            <div className="mt-0.5 text-[11px] text-[var(--d-mute)]">Ships in 2 days</div>
            <div className="mt-2 text-[13px] font-semibold text-[var(--d-ink)]">{c.p}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function NavigationBars() {
  const [i, setI] = useCycle(4, 1200);
  const links = ['Work', 'Studio', 'Journal', 'Contact'];
  return (
    <Window>
      <div className="flex h-[52px] items-center gap-3 border-b border-[var(--d-line)] px-4">
        <div className="flex items-center gap-2 text-[13px] font-bold text-[var(--d-ink)]">
          <span className="h-4 w-4 rounded-[5px] bg-[var(--d-accent)]" />
          Northfold
        </div>
        <nav className="relative mx-auto flex">
          <span className="absolute top-0 h-[28px] w-[56px] rounded-full bg-[var(--d-raise)] transition-transform duration-300 ease-[cubic-bezier(.3,1.3,.5,1)]" style={{ transform: `translateX(${i * 56}px)` }} />
          {links.map((l, k) => (
            <button key={l} onClick={() => setI(k)} className={`relative z-10 h-[28px] w-[56px] text-[12px] transition-colors ${i === k ? 'text-[var(--d-ink)]' : 'text-[var(--d-mute)]'}`}>
              {l}
            </button>
          ))}
        </nav>
        <button className="shrink-0 whitespace-nowrap rounded-full bg-[var(--d-accent)] px-3 py-1.5 text-[11px] font-semibold text-[#161320]">Sign up</button>
      </div>
      <div className="space-y-2.5 p-5">
        <div className="h-5 w-48 rounded bg-[var(--d-raise)]" />
        <div className="h-3 w-72 rounded bg-[var(--d-soft)]" />
        <div className="h-3 w-60 rounded bg-[var(--d-soft)]" />
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((k) => <div key={k} className="h-16 rounded-lg bg-[var(--d-soft)]" />)}
        </div>
      </div>
    </Window>
  );
}

export function Sidebars() {
  const [i, setI] = useCycle(2, 2000);
  const open = i === 0;
  const items = [
    { icon: Home, l: 'Home' },
    { icon: Inbox, l: 'Inbox' },
    { icon: Folder, l: 'Projects' },
    { icon: Bell, l: 'Updates' },
    { icon: Settings, l: 'Settings' },
  ];
  return (
    <Window>
      <div className="flex h-full">
        <aside className="flex shrink-0 flex-col gap-1 border-r border-[var(--d-line)] p-2.5 transition-[width] duration-300 ease-[cubic-bezier(.32,.72,0,1)]" style={{ width: open ? 168 : 52 }}>
          <button onClick={() => setI(open ? 1 : 0)} className="mb-2 flex h-8 w-8 items-center justify-center rounded-md text-[var(--d-mute)] hover:bg-[var(--d-raise)]">
            <PanelLeft size={16} />
          </button>
          {items.map(({ icon: Icon, l }, k) => (
            <div key={l} className={`flex h-8 items-center gap-2.5 overflow-hidden rounded-md px-2 text-[12px] ${k === 0 ? 'bg-[var(--d-raise)] text-[var(--d-ink)]' : 'text-[var(--d-mute)]'}`}>
              <Icon size={16} className="shrink-0" />
              <span className="whitespace-nowrap transition-opacity duration-150" style={{ opacity: open ? 1 : 0, transitionDelay: open ? '150ms' : '0ms' }}>{l}</span>
            </div>
          ))}
        </aside>
        <div className="flex-1 space-y-2.5 p-4">
          <div className="h-5 w-32 rounded bg-[var(--d-raise)]" />
          <div className="grid grid-cols-2 gap-2.5">
            {[0, 1, 2, 3].map((k) => <div key={k} className="h-[72px] rounded-lg bg-[var(--d-soft)]" />)}
          </div>
        </div>
      </div>
    </Window>
  );
}

const RAIL = { open: 150, closed: 52 };
const railItems = [
  { icon: Home, l: 'Home' },
  { icon: Inbox, l: 'Inbox' },
  { icon: Folder, l: 'Projects' },
  { icon: Bell, l: 'Updates' },
  { icon: Settings, l: 'Settings' },
];
// Canvas positions of the toggle and of the rail icons, for the scripted cursor.
const railToggle = { x: 53, y: 65 };
const railIcon = (k: number) => ({ x: 53, y: 101 + k * 36 });
const smooth = (x: number) => x * x * (3 - 2 * x);
const clamp = (a: number, b: number, x: number) => Math.max(a, Math.min(b, x));

/** Scripted loop: collapse, hover an icon for its tooltip, expand again. */
function railScript(t: number) {
  const p = t % 7.5;
  const go = (from: { x: number; y: number }, to: { x: number; y: number }, a: number, b: number) => {
    const e = smooth(clamp(0, 1, (p - a) / (b - a)));
    return { x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e) };
  };
  const rest = { x: 250, y: 190 };
  const cursor =
    p < 1.4 ? go(rest, railToggle, 0.4, 1.3)
    : p < 4.4 ? go(railToggle, railIcon(2), 1.9, 2.6)
    : p < 5.6 ? go(railIcon(2), railToggle, 4.4, 5.2)
    : go(railToggle, rest, 6.1, 7);
  const collapsed = p >= 1.45 && p < 5.45;
  return { cursor, collapsed, pressed: (p > 1.35 && p < 1.5) || (p > 5.35 && p < 5.5), hover: p > 2.9 && p < 4.3 ? 2 : -1 };
}

export function CollapsibleSidebar() {
  const [frame, setFrame] = useState({ q: 0, cursor: { x: 250, y: 190 }, pressed: false, hover: -1 });
  const manual = useRef<boolean | null>(null);
  const [realHover, setRealHover] = useState(-1);
  useLoop((t, dt) => {
    const auto = railScript(t);
    const target = manual.current ?? auto.collapsed;
    setFrame((f) => ({
      // Linear progress toward the target over 0.32s of demo time; eased when drawn.
      q: clamp(0, 1, f.q + (target ? 1 : -1) * (dt / 0.32)),
      cursor: auto.cursor,
      pressed: auto.pressed,
      hover: auto.hover,
    }));
  });
  const e = smooth(frame.q);
  const width = Math.round(lerp(RAIL.open, RAIL.closed, e));
  // Labels finish fading in the first 40% of the move, so text never squashes.
  const label = 1 - clamp(0, 1, frame.q / 0.4);
  const isReal = manual.current !== null;
  const hover = isReal ? realHover : frame.hover;
  const collapsed = frame.q > 0.95;
  const toggle = () => (manual.current = !(manual.current ?? frame.q >= 0.5));
  return (
    <div className="relative h-full" onPointerEnter={() => manual.current === null && (manual.current = frame.q >= 0.5)}>
      <Window>
        <div className="flex h-full">
          <aside className="relative shrink-0 border-r border-[var(--d-line)] bg-[var(--d-panel)] p-2" style={{ width }}>
            <button onClick={toggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} className="mb-1 flex h-8 w-full items-center gap-2.5 overflow-hidden rounded-md px-2.5 text-[var(--d-mute)] hover:bg-[var(--d-raise)]">
              {collapsed ? <PanelLeftOpen size={16} className="shrink-0" /> : <PanelLeftClose size={16} className="shrink-0" />}
            </button>
            <div className="space-y-1">
              {railItems.map(({ icon: Icon, l }, k) => (
                <div
                  key={l}
                  onPointerEnter={() => setRealHover(k)}
                  onPointerLeave={() => setRealHover(-1)}
                  className={`relative flex h-8 items-center gap-2.5 rounded-md px-2.5 text-[12px] ${k === 0 ? 'bg-[var(--d-raise)] text-[var(--d-ink)]' : 'text-[var(--d-mute)]'}`}
                >
                  <Icon size={16} className="shrink-0" />
                  <span className="overflow-hidden whitespace-nowrap" style={{ opacity: label }}>{l}</span>
                  {collapsed && hover === k && (
                    <span className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 z-20 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#f3efe8] px-2 py-1 text-[11px] font-medium text-[#1c1922]">
                      {l}
                      <span className="absolute right-full top-1/2 -translate-y-1/2 border-y-[5px] border-r-[5px] border-y-transparent border-r-[#f3efe8]" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </aside>
          <div className="min-w-0 flex-1 space-y-2.5 p-4">
            <div className="h-5 w-32 rounded bg-[var(--d-raise)]" />
            <div className="grid grid-cols-3 gap-2.5">
              {[0, 1, 2, 3, 4, 5].map((k) => <div key={k} className="h-[52px] rounded-lg bg-[var(--d-soft)]" />)}
            </div>
          </div>
        </div>
      </Window>
      <span className="absolute bottom-[26px] right-[36px] rounded-full border border-[var(--d-line)] bg-[var(--d-panel)] px-2.5 py-0.5 text-[10px] tabular-nums text-[var(--d-mute)]">
        sidebar {width}px, content {426 - width}px
      </span>
      <FakeCursor x={frame.cursor.x} y={frame.cursor.y} pressed={frame.pressed} visible={!isReal} />
    </div>
  );
}

function PageSkeleton({ blurred = false, dim = false }: { blurred?: boolean; dim?: boolean }) {
  return (
    <div className="absolute inset-0 space-y-3 p-5 transition-[filter,opacity] duration-300" style={{ filter: blurred ? 'blur(4px)' : 'none', opacity: dim ? 0.8 : 1 }}>
      <div className="h-5 w-40 rounded bg-[var(--d-raise)]" />
      <div className="h-3 w-64 rounded bg-[var(--d-soft)]" />
      <div className="grid grid-cols-3 gap-3 pt-2">
        {[0, 1, 2, 3, 4, 5].map((k) => <div key={k} className="h-[58px] rounded-lg bg-[var(--d-soft)]" />)}
      </div>
    </div>
  );
}

export function Modals() {
  const [i, setI] = useCycle(2, 2000);
  const open = i === 1;
  return (
    <Window>
      <div className="relative h-full">
        <PageSkeleton />
        <button onClick={() => setI(1)} className="absolute right-4 top-4 rounded-md bg-[var(--d-accent)] px-3 py-1.5 text-[11px] font-semibold text-[#161320]">Edit profile</button>
        <div className={`absolute inset-0 bg-black/55 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={() => setI(0)} />
        <div className={`absolute left-1/2 top-1/2 w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] p-4 shadow-2xl transition-[opacity,scale] duration-200 ease-out ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-[.96] opacity-0'}`}>
          <div className="text-[14px] font-semibold text-[var(--d-ink)]">Edit profile</div>
          <div className="mt-3 space-y-2">
            <div className="h-8 rounded-md border border-[var(--d-line)] bg-[var(--d-bg)] px-2.5 text-[11px] leading-8 text-[var(--d-mute)]">Ada Lovelace</div>
            <div className="h-8 rounded-md border border-[var(--d-line)] bg-[var(--d-bg)] px-2.5 text-[11px] leading-8 text-[var(--d-mute)]">ada@analytical.co</div>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button onClick={() => setI(0)} className="rounded-md px-3 py-1.5 text-[11px] text-[var(--d-mute)]">Cancel</button>
            <button onClick={() => setI(0)} className="rounded-md bg-[var(--d-accent)] px-3 py-1.5 text-[11px] font-semibold text-[#161320]">Save</button>
          </div>
        </div>
      </div>
    </Window>
  );
}

export function Dialogs() {
  const [i, setI] = useCycle(2, 2000);
  const open = i === 1;
  return (
    <Window>
      <div className="relative h-full">
        <PageSkeleton />
        <div className={`absolute inset-0 bg-black/55 transition-opacity duration-150 ${open ? 'opacity-100' : 'opacity-0'}`} />
        <div role="alertdialog" className={`absolute left-1/2 top-1/2 w-[236px] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] p-4 shadow-2xl transition-[opacity,scale] duration-150 ease-out ${open ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f08a8a]/15 text-[#f08a8a]"><Trash2 size={15} /></div>
          <div className="mt-3 text-[14px] font-semibold text-[var(--d-ink)]">Delete project?</div>
          <p className="mt-1 text-[11px] leading-[1.45] text-[var(--d-mute)]">“Spring campaign” and its 24 files will be removed for everyone.</p>
          <div className="mt-4 flex justify-end gap-2">
            <button onClick={() => setI(0)} className="rounded-md border border-[var(--d-line)] px-3 py-1.5 text-[11px] text-[var(--d-ink)] outline outline-2 outline-offset-2 outline-[var(--d-accent)]">Cancel</button>
            <button onClick={() => setI(0)} className="rounded-md bg-[#e06c6c] px-3 py-1.5 text-[11px] font-semibold text-white">Delete project</button>
          </div>
        </div>
      </div>
    </Window>
  );
}

export function Accordions() {
  const [i, setI] = useCycle(3, 1600);
  const items = [
    { q: 'Can I change plans later?', a: 'Yes. Switch at any time and we prorate the difference on your next invoice.' },
    { q: 'Do you offer refunds?', a: 'Within 30 days of purchase, no questions asked.' },
    { q: 'Is my data exportable?', a: 'Export everything as CSV or JSON from Settings.' },
  ];
  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-[340px] divide-y divide-[var(--d-line)] rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)]">
        {items.map((it, k) => (
          <div key={it.q}>
            <button onClick={() => setI(k)} className="flex w-full items-center justify-between px-4 py-3 text-left text-[12.5px] font-medium text-[var(--d-ink)]">
              {it.q}
              <ChevronDown size={15} className="text-[var(--d-mute)] transition-transform duration-300" style={{ transform: i === k ? 'rotate(180deg)' : 'none' }} />
            </button>
            <div className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.32,.72,0,1)]" style={{ gridTemplateRows: i === k ? '1fr' : '0fr' }}>
              <div className="overflow-hidden">
                <p className="px-4 pb-3 text-[11.5px] leading-[1.5] text-[var(--d-mute)]">{it.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Dropdowns() {
  const [step] = useCycle(6, 650);
  const open = step >= 1 && step <= 4;
  const hi = step - 2;
  const items = [
    { icon: FileText, l: 'Duplicate' },
    { icon: Link2, l: 'Copy link' },
    { icon: Trash2, l: 'Delete' },
  ];
  return (
    <div className="flex h-full justify-center pt-[54px]">
      <div className="relative">
        <button className={`flex items-center gap-1.5 rounded-lg border border-[var(--d-line)] bg-[var(--d-panel)] px-3 py-2 text-[12px] text-[var(--d-ink)] ${open ? 'ring-2 ring-[var(--d-accent)]/50' : ''}`}>
          <MoreHorizontal size={15} /> Options <ChevronDown size={14} className="text-[var(--d-mute)]" />
        </button>
        <div className={`absolute left-0 top-[44px] w-[170px] origin-top rounded-lg border border-[var(--d-line)] bg-[var(--d-panel)] p-1 shadow-2xl transition-[opacity,scale] duration-150 ease-out ${open ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
          {items.map(({ icon: Icon, l }, k) => (
            <div key={l} className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[12px] ${hi === k ? 'bg-[var(--d-raise)] text-[var(--d-ink)]' : 'text-[var(--d-mute)]'} ${l === 'Delete' ? 'text-[#f08a8a]' : ''}`}>
              <Icon size={14} /> {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Tooltips() {
  const [i] = useCycle(4, 1000);
  const tools = [
    { icon: Bold, l: 'Bold', k: 'Ctrl B' },
    { icon: Italic, l: 'Italic', k: 'Ctrl I' },
    { icon: Underline, l: 'Underline', k: 'Ctrl U' },
    { icon: Link2, l: 'Add link', k: 'Ctrl K' },
  ];
  return (
    <div className="flex h-full items-center justify-center pt-8">
      <div className="flex gap-1 rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] p-1.5">
        {tools.map(({ icon: Icon, l, k }, n) => (
          <div key={l} className="group relative">
            <button className={`flex h-10 w-10 items-center justify-center rounded-lg text-[var(--d-mute)] ${i === n ? 'bg-[var(--d-raise)] text-[var(--d-ink)]' : ''}`}><Icon size={17} /></button>
            <div className={`pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#f3efe8] px-2 py-1 text-[11px] font-medium text-[#1c1922] transition-[opacity,translate] duration-150 group-hover:opacity-100 ${i === n ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'}`}>
              {l} <span className="ml-1 text-[#1c1922]/50">{k}</span>
              <span className="absolute left-1/2 top-full -translate-x-1/2 border-x-[5px] border-t-[5px] border-x-transparent border-t-[#f3efe8]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Tabs() {
  const [i, setI] = useCycle(3, 1500);
  const tabs = ['Overview', 'Specs', 'Reviews'];
  const bodies = [
    ['A light shell built for long walks.', 'w-56', 'w-44'],
    ['Weight 340 g, recycled nylon, 3 pockets.', 'w-48', 'w-60'],
    ['4.8 average from 1,204 reviews.', 'w-52', 'w-36'],
  ];
  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-[340px] rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)]">
        <div className="relative flex border-b border-[var(--d-line)] px-2">
          {tabs.map((t, k) => (
            <button key={t} onClick={() => setI(k)} className={`h-11 w-[90px] text-[12.5px] transition-colors ${i === k ? 'text-[var(--d-ink)]' : 'text-[var(--d-mute)]'}`}>{t}</button>
          ))}
          <span className="absolute bottom-[-1px] left-2 h-[2px] w-[90px] rounded-full bg-[var(--d-accent)] transition-transform duration-300 ease-[cubic-bezier(.3,1.25,.5,1)]" style={{ transform: `translateX(${i * 90}px)` }} />
        </div>
        <div key={i} className="d-fade-in space-y-2 p-4">
          <p className="text-[12px] text-[var(--d-ink)]">{bodies[i][0]}</p>
          <div className={`h-2.5 rounded bg-[var(--d-soft)] ${bodies[i][1]}`} />
          <div className={`h-2.5 rounded bg-[var(--d-soft)] ${bodies[i][2]}`} />
        </div>
      </div>
    </div>
  );
}

export function Carousels() {
  const [i, setI] = useCycle(4, 1700);
  const slides = [
    { t: 'Coastline', g: 'linear-gradient(160deg,#2f6f8f,#8fc3e6)' },
    { t: 'Desert', g: 'linear-gradient(160deg,#c57a4d,#f0c48a)' },
    { t: 'Forest', g: 'linear-gradient(160deg,#2f5a45,#8fbf9a)' },
    { t: 'Glacier', g: 'linear-gradient(160deg,#5c6fa8,#c6d3f2)' },
  ];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="relative h-[180px] w-[320px] overflow-hidden rounded-xl">
        <div className="flex h-full transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)]" style={{ transform: `translateX(${-i * 100}%)` }}>
          {slides.map((s) => (
            <div key={s.t} className="relative h-full w-full shrink-0" style={{ background: s.g }}>
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40" />
              <span className="absolute bottom-3 left-4 text-[15px] font-semibold text-white">{s.t}</span>
            </div>
          ))}
        </div>
        <button onClick={() => setI((i + 3) % 4)} className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white"><ChevronDown size={14} className="rotate-90" /></button>
        <button onClick={() => setI((i + 1) % 4)} className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white"><ChevronDown size={14} className="-rotate-90" /></button>
      </div>
      <div className="flex gap-1.5">
        {slides.map((s, k) => (
          <button key={s.t} onClick={() => setI(k)} className="h-1.5 rounded-full bg-[var(--d-ink)] transition-all duration-300" style={{ width: i === k ? 18 : 6, opacity: i === k ? 0.9 : 0.3 }} />
        ))}
      </div>
    </div>
  );
}

export function Sliders() {
  const [value, setValue] = useState(30);
  const [dragging, setDragging] = useState(false);
  const touched = useRef(false);
  const track = useRef<HTMLDivElement>(null);
  useLoop((t) => {
    if (!touched.current) setValue(50 + Math.sin(t * 1.1) * 38);
  });
  const fromEvent = (e: React.PointerEvent) => {
    const el = track.current!;
    const r = el.getBoundingClientRect();
    setValue(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };
  const v = Math.round(value);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="flex w-[300px] items-center justify-between text-[12px] text-[var(--d-mute)]">
        <span>Volume</span>
        <span className="tabular-nums text-[var(--d-ink)]">{v}%</span>
      </div>
      <div
        ref={track}
        className="relative h-6 w-[300px] cursor-pointer touch-none"
        onPointerDown={(e) => { touched.current = true; setDragging(true); e.currentTarget.setPointerCapture(e.pointerId); fromEvent(e); }}
        onPointerMove={(e) => dragging && fromEvent(e)}
        onPointerUp={() => setDragging(false)}
      >
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-[var(--d-raise)]" />
        <div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[var(--d-accent)]" style={{ width: `${value}%` }} />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${value}%` }}>
          <div className="absolute bottom-[22px] left-1/2 -translate-x-1/2 rounded bg-[#f3efe8] px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-[#1c1922]">{v}</div>
          <div className={`h-[18px] w-[18px] rounded-full border-2 border-[var(--d-accent)] bg-white shadow-md transition-transform duration-150 ${dragging ? 'scale-125' : ''}`} />
        </div>
      </div>
      <p className="text-[11px] text-[var(--d-faint)]">Drag the handle</p>
    </div>
  );
}

const typed = (text: string, t: number, start: number, cps = 14) => text.slice(0, Math.max(0, Math.floor((t - start) * cps)));

export function Forms() {
  const [t, setT] = useState(0);
  useLoop((time) => setT(time % 6.5));
  const name = typed('Ada Lovelace', t, 0.4);
  const email = typed('ada@analytical.co', t, 2);
  const focus = t < 1.8 ? 0 : t < 3.6 ? 1 : -1;
  const valid = (k: number) => (k === 0 ? t > 1.8 : t > 3.6);
  const fields = [
    { label: 'Full name', value: name },
    { label: 'Email address', value: email },
  ];
  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-[300px] space-y-3 rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] p-5">
        <div className="text-[14px] font-semibold text-[var(--d-ink)]">Create your account</div>
        {fields.map((f, k) => {
          const floated = focus === k || f.value.length > 0;
          return (
            <div key={f.label} className={`relative h-[46px] rounded-lg border bg-[var(--d-bg)] transition-colors duration-200 ${focus === k ? 'border-[var(--d-accent)]' : 'border-[var(--d-line)]'}`}>
              <span className={`absolute left-3 transition-all duration-200 ${floated ? 'top-1.5 text-[9.5px] text-[var(--d-accent)]' : 'top-[14px] text-[12px] text-[var(--d-mute)]'}`} style={{ color: floated && focus !== k ? 'var(--d-mute)' : undefined }}>{f.label}</span>
              <span className="absolute bottom-[7px] left-3 text-[12px] text-[var(--d-ink)]">
                {f.value}
                {focus === k && <span className="d-caret ml-px inline-block h-3 w-px bg-[var(--d-ink)] align-middle" />}
              </span>
              <span className={`absolute right-3 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-[#7fcf9f] text-[#10261a] transition-[opacity,scale] duration-200 ${valid(k) ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}><Check size={11} strokeWidth={3} /></span>
            </div>
          );
        })}
        <button className="h-9 w-full rounded-lg bg-[var(--d-accent)] text-[12px] font-semibold text-[#161320]" onClick={() => setT(0)}>Create account</button>
      </div>
    </div>
  );
}

const commands = [
  { icon: UserPlus, l: 'Invite teammates', k: 'I' },
  { icon: FileText, l: 'Invoice settings', k: '' },
  { icon: Plus, l: 'New project', k: 'N' },
  { icon: Settings, l: 'Open settings', k: ',' },
  { icon: Moon, l: 'Toggle dark mode', k: 'D' },
];

export function CommandPalettes() {
  const [t, setT] = useState(0);
  useLoop((time) => setT(time % 5.5));
  const query = typed('inv', t, 0.8, 5);
  const list = commands.filter((c) => c.l.toLowerCase().includes(query));
  const hi = t > 3 ? Math.min(1, list.length - 1) : 0;
  return (
    <div className="flex h-full items-start justify-center pt-[34px]">
      <div className="w-[340px] overflow-hidden rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-[var(--d-line)] px-3.5 py-3">
          <Search size={15} className="text-[var(--d-mute)]" />
          <span className="text-[13px] text-[var(--d-ink)]">
            {query || <span className="text-[var(--d-faint)]">Type a command or search…</span>}
            <span className="d-caret ml-px inline-block h-3.5 w-px bg-[var(--d-ink)] align-middle" />
          </span>
          <span className="ml-auto rounded border border-[var(--d-line)] px-1.5 text-[10px] text-[var(--d-mute)]">Esc</span>
        </div>
        <div className="p-1.5">
          {list.map(({ icon: Icon, l, k }, n) => (
            <div key={l} className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[12px] transition-colors duration-100 ${hi === n ? 'bg-[var(--d-raise)] text-[var(--d-ink)]' : 'text-[var(--d-mute)]'}`}>
              <Icon size={14} /> {l}
              {k && <span className="ml-auto text-[10px] text-[var(--d-faint)]">Ctrl {k}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
