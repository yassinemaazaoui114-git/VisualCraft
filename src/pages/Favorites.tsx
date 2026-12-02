import { useSearchParams } from 'react-router-dom';
import { Heart, SearchX } from 'lucide-react';
import { techniqueById } from '../data';
import { FilterBar, sectionParam, useFilterState, useFilteredTechniques, useParamSetter } from '../components/Filters';
import { TechniqueGrid } from '../components/TechniqueCard';
import { ButtonLink, EmptyState, PageHeader } from '../components/ui';
import { useUserData } from '../lib/store';
import { usePageTitle } from '../lib/title';

export function Favorites() {
  const ids = useUserData((d) => d.favorites);
  const [params] = useSearchParams();
  const setParams = useParamSetter();
  const section = sectionParam(params);
  const state = useFilterState();
  usePageTitle('Favorites');
  const all = ids.map((id) => techniqueById[id]).filter(Boolean);
  const scoped = section === 'all' ? all : all.filter((t) => t.section === section);
  const items = useFilteredTechniques(scoped, state);

  return (
    <div>
      <PageHeader title="Favorites">The techniques you keep coming back to, newest first. Saved on this device.</PageHeader>
      {all.length === 0 ? (
        <EmptyState
          icon={<Heart size={24} />}
          title="No favorites yet"
          action={<ButtonLink to="/" variant="primary">Start browsing</ButtonLink>}
        >
          Tap the heart under any technique and it will be waiting for you here.
        </EmptyState>
      ) : (
        <>
          <FilterBar
            state={state}
            hideStatus
            chips={[
              { id: 'all', label: 'All', count: all.length },
              { id: 'frontend', label: 'Frontend', count: all.filter((t) => t.section === 'frontend').length },
              { id: 'video', label: 'Video', count: all.filter((t) => t.section === 'video').length },
            ]}
            chip={section}
            onChip={(id) => setParams({ section: id === 'all' ? null : id }, true)}
            placeholder="Filter your favorites"
          />
          {items.length ? (
            <TechniqueGrid items={items} showSection />
          ) : (
            <EmptyState compact icon={<SearchX size={22} />} title="No favorites match this filter">Try a different word, or switch the section back to All.</EmptyState>
          )}
        </>
      )}
    </div>
  );
}
