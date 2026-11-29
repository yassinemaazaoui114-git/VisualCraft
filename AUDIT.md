# VisualCraft — Audit

Findings from the Phase 1 audit tasks. Each task adds its own section. Fixes happen in later tasks: the "Fix in" column says where. Nothing in this file has been fixed yet unless it says so.

Severity:
- **High**: breaks an expected action or blocks keyboard or screen-reader users.
- **Medium**: confusing or inconsistent, but there is a workaround.
- **Low**: polish.

## 1.2 Features and navigation

Audited on 2026-11-29 against commit `09c66fc`. Method: read every page, the shell and the shared components, then exercised the flows in Chrome at desktop width and in a 390px frame.

### Feature inventory

| Feature | Where | Works | Notes |
| --- | --- | --- | --- |
| Sidebar navigation, counts, learned meter | `Sidebar.tsx` | Yes | Category sub-links only appear on `/frontend` and `/video` (N1) |
| Mobile top bar and drawer | `Sidebar.tsx` | Yes | Closes on route change and backdrop tap; see N4, N5 |
| Search palette (Ctrl K, `/`, button) | `SearchPalette.tsx` | Yes | Arrow keys, Enter, recent items, example chips, "See all results"; see N6–N8 |
| Home: hero search, translator, entry cards, featured, recently added, favorites preview | `Home.tsx` | Yes | Empty hero search does nothing, with no feedback (N16) |
| Library with category chips (`?category=`) and grouped grid | `Library.tsx` | Yes | See N2, N3, N9 |
| Filter bar: text, status, sort | `Filters.tsx` | Yes | State is not kept in the URL (N2) |
| Technique page: demo, play/pause, restart, speed, limitation note | `Technique.tsx` | Yes | Speed and pause gaps already logged in ARCHITECTURE observation 1 |
| Favorite, learned, add to collection, notes, copy prompt | `ui.tsx`, `Technique.tsx` | Yes | Notes autosave after 400ms |
| Related techniques, previous/next (wraps within the section) | `Technique.tsx` | Yes | |
| Favorites page with section chips and filters | `Favorites.tsx` | Yes | See N12 |
| My Collection hub: collections, recently viewed, notes, learned | `Collections.tsx` | Yes | See N13, N14 |
| Collection detail: rename, delete, remove items | `Collections.tsx` | Yes | See N11 |
| Search results page, URL follows the query | `SearchPage.tsx` | Yes | See N12 |
| Not found page | `NotFound.tsx` | Yes | See N17 |
| Persistence and cross-tab sync | `store.ts` | Yes | Collection create and delete survived reload |

No console errors came from normal use. Horizontal page scroll at 390px: none on Home, Library, a technique page, My Collection or Search.

### Navigation findings

