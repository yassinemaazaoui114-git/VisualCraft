import { City, Dusk, FH, FW, Studio } from './scenes';
import { Monitor } from './Monitor';

const gfx = (label: string, s = 0, e = 1) => [
  { label: 'V2', clips: [{ s, e, tone: 'd' as const, label }] },
  { label: 'V1', clips: [{ s: 0, e: 1, tone: 'a' as const, label: 'Footage' }] },
];

export function KineticTypography() {
  return (
    <Monitor duration={4} tracks={[{ label: 'T1', clips: [{ s: 0.02, e: 0.22, tone: 'd', label: 'MAKE' }, { s: 0.22, e: 0.42, tone: 'd', label: 'IT' }, { s: 0.42, e: 0.9, tone: 'd', label: 'MOVE' }] }]}>
      <div className="absolute inset-0 bg-[#1f1a2b]">
        <div className="v-kt-bg absolute inset-0" style={{ background: 'radial-gradient(70% 90% at 70% 60%, #f2b46d55, transparent 70%)' }} />
        <div className="v-kt-group absolute inset-0">
          <span className="v-kt-1 absolute left-[56px] top-[50px] text-[46px] font-extrabold leading-none tracking-[-0.03em] text-white">MAKE</span>
          <span className="v-kt-2 absolute left-[208px] top-[50px] text-[46px] font-extrabold leading-none tracking-[-0.03em] text-white/70">IT</span>
          <span className="v-kt-3 absolute left-[52px] top-[96px] text-[96px] font-extrabold leading-none tracking-[-0.05em] text-[#f2b46d]">MOVE</span>
        </div>
      </div>
    </Monitor>
  );
}

export function VideoTextReveal() {
  return (
    <Monitor duration={5} tracks={gfx('Title', 0.05, 0.85)}>
      <Dusk className="v-drift" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="v-title text-[30px] font-semibold text-white">NORTHBOUND</span>
        <span className="v-title-sub mt-2 text-[10px] text-white/70">A film by Ines Okafor</span>
      </div>
    </Monitor>
  );
}

export function MotionTracking() {
  return (
    <Monitor duration={5} tracks={[{ label: 'V2', clips: [{ s: 0, e: 1, tone: 'd', label: 'Label, parented to track' }] }, { label: 'V1', clips: [{ s: 0, e: 1, tone: 'b', label: 'Footage' }] }]}>
      <City />
      <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 h-full w-full">
        <path className="v-track-path" pathLength={1} d="M-20 214 C80 214 120 196 200 202 S330 214 420 206" fill="none" stroke="#7fcfb3" strokeWidth="1.2" strokeDasharray="0.012 0.012" />
      </svg>
      <div className="v-mt absolute left-0 top-0">
        <svg width="34" height="22" viewBox="0 0 34 22" className="absolute -left-[17px] -top-[20px]">
          <circle cx="7" cy="17" r="5" fill="none" stroke="#e9eefb" strokeWidth="2" />
          <circle cx="27" cy="17" r="5" fill="none" stroke="#e9eefb" strokeWidth="2" />
          <path d="M7 17 L14 8 L22 8 L27 17 M14 8 L17 17 L22 8" fill="none" stroke="#e9eefb" strokeWidth="1.8" />
          <circle cx="16" cy="3" r="3" fill="#e9eefb" />
        </svg>
        <div className="absolute -left-[22px] -top-[30px] h-[34px] w-[44px] border border-[#7fcfb3]">
          <span className="absolute left-1/2 top-1/2 h-px w-2 -translate-x-1/2 bg-[#7fcfb3]" />
          <span className="absolute left-1/2 top-1/2 h-2 w-px -translate-y-1/2 bg-[#7fcfb3]" />
        </div>
        <div className="absolute -top-[62px] left-[-30px] whitespace-nowrap rounded bg-[#7fcfb3] px-1.5 py-0.5 text-[10px] font-bold text-[#0e2a20]">28 km/h</div>
      </div>
      <span className="absolute right-2.5 top-2.5 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-[#7fcfb3]">Tracking</span>
    </Monitor>
  );
}

const N = 40;
function polygon(fn: (a: number, k: number) => [number, number]) {
  return `polygon(${Array.from({ length: N }, (_, k) => {
    const [x, y] = fn((k / N) * Math.PI * 2 - Math.PI / 2, k);
    return `${(50 + x * 50).toFixed(2)}% ${(50 + y * 50).toFixed(2)}%`;
  }).join(',')})`;
}
const circle = polygon((a) => [Math.cos(a) * 0.9, Math.sin(a) * 0.9]);
const star = polygon((a, k) => {
  // Five tips; interpolate along straight edges so every shape has N points.
  const seg = (k % 8) / 8;
  const tipA = Math.floor(k / 8);
  const ang = (i: number) => (i / 10) * Math.PI * 2 - Math.PI / 2;
  const r = (i: number) => (i % 2 === 0 ? 0.95 : 0.4);
  const i0 = tipA * 2 + (seg < 0.5 ? 0 : 1);
  const t = seg < 0.5 ? seg * 2 : (seg - 0.5) * 2;
  const p0 = [Math.cos(ang(i0)) * r(i0), Math.sin(ang(i0)) * r(i0)];
  const p1 = [Math.cos(ang(i0 + 1)) * r(i0 + 1), Math.sin(ang(i0 + 1)) * r(i0 + 1)];
  void a;
  return [p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t];
});
const square = polygon((a) => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const m = Math.max(Math.abs(c), Math.abs(s));
  return [(c / m) * 0.78, (s / m) * 0.78];
});

