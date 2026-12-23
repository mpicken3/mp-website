> Historical phased plan, retained for strategic context. Use [MASTER_ROADMAP.md](../MASTER_ROADMAP.md) for planning and [CURRENT_STATE.md](../CURRENT_STATE.md) plus one explicit development prompt for implementation. No mandatory roadmap read-through or automatic phase execution.

# MP/OS — Development Plan

## Operating rule
Build in vertical, reviewable chunks. Every milestone must leave the repository runnable. Do not implement future polish to make the current milestone feel complete.

## Phase 0 — Audit and migration plan
Goal: understand the current repository before changing it.

Deliverables:
- `transition_docs/CURRENT_STATE_AUDIT.md`
- `transition_docs/MIGRATION_PLAN.md`
- classification of relevant code/dependencies: KEEP / REFACTOR / REMOVE / DEFER / INVESTIGATE
- baseline build/lint/type-check results
- proposed first migration PR/chunk

Audit must inspect current 3D scene/camera/interaction, state, routes, typing test, leaderboard/scores/auth, contact, Prisma/database, dependencies, styling, and assets.

No product rewrite during the audit.

## Phase 1 — Clean baseline
Goal: establish the smallest stable foundation for the approved product while preserving useful existing work.

Acceptance:
- dev/build/type-check/lint status understood and passing where reasonably expected
- obsolete architecture removed only where audit justifies it
- no production visual redesign
- docs updated for meaningful migration decisions

## Phase 2 — 3D graybox
Goal: prove the seated-room composition.

Implement only primitive/placeholder geometry necessary for desk/cubicle/CRT composition.

Acceptance:
- full viewport desktop scene
- stable seated camera
- CRT visually obvious
- no production models required

## Phase 3 — Camera feel + monitor interaction
Goal: prove the signature interaction before building the OS.

Acceptance:
- damped constrained pointer-look
- monitor has clear hover/click affordance
- click monitor -> approach -> focused
- clear exit -> retreat -> room
- repeated interaction cannot corrupt state
- reduced-motion behavior defined
- tune camera limits/transforms/easing based on actual feel

Do not proceed until this interaction feels good.

## Phase 4 — DOM/CRT integration
Goal: prove that a real DOM interface can convincingly inhabit the focused CRT.

Acceptance:
- focused view retains bezel
- DOM layer is visually registered to screen
- keyboard/pointer interaction works
- room/OS ownership boundary is clean
- placeholder OS content is enough; no final visual design required

## Phase 5 — MP/OS shell
Goal: implement extensible desktop/navigation/window foundation.

Acceptance:
- app registry
- folders/files for initial sections
- window open/close/focus
- dragging where approved
- exit behavior preserved
- new placeholder app can be registered without rewriting shell

## Phase 6 — Canonical content + portfolio apps
Goal: make the site useful as a portfolio.

Acceptance:
- canonical typed content source
- About, Experience, Projects, Resume, Contact consume it appropriately
- real links/resume work
- no content duplicated solely for terminal/mobile

## Phase 7 — Mobile JSON experience
Goal: provide deliberate, fast mobile portfolio.

Acceptance:
- no unnecessary 3D initialization on mobile mode
- complete useful portfolio information
- syntax/code presentation
- semantic links/accessibility
- responsive behavior tested

## Phase 8 — Terminal
Goal: deliver usable portfolio CLI.

Acceptance:
- keyboard-first terminal
- help + core portfolio commands
- unknown-command behavior
- canonical data reuse
- typing command entry point

## Phase 9 — Typing test
Goal: deliver polished local typing experience.

Acceptance:
- selected durations
- correct timing start/end
- WPM/accuracy
- character feedback
- results/restart/exit
- no auth/backend dependency

After local typing is solid, separately decide whether audited leaderboard/score infrastructure earns its complexity.

## Phase 10 — Production environment/art
Goal: replace graybox intentionally.

Only now introduce/commission final models, textures, lighting, material polish, CRT treatment, environmental composition.

## Phase 11 — Performance/accessibility/hardening
- asset budgets/compression/lazy loading
- reduced motion
- keyboard/focus audit
- mobile/device testing
- failure fallback
- SEO/deep links
- cross-browser testing

## Phase 12 — Deferred enhancements
Sound, interactive desk objects, Easter eggs, additional desktop apps, persistence, leaderboard/auth, richer boot sequence.
