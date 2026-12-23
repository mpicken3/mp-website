# Welcome

Hi, I’m McKade Picken -> a 2nd year Computer Science student at Georgia Tech, concentrating in Human-Computer Interaction and Intelligence.

This space will *hopefully* serve as a platform to showcase my work and interests.

Feel free to lmk if the website is frickwitable :)

## Development workflow

Routine agent context is [AGENTS.md](AGENTS.md), [CURRENT_STATE.md](CURRENT_STATE.md),
relevant source files, and one bounded development prompt.

| Document | Role | Consult |
| --- | --- | --- |
| [PRD.md](PRD.md) | Product authority | When product behavior needs clarification |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Durable technical boundaries | When ownership/integration needs clarification |
| [CURRENT_STATE.md](CURRENT_STATE.md) | Actual implementation and known gaps | Every task |
| [AGENTS.md](AGENTS.md) | How the agent works | Every task |
| [MASTER_ROADMAP.md](MASTER_ROADMAP.md) | Strategic sequencing | Planning, not routine implementation |

Choose one user-visible development, specify behavior/constraints/validation and
a stop condition, implement it, review it, then choose the next development.
Update CURRENT_STATE after meaningful milestones; do not rewrite all documents
after every edit. The original audit and migration plan remain historical detail,
not instructions to read or execute every old chunk.

## Local development and validation

The current prototype uses Next.js 14, React 18, TypeScript and npm. The
validated local environment is Node 22.18.0 / npm 10.9.3 with the existing
`node_modules` and generated Prisma client. This is an observed baseline, not
a verified fresh-install recipe. Dependencies and versions are unchanged by
Migration Chunk 01; a clean `npm ci` remains unverified.

With dependencies already installed:

```sh
npm run dev -- --hostname 127.0.0.1 --port 3100
```

Open `http://127.0.0.1:3100`. Core portfolio pages, the `/scene` room and local
typing do not require database or email credentials. The typing page and
monitor terminal still mount an optional leaderboard, so they may request a
failing backend even while the local exercise works.

Run the validation floor from the repository root:

```sh
npm test
npm run type-check
npm run lint
npm run build
```

`npm test` uses Node's built-in runner and the installed TypeScript compiler.
The current suite covers experience state/helpers, canonical content, registry,
single-active-app state and typing helpers. It does **not** establish that the
interactive typing engine is correct or replace TypeScript/browser validation.
Assertion failures exit nonzero. On Windows, use `npm.cmd` if PowerShell blocks
the `npm.ps1` wrapper. Choose the checks relevant to the current development;
the full list above is available when runtime integration or the prompt requires it.

For production smoke checks, stop the development server, run a fresh
`npm run build`, then:

```sh
npm run start -- --hostname 127.0.0.1 --port 3100
```

In both development and production, check `/`, `/scene` and
`/projects/retro-portfolio` (expected 200), plus
`/projects/missing-audit-slug` (expected 404). Stop the server afterward.
Do not run dev and build concurrently against the same `.next` directory.
HTTP status checks establish route serving, not WebGL rendering, hydration,
camera feel or keyboard accessibility; those require a connected browser.

## Optional backend prerequisites

- **Scores and guest identity:** PostgreSQL, `DATABASE_URL`, a generated Prisma
  client and provisioned tables matching the schema are required. The default
  Prisma CLI currently selects **root `schema.prisma`**; a duplicate also exists
  at `prisma/schema.prisma`. Do not assume the nested file is authoritative.
  `npm run db:generate` generates the client; it does not provision tables.
  There is no checked-in migration history. Database push/migration commands
  modify a database and are not part of the validation floor. Fresh client
  generation and database provisioning remain unverified.
- **Contact delivery:** `RESEND_API_KEY`, `CONTACT_EMAIL` and a sender accepted
  by Resend are needed. The current handler uses `onboarding@resend.dev`.
  Without email configuration it reports success without sending, even in
  production. Do not treat the form's success message as proof of delivery.
- **Configuration:** `env.example` is a reference; keep real secrets in ignored
  local environment files or deployment configuration. Next loads `.env.local`;
  Prisma CLI also needs `DATABASE_URL` in its own environment (for example an
  exported variable or Prisma-supported `.env`). Do not assume Next's local
  environment loading applies to CLI commands. NextAuth/OAuth, Supabase,
  analytics and Upstash are not wired into the current application despite
  installed packages or example variables.

No database credentials or email service are needed to run the new tests.
Do not run database writes or send messages as a startup smoke check.

## Status and historical references

See [CURRENT_STATE.md](CURRENT_STATE.md) for current behavior, gaps and validation
evidence. Resume/content are provisional, optional services need configuration,
and browser acceptance cannot be inferred from passing helper tests.

The [Phase 0 audit](transition_docs/CURRENT_STATE_AUDIT.md) and
[original migration plan](transition_docs/MIGRATION_PLAN.md) preserve prior research.
[transition-docs/](transition-docs/README.md) contains detailed legacy references.
Those historical snapshots are not the current implementation status or a mandatory reading order.
