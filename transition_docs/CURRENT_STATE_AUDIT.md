# Current State Audit — MP/OS Phase 0

Date: 2026-09-17. Scope: inspection and baseline validation only; no migration implementation.

## Authority, scope, and evidence

The supplied source-of-truth directory is actually `transition-docs/`, not `transition_docs/`. All eleven files in that directory were read, beginning with `README.md` and `AGENTS.md`, followed by PRD, product specification, architecture, design system, content model, development plan, testing, and decisions. These deliverables use the explicitly requested underscore directory. The source documents have not been moved or edited. See [approved development plan](../transition-docs/DEVELOPMENT_PLAN.md), [architecture](../transition-docs/ARCHITECTURE.md), and [decisions](../transition-docs/DECISIONS.md).

The audited baseline is the working tree based on commit `e9fc80ed53fa6c25c8efccee758541ee2b62b5f3`, including pre-existing changes in:

- `components/3d/CameraController.tsx`, `InteractionManager.tsx`, `Scene.tsx`.
- `components/3d/environment/Lighting.tsx`.
- `components/3d/objects/DeskLamp.tsx`, `DigitalClock.tsx`, `Monitor.tsx`, `PhotoFrame.tsx`.

Those eight files already showed 261 insertions / 48 deletions at the start. `transition-docs/` was untracked. No clean checkout comparison was run; findings describe these current files, not necessarily committed HEAD. Application source, configuration, dependencies, and lockfile were not edited. Build/dev/type-check commands wrote ordinary ignored generated output. No installation, dependency update, database migration/push, email delivery, user creation, or score submission was performed.

Evidence levels below distinguish executed checks, direct source observations, and risks requiring interactive validation. Every application source file, both schemas, package/configuration files, styles, and the complete transition-document set were inspected. Historical root planning material was sampled for provenance; its old feature proposals are not approved MP/OS requirements.

## Overall assessment

This is a compiling Next.js portfolio prototype with a separate procedural 3D room, a DOM-based monitor panel, a local passage typing test, and optional PostgreSQL-backed scores. It is useful migration material, not a finished MP/OS implementation.

The strongest reusable work is primitive desk/cubicle/monitor geometry, constrained seated pointer-look, the existing DOM screen approach, semantic public portfolio routes, shared profile/project data, typing character feedback, and the current Next/TypeScript/Tailwind toolchain. There is no reason to rewrite these wholesale or modernize the stack alongside the product migration.

The largest gaps are explicit experience orchestration, valid focused framing, a real app registry/window model, canonical experience/resume/contact content, a portfolio CLI, timed typing, and a separate mobile JSON presentation. Build success does not establish interaction correctness: the current focus camera converges on the DOM screen plane; typing metrics have reproducible defects; the resume asset is missing; and optional backend behavior is neither configured nor production-ready in this checkout.

## Executed baseline

Environment: Windows PowerShell, Node `v22.18.0`, npm `10.9.3`. Existing `node_modules`, generated Prisma client, and `.next` were present. `package-lock.json` is lockfile version 3; its root dependency and dev-dependency declarations match `package.json`.

