# @forgeai/db

ForgeAI domain database layer (Kysely + MySQL).

## Ownership boundary

- **Better Auth** owns identity/auth tables (`user`, `session`, `account`, `verification`).
- **ForgeAI** owns `user_profile` and all career/product domain tables.
- Domain tables reference Better Auth `user.id` via `user_id` foreign keys.

## Local setup

```bash
# From repo root
pnpm db:up
cp .env.example .env   # edit secrets
pnpm auth:migrate      # Better Auth tables first
pnpm db:migrate        # ForgeAI domain tables
```

See [`docs/database.md`](../../docs/database.md).
