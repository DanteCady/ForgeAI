# Agent Workflow

Cursor agent handoff flow for ForgeAI development.

```mermaid
flowchart TB
  subgraph featureAgents [Feature Agents]
    arch[Architecture]
    auth[Auth]
    uiux[UI/UX]
    onboard[Onboarding]
    roadmap[Roadmap]
    projects[Projects]
    ai[AI]
    db[Database]
    mkt[Marketing]
    sec[Security]
    qa[QA]
    docs[Docs]
    analytics[Analytics]
  end

  phaseWork[Phase Implementation]
  judge[Judge Agent]
  github[GitHub Agent]
  nextPhase[Next Phase]

  featureAgents --> phaseWork
  phaseWork --> judge
  judge -->|fail| phaseWork
  judge -->|pass| github
  github --> nextPhase
```

## Judge-before-GitHub rule

```mermaid
sequenceDiagram
  participant Dev as Developer/Agent
  participant Judge as Judge Agent
  participant GitHub as GitHub Agent

  Dev->>Dev: Complete phase deliverables
  Dev->>Judge: Request phase review
  Judge->>Judge: Run checklist
  alt Fail
    Judge->>Dev: Return fix list
    Dev->>Dev: Fix issues
    Dev->>Judge: Re-request review
  else Pass
    Judge->>GitHub: Approve for git/release
    GitHub->>GitHub: Commits, release notes
  end
```

## Key ownership boundaries

| Agent A | Agent B | Boundary |
|---------|---------|----------|
| Auth | Database | Auth tables vs domain tables |
| Onboarding | Roadmap | Data capture vs path generation |
| Roadmap | AI | Tuning engine vs future LLM |
| Projects | AI | Challenge structure vs feedback |
| Judge | GitHub | Review vs release |

See [`docs/agents.md`](../docs/agents.md).
