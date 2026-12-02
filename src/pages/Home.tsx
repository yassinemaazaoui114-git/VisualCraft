import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Search } from 'lucide-react';
import { categoriesFor, featured, recentlyAdded, sections, techniqueById, techniques, techniquesIn, type SectionId } from '../data';
import { Stage } from '../demos/Stage';
import { TechniqueGrid, TechniqueList, TechniqueRow } from '../components/TechniqueCard';
import { Button, ButtonLink, EmptyState, sectionColor } from '../components/ui';
import { formatWhen } from '../lib/format';
import { prefersReducedMotion } from '../lib/motion';
import { useUserData } from '../lib/store';
import { usePageTitle } from '../lib/title';
import { useSearch } from '../components/SearchPalette';

const pairs = [
  { said: 'the cards appear one after another', id: 'stagger-animation' },
  { said: 'the camera swings so fast it blurs into the next shot', id: 'whip-pan' },
  { said: 'a blurry see-through glass panel', id: 'glassmorphism' },
  { said: 'the background moves slower when I scroll', id: 'parallax-scrolling' },
  { said: 'the sun turns into the moon in the same spot', id: 'match-cut' },
];

function Translator() {
  const box = useRef<HTMLDivElement>(null);
  // Under reduced motion the sentence appears whole and only the dots change it.
  const [reduced] = useState(prefersReducedMotion);
  const [onScreen, setOnScreen] = useState(true);
  const [i, setI] = useState(0);
  const [chars, setChars] = useState(() => (reduced ? pairs[0].said.length : 0));
  const pair = pairs[i];
  const done = chars >= pair.said.length;
  const show = (k: number) => {
    setI(k);
    setChars(reduced ? pairs[k].said.length : 0);
  };
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (reduced || !onScreen) return;
    if (!done) {
      const t = setTimeout(() => setChars((c) => c + 1), 34);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setI((i + 1) % pairs.length);
      setChars(0);
    }, 5200);
    return () => clearTimeout(t);
  }, [chars, done, i, onScreen, reduced]);
  const t = techniqueById[pair.id];
  return (
    <div ref={box} className="relative">
      <div className="rounded-[28px] border border-line bg-plate/70 p-3 shadow-[0_50px_100px_-50px_rgba(0,0,0,.9)]">
        <div className="px-4 pb-4 pt-3">
          <div className="text-sm text-faint">You picture</div>
          <p className="mt-1 min-h-[2.6em] text-[21px] leading-snug text-paper">
            “{pair.said.slice(0, chars)}
            {!done && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[3px] animate-pulse bg-paper" />}
            {done && '”'}
          </p>
        </div>
        <div className="group relative overflow-hidden rounded-[20px] ring-1 ring-white/[.06]">
          <Stage key={t.id} id={t.id} />
          <Link to={`/t/${t.id}`} aria-label={`Open ${t.name}`} className="absolute inset-0 rounded-[20px]" />
        </div>
        <div className="flex items-end justify-between gap-4 px-4 pb-2 pt-4">
          <div className={`transition-[opacity,translate] duration-500 ease-out-soft ${done ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
            <div className="text-sm text-faint">It’s called</div>
            <div className="title-section mt-1" style={{ color: sectionColor(t.section) }}>{t.name}</div>
          </div>
          <div className="flex pb-1">
            {/* The visible dot is 6px; the button around it gives a 24px tap target. */}
            {pairs.map((p, k) => (
              <button key={p.id} onClick={() => show(k)} aria-label={`Show ${techniqueById[p.id].name}`} aria-current={k === i} className="group flex h-6 items-center px-[3px]">
                <span className={`block h-1.5 rounded-full transition-all duration-300 ${k === i ? 'w-5 bg-paper' : 'w-1.5 bg-faint/60 group-hover:bg-mute'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSearch() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const { open } = useSearch();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // With nothing typed, the palette offers examples and recent techniques.
        if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
        else open();
      }}
      className="group flex h-16 w-full max-w-[560px] items-center gap-3 rounded-2xl border border-line bg-plate pl-5 pr-2 transition-colors focus-within:border-faint"
    >
      <Search size={20} className="shrink-0 text-faint" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Describe it: “text slides up from nowhere”"
        aria-label="Describe the technique you have in mind"
        className="h-full min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-faint"
      />
      <Button type="submit" variant="primary" size="lg">Find it</Button>
    </form>
  );
}

function EntryCard({ section, demo }: { section: SectionId; demo: string }) {
  const s = sections[section];
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[28px] border border-line bg-plate transition-colors hover:border-faint/60" style={{ '--stretch-r': '28px' } as CSSProperties}>
      <div className="p-3 pb-0">
        <div className="overflow-hidden rounded-[20px]"><Stage id={demo} /></div>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="title-section" style={{ color: sectionColor(section) }}>
            <Link to={`/${section}`} className="stretched">{s.name}</Link>
          </h2>
          <span className="shrink-0 text-mute">{techniquesIn(section).length} techniques</span>
        </div>
        <p className="mt-3 max-w-[48ch] text-mute">{s.blurb}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {categoriesFor(section).map((c) => (
            <span key={c.id} className="rounded-full border border-line px-3 py-1 text-sm text-mute">{c.name}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Home() {
  const favorites = useUserData((d) => d.favorites);
  usePageTitle();
  const favs = favorites.slice(0, 4).map((id) => techniqueById[id]).filter(Boolean);
  return (
    <div className="space-y-28">
      <section className="grid items-center gap-14 pt-6 xl:grid-cols-[1fr_minmax(0,560px)]">
        <div>
          <h1 className="title-hero">
            You can picture it.
            <br />
            <span className="text-mute">Now find its name.</span>
          </h1>
          <p className="mt-7 max-w-[46ch] text-[19px] leading-relaxed text-mute">
            A visual dictionary of {techniques.length} frontend and video techniques. Describe what you see in your head, watch it move, and copy a precise prompt to build it.
          </p>
          <div className="mt-9"><HeroSearch /></div>
        </div>
        <Translator />
      </section>

      <section className="grid gap-7 lg:grid-cols-2">
        <EntryCard section="frontend" demo="bento-grid" />
        <EntryCard section="video" demo="dolly-in-out" />
      </section>

      <section>
        <div className="mb-8 flex items-end justify-between gap-6">
          <h2 className="title-section">Worth knowing first</h2>
          <p className="hidden max-w-[40ch] text-mute md:block">The techniques people describe most often and rarely know the name of.</p>
        </div>
        <TechniqueGrid items={featured} showSection />
      </section>

      <section className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="title-section mb-6">Recently added</h2>
          <TechniqueList>
            {recentlyAdded.map((t) => <TechniqueRow key={t.id} t={t} detail={t.summary} meta={formatWhen(t.added)} />)}
          </TechniqueList>
        </div>
        <div>
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="title-section">Your favorites</h2>
            {favorites.length > 0 && <Link to="/favorites" className="text-mute hover:text-paper">See all {favorites.length}</Link>}
          </div>
          {favs.length ? (
            <TechniqueList>
              {favs.map((t) => <TechniqueRow key={t.id} t={t} />)}
            </TechniqueList>
          ) : (
            <EmptyState compact icon={<Heart size={22} />} title="Tap the heart on any technique to keep it here" action={<ButtonLink to="/frontend">Browse frontend techniques</ButtonLink>}>
              Favorites stay on this device. No account needed.
            </EmptyState>
          )}
        </div>
      </section>
    </div>
  );
}
