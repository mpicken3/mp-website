# MP/OS — Product / Interaction Specification

## Experience state model
Use an explicit experience state rather than scattered booleans. Conceptual states:

- `ROOM`: seated camera, pointer-look enabled, monitor clickable.
- `APPROACH`: camera animating toward monitor; conflicting input disabled.
- `FOCUSED`: MP/OS active; camera fixed; monitor UI receives interaction.
- `RETREAT`: camera animating back; conflicting input disabled.

State names may change, but equivalent explicit semantics are required.

### Required transitions
- `ROOM -> APPROACH`: click monitor.
- `APPROACH -> FOCUSED`: camera reaches focus target.
- `FOCUSED -> RETREAT`: user chooses Exit / appropriate Escape action.
- `RETREAT -> ROOM`: camera reaches seated target.

The user must always have a clear way out of `FOCUSED`. Do not trap navigation in monitor mode.

## ROOM
- Full viewport 3D scene on capable desktop.
- Camera begins at a fixed seated origin.
- Pointer movement maps to damped yaw/pitch within constrained bounds.
- No free movement, orbit controls, WASD, or required scrolling.
- Monitor is the primary visual focal point.
- Screen contains a simple first-use affordance (`CLICK HERE` placeholder acceptable).
- Clicking the monitor/screen, not just text, initiates focus.
- Other environmental interactions are not required.

## APPROACH / RETREAT
- Camera interpolates between named seated and monitor-focus transforms.
- Prototype target duration: 0.8–1.2 seconds.
- Transition must be interrupt-safe; repeated clicks must not corrupt state.
- Pointer-look is suspended while transitioning/focused.
- Reduced-motion mode should replace large camera travel with a minimal/near-instant transition while preserving state semantics.

## FOCUSED
- Maintain visible CRT bezel / small environmental boundary.
- Actual portfolio UI should be DOM/React, visually registered to the monitor rather than rendered as WebGL text/UI.
- UI must be readable at ordinary browser zoom and keyboard accessible.
- Provide a clear Exit control. Escape may exit when it is not first needed to dismiss an active child interaction/window.

## MP/OS shell
The shell owns:
- desktop/workspace surface
- application registry
- window manager
- focus/z-order
- exit action

Initial registered apps:
`about`, `experience`, `projects`, `resume`, `contact`, `terminal`.

Registration must be data-driven/extensible. Avoid a shell component containing a large hard-coded switch that makes every new app a cross-cutting change.

### Filesystem metaphor
- About/Experience/Projects may appear as folders or records.
- Resume/Contact may be file-like entries.
- Terminal is executable/application-like.
- Navigation depth should remain shallow.
- Visual prototype is intentionally open; do not over-design before interaction prototypes are approved.

## Windows
Minimum behavior:
- open
- close
- bring to front/focus
- title
- keyboard reachable controls
- dragging where useful

Window sizing, minimizing, maximizing, taskbar behavior, and persistence are TBD and must not be invented as prerequisites.

## Content
Canonical structured data should be presentation-agnostic. Desktop applications and mobile JSON view consume the same source.

Avoid importing Three.js into content/application components. Avoid embedding portfolio prose in 3D components.

## Terminal
Terminal input accepts a deliberately small command vocabulary. Unknown commands return useful feedback. Commands that expose portfolio information use canonical content.

Typing mode is an internal terminal mode/state, not necessarily a separate route.

### Typing behavior
Initial functionality target:
- 15/30/60-second modes (final V1 subset may be decided after audit)
- test begins on first valid keystroke
- visible active/current character
- correct/incorrect state
- timer
- WPM and accuracy calculation
- completion/results view
- restart shortcut/action
- return to terminal

No account should be required. Leaderboard persistence is optional and audit-dependent.

## Mobile JSON mode
- No required WebGL scene.
- Render canonical data in a code-editor-inspired JSON presentation.
- Preserve actual links and semantic accessibility.
- Exact JSON serialization can be presentation-oriented; it need not expose internal application configuration.
- Enhancements such as collapsible arrays/objects and line numbers are optional after baseline readability.

## Deep links
Desired eventual property: individual projects/content can be shared via URLs without requiring the recipient to manually traverse the room first. Exact Next.js routing strategy is deferred to architecture/audit. Deep-link support must not force every transient desktop/window state into the URL.

## Prototype variables
The following must remain easy to tune:
- seated camera transform
- focus camera transform
- yaw/pitch limits
- damping
- transition duration/easing
- bezel amount
- desktop visual treatment
- initial monitor prompt
- responsive/capability thresholds

Do not encode these values throughout components; centralize appropriately.
