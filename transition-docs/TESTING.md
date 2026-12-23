# MP/OS — Testing Strategy

## Philosophy
Test behavior at the cheapest useful layer. Do not create brittle tests for prototype visuals. Interaction/state/content logic deserves automated coverage; subjective camera/art feel requires manual review.

## Required quality gates
At each implementation chunk, run the repository's applicable type-check, lint, build, and relevant tests. The audit should establish the actual baseline commands and failures before AGENTS.md treats them as hard gates.

## Unit targets
- experience state transitions
- window manager state
- app registry behavior
- terminal command parsing/dispatch
- typing metrics/timing helpers
- content transforms/mobile serialization

## Integration targets
- monitor click moves state from ROOM through FOCUSED
- exit returns to ROOM
- repeated/rapid transition actions are safe
- desktop app opens expected content
- terminal commands expose canonical content
- typing test completes and resets
- mobile renders canonical data and links

## Manual interaction checks
### Room
- camera starts in intended position
- pointer movement feels restrained and smooth
- monitor is obviously interactive
- no motion sickness/jarring snapping

### Focus transition
- approach/retreat feels spatially coherent
- bezel amount preserves illusion without harming readability
- user always knows how to exit

### MP/OS
- important content found quickly
- windows do not make content frustrating
- keyboard navigation works

### Mobile
- loads quickly
- JSON/code metaphor is understandable
- information remains readable at common phone sizes

## Accessibility
Test keyboard-only navigation, focus visibility/order, reduced-motion preference, contrast, semantic links/headings, and reasonable screen-reader access to core content.

## Performance
Measure only after representative scene assets exist, but establish budgets before production art. Track initial JS/asset load, 3D asset weight, runtime frame behavior on representative hardware, and mobile avoidance of unnecessary 3D work.

## Regression rule
When a bug is found in deterministic logic, add a regression test when practical. Do not add snapshot tests merely to freeze prototype markup.
