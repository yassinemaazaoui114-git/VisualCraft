import { useRef, useState } from 'react';
import { Play, Pause, SkipForward, Volume2 } from 'lucide-react';
import { canvasPoint, FakeCursor, lerp, useCycle, useLoop } from '../runtime';
import { Lines, Window } from './kit';

export const NOISE_URL =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -0.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function Blobs({ blur = 40 }: { blur?: number }) {
  const blobs = [
    { c: '#7b6cf6', s: 190, x: 40, y: 20, a: 'd-drift-a' },
    { c: '#f29a6b', s: 170, x: 250, y: 120, a: 'd-drift-b' },
    { c: '#46c4b5', s: 150, x: 300, y: -20, a: 'd-drift-c' },
    { c: '#e86ba6', s: 140, x: 120, y: 160, a: 'd-drift-d' },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#1e1a2e]">
      {blobs.map((b) => (
        <div key={b.c} className={`absolute rounded-full ${b.a}`} style={{ width: b.s, height: b.s, left: b.x, top: b.y, background: b.c, filter: `blur(${blur}px)` }} />
      ))}
    </div>
  );
}

export function Glassmorphism() {
  return (
    <div className="relative h-full">
      <Blobs blur={18} />
      <div className="absolute left-1/2 top-1/2 w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/25 bg-white/10 p-5 shadow-[0_20px_40px_-12px_rgba(0,0,0,.35)] backdrop-blur-[18px] backdrop-saturate-150">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-white/25" />
          <div>
            <div className="text-[13px] font-semibold text-white">Night Drive</div>
            <div className="text-[11px] text-white/70">Lumen, 2026</div>
          </div>
        </div>
        <div className="mt-4 h-1 rounded-full bg-white/20"><div className="h-full w-2/5 rounded-full bg-white/80" /></div>
        <div className="mt-4 flex items-center justify-center gap-5 text-white"><Volume2 size={15} className="opacity-70" /><Play size={20} fill="white" /><SkipForward size={15} className="opacity-70" /></div>
      </div>
    </div>
  );
}

export function Neumorphism() {
  const [i] = useCycle(2, 1400);
  const raised = '8px 8px 16px #b9c0cb, -8px -8px 16px #ffffff';
  const pressed = 'inset 6px 6px 12px #b9c0cb, inset -6px -6px 12px #ffffff';
  return (
    <div className="flex h-full items-center justify-center gap-9 bg-[#e3e8ef]">
      <div className="flex h-[92px] w-[92px] items-center justify-center rounded-[26px] bg-[#e3e8ef] text-[#7b8494] transition-shadow duration-300" style={{ boxShadow: i ? pressed : raised }}>
        {i ? <Pause size={26} /> : <Play size={26} />}
      </div>
      <div className="flex flex-col gap-5">
        <div className="relative h-9 w-[84px] rounded-full bg-[#e3e8ef]" style={{ boxShadow: pressed }}>
          <div className="absolute top-1 h-7 w-7 rounded-full bg-[#e3e8ef] transition-[left] duration-300" style={{ left: i ? 52 : 4, boxShadow: '3px 3px 6px #b9c0cb, -3px -3px 6px #ffffff' }}>
            <div className={`m-2.5 h-2 w-2 rounded-full transition-colors ${i ? 'bg-[#6c8cff]' : 'bg-[#c3c9d3]'}`} />
          </div>
        </div>
        <div className="h-[46px] w-[140px] rounded-2xl bg-[#e3e8ef] px-3 text-[12px] leading-[46px] text-[#8a93a3]" style={{ boxShadow: pressed }}>Search…</div>
      </div>
    </div>
  );
}

