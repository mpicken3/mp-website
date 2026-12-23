> Historical detailed migration proposal. [MASTER_ROADMAP.md](../MASTER_ROADMAP.md) is the concise planning reference; [CURRENT_STATE.md](../CURRENT_STATE.md) is current status. These chunks are not the routine agent context or an executable task queue.

# MP/OS Migration Plan — proposed after Phase 0

Date: 2026-09-17. This is a proposal, not implementation authorization. Phase 0 stops after this document and [CURRENT_STATE_AUDIT.md](CURRENT_STATE_AUDIT.md). Approved requirements remain in [../transition-docs/](../transition-docs/README.md).

## Constraints and migration strategy

Preserve useful prototype behavior and the eight pre-existing modified 3D files. Do not reset them to HEAD. Use small vertical changes with their own acceptance evidence; do not combine framework upgrades, database changes, final visual design, and product migration.

The central boundary is physical R3F environment versus semantic React DOM portfolio/OS. Introduce an experience composition layer, explicit ROOM/APPROACH/FOCUSED/RETREAT semantics, an independent desktop registry/window model, and presentation-independent content. Names such as `components/experience`, `components/os`, `content`, and `state` are useful destinations, not a mandate for a large move-only rewrite. Move one concern when ownership becomes clear; compatibility exports/adapters can keep existing consumers working.

Keep `/about`, `/projects`, `/projects/[slug]`, `/resume`, `/contact`, `/typing` and `/scene` available during migration. Prototype the desktop journey on `/scene`; switch `/` only once desktop, mobile and failure alternatives are useful. Existing slugs remain stable. Public routes are the conservative initial deep-link strategy; transient window state stays out of URLs. Later app views can open records internally while retaining explicit share links to public routes. This recommendation needs no routing library or catch-all desktop URL model.

Score/auth persistence is deferred, not deleted. Preserve schemas, endpoints and any existing data until a separate retention/feature decision. The optional contact transport needs its own decision; access to contact information does not. Remove no dependencies in the first implementation chunk: unused direct packages can be cleaned up after reference checks in a dedicated optional maintenance change.

Final palette/fonts/icons/art, sound, boot theatrics, extra room interactions, OS customization, minimize/maximize/taskbar/persistence, CMS, and backend identity redesign are not prerequisites for the core migration.

## Baseline and validation conventions

Current `npm run type-check`, `npm run lint`, and `npm run build` pass. Build warns that Browserslist data is stale. `npm test` is currently absent. Development and production servers work. `/resume.pdf` currently returns 404 and `/api/leaderboard` returns 500 without DATABASE_URL. Database delivery and browser behavior were not validated; the browser runtime had no connected instance.

For each chunk below:

- **G** means run `npm run type-check`, `npm run lint`, and `npm run build`, sequentially when generated Next types/build output are involved. Do not run build and dev concurrently against the same `.next` directory.
- **T** means the focused behavioral test invocation introduced in chunk 01 (`npm test -- <relevant test path>` if its chosen runner supports that forwarding). Exact paths become part of the chunk's PR. Until chunk 01 lands there is no passing test command to claim.
- **D** means `npm run dev -- --hostname 127.0.0.1 --port 3100`, followed by the specified browser/manual checks and server shutdown. A working browser is required for UI acceptance; HTTP smoke checks alone do not replace it.
- **P** means `npm run start -- --hostname 127.0.0.1 --port 3100` after a fresh successful build, followed by specified route checks and shutdown.
- **S** means the installed Prisma CLI `validate --schema <chosen path>`, with DATABASE_URL supplied through a child-process environment. A dummy local URL may validate syntax only; it must never be reported as a database integration pass.

Use existing installed tools during ordinary work. A future clean-install check (`npm ci`, then explicit Prisma generation if required) belongs in an authorized disposable environment; it was prohibited in Phase 0 and remains unverified. Do not run `db:push` or migrations merely to make a frontend build green. Runtime/email tests must use controlled fixtures/services when those features are actually in scope.