| Command/check | Actual outcome | Interpretation |
| --- | --- | --- |
| `node --version`; `npm --version` | Versions above | No Node version pin or package-manager field is declared in the package manifest. |
| `npm ls --depth=0` | Exit 0; all declared direct packages present | Existing installation is usable. This is not proof that a fresh install succeeds. |
| `npm ci` / `npm install` | **Not run** | Explicit instruction forbids installing/updating dependencies. A fresh-install baseline remains unverified. |
| `npm run type-check` | Exit 0 (`tsc --noEmit`) | Current TypeScript gate passes with existing generated files. |
| `npm run lint` | Exit 0; no ESLint warnings/errors | Existing ESLint configuration works with installed Next 14.2.35. |
| `npm run build` | Exit 0; compilation, lint/types, static generation, and traces completed | Production build passes without database credentials. Dynamic backend requests are a separate concern. |
| Build warning | `caniuse-lite` data reported seven months old | Existing maintenance warning; not a migration regression. Suggested updater was **not** run. |
| `npm test` | Exit 1: `Missing script: "test"` | No test script, test suite, or test-runner configuration was found. This is absent infrastructure, not a failed existing assertion. |
| `npm run start -- --hostname 127.0.0.1 --port 3100` | Ready in 463 ms; production GET smoke checks below | Server worked and was stopped after checks. Startup timing is one local sample, not a performance benchmark. |
| `npm run dev -- --hostname 127.0.0.1 --port 3101` | Ready in 1973 ms; `/` and `/scene` returned 200 | Development compilation/serving works; server stopped afterward. |
| `.\node_modules\.bin\prisma.cmd validate` | Exit 1, P1012: missing `DATABASE_URL`; CLI selected **root `schema.prisma`** | Environmental prerequisite failure, not invalid schema syntax. |
| Local Prisma CLI `validate --schema schema.prisma` and `validate --schema prisma/schema.prisma` | Both exit 0 with a process-only dummy PostgreSQL URL | Syntax/configuration validation only; no connection or database write. Models match after normalizing comments/whitespace. |
| In-memory typing/schema probes using installed TypeScript and Node VM | Reproduced defects below | Ad hoc audit evidence; not a committed regression suite. |
| Browser connection | Runtime reported no browser; discovery returned `[]` | No screenshot, WebGL rendering, real pointer/keyboard interaction, screen-reader check, or device performance measurement was possible. |

The schema-only checks spawned `node node_modules/prisma/build/index.js validate --schema <path>` with child-process `DATABASE_URL=postgresql://audit:audit@127.0.0.1:5432/audit`. No environment file was created. Prisma's update notification was ignored.

Production HTTP checks used Node `fetch` against localhost and consumed the responses:

| Requests | Status/result |
| --- | --- |
| `/`, `/about`, `/projects`, `/projects/retro-portfolio`, `/resume`, `/contact`, `/typing`, `/scene` | 200 HTML |
| `/projects/missing-audit-slug` | 404, as expected |
| `/resume.pdf` | 404: an existing broken content link |
| `/api/auth/session` without a cookie | 200, `{"user":null}` |
| `/api/leaderboard` | 500; server logged `PrismaClientInitializationError` for missing `DATABASE_URL` |

No successful database-backed endpoint round trip was established. A route returning HTML 200 does not prove client hydration or WebGL works. Contact and score/auth POST handlers were inspected but not exercised against external services or persistence.

Production build reports first-load JS of 99.8 kB for `/`, 348 kB for `/scene` (238 kB route size), 101 kB for `/typing`, and 87.3 kB shared. These are Next's build estimates, not measured network transfers or runtime memory/FPS. Existing route separation keeps the large scene out of the normal homepage's immediate route bundle; homepage navigation includes a Next Link to `/scene`, so browser prefetch behavior still needs measurement.

## Current execution and ownership

```text
RootLayout -> QueryClientProvider -> AppShell
  / -> profile + public navigation + persisted 2D/3D route toggle
  /scene -> Scene3D -> Canvas -> geometry + camera + raycast manager
                             -> Drei Html -> DesktopOS -> one active panel
  public portfolio routes -> local profile/projects + duplicated resume/contact UI
  /typing and TerminalApp -> TypingTest -> root Zustand typing store
                         -> Leaderboard -> /api/leaderboard -> Prisma
  completed typing -> ScoreSubmit -> guest cookie -> /api/scores -> Prisma
  two contact forms -> /api/contact -> optional Resend
```

### Environment, camera, monitor, and interaction

`Scene.tsx` mounts an always-running full-viewport R3F Canvas with a 75-degree FOV, near/far 0.1/50, and seated position `[0, 1.2, 0.1]`. The room is entirely procedural: box/plane cubicle walls, floor, desk and legs; a box-based CRT with bezel, glass, vents and stand; keyboard, mouse, mug, lamp, clock, paper, frame and notes. No GLTF, image texture, audio, physics, or external scene asset pipeline is used.

Lighting comprises ambient, shadowed directional, point, and a lamp spotlight. Quality presets adjust Canvas shadows and DPR; medium is default. Low still mounts an EffectComposer and Noise, so it is not a no-effects fallback. `ScanlineEffect.tsx` actually wraps Noise; separate CSS creates monitor scanlines. Bloom and vignette operate on the Canvas, not on Drei's DOM content. Validate the composite result before assuming these effects treat the UI as part of the CRT.

