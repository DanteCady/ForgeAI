# Proof Profile Loop

ForgeAI primary growth loop — from onboarding to acquisition.

```mermaid
flowchart LR
  onboarding[Onboarding<br/>Rich profile capture]
  roadmap[Personalized Roadmap<br/>Template plus tuning]
  challenge[Project Challenge<br/>Real-world scenario]
  submission[Submission<br/>User deliverable]
  aiFeedback[AI Feedback<br/>Score strengths gaps]
  proofProfile[Proof Profile<br/>Public evidence]
  sharing[Sharing<br/>Link to recruiters peers]
  acquisition[New User<br/>Discovers ForgeAI]

  onboarding --> roadmap
  roadmap --> challenge
  challenge --> submission
  submission --> aiFeedback
  aiFeedback --> proofProfile
  proofProfile --> sharing
  sharing --> acquisition
  acquisition --> onboarding
```

## Loop stages

| Stage | Product asset | User value |
|-------|---------------|------------|
| Onboarding | `OnboardingProfile` | AI gets full context |
| Roadmap | Personalized path | Know what to do next |
| Challenge | Project brief | Prove skill in context |
| Submission | Deliverable | Tangible work product |
| AI feedback | Rubric score | Know strengths and gaps |
| Proof profile | Public page | Shareable credibility |
| Sharing | Profile URL | Opens doors |
| Acquisition | New signup | Community growth |

## Product framing

- **Proof profile** = core asset (what you share)
- **Roadmap** = the path (how you get there)
- **Projects** = the evidence (what you built)
- **AI** = personalization + feedback (how it's tailored)

## Anti-pattern

A loop that ends at a resume download is **not** ForgeAI. The loop must produce **verifiable project evidence** on the proof profile.

See [`docs/metrics.md`](../docs/metrics.md) for loop metrics.