Automate deterministic state, command, content, and typing behavior. Use manual/browser checks for camera feel and visual alignment. Do not add snapshots that freeze prototype styling, broad end-to-end machinery before it is useful, or tests that merely restate markup. Add tests and fixes in the same behavioral chunk; do not create a permanently red baseline suite for known defects.

## Chunk 01 — reproducible validation foundation (recommended first PR, Phase 1)

**Scope:** Document the actual core/optional-backend startup requirements and introduce the smallest useful deterministic test harness using installed TypeScript and Node's test facilities. Seed it with the existing pure typing helper's zero-duration/empty-input/known-count cases and existing project slug uniqueness. Keep known store defects documented until their repair chunk. Distinguish no-database core operation from optional API operation.

**Affected:** `package.json` scripts only as needed for tests; a small `tests/` runner/fixtures; root README/setup guidance and audit references. Do not change package versions or lockfile. Document that the default Prisma CLI selects root `schema.prisma`; do not consolidate schemas in this PR. Reference `transition-docs/` correctly without moving the approved documents.

**Acceptance:** A new contributor can identify G, the new test command, core startup, and optional prerequisites. `npm test` runs genuine deterministic tests and exits nonzero on an assertion failure. No app behavior, route, scene transform or backend contract changes. Existing user edits remain intact.

**Validation:** G; `npm test`; D and P smoke `/`, `/scene`, `/projects/retro-portfolio` and unknown-slug 404. Keep missing PDF/backend limitations explicit rather than weakening gates. Fresh install remains a separately authorized check.

**Dependencies:** Phase 0 review only.

**Out of scope:** Camera fixes, negative-accuracy repair, UI redesign, dependency cleanup/updates, auth implementation, DB writes, claiming browser checks passed without a browser.

## Chunk 02 — experience boundary and graybox composition (Phase 2)

**Scope:** Add a thin composition point for `/scene`, preserve desk/cubicle/monitor primitives, and centralize named seated/monitor geometry measurements and tunable camera values. Keep current UI functioning through an adapter. Physical monitor geometry emits interaction intent rather than importing portfolio concepts. Defer existing decorative behavior in a clearly scoped composition change only if it interferes with validation; leave its files intact.

**Affected:** `app/scene/page.tsx`, new `components/experience/PortfolioExperience.tsx` (or equivalent), `components/3d/Scene.tsx`, environment primitives, Monitor and shared scene configuration. Do not move every `components/3d` file just to match the candidate directory tree.

**Acceptance:** Existing seated room still loads full viewport at `/scene`; monitor is the obvious target; desk/cubicle/CRT do not rely on production assets. All named pose/screen dimensions have a discoverable source. Public routes remain reachable. Composition does not introduce project/terminal data into environment modules.

**Validation:** G, T for any introduced configuration invariants; D at multiple desktop aspect ratios, plus existing public-route smoke checks. Inspect actual initial room before claiming composition acceptance.

**Dependencies:** 01.

**Out of scope:** New art, final materials, extra interactive objects, final OS, root-route cutover, backend changes.

## Chunk 03 — explicit reversible camera and monitor interaction (Phase 3)

**Scope:** Replace boolean-only experience intent with ROOM/APPROACH/FOCUSED/RETREAT and explicit completion events. Define legal handling for rapid monitor clicks and Exit/Escape during travel. Preserve an always-clear exit path. Correct the camera target that currently coincides with the screen plane. Make pointer-look damped, constrained, and disabled outside ROOM. Implement reduced-motion transitions now, not only in final hardening.

**Affected:** New experience state/controller; `CameraController.tsx`, `InteractionManager.tsx`, camera store compatibility, Monitor, shared configuration, `FocusModeHint.tsx`. Keep per-frame camera values in refs unless another owner demonstrably needs them. Scope raycasts/listeners to the Canvas and exclude DOM controls. Define one cursor owner/cleanup path.

**Acceptance:** Monitor body/screen click requests approach; arrival enables focused mode; visible DOM Exit and appropriate Escape request retreat; arrival restores ROOM. Repeated clicks, mid-transition exit, remount, and reduced motion cannot leave state stuck. Keyboard entry exists. Focus target retains a positive screen distance and physical bezel. Start with approximately 0.8–1.2-second travel and tunable ±12–15-degree horizontal look, then assess feel rather than treating values as immutable. No large motion is required for reduced-motion users.