`CameraController.tsx` maps absolute window mouse position into yaw/pitch, applies a 0.06 dead zone, and constrains current scene limits to about ±10 degrees horizontal and ±8 vertical. This meets the seated/no-WASD principle. It interpolates rotations per frame and damps position with frame delta. Rotation smoothing is frame-rate-dependent, unlike position damping. Configuration is spread between Scene props, controller constants, store defaults, monitor geometry, and screen transform. The camera store sensitivity setting has no consumer; the prop affects smoothing rather than direct pointer gain. Rotation is written to Zustand every frame even though no other consumer needs it, and the controller subscribes to the whole store.

Focus is a boolean, `isFocusMode`. Setting it immediately enables/mounts desktop UI while the camera still moves. There is no APPROACH/RETREAT state, arrival event, bounded duration, conflicting-input policy, or reduced-motion branch. Exit immediately unmounts the desktop and damps back; its local selected app is lost, while the global typing state can survive. Keyboard/mouse effects also run independently of transition readiness.

**Framing risk supported by exact source geometry:** focused camera target is `[0, 1.2, -0.295]`, exactly the `MonitorScreen` Html position. The monitor glass is also at world z = `-0.295` (`-0.5 + 0.205`). The camera approaches zero screen distance and crosses its 0.1 near-plane distance to physical surfaces. This cannot provide a stable conventional screen projection with a retained bezel; final visual behavior needs a browser reproduction. Treat this as an existing implementation defect to resolve during camera prototyping, not a passing behavior to preserve.

`MonitorScreen.tsx` uses transformed Drei `Html` with a fixed 1024×768 surface, scale 0.000255, and distanceFactor 1. Its contents are already semantic React DOM, not WebGL portfolio text. That approach is worth validating before replacing it. However, the physical scene imports `DesktopOS` directly; the eventual experience layer should compose/inject the DOM surface so environment code does not own apps. Fixed scaling and viewport-based Tailwind breakpoints inside a small transformed surface need zoom, resize, and readability checks. A perspective overlay need not be abandoned unless the prototype demonstrates it cannot meet those requirements.

`InteractionManager.tsx` keeps a module-level map of registered Object3D groups with callbacks/tooltips. Registration cleanup exists and recursive raycasting resolves children back to groups, so the monitor casing/screen can be hit beyond the prompt text. This is useful extensibility. However:

- Global window click/mouse listeners use window dimensions, not the Canvas rectangle; DOM overlays are not excluded. A quality-control click can also raycast into the room.
- Only registered objects participate, so noninteractive geometry cannot occlude a hit. Hover raycasts occur on mouse movement, not camera movement; damping may leave hover stale.
- The manager hard-codes ID `monitor` to set focus. Listeners are reinstalled as hover/focus state changes, with cursor ownership split across manager and camera store.
- Entering focus clears tooltip state but does not clearly end the registered object's hover visual. Global body cursor cleanup on scene unmount is absent.
- Escape immediately exits focus irrespective of a child interaction. There is no DOM focus transfer/restoration, keyboard monitor entry, or clickable Exit button. `FocusModeHint` is pointer-inert text.
- Mug steam/color, lamp toggle, decorative mouse/notes hover, and keyboard movement are already implemented extras. Preserve their files, but defer these interactions from the MP/OS critical path rather than developing them during grayboxing.

The loading overlay waits at least 900 ms and uses Drei loader progress although the scene mostly generates primitives. It is pointer-inert, so it does not itself block clicks through to the scene. This is not an error boundary or capability fallback. No Canvas failure boundary/fallback content, reduced-motion handling, or mobile capability gate exists.

### State, desktop, and routing

`stores.ts` contains three unrelated stores: persisted view mode/current section, unused user session state, and typing. `lib/stores/index.ts` re-exports those plus camera/interaction stores. Camera, tooltip/cursor, and quality state have separate files. Zustand itself is reusable; the current division needs clarification. `currentSection`, `setSection`, and user-store actions have no application consumers. There is no desktop window store; do not invent global state for immutable content or every app field.

