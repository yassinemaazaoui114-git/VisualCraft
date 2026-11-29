# VisualCraft — Progress

Last updated: 2026-11-29

## Current position

- **Current phase:** Phase 1 — Foundation & Quality Audit
- **Current task:** 1.4 Identify weak or inaccurate demos (NOT STARTED; next on NEXT TASK)
- **Last completed task:** 1.3

## Task status

### Phase 1 — Foundation & Quality Audit
| Task | Status |
| --- | --- |
| 1.1 Inspect codebase and document architecture | COMPLETED |
| 1.2 Audit features and navigation | COMPLETED |
| 1.3 Audit all 87 techniques | COMPLETED |
| 1.4 Identify weak or inaccurate demos | NOT STARTED |
| 1.5 Identify UI inconsistencies, bugs, technical problems | NOT STARTED |
| 1.6 Establish design and component standards | NOT STARTED |
| 1.7 Fix critical existing bugs | NOT STARTED |
| 1.8 Set up automated checks (added) | NOT STARTED |

### Phases 2–10
All tasks are NOT STARTED. The full list is in `ROADMAP.md`. Tasks marked **[Adjusted]** there already have partial implementations in the codebase: 2.4, 2.5, 2.10, 4.6, 5.2, 5.3, 6.2, 6.3, 6.4, 7.1, 7.2, 9.2 and 10.6. Tasks 7.0 and 2.12 were added.

## Completed tasks

### 1.1 Inspect the entire codebase and document the existing architecture — COMPLETED
- Read every source file under `src/`, the build config and the deployment config.
- Wrote `ARCHITECTURE.md`. It covers the stack, directory map, routes, content model, demo system (Stage, Monitor, scenes, the four ways demos are driven, pause and speed mechanics), state and persistence, search algorithm, UI shell, and 10 observations for later tasks.
- Created `ROADMAP.md`, `PROGRESS.md` and `PROJECT_RULES.md`.
- Adjusted the roadmap to match the real codebase: marked features that already exist, added task 1.8 (automated checks) and task 7.0 (IndexedDB before image attachments), and noted that no video footage exists.

### 1.2 Audit all existing features and navigation — COMPLETED
- Wrote `AUDIT.md`, section 1.2: a feature inventory (15 features, all working) and 22 navigation findings (N1–N22), each with a severity and the task that should fix it.
- High severity: closed mobile drawer stays in the tab order (N4), search palette has no focus trap or focus return (N7), interactive demos inside card links (N10, same as observation 2).
- No application code changed. `AUDIT.md` is the shared output file for 1.3–1.5 as well.

### 1.3 Audit all 87 existing techniques — COMPLETED
- Added section 1.3 to `AUDIT.md`: 19 entry findings (T1–T19), 5 collection-wide findings (C1–C5) and a verdict for each of the 87 techniques (53 OK, 34 need fixes).
- Scope was the content data. Demo accuracy is task 1.4, which also decides where `limitation` notes are needed (C2).
- High severity: wrong dolly aliases ("dolly zoom", "vertigo effect", "truck in") (T1); the dolly/zoom contrast points to a Zoom technique that doesn't exist, and Push In is described as a digital scale (T2).
- Added roadmap task **2.12** to add missing techniques (C5), because no task covered it.
- No application code changed.

## Blocked tasks

None.

## Important technical decisions

- **Documentation set:** `ARCHITECTURE.md` is the deliverable of 1.1 and must be updated whenever architecture changes.
- **Video demos:** stay as constructed animated simulations. Real footage would need a separate decision on assets, hosting and licensing by the owner.
- **Light theme (9.2):** demo plates keep their own palettes; video plates stay dark because they represent a monitor.

## Tests performed

### 1.1
- Data integrity script (ad hoc Node): 87 unique ids (44 frontend, 43 video), 0 broken `related` links, 0 techniques without a registered demo, 87 registry entries, 10 featured, 3 with a `limitation`.
- Checked the specific claims in `ARCHITECTURE.md` against the code: Stage lazy-mount margin, speed re-apply interval, recent-history cap of 24, callout animation-delay, ESLint not installed, gradient ids defined once in source but duplicated at runtime.
- `npx tsc -p .`: passed.
- `npm run build`: passed (JS 420 KB / 126 KB gzipped, CSS 92 KB).
- No application code changed in this task, so no browser regression test was needed. The browser test from the initial build session (all 87 plates sampled, navigation, search, favorites, collections, notes, persistence, 390px layout, clean console) still applies.

### 1.2
- `npx tsc -p .`: passed. `npm run build`: passed (JS 420 KB / 126 KB gzipped, CSS 92.5 KB).
- Chrome, desktop width: library filter then Back (filter lost), invalid `?category=`, Clear filters, category chip history, Back scroll position (kept), sidebar active state on a technique page, palette open via button, Ctrl K and `/`, Escape inside and outside the panel, focus return, click inside a card demo, collection create and delete with persistence check.
- 390px frame: mobile drawer open, Escape, backdrop close, tab order while closed; horizontal overflow on Home, Library, technique page, My Collection and Search (none); translator dot sizes.
- Console: no errors from normal use. The only exceptions came from synthetic key events dispatched on `window` by the test script, which exposed N8.
- Note: the Chrome window could not be resized (likely maximized), so the 390px checks ran in a same-origin iframe.

### 1.3
- An ad hoc script (data bundled with esbuild, then checked in Node) checked all 87 entries: every field present, summary lengths 42–95, aliases (one entry has none), self links (none), duplicate related links (none), one-way related links (47), duplicate names (2 pairs) and shared aliases (4).
- Read all 87 entries in full for accuracy. Checked the spring overshoot figure by calculation (damping ratio 0.577, which gives about 11% overshoot). Confirmed in the demo source that the objects named in the video prompts exist (cyclist, pillar).
- `npx tsc -p .`: passed. `npm run build`: passed (bundle unchanged). No UI changed, so no browser check was needed.

## Known issues

From the inspection, detailed in `ARCHITECTURE.md`, "Observations":
1. CSS-transition-driven frontend demos don't fully follow the speed and pause controls.
2. Interactive demos are nested inside links on cards. Clicking inside a demo navigates away, and the markup nests buttons inside anchors.
3. The second callout's `animation-delay` desyncs it from the timeline playhead.
4. Duplicate SVG gradient ids at runtime.
5. An open notes field doesn't pick up edits made in another tab.
6. Stale `eslint-disable` comments, with no ESLint installed.
7. No automated checks.
8. localStorage can't hold planned image attachments.
9. Fonts depend on Google Fonts being reachable.
10. `vercel.json` is not committed yet, so deep links would 404 on Vercel until it is pushed.

From 1.2: navigation and feature findings N1–N22 are listed in `AUDIT.md`. Most are scheduled for 1.7.

From 1.3: content findings T1–T19 and C1–C5 are listed in `AUDIT.md`. T1–T7 and T15 are scheduled for 1.7.
