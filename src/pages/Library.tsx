import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { categoriesFor, categoryById, sections, techniquesIn, type SectionId } from '../data';
import { FilterBar, useFilterState, useFilteredTechniques, useParamSetter } from '../components/Filters';
import { TechniqueGrid } from '../components/TechniqueCard';
import { Button, EmptyState, PageHeader, sectionColor } from '../components/ui';
import { usePageTitle } from '../lib/title';

export function Library({ section }: { section: SectionId }) {
  const [params] = useSearchParams();
  const setParams = useParamSetter();
  const all = techniquesIn(section);
  const cats = categoriesFor(section);
  const asked = params.get('category');
  const category = cats.some((c) => c.id === asked) ? asked! : 'all';
  const state = useFilterState();
  usePageTitle(category === 'all' ? sections[section].name : `${categoryById[category].name} – ${sections[section].name}`);
  // An unknown category shows everything, and leaves the URL.
  useEffect(() => {
    if (asked !== null && category === 'all') setParams({ category: null });
  }, [asked, category]); // eslint-disable-line react-hooks/exhaustive-deps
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
        onChip={(id) => setParams({ category: id === 'all' ? null : id }, true)}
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
        <EmptyState icon={<SearchX size={24} />} title="Nothing here with these filters" action={<Button onClick={state.clear}>Clear filters</Button>}>
          Try a different word, or show everything instead of only favorites or learned techniques.
        </EmptyState>
      )}
    </div>
  );
}
