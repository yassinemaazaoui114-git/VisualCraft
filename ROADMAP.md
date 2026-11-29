# VisualCraft — Development Roadmap

Statuses are tracked in `PROGRESS.md`. Rules for working through this list are in `PROJECT_RULES.md`.

Notes marked **[Adjusted]** record changes to the original plan, based on what the codebase already contains (see `ARCHITECTURE.md`).

## Phase 1 — Foundation & Quality Audit

- **1.1** Inspect the entire codebase and document the existing architecture.
- **1.2** Audit all existing features and navigation.
- **1.3** Audit all 87 existing techniques for accuracy, completeness and quality.
- **1.4** Identify weak, misleading or inaccurate visual demonstrations.
- **1.5** Identify UI inconsistencies, bugs and technical problems.
- **1.6** Establish reusable design and component standards.
- **1.7** Fix critical existing bugs without changing unrelated functionality.
- **1.8** **[Added]** Set up automated checks: a data integrity script (unique ids, valid related links, a demo for every technique), lint, and a smoke-test command. The project has no automated checks today.

## Phase 2 — Technique Learning Experience

- **2.1** Improve the technique detail page.
- **2.2** Establish a consistent technique information structure.
- **2.3** Improve visual demonstrations, based on the 1.3 and 1.4 audit.
- **2.4** Add playback controls: play, pause and replay. **[Adjusted]** Play, pause and restart already exist on the detail page. This task makes pause reliable for every demo, including ones driven by CSS transitions, and decides whether cards need controls.
- **2.5** Add adjustable demonstration speed. **[Adjusted]** 0.25×–2× already exists. Demos driven by CSS `transition` (about 19 places) ignore it; make them follow the speed setting.
- **2.6** Add before-and-after comparisons.
- **2.7** Add technique variations and examples. Today variations exist only as text chips.
- **2.8** Add difficulty levels.
- **2.9** Add use cases and practical explanations.
- **2.10** Add related techniques. **[Adjusted]** Every technique already has related links. This task reviews their quality and explains each relationship.
- **2.11** Add implementation information and relevant tools.
- **2.12** **[Added]** Add missing techniques found in the 1.3 audit (`AUDIT.md`, C5), starting with Zoom (lens), Dolly Zoom, Wipe and Smash Cut, which existing entries already refer to. Each new technique needs content, a demo, and a registry entry. Split into lettered subtasks per batch.

## Phase 3 — Frontend Visual Playground

- **3.1** Create a reusable interactive demonstration system. This builds on `Stage` and `DemoContext`; demos declare their adjustable parameters.
- **3.2** Allow changing animation speed.
- **3.3** Allow changing duration.
- **3.4** Add easing function controls.
- **3.5** Allow changing direction and other relevant properties.
- **3.6** Allow changing colors, sizes and other visual properties when applicable.
- **3.7** Add reset controls.
- **3.8** Show relevant CSS/JavaScript implementation.
- **3.9** Add more complex interactive demonstrations.

## Phase 4 — Video Editing Demonstrations

- **4.1** Improve video technique demonstration architecture (`Monitor`, scenes, timeline model).
- **4.2** Create realistic transition demonstrations.
- **4.3** Create camera movement demonstrations.
- **4.4** Create motion graphics demonstrations.
- **4.5** Improve timeline visualizations.
- **4.6** Add playback controls and speed controls. **[Adjusted]** These are shared with 2.4 and 2.5. This task covers video-specific needs: scrubbing, and frame stepping across the transition point.
- **4.7** Add before-and-after examples.
- **4.8** Explain how to reproduce each technique in editing software.
- **4.9** Include relevant editing software and terminology.

**[Adjusted]** The project contains no video footage. Demonstrations stay as constructed animated simulations unless the owner provides or licenses real clips. Footage would need its own task covering asset size, hosting and licensing.

## Phase 5 — Search & Discovery

- **5.1** Improve global search.
- **5.2** Search by descriptions and ordinary language. Partly exists through the synonym map and keyword fields in `src/lib/search.ts`.
- **5.3** Add synonyms and alternative technique names. **[Adjusted]** `aliases` and `keywords` exist. This task extends their coverage and reviews them.
- **5.4** Improve category filtering.
- **5.5** Add advanced filters.
- **5.6** Add search suggestions.
- **5.7** Add related search results.
- **5.8** Improve empty search results and recommendations.

## Phase 6 — Learning Tools

- **6.1** Improve learning progress tracking.
- **6.2** Add learned and not-yet-learned states. **[Adjusted]** This exists: the toggle, sidebar progress and a filter. Review and polish it.
- **6.3** Add personal notes for techniques. **[Adjusted]** This exists, with autosave and a list on My Collection. Review it, including cross-tab sync.
- **6.4** Add recently viewed techniques. **[Adjusted]** This exists, keeping the last 24. Review it.
- **6.5** Add difficulty-based learning paths. Depends on 2.8.
- **6.6** Create guided learning collections.
- **6.7** Add optional quizzes and recognition exercises.

## Phase 7 — Personal Inspiration Library

- **7.1** Improve favorites. Basic favorites exist.
- **7.2** Create custom collections. **[Adjusted]** Create, rename, delete and add/remove already exist. This task focuses on improvements.
- **7.3** Allow adding personal references.
- **7.4** Allow saving external URLs.
- **7.5** Allow adding personal notes and descriptions.
- **7.6** Allow attaching screenshots or images. **[Adjusted]** This depends on new task 7.0.
- **7.7** Improve collection organization.
- **7.0** **[Added]** Move binary storage to IndexedDB before 7.6. localStorage holds about 5 MB of strings, which is not enough for images. Keep `store.ts` as the single entry point.

## Phase 8 — AI Prompt Studio

- **8.1** Improve the AI prompt structure for every technique.
- **8.2** Add customizable prompt generation.
- **8.3** Add implementation technology selection.
- **8.4** Add animation and behavior parameters. Can reuse the 3.x playground parameters.
- **8.5** Allow combining multiple techniques in one prompt.
- **8.6** Add prompt preview and editing.
- **8.7** Add copy and save functionality.

## Phase 9 — User Experience & Accessibility

- **9.1** Improve responsive layouts.
- **9.2** Implement or improve light theme. **[Adjusted]** No light theme exists, and every color token is dark-only. Demo plates use their own internal palette (`--d-*`), and video plates should stay dark because they represent a monitor.
- **9.3** Improve mobile and tablet navigation.
- **9.4** Improve keyboard accessibility.
- **9.5** Improve accessibility and contrast.
- **9.6** Improve loading, empty and error states.
- **9.7** Optimize performance.
- **9.8** Improve consistency across all pages.

## Phase 10 — Data, Deployment & Final Polish

- **10.1** Review local data storage.
- **10.2** Add backup and restoration.
- **10.3** Add export and import for personal data.
- **10.4** Test persistence and recovery.
- **10.5** Verify GitHub compatibility.
- **10.6** Verify Vercel deployment compatibility. **[Adjusted]** `vercel.json` (SPA rewrite) exists locally but is not committed yet.
- **10.7** Test major browsers and screen sizes.
- **10.8** Perform a complete functional audit.
- **10.9** Perform a complete visual design audit.
- **10.10** Fix remaining issues and prepare the final release.
