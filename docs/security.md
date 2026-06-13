# ForgeAI Security

## Security assumptions (MVP)

- Single-tenant SaaS deployment model
- HTTPS in production (enforced by hosting provider)
- Better Auth handles password hashing and session tokens
- MySQL accessible only from app server and local dev
- No multi-tenant row-level isolation required for MVP

---

## Environment variable handling

### Required variables (Phase 1C+)

| Variable | Purpose | Secret? |
|----------|---------|---------|
| `DATABASE_URL` | MySQL connection | Yes |
| `BETTER_AUTH_SECRET` | Session signing | Yes |
| `BETTER_AUTH_URL` | Auth base URL | No |
| `NEXT_PUBLIC_APP_URL` | Client-side app URL | No |

### Rules

- Store secrets in `.env` (gitignored)
- Provide placeholders in `.env.example` only
- Never commit API keys, passwords, or tokens
- Never log `DATABASE_URL` or `BETTER_AUTH_SECRET`
- Use different secrets per environment (dev/staging/prod)

---

## Auth and session assumptions

Better Auth ([docs](https://www.better-auth.com/docs)) provides:

- Secure password hashing (bcrypt/argon2 per library defaults)
- HTTP-only session cookies
- CSRF protection on auth endpoints

### Route protection

- `/app/*` requires valid Better Auth session
- Server-side session check in layouts (not client-only)
- Unauthenticated users redirect to `/login`

### Identity vs domain data

- Auth agent owns session; database agent owns career data
- Career blockers and skills are sensitive — treat as PII in logs and analytics

---

## Public proof profile privacy

Controlled by `user_profile.proofProfileVisibility`:

| Setting | Behavior |
|---------|----------|
| `public` | Anyone with link can view proof profile |
| `unlisted` | Only direct link; not indexed |
| `private` | Owner only; share CTA disabled |

### Public profile exposes
- Display name, target role, career summary
- Skills, badges, completed projects (scores)
- Roadmap progress percentage
- Featured project evidence

### Public profile must NOT expose
- Email address
- Private career blockers (free-text onboarding)
- Internal mentor notes
- Salary goal (optional future setting)

---

## AI data safety

### MVP (mock only)
- No user data sent to external LLM APIs
- Mock feedback generated locally from rubric + submission text
- Document clearly in UI: "AI feedback is simulated for demo"

### Future LLM integration
- Minimize PII in prompts (use role titles, not full names)
- Do not send email, blockers verbatim, or session tokens to LLM
- Log prompt/response metadata, not full user submissions, in production
- Allow user opt-out via AI feedback preferences (Settings page)
- Data retention policy TBD — document before launch

---

## Future security considerations

- OAuth provider token storage (Better Auth account table)
- Rate limiting on auth and submission endpoints
- Content Security Policy headers
- SQL injection prevention (Kysely parameterized queries)
- Input sanitization on free-text submissions (XSS on proof profile)
- GDPR/CCPA data export and deletion flows
- Audit log for proof profile visibility changes
- Dependency vulnerability scanning in CI
- Penetration test before public launch

---

## Reporting

Security issues: contact project maintainer (TBD). Do not open public GitHub issues for vulnerabilities until policy is defined.
