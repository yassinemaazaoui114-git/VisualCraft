// Smoke test: renders every route and every demo to HTML and fails on any error.
// Effects don't run on the server, so this catches render-time crashes, not interaction bugs.
// Run with `npm run smoke`. Exits with 1 when anything fails.
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { withModules } from './load.mjs';

// The browser APIs the app touches while loading and rendering.
const saved = new Map();
const storage = {
  getItem: (k) => (saved.has(k) ? saved.get(k) : null),
  setItem: (k, v) => saved.set(k, String(v)),
  removeItem: (k) => saved.delete(k),
};
for (const [name, value] of Object.entries({
  window: globalThis,
  localStorage: storage,
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
  addEventListener() {},
  removeEventListener() {},
})) {
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
}

// React's server renderer warns about every layout effect; that is expected here.
const errors = [];
const consoleError = console.error;
console.error = (...args) => {
  const msg = args.map(String).join(' ');
  if (!msg.includes('useLayoutEffect does nothing on the server')) errors.push(msg);
};

let failed = 0;
let passed = 0;
function check(label, render, expect) {
  errors.length = 0;
  try {
    const html = render();
    if (expect && !html.includes(expect)) throw new Error(`output is missing "${expect}"`);
    if (errors.length) throw new Error(errors[0]);
    passed++;
  } catch (e) {
    failed++;
    consoleError(`  FAIL ${label}: ${e instanceof Error ? e.message : e}`);
  }
}

// HTML-escaped the way React writes text.
const text = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

await withModules(async (load) => {
  const { techniques } = await load('/src/data/index.ts');

  // Saved data, so Favorites, Collections and recent views render with content.
  const [a, b, c] = [techniques[0].id, techniques[1].id, techniques[techniques.length - 1].id];
  storage.setItem('visualcraft:v1', JSON.stringify({
    favorites: [a, c],
    learned: [b],
    notes: { [a]: 'A note' },
    recent: [{ id: c, at: Date.now() }],
    collections: [{ id: 'smoke', name: 'Smoke collection', ids: [a, b], createdAt: Date.now() }],
    sidebarCollapsed: false,
  }));

  const { App } = await load('/src/App.tsx');
  const { demos } = await load('/src/demos/registry.ts');
  const { DemoContext } = await load('/src/demos/runtime.tsx');

  const page = (location) => () => renderToString(h(MemoryRouter, { initialEntries: [location], future: { v7_startTransition: true, v7_relativeSplatPath: true } }, h(App)));

  console.log('Pages');
  const pages = [
    ['/', 'VisualCraft'],
    ['/frontend', null],
    ['/frontend?category=layouts', null],
    ['/frontend?category=unknown', null],
    ['/video', null],
    ['/favorites', text(techniques[0].name)],
    ['/collections', 'Smoke collection'],
    ['/collections/smoke', 'Smoke collection'],
    ['/collections/missing', null],
    ['/search', null],
    ['/search?q=blur', null],
    ['/t/not-a-technique', null],
    ['/no-such-page', null],
  ];
  for (const [path, expect] of pages) check(path, page(path), expect);
  for (const t of techniques) check(`/t/${t.id}`, page(`/t/${t.id}`), text(t.name));

  console.log('Demos');
  for (const [id, Demo] of Object.entries(demos)) {
    check(`demo ${id}`, () => renderToString(h(DemoContext.Provider, { value: { playing: true, speed: 1, scale: 1 } }, h(Demo))));
  }
});

console.error = consoleError;
if (failed) {
  console.error(`Smoke test failed: ${failed} of ${failed + passed} renders.`);
  process.exitCode = 1;
} else {
  console.log(`Smoke test passed: ${passed} renders.`);
}
