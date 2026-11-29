import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { search } from '../lib/search';
import { FilterBar, useFilterState, useFilteredTechniques } from '../components/Filters';
import { TechniqueGrid } from '../components/TechniqueCard';
import { EmptyState } from '../components/ui';

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const [section, setSection] = useState('all');
  const state = useFilterState({ text: q });
  useEffect(() => state.setText(q), [q]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the URL in step with what is typed, so results can be bookmarked.
  useEffect(() => {
    const t = setTimeout(() => state.text !== q && setParams(state.text ? { q: state.text } : {}, { replace: true }), 300);
    return () => clearTimeout(t);
  }, [state.text]); // eslint-disable-line react-hooks/exhaustive-deps

  const ranked = useMemo(() => search(state.text, 200).map((r) => r.technique), [state.text]);
  const scoped = section === 'all' ? ranked : ranked.filter((t) => t.section === section);
  const items = useFilteredTechniques(scoped, { ...state, text: '' });

  return (
    <div>
      <header className="mb-10">
        <p className="text-mute">Results for</p>
        <h1 className="display mt-2 text-[clamp(40px,5.5vw,72px)] font-extrabold">“{state.text || '…'}”</h1>
      </header>
      <FilterBar
        state={state}
        chips={[
          { id: 'all', label: 'Both sections', count: ranked.length },
          { id: 'frontend', label: 'Frontend', count: ranked.filter((t) => t.section === 'frontend').length },
          { id: 'video', label: 'Video', count: ranked.filter((t) => t.section === 'video').length },
        ]}
        chip={section}
        onChip={setSection}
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
