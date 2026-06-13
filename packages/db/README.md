# @forgeai/db

ForgeAI domain database layer (Kysely + MySQL).

## Ownership boundary

- **Better Auth** owns identity/auth tables (`user`, `session`, `account`, etc.).
- **ForgeAI** owns `user_profile` and all career/product domain tables.
- Domain tables reference Better Auth `user.id` via `userId` foreign keys.

See [`docs/database.md`](../../docs/database.md) for the full data model.
