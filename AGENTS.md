# Agent Instructions

## Mission

Build MP/OS incrementally into a useful, polished engineering portfolio.
Implement one bounded development, validate it, report, and stop.

## Context and authority

- Read [CURRENT_STATE.md](CURRENT_STATE.md), the current prompt, and relevant source files for each task.
- [PRD.md](PRD.md) is product authority. Consult it only when product behavior needs clarification.
- [ARCHITECTURE.md](ARCHITECTURE.md) records durable technical boundaries. Consult relevant sections when ownership or integration requires it.
- [MASTER_ROADMAP.md](MASTER_ROADMAP.md) is planning reference, not a task queue or mandatory reading.
- The current prompt defines immediate scope; explicit new human decisions supersede older documents.
- If a requested implementation appears to conflict with durable requirements, surface the specific conflict rather than silently changing the product.
- Old migration plans, audits, comments and transition documents are historical/detail references, not higher authority.

## Before coding

- Inspect the relevant implementation and call sites; understand current behavior.
- Choose the smallest coherent change that satisfies the development contract.
- Preserve existing working-tree changes; do not reset unrelated work.
- Do not re-audit the entire repository, redesign adjacent systems, or perform broad cleanup.
- Distinguish what is implemented from what has been validated or accepted.

## Implementation

- Preserve behavior outside the requested scope.
- Prefer existing dependencies and patterns; add dependencies only for a demonstrated need.
- Keep abstractions small and understandable; avoid speculative extensibility.
- Do not invent portfolio facts, credentials, links, or results.
- Do not expand scope when an adjacent issue is discovered; record it for a later task.

## Validation

- Run focused behavioral tests first; avoid tests that merely mirror implementation details.
- Run type-check for TypeScript changes, lint when appropriate, and build for build/runtime integration changes.
- Follow explicit validation requirements in the current prompt.
- Do not repeat expensive full checks after trivial edits without a new reason.
- Diagnose failures; fix those within scope and report unrelated failures clearly.
- Do not claim visual, camera-feel, accessibility, or browser acceptance from unit tests or HTTP status alone.
- Current commands and evidence limits are in CURRENT_STATE.md; setup is in README.md.

## Documentation

- Update CURRENT_STATE.md after a meaningful milestone, accepted direction change, or newly established blocker—not every small edit.
- Keep CURRENT_STATE.md roughly 50–100 lines and factual; replace stale status instead of appending a diary.
- Change PRD/architecture only for accepted durable decisions; change the roadmap only when planning changes.
- Do not rewrite all documents, create a changelog, or copy the task report into multiple files after each development.

## Completion

Stop when the requested behavior is implemented and relevant checks pass, or report the concrete blocker.
Report what changed, files changed, validation results, known issues, and a brief next-development suggestion if useful.
Do not proceed to the next roadmap item without authorization.

## Development prompt contract

Use one development with: **GOAL**, **BEHAVIOR**, **CONSTRAINTS**, **VALIDATION**, and **STOP WHEN**.
Describe a user-visible outcome rather than asking the agent to interpret an entire migration phase.
Planning and user feedback choose the next development; the implementation agent does not execute the roadmap autonomously.
