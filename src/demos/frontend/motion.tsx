import { useEffect, useRef, useState } from 'react';
import { Share2, Link2, Mail, MessageCircle } from 'lucide-react';
import { canvasPoint, FakeCursor, lerp, useCycle, useLoop } from '../runtime';
import { Lines, Readout, Window } from './kit';
import { useAutoScroll } from './layouts';

const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/** Returns 0→1→0 over a loop: rise, hold, fall, rest. */
function useInOut(period = 3.2, rise = 0.5, fall = 0.4) {
  const [v, setV] = useState(0);
  useLoop((t) => {
    const p = t % period;
    const holdEnd = period * 0.55;
    if (p < rise) setV(easeOut(p / rise));
    else if (p < holdEnd) setV(1);
    else if (p < holdEnd + fall) setV(1 - easeOut((p - holdEnd) / fall));
    else setV(0);
  });
  return v;
}

export function FadeInOut() {
  const v = useInOut(3.2, 0.5, 0.35);
  return (
    <div className="relative flex h-full items-center justify-center">
      <div className="w-[240px] rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] p-4" style={{ opacity: v }}>
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full" style={{ background: 'linear-gradient(135deg,#9fb2ff,#c7a6ef)' }} />
          <Lines widths={[110, 70]} className="!space-y-1.5" />
        </div>
        <Lines widths={[200, 180, 140]} className="mt-4" />
      </div>
      <Readout>opacity {v.toFixed(2)}</Readout>
    </div>
  );
}

export function SlideIn() {
  const v = useInOut(3.4, 0.45, 0.32);
  return (
    <Window>
      <div className="absolute inset-0 space-y-2.5 p-4 pl-[150px]">
        <Lines widths={[180, 220, 160]} />
      </div>
      <div className="absolute inset-y-0 left-0 w-[130px] border-r border-[var(--d-line)] bg-[var(--d-panel)] p-3" style={{ transform: `translateX(${(v - 1) * 100}%)`, opacity: 0.3 + v * 0.7 }}>
        <div className="mb-3 h-3 w-14 rounded bg-[var(--d-accent)]" />
        <Lines widths={[90, 70, 84, 60]} />
      </div>
      <Readout>translateX({Math.round((v - 1) * 100)}%)</Readout>
    </Window>
  );
}

export function ScaleAnimation() {
  const v = useInOut(2.8, 0.22, 0.16);
  const s = 0.92 + v * 0.08;
  return (
    <div className="relative flex h-full flex-col items-center pt-[60px]">
      <button className="rounded-lg border border-[var(--d-line)] bg-[var(--d-panel)] px-3 py-2 text-[12px] text-[var(--d-ink)]">Notifications</button>
      <div className="mt-2 w-[220px] origin-top rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] p-3 shadow-2xl" style={{ transform: `scale(${s})`, opacity: v }}>
        {[0, 1, 2].map((k) => (
          <div key={k} className="flex items-center gap-2.5 py-1.5">
            <div className="h-6 w-6 rounded-full bg-[var(--d-raise)]" />
            <Lines widths={[130 - k * 20]} />
          </div>
        ))}
      </div>
      <Readout>scale({s.toFixed(2)})</Readout>
    </div>
  );
}

