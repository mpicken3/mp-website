# MP/OS Current State

Updated: 2026-11-23. Snapshot of the actual working tree, including uncommitted work.
This supersedes old chunk-status claims; implemented does not mean browser-accepted.

## Current milestone

Interaction prototype plus initial registry, canonical-content and mobile foundations exist.
Implementation-first development is accepted: deliver one bounded working slice, validate, then stop.
The latest slice uses curved shell slices for mouse buttons, widens/rounds the mat, suppresses raised-mug shadows, groups lamp/photo and adds felt panel texture; visual acceptance is pending.
The repository is beyond the early Chunk 02 snapshot, but the old roadmap's completion numbers do not reliably describe it.

## Implemented

- Seated framing now uses position [0, 1.35, 0.86] and -0.22 rad pitch; CRT is scaled 1.25x with matched DOM surface and proportional focus distance; FOV is unchanged. Upper panels have felt color/height grain, desk has fine laminate grain, and procedural textures use mipmaps.
- PC casing: rounded textured shell, deeper rear housing, lower computer enclosure, drive slot, speaker vents, seam and status light; screen geometry/DOM alignment retained. Wastebasket contains procedural paper, wrappers and unbranded silver cans.
- Peripheral detail: stationary mouse with shallow shell-slice buttons and wider rounded dark mat; tube cables run above the desk into side sockets; photo moved forward 0.06 units. Mug lifts on hover without a cast shadow to reveal an MP coaster; steam/click behavior removed, reduced motion supported.
- Accessories: weighted-base metal task lamp with warm downward light and click toggle; blank notes attached below the screen; monitor-green clock; beige-gray keyboard; wood frame with cream mat and local generated landscape texture; lamp overhangs the frame, both angled toward the seat.
- Scene appearance: light partition panels with inset green fabric bands, brown rails/desk edging, textured green carpet, rounded laminate desk, individual keyboard keycaps and spacebar, two-button mouse and cables. Cooler lighting and softer effects remain.

- `/scene` -> `components/experience/PortfolioExperience.tsx` composes the physical scene and existing DOM desktop.
- `experienceState.ts` owns ROOM / APPROACH / FOCUSED / RETREAT, interruption guards and arrival revisions.
- Monitor-wide entry, a DOM entry button, visible Exit, child-consumable Escape, and reduced-motion handling are wired.
- `components/3d/sceneConfig.ts` centralizes camera/framing/look values; travel is currently 0.8 seconds each way.
- The camera target is in front of the screen; `MonitorScreen.tsx` gates the injected DOM content on FOCUSED.
- `components/monitor/appRegistry.ts` and `appImplementations.tsx` register About, Experience, Projects, Resume, Contact, Terminal.
- `desktopState.ts` supports one active app, open/close/reset; `WindowManager.tsx` adds title and close controls.
- `content/portfolio.ts`, `types.ts`, `publicPortfolio.ts` hold provisional canonical data and a public transform.
- `lib/data/profile.ts` and `projects.ts` adapt canonical content for existing consumers.
- Resume/contact views reference canonical availability/links; no fake resume download is advertised when unavailable.
- `/mobile` renders `JsonPortfolio`; `/` selects it after mount for widths <=767px or a coarse pointer.
- Desktop `/` remains the conventional homepage; `/scene` remains a separate explicit route.
- Canvas unsupported-WebGL fallback links to `/mobile`.
- Public about/project/resume/contact/typing routes and optional APIs remain in the repository.

## Incomplete / known issues

- Windows are a single active panel: no multiwindow overlap, z-order, dragging or full keyboard window lifecycle.
- TerminalApp still embeds typing + leaderboard; no portfolio command parser or terminal command mode exists.
- Typing remains the old passage engine; audited start-key/accuracy defects and missing timed modes are not repaired.
- Canonical content is provisional: experience/education are empty; project/person text and service-homepage links remain samples.
- Resume metadata says unavailable; genuine resume, contact details and case-study facts need owner input.
- ExperienceApp is still a placeholder rather than a populated canonical experience view.
- Mobile JSON preserves serialized text with syntax highlighting, HTTP(S)/email anchors and education; current education is empty and placeholder links remain excluded.
- Mobile selection happens after hydration; direct `/scene` still mounts the scene on mobile.
- Canvas fallback exists, but no general scene error boundary/context-loss recovery was found.
- Optional leaderboard needs DATABASE_URL; prior audit observed 500 when missing. No live DB validation this task.
- Contact API can report success without sending when email configuration is missing; not repaired.
- Camera/DOM framing, focus behavior, resize, mobile loading and fallback coverage still require browser/device acceptance.

## Important boundaries

- R3F owns physical geometry/camera; React DOM owns applications and portfolio information.
- Experience lifecycle and desktop state remain separate; content is not UI state.
- Preserve current public URLs and useful procedural 3D work.
- Do not invent content, add unnecessary dependencies, or expand MP/OS into a full OS simulator.
- Historical documents describe past observations/proposals, not current completion or authorization.

## Validation evidence and commands

- Peripheral/coaster slice: type-check, lint, all 21 tests and production build passed. Sampled cable tube surfaces stay above the desktop (minimum y > 0.788 versus desk y 0.78). Hover feel and visual geometry need browser review. Preview now serves the production build on port 3100; browser/visual acceptance remains pending.

- Desk layout slice: type-check/lint passed; `/scene` returned HTTP 200. Eight conservative object footprints fit within the desk without overlap (cables excluded). Focus tests now check scaled world-space bezel/DOM dimensions. Browser acceptance remains pending; no production build was run.

- Mobile JSON slice: `npm.cmd test` passed all 21 tests, zero failures; `npm.cmd run type-check` passed.
- Rendered-markup tests verify exact serialized text, supported link schemes and education propagation; they do not establish browser acceptance.
- Tests cover experience lifecycle, timing/look/framing helpers, content transforms, registry, one-active-app state and typing helpers.
- These tests do not establish WebGL rendering, multiwindow behavior, full typing correctness or genuine portfolio content.
- PowerShell blocks the npm.ps1 wrapper here; use `npm.cmd` for the same package scripts on Windows.
- Available gates: `npm test`, `npm run type-check`, `npm run lint`, `npm run build`.
- `npm.cmd run lint` passed without warnings/errors; `npm.cmd run build` passed, including static `/mobile` generation.
- Built `/mobile` HTML contains the JSON code markup, education and syntax styles. No browser/visual acceptance was performed this task.
- Fresh install, real database/email integration and production device performance remain unverified.
- Setup and optional backend prerequisites: [README.md](README.md).

## Next

Immediate next step: owner reviews the scene appearance baseline and directs the next bounded visual adjustment. Canonical content still needs owner-approved facts and links for release.
Review the mobile slice in a browser; scene interaction/framing still needs user testing.
Do not auto-execute another development or a chunk number.
Use [MASTER_ROADMAP.md](MASTER_ROADMAP.md) only to support planning, then supply one bounded prompt.
