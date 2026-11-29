import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { categoriesFor, categoryById, sections, techniquesIn, type SectionId } from '../data';
import { FilterBar, useFilterState, useFilteredTechniques } from '../components/Filters';
import { TechniqueGrid } from '../components/TechniqueCard';
import { Button, EmptyState, PageHeader, sectionColor } from '../components/ui';

export function Library({ section }: { section: SectionId }) {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? 'all';
  const all = techniquesIn(section);
  const cats = categoriesFor(section);
  const state = useFilterState();
  const inCategory = category === 'all' ? all : all.filter((t) => t.category === category);
  const items = useFilteredTechniques(inCategory, state);
  const grouped = category === 'all' && !state.text && state.status === 'all' && state.sort === 'library';

  const chips = [{ id: 'all', label: 'All', count: all.length }, ...cats.map((c) => ({ id: c.id, label: c.name, count: all.filter((t) => t.category === c.id).length }))];

  return (
    <div>
      <PageHeader title={sections[section].name} color={sectionColor(section)}>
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
                  <h2 className="title-section">{c.name}</h2>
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
        <EmptyState icon={<SearchX size={24} />} title="Nothing here with these filters" action={<Button onClick={() => { state.setText(''); state.setStatus('all'); }}>Clear filters</Button>}>
          Try a different word, or show everything instead of only favorites or learned techniques.
        </EmptyState>
      )}
    </div>
  );
}
