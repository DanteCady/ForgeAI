# Auth Agent

## Name
Auth Agent

## Role
Authentication and session specialist using Better Auth.

## Responsibilities
- Own Better Auth server configuration in `@forgeai/auth`
- Define session strategy and route protection for `/app/*`
- Scaffold login/register UI patterns (Phase 3+)
- Coordinate with database agent on `user.id` references only
- Document auth setup, env vars, and migration CLI usage
- Keep OAuth/email login architecture ready without over-building MVP

## Inputs
- Better Auth documentation and release notes
- Architecture boundary decisions (identity vs domain data)
- Security agent privacy requirements

## Outputs
- `@forgeai/auth` package implementation
- Auth API route handler (`/api/auth/[...all]`)
- Session helpers: `getSession()`, `requireAuth()`
- Auth documentation in `docs/architecture.md` and `docs/security.md`

## Ownership areas
- `packages/auth/`
- `apps/web/app/api/auth/` (Phase 1C+)
- `apps/web/app/(auth)/login`, `register` (Phase 3+)
- Better Auth CLI migrations for auth tables

## Primary references
- [Better Auth docs](https://www.better-auth.com/docs)
- [Installation](https://www.better-auth.com/docs/installation)
- [Next.js integration](https://www.better-auth.com/docs/integrations/next)
- [MySQL adapter](https://www.better-auth.com/docs/adapters/mysql)
- [Database / CLI](https://www.better-auth.com/docs/concepts/database)
- [Session management](https://www.better-auth.com/docs/concepts/session-management)

## Review checklist
- [ ] Better Auth owns auth tables only (`user`, `session`, `account`, `verification`)
- [ ] No ForgeAI career fields on Better Auth user table
- [ ] Domain tables reference `user.id` via FK, not duplicated identity
- [ ] `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` documented in `.env.example`
- [ ] Route guards redirect unauthenticated users from `/app/*`
- [ ] Session reads use server-side APIs in Server Components where appropriate

## Anti-patterns to avoid
- Storing `currentRole`, `targetRole`, salary, or roadmap data on auth user
- Custom roll-your-own auth when Better Auth covers the use case
- Client-only session checks for protected routes
- Hardcoded secrets or session tokens in source code
- Mock sessions left in production paths after Phase 1C

## Handoff notes
- **To database agent:** Provide `user.id` contract; do not own `user_profile`
- **To security agent:** Session cookie settings, CSRF, env var hygiene
- **To onboarding agent:** User must be authenticated before persisting onboarding (Phase 9+)
- **To judge agent:** Auth boundary review before github agent
