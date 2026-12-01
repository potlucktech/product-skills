# Product Spec — TeamShift (shift scheduling for small teams)

**Status**: Final

## Open Questions

*None.*

## Users & Goals

- **Who**: managers of hourly teams (cafes, clinics' front desks, small retail chains) and their staff.
- **Today**: about 120 paying teams and 3,000 staff use TeamShift weekly. Managers publish a weekly rota; staff see shifts, swap them and confirm.
- **Goals**: fewer no-shows and less time spent on rotas; grow from 120 to 600 paying teams this year.

## Core Hypothesis

- **Hypothesis**: reminders where staff actually look (SMS) cut no-shows enough that larger teams adopt TeamShift company-wide.
- **Hypothesis Metric**: no-show rate per team, before vs. after SMS reminders; continue if it drops by **≥ 30%**.

## Metrics & Observability

- No-show rate per team; reminder delivery and opt-out rate; SSO sign-ins per enterprise team; weekly active staff.
- Counts only; never shift notes or phone numbers in analytics.

## Scope & Priorities

### Already shipped
- Rota builder, shift swaps, staff app (web, mobile-friendly), email notifications, team billing by card.

### P0 (this milestone)
- **SMS shift reminders** (F1): staff get a text 12 hours and 1 hour before a shift; reply STOP to opt out; managers see who opted out.
- **SSO for larger customers** (F2): teams on the Business plan can sign in with their company identity provider (Google Workspace or Microsoft Entra, SAML or OIDC).
- **Uptime for paying teams** (F3): managers rely on TeamShift on Monday mornings; target 99.9% monthly availability, and a status page.

### P1
- **Payroll export** (F4): a CSV in two common payroll formats.

### Non-Goals
- Native mobile apps; time clocks or GPS check-in; payroll processing.

## Key User Flows

### F1 — SMS shift reminder [P0]
- Staff member with a phone number and SMS on gets a text before each shift → taps the link to see shift details.
- Edge cases: shift changed after the 12-hour text → a correction text; STOP → no more texts, manager sees "opted out"; invalid number → manager sees "can't text".

### F2 — Sign in with company identity [P0]
- Staff of a Business-plan team click "Sign in with company account" → their identity provider → back into TeamShift.
- Edge cases: someone removed from the company directory → can't sign in on the next attempt; team switches back from SSO → email sign-in restored.

## Constraints

- Three engineers, one on call at a time.
- Phone numbers are personal data; customers in the US, UK and EU.
- SMS costs must stay under $0.02 per reminder on average.
