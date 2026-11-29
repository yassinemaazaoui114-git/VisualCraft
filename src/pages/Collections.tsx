import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, FolderOpen, NotebookPen, Pencil, Plus, Trash2, X } from 'lucide-react';
import { techniqueById, type Technique } from '../data';
import { Stage } from '../demos/Stage';
import { TechniqueGrid } from '../components/TechniqueCard';
import { CategoryLabel, EmptyState, PageHeader } from '../components/ui';
import { actions, useUserData, type Collection } from '../lib/store';
import { NotFound } from './NotFound';

const resolve = (ids: string[]) => ids.map((id) => techniqueById[id]).filter(Boolean) as Technique[];

function CollectionTile({ c }: { c: Collection }) {
  const items = resolve(c.ids);
  return (
    <Link to={`/collections/${c.id}`} className="group block rounded-[24px] border border-line bg-plate p-3 transition-colors hover:border-faint/60">
      <div className="grid aspect-[16/10] grid-cols-2 grid-rows-2 gap-1.5 overflow-hidden rounded-[16px]">
        {[0, 1, 2, 3].map((k) =>
          items[k] ? (
            <div key={k} className="overflow-hidden rounded-[8px]"><Stage id={items[k].id} /></div>
          ) : (
            <div key={k} className="rounded-[8px] bg-dusk" />
          ),
        )}
      </div>
      <div className="flex items-baseline justify-between px-2 pb-1 pt-4">
        <span className="truncate text-[19px] font-semibold group-hover:text-[var(--accent)]">{c.name}</span>
        <span className="shrink-0 text-sm text-faint">{items.length} {items.length === 1 ? 'technique' : 'techniques'}</span>
      </div>
    </Link>
  );
}

function NewCollection() {
  const [name, setName] = useState('');
  const navigate = useNavigate();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim()) return;
        const id = actions.createCollection(name);
        setName('');
        navigate(`/collections/${id}`);
      }}
      className="flex h-12 w-full max-w-[420px] items-center gap-2 rounded-2xl border border-line bg-plate pl-4 pr-1.5 focus-within:border-faint"
    >
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name a new collection, like “Portfolio ideas”" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-faint" aria-label="New collection name" />
      <button type="submit" disabled={!name.trim()} className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-paper px-3 text-sm font-semibold text-dusk disabled:opacity-40">
        <Plus size={15} /> Create
      </button>
    </form>
  );
}

function MiniRow({ t, extra }: { t: Technique; extra?: React.ReactNode }) {
  return (
    <Link to={`/t/${t.id}`} className="group flex items-center gap-4 py-3">
      <div className="w-[104px] shrink-0 overflow-hidden rounded-lg ring-1 ring-white/[.06]"><Stage id={t.id} /></div>
      <div className="min-w-0 flex-1">
        <div className="font-semibold group-hover:text-[var(--accent)]">{t.name}</div>
        <CategoryLabel t={t} withSection />
        {extra}
      </div>
    </Link>
  );
}

const ago = (at: number) => {
  const m = Math.round((Date.now() - at) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
};

export function Collections() {
  const collections = useUserData((d) => d.collections);
  const recent = useUserData((d) => d.recent);
  const learned = useUserData((d) => d.learned);
  const notes = useUserData((d) => d.notes);
  const noted = Object.keys(notes).map((id) => techniqueById[id]).filter(Boolean);

  return (
    <div>
      <PageHeader title="My Collection" aside={<NewCollection />}>
        Group techniques for a project, look back at what you viewed, and track what you have learned.
      </PageHeader>

      <section>
        <h2 className="display mb-6 text-[38px] font-extrabold">Collections</h2>
        {collections.length ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {collections.map((c) => <CollectionTile key={c.id} c={c} />)}
          </div>
        ) : (
          <EmptyState icon={<FolderOpen size={24} />} title="No collections yet">
            Create one above, or use “Add to collection” on any technique page to start one on the spot.
          </EmptyState>
        )}
      </section>

      <div className="mt-20 grid gap-14 lg:grid-cols-2">
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="display text-[38px] font-extrabold">Recently viewed</h2>
            {recent.length > 0 && <button onClick={actions.clearRecent} className="text-sm text-mute hover:text-paper">Clear history</button>}
          </div>
          {recent.length ? (
            <div className="divide-y divide-line border-y border-line">
              {recent.slice(0, 8).map((r) => techniqueById[r.id] && <MiniRow key={r.id} t={techniqueById[r.id]} extra={<div className="text-xs text-faint">{ago(r.at)}</div>} />)}
            </div>
          ) : (
            <p className="text-mute">Techniques you open will show up here.</p>
          )}
        </section>
        <section>
          <h2 className="display mb-3 text-[38px] font-extrabold">Your notes</h2>
          {noted.length ? (
            <div className="divide-y divide-line border-y border-line">
              {noted.map((t) => <MiniRow key={t.id} t={t} extra={<p className="mt-1 line-clamp-2 text-sm text-mute">{notes[t.id]}</p>} />)}
            </div>
          ) : (
            <p className="flex items-center gap-2 text-mute"><NotebookPen size={16} /> Notes you write on technique pages are collected here.</p>
          )}
        </section>
      </div>

      <section className="mt-20">
        <h2 className="display mb-6 text-[38px] font-extrabold">Learned <span className="text-faint">{learned.length}</span></h2>
        {learned.length ? <TechniqueGrid items={resolve(learned)} showSection /> : <p className="text-mute">Mark techniques as learned from their page to build your vocabulary here.</p>}
      </section>
    </div>
  );
}

