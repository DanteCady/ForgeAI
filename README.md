# ForgeAI

**Build your path. Prove your skills. Grow your career.**

ForgeAI is an AI-powered proof-of-skill and career roadmap platform for nontraditional tech workers. It helps users choose a target technical career path, follow a personalized roadmap, complete real-world project challenges, and turn that work into a public proof-of-skill profile.

**Repository:** [github.com/DanteCady/ForgeAI](https://github.com/DanteCady/ForgeAI)

> *People should not only say they are qualified. They should be able to prove it.*

---

## Problem statement

Nontraditional tech workers — help desk staff, bootcamp grads, career switchers, Year Up alumni — often know *where* they want to go but not *how* to get there. Resumes list employers; they don't prove capability. Courses teach theory; they don't produce shareable evidence. ForgeAI closes that gap with a personalized path, project-based proof, and AI-guided feedback.

## Target users

- Help desk workers moving into sysadmin, cloud, or security roles
- Bootcamp graduates and career switchers
- Year Up alumni and similar programs
- Cloud, cybersecurity, and software learners
- Mentors tracking mentee progress
- Anyone moving from entry-level IT toward $80K–$150K+ technical roles

## Core product model

| Layer | Role |
|-------|------|
| **Proof profile** | Core asset — public evidence of skills |
| **Roadmap** | The path — personalized stages and tasks |
| **Projects** | The evidence — real-world challenges |
| **AI** | Personalization and feedback layer |

ForgeAI is **not** a resume builder, LMS, chatbot, or LinkedIn clone.

---

## Tech stack (planned)

| Layer | Choice |
|-------|--------|
| Framework | Next.js (App Router) |
| Language | TypeScript (strict) |
| UI | shadcn/ui, Tailwind CSS, Lucide icons |
| State | Zustand (onboarding wizard) |
| Package manager | pnpm (monorepo) |
| Database | MySQL |
| Query layer | Kysely |
| Auth | Better Auth |
| Theme | forge13-inspired (ember orange, dark-first) |

---

## Monorepo structure

```
forgeAI/
├── apps/web/              @forgeai/web — Next.js application
├── packages/
│   ├── ui/                @forgeai/ui — shadcn components, design tokens
│   ├── db/                @forgeai/db — Kysely, domain schema, migrations, seed
│   ├── auth/              @forgeai/auth — Better Auth config
│   └── config/            @forgeai/config — shared TS configs
├── docs/                  Product, architecture, MVP, security docs
├── diagrams/              Mermaid architecture diagrams
└── .cursor/
    ├── agents/            15 specialized Cursor agents
    └── rules/             8 ForgeAI Cursor rules
```

---

## Local setup

**Requires Node 20+** (`.node-version` at repo root). Tailwind v4 native bindings need a current Node LTS.

```bash
pnpm install
pnpm db:up           # MySQL via Docker (Phase 1C+)
cp .env.example .env # then edit BETTER_AUTH_SECRET
pnpm auth:migrate    # Better Auth tables
pnpm db:migrate      # ForgeAI domain tables (user_profile)
pnpm dev             # http://localhost:3000
```

| Phase | Setup milestone |
|-------|-----------------|
| **1A** | Repo structure, docs, agents, rules |
| **1B** | Next.js + `@forgeai/ui` + forge13 theme — **pnpm dev works** |
| **1C** | MySQL Docker, Kysely, Better Auth, env examples |
| **2+** | Marketing site, app features |

---

## Planned environment variables

```bash
# Database (Phase 1C+)
DATABASE_URL=mysql://forgeai:forgeai@localhost:3306/forgeai

# Better Auth (Phase 1C+)
BETTER_AUTH_SECRET=generate-a-random-secret
BETTER_AUTH_URL=http://localhost:3000

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Future
# OPENAI_API_KEY=
# OAUTH_*=
```

See [`docs/security.md`](docs/security.md). Never commit `.env` files.

---

## Database and auth strategy

- **Better Auth** owns identity: `user`, `session`, `account`, `verification`.
- **ForgeAI** owns career data: `user_profile` + domain tables (roadmaps, projects, badges, etc.).
- Domain tables reference Better Auth `user.id` via `userId` FKs.
- Career fields (`currentRole`, `targetRole`, etc.) live in `user_profile`, **not** on the auth user table.

See [`docs/architecture.md`](docs/architecture.md) and [`docs/database.md`](docs/database.md).

---

## Agent workflow

ForgeAI uses 15 specialized Cursor agents in [`.cursor/agents/`](.cursor/agents/). See [`docs/agents.md`](docs/agents.md).

**Critical rule:** The **judge agent** reviews every major phase. The **github agent** runs **only after judge approval**.

```
Phase work → Judge review → (fix if needed) → GitHub agent → next phase
```

---

## Phase plan

| Phase | Scope |
|-------|-------|
| **1A** | Repo governance, docs, agents, rules, diagrams, monorepo skeleton |
| **1B** | Next.js, Tailwind, shadcn, shared UI, forge13 theme tokens |
| **1C** | MySQL Docker, Kysely package, Better Auth package, env examples |
| **2** | Marketing site |
| **3** | App shell and auth UI |
| **4** | Onboarding (rich data capture) |
| **5** | Personalized roadmap generation (template + tuning) |
| **6** | Project challenges |
| **7** | Proof profile |
| **8** | Mentor area |
| **9** | Database persistence and seed data |
| **10** | QA and polish |
| **11** | Judge review |
| **12** | GitHub release prep |

Details: [`docs/mvp.md`](docs/mvp.md)

---

## Contribution rules

1. Follow Cursor rules in [`.cursor/rules/`](.cursor/rules/).
2. No source file may exceed **350 lines**.
3. Use conventional commits (`feat:`, `fix:`, `docs:`, etc.).
4. Update docs and diagrams when changing architecture or features.
5. Run judge agent checklist before requesting github agent work.
6. Do not expand scope into resume builder / LMS / chatbot territory.

---

## Documentation index

| Doc | Purpose |
|-----|---------|
| [`docs/product.md`](docs/product.md) | Vision, personas, journey, non-goals |
| [`docs/architecture.md`](docs/architecture.md) | System design, package boundaries |
| [`docs/database.md`](docs/database.md) | Schema ownership, tables, migrations |
| [`docs/agents.md`](docs/agents.md) | Agent list and handoff flow |
| [`docs/mvp.md`](docs/mvp.md) | MVP scope, mocks, launch checklist |
| [`docs/metrics.md`](docs/metrics.md) | Activation, retention, growth loops |
| [`docs/security.md`](docs/security.md) | Env vars, privacy, AI data safety |

## Diagrams

| Diagram | Purpose |
|---------|---------|
| [`diagrams/system-architecture.md`](diagrams/system-architecture.md) | System overview |
| [`diagrams/user-journey.md`](diagrams/user-journey.md) | User flow |
| [`diagrams/database-erd.md`](diagrams/database-erd.md) | Data model |
| [`diagrams/agent-workflow.md`](diagrams/agent-workflow.md) | Agent handoffs |
| [`diagrams/mvp-flow.md`](diagrams/mvp-flow.md) | MVP phase flow |
| [`diagrams/proof-profile-loop.md`](diagrams/proof-profile-loop.md) | Growth loop |

---

## License

Private — ForgeAI MVP. License TBD.
