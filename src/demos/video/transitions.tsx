import type { ReactNode } from 'react';
import { City, DUSK, Dusk, FH, FW, Studio } from './scenes';
import { Monitor, type Track } from './Monitor';

const ab = (split = 0.5, a = 'A  Valley', b = 'B  City'): Track[] => [
  { label: 'V1', clips: [{ s: 0, e: split, tone: 'a', label: a }, { s: split, e: 1, tone: 'b', label: b }] },
];

/** Renders its children once per color channel and recombines them, so channels can be offset. */
export function RGBSplit({ children, r = '', b = '', className = '' }: { children: ReactNode; r?: string; b?: string; className?: string }) {
  return (
    <div className={`absolute inset-0 isolate bg-black ${className}`}>
      <svg width="0" height="0" className="absolute">
        <filter id="ch-r"><feColorMatrix values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
        <filter id="ch-g"><feColorMatrix values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
        <filter id="ch-b"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" /></filter>
      </svg>
      <div className={`absolute inset-0 mix-blend-screen ${r}`} style={{ filter: 'url(#ch-r)' }}>{children}</div>
      <div className="absolute inset-0 mix-blend-screen" style={{ filter: 'url(#ch-g)' }}>{children}</div>
      <div className={`absolute inset-0 mix-blend-screen ${b}`} style={{ filter: 'url(#ch-b)' }}>{children}</div>
    </div>
  );
}

export function Cut() {
  return (
    <Monitor duration={4} tracks={ab()}>
      <Dusk className="v-drift" />
      <City className="v-cut-b v-drift" />
    </Monitor>
  );
}

export function JumpCut() {
  return (
    <Monitor
      duration={4.5}
      tracks={[
        { label: 'V1', clips: [{ s: 0, e: 0.333, tone: 'c', label: 'Take 1' }, { s: 0.333, e: 0.666, tone: 'c', label: 'Take 1 +4s' }, { s: 0.666, e: 1, tone: 'c', label: 'Take 1 +9s' }] },
      ]}
    >
      <Studio personClass="v-jump" />
    </Monitor>
  );
}

export function MatchCut() {
  return (
    <Monitor duration={4} tracks={ab(0.5, 'A  Sunset', 'B  Moonrise')}>
      <Dusk className="v-match-a" />
      <City className="v-match-b" />
      <svg viewBox={`0 0 ${FW} ${FH}`} className="v-match-ring absolute inset-0 h-full w-full">
        <circle cx="250" cy="112" r="30" fill="none" stroke="#fff" strokeWidth="1.2" strokeDasharray="4 4" />
      </svg>
    </Monitor>
  );
}

export function CrossDissolve() {
  return (
    <Monitor
      duration={4}
      tracks={[
        { label: 'V2', clips: [{ s: 0.35, e: 1, tone: 'b', label: 'B  City' }] },
        { label: 'V1', clips: [{ s: 0, e: 0.65, tone: 'a', label: 'A  Valley' }] },
      ]}
    >
      <Dusk className="v-drift" />
      <City className="v-dissolve-b v-drift" />
    </Monitor>
  );
}

export function FadeToBlack() {
  return (
    <Monitor duration={4.5} tracks={ab()}>
      <Dusk className="v-ftb-a" />
      <City className="v-ftb-b" />
    </Monitor>
  );
}

export function WhipPan() {
  return (
    <Monitor duration={4} tracks={ab()}>
      <svg width="0" height="0" className="absolute"><filter id="whip-blur" x="-20%" width="140%"><feGaussianBlur stdDeviation="22 0" /></filter></svg>
      <Dusk className="v-whip-a" />
      <City className="v-whip-b" />
    </Monitor>
  );
}

export function ZoomTransition() {
  return (
    <Monitor duration={4} tracks={ab()}>
      <Dusk className="v-zoom-a" style={{ transformOrigin: '62% 50%' }} />
      <City className="v-zoom-b" />
    </Monitor>
  );
}

export function MaskTransition() {
  return (
    <Monitor duration={4.5} tracks={ab(0.55)}>
      <Dusk />
      <City className="v-mask-b" />
      <div className="v-mask-pillar absolute inset-y-0 w-[64px]" style={{ background: 'linear-gradient(90deg,#0b0a0f,#1d1a22 40%,#0b0a0f)' }} />
    </Monitor>
  );
}

export function GlitchTransition() {
  return (
    <Monitor duration={4} tracks={ab()}>
      <Dusk className="v-glitch-a" />
      <div className="v-glitch-show absolute inset-0">
        <RGBSplit r="v-glitch-r" b="v-glitch-bl"><City /></RGBSplit>
      </div>
      <div className="v-glitch-slices absolute inset-0">
        <div className="absolute inset-0" style={{ clipPath: 'inset(18% 0 66% 0)' }}><City className="v-slice-1" /></div>
        <div className="absolute inset-0" style={{ clipPath: 'inset(52% 0 34% 0)' }}><Dusk className="v-slice-2" /></div>
        <div className="absolute inset-0" style={{ clipPath: 'inset(74% 0 12% 0)' }}><City className="v-slice-3" /></div>
      </div>
    </Monitor>
  );
}

const svgUrl = (body: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${FW} ${FH}' preserveAspectRatio='none'>${body}</svg>`)}")`;

// Masks shaped like the valley's brightness: sky first, then far ridges, then everything.
const skyMask = svgUrl(`<path d='${DUSK.far.replace('L400 225 L0 225Z', 'L400 0 L0 0Z')}' fill='black'/>`);
const farMask = svgUrl(`<path d='${DUSK.mid.replace('L400 225 L0 225Z', 'L400 0 L0 0Z')}' fill='black'/>`);

export function LumaFade() {
  const m = (url: string) => ({ WebkitMaskImage: url, maskImage: url, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' });
  return (
    <Monitor duration={4.5} tracks={[{ label: 'V2', clips: [{ s: 0.3, e: 1, tone: 'b', label: 'B  City' }] }, { label: 'V1', clips: [{ s: 0, e: 0.68, tone: 'a', label: 'A  Valley' }] }]}>
      <Dusk />
      <div className="v-luma-1 absolute inset-0" style={m(skyMask)}><City /></div>
      <div className="v-luma-2 absolute inset-0" style={m(farMask)}><City /></div>
      <City className="v-luma-3" />
    </Monitor>
  );
}
