# ForgeAI MVP

## MVP goal

Ship a YC-ready MVP that proves the ForgeAI model: personalized roadmaps, project-based evidence, mock AI feedback, and a shareable proof profile — without over-building billing, real LLM, or production OAuth.

## Phase breakdown

| Phase | Scope | Status |
|-------|-------|--------|
| **1A** | Repo governance, docs, agents, rules, diagrams, monorepo skeleton | Complete |
| **1B** | Next.js, Tailwind, shadcn, shared UI, forge13 theme | Complete |
| **1C** | MySQL Docker, Kysely, Better Auth, env examples, auth route | Complete |
| **2** | Marketing site (7 pages) | Planned |
| **3** | App shell, sidebar, Better Auth login/register UI | Planned |
| **4** | Rich onboarding wizard | Planned |
| **5** | Template + tuning roadmap generation | Planned |
| **6** | Project challenges, submission, mock AI feedback | Planned |
| **7** | Proof profile page | Planned |
| **8** | Mentor dashboard (mock) | Planned |
| **9** | DB persistence, migrations, seed data | Planned |
| **10** | QA, polish, settings, a11y | Planned |
| **11** | Judge review | Planned |
| **12** | GitHub release prep | Planned |

See [`diagrams/mvp-flow.md`](../diagrams/mvp-flow.md).

---

## What is real (MVP)

| Feature | Real implementation |
|---------|---------------------|
| Monorepo structure | pnpm workspaces |
| Auth | Better Auth email/password |
| Sessions | Better Auth session cookies |
| Domain data | Kysely + MySQL (Phase 9) |
| Onboarding capture | Full wizard with all fields |
| Roadmap generation | Template + tuning engine |
| Project submissions | Stored in DB (Phase 9) |
| Proof profile | Rendered from user data |
| UI | shadcn + Tailwind + responsive |

## What is mocked (MVP)

| Feature | Mock approach | Future |
|---------|---------------|--------|
| AI path tuning internals | Rules-based engine | LLM with same contract |
| AI submission feedback | Rubric-based mock service | LLM with project rubric |
| Mentor dashboard data | Static seed / mock | Live DB queries |
| Billing / pricing | UI placeholders only | Stripe or similar |
| OAuth login | Architecture-ready, not wired | Google, GitHub, etc. |
| Proof profile public URL | In-app view | Shareable slug route |

Document mock boundaries in code comments and this file when implementing.

---

## Scope boundaries

### Build
- Proof profile as core asset
- Personalized roadmaps (not cookie-cutter)
- Project challenges as evidence
- Rich onboarding for AI context
- Marketing site with strong positioning

### Do not build (MVP)
- Resume PDF generator as primary feature
- Generic chatbot interface
- Full LMS with video courses
- LinkedIn-style social feed
- Production payment processing

---

## Launch checklist

### Foundation
- [ ] Phase 1A: repo, docs, agents, rules, diagrams
- [ ] Phase 1B: Next.js runs locally
- [ ] Phase 1C: MySQL + Better Auth + Kysely client — **Complete**

### Product
- [ ] Marketing site navigable (7 pages)
- [ ] Login/register works
- [ ] Onboarding captures all fields including free-text blockers
- [ ] Two personas produce different roadmaps
- [ ] Project list, detail, submission, AI feedback mock
- [ ] Proof profile renders skills, projects, badges
- [ ] Mentor dashboard with mock mentees
- [ ] Settings page complete

### Quality
- [ ] No file >350 lines
- [ ] Empty/loading/error states on app pages
- [ ] Responsive mobile layouts
- [ ] Accessibility pass
- [ ] All docs and diagrams current

### Release
- [ ] Judge agent approval
- [ ] GitHub agent release notes
- [ ] Seed data runs cleanly
- [ ] README setup instructions verified

---

## Personalization acceptance test

Before MVP sign-off, verify:

1. Complete onboarding as **Persona A** (help desk → cloud, beginner, blocker: "no cloud experience")
2. Complete onboarding as **Persona B** (bootcamp grad → software engineer, advanced, blocker: "no portfolio")
3. Compare roadmaps — stages, task order, or project picks must **differ visibly**
4. Judge agent must **reject** if roadmaps are identical

---

## Onboarding → persistence timeline

| Phase | Onboarding data storage |
|-------|------------------------|
| 4 | Zustand + localStorage |
| 9 | `onboarding_responses` table + `user_profile` sync |

This is intentional — rich capture starts early; DB persistence follows in Phase 9.
