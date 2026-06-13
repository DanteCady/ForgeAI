# Database Agent

## Name
Database Agent

## Role
Kysely, MySQL, migrations, seed data, and domain schema owner.

## Responsibilities
- Own Kysely client and typed `Database` interface in `@forgeai/db`
- Keep Better Auth tables separate from ForgeAI domain tables
- Own `user_profile` and all career/product tables
- Write SQL migrations via kysely-ctl (Phase 1C+ migrations, Phase 9 seed)
- Define indexes, relationships, and data consistency rules
- Coordinate with auth agent on `user.id` FK strategy only

## Inputs
- Architecture boundary decisions
- Domain requirements from roadmap, projects, onboarding agents
- Better Auth schema (managed separately via `npx auth migrate`)

## Outputs
- `packages/db/src/schema/`
- `packages/db/migrations/`
- `packages/db/src/seed.ts`
- `docs/database.md` updates

## Ownership areas
- `packages/db/`
- `docker-compose.yml` (MySQL, Phase 1C)
- Domain tables only — **not** Better Auth auth tables

## Table ownership

| Owner | Tables |
|-------|--------|
| Better Auth | `user`, `session`, `account`, `verification` (+ plugin tables) |
| ForgeAI | `user_profile`, `career_path`, `skill`, `user_skill`, `roadmap`, `roadmap_stage`, `roadmap_task`, `project_challenge`, `project_requirement`, `project_submission`, `badge`, `user_badge`, `milestone`, `mentor_mentee`, `onboarding_responses` |

## user_profile fields
- `id`, `userId` (FK → Better Auth user.id)
- `currentRole`, `targetRole`, `salaryGoal`, `weeklyHours`, `learningStyle`, `currentSkillLevel`
- `proofProfileVisibility`
- `createdAt`, `updatedAt`

## Review checklist
- [ ] No career fields on Better Auth user table
- [ ] All domain tables reference `userId` → Better Auth `user.id`
- [ ] Migrations are idempotent and versioned
- [ ] Seed data supports 2+ personas with different roadmaps
- [ ] No secrets in migration or seed files
- [ ] Kysely types match SQL schema

## Anti-patterns to avoid
- Using Prisma (stack decision: Kysely only)
- Mixing auth and domain migrations in one unmanaged script
- Storing onboarding blockers only in client localStorage permanently
- Missing seed data for local development
- Circular FK dependencies between domain tables

## Handoff notes
- **To auth agent:** `user.id` is the identity key; auth agent runs `npx auth migrate`
- **To onboarding agent:** `onboarding_responses` table in Phase 9
- **To architecture agent:** Package export surface for `@forgeai/db`
- **To judge agent:** Schema matches docs/database.md
