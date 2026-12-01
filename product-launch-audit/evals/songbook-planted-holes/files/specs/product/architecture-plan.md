# Architecture Plan — Songbook

**Status:** Approved 2026-11-20 · **Stage:** Finding Product-Market-Fit (PMF)

## 1. Context, goals and non-goals
Songbook lets people paste song lyrics and get a romanized version to sing along. Each user's library is private.

**Goals** (confirmed with the user)
- Each library is private to its owner
- Cheap and simple for one founder

## 2. Tech stack
| Part | Technology | Vendor | Status |
|---|---|---|---|
| Language & framework | TypeScript, Next.js | — | Decided |
| Database and sign-in | Postgres with built-in auth | Supabase | Decided |
| AI | Chat model for romanization | OpenAI | Decided |

## 6. Risks and safeguards
**Security standard:** OWASP ASVS level 1

| Risk | Safeguard | When, and gate |
|---|---|---|
| One user reads another's songs | Browser talks to Supabase directly, so row-level security on every table is the only lock; only signed-in users reach /api/* | Before real users |
| Lyrics sent to OpenAI | Only the pasted text, no account data; API data not used for training (to verify) | Before real users |
| OpenAI bill runaway | Hard spending cap in the OpenAI dashboard; limit of 50 romanizations per user per day | Before real users |

**Security baseline:** public entry points: none besides sign-in pages. Ownership enforced by Supabase row-level security on every table. Service-role key only on the server.
