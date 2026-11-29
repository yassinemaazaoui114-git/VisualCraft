import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { demos } from './registry';
import { CANVAS_H, CANVAS_W, DemoContext } from './runtime';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { prefersReducedMotion } from '../lib/motion';
import { techniqueById } from '../data';

interface StageProps {
  id: string;
  /** Controlled play state. When omitted the stage plays while on screen. */
  playing?: boolean;
  speed?: number;
  className?: string;
  /** Changing this remounts the demo, restarting it. */
  runKey?: number;
  /**
   * Only the technique page lets people use a demo. Everywhere else the canvas is inert: out of the
   * tab order and the accessibility tree, and clicks fall through to the link that sits over the plate.
   */
  interactive?: boolean;
}

/** Fills the canvas when a demo throws, so one broken demo doesn't take the page with it. */
function DemoError() {
  return <div className="flex h-full items-center justify-center px-10 text-center text-[17px] text-mute">This demo couldn’t be shown.</div>;
}

export function Stage({ id, playing, speed = 1, className = '', runKey = 0, interactive = false }: StageProps) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced] = useState(prefersReducedMotion);

  useLayoutEffect(() => {
    const el = frame.current!;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / CANVAS_W));
    ro.observe(el);
    setScale(el.clientWidth / CANVAS_W);
    return () => ro.disconnect();
  }, []);

  // React 18 doesn't know the inert attribute, so it is set on the element.
  useLayoutEffect(() => {
    canvas.current!.inert = !interactive;
  }, [interactive]);

  // Under reduced motion a preview plays on hover. A link laid over the plate takes the pointer,
  // so hover is read from the host's `group` element when there is one.
  useEffect(() => {
    if (!reduced) return;
    const el = frame.current!.closest<HTMLElement>('.group') ?? frame.current!;
    const on = () => setHovered(true);
    const off = () => setHovered(false);
    el.addEventListener('mouseenter', on);
    el.addEventListener('mouseleave', off);
    return () => {
      el.removeEventListener('mouseenter', on);
      el.removeEventListener('mouseleave', off);
    };
  }, [reduced]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setOnScreen(e.isIntersecting);
      if (e.isIntersecting) setMounted(true);
    }, { rootMargin: '120px' });
    io.observe(frame.current!);
    return () => io.disconnect();
  }, []);

  const auto = reduced ? hovered : true;
  const active = onScreen && (playing ?? auto);

  // CSS animations follow the speed control through the Web Animations API.
  useEffect(() => {
    const el = canvas.current;
    if (!el || !mounted) return;
    const apply = () => el.getAnimations({ subtree: true }).forEach((a) => (a.playbackRate = speed));
    apply();
    if (speed === 1) return;
    const t = setInterval(apply, 300);
    return () => clearInterval(t);
  }, [speed, mounted, runKey]);

  const Demo = demos[id];

  return (
    <div
      ref={frame}
      className={`plate relative aspect-[16/10] w-full overflow-hidden ${className}`}
      // A preview sits next to the technique's name, which is its text alternative.
      {...(interactive ? { role: 'region', 'aria-label': `${techniqueById[id]?.name ?? 'Technique'} demo` } : { 'aria-hidden': true })}
    >
      <DemoContext.Provider value={{ playing: active, speed, scale }}>
        <div
          ref={canvas}
          className={`vc-canvas absolute left-0 top-0 ${active ? '' : 'vc-paused'}`}
          // Hidden while off screen: a paused demo's layers, filters and blend modes still cost paint time.
          style={{ width: CANVAS_W, height: CANVAS_H, transform: `scale(${scale})`, transformOrigin: '0 0', visibility: scale && onScreen ? 'visible' : 'hidden' }}
        >
          {mounted && Demo ? (
            <ErrorBoundary key={`${id}:${runKey}`} fallback={<DemoError />}>
              <Demo key={runKey} />
            </ErrorBoundary>
          ) : null}
        </div>
      </DemoContext.Provider>
    </div>
  );
}
