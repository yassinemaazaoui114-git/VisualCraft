import type { ReactNode } from 'react';
import { City, DUSK, Dusk, Layer, Studio, Walker } from './scenes';
import { Monitor } from './Monitor';

/** Side diagram under the frame showing what the camera itself is doing. */
function Strip({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div className="flex h-full items-center gap-3 rounded-md border border-white/10 bg-white/[.03] px-3">
      <svg viewBox="0 0 150 40" className="h-[38px] w-[150px] shrink-0 overflow-visible">{children}</svg>
      <span className="text-[10px] leading-tight text-white/55">{caption}</span>
    </div>
  );
}

function Cam({ className = '', style, cone = true }: { className?: string; style?: React.CSSProperties; cone?: boolean }) {
  return (
    <g className={className} style={{ transformBox: 'fill-box', ...style }}>
      {cone && <path d="M14 0 L40 -12 L40 12 Z" fill="#f2b46d" opacity=".18" />}
      <rect x="-8" y="-6" width="16" height="12" rx="2" fill="#f2b46d" />
      <path d="M8 -4 L14 -6 L14 6 L8 4Z" fill="#f2b46d" />
    </g>
  );
}

export function DollyInOut() {
  return (
    <Monitor
      strip={
        <Strip caption="The camera travels forward on a track. Near things grow faster than far ones.">
          <line x1="8" y1="30" x2="118" y2="30" stroke="#fff" strokeOpacity=".25" strokeDasharray="3 3" />
          <g transform="translate(0 20)"><Cam className="v-dolly-cam" /></g>
          <circle cx="135" cy="20" r="6" fill="#fff" opacity=".6" />
        </Strip>
      }
    >
      <Dusk className="v-dolly" />
    </Monitor>
  );
}

export function Pan() {
  return (
    <Monitor
      strip={
        <Strip caption="Top view: the camera stays put and swivels left to right.">
          <g transform="translate(75 30)"><g className="v-pan-cam" style={{ transformOrigin: '0 0' }}><g transform="rotate(-90)"><Cam /></g></g></g>
        </Strip>
      }
    >
      <div className="v-pan absolute left-0 top-0 h-[225px] w-[800px]">
        <svg viewBox="0 0 800 225" className="h-full w-full">
          <defs>
            <linearGradient id="pano-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c2552" /><stop offset=".55" stopColor="#8a4f72" /><stop offset="1" stopColor="#f0a66a" /></linearGradient>
          </defs>
          <rect width="800" height="225" fill="url(#pano-sky)" />
          <circle cx="250" cy="112" r="22" fill="#ffe3b0" />
          <path d={`${DUSK.far.replace('L400 225 L0 225Z', '')} L440 135 L490 112 L540 140 L600 118 L660 136 L720 104 L800 128 L800 225 L0 225Z`} fill="#6a4569" />
          <path d={`${DUSK.mid.replace('L400 225 L0 225Z', '')} L460 146 L520 170 L580 150 L640 168 L700 152 L800 170 L800 225 L0 225Z`} fill="#432c4f" />
          <rect x="612" y="96" width="14" height="80" fill="#22182b" />
          <path d="M606 96 l13 -18 l13 18z" fill="#22182b" />
          <circle cx="619" cy="104" r="4" fill="#ffd38a" className="v-blink" />
          <path d="M0 202 Q100 178 200 196 T400 188 T600 194 T800 186 L800 225 L0 225Z" fill="#22182b" />
        </svg>
      </div>
    </Monitor>
  );
}

