# @forgeai/auth

Better Auth integration for ForgeAI identity and sessions.

## Scope

- Email/password (OAuth-ready architecture)
- Session management via `/api/auth/*`
- Server helpers: `getSession()`, `requireSession()`

## Out of scope

Career profile fields live in `user_profile` (`@forgeai/db`), **not** on the Better Auth user table.

## References

- [Better Auth docs](https://www.better-auth.com/docs)
- [MySQL adapter](https://www.better-auth.com/docs/adapters/mysql)
- [Database migrations](https://www.better-auth.com/docs/concepts/database)

## Migrate auth tables

```bash
pnpm auth:migrate
```