**Validation:** G; T for legal/ignored transitions, rapid sequences and completion ordering; D for monitor-wide hits, Exit, Escape, pointer-look suspension, reduced motion, resize and several refresh rates where available. Record actual camera-feel/bezel review. **Do not advance to full OS work until this interaction is accepted.**

**Dependencies:** 02; connected browser for acceptance.

**Out of scope:** Full OS, new content, decorative effects, score/auth work, new animation dependency.

## Chunk 04 — DOM/CRT registration and focus contract (Phase 4)

**Scope:** Prove a real DOM surface in focused mode using the current Drei Html approach first. Inject surface content through the experience composition boundary, removing direct app ownership from `MonitorScreen`. Use placeholder OS content to isolate projection/readability problems. Define focus entry/restoration and how child Escape consumption precedes room exit.

**Affected:** `MonitorScreen.tsx`, experience composition, screen/pose configuration, focused controls; a placeholder surface. Existing desktop can be adapted through the same slot without rebuilding every app.

**Acceptance:** UI only receives input when ready; text/links/buttons work at ordinary and enlarged zoom; bezel remains visible; roughly 80–90% useful viewport framing is tested rather than guessed. Resize and aspect changes do not push essential actions out of reach. Tab navigation and pointer coordinates align with visible controls. Leaving focus restores a sensible room/entry control. Environment code contains no portfolio or command implementation.

**Validation:** G; T for input readiness/focus orchestration where deterministic; D at desktop/laptop widths and 100%/200% zoom, pointer hit tests, keyboard-only entry/exit, and reduced motion. Document whether transformed Html remains viable; if not, propose a bounded overlay alternative with the same acceptance criteria before replacing it.

**Dependencies:** 03 and its manual feel review.

**Out of scope:** Final desktop styling, production CRT curvature/shaders, multiwindow behavior, mobile JSON, full-screen page swap that loses the bezel.

## Chunk 05 — data-driven app registration (Phase 5a)

**Scope:** Replace the hard-coded view union/title chain/conditional list with a registry separating app metadata from content. Register About, Experience, Projects, Resume, Contact and Terminal with folder/file/application semantics. Use a clearly provisional Experience body until canonical content is ready.

**Affected:** `DesktopOS.tsx`, proposed `components/os/AppRegistry.ts`, existing monitor app adapters and shell entry controls. Keep existing app bodies and single-pane behavior temporarily.

**Acceptance:** All required app IDs are registered; labels/titles/components come from the registry; a test-only extra app can register without editing shell control flow. Shallow, semantic keyboard-accessible entry controls exist and Exit still works. No fabricated experience copy.

**Validation:** G; T for unique IDs/lookup/registration; D opening every registered app and returning to room.

**Dependencies:** 04.

**Out of scope:** Dragging, minimize/maximize/taskbar, canonical-content rewrite, visual redesign, registry entries for speculative future sections.

## Chunk 06 — selective desktop window behavior (Phase 5b)

**Scope:** Evolve the title-panel wrapper into a window model: open/close, active window, focus/z-order, consistent title controls, and bounded dragging where useful. Keep shell state distinct from experience state and content. Start with one window per app unless review identifies a real need for multiple instances.

**Affected:** `WindowManager.tsx`, desktop shell, proposed desktop store/reducer and window components.

**Acceptance:** Opening an existing app brings its window forward; closing removes it; focus order remains coherent; overlap and bounds do not hide Exit or essential controls. Dragging is optional to reach content and keeps controls recoverable after resize. Keyboard can open/focus/close windows without dragging. Escape first dismisses the relevant child interaction before exiting the experience. State lifetime across room exit is explicitly chosen and tested without adding persistence.

**Validation:** G; T for open/close/focus/z-order and geometry bounds; D mouse and keyboard, overlapping apps, resize, child Escape and room Exit.

**Dependencies:** 05.

**Out of scope:** Filesystem simulation, persisted window geometry, arbitrary files, minimizing/maximizing, full desktop emulation, new drag dependency unless existing event handling proves inadequate.

