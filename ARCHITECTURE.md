# VisualCraft — Architecture

Output of roadmap task 1.1. This describes the code as of commit `09c66fc` plus the uncommitted `vercel.json`.

## Overview

VisualCraft is a client-only single-page app with no backend. All content is static TypeScript data. All user data lives in the browser's localStorage.

| Area | Technology |
| --- | --- |
| UI | React 18.3 with strict TypeScript |
| Build | Vite 6 (`npm run dev`, `npm run build` = `tsc -b && vite build`) |
| Styling | Tailwind CSS 4.1 via `@tailwindcss/vite`, plus hand-written CSS for demo keyframes |
| Routing | React Router 6 `BrowserRouter`; `vercel.json` rewrites every path to `index.html` |
| Icons | lucide-react |
| Font | Bricolage Grotesque from Google Fonts (variable `opsz`, `wdth`, `wght`) |
| Tests and lint | None |

Size: 37 source files, about 6,600 lines. Production bundle: about 420 KB of JS (126 KB gzipped) in one chunk, plus 92 KB of CSS.

## Directory map

```
index.html                 Font links, favicon, #root
vercel.json                SPA rewrite for deep links
src/
  main.tsx                 Router, routes, layout shell, RouteEffects (section accent + scroll reset)
  index.css                Tailwind import, design tokens (@theme), globals, palette animation
  data/
    types.ts               Technique, Category, SectionId
    categories.ts          sections (name/blurb), 9 categories, helpers
    frontend.ts            44 techniques
    video.ts               43 techniques
    index.ts               techniques, techniqueById, techniquesIn, featured, recentlyAdded
  lib/
    store.ts               localStorage-backed user data store + actions
    search.ts              in-memory ranked search with synonyms and stemming
  components/
    Sidebar.tsx            Desktop sidebar, mobile top bar + drawer, Logo, progress meter
    SearchPalette.tsx      SearchProvider (Ctrl K and /), Palette dialog, useSearch()
    TechniqueCard.tsx      TechniqueCard, TechniqueGrid
    Filters.tsx            FilterBar, useFilterState, useFilteredTechniques
    ui.tsx                 FavoriteButton, LearnedButton, CopyButton, CollectionPicker,
                           CategoryLabel, EmptyState, PageHeader, sectionColor
  pages/
    Home.tsx               Hero + Translator, entry cards, featured, recently added, favorites
    Library.tsx            /frontend and /video, category chips (URL ?category=), grouped grid
    Technique.tsx          /t/:id detail page, playback controls, notes, prompt, related, prev/next
    Favorites.tsx          /favorites with section chips and filters
    Collections.tsx        /collections hub (collections, recently viewed, notes, learned)
                           and /collections/:id detail (rename, delete, remove items)
    SearchPage.tsx         /search?q= with section chips and filters
    NotFound.tsx
  demos/
    registry.ts            technique id -> demo component (87 entries)
    Stage.tsx              Scales a 480x300 demo canvas, lazy-mounts on view, pause/speed
    runtime.tsx            DemoContext, useLoop, useCycle, canvasPoint, FakeCursor, lerp
    demos.css              All demo keyframes (d-* frontend, v-* video) + canvas palette vars
    frontend/
      kit.tsx              Window (mini app frame), Readout, Lines (skeleton text)
      components.tsx       14 component demos
      layouts.tsx          8 layout demos + useAutoScroll
      motion.tsx           13 animation/interaction demos
      effects.tsx          9 visual effect demos + NOISE_URL
    video/
      scenes.tsx           Dusk, City, Studio, Sea scenes, Person, Walker, Layer (400x225 frame)
      Monitor.tsx          16:9 frame + timeline tracks/clips/playhead or custom strip; Tag
      transitions.tsx      10 transition demos + RGBSplit
      camera.tsx           9 camera demos + Strip/Cam diagrams
      motiongfx.tsx        7 motion graphics demos
      editing.tsx          9 editing demos + Graph
      vfx.tsx              8 visual effects demos
```

## Routes

| Path | Page | Notes |
| --- | --- | --- |
| `/` | Home | |
| `/frontend`, `/video` | Library | `?category=<id>` selects a category chip and sidebar sub-link |
| `/t/:id` | TechniquePage | Records a visit in "recently viewed" |
| `/favorites` | Favorites | |
| `/collections` | Collections hub | |
| `/collections/:id` | CollectionDetail | |
| `/search?q=` | SearchPage | The URL follows the typed query |
| `*` | NotFound | |

`RouteEffects` in `main.tsx` sets `html[data-section]`, which switches `--accent` between iris and tungsten, and scrolls to the top on each path change.

## Content model

`Technique` (`src/data/types.ts`) fields:

| Field | Purpose |
| --- | --- |
| `id`, `name`, `section`, `category` | Identity and grouping |
| `summary` | One line, shown on cards |
| `explanation`, `howItWorks`, `whenToUse` | Detail page text |
| `variations[]` | Text chips only |
| `related[]` | Technique ids, all valid (checked) |
| `prompt` | One fixed AI prompt string |
| `aliases[]`, `keywords[]` | Search vocabulary; aliases shown as "Also called" |
| `limitation?` | Honest note when the demo approximates (3 techniques use it) |
| `added`, `featured?` | "Recently added" ordering; 10 featured techniques |

