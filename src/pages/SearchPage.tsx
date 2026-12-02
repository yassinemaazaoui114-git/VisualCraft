import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { search } from '../lib/search';
import { FilterBar, sectionParam, useFilterState, useFilteredTechniques, useParamSetter } from '../components/Filters';
import { TechniqueGrid } from '../components/TechniqueCard';
import { EmptyState, PageHeader } from '../components/ui';
import { plural } from '../lib/format';
import { usePageTitle } from '../lib/title';

export function SearchPage() {
  const [params] = useSearchParams();
  const setParams = useParamSetter();
  const section = sectionParam(params);
  // The query lives in `q`, so results can be bookmarked.
  const state = useFilterState('q');
  usePageTitle(state.text ? `“${state.text}”` : 'Search');

  const ranked = useMemo(() => search(state.text, 200).map((r) => r.technique), [state.text]);
  const scoped = section === 'all' ? ranked : ranked.filter((t) => t.section === section);
  const items = useFilteredTechniques(scoped, { ...state, text: '' });

  return (
    <div>
      <PageHeader title={`“${state.text || '…'}”`} back={[{ to: '/', label: 'Home' }]}>
        {state.text ? `${plural(ranked.length, 'technique')} found, best match first.` : 'Results update as you type.'}
      </PageHeader>
      <FilterBar
        state={state}
        chips={[
          { id: 'all', label: 'All', count: ranked.length },
          { id: 'frontend', label: 'Frontend', count: ranked.filter((t) => t.section === 'frontend').length },
          { id: 'video', label: 'Video', count: ranked.filter((t) => t.section === 'video').length },
        ]}
        chip={section}
        onChip={(id) => setParams({ section: id === 'all' ? null : id }, true)}
        placeholder="Describe it in your own words"
      />
      {items.length ? (
        <TechniqueGrid items={items} showSection showAliases />
      ) : (
        <EmptyState icon={<SearchX size={24} />} title={state.text ? 'No technique matches that yet' : 'Describe what you have in mind'}>
          Try describing the movement or the look: “fades in”, “camera spins around”, “text behind the mountains”, “frosted glass”.
        </EmptyState>
      )}
    </div>
  );
}
