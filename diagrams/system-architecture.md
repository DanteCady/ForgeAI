# System Architecture

ForgeAI monorepo system overview.

```mermaid
flowchart TB
  subgraph client [Client]
    browser[Browser]
  end

  subgraph apps [apps/web]
    marketing[Marketing Routes]
    appRoutes[App Routes]
    apiRoutes[API Routes]
  end

  subgraph packages [Shared Packages]
    ui["@forgeai/ui"]
    auth["@forgeai/auth"]
    db["@forgeai/db"]
    config["@forgeai/config"]
  end

  subgraph data [Data Layer]
    mysql[(MySQL)]
    authTables[Auth Tables]
    domainTables[Domain Tables]
  end

  browser --> marketing
  browser --> appRoutes
  browser --> apiRoutes

  marketing --> ui
  appRoutes --> ui
  appRoutes --> auth
  appRoutes --> db
  apiRoutes --> auth

  auth --> db
  ui --> config
  db --> config
  auth --> config

  db --> mysql
  auth --> mysql
  mysql --> authTables
  mysql --> domainTables
```

## Package responsibilities

| Package | Role |
|---------|------|
| `@forgeai/web` | Next.js pages, server actions, Zustand stores |
| `@forgeai/ui` | shadcn components, design tokens |
| `@forgeai/auth` | Better Auth config, session helpers |
| `@forgeai/db` | Kysely client, domain schema, migrations, seed |
| `@forgeai/config` | Shared TypeScript configs |

## Data ownership

- **Better Auth** → auth tables (`user`, `session`, `account`, `verification`)
- **ForgeAI** → domain tables (`user_profile`, roadmaps, projects, badges, etc.)

See [`docs/architecture.md`](../docs/architecture.md).