## Chunk 07 — canonical portfolio contract and compatibility adapters (Phase 6a)

**Scope:** Establish typed local person/links/education/experience/projects/resume metadata, starting from existing profile/projects and extracting duplicated resume records. Preserve stable slugs. Add optional richer case-study fields only when there is content to populate. Keep placeholder status explicit; obtain genuine facts/assets for final content acceptance.

**Affected:** Proposed `content/types.ts`, `content/portfolio.ts`, `lib/data/profile.ts`, `projects.ts` adapters; duplicated resume arrays; content fixtures/tests.

**Acceptance:** One source owns each fact and resume target; static content imports neither Three nor desktop state. Existing public/monitor views can use adapters with no route break. Tests cover unique IDs/slugs, link/resume representation and public transform boundaries. No invented employment, education, project impact or resume file.

**Validation:** G; T for content invariants/adapters; P existing about/project/resume routes, unknown project 404; confirm no change to stable project URLs.

**Dependencies:** 06 for milestone order; data work can be prepared independently but should not expand the earlier camera PRs.

**Out of scope:** CMS/database content, mobile UI, terminal parser, broad presentation changes, silently treating samples as real portfolio content.

## Chunk 08 — portfolio apps and public route content parity (Phase 6b)

**Scope:** Wire About/Experience/Projects/Resume/Contact to the canonical source and align public routes. Provide genuine resume/contact links; enrich projects only with supplied content. Open case-study content inside MP/OS while preserving public/share URLs. Update generic root/per-project metadata from the same data where appropriate.

**Affected:** Monitor/OS portfolio apps, `app/about`, `app/projects`, `app/projects/[slug]`, `app/resume`, `app/contact`, `app/layout.tsx`, shared presentation components, supplied `public/resume.pdf` or approved external target.

**Acceptance:** A visitor can find real experience/projects/resume/contact quickly; all portfolio presentations agree. Resume target returns the intended document, not 404. Placeholder repository/social links are replaced or explicitly omitted. No required contact action depends on configured email delivery. Unknown slugs still 404; sharing a project requires no room traversal.

**Validation:** G; T for content-to-view mapping; D all app sections/keyboard navigation; P all retained routes, metadata, known/unknown projects and resume target. Verify external targets only once actual owner-approved URLs exist.

**Dependencies:** 07 plus owner-supplied genuine content/links/resume. This chunk cannot claim content completion while those remain absent.

**Out of scope:** Contact transport overhaul, OAuth, full SEO campaign, final aesthetic decisions, fabricating missing case studies.

## Chunk 09 — mobile JSON presentation and non-WebGL fallback (Phase 7)

**Scope:** Add a public-data transform and semantic JSON/code-style portfolio. Add the initial device/capability policy before mounting expensive scene code. Use a simple readable representation with actual links; optional collapse/line numbers follow only if useful. Add a WebGL failure route/control and explicit content alternative.

**Affected:** Proposed `components/mobile/JsonPortfolio.tsx`, content serialization, experience entry gate, lazy scene import, error/fallback boundary and public-route navigation.

**Acceptance:** Chosen mobile mode neither mounts Canvas nor requires loading the scene to show information. JSON contains complete public portfolio facts without component names/window geometry/private configuration. URLs remain usable links. Keyboard/screen-reader access, text wrapping, zoom and phone widths work. A failed or unavailable WebGL context cannot block content. Define/test hydration and resize behavior so mode changes do not unexpectedly discard active work.

**Validation:** G; T for public JSON transformation and capability-policy branches; D representative phone widths, coarse pointer, reduced motion, WebGL failure, zoom and keyboard. Use browser network inspection to verify scene chunks are not fetched unnecessarily, including prefetch paths; HTTP 200 alone is insufficient.

**Dependencies:** 08 and canonical content; choose provisional capability thresholds through testing, not user-agent guesses alone.

**Out of scope:** Mobile 3D, draggable mobile desktop, syntax-highlighting dependency without demonstrated need, exposing raw app configuration, final mobile theme.

## Chunk 10 — portfolio terminal and isolated optional features (Phase 8)