export function StaggerAnimation() {
  const rows = [0, 1, 2, 3, 4];
  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-[300px] space-y-2">
        {rows.map((k) => (
          <div key={k} className="flex items-center gap-3">
            <div className="d-stagger flex flex-1 items-center gap-3 rounded-lg border border-[var(--d-line)] bg-[var(--d-panel)] px-3 py-2" style={{ animationDelay: `${k * 90}ms` }}>
              <div className="h-6 w-6 rounded-md" style={{ background: ['#9fb2ff', '#c7a6ef', '#f2b46d', '#7fcfb3', '#e89a9a'][k] }} />
              <Lines widths={[150 - k * 14]} />
            </div>
            <span className="w-10 text-right text-[10px] tabular-nums text-[var(--d-faint)]">+{k * 90}ms</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HoverEffects() {
  const [hover, setHover] = useState(-1);
  const [cursor, setCursor] = useState({ x: 60, y: 250 });
  const [real, setReal] = useState(false);
  const stops = [
    { x: 110, y: 150 },
    { x: 240, y: 150 },
    { x: 370, y: 150 },
  ];
  useLoop((t) => {
    if (real) return;
    const p = (t % 6) / 6;
    const seg = p * 3;
    const i = Math.min(2, Math.max(0, Math.floor(seg)));
    const f = seg - i;
    const from = i === 0 ? { x: 60, y: 250 } : stops[i - 1];
    const to = stops[i];
    const m = clamp01(f / 0.35);
    const e = m * m * (3 - 2 * m);
    setCursor({ x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e) + (f > 0.35 ? 0 : Math.sin(e * Math.PI) * -30) });
    setHover(f > 0.35 && f < 0.95 ? i : -1);
  });
  const cls = (k: number) => (hover === k ? 'is-hover' : '');
  return (
    <div className="relative flex h-full items-center justify-center gap-6" onMouseEnter={() => { setReal(true); setHover(-1); }} onMouseLeave={() => setReal(false)}>
      <span className={`d-hv-underline text-[15px] font-semibold text-[var(--d-ink)] ${cls(0)}`}>Read the story</span>
      <div className={`d-hv-lift w-[110px] rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] p-2.5 ${cls(1)}`}>
        <div className="h-12 rounded-md" style={{ background: 'linear-gradient(135deg,#9fb2ff,#c7a6ef)' }} />
        <Lines widths={[80, 56]} className="mt-2 !space-y-1.5" />
      </div>
      <button className={`d-hv-sweep rounded-lg border border-[var(--d-accent)] px-4 py-2 text-[12px] font-semibold text-[var(--d-accent)] ${cls(2)}`}><span>Get started</span></button>
      <FakeCursor x={cursor.x} y={cursor.y} visible={!real} />
    </div>
  );
}

export function ScrollTriggeredAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const handlers = useAutoScroll(ref, 8);
  useEffect(() => {
    const root = ref.current!;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-in', e.isIntersecting)),
      { root, threshold: 0.35 },
    );
    root.querySelectorAll('.d-reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const blocks = ['#9fb2ff', '#f2b46d', '#7fcfb3', '#c7a6ef', '#e89a9a'];
  return (
    <Window>
      <div ref={ref} {...handlers} className="d-scroll h-full overflow-y-auto px-5">
        <div className="flex h-[170px] flex-col justify-center">
          <div className="text-[18px] font-bold text-[var(--d-ink)]">Keep scrolling</div>
          <Lines widths={[200, 160]} className="mt-2" />
        </div>
        {blocks.map((c, k) => (
          <div key={c} className={`d-reveal mb-4 flex items-center gap-4 rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] p-3 ${k % 2 ? 'flex-row-reverse' : ''}`}>
            <div className="h-14 w-20 shrink-0 rounded-lg" style={{ background: c }} />
            <Lines widths={[160, 120]} />
          </div>
        ))}
        <div className="h-10" />
      </div>
    </Window>
  );
}

export function ParallaxScrolling() {
  const ref = useRef<HTMLDivElement>(null);
  const layers = useRef<(SVGSVGElement | HTMLDivElement | null)[]>([]);
  const handlers = useAutoScroll(ref, 8);
  const speeds = [0.15, 0.35, 0.6, 1];
  const onScroll = () => {
    const y = ref.current!.scrollTop;
    layers.current.forEach((l, k) => l && (l.style.transform = `translateY(${-y * speeds[k]}px)`));
  };
  return (
    <Window>
      <div ref={ref} {...handlers} onScroll={onScroll} className="d-scroll relative h-full overflow-y-auto">
        <div className="sticky top-0 h-full overflow-hidden" style={{ background: 'linear-gradient(180deg,#2c2552 0%,#8a4f72 55%,#f0a66a 100%)' }}>
          <div ref={(el) => (layers.current[0] = el)} className="absolute left-[58%] top-[30%] h-12 w-12 rounded-full bg-[#ffe0a8]" />
          <svg ref={(el) => (layers.current[1] = el)} viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-x-0 top-[34%] h-full w-full"><path d="M0 80 L60 40 L120 70 L190 20 L250 60 L320 30 L400 64 L400 300 L0 300Z" fill="#6a4569" /></svg>
          <svg ref={(el) => (layers.current[2] = el)} viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-x-0 top-[52%] h-full w-full"><path d="M0 60 L80 20 L150 56 L230 14 L300 50 L400 24 L400 300 L0 300Z" fill="#432c4f" /></svg>
          <div ref={(el) => (layers.current[3] = el)} className="absolute inset-x-0 top-[70%] h-[200%] bg-[#1d1626] px-5 pt-6">
            <div className="text-[17px] font-bold text-[#efeae2]">The valley trail</div>
            <Lines widths={[220, 180, 200]} className="mt-3" />
          </div>
        </div>
        <div className="h-[260px]" />
      </div>
    </Window>
  );
}

function usePointerOrPath(path: (t: number) => { x: number; y: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const real = useRef<{ x: number; y: number } | null>(null);
  const [p, setP] = useState(path(0));
  useLoop((t) => setP(real.current ?? path(t)));
  const handlers = {
    onPointerMove: (e: React.PointerEvent) => {
      const canvas = ref.current!.closest('.vc-canvas') as HTMLElement;
      real.current = canvasPoint(e, canvas);
    },
    onPointerLeave: () => (real.current = null),
  };
  return { ref, p, isReal: real.current !== null, handlers };
}

export function MagneticButtons() {
  const { ref, p, isReal, handlers } = usePointerOrPath((t) => ({ x: 240 + Math.cos(t * 1.3) * 150, y: 150 + Math.sin(t * 2.6) * 70 }));
  const center = { x: 240, y: 150 };
  const off = useRef({ x: 0, y: 0 });
  const dx = p.x - center.x;
  const dy = p.y - center.y;
  const inside = Math.hypot(dx, dy) < 120;
  off.current = { x: lerp(off.current.x, inside ? dx * 0.32 : 0, 0.18), y: lerp(off.current.y, inside ? dy * 0.32 : 0, 0.18) };
  return (
    <div ref={ref} {...handlers} className="relative h-full">
      <div className="absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--d-line)]" />
      <button
        className="absolute left-1/2 top-1/2 flex h-[64px] w-[150px] items-center justify-center rounded-full bg-[var(--d-accent)] text-[13px] font-semibold text-[#161320]"
        style={{ transform: `translate(calc(-50% + ${off.current.x}px), calc(-50% + ${off.current.y}px))` }}
      >
        <span style={{ transform: `translate(${off.current.x * 0.4}px, ${off.current.y * 0.4}px)` }}>Let’s talk</span>
      </button>
      <FakeCursor x={p.x} y={p.y} visible={!isReal} />
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10.5px] text-[var(--d-faint)]">Dashed ring marks the magnetic radius</span>
    </div>
  );
}

export function CursorFollowing() {
  const { ref, p, isReal, handlers } = usePointerOrPath((t) => ({ x: 240 + Math.sin(t * 1.1) * 160, y: 150 + Math.sin(t * 1.7 + 1) * 90 }));
  const ring = useRef({ x: 240, y: 150 });
  const dot = useRef({ x: 240, y: 150 });
  ring.current = { x: lerp(ring.current.x, p.x, 0.12), y: lerp(ring.current.y, p.y, 0.12) };
  dot.current = { x: lerp(dot.current.x, p.x, 0.4), y: lerp(dot.current.y, p.y, 0.4) };
  return (
    <div ref={ref} {...handlers} className="relative h-full cursor-none overflow-hidden" style={{ background: 'radial-gradient(60% 80% at 50% 50%, #2a2638, transparent)' }}>
      <div className="pointer-events-none absolute left-0 top-0 h-[180px] w-[180px] rounded-full" style={{ transform: `translate(${ring.current.x - 90}px, ${ring.current.y - 90}px)`, background: 'radial-gradient(circle, rgba(159,178,255,.22), transparent 65%)' }} />
      <div className="pointer-events-none absolute left-0 top-0 h-10 w-10 rounded-full border-[1.5px] border-[var(--d-accent)]" style={{ transform: `translate(${ring.current.x - 20}px, ${ring.current.y - 20}px)` }} />
      <div className="pointer-events-none absolute left-0 top-0 h-2 w-2 rounded-full bg-white" style={{ transform: `translate(${dot.current.x - 4}px, ${dot.current.y - 4}px)` }} />
      <div className="absolute inset-x-0 top-[44%] text-center text-[22px] font-bold text-[var(--d-ink)]/25">{isReal ? 'Now it follows you' : 'Move your mouse here'}</div>
    </div>
  );
}

export function TextReveal() {
  const lines = ['Picture it.', 'Name it.', 'Build it.'];
  return (
    <div className="flex h-full flex-col justify-center pl-[56px]">
      {lines.map((l, k) => (
        <div key={l} className="overflow-hidden pb-1">
          <div className="d-line-up text-[44px] font-extrabold leading-[1.02] tracking-[-0.02em] text-[var(--d-ink)]" style={{ animationDelay: `${k * 120}ms` }}>{l}</div>
        </div>
      ))}
    </div>
  );
}

export function PageTransitions() {
  return (
    <Window className="overflow-hidden">
      <div className="d-pt-list absolute inset-0 grid grid-cols-3 gap-2.5 p-3">
        {['#5c6fa8', '#c98a5c', '#5fa597', '#a996e6', '#d9a5a0', '#7fa8c9'].map((c, k) => (
          <div key={c} className="rounded-lg" style={{ background: c, opacity: k === 0 ? 0 : 1 }} />
        ))}
      </div>
      <div className="d-pt-shared absolute rounded-lg" style={{ background: '#5c6fa8' }} />
      <div className="d-pt-detail absolute inset-x-0 top-[124px] px-4">
        <div className="text-[15px] font-bold text-[var(--d-ink)]">Glacier walk</div>
        <Lines widths={[260, 220, 240]} className="mt-2" />
      </div>
      <div className="d-pt-cursor absolute left-0 top-0"><FakeCursor x={0} y={0} /></div>
    </Window>
  );
}

export function Morphing() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="d-morph relative overflow-hidden bg-[var(--d-accent)] text-[#161320]">
        <div className="d-morph-label absolute inset-0 flex items-center justify-center gap-2 text-[13px] font-semibold"><Share2 size={15} /> Share</div>
        <div className="d-morph-panel absolute inset-0 p-4">
          <div className="text-[13px] font-semibold">Share “Glacier walk”</div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[Link2, Mail, MessageCircle].map((Icon, k) => (
              <div key={k} className="flex h-14 flex-col items-center justify-center gap-1 rounded-lg bg-[#161320]/10 text-[10px]"><Icon size={16} />{['Copy link', 'Email', 'Message'][k]}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SpringAnimation() {
  const [i] = useCycle(2, 1600);
  const on = i === 1;
  const lanes = [
    { name: 'Ease-out', ease: 'cubic-bezier(.2,.8,.2,1)', dur: 500 },
    { name: 'Spring', ease: 'linear(0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%, 0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1)', dur: 900 },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-7 px-[50px]">
      {lanes.map((l) => (
        <div key={l.name}>
          <div className="mb-2 text-[11px] text-[var(--d-mute)]">{l.name}</div>
          <div className="relative h-[40px] rounded-full bg-[var(--d-panel)]">
            <div className="absolute left-[294px] top-[4px] h-8 w-8 rounded-full border-2 border-dashed border-[var(--d-mute)]/40" />
            <div className="absolute left-[4px] top-[4px] h-8 w-8 rounded-full bg-[var(--d-accent)]" style={{ transform: `translateX(${on ? 290 : 0}px)`, transition: `transform ${l.dur}ms ${l.ease}` }} />
          </div>
        </div>
      ))}
      <p className="text-center text-[10.5px] text-[var(--d-faint)]">The spring overshoots its target, then settles</p>
    </div>
  );
}
