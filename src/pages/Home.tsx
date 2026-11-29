import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Search } from 'lucide-react';
import { categoriesFor, featured, recentlyAdded, sections, techniqueById, techniques, techniquesIn, type SectionId } from '../data';
import { Stage } from '../demos/Stage';
import { TechniqueGrid } from '../components/TechniqueCard';
import { CategoryLabel } from '../components/ui';
import { useUserData } from '../lib/store';

const pairs = [
  { said: 'the cards appear one after another', id: 'stagger-animation' },
  { said: 'the camera swings so fast it blurs into the next shot', id: 'whip-pan' },
  { said: 'a blurry see-through glass panel', id: 'glassmorphism' },
  { said: 'the background moves slower when I scroll', id: 'parallax-scrolling' },
  { said: 'the sun turns into the moon in the same spot', id: 'match-cut' },
];

function Translator() {
  const [i, setI] = useState(0);
  const [chars, setChars] = useState(0);
  const pair = pairs[i];
  const done = chars >= pair.said.length;
  useEffect(() => {
    if (!done) {
      const t = setTimeout(() => setChars((c) => c + 1), 34);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setI((v) => (v + 1) % pairs.length);
      setChars(0);
    }, 5200);
    return () => clearTimeout(t);
  }, [chars, done]);
  const t = techniqueById[pair.id];
  return (
    <div className="relative">
      <div className="rounded-[28px] border border-line bg-plate/70 p-3 shadow-[0_50px_100px_-50px_rgba(0,0,0,.9)]">
        <div className="px-4 pb-4 pt-3">
          <div className="text-sm text-faint">You picture</div>
          <p className="mt-1 min-h-[2.6em] text-[21px] leading-snug text-paper">
            “{pair.said.slice(0, chars)}
            {!done && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[3px] animate-pulse bg-paper" />}
            {done && '”'}
          </p>
        </div>
        <Link to={`/t/${t.id}`} className="block overflow-hidden rounded-[20px] ring-1 ring-white/[.06]">
          <Stage key={t.id} id={t.id} />
        </Link>
        <div className="flex items-end justify-between gap-4 px-4 pb-2 pt-4">
          <div className={`transition-[opacity,translate] duration-500 ease-out-soft ${done ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
            <div className="text-sm text-faint">It’s called</div>
            <div className="display mt-1 text-[38px] font-extrabold" style={{ color: t.section === 'frontend' ? 'var(--color-iris)' : 'var(--color-tungsten)' }}>{t.name}</div>
          </div>
          <div className="flex gap-1.5 pb-3">
            {pairs.map((p, k) => (
              <button key={p.id} onClick={() => { setI(k); setChars(0); }} aria-label={`Show ${techniqueById[p.id].name}`} className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? 'w-5 bg-paper' : 'w-1.5 bg-faint/60 hover:bg-mute'}`} />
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
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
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
      <button type="submit" className="h-12 shrink-0 rounded-xl bg-paper px-5 text-[15px] font-semibold text-dusk transition-transform active:scale-[.97]">Find it</button>
    </form>
  );
}

function EntryCard({ section, demo }: { section: SectionId; demo: string }) {
  const s = sections[section];
  const color = section === 'frontend' ? 'var(--color-iris)' : 'var(--color-tungsten)';
  return (
    <Link to={`/${section}`} className="group relative flex flex-col overflow-hidden rounded-[28px] border border-line bg-plate transition-colors hover:border-faint/60">
      <div className="p-3 pb-0">
        <div className="overflow-hidden rounded-[20px]"><Stage id={demo} /></div>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="display text-[44px] font-extrabold" style={{ color }}>{s.name}</h2>
          <span className="shrink-0 text-mute">{techniquesIn(section).length} techniques</span>
        </div>
        <p className="mt-3 max-w-[48ch] text-mute">{s.blurb}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {categoriesFor(section).map((c) => (
            <span key={c.id} className="rounded-full border border-line px-3 py-1 text-sm text-mute">{c.name}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function Home() {
  const favorites = useUserData((d) => d.favorites);
  const favs = favorites.slice(0, 4).map((id) => techniqueById[id]).filter(Boolean);
  return (
    <div className="space-y-28">
      <section className="grid items-center gap-14 pt-6 xl:grid-cols-[1fr_minmax(0,560px)]">
        <div>
          <h1 className="display text-[clamp(56px,8.4vw,124px)] font-extrabold">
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
          <h2 className="display text-[52px] font-extrabold">Worth knowing first</h2>
          <p className="hidden max-w-[40ch] text-mute md:block">The techniques people describe most often and rarely know the name of.</p>
        </div>
        <TechniqueGrid items={featured} showSection />
      </section>

      <section className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="display mb-6 text-[40px] font-extrabold">Recently added</h2>
          <ul className="divide-y divide-line border-y border-line">
            {recentlyAdded.map((t) => (
              <li key={t.id}>
                <Link to={`/t/${t.id}`} className="group flex items-center gap-5 py-4">
                  <div className="w-[136px] shrink-0 overflow-hidden rounded-xl ring-1 ring-white/[.06]"><Stage id={t.id} /></div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[19px] font-semibold transition-colors group-hover:text-[var(--accent)]">{t.name}</div>
                    <CategoryLabel t={t} withSection />
                    <p className="mt-1 line-clamp-1 text-sm text-mute">{t.summary}</p>
                  </div>
                  <span className="hidden shrink-0 text-sm text-faint sm:block">{new Date(t.added).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="display text-[40px] font-extrabold">Your favorites</h2>
            {favorites.length > 0 && <Link to="/favorites" className="text-mute hover:text-paper">See all {favorites.length}</Link>}
          </div>
          {favs.length ? (
            <div className="grid grid-cols-2 gap-4">
              {favs.map((t) => (
                <Link key={t.id} to={`/t/${t.id}`} className="group">
                  <div className="overflow-hidden rounded-xl ring-1 ring-white/[.06]"><Stage id={t.id} /></div>
                  <div className="mt-2 truncate font-medium group-hover:text-[var(--accent)]">{t.name}</div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-line p-8">
              <Heart className="text-faint" size={22} />
              <p className="mt-4 text-[17px]">Tap the heart on any technique to keep it here.</p>
              <p className="mt-2 text-mute">Favorites stay on this device. No account needed.</p>
              <Link to="/frontend" className="mt-6 inline-flex h-10 items-center rounded-full border border-line px-4 text-sm hover:bg-raised">Browse frontend techniques</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