`DesktopOS.tsx` uses a hard-coded `View` union, six buttons, a nested title expression, and conditional app rendering. It has Home, Terminal, About, Projects, Resume, Contact; **Experience is missing**. `WindowManager.tsx` renders only title chrome and one scroll area, with no open/close, focus, drag, stacking, or window records. This is reusable markup, not a functional window manager. App components are already free of Three imports. A registry and independently tested window model can reuse their bodies.

The homepage is currently conventional 2D, not the approved seated desktop entry. `/scene` is a separate route and removes public navigation/footer through `AppShell`'s exact pathname condition. `ViewModeToggle` only appears on `/`; its persisted mode is not synchronized with route changes or direct `/scene` navigation, and no equivalent toggle appears inside the scene. Escape returns to room, not to public navigation. Preserve the public routes as useful direct access and fallback until the replacement experience is usable.

`/projects/[slug]` reads local data and calls `notFound()` for unknown slugs. Existing project links leave the CRT for the public case-study route, which preserves shareability but does not behave like an internal desktop app. Keep URLs stable; later separate in-app opening from explicit share/public links. Do not serialize window positions or every focus change into URLs. Root metadata is generic “Retro Portfolio” / typing leaderboard copy; no per-project metadata generator, sitemap, robots configuration, or dedicated error UI was found.

### Portfolio content

`lib/data/profile.ts` and `projects.ts` are presentation-independent local content already reused by DOM routes and monitor apps. Project records have typed slugs, titles, descriptions, technologies, repository and optional demo URLs. This is a suitable seed for `content/`, with compatibility adapters to avoid a simultaneous route rewrite.

The content is placeholder material: profile name is “Criminal Loaf,” email is `hello@example.com`, social/repository links point to service homepages, and the two projects are shallow examples. The README identifies McKade but is not canonical structured content. No complete education model or actual experience dataset exists. Do not infer current employment or personal history from sample records.

`app/resume/page.tsx` and `components/monitor/ResumeApp.tsx` duplicate the same two placeholder jobs and `/resume.pdf` link. There is no `public/` directory and that PDF returns 404. Both resume metadata and genuine content must be supplied/centralized. About reuses profile bio; projects reuse data but lack problem/architecture/decision/impact case studies. Contact forms duplicate behavior and do not display profile social/contact links as a working no-backend alternative.

### Terminal and typing

`TerminalApp.tsx` is a styled wrapper around `TypingTest` and `Leaderboard`. There is no command input/parser/history/dispatch, portfolio output, internal typing mode, or return-to-terminal action. Reuse the app mount point, not its claim to be a CLI.

Typing is local and does not require sign-in to type. It randomly selects one of three short passages, starts a timer, displays per-character correct/incorrect/current feedback, and completes at passage length. It has a results overlay and restart button; it has no 15/30/60-second duration selection, deadline-based completion, restart shortcut, pause/cancel lifecycle, or explicit terminal return. The interval only updates elapsed display; WPM updates on key input, so it is stale while idle.

Confirmed deterministic problems in the existing store (executed by transpiling the existing module in memory with installed TypeScript):

1. With text `abc`, `handleKeyPress('Shift')` sets `isActive=true`. Start occurs before filtering noncharacter keys or Backspace, contrary to first-valid-keystroke behavior.
2. For `x, Backspace, x, Backspace, x, Backspace, a`, final input is `a`, cumulative errors remain 3, and accuracy is **-200**. Backspace changes input/index but not errors or metrics. The UI later recomputes final incorrect characters independently, so submitted counts can disagree with displayed accuracy.
3. Store WPM uses all current typed characters, whereas unused `lib/utils/typing.ts` computes correct-character WPM. A helper probe returns 50 WPM for 250 correct characters in 60 seconds. One approved formula and error policy are needed, not two implementations.

Additional source concerns: `setText` only resets part of state; `handleKeyPress` has no complete-state guard; global typing state can remain active after unmount; remounting resumes wall-clock elapsed time; first-key calculation uses a snapshot preceding `startTest`. Hidden input handles `keydown` without filtering modifiers/composition or preventing native editing; paste/IME/touch behavior is unverified. Autofocus can seize focus whenever the typing component mounts.