Categories: frontend has components (14), layouts (8), animation (13) and fe-effects (9). Video has transitions (10), camera (9), motion-graphics (7), editing (9) and video-effects (8).

Not modelled yet: difficulty, tools/software, implementation code, examples beyond text, before/after.

## Demo system

- **Stage** renders a fixed 480×300 canvas, scaled with `transform: scale()` from a ResizeObserver. The aspect ratio is 16:10.
- Demos mount lazily, the first time the stage nears the viewport (IntersectionObserver, 120px margin), and stay mounted afterwards.
- A demo plays when it is on screen and `playing` (a prop on the detail page, otherwise true). Under `prefers-reduced-motion`, cards play only on hover.
- **Pause** adds `.vc-paused`, which sets `animation-play-state: paused` on all descendants, and turns off `useLoop`/`useCycle` through `DemoContext`.
- **Speed** sets `playbackRate` on every CSS animation through `getAnimations({subtree:true})`. While the speed isn't 1, this is re-applied every 300ms. JS demos scale time through `useLoop`/`useCycle`.
- **Restart** remounts the demo through a `runKey` prop.
- Demos are driven four ways:
  1. CSS keyframes (most video demos, layout entrances).
  2. `useLoop`, a rAF loop with demo time (sliders, forms, cursor and magnetic demos, speed ramp, time remapping).
  3. `useCycle`, a stepped state counter (navbar, tabs, accordion, modals and so on), animated by CSS `transition`.
  4. Auto-scrolled real scroll containers (sticky, scroll-triggered, parallax).
- **Video demos** use `Monitor`: a 400×225 frame at (40, 12) and a 400×47 strip below. The strip is either timeline tracks with clips and a CSS playhead using the same duration as the demo, or a custom strip (camera diagram or graph). Scenes are layered SVGs with `l-sky`/`l-sun`/`l-far`/`l-mid`/`l-fg` classes, so camera moves can transform layers separately. That layering is how dolly shows parallax while zoom does not.
- Channel splitting (`RGBSplit`) uses SVG `feColorMatrix` filters with `mix-blend-mode: screen`.
- Frontend demos use canvas-scoped palette variables (`--d-bg`, `--d-panel`, `--d-accent`, …) defined on `.vc-canvas`.

## State and persistence

`src/lib/store.ts`:
- One object, `UserData = { favorites, learned, notes, recent, collections }`, stored under the localStorage key `visualcraft:v1`.
- `useUserData(selector)` is built on `useSyncExternalStore`. Selectors must return primitives or references already stored in state, never new objects.
- `actions`: `toggleFavorite`, `toggleLearned`, `setNote`, `visit` (keeps 24), `clearRecent`, `createCollection`, `renameCollection`, `deleteCollection`, `toggleInCollection`.
- A `storage` event listener syncs the store across tabs.
- Write failures, such as a full or blocked store, are swallowed and the app keeps working in memory.
- There is no schema versioning or migration beyond the `v1` key, and no export or import.

## Search

`src/lib/search.ts` builds an index once, at module load.
- Weighted fields: name 10, aliases 8, keywords 6, category 3, summary 2, section 1, explanation 1.
- Matching: normalised and stemmed tokens. A whole-phrase match counts ×3, a prefix match ×2, a token prefix ×0.6, and a synonym-map expansion ×0.35.
- A multi-word query is scaled by how many query terms it covers. Results need a score above 1.5.
- Used by the palette (top 8), SearchPage (top 200) and every FilterBar text filter.

## UI shell

- The sidebar is fixed at 272px from `lg` up. Below that, a sticky top bar with search and menu buttons opens a drawer.
- Main content is max 1320px wide with responsive padding.
- Design tokens live in `@theme` in `index.css`. Only a dark theme exists.

## Observations for later tasks

These were found during inspection. They are not fixed in 1.1; they feed tasks 1.4, 1.5 and 1.7.

1. **Speed and pause don't fully reach transition-driven demos.** About 19 places in `src/demos/frontend/*` animate with CSS `transition`, not keyframes. Their step timing follows speed through `useCycle`, but each transition still runs at real-time duration, and a transition already in flight finishes after pause. The spring comparison and navbar indicator are examples.
2. **Interactive demos sit inside links.** Card plates are wrapped in `<Link>`. Clicking inside a demo on a card (slider, tabs, carousel arrows) navigates away, and the markup nests `<button>` inside `<a>`. Home's translator, entry cards and recently-added rows do the same.
3. **Callout demo out of sync.** The second callout (`.v-co-2`) uses `animation-delay`, which offsets its loop from the timeline playhead.
4. **Duplicate SVG gradient ids.** They repeat across scene instances (`dusk-sky`, `city-sky` and others). It works because the duplicates are identical, but it is fragile.
5. **Notes field doesn't follow other tabs.** The textarea initialises from the store once per technique, so a note edited in another tab doesn't update an open page until reload.
6. **Stale lint comments.** `SearchPage.tsx` contains `eslint-disable` comments, but ESLint isn't installed.
7. **No automated checks.** There is no lint, no test runner and no data-integrity check (added as task 1.8).
8. **Images won't fit localStorage.** Planned features 7.6 (images) and possibly 7.3 need more than localStorage offers (added as task 7.0).
9. **Fonts need the network.** They load from Google Fonts, so the app falls back to system fonts offline.
10. **Deep-link fix not committed.** `vercel.json` is untracked and must be committed before the first Vercel deploy, or deep links will 404.
