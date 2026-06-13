# ForgeAI Product

## Vision

ForgeAI is the career operating system for people who need to **prove** what they can do — not just claim it on a resume. We help nontraditional tech workers build a personalized path, complete real-world projects, and publish verified proof-of-skill profiles that open doors to higher-paying technical careers.

**Tagline direction:** *Build your path. Prove your skills. Grow your career.*

## Positioning

| ForgeAI is | ForgeAI is not |
|------------|----------------|
| Proof-of-skill infrastructure | A resume builder |
| Personalized career roadmap | A generic course platform (LMS) |
| Project-based evidence | A chatbot wrapper |
| AI-guided growth | A LinkedIn clone |

**Core belief:** LinkedIn shows where you worked. ForgeAI shows what you can actually do.

## Target users

1. **Help desk → technical role** — Moving from ticket queues to sysadmin, cloud, or security
2. **Bootcamp grad** — Has basics, needs direction and proof
3. **Career switcher** — Non-tech background entering tech
4. **Year Up / workforce alum** — Structured program graduate seeking next step
5. **Mentor** — Tracking mentee progress and blockers
6. **Advancing learner** — Already in IT, targeting $80K–$150K+ roles

## User personas

### Dana — Help Desk to Cloud Engineer
- 2 years help desk, CompTIA A+, learns on YouTube
- Blocker: "I don't know which cloud cert or project to do first"
- Goal: Cloud engineer role, $95K salary, 10 hrs/week study time
- Needs: Ordered path + project proof, not another video course

### Marcus — Bootcamp Grad
- Completed 12-week bootcamp, basic React/Node
- Blocker: "Employers want experience I don't have"
- Goal: Software engineer, portfolio that proves real work
- Needs: Project challenges with rubrics and shareable proof profile

### Priya — Mentor
- Senior sysadmin mentoring 3 Year Up alumni
- Needs: Visibility into mentee roadmaps, blockers, and next actions
- Goal: Help mentees finish projects and publish proof profiles

## Core user journey

1. **Discover** — Landing page, career paths, sample proof profile
2. **Register** — Create account (Better Auth)
3. **Onboard** — Rich profile: role, skills, blockers, goals, learning style
4. **Get path** — Personalized roadmap (template + tuning, not cookie-cutter)
5. **Execute** — Complete roadmap tasks and project challenges
6. **Prove** — AI feedback on submissions; build proof profile
7. **Share** — Public proof profile drives credibility and referrals
8. **Grow** — Mentor support, new projects, career progression

## MVP scope

### In scope
- Marketing site (7 pages)
- Auth (Better Auth email/password)
- Rich onboarding wizard
- Template + tuning roadmap generation
- Project challenges with submission + mock AI feedback
- Proof profile page
- Mentor dashboard (mock data)
- Settings (profile, privacy, preferences)
- Kysely domain schema + seed data

### Non-goals (MVP)
- Real LLM integration (mock AI feedback only)
- Real billing/payments
- Production OAuth providers (architecture-ready only)
- Full mentor messaging system
- Mobile native apps
- Generic resume PDF export as primary feature

## Why ForgeAI is not a resume builder

Resume builders optimize document formatting. ForgeAI optimizes **evidence**:

- Projects with rubrics and scores, not bullet points
- Verified badges and completed challenges, not self-rated skills
- Roadmap progress tied to real work, not template sections
- Public proof profile as the shareable asset, not a PDF download

A resume says "I know Azure." A ForgeAI proof profile shows the migration plan you built and the feedback you earned.

## Future roadmap

- Real LLM path generation and submission feedback
- OAuth (Google, GitHub, Microsoft)
- Billing (Free / Pro / Mentor tiers)
- Employer verification of proof profiles
- Mentor-mentee messaging and check-ins
- Job board integrations
- Certification tracking APIs
- Team/enterprise plans for workforce programs