`ResultsModal` lacks dialog semantics, focus containment/restoration, or dismissal apart from resetting. It covers the score submission UI whenever completion is true, while its only action clears completion; normal pointer access to submission is therefore obstructed by source layout. Confirm the rendered interaction before choosing a fix. Character and stats components are reusable after metrics and lifecycle are corrected.

### Scores, leaderboard, authentication, and database

`ScoreSubmit` first posts a username to `/api/auth/guest`, then posts client-calculated metrics to `/api/scores`. Guest login looks up/creates a lowercased username, updates last login on an existing user, returns the full user record, and sets an HTTP-only, SameSite=Lax, production-Secure **plain username cookie** for 30 days. There is no proof of ownership, signed session token, OAuth handler, password, or NextAuth integration. Anyone choosing an existing username can act as that user, including users not marked guest. This is a nickname mechanism, not trustworthy authentication. `Session` database records are unused. `/api/auth/session` reads the same cookie; no UI caller hydrates the user store, and no UI caller uses logout.

Scores require that cookie and an existing user. Zod bounds individual numeric fields but does not enforce counts adding up, derived WPM/accuracy, passage identity, elapsed integrity, or duration cohorts. A probe with totalCharacters=1, correctCharacters=999, incorrectCharacters=999, WPM=500 and accuracy=100 passes the schema. `rawWpm` is simply copied from WPM. Scores are client assertions, not validated competitions. The per-username in-memory limit is 10/hour; changing usernames bypasses it, processes do not share it, and entries are not regularly purged. Guest creation has no limiter. Malformed JSON, database errors, uniqueness races and unavailable persistence have no structured error handling.

Leaderboard supports WPM/accuracy sorting, ten-row client pagination, and ordinal ranks across all score attempts rather than best-per-user. Server caps nominal limit at 50, but Number conversion does not reject NaN/fractional pagination. Ties use createdAt in leaderboard ordering while score-submission rank excludes that tie-breaker, so ranks can disagree. React Query provides caching/retries, but the view does not render an explicit error state or invalidate cached results after submission. A missing database can look like an empty table after loading fails.

Both schemas define PostgreSQL `User`, `Score`, and `Session`, with mapped snake_case tables, score indexes, decimal metrics, and cascading user relations. Their declarations are equivalent after comment/whitespace normalization. Crucially, the installed CLI actually resolves **root `schema.prisma`** by default; do not assume `prisma/schema.prisma` is authoritative from its folder name. Package scripts provide push, studio, generate, and migrate-dev, but no migration history/seed exists. There is a generated local client; fresh client generation and fresh-database deployment remain unverified. `lib/db.ts` is a conventional development global singleton and is referenced only by guest/session/score/leaderboard handlers.

Recommendation: **DEFER** persistence/identity as an optional feature boundary. Keep current files and any data intact until retention and feature decisions are made; do not carry an identity rewrite into core MP/OS. Local typing and core browsing should not load/fetch leaderboard infrastructure. If persistence is retained later, authentication, score integrity, error handling, pagination validation, rate limiting and data retention need their own bounded work.

### Contact

Both contact UIs use native FormData/fetch and only check `response.ok`. Inputs rely on placeholders rather than associated labels; status is not a live region, there is no pending-submit lock, client/schema constraint alignment, reset policy, or caught network error.

`/api/contact` validates with Zod and applies a five/hour in-memory limit based on the entire `x-forwarded-for` header or `unknown`. This is process-local and depends on trusted proxy behavior; no distributed enforcement or bounded cleanup exists. If either email setting is absent, it returns success with “accepted in dev mode” **regardless of NODE_ENV**. Both UIs then claim the message was sent. With settings present it uses `onboarding@resend.dev`, awaits Resend but does not inspect its returned error field, and provides no reply-to address. Actual configured delivery/domain status was not tested.

Recommendation: retain accessible contact information as mandatory content; **INVESTIGATE** whether submission earns its operational cost. If kept, isolate and repair the current optional handler/form in a later chunk. Do not silently remove the contact route or represent unconfigured delivery as working.

### Assets, styles, configuration, and tooling