| # | Finding | Severity | Fix in |
| --- | --- | --- | --- |
| N1 | **No sidebar location on technique pages.** On `/t/:id` no sidebar item is active and the category sub-links collapse, because the section `NavLink` uses `end` and the sub-links render only on `/{section}`. Verified: zero active items on `/t/asymmetric-layout`. | Medium | 1.7 |
| N2 | **Filter state is lost on Back.** Text, status and sort live in component state, not the URL. Filtering the library to "glass", opening the result and pressing Back returns the unfiltered 44 techniques. The same applies to the section chips on Favorites and Search. | Medium | 1.7 |
| N3 | **Unknown `?category=` shows an empty library with no way out.** `/frontend?category=nope` shows no selected chip, no blurb and "Nothing here with these filters". The "Clear filters" button only resets text and status, so the empty state stays. | Medium | 1.7 |
| N4 | **Closed mobile drawer is still in the tab order.** The drawer is hidden with a transform and `pointer-events-none`, so its 12 links and buttons stay focusable, and screen readers find a second "Main" navigation. It needs `inert` (or unmounting) while closed. | High | 1.7 |
| N5 | **Escape doesn't close the mobile drawer**, and focus is neither moved into it on open nor returned to the menu button on close. | Medium | 1.7 |
| N6 | **Palette Escape only works when focus is inside the panel.** The handler is on the panel, not the document. Once focus leaves the panel (for example by pressing Tab past the last result, see N7), Escape does nothing. | Medium | 1.7 |
| N7 | **Palette doesn't manage focus.** No focus trap (Tab moves into the page behind the modal), the page behind isn't `inert`, and focus isn't returned to the opener on close. Verified: focus was not restored after closing. | High | 1.7 |
| N8 | **Shortcut handler assumes an Element target.** `e.target.closest` throws if a keydown reaches `window` with a non-element target. Normal key presses target `body` or an element, so users are unlikely to hit it, but the guard should check `instanceof Element`. | Low | 1.7 |
| N9 | **Category chips replace history; sidebar sub-links push it.** Picking a category with a chip can't be undone with Back, but picking the same category in the sidebar can. One behaviour should win (push is the expected one). | Low | 1.7 |
| N10 | **Interactive demos inside card links.** Already ARCHITECTURE observation 2. Confirmed: clicking "Save changes" inside the Buttons demo on a card navigated to `/t/buttons`. 9 buttons or inputs are nested inside `<a>` on `/frontend`. | High | 1.7 |
| N11 | **Collection delete confirmation can't be cancelled.** After "Delete collection", the button turns into "Delete …" and stays armed until you leave the page. There is no cancel and no timeout. | Medium | 1.7 |
| N12 | **"Library order" is the wrong label on Favorites and Search.** On Favorites the default order is newest favorite first; on Search it is relevance. The sort menu calls both "Library order". | Low | 2.x / 4.x |
| N13 | **Recently viewed shows 8 of up to 24 entries** with no way to see the rest. | Low | 7.x |
| N14 | **Your notes has no order.** Notes are listed in object-key order, not by recency, because notes carry no timestamp. | Low | 7.x |
| N15 | **Page title never changes.** Every route is titled "VisualCraft", so browser history, tabs and bookmarks can't tell technique pages apart. | Medium | 1.7 |
| N16 | **Empty hero search does nothing**, with no feedback. Opening the palette or focusing the field would be expected. | Low | 1.7 |
| N17 | **Not found page says "Search for a technique" but has no search action**, only "Go home". | Low | 1.7 |
| N18 | **No skip link.** Keyboard users tab through 10+ sidebar stops before reaching page content. | Medium | 1.7 |
| N19 | **Each card has two tab stops to the same page** (the plate link and the title link). That doubles the keyboard path through a 44-card library. | Low | 1.6 / 2.1 |
| N20 | **Translator dots are 6×6px tap targets** (20×6 when active) on phones. | Low | 1.6 |
| N21 | **Translator typing ignores reduced motion.** The typewriter and auto-advance run under `prefers-reduced-motion`, and keep running while off screen. | Low | 1.7 |
| N22 | **Duplicate scroll-to-top.** `TechniquePage` calls `window.scrollTo` in addition to `RouteEffects`. Harmless today; it should be removed when scroll handling is touched. | Low | 1.7 |

### Checked and fine

- Back after opening a technique from a scrolled library returned to the same scroll position in Chrome (3000px before and after).
- Ctrl K and `/` open the palette; `/` is ignored while typing in a field. Escape inside the palette closes it. Arrow keys and Enter work.
- Creating a collection navigates to it; deleting returns to `/collections`; both persist across reload.
- Mobile drawer opens from the top bar, closes on backdrop tap and on navigation.
- The search URL follows the typed query (debounced, `replace`), so results can be bookmarked.
- Previous and next wrap within the section in library order.

## 1.3 Technique content

Audited on 2026-11-29. Scope: the text and metadata of all 87 entries in `src/data/frontend.ts` and `src/data/video.ts` (summary, explanation, how it works, when to use, variations, aliases, keywords, related, prompt, limitation). Whether each demo shows its technique accurately is task 1.4.

Method: a script checked every entry for completeness (field lengths, missing aliases or keywords, self links, one-way links, duplicate names and aliases). Then every entry was read in full against standard frontend and film-editing usage.

### Summary

- **Complete:** every entry has every required field. No empty or placeholder text. Summaries are 42–95 characters, so they fit the two-line clamp on cards.
- **Accurate:** 53 of 87 entries need no change. 34 have at least one finding below. Most of these are aliases that name a different technique, which also sends search to the wrong place.
- **Two High findings**, both in the camera section that the project rules use as their example of accuracy: the dolly entry lists "dolly zoom" and "truck in" as aliases, and the dolly/zoom contrast points to a Zoom technique that doesn't exist.

