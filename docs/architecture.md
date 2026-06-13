# ForgeAI Architecture

## System overview

ForgeAI is a pnpm monorepo with a Next.js web app, shared UI package, Kysely data layer, and Better Auth identity layer. See [`diagrams/system-architecture.md`](../diagrams/system-architecture.md).

```
┌─────────────────────────────────────────────────────────┐
│                      apps/web                           │
│  Marketing routes │ App routes │ API routes             │
└────────┬──────────────┬──────────────┬─────────────────┘
         │              │              │
    ┌────▼────┐   ┌─────▼─────┐  ┌────▼────┐
    │ @forgeai│   │ @forgeai  │  │ @forgeai│
    │   /ui   │   │   /auth   │  │   /db   │
    └─────────┘   └─────┬─────┘  └────┬────┘
                        │              │
                        └──────┬───────┘
                               │
                        ┌──────▼──────┐
                        │   MySQL     │
                        └─────────────┘
```

## App / package structure

| Package | Responsibility |
|---------|----------------|
| `@forgeai/web` | Next.js App Router, pages, server actions, Zustand stores |
| `@forgeai/ui` | shadcn/ui, Tailwind tokens, shared layout components |
| `@forgeai/db` | Kysely client, domain schema, migrations, seed |
| `@forgeai/auth` | Better Auth server config, session helpers, auth client |
| `@forgeai/config` | Shared TypeScript configs |

### Dependency direction

```
web → ui, auth, db, config
auth → db (shared pool), config
db → config
ui → config
```

Apps depend on packages. Packages never depend on apps. No circular dependencies.

## Auth architecture

**Better Auth** handles identity and sessions. See [Better Auth docs](https://www.better-auth.com/docs).

| Concern | Owner |
|---------|-------|
| Login, register, session | `@forgeai/auth` |
| Auth tables | Better Auth CLI (`npx auth migrate`) |
| Career profile | `user_profile` table in `@forgeai/db` |
| Route protection | `apps/web` middleware / layout guards |

### Identity vs domain data (critical decision)

Better Auth `user` table stores identity only (id, name, email, etc.).

ForgeAI career fields live in **`user_profile`**:

```
Better Auth user.id  ──FK──►  user_profile.userId
                              ├── currentRole
                              ├── targetRole
                              ├── salaryGoal
                              ├── weeklyHours
                              ├── learningStyle
                              ├── currentSkillLevel
                              └── proofProfileVisibility
```

**Do not** put career/profile fields on the Better Auth user table unless there is an exceptional documented reason.

### Session flow

1. User authenticates via Better Auth (`/api/auth/[...all]`)
2. Session cookie issued
3. Server Components call `auth.api.getSession()`
4. `/app/*` routes require valid session
5. Profile/career data loaded from `user_profile` via Kysely

## Database architecture

Two-layer schema:

| Layer | Tool | Tables |
|-------|------|--------|
| Auth | Better Auth + Kysely adapter | `user`, `session`, `account`, `verification` |
| Domain | Kysely migrations | `user_profile`, `career_path`, `roadmap_*`, `project_*`, `badge`, `milestone`, `mentor_mentee`, `onboarding_responses` |

All domain tables use `userId` → Better Auth `user.id`.

See [`docs/database.md`](database.md) and [`diagrams/database-erd.md`](../diagrams/database-erd.md).

## AI architecture

MVP uses mock services with stable interfaces for future LLM swap-in.

| Service | MVP | Future |
|---------|-----|--------|
| Path generation | Template + tuning engine | LLM with `OnboardingProfile` prompt |
| Submission feedback | Rubric-based mock | LLM with project rubric prompt |

Contracts live in `apps/web/lib/services/` and `apps/web/lib/ai/`.

Input: `OnboardingProfile` → Output: `PersonalizedRoadmap`
Input: `ProjectSubmission` + rubric → Output: `AIFeedback`

## Route strategy

### Public (marketing)
`/`, `/about`, `/how-it-works`, `/career-paths`, `/projects`, `/pricing`, `/contact`

### Auth
`/login`, `/register`, `/api/auth/[...all]`

### Protected (app)
`/app/*` — requires Better Auth session

Layout groups:
- `(marketing)/` — top nav, footer
- `(app)/app/` — sidebar, session provider

## Public proof profile strategy

Proof profiles are the core growth asset.

- Visibility controlled by `user_profile.proofProfileVisibility`
- Public view shows: skills, completed projects, badges, roadmap progress, featured evidence
- Does **not** expose: email, private blockers, internal notes
- Shareable URL (future: `/proof/[username]` or `/p/[id]`)
- Marketing CTA links to sample proof profile

## Package boundary rules

1. `@forgeai/ui` — no business logic, no DB calls, no auth
2. `@forgeai/auth` — identity only; no career domain queries
3. `@forgeai/db` — domain data only; no auth table management
4. `@forgeai/web` — orchestrates packages; thin pages, fat services
5. No file exceeds 350 lines

## Server / client component separation

- **Server Components (default):** Data fetching, session checks, SEO pages
- **Client Components:** Interactive wizard, Zustand stores, form state, sidebar toggle
- Mark with `"use client"` only when needed
