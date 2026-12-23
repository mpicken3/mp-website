# MP/OS Master Roadmap

Planning reference: where the product is going, not a mandatory agent reading list or executable queue.
[PRD.md](PRD.md) defines the product; [ARCHITECTURE.md](ARCHITECTURE.md) defines boundaries.
[CURRENT_STATE.md](CURRENT_STATE.md) records actual implementation, gaps and validation evidence.
Old chunk numbers are historical labels, not proof that a milestone was accepted.

## Working cadence

The human/planning conversation selects one meaningful development from current behavior and feedback.
Supply one GOAL / BEHAVIOR / CONSTRAINTS / VALIDATION / STOP WHEN contract.
The implementation agent reads AGENTS, CURRENT_STATE and relevant code, implements, validates, reports and stops.
Review the running result before choosing the next development; aim for roughly 30–90 minutes of implementation when practical.
Update CURRENT_STATE at meaningful milestones, not after every small change.
No item below authorizes implementation by itself.

## 1. Establish and accept the workstation interaction

1. **Validation floor:** keep a small deterministic suite and reproducible core/optional-service setup.
2. **Camera lifecycle:** explicit entry/arrival/exit/retreat, invalid-input guards and reset semantics.
3. **Pointer-look:** constrained seated motion, frame-independent damping, Canvas-scoped input.
4. **CRT focus:** positive screen distance, readable framing, retained bezel and resize handling.
5. **DOM registration:** verify Html projection, hit coordinates and ordinary/zoomed readability.
6. **Keyboard and focus:** entry/Exit, focus restoration, child Escape precedence and reduced motion.

Several foundations exist. Accept camera feel and monitor interaction in a browser before treating them as finished.
Keep current primitives and props; no production models or decorative effects to disguise interaction problems.
Numerical tests and HTTP 200 cannot approve framing, readability or subjective motion.

## 2. Make the desktop a useful portfolio interface

7. **Application registry:** stable app IDs and shallow entry for the six initial sections; extend existing registration.
8. **Window lifecycle:** open, close, active focus and stacking; keep it separate from experience state.
9. **Window interaction:** bounded dragging and resize recovery, without making dragging necessary to read content.
10. **Window keyboard behavior:** reachable controls, clear focus order and predictable dismissal.
11. **Canonical data:** stable typed IDs/links and one source of portfolio facts; preserve adapters while migrating views.
12. **About/Experience:** use genuine supplied facts; represent absent information honestly.
13. **Projects:** useful engineering case studies and in-app reading alongside stable public/share URLs.
14. **Resume/Contact:** real central targets and accessible no-backend contact access; decide submission separately.

Registry and content foundations exist, but the current single-panel shell and provisional facts are not full acceptance.
Do not require minimize/maximize, persistence, taskbars, file creation or a realistic filesystem.
Do not fabricate missing facts to make a development appear complete.

## 3. Deliver terminal, typing and deliberate non-3D access

15. **Terminal parser:** small case/whitespace-tolerant vocabulary and useful unknown-command feedback.
16. **Portfolio commands:** help/about/experience/projects/resume/contact/clear from canonical data.
17. **Typing integration:** internal terminal mode with entry/return and optional-service isolation.
18. **Typing engine:** valid first input, selected timed modes, consistent metrics, deadline/reset/cancel semantics.
19. **Typing results:** readable feedback, restart, return and accessible focus handling.
20. **JSON presentation:** complete public content, readable formatting and semantic links.
21. **Scene avoidance:** choose mobile/capability presentation before unnecessary 3D initialization; measure loading/prefetch.
22. **Failure access:** useful non-WebGL path for unsupported rendering and runtime/context loss.
23. **Entry routing:** choose the primary desktop/mobile journey only after both paths work; retain public deep links.

Local typing must work without auth or persistence. Preserve optional score/backend files and data pending a decision.
Mobile JSON/fallback foundations exist; validate their gaps rather than rebuilding them from a milestone label.
Terminal commands depend on the canonical model; final data can remain explicitly incomplete until supplied.

## 4. Finish deliberately

24. **Visual assets / CRT polish:** separate small art/effect developments only after interaction acceptance; establish budgets first.
25. **Performance / accessibility:** separate measurable fixes for loading, rendering, keyboard, screen readers, contrast, zoom and devices.

Keep sound, interactive room extras, elaborate boot sequences, persistence and additional apps deferred until core value is proven.
Treat optional contact reliability, identity/score integrity, schema authority and dependency cleanup as independently scoped work.
Do not combine framework modernization, data deletion and product changes in one development.

## Acceptance and references

Run the cheapest meaningful tests and the type/lint/build gates warranted by the development or explicitly requested.
Report inherited failures separately; do not weaken a gate or silently expand scope to fix unrelated systems.
Require browser/device evidence for visual/interaction acceptance; record unavailable checks honestly.
Retain working routes/features until replacements are usable, and distinguish hiding optional UI from deleting services/data.
The [original migration plan](transition_docs/MIGRATION_PLAN.md) and [Phase 0 audit](transition_docs/CURRENT_STATE_AUDIT.md)
remain detailed research/history for a specific question, not recurring task context.

Suggested prompt shape:

> Read AGENTS.md and CURRENT_STATE.md; inspect the relevant implementation.
> DEVELOPMENT: one user-visible result. GOAL: why it matters.
> BEHAVIOR: concrete cases. CONSTRAINTS: scope and preservation requirements.
> VALIDATION: focused tests and warranted gates. STOP WHEN: behavior works and checks pass.
> Do not proceed to the next roadmap item. Report changes, evidence and remaining issues, then stop.
