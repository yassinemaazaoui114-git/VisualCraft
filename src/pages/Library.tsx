import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { categoriesFor, categoryById, sections, techniquesIn, type SectionId } from '../data';
import { FilterBar, useFilterState, useFilteredTechniques } from '../components/Filters';
import { TechniqueGrid } from '../components/TechniqueCard';
import { EmptyState, PageHeader } from '../components/ui';

export function Library({ section }: { section: SectionId }) {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? 'all';
  const all = techniquesIn(section);
  const cats = categoriesFor(section);
  const state = useFilterState();
  const inCategory = category === 'all' ? all : all.filter((t) => t.category === category);
  const items = useFilteredTechniques(inCategory, state);
  const grouped = category === 'all' && !state.text && state.status === 'all' && state.sort === 'library';
  const color = section === 'frontend' ? 'var(--color-iris)' : 'var(--color-tungsten)';

  const chips = [{ id: 'all', label: 'All', count: all.length }, ...cats.map((c) => ({ id: c.id, label: c.name, count: all.filter((t) => t.category === c.id).length }))];

  return (
    <div>
      <PageHeader title={<span style={{ color }}>{sections[section].name}</span>}>
        {category === 'all' ? sections[section].blurb : categoryById[category]?.blurb}
      </PageHeader>
      <FilterBar
        state={state}
        chips={chips}
        chip={category}
        onChip={(id) => setParams(id === 'all' ? {} : { category: id }, { replace: true })}
        placeholder={`Filter ${sections[section].short.toLowerCase()} techniques`}
      />
      {grouped ? (
        <div className="space-y-20">
          {cats.map((c) => {
            const list = items.filter((t) => t.category === c.id);
            return (
              <section key={c.id}>
                <div className="mb-7 flex items-baseline justify-between gap-6 border-b border-line pb-4">
                  <h2 className="display text-[38px] font-extrabold">{c.name}</h2>
                  <p className="hidden text-mute md:block">{c.blurb}</p>
                </div>
                <TechniqueGrid items={list} />
              </section>
            );
          })}
        </div>
      ) : items.length ? (
        <TechniqueGrid items={items} />
      ) : (
        <EmptyState icon={<SearchX size={24} />} title="Nothing here with these filters" action={<button onClick={() => { state.setText(''); state.setStatus('all'); }} className="mt-2 h-10 rounded-full border border-line px-4 text-sm hover:bg-raised">Clear filters</button>}>
          Try a different word, or show everything instead of only favorites or learned techniques.
        </EmptyState>
      )}
    </div>
  );
}