**Scope:** Implement a small command parser/dispatcher and semantic terminal input/output for `help`, `about`, `experience`, `projects`, `resume`, `contact`, `typing`, `clear`, and helpful unknown-command feedback. Render content from canonical records. Define typing as an internal mode; temporarily reuse the existing local exercise behind a clear return action. Remove mandatory leaderboard/score UI mounting from the terminal's core path without deleting optional feature files/routes.

**Affected:** `TerminalApp.tsx`, command/domain modules and terminal mode state; typing adapter; optional leaderboard wrapper and `app/providers.tsx` so React Query can be scoped to its remaining consumers.

**Acceptance:** Commands have deterministic output/behavior and consistent case/whitespace handling. Resume/contact commands expose usable links. Typing entry/return does not exit room focus. Core terminal makes no guest/score/leaderboard request. Existing `/typing` remains available; preserve any legacy optional leaderboard entry until its disposition is explicit. Scope QueryClient only after all its consumers are accounted for.

**Validation:** G; T parser/dispatch/content output/clear/unknown command and typing mode transitions; D keyboard input, focus restoration, room Escape precedence, and network requests; P `/typing` and public routes.

**Dependencies:** 09 for approved phase order; 05–08 registry/window/content contracts.

**Out of scope:** Real shell execution, filesystem simulation, terminal-specific duplicate content, leaderboard repair, command-history/autocomplete flourishes unless needed for basic usability.

## Chunk 11 — correct local typing engine and timed modes (Phase 9a)

**Scope:** Separate typing domain state from root mixed stores and optional submission. Unify metric functions, define gross/net WPM and correction semantics, and start on the first accepted printable input. Add chosen 15/30/60-second modes (or document the final approved subset), wall-clock deadline completion, stable final metrics, reset/cancel and mount lifetime. Handle idle time and tab throttling without interval-drift scoring.

**Affected:** `stores.ts` typing section, dedicated typing state/helpers, `lib/utils/typing.ts`, `TypingTest.tsx`, `TypingInput.tsx`; optional score adapter must not alter the local contract.

**Acceptance:** Shift, modifiers, navigation and initial Backspace do not start time; correcting mistakes cannot produce negative accuracy; counts agree with chosen metrics; no updates after completion; deadline ends exactly once; reset clears all relevant state; leaving typing follows explicit cancel/resume semantics. Test works with APIs unavailable. Define paste/composition policy rather than accidentally counting keydown events as text entry.

**Validation:** G; T with a fake clock for first key, incorrect/backspace corrections, empty input, completion, idle WPM, deadline/throttling, reset and mode changes. Include the audit's `abc` / repeated `x, Backspace` negative-accuracy sequence as a regression. D keyboard flow and offline/backend-disabled completion.

**Dependencies:** 10; decide metrics/duration policy within this bounded work and record durable choices if needed.

**Out of scope:** Anti-cheat service, user accounts, persistence, competing leaderboard duration cohorts, ornamental terminal effects.

## Chunk 12 — typing feedback, results and terminal return (Phase 9b)

**Scope:** Reuse character/stats components with the corrected engine; give results/restart/return accessible behavior. Resolve the current overlay/submission conflict through explicit separation of local results from deferred optional submission. Add a discoverable restart shortcut/action without hijacking browser or app commands.

**Affected:** `WordDisplay.tsx`, `StatsDisplay.tsx`, `ResultsModal.tsx`, TypingInput/Test and terminal mode integration; direct `/typing` presentation.

**Acceptance:** Current/correct/incorrect states remain readable, including reduced motion; timer and displayed final metrics agree with engine results. Restart and return-to-terminal work with keyboard/pointer and restore focus. Modal, if retained, has appropriate semantics and focus handling. Global room Escape does not preempt a child dismissal. The same local engine serves direct and terminal entry without auth/backend calls.

**Validation:** G; T results/reset/return integration; D keyboard-only 15/30/60 flows or approved subset, repeated restart, completed results, reduced motion, zoom, direct route and terminal entry. Confirm no hidden network dependency.

**Dependencies:** 11.

**Out of scope:** Re-enabling leaderboard, accounts, sound or cloning Monkeytype's visual design.

