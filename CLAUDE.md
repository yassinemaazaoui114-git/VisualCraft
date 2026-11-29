# VisualCraft — Session Instructions

The owner clears the chat between tasks to save tokens. Every session starts with no memory of earlier ones. This file, together with the documents below, is the full context. Do not ask the owner to re-explain the project.

## When the owner says "NEXT TASK" (any capitalisation or wording)

1. Read `PROJECT_RULES.md`. It sets how to work and is binding.
2. Read `PROGRESS.md` to find the current task: the first task in `ROADMAP.md` that is not COMPLETED.
3. Read that task, plus any **[Adjusted]** notes on it, in `ROADMAP.md`.
4. Read the parts of `ARCHITECTURE.md` relevant to the task before touching code.
5. Inspect the actual code the task affects, then implement exactly that one task.
6. Test it as described in `PROJECT_RULES.md`: type-check, build, and a browser check when UI is affected.
7. Update `PROGRESS.md`: task status, current task, tests performed, decisions and known issues. If the architecture changed, update `ARCHITECTURE.md` too.
8. Give a concise report: what was done, what to test, and what the next task is. Then stop.

Never start a second task in the same session. Never commit or push unless asked.

## Other short commands

- **"status"** or **"where are we"**: summarise `PROGRESS.md` (current phase and task, last completed task, blockers) without changing anything.
- **"push"**: commit all changes with a clear message and push to `origin main`.

## Project in one paragraph

VisualCraft is a React 18 + TypeScript + Vite + Tailwind 4 single-page app. It is a visual dictionary of 87 frontend and video techniques. Each technique has a live demo (`src/demos/**`) and content data (`src/data/**`). User data (favorites, collections, learned, notes, recently viewed) lives in localStorage through `src/lib/store.ts`. Run it with `npm run dev` on port 5173. The design is dark, with an iris accent for frontend and a tungsten accent for video. Preserve it.
