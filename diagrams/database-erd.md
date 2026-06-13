# Database ERD

ForgeAI data model — Better Auth identity separate from ForgeAI domain.

```mermaid
erDiagram
  USER ||--o| USER_PROFILE : has
  USER ||--o{ ONBOARDING_RESPONSES : submits
  USER ||--o{ ROADMAP : owns
  USER ||--o{ PROJECT_SUBMISSION : submits
  USER ||--o{ USER_SKILL : has
  USER ||--o{ USER_BADGE : earns
  USER ||--o{ MILESTONE : achieves
  USER ||--o{ MENTOR_MENTEE : mentor
  USER ||--o{ MENTOR_MENTEE : mentee

  CAREER_PATH ||--o{ ROADMAP : defines
  CAREER_PATH ||--o{ PROJECT_CHALLENGE : offers

  ROADMAP ||--o{ ROADMAP_STAGE : contains
  ROADMAP_STAGE ||--o{ ROADMAP_TASK : contains

  PROJECT_CHALLENGE ||--o{ PROJECT_REQUIREMENT : requires
  PROJECT_CHALLENGE ||--o{ PROJECT_SUBMISSION : receives

  SKILL ||--o{ USER_SKILL : measured
  BADGE ||--o{ USER_BADGE : awarded

  USER {
    string id PK
    string name
    string email
  }

  USER_PROFILE {
    string id PK
    string userId FK
    string currentRole
    string targetRole
    int salaryGoal
    int weeklyHours
    string learningStyle
    string currentSkillLevel
    string proofProfileVisibility
  }

  ROADMAP {
    string id PK
    string userId FK
    string careerPathId FK
    int progress
  }

  PROJECT_SUBMISSION {
    string id PK
    string userId FK
    string projectChallengeId FK
    string status
    int score
  }
```

## Table ownership

| Owner | Tables |
|-------|--------|
| Better Auth | `USER`, `SESSION`, `ACCOUNT`, `VERIFICATION` |
| ForgeAI | All other entities above |

**Rule:** Career fields live in `USER_PROFILE`, not on Better Auth `USER`.

See [`docs/database.md`](../docs/database.md).