No checked-in public image/model/font/PDF assets or asset licenses were found. The clock creates a 640×280 CanvasTexture, refreshes once per second, and disposes it on unmount; other props are geometry/material placeholders. Named fonts in Tailwind (IBM Plex Mono, Press Start 2P, VT323, Inter) have no font files or loader/import, so installed/system fallbacks determine actual appearance. There is no sound implementation.

`app/globals.css` defines shared palette usage, panel/scanline classes and focus rings. Tailwind centralizes colors, shadows and animation names, but individual scene materials, window gradients, transforms and interaction constants remain inline. Existing aesthetic choices are prototype defaults, not approved final design. No `prefers-reduced-motion` handling was found in code/CSS. Public routes have semantic headings/nav and a skip link; scene routing omits that skip path. Contrast, zoom, screen-reader output, constrained-window scrolling, and forced-colors behavior remain unverified.

Next App Router/React 18, strict TypeScript, `@/*` aliases, and experimental typedRoutes are already working. ESLint extends `next/core-web-vitals` and `next/typescript`; Tailwind/PostCSS/autoprefixer are wired normally. No test harness, CI configuration, deployment configuration, `.openai/hosting.json`, explicit engine pin, or asset budget is present. The README is a short introduction, not reproducible setup guidance. `env.example` lists live DATABASE_URL/Resend settings alongside unused NextAuth/OAuth/analytics/Upstash settings; Supabase is installed but has no code/config usage. Historical QUICKSTART/3D plans contain proposed implementations and are not evidence that those features exist.

## Classification inventory

Meaning: **KEEP** = useful behavior/foundation to preserve; **REFACTOR** = useful implementation with ownership/behavior changes; **REMOVE** = evidence-backed future removal candidate, never deletion in Phase 0; **DEFER** = preserve but keep outside required V1 work; **INVESTIGATE** = resolve evidence/product/operational uncertainty before disposition. File moves are optional and should follow boundaries, not lead the migration.

