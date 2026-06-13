# User Journey

End-to-end ForgeAI user flow from discovery to proof.

```mermaid
flowchart LR
  discover[Discover ForgeAI]
  register[Register Account]
  onboard[Complete Onboarding]
  path[Get Personalized Roadmap]
  tasks[Complete Roadmap Tasks]
  project[Take Project Challenge]
  submit[Submit Work]
  feedback[Receive AI Feedback]
  proof[Build Proof Profile]
  share[Share Profile]
  grow[Career Growth]

  discover --> register
  register --> onboard
  onboard --> path
  path --> tasks
  tasks --> project
  project --> submit
  submit --> feedback
  feedback --> proof
  proof --> share
  share --> grow
  grow --> tasks
```

## Journey stages

| Stage | Route | Outcome |
|-------|-------|---------|
| Discover | `/`, `/career-paths` | Understand value prop |
| Register | `/register` | Better Auth account |
| Onboard | `/app/onboarding` | Rich `OnboardingProfile` |
| Roadmap | `/app/roadmap` | Personalized path |
| Execute | `/app/dashboard`, `/app/projects` | Progress + evidence |
| Prove | `/app/proof-profile` | Shareable skill proof |
| Share | Public proof URL | Credibility + referrals |

## Personalization touchpoints

- **Onboarding** captures blockers, skills, goals, learning style
- **Path generation** applies template + tuning (not cookie-cutter)
- **AI feedback** tailors strengths/gaps to submission content
- **Proof profile** highlights best project evidence

See [`docs/product.md`](../docs/product.md).
