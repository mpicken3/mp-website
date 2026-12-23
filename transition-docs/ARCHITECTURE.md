> Historical target-architecture proposal. [Root ARCHITECTURE.md](../ARCHITECTURE.md) is the durable technical authority; [CURRENT_STATE.md](../CURRENT_STATE.md) records actual implementation. Consult this detail only when relevant.

# MP/OS — Target Architecture

Status: proposed target; existing repository must be audited before migration.

## Core boundary
The strongest architectural boundary is:

**Three.js/R3F owns the physical world. React DOM owns portfolio information and OS interaction.**

The physical scene may know that a monitor interaction requests a state transition. It should not know project descriptions, terminal commands, resume content, or mobile presentation.

## Proposed layers

### 1. Experience orchestration
Owns ROOM/APPROACH/FOCUSED/RETREAT state and transitions between 3D and MP/OS.

### 2. Environment
Owns Canvas, scene, camera controller, room/desk/monitor geometry, lighting, and later environment effects/assets.

### 3. MP/OS
Owns desktop shell, app registry, window manager, terminal application, and portfolio views.

### 4. Content/domain
Owns typed canonical portfolio data. It has no dependency on Three.js or desktop window state.

### 5. Mobile presentation
Consumes canonical content and presents JSON/code-view experience without requiring desktop 3D code.

## Candidate structure
Exact names may change after audit.

```text
app/
  page.tsx
  ...deep-link routes if retained

components/
  experience/
    PortfolioExperience.tsx
  environment/
    Scene.tsx
    CameraController.tsx
    Monitor.tsx
    ...
  os/
    Desktop.tsx
    WindowManager.tsx
    AppRegistry.ts
    apps/
      About/
      Experience/
      Projects/
      Resume/
      Contact/
      Terminal/
  mobile/
    JsonPortfolio.tsx

content/
  portfolio.ts
  types.ts

state/
  experienceStore.ts
  desktopStore.ts
```

## State ownership
Prefer separate concerns over one giant global store.

Experience state: room/focus transitions and related camera intent.
Desktop state: open windows, focus/z-order, app-specific UI state where justified.
Content: static/structured source, not Zustand state by default.

Do not introduce state management merely because Zustand exists in the current repository.

## Existing repository assumptions
The repository already includes Next.js 14, React 18, TypeScript, R3F/Drei/Three, postprocessing, Framer Motion, Zustand, Prisma, Supabase, React Query, NextAuth, Resend, and related dependencies. Dependency presence is not proof of necessity. Audit each against the approved product before carrying it forward.

Known existing areas include 3D camera/interaction/scene/effects, portfolio routes, typing, auth, score/leaderboard APIs, contact, and Prisma-backed behavior. These are migration candidates, not automatically target architecture.

## Dependency policy
Keep dependencies that serve approved requirements and are healthy in the current stack. Remove/defer unused infrastructure only after verifying references and behavior. Do not perform dependency modernization and product migration simultaneously unless required to restore a working baseline.

## Rendering strategy
Desktop capable:
- R3F Canvas for room.
- DOM layer for focused MP/OS.
- Coordinate/framing solution must preserve the visual illusion of the DOM being the CRT interface.

Mobile:
- avoid initializing expensive 3D scene when JSON mode is selected.

## Content model
Use typed structured data. Prefer simple local content for V1 unless a concrete requirement justifies a database/CMS.

Terminal commands and mobile view should query/transform this same model.

## Backend
No backend is required for core portfolio browsing or typing. Contact submission, score persistence, authentication, and leaderboard are optional features subject to audit. A backend feature must justify its operational complexity.

## Routing
Keep Next.js routing useful for public/deep-link content. Do not let route architecture fight the spatial desktop metaphor. Determine final strategy during migration planning after inspecting current routes and SEO requirements.

## Error/fallback behavior
A 3D failure must not make core portfolio information unreachable. Define a simple fallback to structured portfolio content as implementation matures.

## Performance
Production scene should use optimized/compressed assets and lazy/progressive loading. Avoid loading deferred audio, Easter eggs, or noncritical models in the initial critical path.
