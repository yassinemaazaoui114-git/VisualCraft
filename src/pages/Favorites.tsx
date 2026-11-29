import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { techniqueById } from '../data';
import { FilterBar, useFilterState, useFilteredTechniques } from '../components/Filters';
import { TechniqueGrid } from '../components/TechniqueCard';
import { EmptyState, PageHeader } from '../components/ui';
import { useUserData } from '../lib/store';
import { useState } from 'react';

export function Favorites() {
  const ids = useUserData((d) => d.favorites);
  const [section, setSection] = useState('all');
  const state = useFilterState();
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
          action={<Link to="/" className="mt-2 inline-flex h-10 items-center rounded-full bg-paper px-4 text-sm font-semibold text-dusk">Start browsing</Link>}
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
            onChip={setSection}
            placeholder="Filter your favorites"
          />
          {items.length ? <TechniqueGrid items={items} showSection /> : <p className="text-mute">No favorites match this filter.</p>}
        </>
      )}
    </div>
  );
}
