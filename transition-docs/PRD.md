> Reference copy: the unchanged product requirements now live at [root PRD.md](../PRD.md). Edit the root authority for future accepted product changes; this copy is retained for history.

# MP/OS Personal Portfolio — Product Requirements Document

Status: v1 approved for audit/prototyping

## Product thesis
MP/OS is a software-engineering portfolio presented through an interactive retro workstation. On capable desktop devices, the visitor begins seated at McKade's personal cubicle/workstation. Restrained pointer-driven camera movement provides physical presence without free navigation. The CRT monitor is the primary interaction target; clicking the monitor moves the camera into a focused monitor view where a minimal fictional desktop OS becomes the portfolio interface.

The 3D environment creates context and personality. MP/OS communicates information. Novelty must never make core portfolio content harder to access.

## Priority order
1. Clearly communicate engineering experience and projects.
2. Demonstrate product and interaction-design judgment.
3. Be memorable and visually distinctive.
4. Demonstrate frontend/3D engineering skill.

When goals conflict, earlier items win.

## Audience
Primary: recruiters, hiring managers, software engineers, collaborators.
Secondary: peers and visitors exploring the site for fun.

A visitor with roughly 30–60 seconds must be able to understand who McKade is, find experience/projects, and access resume/contact information.

## Experience principles
- Portfolio first, art project second.
- 3D for atmosphere; semantic DOM for information.
- Uncanny/strange, not horror: target mood 2/4.
- Retro corporate/institutional/computer-lab inspiration, but no Severance/Lumon branding, copied interface, recognizable props, or fictional connection.
- The workstation belongs to McKade. `MP/OS` is the working OS name and may change later.
- Interaction should be discoverable rather than puzzle-like.
- Content and app structure must remain extensible.

## Desktop journey
1. Visitor lands already seated at a sparse retro workstation.
2. Pointer movement subtly changes seated camera orientation; no walking/WASD.
3. CRT is visually dominant and displays a minimal prompt such as `CLICK HERE`.
4. The entire monitor/screen is the interaction target; the prompt communicates the affordance.
5. Clicking the monitor starts a smooth camera approach.
6. Focused mode retains a small physical CRT bezel/environment boundary.
7. MP/OS becomes interactive as a normal React/DOM interface aligned with the monitor.
8. Visitor opens folders/files for About, Experience, Projects, Resume, Contact, and Terminal.
9. Visitor may leave focused mode at any time through a clear exit control / appropriate Escape behavior; camera retreats to the seated room state. The visitor is never trapped in monitor view.

## Room interaction
Required V1 interactive object: monitor only.
Architecture should permit later interactive desk/environment objects without requiring them now.

Initial camera targets are approximately +/-12–15 degrees horizontal and less vertically, with smoothing/damping. Exact limits and feel are prototype decisions, not fixed requirements.

## Monitor transition
Experience states are conceptually `ROOM -> APPROACH -> FOCUSED` and `FOCUSED -> RETREAT -> ROOM`.

The monitor itself causes the camera transition. Approximate transition duration: 800–1200 ms, subject to graybox testing. Optional CRT boot/flicker effects are polish and must not block the transition prototype.

Focused mode should preserve enough bezel to maintain the physical-monitor illusion while devoting roughly 80–90% of useful viewport area to readable content. Exact framing is tunable.

## MP/OS
MP/OS is a minimal graphical workstation metaphor, not a full OS emulator.

Initial top-level content:
- ABOUT/
- EXPERIENCE/
- PROJECTS/
- RESUME
- CONTACT
- TERMINAL

The app registry must permit later additions such as Research, Education, Open Source, Publications, Blog, etc. without restructuring the shell.

Folders/files should feel like a barebones desktop/filesystem, but information must remain shallow and obvious. Users should not navigate a realistic directory hierarchy just to find portfolio content.

### Window behavior
V1 target: functional desktop with selective OS behaviors:
- open/close
- focus
- draggable windows where appropriate
- overlap/z-order
- consistent title bars
- keyboard-accessible controls

Not V1: arbitrary file creation, permissions, process simulation, complete filesystem, elaborate persistence, or desktop customization.

## Canonical content
Portfolio information must be represented once in structured content and consumed by desktop views, mobile, terminal commands, metadata/deep links where appropriate.

Adding/updating a project or experience must not require editing multiple presentation implementations.

Project records should be capable of supporting name, summary, description, dates, role, technologies, problem, architecture, decisions, impact/results, assets, repository/live links, and status. Fields may be optional.

Experience records should support organization, title, dates, location, summary, work, technologies, impact, and optional deeper content.

## Terminal and typing
Terminal is a first-class MP/OS application with a cinematic/mainframe visual direction.

It should support a small portfolio CLI such as `help`, `about`, `experience`, `projects`, `resume`, `contact`, `typing`, and `clear`, using canonical content rather than duplicated strings.

`typing` launches a focused typing-test mode. Monkeytype is a functionality/interaction reference, not a visual clone.

Typing V1 should target immediate keyboard input, passage display, current/incorrect character feedback, timer, WPM, accuracy, results, restart, and return to terminal. Candidate durations: 15/30/60 seconds. Existing score/leaderboard/auth functionality must be audited before deciding whether to preserve, refactor, defer, or remove it. Typing must work without authentication or a backend.

## Mobile
Mobile intentionally does not reproduce the 3D room or draggable desktop.

It presents the canonical portfolio data as a polished code-editor/Prettier-style JSON document (working filename e.g. `mckade-picken.json`), with syntax highlighting and potentially line numbers, collapsible structures, and clickable URLs. It should be fast, legible, and deliberately simple rather than a degraded desktop experience.

Exact device/capability breakpoints are an implementation decision to validate.

## Accessibility
Core information must never exist only in WebGL. Requirements include semantic HTML, keyboard accessibility, focus management, readable contrast, meaningful links, reduced-motion behavior, and a route/path to resume/contact/content without requiring precision 3D interaction.

## Performance
Production art follows interaction validation. Use progressive/lazy loading and appropriate asset compression/budgets. Avoid unnecessary physics, high-cost effects, or large assets before they prove value.

## Deferred
- sound and ambience
- interactive environmental Easter eggs
- production visual art direction details
- elaborate boot sequence
- leaderboard/auth persistence unless justified by audit
- advanced OS simulation

## V1 success
Desktop: room loads -> camera subtly responds -> monitor affordance is obvious -> monitor click smoothly focuses -> MP/OS is readable and usable -> core portfolio content works -> terminal works -> typing test works -> user can smoothly exit back to room.

Mobile: visitor immediately receives an attractive, structured, complete JSON-style portfolio.
