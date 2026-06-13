# Phase 1B Release Notes

**Version:** `0.1.0-phase-1b`  
**Branch:** `feature/phase-1b-nextjs-ui`  
**Date:** 2026-06-13

## Summary

Next.js application with shared UI package, Tailwind CSS v4, shadcn/ui primitives, and forge13-inspired ForgeAI theme tokens. Placeholder home page only — no marketing sections or app routes yet.

## Included

### @forgeai/web
- Next.js 15 App Router with Turbopack dev
- Root layout: Inter + Syne fonts, dark mode default
- Placeholder home page validating theme and shared components
- `transpilePackages: ["@forgeai/ui"]`

### @forgeai/ui
- Tailwind v4 + shadcn `base-nova` style
- Design tokens: ember `#c45c26`, steel accents, dark/light scaffold
- Components: `Button`, `Card`, `cn()` utility
- Brand utilities: `bg-forge-grid`, `ember-accent`, `portal-app` shell tokens

### Tooling
- `.node-version` — Node 20 (required for Tailwind v4 native bindings)
- `pnpm-lock.yaml` committed
- Production build verified: `pnpm --filter @forgeai/web build`

## Not included (by design)
- Marketing pages (Phase 2)
- Auth, database, Docker (Phase 1C)
- Onboarding, roadmap, projects

## Next phase
**Phase 1C** — MySQL Docker, Kysely client, Better Auth package, `.env.example`

## Judge sign-off
Phase 1B acceptance criteria verified before commit.
