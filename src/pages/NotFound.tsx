import { Search } from 'lucide-react';
import { useSearch } from '../components/SearchPalette';
import { Button, ButtonLink, PageHeader } from '../components/ui';
import { usePageTitle } from '../lib/title';

export function NotFound() {
  const { open } = useSearch();
  usePageTitle('Not in the library');
  return (
    <div className="py-20">
      <PageHeader title="Not in the library">This page doesn’t exist, or the collection was deleted. Search for a technique or head back home.</PageHeader>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => open()} variant="primary"><Search size={16} /> Search techniques</Button>
        <ButtonLink to="/">Go home</ButtonLink>
      </div>
    </div>
  );
}