### Entry findings

| # | Finding | Entries | Severity | Fix in |
| --- | --- | --- | --- | --- |
| T1 | **Wrong dolly aliases.** "dolly zoom" and "vertigo effect" are a separate technique (dolly while zooming the opposite way, so the subject keeps its size while the background warps). "truck in" is wrong: trucking is sideways movement. Searching "dolly zoom" or "vertigo" lands on a plain dolly. | `dolly-in-out` | High | 1.7 |
| T2 | **The zoom contrast has no target.** The dolly entry says "Compare with Zoom", but there is no lens Zoom technique, only Zoom Transition. Push In / Pull Out has the alias "slow zoom", and its prompt and how-it-works describe a scale-up (a digital zoom), while the app teaches that a push in is a camera move with parallax. The entry should say a true push in is a dolly toward the subject, and a scale is a "digital push". | `dolly-in-out`, `push-in-pull-out` | High | 1.7 (text), 2.12 (Zoom entry) |
| T3 | **"Smash cut" listed as an alias of Cut.** A smash cut is a specific abrupt cut between contrasting moments. It is correctly listed as a variation, so it should come out of the aliases. | `cut` | Medium | 1.7 |
| T4 | **"Wipe" listed as an alias of Mask Transition.** A wipe is its own classic transition (a geometric edge moving across the frame). | `mask-transition` | Medium | 1.7 |
| T5 | **"Datamosh" listed as an alias of Glitch Transition.** Datamoshing is a specific compression trick (dropping keyframes so motion smears one shot into the next). It is fine as a variation, not as a synonym. | `glitch-transition` | Medium | 1.7 |
| T6 | **"Bullet time" listed as an alias of Orbit Shot.** Bullet time freezes or slows time while the viewpoint moves, usually from a camera array. It is fine as a variation. | `orbit-shot` | Medium | 1.7 |
| T7 | **"Morph cut" listed as a variation of Shape Morphing.** Morph Cut is Premiere Pro's transition for smoothing jump cuts in talking-head footage, unrelated to shape tweening. | `shape-morphing` | Medium | 1.7 |
| T8 | **"Picture in picture" listed as an alias of Split Screen.** PiP is an inset window over a full frame, not panels side by side. | `split-screen-video` | Low | 5.3 |
| T9 | **"Pedestal" listed as an alias of Crane Shot.** A pedestal raises the camera straight up on a studio pedestal, with no arm and no arc. It is related but distinct. | `crane-shot` | Low | 5.3 |
| T10 | **Loose aliases that pull wrong search hits:** "fade to white" (Fade to Black), "flare" (Light Leaks; lens flare is a different optical effect), "sequence" (Montage), "intro" (Logo Animation), "time jump" (Jump Cut). | 5 entries | Low | 5.3 |
| T11 | **Spring numbers are off.** Stiffness 300 and damping 20 with mass 1 give a damping ratio of about 0.58, which overshoots about 11%, not "about 8%". Framer Motion is now called Motion. | `spring-animation` | Low | 2.2 |
| T12 | **Masonry "with no gaps" contradicts the prompt's 12px gap.** It means no ragged empty space between rows. The entry doesn't mention that CSS `columns` orders items top to bottom, not left to right. | `masonry-grid` | Low | 2.2 |
| T13 | **Gradient mesh doesn't say it is an approximation.** A true mesh gradient (Illustrator, Figma) is a grid of colored points. Layered blurred radial gradients are the web approximation. | `gradient-mesh` | Low | 2.2 |
| T14 | **Aliases borrowed from neighbouring patterns:** "depth of field" (Background Blur), "drawer" (Sidebars; it is also the slide-in drawer), "context menu" (Dropdowns), "segmented control" (Tabs), "liquid glass" (Glassmorphism; Apple's Liquid Glass relies on refraction and is already a variation), "dynamic island" (Morphing; an Apple product feature). | 6 entries | Low | 5.3 |
| T15 | **Duplicate display names.** "Split Screen" and "Text Reveal" each exist in both sections. In the palette, search results and the related list the names are identical; only a small category label tells them apart. Suggested names: "Split Screen Layout" vs "Split Screen", and "Text Reveal" vs "Title Reveal". | 4 entries | Medium | 1.7 |
| T16 | **Component prompts leave out accessibility.** The prompts for tabs, accordions, carousels, sliders, tooltips, navigation bars and sidebars ask for no keyboard support, ARIA roles or focus handling, so the code they generate would be inaccessible. The carousel prompt autoplays every 4 seconds with only hover to pause: no pause button and no reduced-motion handling (WCAG 2.2.2). Modals, dropdowns and command palettes already get this right. | 7 entries | Medium | 2.11 / 8.x |
| T17 | **Cards has no aliases**, the only entry without any ("tile", "content card", "product card"). | `cards` | Low | 5.3 |
| T18 | **Motion tracking aliases mix 2D and 3D.** "camera tracking" and "match moving" mean 3D camera solving. The entry and demo show 2D point tracking. Both already appear as variations. | `motion-tracking` | Low | 5.3 |
| T19 | **Freeze frame says the editor "exports one frame".** Editors normally add a frame hold in the timeline; exporting a still is the old workaround. | `freeze-frame` | Low | 2.2 |

### Collection-wide findings

| # | Finding | Severity | Fix in |
| --- | --- | --- | --- |
| C1 | **47 one-way related links.** For example, Buttons links to Magnetic Buttons, but Magnetic Buttons doesn't link back. Not wrong, but the graph is uneven, and no link says why it is related. | Low | 2.10 |
| C2 | **Only 3 entries use `limitation`** (luma fade, motion tracking, rotoscoping). Several other video demos are simulations (camera moves on 2D layers, slow motion, motion blur, grain). Whether they need a note depends on the demo accuracy review. | Medium | 1.4 |
| C3 | **"When to use" is thin in the video section.** The median is 90 characters, against 115 for frontend, and 15 video entries are under 80 (1 frontend entry). Several are only a list of genres ("Use for high-energy edits, social videos and music videos.") with no guidance on when not to use it. | Medium | 2.9 |
| C4 | **Prompts depend on the demo.** Many video prompts refer to objects in the plate ("the cyclist", "the dark pillar", "this layered scene", "the sun"). They match the demos, but out of context a copied prompt refers to things the reader's footage doesn't have. | Low | 8.x |
| C5 | **Coverage gaps.** Techniques people commonly look up are missing. Video: Zoom (lens), Dolly Zoom, Wipe, Smash Cut, Cutaway / Insert, Establishing Shot, Shot Sizes, Rack Focus, Time-lapse / Hyperlapse, Reverse, Color Grading, Chroma Key (green screen), Double Exposure, Vignette, Stabilisation. Frontend: Toasts / Notifications, Skeleton Loading, Spinners and Progress, Toggle Switch, Infinite Scroll, Marquee, Scroll-driven Animation (progress-linked), Typewriter, 3D Tilt Card, Pagination, Breadcrumbs, Badges / Chips, Dark Mode. No roadmap task covered adding techniques, so task 2.12 was added. | Medium | 2.12 |

### Per-technique verdicts

"OK" means accurate and complete as written. Collection-wide findings C1–C5 apply to every entry and aren't repeated here.

#### Frontend (44)

| Technique | id | Verdict | Findings |
| --- | --- | --- | --- |
| Buttons | `buttons` | OK | — |
| Cards | `cards` | Fix | T17 |
| Navigation Bars | `navigation-bars` | Fix | T16 |
| Sidebars | `sidebars` | Fix | T14, T16 |
| Modals | `modals` | OK | — |
| Dialogs | `dialogs` | OK | — |
| Accordions | `accordions` | Fix | T16 |
| Dropdowns | `dropdowns` | Fix | T14 |
| Tooltips | `tooltips` | Fix | T16 |
| Tabs | `tabs` | Fix | T14, T16 |
| Carousels | `carousels` | Fix | T16 |
| Sliders | `sliders` | Fix | T16 |
| Forms | `forms` | OK | — |
| Command Palettes | `command-palettes` | OK | — |
| Bento Grid | `bento-grid` | OK | — |
| Masonry Grid | `masonry-grid` | Fix | T12 |
| Split Screen | `split-screen` | Fix | T15 |
| Asymmetric Layout | `asymmetric-layout` | OK | — |
| Dashboard Layout | `dashboard-layout` | OK | — |
| Full-screen Hero | `full-screen-hero` | OK | — |
| Sticky Sections | `sticky-sections` | OK | — |
| Overlapping Layouts | `overlapping-layouts` | OK | — |
| Fade In / Fade Out | `fade-in-out` | OK | — |
| Slide In | `slide-in` | OK | — |
| Scale Animation | `scale-animation` | OK | — |
| Stagger Animation | `stagger-animation` | OK | — |
| Hover Effects | `hover-effects` | OK | — |
| Scroll-triggered Animation | `scroll-triggered-animation` | OK | — |
| Parallax Scrolling | `parallax-scrolling` | OK | — |
| Magnetic Buttons | `magnetic-buttons` | OK | — |
| Cursor-following Effects | `cursor-following` | OK | — |
| Text Reveal | `text-reveal` | Fix | T15 |
| Page Transitions | `page-transitions` | OK | — |
| Morphing | `morphing` | Fix | T14 |
| Spring Animation | `spring-animation` | Fix | T11 |
| Glassmorphism | `glassmorphism` | Fix | T14 |
| Neumorphism | `neumorphism` | OK | — |
| Background Blur | `background-blur` | Fix | T14 |
| Gradient Mesh | `gradient-mesh` | Fix | T13 |
| Noise Texture | `noise-texture` | OK | — |
| Grain Effect | `grain-effect` | OK | — |
| Glow Effect | `glow-effect` | OK | — |
| Blend Modes | `blend-modes` | OK | — |
| Image Masking | `image-masking` | OK | — |

#### Video (43)

| Technique | id | Verdict | Findings |
| --- | --- | --- | --- |
| Cut | `cut` | Fix | T3 |
| Jump Cut | `jump-cut` | Fix | T10 |
| Match Cut | `match-cut` | OK | — |
| Cross Dissolve | `cross-dissolve` | OK | — |
| Fade to Black | `fade-to-black` | Fix | T10 |
| Whip Pan | `whip-pan` | OK | — |
| Zoom Transition | `zoom-transition` | OK | — |
| Mask Transition | `mask-transition` | Fix | T4 |
| Glitch Transition | `glitch-transition` | Fix | T5 |
| Luma Fade | `luma-fade` | OK | — |
| Dolly In / Out | `dolly-in-out` | Fix | T1, T2 |
| Pan | `pan` | OK | — |
| Tilt | `tilt` | OK | — |
| Tracking Shot | `tracking-shot` | OK | — |
| Orbit Shot | `orbit-shot` | Fix | T6 |
| Crane Shot | `crane-shot` | Fix | T9 |
| Handheld Movement | `handheld` | OK | — |
| Push In / Pull Out | `push-in-pull-out` | Fix | T2 |
| Dutch Angle | `dutch-angle` | OK | — |
| Kinetic Typography | `kinetic-typography` | OK | — |
| Text Reveal | `video-text-reveal` | Fix | T15 |
| Motion Tracking | `motion-tracking` | Fix | T18 |
| Shape Morphing | `shape-morphing` | Fix | T7 |
| Logo Animation | `logo-animation` | Fix | T10 |
| Lower Thirds | `lower-thirds` | OK | — |
| Animated Callouts | `animated-callouts` | OK | — |
| J-Cut | `j-cut` | OK | — |
| L-Cut | `l-cut` | OK | — |
| Speed Ramp | `speed-ramp` | OK | — |
| Slow Motion | `slow-motion` | OK | — |
| Match on Action | `match-on-action` | OK | — |
| Montage | `montage` | Fix | T10 |
| Cross Cutting | `cross-cutting` | OK | — |
| Freeze Frame | `freeze-frame` | Fix | T19 |
| Time Remapping | `time-remapping` | OK | — |
| Motion Blur | `motion-blur` | OK | — |
| Glitch | `glitch` | OK | — |
| Chromatic Aberration | `chromatic-aberration` | OK | — |
| Film Grain | `film-grain` | OK | — |
| Light Leaks | `light-leaks` | Fix | T10 |
| Masking | `masking` | OK | — |
| Rotoscoping | `rotoscoping` | OK | — |
| Split Screen | `split-screen-video` | Fix | T8, T15 |
