import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="py-20">
      <h1 className="display text-[72px] font-extrabold">Not in the library</h1>
      <p className="mt-4 max-w-[48ch] text-[17px] text-mute">This page doesn’t exist, or the collection was deleted. Search for a technique or head back home.</p>
      <Link to="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-paper px-5 font-semibold text-dusk">Go home</Link>
    </div>
  );
}
