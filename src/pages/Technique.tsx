import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info, Pause, Play, RotateCcw } from 'lucide-react';
import { categoryById, sections, techniqueById, techniquesIn } from '../data';
import { Stage } from '../demos/Stage';
import { TechniqueCard } from '../components/TechniqueCard';
import { CollectionPicker, CopyButton, FavoriteButton, LearnedButton } from '../components/ui';
import { actions, useUserData } from '../lib/store';
import { NotFound } from './NotFound';

const speeds = [0.25, 0.5, 1, 2];

function Notes({ id }: { id: string }) {
  const saved = useUserData((d) => d.notes[id] ?? '');
  const [text, setText] = useState(saved);
  const [state, setState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const onChange = (v: string) => {
    setText(v);
    setState('saving');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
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
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (t) actions.visit(t.id);
    setPlaying(true);
    setSpeed(1);
    window.scrollTo({ top: 0 });
  }, [t]);

  if (!t) return <NotFound />;

  const list = techniquesIn(t.section);
  const idx = list.findIndex((x) => x.id === t.id);
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];
  const related = t.related.map((r) => techniqueById[r]).filter(Boolean);
  const color = t.section === 'frontend' ? 'var(--color-iris)' : 'var(--color-tungsten)';

  return (
    <article>
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-[15px] text-mute" aria-label="Breadcrumb">
        <Link to={`/${t.section}`} className="hover:text-paper">{sections[t.section].name}</Link>
        <span className="text-faint">/</span>
        <Link to={`/${t.section}?category=${t.category}`} className="hover:text-paper">{categoryById[t.category].name}</Link>
      </nav>

      <header className="mb-10 max-w-[900px]">
        <h1 className="display text-[clamp(52px,7.5vw,104px)] font-extrabold" style={{ color }}>{t.name}</h1>
        {t.aliases?.length ? <p className="mt-4 text-[17px] text-mute">Also called {t.aliases.join(', ')}</p> : null}
      </header>

      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <div className="overflow-hidden rounded-[24px] ring-1 ring-white/[.08]">
            <Stage id={t.id} playing={playing} speed={speed} runKey={run} />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button onClick={() => setPlaying((p) => !p)} className="inline-flex h-10 items-center gap-2 rounded-full bg-paper px-4 text-sm font-semibold text-dusk active:scale-[.97]">
              {playing ? <Pause size={15} /> : <Play size={15} />}
              {playing ? 'Pause' : 'Play'}
            </button>
            <button onClick={() => { setRun((r) => r + 1); setPlaying(true); }} className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm hover:bg-raised">
              <RotateCcw size={15} /> Restart
            </button>
            <div className="ml-auto flex items-center gap-1 rounded-full border border-line p-1" role="group" aria-label="Playback speed">
              {speeds.map((s) => (
                <button key={s} onClick={() => setSpeed(s)} aria-pressed={speed === s} className={`h-8 rounded-full px-3 text-sm tabular-nums transition-colors ${speed === s ? 'bg-raised text-paper' : 'text-faint hover:text-paper'}`}>
                  {s}×
                </button>
              ))}
            </div>
          </div>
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
          <h2 className="mb-3 text-[24px] font-semibold">How it works</h2>
          <p className="max-w-[62ch] text-[17px] leading-relaxed text-mute">{t.howItWorks}</p>
        </section>
        <section>
          <h2 className="mb-3 text-[24px] font-semibold">When to use it</h2>
          <p className="max-w-[62ch] text-[17px] leading-relaxed text-mute">{t.whenToUse}</p>
        </section>
        <section className="lg:col-span-2">
          <h2 className="mb-4 text-[24px] font-semibold">Common variations</h2>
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
            <h2 className="text-[24px] font-semibold">Ask an AI to build it</h2>
            <p className="mt-1 text-mute">Paste this into your assistant, then adjust the numbers to taste.</p>
          </div>
          <CopyButton text={t.prompt} />
        </div>
        <blockquote className="border-l-2 pl-5 text-[19px] leading-relaxed" style={{ borderColor: color }}>{t.prompt}</blockquote>
      </section>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="display mb-8 text-[44px] font-extrabold">Related techniques</h2>
          <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((r) => <TechniqueCard key={r.id} t={r} showSection={r.section !== t.section} />)}
          </div>
        </section>
      )}

      <nav className="mt-24 grid gap-4 border-t border-line pt-8 sm:grid-cols-2" aria-label="More techniques">
        <Link to={`/t/${prev.id}`} className="group rounded-2xl p-4 hover:bg-plate">
          <span className="flex items-center gap-2 text-sm text-faint"><ArrowLeft size={15} /> Previous</span>
          <span className="mt-1 block text-[21px] font-semibold group-hover:text-[var(--accent)]">{prev.name}</span>
        </Link>
        <Link to={`/t/${next.id}`} className="group rounded-2xl p-4 text-right hover:bg-plate">
          <span className="flex items-center justify-end gap-2 text-sm text-faint">Next <ArrowRight size={15} /></span>
          <span className="mt-1 block text-[21px] font-semibold group-hover:text-[var(--accent)]">{next.name}</span>
        </Link>
      </nav>
    </article>
  );
}
