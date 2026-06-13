# MVP Phase Flow

ForgeAI implementation phases from foundation to release.

```mermaid
flowchart TD
  p1a[Phase 1A<br/>Repo governance docs agents rules]
  p1b[Phase 1B<br/>Next.js Tailwind shadcn theme]
  p1c[Phase 1C<br/>MySQL Kysely Better Auth]
  p2[Phase 2<br/>Marketing site]
  p3[Phase 3<br/>App shell auth UI]
  p4[Phase 4<br/>Onboarding]
  p5[Phase 5<br/>Personalized roadmap]
  p6[Phase 6<br/>Project challenges]
  p7[Phase 7<br/>Proof profile]
  p8[Phase 8<br/>Mentor area]
  p9[Phase 9<br/>DB persistence seed]
  p10[Phase 10<br/>QA polish]
  p11[Phase 11<br/>Judge review]
  p12[Phase 12<br/>GitHub release]

  p1a --> p1b --> p1c --> p2 --> p3 --> p4 --> p5
  p5 --> p6 --> p7 --> p8 --> p9 --> p10 --> p11 --> p12
```

## Phase groups

| Group | Phases | Focus |
|-------|--------|-------|
| Foundation | 1A, 1B, 1C | Repo, UI stack, data/auth stack |
| Public | 2 | Marketing |
| App core | 3, 4, 5 | Shell, onboarding, roadmap |
| Evidence | 6, 7 | Projects, proof profile |
| Support | 8, 9 | Mentor, persistence |
| Ship | 10, 11, 12 | QA, judge, release |

## Current phase

**Phase 1A** — Repository governance only. No app features, auth, migrations, or marketing pages.

See [`docs/mvp.md`](../docs/mvp.md).
