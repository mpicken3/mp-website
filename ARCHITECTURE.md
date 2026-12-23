# MP/OS Architecture

Durable boundaries and intended behavior. This is not a claim that every layer is complete.
See [CURRENT_STATE.md](CURRENT_STATE.md) for implementation status and [PRD.md](PRD.md) for product authority.
Consult this document when a development touches a boundary; routine tasks need not read the whole roadmap.

## Rendering ownership

R3F/Three owns the physical world:
- room, cubicle, desk, monitor and environment geometry;
- lights/materials and physical effects;
- camera movement and physical hit testing.

React/DOM owns information and application interaction:
- desktop shell, portfolio applications and windows;
- terminal, typing UI and public portfolio routes;
- semantic controls, links, focus and mobile presentation.

Portfolio content must not live exclusively in WebGL.
Environment components do not import portfolio facts or application implementations.

## Experience composition

`PortfolioExperience` connects environment, camera, entry/exit intent and the DOM surface.
Physical monitor interaction emits an entry request; it does not choose a portfolio app.
The composition layer supplies application content to the monitor surface adapter.
Keep the existing procedural workstation as migration material; no broad file moves are required.

## Experience state

The lifecycle is `ROOM -> APPROACH -> FOCUSED -> RETREAT -> ROOM`.
- ROOM allows constrained seated pointer-look and monitor entry.
- APPROACH and RETREAT disable conflicting room/OS input.
- FOCUSED fixes the camera and enables normal DOM interaction.
- Exit during APPROACH may reverse into RETREAT; redundant/illegal requests are ignored.
- Arrival must correspond to the active transition; stale completion events cannot advance it.
- Remount starts from a defined room state rather than restoring an unfinished transition.

Experience state is independent of desktop/application state and testable without WebGL.
Reduced motion retains these semantics without requiring large camera travel.
Provide keyboard entry, visible Exit, and Escape that child interactions can consume.

## Camera and physical interaction

Use named, centralized poses, physical screen measurements and tunable motion parameters.
The focused camera stays in front of the CRT, with near-plane clearance and visible bezel.
Pointer-look is seated and constrained; no required WASD/free navigation.
Scope scene pointer/raycast input to its Canvas and exclude unrelated DOM controls.
Camera feel, resize behavior and framing require browser review, not just numerical tests.

## DOM surface

Use semantic React DOM for the focused monitor UI.
The current adapter uses Drei Html; preserve it while validating its limits.
App content receives interaction only when the experience is ready.
Focus entry/restoration and child Escape precedence belong to the experience/UI boundary.
Keep the physical monitor illusion without sacrificing readable content or an obvious exit.

## Desktop

The app registry owns application identity, label, component resolution and useful metadata.
Register new sections through data rather than a growing shell switch statement.
Window state owns open windows, active window, z-order and position where implemented.
The window manager does not own camera state or canonical portfolio facts.
V1 includes open/close/focus, overlap and dragging where useful, with keyboard alternatives.
Minimize/maximize, taskbars, persistence and filesystem simulation are not prerequisites.

## Canonical content

Typed local content is independent of Three, desktop state and presentation.
Desktop apps, public routes, terminal and mobile consume the same portfolio source.
Use stable IDs/slugs, structural links, optional case-study fields and central resume metadata.
Keep missing/provisional content explicit; do not substitute invented experience or achievements.
A database/CMS is unnecessary for core portfolio facts without a concrete new requirement.

## Routing

Keep public project URLs stable and directly useful without mandatory room traversal.
Transient desktop/window state does not belong in URLs by default.
In-app navigation and public/share links can coexist.
Changing the primary entry route is a separate development, not incidental shell work.

## Mobile and failure access

Mobile presents canonical content as a readable JSON/code-style document with useful links.
Choose presentation before unnecessarily mounting/loading the expensive 3D scene.
Mobile is not a reduced draggable desktop.
WebGL failure must leave core information reachable through a clear non-WebGL path.
A Canvas unsupported-browser fallback alone does not establish runtime/context-loss recovery.

## Terminal and typing

Terminal commands query canonical content; do not maintain terminal-only copies.
Typing is an internal terminal mode and may also retain its direct public entry.
Typing must function locally without accounts, score persistence or backend availability.
Keep typing metrics/timing logic independently testable and separate from experience state.

## Optional backend

Contact submission, leaderboard, score persistence and identity are optional capabilities.
Keep their failures from blocking portfolio browsing and local typing.
Retain existing files/data until an explicit feature or retention decision; no silent deletion.
Dependency presence is not evidence that an integration exists or is needed.

## Performance and validation

Validate interaction architecture before production art, elaborate effects or sound.
Preserve useful primitives; introduce assets with measured size/runtime budgets when authorized.
Prefer existing tools and frame-independent motion; avoid adding an animation dependency by default.
Test deterministic state, content, commands and metrics at the cheapest useful layer.
Use browser/device review for projection, reading, focus, camera feel and accessibility.
Do not combine product migration with unrelated dependency modernization.
