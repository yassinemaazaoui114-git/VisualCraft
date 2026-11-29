import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useLoop } from '../runtime';
import { City, Dusk, Sea, Studio, Walker } from './scenes';
import { Monitor, type Track } from './Monitor';

function Hearing({ a, b, cls }: { a: string; b: string; cls: string }) {
  return (
    <div className="absolute bottom-2.5 left-2.5 z-30 flex items-center gap-1.5 rounded-full bg-black/60 py-1 pl-2 pr-2.5 text-[9.5px] font-semibold text-white backdrop-blur-sm">
      <Volume2 size={11} />
      <span className="relative inline-block h-3 w-[110px]">
        <span className={`absolute inset-0 ${cls}-a`}>{a}</span>
        <span className={`absolute inset-0 text-[#8fa7e6] ${cls}-b`}>{b}</span>
      </span>
    </div>
  );
}

const splitTracks = (v: number, a: number): Track[] => [
  { label: 'V1', clips: [{ s: 0, e: v, tone: 'a', label: 'A  Valley' }, { s: v, e: 1, tone: 'b', label: 'B  Interview' }] },
  { label: 'A1', clips: [{ s: 0, e: a, tone: 'a', wave: true }, { s: a, e: 1, tone: 'b', wave: true }] },
];

export function JCut() {
  return (
    <Monitor duration={5} tracks={splitTracks(0.6, 0.38)}>
      <Dusk className="v-drift" />
      <Studio className="v-jcut-b" />
      <Hearing a="Hearing A: wind" b="Hearing B: her voice" cls="v-jcut-hear" />
    </Monitor>
  );
}

export function LCut() {
  return (
    <Monitor duration={5} tracks={splitTracks(0.4, 0.62)}>
      <Dusk className="v-drift" />
      <Studio className="v-lcut-b" />
      <Hearing a="Hearing A: wind" b="Hearing B: her voice" cls="v-lcut-hear" />
    </Monitor>
  );
}

/** A ball thrown across the valley, positioned by source time 0..1. */
function Throw({ s, trail = [] }: { s: number; trail?: number[] }) {
  const pos = (u: number) => ({ x: 30 + 340 * u, y: 180 - 130 * 4 * u * (1 - u) });
  return (
    <>
      {trail.map((u, k) => {
        const p = pos(u);
        return <span key={k} className="absolute h-3 w-3 rounded-full bg-white" style={{ left: p.x - 6, top: p.y - 6, opacity: 0.08 + k * 0.05 }} />;
      })}
      <span className="absolute h-4 w-4 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,.6)]" style={{ left: pos(s).x - 8, top: pos(s).y - 8 }} />
    </>
  );
}

function Graph({ path, dot, label, yLabel }: { path: string; dot: { x: number; y: number }; label: string; yLabel: string }) {
  return (
    <div className="flex h-full items-center gap-3 rounded-md border border-white/10 bg-white/[.03] px-3">
      <svg viewBox="0 0 240 40" className="h-[38px] w-[240px] shrink-0 overflow-visible">
        <line x1="0" y1="40" x2="240" y2="40" stroke="#fff" strokeOpacity=".2" />
        <path d={path} fill="none" stroke="#f2b46d" strokeWidth="1.6" />
        <circle cx={dot.x} cy={dot.y} r="3.5" fill="#fff" />
      </svg>
      <div className="text-[10px] leading-tight text-white/55">
        <div className="text-[12px] font-semibold tabular-nums text-white">{label}</div>
        {yLabel}
      </div>
    </div>
  );
}

// Speed curve: fast, ramp down to slow at the peak, ramp back up.
const speedAt = (u: number) => 0.2 + 2.8 * Math.min(1, Math.pow(Math.abs(u - 0.5) / 0.22, 2));

export function SpeedRamp() {
  const [st, setSt] = useState({ s: 0, u: 0, trail: [] as number[] });
  useLoop((_, dt) => {
    setSt((prev) => {
      let s = prev.s + dt * 0.32 * speedAt(prev.s);
      let trail = [...prev.trail, prev.s].slice(-6);
      if (s > 1) {
        s = 0;
        trail = [];
      }
      return { s, u: s, trail };
    });
  });
  const pts = Array.from({ length: 49 }, (_, k) => {
    const u = k / 48;
    return `${k ? 'L' : 'M'}${(u * 240).toFixed(1)} ${(40 - (speedAt(u) / 3) * 36).toFixed(1)}`;
  }).join(' ');
  const sp = speedAt(st.s);
  return (
    <Monitor strip={<Graph path={pts} dot={{ x: st.s * 240, y: 40 - (sp / 3) * 36 }} label={`${Math.round(sp * 100)}%`} yLabel="playback speed" />}>
      <Dusk />
      <Throw s={st.s} trail={st.trail} />
    </Monitor>
  );
}

