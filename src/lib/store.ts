import { useSyncExternalStore } from 'react';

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

function load(): UserData {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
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
  return useSyncExternalStore(subscribe, () => select(state));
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