## Chunk 13 — deliberate primary entry and routing cutover

**Scope:** Make `/` the approved desktop-room/mobile-JSON entry only after both alternatives work. Retain the established public deep links and an explicit accessible content path. Retire the old homepage-only persisted mode toggle/unused section fields after all consumers are migrated; handle its old storage value gracefully. Keep `/scene` as a documented direct entry or a deliberate redirect, with tests for whichever policy is chosen.

**Affected:** `app/page.tsx`, `app/scene/page.tsx`, `AppShell.tsx`, Navigation/ViewModeToggle, view-mode state, metadata and lazy entry composition.

**Acceptance:** Capable desktop defaults to seated room with obvious monitor entry; mobile immediately shows complete JSON; keyboard/reduced-motion/WebGL-failure users can reach core content. Existing project URLs still load directly. No stale persisted mode changes routing unexpectedly. No app/window position is encoded in URL. No portfolio access regression is accepted to achieve the new landing page.

**Validation:** G; T entry-policy and routing mappings; D fresh load, reload, back/forward, direct projects, keyboard and mobile/failure conditions; P every retained route and expected redirects/404s.

**Dependencies:** 09–12 accepted. This cutover is deliberately later than initial scene scaffolding so incomplete mobile/typing does not replace working routes.

**Out of scope:** Deleting public routes, complete SEO restructuring, final art, unrelated backend removal.

## Optional chunk 14 — honest contact submission decision and repair

**Scope:** Decide whether to retain a form in addition to canonical contact links. If retained, share form behavior, labels/status/pending/error handling; return truthful unavailable/failure responses; inspect Resend's result and configure a verified sender/reply-to in deployment. Define rate-limit expectations for the actual hosting environment. If submission is deferred, preserve contact information and explicitly document the endpoint/UI disposition rather than silently deleting it.

**Affected:** `app/contact/page.tsx`, ContactApp, `/api/contact`, contact schema, `env.example`, Resend usage.

**Acceptance:** UI never claims delivery when email is unconfigured or provider returns an error; form validation/error state is accessible; duplicate submissions and network failures behave predictably. Contact links work with no backend. Real delivery acceptance requires an authorized controlled mailbox test.

**Validation:** G; T invalid input, unconfigured transport, mocked success/provider error/network failure and rate-limit behavior; D form labels/status/pending; controlled delivery test only if retained/configured.

**Dependencies:** 08; explicit feature/deployment decision. Can be a separate bounded reliability PR without delaying camera work.

**Out of scope:** Sending audit messages, newsletter/CRM, new infrastructure chosen merely to support a hypothetical future feature, identity work.

## Chunk 15 — representative art and measured rendering cost (Phase 10)

**Scope:** Only after interaction acceptance, select a bounded environment asset/material improvement at a time. Establish asset/JS/frame budgets before production assets; measure the current representative device baseline first. Reassess existing props, clock updates, shadows and deferred postprocessing against readability/cost. Keep new assets licensed and optimized.

**Affected:** Environment geometry/materials/assets, quality settings, effects and asset documentation. Limit each PR to one asset family or effect.

**Acceptance:** Production additions preserve seated composition, monitor dominance, bezel, DOM readability and all interaction contracts; initial asset size and frame costs are measured on representative hardware. Low quality provides a meaningful lower-cost path. Design review respects restrained original retro direction and avoids borrowed fictional branding.

**Validation:** G; D before/after screenshots and performance traces on agreed hardware, quality presets, mobile no-scene check, focus/exit regression. Record measured budgets instead of claiming a generic FPS goal has been met.

**Dependencies:** 13 and explicit visual prototype acceptance; approved asset/art direction.

**Out of scope:** Sound, room Easter eggs, OS customization, bulk unmeasured art replacement, final art work during earlier phases.

## Chunk 16 — accessibility, performance and release hardening (Phase 11)

**Scope:** Close remaining cross-browser/device gaps; audit focus order, screen-reader paths, contrast, zoom, forced colors, reduced motion, WebGL/context loss and offline/backend failure. Measure chunk loading/prefetch, DOM/Canvas frame behavior and asset transfer. Finish useful content metadata/deep-link discoverability. Split this into focused PRs by failure found.