export function ShapeMorphing() {
  const css = `@keyframes v-morph {0%,12%{clip-path:${circle}} 30%,45%{clip-path:${star}} 63%,78%{clip-path:${square}} 96%,100%{clip-path:${circle}}}`;
  return (
    <Monitor duration={5} tracks={[{ label: 'S1', clips: [{ s: 0, e: 0.3, tone: 'd', label: 'Circle' }, { s: 0.3, e: 0.63, tone: 'd', label: 'Star' }, { s: 0.63, e: 1, tone: 'd', label: 'Square' }] }]}>
      <style>{css}</style>
      <div className="absolute inset-0 bg-[#1f1a2b]" />
      <div className="absolute left-1/2 top-1/2 h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2" style={{ animation: 'v-morph 5s cubic-bezier(.65,0,.35,1) infinite', background: 'linear-gradient(135deg,#f2b46d,#e86ba6)' }} />
    </Monitor>
  );
}

export function LogoAnimation() {
  return (
    <Monitor duration={5} tracks={[{ label: 'L1', clips: [{ s: 0, e: 0.3, tone: 'd', label: 'Draw' }, { s: 0.3, e: 0.45, tone: 'd', label: 'Fill' }, { s: 0.45, e: 0.9, tone: 'd', label: 'Wordmark' }] }]}>
      <div className="absolute inset-0 bg-[#16131d]" />
      <div className="absolute inset-0 flex items-center justify-center gap-4">
        <svg viewBox="0 0 64 64" className="h-[78px] w-[78px] overflow-visible">
          <path className="v-logo-stroke" pathLength={1} d="M32 4 L58 19 L58 45 L32 60 L6 45 L6 19 Z" fill="none" stroke="#f2b46d" strokeWidth="3" strokeLinejoin="round" />
          <path className="v-logo-fill" d="M32 4 L58 19 L58 45 L32 60 L6 45 L6 19 Z" fill="#f2b46d" />
          <path className="v-logo-inner" d="M20 40 L32 20 L44 40 Z" fill="#16131d" />
        </svg>
        <div className="flex overflow-hidden">
          {'Peakline'.split('').map((c, k) => (
            <span key={k} className="v-logo-letter text-[34px] font-bold tracking-[-0.02em] text-white" style={{ animationDelay: `${k * 50}ms` }}>{c}</span>
          ))}
        </div>
      </div>
    </Monitor>
  );
}

export function LowerThirds() {
  return (
    <Monitor duration={5} tracks={gfx('Lower third', 0.12, 0.85)}>
      <Studio />
      <div className="absolute bottom-[26px] left-[22px]">
        <div className="v-lt-bar absolute left-0 top-0 h-full w-1 bg-[#f2b46d]" />
        <div className="overflow-hidden pl-3">
          <div className="v-lt-name text-[15px] font-bold text-white">Maya Reyes</div>
        </div>
        <div className="overflow-hidden pl-3">
          <div className="v-lt-role text-[10px] text-white/75">Documentary director</div>
        </div>
      </div>
    </Monitor>
  );
}

export function AnimatedCallouts() {
  return (
    <Monitor duration={5} tracks={gfx('Callouts', 0.08, 0.9)}>
      <Dusk />
      <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 h-full w-full">
        <circle className="v-co-dot" cx="250" cy="112" r="4" fill="#fff" />
        <circle className="v-co-pulse" cx="250" cy="112" r="4" fill="none" stroke="#fff" />
        <path className="v-co-line" pathLength={1} d="M254 108 L300 62 L340 62" fill="none" stroke="#fff" strokeWidth="1.2" />
        <circle className="v-co-dot v-co-2" cx="130" cy="114" r="4" fill="#fff" />
        <path className="v-co-line v-co-2" pathLength={1} d="M126 110 L90 70 L48 70" fill="none" stroke="#fff" strokeWidth="1.2" />
      </svg>
      <div className="v-co-label absolute left-[300px] top-[44px] rounded bg-white px-2 py-0.5 text-[10px] font-bold text-[#2a1f2f]">Golden hour</div>
      <div className="v-co-label v-co-2 absolute left-[30px] top-[52px] rounded bg-white px-2 py-0.5 text-[10px] font-bold text-[#2a1f2f]">Ridge, 2,400 m</div>
    </Monitor>
  );
}
