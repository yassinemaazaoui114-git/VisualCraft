import { useEffect } from 'react';

/** Sets the document title, so tabs, history and bookmarks can tell pages apart. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} – VisualCraft` : 'VisualCraft';
  }, [title]);
}