**Affected:** Experience/mobile/OS boundary, public routes/metadata, styles, lazy loading, fallback/error UI, tests and setup/validation docs.

**Acceptance:** Full desktop room-to-content-to-room and mobile content journey pass on representative browsers/devices; no required content only in WebGL; optional failures do not block browsing/typing; recorded budgets and accessibility checks pass. No known audit defect is silently converted into an accepted behavior.

**Validation:** G; full `npm test`; P route smoke suite; D/browser cross-device matrix, keyboard/screen reader, reduced motion, zoom and simulated WebGL/backend failures. Run clean-install/build/client-generation checks in an authorized isolated environment before calling deployment reproducible. Do not deploy as part of a hardening audit without deployment scope.

**Dependencies:** 13, 15 if production art is introduced; 14 only if form retained.

**Out of scope:** New portfolio features, backend redesign, broad dependency modernization unrelated to demonstrated release blockers.

## Separate decision backlog — persistence, cleanup, extras (Phase 12 or maintenance)

These are intentionally not bundled into core migration chunks.

| Candidate chunk | Scope and affected systems | Acceptance and validation | Dependencies / explicit exclusions |
| --- | --- | --- | --- |
| Schema authority/setup | Resolve duplicate schema paths; pin all db scripts to the chosen path; verify generated client and actual deployment assumptions | S; G; authorized isolated client generation and fresh DB test if persistence retained; preserve model/data semantics | Decide persistence ownership first. No automatic db push, table drops or data deletion. |
| Score/identity retention decision | Determine existing users/scores/retention needs and whether leaderboard has product value | Written retain/defer/remove decision with operational cost and data handling; read-only inventory only if access exists | After solid local typing (12); no user-data deletion or assumption that username cookies are secure sessions. |
| Optional persistence hardening | If retained: trustworthy identity contract, score/count/rank/duration validation, pagination/errors, rate limits, cache invalidation and results submission UX | G, T endpoint/domain cases, isolated DB integration; invalid/forged payloads fail, tie ranks agree, failures remain optional | Feature decision + schema setup. No requirement that portfolio/typing depend on backend. Scope identity/security design separately if substantial. |
| Unused direct-dependency cleanup | Recheck and remove unused Supabase, NextAuth, Framer Motion, hook-form/resolvers, clsx, tailwind-merge declarations and dead optional env instructions | Usage searches; G; `npm test`; lockfile-only dependency resolution review; authorized clean install | Dedicated future maintenance authorization. Do not upgrade unrelated versions, remove live Prisma/Resend/Query consumers, or assume transitive copies disappear. |
| Dead state/export cleanup | Unused user-store, section fields and camera sensitivity action after consumers are migrated | Search references; G; T for any persisted-state compatibility | 03/13 and fresh reference check. No backend session/data deletion. |
| Documentation folder normalization | Reconcile hyphen source folder and underscore deliverables, with one explicit convention | All references resolve and approved docs remain intact | Separate docs-only scope; no silent move in Phase 0. |
| Sound, interactive props, boot polish, new apps | One optional enhancement per chunk after core journey | G, relevant T/D, independent accessibility/performance acceptance | Core complete; no prerequisite for V1 and no OS simulation expansion. |

## Review and stop rules

Each implementation PR should state its bounded chunk, files changed, acceptance evidence and inherited baseline limitations. Preserve routes/features until replacement acceptance, and distinguish disabling an optional UI entry from deleting its service or data. If a required content fact, product choice, browser validation or backend prerequisite is missing, leave that acceptance item open rather than inventing a result.

Do not mark Phase 3/4 interaction accepted without actual browser review. Do not call placeholder content complete, HTTP 200 proof of WebGL success, a dummy-URL schema check proof of persistence, or a green build proof of email delivery. Current type/lint/build success is a useful floor, not proof that the existing UX should be carried forward unchanged.

Phase 0 is complete when these audit/planning artifacts are reviewed. No migration chunk, dependency change, deletion, or redesign has been implemented by this audit.
