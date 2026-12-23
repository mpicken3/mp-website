# MP/OS — Decision Log

Use this file for durable product/architecture decisions. Keep entries short. Add a new dated entry when an accepted decision changes.

## D-001 — Product priority
Decision: C -> D -> A -> B: communicate engineering work, demonstrate product/design judgment, memorability, then 3D/frontend demonstration.
Reason: novelty supports the portfolio rather than obscuring it.

## D-002 — Visual reference boundary
Decision: retro corporate/institutional workstation vibe; no Severance/Lumon branding, copied interface, props, or fictional connection.

## D-003 — Mood
Decision: target 2/4: strange/uncanny-adjacent but not unsettling/horror.

## D-004 — World identity
Decision: workstation belongs to McKade. `MP/OS` is the working name and can be changed later.

## D-005 — Navigation
Decision: barebones graphical desktop/filesystem metaphor with shallow, obvious access to portfolio sections. Extensible app registry required.

## D-006 — Monitor interaction
Decision: the physical monitor is the click target that initiates camera focus. `CLICK HERE` is an affordance, not the only clickable target. User can exit focused view and return to room at will.

## D-007 — Rendering boundary
Decision: Three.js/R3F renders physical environment; React DOM renders MP/OS and portfolio information in focused mode.

## D-008 — Terminal
Decision: terminal is a first-class mainframe-styled CLI; typing test is launched from it. Monkeytype is a functional UX reference.

## D-009 — Mobile
Decision: deliberately simple code-editor/Prettier-style JSON portfolio rather than a reduced 3D desktop.

## D-010 — Sound/environment extras
Decision: defer sound and non-monitor environmental interactions until core product works. Architecture should permit them later.

## D-011 — Visual design maturity
Decision: keep MP/OS visual treatment prototypical during early development. Final palette/type/window/icon treatment follows successful interaction prototypes or a later explicit design direction.
