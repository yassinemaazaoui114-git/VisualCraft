import { ButtonLink, PageHeader } from '../components/ui';

export function NotFound() {
  return (
    <div className="py-20">
      <PageHeader title="Not in the library">This page doesn’t exist, or the collection was deleted. Search for a technique or head back home.</PageHeader>
      <ButtonLink to="/" variant="primary">Go home</ButtonLink>
    </div>
  );
}