export function CollectionDetail() {
  const { id } = useParams();
  const c = useUserData((d) => d.collections.find((x) => x.id === id));
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [confirm, setConfirm] = useState(false);
  const navigate = useNavigate();
  if (!c) return <NotFound />;
  const items = resolve(c.ids);

  return (
    <div>
      <Link to="/collections" className="mb-8 inline-block text-mute hover:text-paper">My Collection</Link>
      <header className="mb-10 flex flex-wrap items-end justify-between gap-6">
        {editing ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              actions.renameCollection(c.id, name);
              setEditing(false);
            }}
            className="flex flex-1 items-center gap-2"
          >
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} className="display min-w-0 flex-1 rounded-2xl border border-line bg-plate px-4 py-2 text-[clamp(36px,5vw,64px)] font-extrabold outline-none focus:border-faint" aria-label="Collection name" />
            <button type="submit" className="flex h-12 w-12 items-center justify-center rounded-full bg-paper text-dusk" aria-label="Save name"><Check size={18} /></button>
            <button type="button" onClick={() => setEditing(false)} className="flex h-12 w-12 items-center justify-center rounded-full border border-line" aria-label="Cancel rename"><X size={18} /></button>
          </form>
        ) : (
          <div>
            <h1 className="display text-[clamp(44px,6vw,76px)] font-extrabold">{c.name}</h1>
            <p className="mt-3 text-mute">{items.length} {items.length === 1 ? 'technique' : 'techniques'}</p>
          </div>
        )}
        {!editing && (
          <div className="flex gap-2">
            <button onClick={() => { setName(c.name); setEditing(true); }} className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm hover:bg-raised"><Pencil size={15} /> Rename</button>
            {confirm ? (
              <button onClick={() => { actions.deleteCollection(c.id); navigate('/collections'); }} className="inline-flex h-10 items-center gap-2 rounded-full bg-rose px-4 text-sm font-semibold text-dusk"><Trash2 size={15} /> Delete “{c.name}”</button>
            ) : (
              <button onClick={() => setConfirm(true)} className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm text-rose hover:bg-raised"><Trash2 size={15} /> Delete collection</button>
            )}
          </div>
        )}
      </header>
      {items.length ? (
        <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((t) => (
            <div key={t.id} className="relative">
              <TechniqueGrid items={[t]} showSection />
              <button onClick={() => actions.toggleInCollection(c.id, t.id)} className="absolute right-3 top-3 z-10 inline-flex h-8 items-center gap-1.5 rounded-full bg-black/60 px-3 text-xs text-paper backdrop-blur hover:bg-black/80">
                <X size={13} /> Remove
              </button>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState icon={<FolderOpen size={24} />} title="This collection is empty" action={<Link to="/" className="mt-2 inline-flex h-10 items-center rounded-full bg-paper px-4 text-sm font-semibold text-dusk">Find techniques</Link>}>
          Open any technique and choose “Add to collection” to put it here.
        </EmptyState>
      )}
    </div>
  );
}
