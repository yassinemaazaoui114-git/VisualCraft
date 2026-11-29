# VisualCraft — Project Rules

These rules apply to every task in `ROADMAP.md`.

## Working process

1. Work on exactly one numbered roadmap task per session, triggered by the message **NEXT TASK**.
2. Before starting: read `ROADMAP.md` and `PROGRESS.md`, find the first task that is not COMPLETED, check its dependencies, and inspect the code it touches.
3. Implement the task completely, test it, fix any regressions, and update `PROGRESS.md`.
4. Report what changed and what to test, then stop.
5. Never skip a task, never merge several numbered tasks, and never mark a task COMPLETED without testing it.
6. If a task is too large, split it into lettered subtasks (for example 3.1a, 3.1b) in `ROADMAP.md`.
7. If a missing requirement turns up, add it to `ROADMAP.md` under the right phase and keep going with the current task.

Statuses: NOT STARTED, IN PROGRESS, COMPLETED, BLOCKED.

## Product principles

- Show, don't just explain. Each technique needs an accurate demonstration of the thing it names.
- Accuracy over decoration. A demo that shows something else, or leaves out the defining property, is a bug. For example, a dolly must show parallax, and a zoom must not.
- When the browser can only approximate a technique, say so in the technique's `limitation` field.
- Useful to beginners and experienced people alike: plain language first, precise terms second.

## Design rules

Keep:
- The dark visual identity and tokens in `src/index.css` (`dusk`, `plate`, `raised`, `line`, `paper`, `mute`, `faint`).
- Section accents: Frontend = `iris` `#9fb2ff`, Video = `tungsten` `#f2b46d`. The current accent is exposed as `var(--accent)`.
- The single typeface, Bricolage Grotesque, with the `.display` class for headlines.
- The sidebar structure, editorial headings and card language: a plate on top, then the name, category and summary.

Avoid:
- Generic dashboard looks, extra gradients or glow, decorative chrome, cluttered screens.
- All-caps eyebrow labels, middle-dot meta strings, arrows appended to button text, and numbered markers on content that is not a sequence.
- Fade-up entrances on every section. Motion should answer a user action or carry the one orchestrated moment on a page.

## Engineering rules

- Stack: React 18, TypeScript (strict), Vite, Tailwind CSS 4, React Router 6, lucide-react. Add a dependency only when it removes real complexity, and record why in `PROGRESS.md`.
- Reuse what exists before writing new code: `Stage`, `Monitor`, scenes, `Window`, `useLoop`, `useCycle`, the store and search.
- Demo code lives in `src/demos/**`; technique content lives in `src/data/**`. Keep them separate.
- Every demo works inside a 480×300 canvas that `Stage` scales. Demo time must come from `useLoop`/`useCycle` or from CSS animations, so pause and speed controls reach it.
- User data goes through `src/lib/store.ts` only. Never call `localStorage` directly from components.
- `npx tsc -p .` and `npm run build` must pass before a task is marked COMPLETED.
- Never change unrelated behaviour as a side effect of a task.

## Testing expectations

For every task, as relevant:
- Type-check and production build.
- Open the affected pages in a browser and check the console for errors.
- Exercise every interaction the task touched.
- For visual changes, check desktop width and a 390px phone width.
- For data changes, reload the page and confirm persistence.
- Record what was tested in `PROGRESS.md`.

## Git

- Commit or push only when the owner asks.
- Remote: https://github.com/yassinemaazaoui114-git/VisualCraft (branch `main`).
