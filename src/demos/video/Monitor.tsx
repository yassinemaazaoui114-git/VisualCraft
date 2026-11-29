import type { ReactNode } from 'react';

export const TONES = {
  a: '#f2b46d',
  b: '#8fa7e6',
  c: '#7fcfb3',
  d: '#e89a9a',
  audio: '#b9a6e8',
};

export interface Clip {
  s: number;
  e: number;
  tone: keyof typeof TONES;
  label?: string;
  wave?: boolean;
}

export interface Track {
  label: string;
  clips: Clip[];
}

interface MonitorProps {
  children: ReactNode;
  /** Loop length in seconds; drives the CSS playhead. */
  duration?: number;
  tracks?: Track[];
  /** Replaces the timeline with a custom strip (camera diagrams, graphs). */
  strip?: ReactNode;
  /** JS-controlled playhead position from 0 to 1. */
  progress?: number;
  frameClass?: string;
}

const bars = Array.from({ length: 40 }, (_, k) => 3 + Math.abs(Math.sin(k * 1.7) * Math.cos(k * 0.6)) * 7);

function ClipBox({ c }: { c: Clip }) {
  const color = TONES[c.tone];
  return (
    <div
      className="absolute inset-y-0 overflow-hidden rounded-[3px] border"
      style={{ left: `${c.s * 100}%`, width: `calc(${(c.e - c.s) * 100}% - 2px)`, background: `${color}33`, borderColor: `${color}88` }}
    >
      {c.wave ? (
        <div className="absolute inset-0 flex items-center gap-[2px] px-1">
          {bars.map((h, k) => <span key={k} className="w-[2px] shrink-0 rounded-full" style={{ height: h, background: `${color}cc` }} />)}
        </div>
      ) : (
        <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[8.5px] font-semibold" style={{ color }}>{c.label}</span>
      )}
    </div>
  );
}

export function Monitor({ children, duration = 4, tracks, strip, progress, frameClass = '' }: MonitorProps) {
  const head = progress === undefined ? { animation: `v-playhead ${duration}s linear infinite` } : { left: `${progress * 100}%` };
  return (
    <div className="absolute inset-0 bg-[#121016]">
      <div className={`absolute left-[40px] top-[12px] h-[225px] w-[400px] overflow-hidden rounded-[6px] bg-black ring-1 ring-white/10 ${frameClass}`}>{children}</div>
      <div className="absolute left-[40px] top-[245px] h-[47px] w-[400px]">
        {strip ?? (
          <div className="relative flex h-full flex-col justify-center gap-[3px]">
            {tracks?.map((t) => (
              <div key={t.label} className="relative flex h-[14px] items-center">
                <span className="absolute -left-[26px] w-[20px] text-right text-[8px] font-semibold text-white/35">{t.label}</span>
                <div className="relative h-full flex-1">
                  {t.clips.map((c, k) => <ClipBox key={k} c={c} />)}
                </div>
              </div>
            ))}
            <div className="pointer-events-none absolute -bottom-px -top-px w-px bg-white" style={head}>
              <span className="absolute -left-[3px] -top-[3px] h-[7px] w-[7px] rotate-45 bg-white" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Small label pinned to the corner of the frame. */
export function Tag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`absolute left-2.5 top-2.5 z-30 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-white/85 backdrop-blur-sm ${className}`}>{children}</span>;
}
