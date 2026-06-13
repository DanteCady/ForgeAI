# Phase 1C Release Notes

**Version:** `0.1.0-phase-1c`  
**Branch:** `feature/phase-1c-db-auth`  
**Date:** 2026-06-13

## Summary

MySQL Docker, shared connection pool, Kysely domain layer, Better Auth server config, and `/api/auth/[...all]` route. First domain migration: `user_profile` (career fields separate from auth user).

## Included

### Infrastructure
- `docker-compose.yml` — MySQL 8.4 on port 3306
- `.env.example` — `DATABASE_URL`, `BETTER_AUTH_*`, `NEXT_PUBLIC_APP_URL`

### @forgeai/db
- Shared `getMysqlPool()` for Better Auth + Kysely
- Typed `Database` interface with `user_profile`
- Migration `001_user_profile` with FK → Better Auth `user.id`
- `pnpm db:migrate` script

### @forgeai/auth
- `getAuth()` lazy Better Auth instance (MySQL pool)
- `getSession()` / `requireSession()` for Server Components
- `authClient` for Phase 3 login UI
- `pnpm auth:migrate` via `better-auth/db` getMigrations

### @forgeai/web
- `app/api/auth/[...all]/route.ts` — Better Auth handler
- Returns 503 when `DATABASE_URL` not configured (build-safe)

## Migration order

```bash
pnpm db:up
pnpm auth:migrate   # user, session, account, verification
pnpm db:migrate     # user_profile
```

## Architectural decision

Career fields (`current_role`, `target_role`, etc.) live in **`user_profile`**, not on Better Auth `user`.

## Not included (by design)

- Login/register UI (Phase 3)
- Full domain schema seed (Phase 9)
- Route protection middleware (Phase 3)

## Next phase

**Phase 2** — Marketing site (7 pages)

## Judge sign-off

Phase 1C acceptance criteria verified before commit.