export function SlowMotion() {
  const [t, setT] = useState(0);
  useLoop((time) => setT(time));
  const bounce = (time: number) => {
    const p = time % 1.2;
    return Math.abs(Math.sin((p / 1.2) * Math.PI));
  };
  const lane = (h: number, label: string, color: string) => (
    <div className="relative flex-1 overflow-hidden" style={{ background: 'linear-gradient(#7fb6df, #e2eff5)' }}>
      <div className="absolute inset-x-0 bottom-0 h-[30px] bg-[#3b84a8]" />
      <span className="absolute left-2.5 top-2.5 rounded bg-black/55 px-1.5 py-0.5 text-[9.5px] font-semibold text-white">{label}</span>
      <span className="absolute left-1/2 h-6 w-6 -translate-x-1/2 rounded-full" style={{ bottom: 30 + h * 140, background: color }} />
    </div>
  );
  return (
    <Monitor duration={4.8} tracks={[{ label: 'V1', clips: [{ s: 0, e: 0.5, tone: 'c', label: '1× real time' }, { s: 0.5, e: 1, tone: 'c', label: '0.25× (shot at 120fps)' }] }]}>
      <div className="absolute inset-0 flex gap-px bg-black">
        {lane(bounce(t), '1×', '#f2b46d')}
        {lane(bounce(t * 0.25), '0.25×', '#e89a9a')}
      </div>
    </Monitor>
  );
}

export function MatchOnAction() {
  return (
    <Monitor duration={4} tracks={[{ label: 'V1', clips: [{ s: 0, e: 0.5, tone: 'c', label: 'Wide' }, { s: 0.5, e: 1, tone: 'c', label: 'Close-up' }] }]}>
      <Studio arm className="v-moa-wide" style={{ transform: 'scale(.62)', transformOrigin: '50% 100%' }} />
      <Studio arm className="v-moa-close" style={{ transform: 'scale(1.7)', transformOrigin: '64% 80%' }} />
      <span className="v-moa-tag absolute right-2.5 top-2.5 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-white">Cut mid-gesture</span>
    </Monitor>
  );
}

export function Montage() {
  return (
    <Monitor duration={4} tracks={[{ label: 'V1', clips: [{ s: 0, e: 0.25, tone: 'c', label: 'Sea' }, { s: 0.25, e: 0.5, tone: 'a', label: 'Valley' }, { s: 0.5, e: 0.75, tone: 'b', label: 'City' }, { s: 0.75, e: 1, tone: 'd', label: 'Face' }] }]}>
      <Sea className="v-mont v-mont-1" />
      <Dusk className="v-mont v-mont-2" />
      <City className="v-mont v-mont-3" />
      <Studio className="v-mont v-mont-4" />
    </Monitor>
  );
}

export function CrossCutting() {
  const cuts = [0, 0.26, 0.48, 0.64, 0.76, 0.85, 0.92, 1];
  const clips = cuts.slice(0, -1).map((s, k) => ({ s, e: cuts[k + 1], tone: (k % 2 ? 'a' : 'b') as 'a' | 'b', label: k < 3 ? (k % 2 ? 'Valley' : 'City') : '' }));
  return (
    <Monitor duration={6} tracks={[{ label: 'V1', clips }]}>
      <City><Walker className="v-walk left-[110px] top-[120px] h-[90px] w-[40px]" color="#0a0f1c" skin="#c48f6c" /></City>
      <div className="v-xcut absolute inset-0">
        <Dusk><Walker className="v-walk left-[260px] top-[118px] h-[90px] w-[40px] -scale-x-100" color="#1a1222" /></Dusk>
      </div>
      <span className="absolute left-2.5 top-2.5 z-30 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-white">Two places, same moment</span>
    </Monitor>
  );
}

export function FreezeFrame() {
  return (
    <Monitor duration={5} tracks={[{ label: 'V1', clips: [{ s: 0, e: 0.4, tone: 'c', label: 'Play' }, { s: 0.4, e: 0.8, tone: 'd', label: 'Freeze' }, { s: 0.8, e: 1, tone: 'c', label: 'Play' }] }]}>
      <div className="v-ff-img absolute inset-0">
        <Sea />
        <span className="v-ff-ball absolute h-5 w-5 rounded-full bg-[#f2b46d] shadow" />
      </div>
      <div className="v-ff-flash pointer-events-none absolute inset-0 bg-white" />
      <div className="v-ff-title absolute bottom-6 left-6 text-[26px] font-extrabold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,.5)]">That’s me.</div>
    </Monitor>
  );
}

// Source position over output time: forward, hold, backward, forward.
const remap = (u: number) => {
  if (u < 0.3) return (u / 0.3) * 0.5;
  if (u < 0.45) return 0.5;
  if (u < 0.6) return 0.5 - ((u - 0.45) / 0.15) * 0.3;
  return 0.2 + ((u - 0.6) / 0.4) * 0.8;
};

export function TimeRemapping() {
  const [u, setU] = useState(0);
  useLoop((t) => setU((t % 5) / 5));
  const pts = Array.from({ length: 81 }, (_, k) => `${k ? 'L' : 'M'}${(k * 3).toFixed(1)} ${(38 - remap(k / 80) * 36).toFixed(1)}`).join(' ');
  const s = remap(u);
  const phase = u < 0.3 ? 'Forward' : u < 0.45 ? 'Hold' : u < 0.6 ? 'Reverse' : 'Forward';
  return (
    <Monitor strip={<Graph path={pts} dot={{ x: u * 240, y: 38 - s * 36 }} label={phase} yLabel="source time vs output time" />}>
      <Dusk />
      <Walker className={`v-walk top-[118px] h-[90px] w-[40px] ${phase === 'Hold' ? 'vc-paused' : ''} ${phase === 'Reverse' ? 'v-walk-rev' : ''}`} style={{ left: 20 + s * 340 }} />
    </Monitor>
  );
}