export function BackgroundBlur() {
  const [i] = useCycle(2, 1800);
  const open = i === 1;
  return (
    <Window>
      <div className="absolute inset-0 p-4 transition-[filter,opacity] duration-300" style={{ filter: open ? 'blur(6px)' : 'blur(0)', opacity: open ? 0.75 : 1 }}>
        <div className="grid grid-cols-3 gap-2.5">
          {['#5c6fa8', '#c98a5c', '#5fa597', '#a996e6', '#d9a5a0', '#7fa8c9'].map((c) => <div key={c} className="h-[62px] rounded-lg" style={{ background: c }} />)}
        </div>
        <Lines widths={[200, 160]} className="mt-3" />
      </div>
      <div className={`absolute left-1/2 top-1/2 w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[var(--d-line)] bg-[var(--d-panel)] p-4 shadow-2xl transition-[opacity,scale] duration-300 ${open ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
        <div className="text-[13px] font-semibold text-[var(--d-ink)]">Focus mode</div>
        <Lines widths={[170, 130]} className="mt-2.5" />
      </div>
    </Window>
  );
}

export function GradientMesh() {
  return (
    <div className="relative h-full">
      <Blobs blur={46} />
      <div className="absolute bottom-5 left-6 text-[24px] font-extrabold leading-none tracking-tight text-white/90">Aurora</div>
    </div>
  );
}

export function NoiseTexture() {
  const bg = 'linear-gradient(135deg,#6a5ae0 0%,#d0708f 55%,#f2b46d 100%)';
  return (
    <div className="relative flex h-full">
      <div className="relative flex-1" style={{ background: bg, backgroundSize: '200% 100%' }}>
        <span className="absolute bottom-3 left-4 rounded-full bg-black/30 px-2.5 py-1 text-[11px] text-white">Flat</span>
      </div>
      <div className="relative flex-1" style={{ background: bg, backgroundSize: '200% 100%', backgroundPosition: '100% 0' }}>
        <div className="absolute inset-0 opacity-[.32] mix-blend-overlay" style={{ backgroundImage: NOISE_URL }} />
        <span className="absolute bottom-3 left-4 rounded-full bg-black/30 px-2.5 py-1 text-[11px] text-white">With noise</span>
      </div>
      <div className="absolute inset-y-0 left-1/2 w-px bg-white/40" />
    </div>
  );
}

export function GrainEffect() {
  return (
    <div className="relative h-full overflow-hidden" style={{ background: 'radial-gradient(90% 90% at 30% 20%, #4b3f6e, #1a1622 70%)' }}>
      <div className="absolute left-7 top-[90px] text-[34px] font-extrabold leading-[0.95] tracking-tight text-[#efe6d8]">Late<br />screening</div>
      <div className="d-grain absolute -inset-[100px] opacity-[.22] mix-blend-overlay" style={{ backgroundImage: NOISE_URL }} />
    </div>
  );
}

export function GlowEffect() {
  return (
    <div className="flex h-full items-center justify-center gap-10 bg-[#15131c]">
      <div className="relative">
        <div className="d-glow absolute -inset-2 rounded-full bg-[#9fb2ff] blur-[22px]" />
        <button className="relative rounded-full bg-[#9fb2ff] px-6 py-3 text-[13px] font-semibold text-[#161320]">Start free trial</button>
      </div>
      <div className="d-border-glow relative w-[130px] rounded-xl p-px">
        <div className="rounded-[11px] bg-[#1d1a26] p-3">
          <div className="text-[12px] font-semibold text-[#efeae2]">Pro</div>
          <div className="mt-1 text-[20px] font-bold text-[#efeae2]">$12</div>
          <Lines widths={[80, 64]} className="mt-2" />
        </div>
      </div>
    </div>
  );
}

export function BlendModes() {
  return (
    <div className="relative h-full overflow-hidden bg-[#16141c]">
      <div className="d-blend-a absolute h-[150px] w-[150px] rounded-full bg-white" />
      <div className="d-blend-b absolute h-[110px] w-[110px] rounded-full bg-[#9fb2ff]" />
      <div className="absolute inset-0 flex items-center justify-center text-[78px] font-extrabold tracking-[-0.04em] text-white mix-blend-difference">Blend</div>
      <span className="absolute bottom-3 left-4 text-[11px] text-white/60">mix-blend-mode: difference</span>
    </div>
  );
}

export function ImageMasking() {
  const ref = useRef<HTMLDivElement>(null);
  const real = useRef<{ x: number; y: number } | null>(null);
  const pos = useRef({ x: 240, y: 150 });
  const [, force] = useState(0);
  useLoop((t) => {
    const target = real.current ?? { x: 240 + Math.sin(t * 0.9) * 150, y: 150 + Math.sin(t * 1.5) * 70 };
    pos.current = { x: lerp(pos.current.x, target.x, 0.15), y: lerp(pos.current.y, target.y, 0.15) };
    force((n) => n + 1);
  });
  const mask = `radial-gradient(circle 80px at ${pos.current.x}px ${pos.current.y}px, #000 55%, transparent 100%)`;
  return (
    <div
      ref={ref}
      className="relative h-full overflow-hidden bg-[#121018]"
      onPointerMove={(e) => (real.current = canvasPoint(e, ref.current!.closest('.vc-canvas') as HTMLElement))}
      onPointerLeave={() => (real.current = null)}
    >
      <div className="absolute inset-0 flex items-center justify-center text-[15px] text-white/25">Something is hiding here</div>
      <div className="absolute inset-0" style={{ WebkitMaskImage: mask, maskImage: mask, background: 'linear-gradient(160deg,#2c2552 0%,#8a4f72 45%,#f0a66a 100%)' }}>
        <div className="absolute left-[300px] top-[90px] h-14 w-14 rounded-full bg-[#ffe0a8]" />
        <svg viewBox="0 0 480 300" className="absolute inset-0"><path d="M0 200 L80 150 L150 190 L240 120 L320 180 L400 140 L480 170 L480 300 L0 300Z" fill="#432c4f" /><path d="M0 250 Q120 215 240 240 T480 232 L480 300 L0 300Z" fill="#1d1626" /></svg>
      </div>
      {!real.current && <FakeCursor x={pos.current.x} y={pos.current.y} />}
    </div>
  );
}
