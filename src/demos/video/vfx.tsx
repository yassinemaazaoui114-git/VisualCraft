import { City, Dusk, FH, FW, Sea, Studio, Walker } from './scenes';
import { Monitor } from './Monitor';
import { RGBSplit } from './transitions';
import { NOISE_URL } from '../frontend/effects';

const fx = (label: string) => [
  { label: 'FX', clips: [{ s: 0, e: 1, tone: 'd' as const, label }] },
  { label: 'V1', clips: [{ s: 0, e: 1, tone: 'a' as const, label: 'Footage' }] },
];

export function MotionBlur() {
  const lane = (blur: boolean) => (
    <div className="relative flex-1 overflow-hidden bg-[#2a2236]">
      <span className="absolute left-2.5 top-2.5 rounded bg-black/55 px-1.5 py-0.5 text-[9.5px] font-semibold text-white">{blur ? 'With motion blur' : 'No motion blur'}</span>
      <div className={blur ? 'v-mb-smooth absolute top-1/2 -mt-4' : 'v-mb-strobe absolute top-1/2 -mt-4'}>
        <span className={`block h-8 w-8 rounded-full bg-[#f2b46d] ${blur ? 'v-mb-streak' : ''}`} />
      </div>
    </div>
  );
  return (
    <Monitor duration={1.6} tracks={fx('Motion blur, 180° shutter')}>
      <svg width="0" height="0" className="absolute"><filter id="mb-x" x="-60%" width="220%"><feGaussianBlur stdDeviation="9 0" /></filter></svg>
      <div className="absolute inset-0 flex flex-col gap-px bg-black">
        {lane(false)}
        {lane(true)}
      </div>
    </Monitor>
  );
}

export function Glitch() {
  return (
    <Monitor duration={3} tracks={fx('Glitch')}>
      <RGBSplit r="v-gl-r" b="v-gl-b"><City /></RGBSplit>
      <div className="v-gl-slices absolute inset-0">
        <div className="absolute inset-0" style={{ clipPath: 'inset(22% 0 64% 0)' }}><City className="v-slice-1" /></div>
        <div className="absolute inset-0" style={{ clipPath: 'inset(60% 0 28% 0)' }}><City className="v-slice-2" /></div>
      </div>
      <div className="v-gl-scan pointer-events-none absolute inset-0" style={{ background: 'repeating-linear-gradient(0deg, rgba(255,255,255,.07) 0 1px, transparent 1px 3px)' }} />
    </Monitor>
  );
}

export function ChromaticAberration() {
  return (
    <Monitor duration={3} tracks={fx('Chromatic aberration')}>
      <RGBSplit r="v-ca-r" b="v-ca-b">
        <Studio />
        <div className="absolute inset-x-0 top-[24px] text-center text-[26px] font-extrabold tracking-tight text-white">FRINGE</div>
      </RGBSplit>
    </Monitor>
  );
}

export function FilmGrain() {
  return (
    <Monitor duration={4} tracks={[{ label: 'FX', clips: [{ s: 0.5, e: 1, tone: 'd', label: 'Grain on' }] }, { label: 'V1', clips: [{ s: 0, e: 1, tone: 'a', label: 'Footage' }] }]}>
      <Sea />
      <div className="v-grain-toggle absolute inset-0">
        <div className="absolute inset-0 bg-[#3a2a1a]/15 mix-blend-multiply" />
        <div className="d-grain absolute -inset-[100px] opacity-[.5] mix-blend-overlay" style={{ backgroundImage: NOISE_URL, backgroundSize: '160px' }} />
      </div>
      <span className="v-grain-off absolute left-2.5 top-2.5 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-white">Clean digital</span>
      <span className="v-grain-on absolute left-2.5 top-2.5 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-[#f2b46d]">35mm grain</span>
    </Monitor>
  );
}

export function LightLeaks() {
  return (
    <Monitor duration={4} tracks={fx('Light leak, screen blend')}>
      <Studio />
      <div className="v-leak absolute -inset-[60px] mix-blend-screen" style={{ background: 'radial-gradient(40% 60% at 20% 40%, rgba(255,120,40,.85), transparent 70%), radial-gradient(30% 50% at 35% 70%, rgba(255,60,60,.6), transparent 70%), radial-gradient(25% 35% at 10% 20%, rgba(255,210,120,.8), transparent 70%)' }} />
    </Monitor>
  );
}

export function Masking() {
  return (
    <Monitor duration={4.5} tracks={[{ label: 'V3', clips: [{ s: 0, e: 1, tone: 'c', label: 'Ridge (masked)' }] }, { label: 'V2', clips: [{ s: 0.1, e: 1, tone: 'd', label: 'Title' }] }]}>
      <Dusk
        between={
          <div className="v-mask-title absolute inset-x-0 top-0 text-center text-[54px] font-extrabold leading-none tracking-[-0.03em] text-white/95">ALTITUDE</div>
        }
      >
        <svg viewBox={`0 0 ${FW} ${FH}`} className="v-mask-outline pointer-events-none absolute inset-0 h-full w-full">
          <path d="M0 150 L40 128 L85 142 L130 110 L175 135 L220 118 L270 140 L320 108 L365 130 L400 120" fill="none" stroke="#7fcfb3" strokeWidth="1.5" strokeDasharray="4 3" />
        </svg>
      </Dusk>
    </Monitor>
  );
}

export function Rotoscoping() {
  return (
    <Monitor duration={6} tracks={[{ label: 'M1', clips: [{ s: 0, e: 1, tone: 'c', label: 'Roto mask, keyed every frame' }] }, { label: 'V1', clips: [{ s: 0, e: 1, tone: 'a', label: 'Footage' }] }]}>
      <div className="v-roto-bg absolute inset-0"><Dusk /></div>
      <div className="v-roto-fill absolute inset-0 bg-[#121016]" />
      <div className="v-roto-move absolute top-[110px] h-[96px] w-[44px]">
        <Walker className="v-walk inset-0 h-full w-full" />
        <svg viewBox="0 0 44 96" className="v-roto-line absolute -inset-[4px] h-[104px] w-[52px] overflow-visible">
          <path d="M22 0 C32 0 34 12 30 20 C38 24 38 40 36 58 L34 96 L10 96 L8 58 C6 40 6 24 14 20 C10 12 12 0 22 0Z" fill="none" stroke="#7fcfb3" strokeWidth="1.4" strokeDasharray="3 2" />
          {[[22, 0], [30, 20], [36, 58], [34, 96], [10, 96], [8, 58], [14, 20]].map(([x, y]) => <rect key={`${x}-${y}`} x={x - 2} y={y - 2} width="4" height="4" fill="#7fcfb3" />)}
        </svg>
      </div>
      <span className="v-roto-tag absolute left-2.5 top-2.5 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-[#7fcfb3]">Background removed</span>
    </Monitor>
  );
}

export function SplitScreenVideo() {
  return (
    <Monitor duration={5} tracks={[{ label: 'V2', clips: [{ s: 0.1, e: 1, tone: 'a', label: 'Valley (right half)' }] }, { label: 'V1', clips: [{ s: 0, e: 1, tone: 'b', label: 'City (left half)' }] }]}>
      <City style={{ transform: 'translateX(-22%)' }} />
      <div className="v-split absolute inset-0 overflow-hidden">
        <Dusk style={{ transform: 'translateX(18%)' }} />
      </div>
      <div className="v-split-line absolute inset-y-0 w-[3px] bg-white" />
    </Monitor>
  );
}

