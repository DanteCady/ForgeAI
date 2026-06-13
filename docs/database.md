# ForgeAI Database

## Design principle

**Better Auth owns identity. ForgeAI owns career and product data.**

This separation keeps auth concerns isolated and allows career schema to evolve independently. Domain tables always reference Better Auth `user.id` — never duplicate identity.

See [`diagrams/database-erd.md`](../diagrams/database-erd.md).

---

## Better Auth table ownership

Managed by Better Auth CLI (`npx auth migrate`). **Do not** hand-write migrations for these tables.

| Table | Purpose |
|-------|---------|
| `user` | Identity: id, name, email, emailVerified, image, createdAt |
| `session` | Active sessions |
| `account` | OAuth/credential provider links |
| `verification` | Email verification tokens |

References:
- [Better Auth database docs](https://www.better-auth.com/docs/concepts/database)
- [MySQL adapter](https://www.better-auth.com/docs/adapters/mysql)

### What does NOT go on Better Auth user

Career and product fields belong in ForgeAI domain tables:

- `currentRole`, `targetRole`
- `salaryGoal`, `weeklyHours`
- `learningStyle`, `currentSkillLevel`
- `proofProfileVisibility`
- Roadmap, project, badge data

---

## ForgeAI domain table ownership

Managed by Kysely SQL migrations in `packages/db/migrations/`.

### user_profile

Bridge between auth identity and career data.

| Column | Type | Notes |
|--------|------|-------|
| `id` | string (cuid/uuid) | PK |
| `userId` | string | FK → Better Auth `user.id`, unique |
| `currentRole` | string | e.g. "Help Desk Technician" |
| `targetRole` | string | e.g. "Cloud Engineer" |
| `salaryGoal` | int | Target salary |
| `weeklyHours` | int | Study hours per week |
| `learningStyle` | string | hands-on, reading, video, mixed |
| `currentSkillLevel` | string | beginner, intermediate, advanced |
| `proofProfileVisibility` | string | public, private, unlisted |
| `createdAt` | datetime | |
| `updatedAt` | datetime | |

### onboarding_responses (Phase 9)

Stores full wizard payload for AI context and audit.

| Column | Type | Notes |
|--------|------|-------|
| `id` | string | PK |
| `userId` | string | FK → user.id |
| `payload` | json | Full `OnboardingProfile` |
| `completedAt` | datetime | |
| `createdAt` | datetime | |

### career_path

| Column | Type | Notes |
|--------|------|-------|
| `id` | string | PK |
| `name` | string | e.g. "IT Support to Cloud Engineer" |
| `description` | text | |
| `targetRoles` | json | Array of role titles |
| `difficulty` | string | |
| `estimatedMonths` | int | |

### skill / user_skill

Skills catalog and per-user levels.

### roadmap / roadmap_stage / roadmap_task

Personalized path per user. Generated via template + tuning from onboarding.

| roadmap_task fields | Notes |
|---------------------|-------|
| `status` | not_started, in_progress, completed |
| `estimatedHours` | int |
| `skillArea` | string |
| `stageId` | FK → roadmap_stage |

### project_challenge / project_requirement / project_submission

Proof-of-skill challenges and user submissions with score and feedback JSON.

### badge / user_badge

Verified skill badges awarded on milestone completion.

### milestone

User achievements (roadmap stage complete, project passed, etc.).

### mentor_mentee

Mentor-mentee relationships with status.

---

## Relationships

```
user (Better Auth)
  └── user_profile (1:1)
  └── onboarding_responses (1:n)
  └── roadmap (1:n)
        └── roadmap_stage (1:n)
              └── roadmap_task (1:n)
  └── project_submission (1:n)
  └── user_skill (1:n)
  └── user_badge (1:n)
  └── milestone (1:n)
  └── mentor_mentee (mentor or mentee)

career_path
  └── roadmap (1:n)
  └── project_challenge (1:n)
```

---

## Migration strategy

| Phase | Action |
|-------|--------|
| 1C | Kysely client + empty migration scaffold |
| 1C | Better Auth `npx auth migrate` for auth tables |
| 9 | Domain migrations for all tables above |
| 9 | Seed script with demo personas |

### Tools

- **Kysely** — typed query builder
- **kysely-ctl** — domain migration runner
- **Better Auth CLI** — auth table migrations

### Commands (planned)

```bash
npx auth migrate                    # Auth tables
pnpm --filter @forgeai/db migrate   # Domain tables
pnpm --filter @forgeai/db seed      # Demo data
```

---

## Seed strategy

Seed data must support local development and **personalization demos**:

- 2+ demo users (learner + mentor) via Better Auth
- Matching `user_profile` rows
- 9 career paths
- ~20 skills
- 8 project challenges with requirements
- Badges and sample awards
- Mentor-mentee link
- **Two learner personas with different roadmaps** (proves anti-cookie-cutter)

Seed lives in `packages/db/src/seed.ts`. No secrets in seed files.

---

## Indexes (planned)

- `user_profile.userId` (unique)
- `roadmap.userId`
- `roadmap_stage.roadmapId`
- `roadmap_task.stageId`
- `project_submission.userId`
- `project_submission.projectChallengeId`
- `mentor_mentee.mentorId`, `mentor_mentee.menteeId`
