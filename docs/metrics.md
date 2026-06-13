# ForgeAI Metrics

## Philosophy

Measure what proves career growth — not vanity traffic. Every metric should connect to the proof profile loop: onboarding → roadmap → project → evidence → share → acquire.

See [`diagrams/proof-profile-loop.md`](../diagrams/proof-profile-loop.md).

---

## Activation metrics

First meaningful actions that predict retention.

| Metric | Definition | Target signal |
|--------|------------|---------------|
| Registration rate | Visitors → account created | Marketing effectiveness |
| Onboarding completion | Started wizard → finished all steps | Activation core |
| Time to roadmap | Register → first personalized roadmap view | < 15 min |
| Time to first task | Roadmap view → first task marked in progress | < 24 hr |
| Time to first submission | Register → first project submission | < 7 days |
| Proof profile publish | User sets visibility to public | Strong activation |

### Activation milestone (North Star candidate)

**"First project submitted with AI feedback viewed"** — user has proven they can do the work, not just read about it.

---

## Retention metrics

| Metric | Definition |
|--------|------------|
| D7 / D30 return | User active 7/30 days after registration |
| Weekly task completion | Tasks marked completed per active user per week |
| Roadmap progress velocity | % roadmap completed per week |
| Project completion rate | Submissions that reach "reviewed" status |
| Proof profile updates | User adds new evidence after initial publish |

---

## User growth loops

### Proof profile sharing loop (primary)

```
User completes project
  → AI feedback confirms skill evidence
    → Proof profile updated
      → User shares profile link
        → Recruiter/peer/mentor views
          → New user discovers ForgeAI
            → Registers
```

Track: shares per user, views per profile, conversion from profile view → register.

### Mentor loop

```
Mentor invites mentee
  → Mentee completes onboarding
    → Mentor sees progress dashboard
      → Mentee completes project
        → Proof profile published
          → Mentor refers next cohort
```

Track: mentees per mentor, mentee activation rate, mentor retention.

### Career path discovery loop

```
User lands on /career-paths
  → Explores target role
    → Views sample proof profile
      → Starts onboarding
```

Track: career path page → register conversion by path.

---

## YC-style traction metrics

Metrics investors and accelerators expect:

| Metric | ForgeAI interpretation |
|--------|------------------------|
| Weekly active users | Users who complete a task or view roadmap |
| MoM growth | New registrations + retained actives |
| Activation rate | Onboarding completion / registrations |
| Retention curve | D1, D7, D30 by cohort |
| Engagement depth | Avg tasks + submissions per active user |
| NPS / qualitative | "Did ForgeAI help you prove your skills?" |

### Traction story template

*"X users completed onboarding. Y% published a proof profile. Z project submissions with an average score of N. W profile shares drove V new signups."*

---

## Event naming (planned)

Consistent naming before instrumentation:

```
forgeai.user.registered
forgeai.onboarding.started
forgeai.onboarding.step_completed
forgeai.onboarding.completed
forgeai.roadmap.generated
forgeai.roadmap.task_started
forgeai.roadmap.task_completed
forgeai.project.viewed
forgeai.project.submitted
forgeai.ai_feedback.viewed
forgeai.proof_profile.published
forgeai.proof_profile.shared
forgeai.mentor.dashboard_viewed
```

Properties: `careerPath`, `skillLevel`, `weeklyHours` (never email or blockers in analytics).

---

## Non-goals for metrics

- Resume downloads (not our product)
- Chat messages sent (not a chatbot)
- Course video watch time (not an LMS)
- Profile views on a social feed (not LinkedIn)