export function Tilt() {
  const tower = Array.from({ length: 22 }, (_, r) => r);
  return (
    <Monitor
      strip={
        <Strip caption="Side view: the camera stays put and pivots upward.">
          <g transform="translate(40 30)"><g className="v-tilt-cam" style={{ transformOrigin: '0 0' }}><Cam /></g></g>
          <rect x="110" y="-6" width="14" height="44" fill="#fff" opacity=".35" />
        </Strip>
      }
    >
      <div className="v-tilt absolute left-0 top-0 h-[450px] w-[400px]">
        <svg viewBox="0 0 400 450" className="h-full w-full">
          <defs><linearGradient id="tall-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e1630" /><stop offset="1" stopColor="#38558a" /></linearGradient></defs>
          <rect width="400" height="450" fill="url(#tall-sky)" />
          <circle cx="300" cy="60" r="16" fill="#e9eefb" />
          <rect x="150" y="60" width="100" height="390" fill="#121b33" />
          <rect x="196" y="10" width="8" height="50" fill="#121b33" />
          <circle cx="200" cy="10" r="4" fill="#f08a8a" className="v-blink" />
          {tower.map((r) => [0, 1, 2, 3, 4, 5].map((c) => (r * 5 + c * 3) % 4 < 2 && <rect key={`${r}-${c}`} x={160 + c * 14} y={72 + r * 16} width="8" height="8" fill="#f2c46d" opacity=".75" />))}
          <rect x="0" y="330" width="130" height="120" fill="#0d1528" />
          <rect x="270" y="300" width="130" height="150" fill="#0d1528" />
          <rect y="430" width="400" height="20" fill="#080d19" />
          <rect x="40" y="436" width="40" height="4" fill="#f2c46d" opacity=".5" />
        </svg>
      </div>
    </Monitor>
  );
}

function Repeat({ className, width, children }: { className: string; width: number; children: ReactNode }) {
  return (
    <div className={`absolute left-0 top-0 h-full ${className}`} style={{ width: width * 2 }}>
      <div className="absolute left-0 top-0 h-full" style={{ width }}>{children}</div>
      <div className="absolute top-0 h-full" style={{ width, left: width }}>{children}</div>
    </div>
  );
}

export function TrackingShot() {
  return (
    <Monitor
      strip={
        <Strip caption="The camera travels beside the walker at the same speed.">
          <line x1="0" y1="34" x2="150" y2="34" stroke="#fff" strokeOpacity=".2" strokeDasharray="3 5" className="v-track-ground" />
          <g transform="translate(60 26)"><Cam cone={false} /></g>
          <circle cx="90" cy="14" r="5" fill="#fff" opacity=".6" />
          <path d="M70 26 h40" stroke="#f2b46d" strokeOpacity=".5" markerEnd="" />
        </Strip>
      }
    >
      <Layer><rect width="400" height="225" fill="#e9a674" /><rect width="400" height="140" fill="#b9706a" opacity=".6" /></Layer>
      <Repeat className="v-track-far" width={400}><Layer><path d={DUSK.far} fill="#8a5a70" /></Layer></Repeat>
      <Repeat className="v-track-mid" width={400}>
        <Layer>
          <path d="M0 190 L400 190 L400 225 L0 225Z" fill="#5a3a58" />
          {[20, 90, 150, 240, 300, 370].map((x) => <path key={x} d={`M${x} 192 l14 -60 l14 60z`} fill="#4a2f4a" />)}
        </Layer>
      </Repeat>
      <Walker className="v-walk left-[180px] top-[112px] h-[92px] w-[40px]" />
      <Repeat className="v-track-fg" width={400}>
        <Layer>
          <rect y="206" width="400" height="19" fill="#22182b" />
          {[60, 260].map((x) => <rect key={x} x={x} y="60" width="16" height="165" fill="#1a1222" />)}
        </Layer>
      </Repeat>
    </Monitor>
  );
}

