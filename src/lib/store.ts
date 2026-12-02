import { useSyncExternalStore } from 'react';
import { techniqueById } from '../data';

export interface Collection {
  id: string;
  name: string;
  ids: string[];
  createdAt: number;
}

export interface UserData {
  favorites: string[];
  learned: string[];
  notes: Record<string, string>;
  recent: { id: string; at: number }[];
  collections: Collection[];
  /** Desktop sidebar shown as an icon rail. */
  sidebarCollapsed: boolean;
}

const KEY = 'visualcraft:v1';
const empty: UserData = { favorites: [], learned: [], notes: {}, recent: [], collections: [], sidebarCollapsed: false };

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

const known = (id: string) => Object.hasOwn(techniqueById, id);

/** Known technique ids only, without duplicates. */
const ids = (v: unknown): string[] =>
  Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string' && known(x)))] : [];

/**
 * Checks saved data field by field. A malformed field falls back to its empty value
 * instead of breaking the app, and ids of techniques that no longer exist are dropped
 * so counts and lists agree. Notes are kept as written, since they are the user's text.
 */
function sanitize(raw: unknown): UserData {
  if (!isObject(raw)) return empty;
  const notes: Record<string, string> = {};
  if (isObject(raw.notes)) for (const [id, text] of Object.entries(raw.notes)) if (typeof text === 'string') notes[id] = text;
  const recent = Array.isArray(raw.recent)
    ? raw.recent.filter((r): r is UserData['recent'][number] => isObject(r) && typeof r.id === 'string' && known(r.id) && typeof r.at === 'number')
    : [];
  const collections = Array.isArray(raw.collections)
    ? raw.collections
        .filter((c) => isObject(c) && typeof c.id === 'string')
        .map((c): Collection => ({
          id: c.id as string,
          name: typeof c.name === 'string' && c.name.trim() ? c.name : 'Untitled collection',
          ids: ids(c.ids),
          createdAt: typeof c.createdAt === 'number' ? c.createdAt : Date.now(),
        }))
    : [];
  return {
    favorites: ids(raw.favorites),
    learned: ids(raw.learned),
    notes,
    recent,
    collections,
    sidebarCollapsed: raw.sidebarCollapsed === true,
  };
}

function load(): UserData {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? sanitize(JSON.parse(raw)) : empty;
  } catch {
    return empty;
  }
}

let state: UserData = load();
const listeners = new Set<() => void>();

function set(next: UserData) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: keep working in memory.
  }
  listeners.forEach((l) => l());
}

window.addEventListener('storage', (e) => {
  if (e.key === KEY) {
    state = load();
    listeners.forEach((l) => l());
  }
});

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useUserData<T>(select: (d: UserData) => T): T {
  const get = () => select(state);
  return useSyncExternalStore(subscribe, get, get);
}

const toggleIn = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [id, ...list]);

export const actions = {
  toggleFavorite(id: string) {
    set({ ...state, favorites: toggleIn(state.favorites, id) });
  },
  toggleLearned(id: string) {
    set({ ...state, learned: toggleIn(state.learned, id) });
  },
  setNote(id: string, text: string) {
    const notes = { ...state.notes };
    if (text.trim()) notes[id] = text;
    else delete notes[id];
    set({ ...state, notes });
  },
  visit(id: string) {
    const recent = [{ id, at: Date.now() }, ...state.recent.filter((r) => r.id !== id)].slice(0, 24);
    set({ ...state, recent });
  },
  clearRecent() {
    set({ ...state, recent: [] });
  },
  createCollection(name: string, firstId?: string): string {
    const id = Math.random().toString(36).slice(2, 10);
    const collection: Collection = { id, name: name.trim() || 'Untitled collection', ids: firstId ? [firstId] : [], createdAt: Date.now() };
    set({ ...state, collections: [collection, ...state.collections] });
    return id;
  },
  renameCollection(id: string, name: string) {
    set({ ...state, collections: state.collections.map((c) => (c.id === id ? { ...c, name: name.trim() || c.name } : c)) });
  },
  deleteCollection(id: string) {
    set({ ...state, collections: state.collections.filter((c) => c.id !== id) });
  },
  toggleSidebar() {
    set({ ...state, sidebarCollapsed: !state.sidebarCollapsed });
  },
  toggleInCollection(collectionId: string, techniqueId: string) {
    set({
      ...state,
      collections: state.collections.map((c) => (c.id === collectionId ? { ...c, ids: toggleIn(c.ids, techniqueId) } : c)),
    });
  },
};
