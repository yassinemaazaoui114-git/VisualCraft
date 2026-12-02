import { useState, type CSSProperties } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, CircleCheck, FolderOpen, History, NotebookPen, Pencil, Plus, Trash2, X } from 'lucide-react';
import { techniqueById, type Technique } from '../data';
import { Stage } from '../demos/Stage';
import { TechniqueGrid, TechniqueList, TechniqueRow } from '../components/TechniqueCard';
import { Breadcrumb, Button, ButtonLink, EmptyState, HUB_NAME, PageHeader } from '../components/ui';
import { formatWhen, plural } from '../lib/format';
import { actions, useUserData, type Collection } from '../lib/store';
import { usePageTitle } from '../lib/title';
import { NotFound } from './NotFound';

const resolve = (ids: string[]) => ids.map((id) => techniqueById[id]).filter(Boolean) as Technique[];

function CollectionTile({ c }: { c: Collection }) {
  const items = resolve(c.ids);
  return (
    <div className="group relative rounded-[24px] border border-line bg-plate p-3 transition-colors hover:border-faint/60" style={{ '--stretch-r': '24px' } as CSSProperties}>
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
        <Link to={`/collections/${c.id}`} className="stretched truncate text-[19px] font-semibold group-hover:text-[var(--accent)]">{c.name}</Link>
        <span className="shrink-0 text-sm text-faint">{plural(items.length, 'technique')}</span>
      </div>
    </div>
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
      <Button type="submit" disabled={!name.trim()} variant="primary" size="sm">
        <Plus size={15} /> Create
      </Button>
    </form>
  );
}

export function Collections() {
  const collections = useUserData((d) => d.collections);
  const recent = useUserData((d) => d.recent);
  const learned = useUserData((d) => d.learned);
  const notes = useUserData((d) => d.notes);
  usePageTitle(HUB_NAME);
  const noted = Object.keys(notes).map((id) => techniqueById[id]).filter(Boolean);

  return (
    <div>
      <PageHeader title={HUB_NAME} aside={<NewCollection />}>
        Group techniques for a project, look back at what you viewed, and track what you have learned.
      </PageHeader>

      <section>
        <h2 className="title-section mb-6">Collections</h2>
        {collections.length ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {collections.map((c) => <CollectionTile key={c.id} c={c} />)}
          </div>
        ) : (
          <EmptyState compact icon={<FolderOpen size={22} />} title="No collections yet">
            Create one above, or use “Add to collection” on any technique page to start one on the spot.
          </EmptyState>
        )}
      </section>

      <div className="mt-20 grid gap-14 lg:grid-cols-2">
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="title-section">Recently viewed</h2>
            {recent.length > 0 && <button onClick={actions.clearRecent} className="text-sm text-mute hover:text-paper">Clear history</button>}
          </div>
          {recent.length ? (
            <TechniqueList>
              {recent.slice(0, 8).map((r) => techniqueById[r.id] && <TechniqueRow key={r.id} t={techniqueById[r.id]} meta={formatWhen(r.at)} />)}
            </TechniqueList>
          ) : (
            <EmptyState compact icon={<History size={22} />} title="Nothing viewed yet">Techniques you open will show up here.</EmptyState>
          )}
        </section>
        <section>
          <h2 className="title-section mb-3">Your notes</h2>
          {noted.length ? (
            <TechniqueList>
              {noted.map((t) => <TechniqueRow key={t.id} t={t} detail={notes[t.id]} />)}
            </TechniqueList>
          ) : (
            <EmptyState compact icon={<NotebookPen size={22} />} title="No notes yet">Notes you write on technique pages are collected here.</EmptyState>
          )}
        </section>
      </div>

      <section className="mt-20">
        <h2 className="title-section mb-6">Learned <span className="text-faint">{learned.length}</span></h2>
        {learned.length ? (
          <TechniqueGrid items={resolve(learned)} showSection />
        ) : (
          <EmptyState compact icon={<CircleCheck size={22} />} title="Nothing learned yet">Mark techniques as learned from their page to build your vocabulary here.</EmptyState>
        )}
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
  usePageTitle(c?.name ?? 'Not in the library');
  if (!c) return <NotFound />;
  const items = resolve(c.ids);
  const back = [{ to: '/collections', label: HUB_NAME }];

  return (
    <div>
      {editing ? (
        <>
          <Breadcrumb items={back} />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              actions.renameCollection(c.id, name);
              setEditing(false);
            }}
            className="mb-10 flex items-center gap-2"
          >
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} className="title-page min-w-0 flex-1 rounded-2xl border border-line bg-plate px-4 py-2 outline-none focus:border-faint" aria-label="Collection name" />
            <Button type="submit" variant="primary" size="lg" icon aria-label="Save name"><Check size={18} /></Button>
            <Button onClick={() => setEditing(false)} size="lg" icon aria-label="Cancel rename"><X size={18} /></Button>
          </form>
        </>
      ) : (
        <PageHeader
          title={c.name}
          back={back}
          aside={
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => { setName(c.name); setEditing(true); setConfirm(false); }}><Pencil size={15} /> Rename</Button>
              {confirm ? (
                <>
                  <Button onClick={() => { actions.deleteCollection(c.id); navigate('/collections'); }} variant="danger"><Trash2 size={15} /> Delete “{c.name}”</Button>
                  {/* Focus moves here when the delete is armed, so a second Enter can't delete. */}
                  <Button autoFocus onClick={() => setConfirm(false)}>Cancel</Button>
                </>
              ) : (
                <Button onClick={() => setConfirm(true)} toneColor="var(--color-rose)"><Trash2 size={15} /> Delete collection</Button>
              )}
            </div>
          }
        >
          {plural(items.length, 'technique')}
        </PageHeader>
      )}
      {items.length ? (
        <TechniqueGrid
          items={items}
          showSection
          overlay={(t) => (
            <Button onClick={() => actions.toggleInCollection(c.id, t.id)} variant="overlay" size="sm" aria-label={`Remove ${t.name} from this collection`}>
              <X size={13} /> Remove
            </Button>
          )}
        />
      ) : (
        <EmptyState icon={<FolderOpen size={24} />} title="This collection is empty" action={<ButtonLink to="/" variant="primary">Find techniques</ButtonLink>}>
          Open any technique and choose “Add to collection” to put it here.
        </EmptyState>
      )}
    </div>
  );
}
