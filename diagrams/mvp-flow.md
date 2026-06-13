# MVP Phase Flow

ForgeAI implementation phases from foundation to release.

```mermaid
flowchart TD
  p1a[Phase 1A<br/>Repo governance]
  p1b[Phase 1B<br/>Next.js UI stack]
  p1c[Phase 1C<br/>DB auth scaffold]
  p2[Phase 2<br/>Marketing UI]
  p3[Phase 3<br/>App shell mock session]
  p4[Phase 4<br/>Onboarding]
  p5[Phase 5<br/>Roadmap]
  p6[Phase 6<br/>Projects]
  p7[Phase 7<br/>Proof profile]
  p8[Phase 8<br/>Mentor]
  p3b[Phase 3B<br/>Auth integration deferred]
  p9[Phase 9<br/>DB seed]
  p10[Phase 10<br/>QA polish]
  p11[Phase 11<br/>Judge]
  p12[Phase 12<br/>GitHub release]

  p1a --> p1b --> p1c --> p2 --> p3 --> p4 --> p5
  p5 --> p6 --> p7 --> p8 --> p9 --> p10 --> p11 --> p12
  p3b -.->|after UI stable| p3
  p3b -.->|before persistence| p9
```

## Phase groups

| Group | Phases | Focus |
|-------|--------|-------|
| Foundation | 1A, 1B, 1C | Repo, UI stack, data/auth **scaffold** |
| Public UI | **2** | Marketing site — **active branch** |
| App UI | 3–8 | Shell, onboarding, roadmap, projects, proof, mentor — **mock session** |
| Auth wiring | **3B** | Better Auth login, sessions, route guards — **deferred** |
| Persistence | 9 | Migrations, seed |
| Ship | 10, 11, 12 | QA, judge, release |

## Current phase

**Phase 2** — Marketing site UI on branch `feature/phase-2-marketing-ui`. Auth product integration deferred.

See [`docs/mvp.md`](../docs/mvp.md).
