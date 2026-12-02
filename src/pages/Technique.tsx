import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info, Pause, Play, RotateCcw } from 'lucide-react';
import { categoryById, sections, techniqueById, techniquesIn } from '../data';
import { Stage } from '../demos/Stage';
import { prefersReducedMotion } from '../lib/motion';
import { modalOpen } from '../lib/modal';
import { TechniqueGrid } from '../components/TechniqueCard';
import { Button, CollectionPicker, CopyButton, FavoriteButton, LearnedButton, PageHeader, sectionColor } from '../components/ui';
import { actions, useUserData } from '../lib/store';
import { usePageTitle } from '../lib/title';
import { NotFound } from './NotFound';

const speeds = [0.25, 0.5, 1, 2];

// The demo and its controls fit the first screen: the demo narrows on short viewports (340px is the
// header above it plus the controls below), but never below 520px wide.
const DEMO_MAX = 'max(520px, calc((100svh - 340px) * 1.6))';

/** Page keys, by lowercase `KeyboardEvent.key`. Typing, the demo's own controls and open modals keep their keys. */
function useShortcuts(keys: Record<string, () => void>) {
  const current = useRef(keys);
  current.current = keys;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || modalOpen()) return;
      if (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable], [role=region]')) return;
      const run = current.current[e.key.toLowerCase()];
      if (!run) return;
      e.preventDefault();
      run();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
}

function Notes({ id }: { id: string }) {
  const saved = useUserData((d) => d.notes[id] ?? '');
  const [text, setText] = useState(saved);
  const [state, setState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>();
  // Follow edits from another tab, unless this one has a save pending.
  useEffect(() => {
    if (!timer.current) setText(saved);
  }, [saved]);
  const onChange = (v: string) => {
    setText(v);
    setState('saving');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      timer.current = undefined;
      actions.setNote(id, v);
      setState('saved');
    }, 400);
  };
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor="notes" className="font-semibold">Your notes</label>
        <span className="text-xs text-faint">{state === 'saving' ? 'Saving…' : state === 'saved' ? 'Saved on this device' : ''}</span>
      </div>
      <textarea
        id="notes"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Where did you see it? What would you use it for?"
        rows={4}
        className="w-full resize-y rounded-2xl border border-line bg-dusk p-4 text-[15px] leading-relaxed outline-none placeholder:text-faint focus:border-faint"
      />
    </div>
  );
}

