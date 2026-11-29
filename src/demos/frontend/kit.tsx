import type { ReactNode } from 'react';

/** A small app window that frames most frontend plates. */
export function Window({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className="absolute inset-x-[26px] bottom-[18px] top-[18px] flex flex-col overflow-hidden rounded-xl border border-[var(--d-line)] bg-[var(--d-bg)] shadow-[0_20px_50px_-20px_rgba(0,0,0,.6)]">
      <div className="flex h-[22px] shrink-0 items-center gap-1.5 border-b border-[var(--d-line)] bg-[var(--d-panel)] px-2.5">
        {[0, 1, 2].map((k) => <span key={k} className="h-[7px] w-[7px] rounded-full bg-[var(--d-raise)]" />)}
      </div>
      <div className={`relative min-h-0 flex-1 ${className}`}>{children}</div>
    </div>
  );
}

export function Readout({ children }: { children: ReactNode }) {
  return (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--d-line)] bg-[var(--d-panel)] px-3 py-1 text-[11px] tabular-nums text-[var(--d-mute)]">
      {children}
    </div>
  );
}

export function Lines({ widths, className = '' }: { widths: number[]; className?: string }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {widths.map((w, k) => <div key={k} className="h-2.5 rounded bg-[var(--d-soft)]" style={{ width: w }} />)}
    </div>
  );
}