| Files/system | Classification | Reason / condition |
| --- | --- | --- |
| `components/3d/environment/Desk.tsx`, `Cubicle.tsx` | KEEP | Suitable primitive graybox composition. |
| `environment/Lighting.tsx`, `objects/Monitor.tsx` | REFACTOR | Reuse primitives/light setup; centralize screen/pose contract and monitor event. Preserve pre-existing edits. |
| `components/3d/Scene.tsx`, `CameraController.tsx`, `InteractionManager.tsx` | REFACTOR | Explicit transitions, valid framing, input scoping, reduced motion, separated composition. |
| `objects/MonitorScreen.tsx` | REFACTOR | DOM rendering is correct direction; inject app surface and validate transform/readability. |
| `objects/Keyboard.tsx`, `Mouse.tsx`, `CoffeeMug.tsx`, `DeskLamp.tsx`, `DigitalClock.tsx`, `PostItNotes.tsx`, `PenPaper.tsx`, `PhotoFrame.tsx` | DEFER | Keep existing props; optional animation/interactions/art must not drive core milestones. |
| `effects/CRTEffect.tsx`, `CRTEffects.tsx`, `ScanlineEffect.tsx` | DEFER | Decorative cost; add/remove from active composition only in a named later chunk. |
| `ui/LoadingScreen.tsx`, `BootSequence.tsx` | REFACTOR / DEFER | Keep real readiness/failure feedback; artificial boot ceremony deferred. |
| `ui/FocusModeHint.tsx`, `InteractionTooltip.tsx` | REFACTOR | Real Exit/keyboard entry/focus and bounded tooltip positioning. |
| `ui/QualitySettings.tsx`, `lib/stores/sceneSettingsStore.ts` | KEEP | Useful existing control; adapt only as rendering options change. |
| `lib/stores/cameraStore.ts`, `interactionStore.ts` | REFACTOR | Experience intent distinct from per-frame camera refs and transient pointer state. |
| `stores.ts` typing section; `lib/stores/index.ts` | REFACTOR | Separate typing domain and adjust imports incrementally. |
| `stores.ts` view-mode section; `layout/ViewModeToggle.tsx` | REFACTOR | Preserve route access until capability-aware experience replaces stale persisted toggle. |
| `stores.ts` unused user-store and section fields; unused camera sensitivity action | REMOVE | No application consumers; verify again before removing exports/persisted fields. No backend/data removal implied. |
| `components/monitor/DesktopOS.tsx`, `WindowManager.tsx` | REFACTOR | Registry, window state and semantic controls; reuse app content/chrome where useful. |
| `monitor/AboutApp.tsx`, `ProjectsApp.tsx`, `ResumeApp.tsx` | REFACTOR | Consume canonical data; experience app is new; preserve useful public URLs. |
| `monitor/TerminalApp.tsx` | REFACTOR | Replace wrapper behavior with actual portfolio command mode and local typing submode. |
| `monitor/ContactApp.tsx`, `app/contact/page.tsx`, `app/api/contact/route.ts` | INVESTIGATE | Required contact access; optional transport currently duplicates forms and reports false success. |
| `lib/data/profile.ts`, `projects.ts` | REFACTOR | Canonical-content seed; real content, experience/education/resume and richer cases missing. |
| `app/about/page.tsx`, `projects/page.tsx`, `projects/[slug]/page.tsx`, `resume/page.tsx` | KEEP / REFACTOR | Keep routes and not-found behavior; canonical content and metadata replace duplicates. |
| `app/page.tsx`, `app/scene/page.tsx`, `app/layout.tsx`, `layout/AppShell.tsx` | REFACTOR | Delay entry change until fallback/mobile and desktop are usable. |
| `layout/Navigation.tsx`, `Footer.tsx`, `RetroContainer.tsx` | KEEP | Useful public-route/fallback presentation; prototype styling can evolve later. |
| `components/typing/TypingTest.tsx`, `TypingInput.tsx`, `ResultsModal.tsx` | REFACTOR | Correct timing/input/lifecycle, mode return and accessible completion. |
| `typing/WordDisplay.tsx`, `StatsDisplay.tsx`, `lib/utils/typing.ts` | REFACTOR | Reusable display/helper concepts; unify metrics and reduced-motion feedback. |
| `typing/ScoreSubmit.tsx`, `Leaderboard.tsx`, `app/api/scores/route.ts`, `api/leaderboard/route.ts`, `api/auth/*/route.ts` | DEFER | Optional backend feature; preserve pending decision, isolate from local typing. |
| `app/typing/page.tsx` | KEEP / REFACTOR | Preserve direct entry; eventually reuse terminal typing engine without mandatory backend fetch. |
| `app/providers.tsx` | REFACTOR | React Query is currently global but only leaderboard uses it; scope with optional feature. |
| `lib/db.ts`, both Prisma schemas, `db:*` scripts | INVESTIGATE | Preserve persistence; resolve duplicate authority/generation and optional retention separately. |
| `lib/validation.ts` | REFACTOR | Useful Zod schemas; separate optional domains and add cross-field checks if feature retained. |
| `app/globals.css`, `tailwind.config.ts` | KEEP / REFACTOR | Keep working tokens/focus baseline; add accessibility behavior without final art redesign. |
| `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.js`, `.eslintrc.json`, `postcss.config.js`, `.gitignore` | KEEP | Working baseline; narrowly add tests/setup clarity before optional cleanup. |
| `env.example`, root `README.md` | REFACTOR | Separate core setup from optional backend and remove misleading setup claims. |
| Historical root 3D guides/prompts, DEVLOG, QUICKSTART, execution/iteration/product text plans | DEFER | Reference history, not current authority or proof of implementation. No deletion. |
| Existing `transition-docs/*.md` | KEEP | Approved source of truth; resolve folder naming only in explicit documentation cleanup. |
| Missing resume/real portfolio assets and content | INVESTIGATE | Requires owner-supplied facts/files; do not fabricate them. |

### Dependency usage and disposition

Installed versions are observations from `npm ls --depth=0`, not upgrade recommendations. No network vulnerability/current-support assessment was performed.