export function TechniquePage() {
  const { id = '' } = useParams();
  const t = techniqueById[id];
  // Under reduced motion the demo waits for Play instead of starting on its own.
  const [reduced] = useState(prefersReducedMotion);
  const [playing, setPlaying] = useState(!reduced);
  const [speed, setSpeed] = useState(1);
  const [run, setRun] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (t) actions.visit(t.id);
    setPlaying(!reduced);
    setSpeed(1);
  }, [t, reduced]);
  usePageTitle(t?.name ?? 'Not in the library');

  const list = t ? techniquesIn(t.section) : [];
  const idx = list.findIndex((x) => x.id === t?.id);
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];
  const restart = () => {
    setRun((r) => r + 1);
    setPlaying(true);
  };
  useShortcuts(t ? {
    k: () => setPlaying((p) => !p),
    r: restart,
    arrowleft: () => navigate(`/t/${prev.id}`),
    arrowright: () => navigate(`/t/${next.id}`),
  } : {});

  if (!t) return <NotFound />;

  const related = t.related.map((r) => techniqueById[r]).filter(Boolean);
  const color = sectionColor(t.section);

  return (
    <article>
      <PageHeader
        title={t.name}
        color={color}
        back={[
          { to: `/${t.section}`, label: sections[t.section].name },
          { to: `/${t.section}?category=${t.category}`, label: categoryById[t.category].name },
        ]}
      >
        {t.aliases?.length ? `Also called ${t.aliases.join(', ')}` : null}
      </PageHeader>

      <div className="grid gap-10 xl:grid-cols-[minmax(0,var(--demo-max))_minmax(380px,1fr)]" style={{ ['--demo-max' as string]: DEMO_MAX }}>
        <div className="max-w-(--demo-max)">
          <div className="overflow-hidden rounded-[24px] ring-1 ring-white/[.08]">
            <Stage id={t.id} playing={playing} speed={speed} runKey={run} interactive />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button onClick={() => setPlaying((p) => !p)} variant="primary" title={`${playing ? 'Pause' : 'Play'} (K)`} aria-keyshortcuts="K">
              {playing ? <Pause size={15} /> : <Play size={15} />}
              {playing ? 'Pause' : 'Play'}
            </Button>
            <Button onClick={restart} title="Restart (R)" aria-keyshortcuts="R">
              <RotateCcw size={15} /> Restart
            </Button>
            <div className="ml-auto flex items-center gap-1 rounded-full border border-line p-1" role="group" aria-label="Playback speed">
              {speeds.map((s) => (
                <button key={s} onClick={() => setSpeed(s)} aria-pressed={speed === s} className={`h-8 rounded-full px-3 text-sm tabular-nums transition-colors ${speed === s ? 'bg-raised text-paper' : 'text-faint hover:text-paper'}`}>
                  {s}×
                </button>
              ))}
            </div>
          </div>
          {t.demoNote && <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-mute">{t.demoNote}</p>}
          {t.limitation && (
            <p className="mt-4 flex gap-2.5 rounded-2xl border border-line px-4 py-3 text-sm text-mute">
              <Info size={16} className="mt-0.5 shrink-0 text-faint" /> {t.limitation}
            </p>
          )}
        </div>

        <aside className="space-y-7">
          <p className="text-[21px] leading-relaxed">{t.explanation}</p>
          <div className="flex flex-wrap gap-2">
            <FavoriteButton id={t.id} size="lg" />
            <LearnedButton id={t.id} />
            <CollectionPicker id={t.id} />
          </div>
          <Notes key={t.id} id={t.id} />
        </aside>
      </div>

      <div className="mt-20 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <section>
          <h2 className="title-sub mb-3">How it works</h2>
          <p className="max-w-[62ch] text-[17px] leading-relaxed text-mute">{t.howItWorks}</p>
        </section>
        <section>
          <h2 className="title-sub mb-3">When to use it</h2>
          <p className="max-w-[62ch] text-[17px] leading-relaxed text-mute">{t.whenToUse}</p>
        </section>
        <section className="lg:col-span-2">
          <h2 className="title-sub mb-4">Common variations</h2>
          <div className="flex flex-wrap gap-2">
            {t.variations.map((v) => (
              <span key={v} className="rounded-full border border-line px-4 py-2 text-[15px]">{v}</span>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-16 rounded-[28px] border border-line bg-plate p-7 md:p-9" style={{ ['--accent' as string]: color }}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="title-sub">Ask an AI to build it</h2>
            <p className="mt-1 text-mute">Paste this into your assistant, then adjust the numbers to taste.</p>
          </div>
          <CopyButton text={t.prompt} />
        </div>
        <blockquote className="border-l-2 pl-5 text-[19px] leading-relaxed" style={{ borderColor: color }}>{t.prompt}</blockquote>
      </section>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="title-section mb-8">Related techniques</h2>
          <TechniqueGrid items={related} showSection={(r) => r.section !== t.section} />
        </section>
      )}

      <nav className="mt-24 grid gap-4 border-t border-line pt-8 sm:grid-cols-2" aria-label="More techniques">
        <Link to={`/t/${prev.id}`} title="Previous technique (←)" aria-keyshortcuts="ArrowLeft" className="group rounded-2xl p-4 hover:bg-plate">
          <span className="flex items-center gap-2 text-sm text-faint"><ArrowLeft size={15} /> Previous</span>
          <span className="mt-1 block text-[21px] font-semibold group-hover:text-[var(--accent)]">{prev.name}</span>
          <span className="mt-0.5 block text-sm text-mute">{categoryById[prev.category].name}</span>
        </Link>
        <Link to={`/t/${next.id}`} title="Next technique (→)" aria-keyshortcuts="ArrowRight" className="group rounded-2xl p-4 text-right hover:bg-plate">
          <span className="flex items-center justify-end gap-2 text-sm text-faint">Next <ArrowRight size={15} /></span>
          <span className="mt-1 block text-[21px] font-semibold group-hover:text-[var(--accent)]">{next.name}</span>
          <span className="mt-0.5 block text-sm text-mute">{categoryById[next.category].name}</span>
        </Link>
      </nav>
    </article>
  );
}
