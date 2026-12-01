# Architecture Plan — TeamShift

**Status:** Approved 2025-03-10 · **Stage:** Finding Product-Market-Fit (PMF) · **Product spec:** specs/product/README.md

## 1. Context, goals and non-goals

TeamShift lets managers of hourly teams publish rotas and staff see, swap and confirm shifts.

**Goals** (confirmed with the user)
- One web app that works well on staff phones
- Each team's data private to that team
- Cheap and simple for two engineers to run

**Non-goals:** native apps; payroll processing.

## 2. Tech stack

| Part | Technology | Vendor | Status | Avoid (lock-in) | Cost |
|---|---|---|---|---|---|
| Language & framework | TypeScript, Next.js (server-rendered + API routes) | — | Decided | | |
| Hosting | Serverless web app | Vercel | Decided | Edge Config, Vercel KV | ~$20/mo |
| Database | Postgres through Prisma | Neon | Decided | Neon-only branching in app code | ~$19/mo |
| Sign-in | Hosted auth (email link, Google) | Clerk | Decided | Clerk Organizations as the source of team membership | free tier |
| Payments | Card billing | Stripe | Decided | | 2.9% + 30¢ |
| Email | Transactional email | Postmark | Decided | | ~$15/mo |
| Errors | Error tracking | Sentry | Decided | | free tier |

## 3. Key decisions

### TypeScript with Next.js on Vercel
- **Chosen because:** one language, free-tier hosting, fast to build with two engineers.
- **Main alternative:** Django on a container host; lost on cost and team familiarity.
- **Cost to reverse:** high.

### Team membership in our own database
- **Chosen because:** teams and roles drive every query; Clerk holds identity only.
- **Main alternative:** Clerk Organizations; lost on lock-in.
- **Cost to reverse:** medium.

## 4. Architecture

Browser → Next.js on Vercel (pages + API routes) → Postgres on Neon. Clerk for sign-in, Stripe for billing, Postmark for email.

**Critical flows**
1. **Publish rota:** manager → API route → Postgres → Postmark emails staff.
2. **Swap shift:** staff → API route → Postgres → manager notified by email.

## 6. Risks and safeguards

| Risk | Safeguard | When, and gate |
|---|---|---|
| One team reads another's data | Every query scoped by team ID from the session | Before real users |
| Card data | Stripe Checkout only; no card data touches our servers | Before billing |

## 7. Open questions, deferred work and status

**Status as of 2025-09-01:** all P0 shipped; 40 paying teams.

## Architecture impact reviews

*None yet.*
