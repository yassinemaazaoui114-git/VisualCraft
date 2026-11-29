import { createContext, useContext, useEffect, useRef, useState } from 'react';

export const CANVAS_W = 480;
export const CANVAS_H = 300;

export interface DemoState {
  playing: boolean;
  speed: number;
  /** Size of one canvas pixel on screen, for pointer maths. */
  scale: number;
}

export const DemoContext = createContext<DemoState>({ playing: true, speed: 1, scale: 1 });

export const useDemo = () => useContext(DemoContext);

/** Runs `tick` every frame with demo time in seconds, honouring pause and speed. */
export function useLoop(tick: (t: number, dt: number) => void) {
  const { playing, speed } = useDemo();
  const time = useRef(0);
  const cb = useRef(tick);
  cb.current = tick;
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed;
      last = now;
      time.current += dt;
      cb.current(time.current, dt);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);
}

/** A counter that advances every `ms`, for step-based component demos. */
export function useCycle(count: number, ms: number, enabled = true) {
  const { playing, speed } = useDemo();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!playing || !enabled) return;
    const id = setInterval(() => setI((v) => (v + 1) % count), ms / speed);
    return () => clearInterval(id);
  }, [playing, speed, count, ms, enabled]);
  return [i, setI] as const;
}

/** Converts a pointer event to canvas coordinates. */
export function canvasPoint(e: { clientX: number; clientY: number }, el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return { x: ((e.clientX - r.left) / r.width) * el.offsetWidth, y: ((e.clientY - r.top) / r.height) * el.offsetHeight };
}

export function FakeCursor({ x, y, pressed = false, visible = true }: { x: number; y: number; pressed?: boolean; visible?: boolean }) {
  return (
    <svg
      width="18"
      height="22"
      viewBox="0 0 18 22"
      className="pointer-events-none absolute left-0 top-0 z-50 drop-shadow-[0_2px_3px_rgba(0,0,0,.45)] transition-opacity duration-200"
      style={{ transform: `translate(${x}px, ${y}px) scale(${pressed ? 0.85 : 1})`, opacity: visible ? 1 : 0 }}
    >
      <path d="M1.5 1.5 L1.5 17 L5.6 13.2 L8.6 20 L11.4 18.8 L8.5 12.2 L14 12.2 Z" fill="#fff" stroke="#16141c" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
