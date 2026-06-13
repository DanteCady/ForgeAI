# Phase 1A Release Notes

**Version:** `0.1.0-phase-1a`  
**Date:** 2026-06-13  
**Remote:** [github.com/DanteCady/ForgeAI](https://github.com/DanteCady/ForgeAI)

## Summary

Initial repository foundation for ForgeAI — proof-of-skill and career roadmap platform. No application features, auth, or database migrations in this release.

## Included

### Monorepo skeleton
- pnpm workspace with `@forgeai/web`, `@forgeai/ui`, `@forgeai/db`, `@forgeai/auth`, `@forgeai/config`
- Root `package.json`, `pnpm-workspace.yaml`, `.gitignore`

### Governance
- 15 Cursor agents (`.cursor/agents/`)
- 8 Cursor rules (`.cursor/rules/`)
- Judge-before-GitHub workflow enforced

### Documentation
- Root `README.md`
- `docs/product.md`, `architecture.md`, `database.md`, `agents.md`, `mvp.md`, `metrics.md`, `security.md`

### Diagrams
- system-architecture, user-journey, database-erd, agent-workflow, mvp-flow, proof-profile-loop

## Architectural decisions
- **Better Auth** owns identity tables
- **ForgeAI** owns `user_profile` and domain tables (Kysely + MySQL)
- Career fields do not live on Better Auth user table

## Not included (by design)
- Next.js app runtime (Phase 1B)
- MySQL Docker, Kysely client, Better Auth wiring (Phase 1C)
- Marketing pages, onboarding, roadmaps, projects

## Next phase
**Phase 1B** — Next.js, Tailwind, shadcn/ui, forge13-inspired theme tokens

## Judge sign-off
Phase 1A acceptance criteria verified before initial commit (see `.cursor/agents/judge.md`).
