# ForgeAI Cursor Agents

ForgeAI uses 15 specialized agents in [`.cursor/agents/`](../.cursor/agents/). Each agent is a markdown file with: Name, Role, Responsibilities, Inputs, Outputs, Ownership areas, Review checklist, Anti-patterns, and Handoff notes.

## Agent list

| # | Agent | File | Primary ownership |
|---|-------|------|-------------------|
| 1 | Architecture | [`architecture.md`](../.cursor/agents/architecture.md) | Monorepo structure, package boundaries, technical decisions |
| 2 | Auth | [`auth.md`](../.cursor/agents/auth.md) | Better Auth, sessions, route protection |
| 3 | UI/UX | [`ui-ux.md`](../.cursor/agents/ui-ux.md) | shadcn, Tailwind, responsive, a11y, design tokens |
| 4 | Onboarding | [`onboarding.md`](../.cursor/agents/onboarding.md) | Rich wizard, `OnboardingProfile`, activation |
| 5 | Roadmap | [`roadmap.md`](../.cursor/agents/roadmap.md) | Templates, tuning, anti-cookie-cutter paths |
| 6 | Projects | [`projects.md`](../.cursor/agents/projects.md) | Challenges, submissions, proof evidence |
| 7 | AI | [`ai.md`](../.cursor/agents/ai.md) | Mock feedback, LLM contracts, rubrics |
| 8 | Database | [`database.md`](../.cursor/agents/database.md) | Kysely, migrations, seed, `user_profile` |
| 9 | Marketing | [`marketing.md`](../.cursor/agents/marketing.md) | Copy, SEO, landing pages, CTAs |
| 10 | GitHub | [`github.md`](../.cursor/agents/github.md) | Commits, releases, PRs — **after judge** |
| 11 | Judge | [`judge.md`](../.cursor/agents/judge.md) | Final phase reviewer, gatekeeper |
| 12 | QA | [`qa.md`](../.cursor/agents/qa.md) | Manual testing, a11y, edge cases |
| 13 | Docs | [`docs.md`](../.cursor/agents/docs.md) | README, docs/, diagrams/ |
| 14 | Security | [`security.md`](../.cursor/agents/security.md) | Env vars, privacy, AI data safety |
| 15 | Analytics | [`analytics.md`](../.cursor/agents/analytics.md) | Metrics, funnels, growth loops |

## How to use agents

1. **Starting a phase** — Read the relevant agent(s) for ownership areas.
2. **During implementation** — Follow agent checklists and anti-patterns.
3. **Ending a phase** — Run **judge agent** checklist.
4. **After judge approval** — Run **github agent** for commits/releases.

Do not skip the judge agent. Do not run github agent before judge approval.

**Remote repository:** [github.com/DanteCady/ForgeAI](https://github.com/DanteCady/ForgeAI) — use the github agent after each judge-approved phase to commit and push.

## Handoff flow

See [`diagrams/agent-workflow.md`](../diagrams/agent-workflow.md).

```
┌─────────────────┐
│ Feature agents  │  architecture, auth, ui-ux, onboarding,
│ (parallel work) │  roadmap, projects, ai, database, etc.
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Judge agent    │  Review phase deliverables
│  (required)     │  Pass / Fail + fix list
└────────┬────────┘
         │ pass
         ▼
┌─────────────────┐
│  GitHub agent   │  Commits, release notes, PRs
│  (after judge)  │
└─────────────────┘
```

## Judge-before-GitHub rule

| Agent | When it runs |
|-------|--------------|
| Judge | **Every major phase** — before any git/release work |
| GitHub | **Only after** explicit judge approval |

Judge validates:
- Architecture and package boundaries
- UX polish and required UI states
- 350-line file limit
- Documentation completeness
- Product alignment (proof-of-skill, not resume builder)
- MVP scope (mock vs real)
- Security assumptions
- **Personalization behavior — rejects cookie-cutter roadmaps**

## Ownership boundaries

| Concern | Owner | Not owner |
|---------|-------|-----------|
| Auth tables | Auth agent (Better Auth CLI) | Database agent |
| user_profile + domain | Database agent | Auth agent |
| Path templates + tuning | Roadmap agent | AI agent (future LLM only) |
| Onboarding UI + data | Onboarding agent | Roadmap agent (generation logic) |
| Mock AI feedback | AI agent | Projects agent (challenge structure) |
| Marketing copy | Marketing agent | Docs agent (structure only) |

When ownership overlaps, document handoff in both agents' Handoff notes sections.

## Phase 1A agent usage

For Phase 1A (current), primary agents:
- **Architecture** — monorepo skeleton
- **Docs** — README, docs/, diagrams/
- **Judge** — verify all deliverables exist and are detailed

No feature agents run until Phase 1B+.
