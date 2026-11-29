import { useRef } from 'react';
import { useLoop } from '../runtime';
import { Lines, Window } from './kit';

const tile = (delay: number) => ({ animationDelay: `${delay}ms` });

export function BentoGrid() {
  const tiles = [
    { c: 'col-span-2 row-span-2', g: 'linear-gradient(150deg,#6e7fd6,#a996e6)', t: 'Live sync' },
    { c: 'col-span-2', g: '#3a3547', t: 'Offline first' },
    { c: '', g: '#2f3d3a', t: 'Teams' },
    { c: '', g: '#4a3a33', t: 'API' },
    { c: 'col-span-1', g: '#33384a', t: 'Exports' },
    { c: 'col-span-3', g: 'linear-gradient(90deg,#c98a5c,#e7c08f)', t: 'Unlimited history' },
  ];
  return (
    <div className="grid h-full grid-cols-4 grid-rows-[1fr_1fr_1fr] gap-2.5 p-[22px]">
      {tiles.map((x, k) => (
        <div key={x.t} className={`d-tile relative overflow-hidden rounded-[14px] ${x.c}`} style={{ background: x.g, ...tile(k * 90) }}>
          <span className="absolute bottom-2.5 left-3 text-[11.5px] font-semibold text-white/90">{x.t}</span>
        </div>
      ))}
    </div>
  );
}

export function MasonryGrid() {
  const cols = [
    [92, 60, 110],
    [58, 120, 70],
    [110, 76, 56],
    [70, 96, 88],
  ];
  const hues = ['#6e7fd6', '#c98a5c', '#5fa597', '#a996e6', '#d9a5a0', '#7fa8c9'];
  let n = 0;
  return (
    <div className="flex h-full gap-2.5 overflow-hidden p-[22px]">
      {cols.map((col, c) => (
        <div key={c} className="flex flex-1 flex-col gap-2.5">
          {col.map((h) => {
            const k = n++;
            return <div key={k} className="d-drop shrink-0 rounded-[10px]" style={{ height: h, background: `linear-gradient(160deg, ${hues[k % 6]}, ${hues[(k + 2) % 6]}aa)`, animationDelay: `${(k % 4) * 110 + c * 60}ms` }} />;
          })}
        </div>
      ))}
    </div>
  );
}

export function SplitScreen() {
  return (
    <Window>
      <div className="flex h-full">
        <div className="d-split-left relative w-1/2 overflow-hidden" style={{ background: 'linear-gradient(170deg,#3b3f74,#c98a6c)' }}>
          <div className="absolute left-1/2 top-[38%] h-14 w-14 -translate-x-1/2 rounded-full bg-[#f6d9a8]" />
          <svg viewBox="0 0 200 100" preserveAspectRatio="none" className="absolute bottom-0 h-1/2 w-full"><path d="M0 60 L50 30 L90 55 L140 20 L200 50 L200 100 L0 100Z" fill="#2a2440" /></svg>
        </div>
        <div className="d-split-right flex w-1/2 flex-col justify-center gap-3 px-6">
          <div className="text-[18px] font-bold leading-tight text-[var(--d-ink)]">Welcome back</div>
          <Lines widths={[150, 120]} />
          <div className="mt-1 h-8 rounded-md border border-[var(--d-line)]" />
          <div className="h-8 rounded-md border border-[var(--d-line)]" />
          <div className="h-8 rounded-md bg-[var(--d-accent)]" />
        </div>
      </div>
    </Window>
  );
}

export function AsymmetricLayout() {
  return (
    <Window>
      <div className="relative h-full">
        <div className="d-asym-a absolute left-4 top-4 h-[150px] w-[230px] rounded-lg" style={{ background: 'linear-gradient(150deg,#5c6fa8,#a996e6)' }} />
        <div className="d-asym-b absolute left-[270px] top-[60px] w-[130px]">
          <div className="text-[22px] font-extrabold leading-[0.95] tracking-tight text-[var(--d-ink)]">Slow<br />design</div>
          <Lines widths={[120, 104, 116, 80]} className="mt-3" />
        </div>
        <div className="d-asym-c absolute left-[190px] top-[160px] h-[62px] w-[96px] rounded-lg" style={{ background: 'linear-gradient(150deg,#c98a5c,#e7c08f)' }} />
        <div className="absolute left-4 top-[180px] text-[10px] text-[var(--d-faint)]">Issue 14</div>
      </div>
    </Window>
  );
}

