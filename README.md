# VisualCraft

A personal visual vocabulary library for frontend design and video editing. Describe what you picture, watch the technique move, learn its name, and copy a precise prompt to build it.

- 87 techniques (44 frontend, 43 video), each with a live demo built from HTML, CSS, SVG and a little JS
- Natural-language search (Ctrl K or /), filters and sorting
- Favorites, collections, learned tracking, personal notes and recently viewed, all stored in localStorage

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173. `npm run build` produces a static build in `dist/`.

## Stack

React 18, TypeScript, Vite, Tailwind CSS 4, Lucide icons, React Router.

## Where things live

- `src/data/` technique entries and categories
- `src/demos/` every live demo, the scaling `Stage`, and `demos.css` with their keyframes
- `src/lib/` local persistence (`store.ts`) and search (`search.ts`)
- `src/pages/`, `src/components/` the app itself