export function OrbitShot() {
  const pillars = Array.from({ length: 8 }, (_, k) => k * 45);
  return (
    <Monitor
      strip={
        <Strip caption="Top view: the camera circles the subject, always facing it.">
          <circle cx="75" cy="20" r="16" fill="none" stroke="#fff" strokeOpacity=".25" strokeDasharray="3 3" />
          <circle cx="75" cy="20" r="4" fill="#fff" opacity=".6" />
          <g className="v-orbit-cam" style={{ transformOrigin: '75px 20px' }}><g transform="translate(75 4) rotate(90)"><Cam cone={false} /></g></g>
        </Strip>
      }
    >
      <div className="absolute inset-0" style={{ background: 'linear-gradient(#2b2440, #6b4a66 70%, #2a2032 70%)' }} />
      <div className="absolute inset-0" style={{ perspective: 520, perspectiveOrigin: '50% 30%' }}>
        <div className="v-orbit absolute left-1/2 top-[150px] h-0 w-0" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute -left-[150px] -top-[150px] h-[300px] w-[300px] rounded-full border border-white/10 bg-white/[.04]" style={{ transform: 'rotateX(90deg)' }} />
          {pillars.map((a, k) => (
            <div key={a} className="absolute -left-[9px] -top-[86px] h-[86px] w-[18px]" style={{ transform: `rotateY(${a}deg) translateZ(140px)`, background: k % 2 ? '#3d2c4a' : '#54405f' }} />
          ))}
          {[0, 90, 180, 270].map((a, k) => (
            <div key={a} className="absolute -left-[26px] -top-[64px] h-[64px] w-[52px]" style={{ transform: `rotateY(${a}deg) translateZ(26px)`, background: ['#f2b46d', '#d88e5e', '#e8c08f', '#b8744c'][k] }}>
              {k === 0 && <span className="absolute inset-x-0 top-4 text-center text-[10px] font-bold text-[#3a2416]">FRONT</span>}
            </div>
          ))}
        </div>
      </div>
    </Monitor>
  );
}

export function CraneShot() {
  return (
    <Monitor
      strip={
        <Strip caption="Side view: the camera rises on a crane arm, revealing the valley.">
          <g className="v-crane-arm" style={{ transformOrigin: '30px 36px' }}>
            <line x1="30" y1="36" x2="90" y2="36" stroke="#fff" strokeOpacity=".4" strokeWidth="2" />
            <g transform="translate(96 36)"><Cam cone={false} /></g>
          </g>
          <rect x="24" y="34" width="12" height="6" fill="#fff" opacity=".4" />
        </Strip>
      }
    >
      <Dusk className="v-crane" />
      <div className="v-crane-grass absolute inset-x-0 bottom-0 h-[140px]">
        <svg viewBox="0 0 400 140" preserveAspectRatio="none" className="h-full w-full">
          {Array.from({ length: 30 }, (_, k) => <path key={k} d={`M${k * 14 - 6} 140 Q${k * 14} ${40 + (k % 4) * 14} ${k * 14 + 8} ${20 + (k % 3) * 20} Q${k * 14 + 6} 80 ${k * 14 + 10} 140Z`} fill={k % 2 ? '#140e19' : '#1b1322'} />)}
        </svg>
      </div>
    </Monitor>
  );
}

export function Handheld() {
  return (
    <Monitor
      strip={
        <Strip caption="An operator holds the camera, so it breathes, drifts and jolts.">
          <g transform="translate(60 22)"><Cam className="v-handheld-cam" /></g>
        </Strip>
      }
    >
      <Studio className="v-handheld" />
    </Monitor>
  );
}

export function PushInPullOut() {
  return (
    <Monitor
      strip={
        <Strip caption="The camera travels slowly toward the face, then back. The person grows faster than the wall.">
          <line x1="8" y1="30" x2="118" y2="30" stroke="#fff" strokeOpacity=".25" strokeDasharray="3 3" />
          <g transform="translate(0 20)"><Cam className="v-push-cam" /></g>
          <circle cx="135" cy="20" r="6" fill="#d9a581" opacity=".8" />
        </Strip>
      }
    >
      <Studio className="v-push" />
    </Monitor>
  );
}

export function DutchAngle() {
  return (
    <Monitor
      strip={
        <Strip caption="The camera rolls sideways so the horizon tips.">
          <g transform="translate(40 20)"><g className="v-dutch-cam"><rect x="-16" y="-10" width="32" height="20" rx="3" fill="none" stroke="#f2b46d" strokeWidth="2" /><circle r="5" fill="#f2b46d" /></g></g>
          <line x1="0" y1="20" x2="80" y2="20" stroke="#fff" strokeOpacity=".2" strokeDasharray="2 3" />
        </Strip>
      }
    >
      <City className="v-dutch" />
      <span className="v-dutch-level absolute left-2.5 top-2.5 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-white/85">Level</span>
      <span className="v-dutch-tilted absolute left-2.5 top-2.5 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-[#f2b46d]">Dutch 16°</span>
    </Monitor>
  );
}