export function DashboardLayout() {
  return (
    <Window>
      <div className="flex h-full">
        <aside className="w-[78px] shrink-0 space-y-2 border-r border-[var(--d-line)] p-2.5">
          <div className="mb-3 h-4 w-4 rounded bg-[var(--d-accent)]" />
          {[48, 40, 52, 36].map((w, k) => <div key={k} className={`h-2.5 rounded ${k === 0 ? 'bg-[var(--d-mute)]' : 'bg-[var(--d-soft)]'}`} style={{ width: w }} />)}
        </aside>
        <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3">
          <div className="flex items-center justify-between">
            <div className="h-3 w-20 rounded bg-[var(--d-raise)]" />
            <div className="h-5 w-5 rounded-full bg-[var(--d-raise)]" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['12.4k', '3.2%', '$48k', '921'].map((v, k) => (
              <div key={v} className="d-tile rounded-md border border-[var(--d-line)] bg-[var(--d-panel)] p-2" style={tile(k * 80)}>
                <div className="h-1.5 w-8 rounded bg-[var(--d-soft)]" />
                <div className="mt-1.5 text-[12px] font-bold tabular-nums text-[var(--d-ink)]">{v}</div>
              </div>
            ))}
          </div>
          <div className="flex min-h-0 flex-1 gap-2">
            <div className="relative flex-[2] rounded-md border border-[var(--d-line)] bg-[var(--d-panel)]">
              <svg viewBox="0 0 200 80" className="absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)]" preserveAspectRatio="none">
                <path className="d-draw" pathLength={1} d="M0 64 C20 58 30 40 50 44 S80 60 100 38 S140 20 160 28 S190 10 200 8" fill="none" stroke="var(--d-accent)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="flex flex-1 items-end gap-1.5 rounded-md border border-[var(--d-line)] bg-[var(--d-panel)] p-2">
              {[40, 64, 30, 80, 56].map((h, k) => <div key={k} className="d-bar flex-1 rounded-sm bg-[var(--d-raise)]" style={{ height: `${h}%`, animationDelay: `${k * 70}ms` }} />)}
            </div>
          </div>
        </div>
      </div>
    </Window>
  );
}

export function FullScreenHero() {
  return (
    <Window>
      <div className="d-hero-scroll absolute inset-x-0 top-0">
        <div className="relative flex h-[258px] flex-col items-center justify-center text-center" style={{ background: 'radial-gradient(120% 90% at 50% 0%, #3d3a70 0%, #1c1a26 70%)' }}>
          <div className="text-[30px] font-extrabold leading-[0.95] tracking-tight text-white">Go further<br />than the map.</div>
          <div className="mt-3 flex gap-2">
            <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-[#1c1a26]">Plan a trip</span>
            <span className="rounded-full border border-white/30 px-3 py-1 text-[10px] text-white">Watch film</span>
          </div>
          <div className="d-bob absolute bottom-3 h-6 w-3.5 rounded-full border border-white/40"><span className="absolute left-1/2 top-1 h-1.5 w-0.5 -translate-x-1/2 rounded bg-white/70" /></div>
        </div>
        <div className="grid grid-cols-3 gap-3 p-4">
          {[0, 1, 2].map((k) => <div key={k} className="h-20 rounded-md bg-[var(--d-soft)]" />)}
        </div>
      </div>
    </Window>
  );
}

/** Auto-scrolls a container back and forth until the viewer takes over. */
export function useAutoScroll(ref: React.RefObject<HTMLDivElement>, period = 7) {
  const pausedUntil = useRef(0);
  const offset = useRef(0);
  useLoop((t) => {
    const el = ref.current;
    if (!el) return;
    if (performance.now() < pausedUntil.current) {
      offset.current = t;
      return;
    }
    const max = el.scrollHeight - el.clientHeight;
    const phase = ((t - offset.current) % period) / period;
    const eased = 0.5 - Math.cos(phase * Math.PI * 2) / 2;
    el.scrollTop = eased * max;
  });
  return {
    onWheel: () => (pausedUntil.current = performance.now() + 3000),
    onTouchStart: () => (pausedUntil.current = performance.now() + 3000),
    onPointerDown: () => (pausedUntil.current = performance.now() + 3000),
  };
}

export function StickySections() {
  const ref = useRef<HTMLDivElement>(null);
  const handlers = useAutoScroll(ref, 9);
  const groups = [
    { h: 'Today', n: 4 },
    { h: 'Yesterday', n: 4 },
    { h: 'Last week', n: 5 },
  ];
  return (
    <Window>
      <div ref={ref} {...handlers} className="d-scroll h-full overflow-y-auto">
        {groups.map((g) => (
          <section key={g.h}>
            <div className="sticky top-0 z-10 border-b border-[var(--d-line)] bg-[var(--d-panel)]/95 px-4 py-2 text-[12px] font-semibold text-[var(--d-ink)] backdrop-blur">{g.h}</div>
            {Array.from({ length: g.n }, (_, k) => (
              <div key={k} className="flex items-center gap-3 border-b border-[var(--d-line)] px-4 py-2.5">
                <div className="h-7 w-7 rounded-full bg-[var(--d-raise)]" />
                <Lines widths={[140 - k * 12, 90 + k * 8]} className="!space-y-1.5" />
              </div>
            ))}
          </section>
        ))}
      </div>
    </Window>
  );
}

export function OverlappingLayouts() {
  return (
    <div className="relative h-full">
      <div className="d-overlap-img absolute left-[40px] top-[34px] h-[200px] w-[240px] rounded-xl" style={{ background: 'linear-gradient(150deg,#4b5a9a,#c98a6c)' }}>
        <div className="absolute left-8 top-10 h-12 w-12 rounded-full bg-[#f6d9a8]/90" />
      </div>
      <div className="d-overlap-card absolute left-[220px] top-[92px] w-[210px] rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] p-4 shadow-[0_24px_50px_-16px_rgba(0,0,0,.7)]">
        <div className="text-[15px] font-bold leading-tight text-[var(--d-ink)]">Studio visit: the print shop</div>
        <Lines widths={[170, 150, 120]} className="mt-3" />
      </div>
      <div className="d-overlap-small absolute left-[300px] top-[34px] h-[52px] w-[84px] rounded-lg" style={{ background: 'linear-gradient(150deg,#5fa597,#9fd1b8)' }} />
    </div>
  );
}
