# Architecture Plan — Notes

**Status:** Approved 2026-11-10 · **Stage:** Finding Product-Market-Fit (PMF)

## 2. Tech stack
| Part | Technology | Vendor | Status |
|---|---|---|---|
| Language & framework | TypeScript, Next.js | — | Decided |
| Database | Postgres through Prisma, server only | Neon | Decided |
| Sign-in | Auth library, email link | NextAuth | Decided |
| Errors | Error tracking | Sentry | Decided |

## 6. Risks and safeguards
**Security standard:** OWASP ASVS level 1

**Security baseline:** public entry points: sign-in pages only, rate-limited. Ownership enforced on the server: every query filters by the session's user. No keys in the browser.

| Risk | Safeguard | When, and gate |
|---|---|---|
| One user reads another's notes | Every query scoped by owner on the server; tested | Before real users |
| Personal data | Privacy page; account and notes deletable | Before real users |