| Direct package(s), installed version | Usage | Classification |
| --- | --- | --- |
| `next` 14.2.35; `react`, `react-dom` 18.3.1 | App Router, client/server UI/runtime | KEEP |
| `three` 0.164.1; `@react-three/fiber` 8.18.0 | Physical scene, camera, raycasting | KEEP |
| `@react-three/drei` 9.122.0 | Html, RoundedBox, useProgress | KEEP; evaluate Html integration, not a wholesale replacement |
| `zustand` 4.5.7 | Camera, interaction, quality, typing, view-mode stores | KEEP; refactor consumers/ownership |
| `@react-three/postprocessing` 2.19.1; `postprocessing` 6.38.3 | Composer/Bloom/Vignette/Noise and BlendFunction | DEFER decorative feature; currently live, not unused |
| `@tanstack/react-query` 5.90.21 | Global provider, leaderboard query only | DEFER with leaderboard; scope provider before removal decision |
| `@prisma/client` 5.22.0; dev `prisma` 5.22.0 | Database client, schema tooling and package scripts | DEFER feature / INVESTIGATE operational setup; keep pair aligned |
| `resend` 4.8.0 | Contact API | INVESTIGATE retention; currently referenced |
| `zod` 3.25.76 | Contact/guest/score validation | KEEP while these handlers exist; no need to impose on static content |
| `@supabase/supabase-js` 2.97.0; `next-auth` 4.24.13 | No application imports/integration | REMOVE candidates; package presence is not functionality |
| `framer-motion` 11.18.2 | No application imports | REMOVE candidate; current camera animation uses Three helpers |
| `react-hook-form` 7.71.2; `@hookform/resolvers` 3.10.0 | No imports; forms use native handlers | REMOVE candidates |
| `clsx` 2.1.1; `tailwind-merge` 2.6.1 | No imports; classes use strings/templates | REMOVE candidates |
| `typescript` 5.9.3; `@types/node` 20.19.33; `@types/react` 18.3.28; `@types/react-dom` 18.3.7; `@types/three` 0.164.1 | Type-checking | KEEP; Node runtime is 22 while types target 20, currently passing |
| `eslint` 8.57.1; `eslint-config-next` 14.2.35 | Existing lint gate | KEEP |
| `tailwindcss` 3.4.19; `postcss` 8.5.6; `autoprefixer` 10.4.26 | CSS build | KEEP |

Removal candidates refer to direct declarations; transitive copies may legitimately remain. Re-run usage searches before future package/lockfile edits. No dependency should be added solely to fulfill an anticipated later milestone.

## Existing problems versus target gaps

| Existing defect or limitation | Target migration requirement, distinct from the defect |
| --- | --- |
| Focus target coincides with screen plane; no visual confirmation available | Explicit reversible transition states, tunable framing and reduced motion |
| Negative accuracy / noncharacter timer start reproduced | Timed 15/30/60 candidate modes and terminal return |
| Missing PDF, placeholder identities/links, duplicated experience | One typed portfolio shared across all views |
| Leaderboard 500 with missing DATABASE_URL | Core must work without optional persistence |
| Plain username identity, trusting metrics, inconsistent ranks | Decide later whether persistence justifies independent hardening |
| Contact claims delivery when unconfigured | Required accessible contact information; optional honest submission |
| No tests; fresh install unverified; stale Browserslist warning | Add reproducible gates without broad stack modernization |
| No capability fallback, explicit focus management, or reduced motion | Desktop room plus mobile JSON and accessible alternative entry |
| Single-panel shell and typing-only terminal | Registry, selective window behavior, portfolio CLI |

## Uncertainties and next boundary

1. Camera feel, exact bezel/readability, Html alignment, pointer event propagation, postprocessing composition, browser hydration, and mobile keyboard behavior require a connected browser. Do not mark those accepted from static inspection or HTTP 200.
2. Fresh install/client generation, actual DB schema/data, deployment environment, serverless rate limits, and email delivery remain unverified. Both schema definitions validate with a dummy URL; this says nothing about a real database.
3. Real portfolio copy, employment/education facts, stable project links, resume PDF, and whether score data must be retained require owner evidence. Current placeholders cannot satisfy content acceptance.
4. Final device/capability thresholds, window sizing/drag policy, selected typing durations, and visual direction remain prototype decisions. No new product decision was recorded in DECISIONS.
5. This audit does not approve deleting a backend, discarding user edits, upgrading packages, or changing UI. The recommended first migration chunk is a small reproducible validation/test foundation, described in [MIGRATION_PLAN.md](MIGRATION_PLAN.md), followed by bounded scene/camera work. Phase 0 ends with these two documents.
