# Product Spec — Riverside Runners sign-up and weekly digest

**Status**: Final

## Open Questions

*None.*

## Users & Goals

- **Who**: members of a local running club (about 120 people) and the two volunteer organisers.
- **Today**: runs are announced in a group chat that most members have muted. People miss runs, and the organisers can't tell who's coming.
- **Goals**: members see the week's runs and say "I'm coming" in one tap; organisers see who's coming and send one weekly email digest.

## Core Hypothesis

- **Hypothesis**: if members can RSVP in one tap from a weekly email, more of them turn up to runs.
- **Hypothesis Metric**: share of active members who RSVP to at least one run a week during the first 6 weeks; continue if **≥ 40%**.

## Metrics & Observability

- Weekly RSVPs per member; digest open and click rate; turnout vs. RSVPs (entered by organisers).
- Counts only; no location data.

## Scope & Priorities

### P0
- **Runs list** (F1): this week's runs with time, meeting point and pace group.
- **RSVP** (F2): one tap from the list or from the digest email; change or cancel any time.
- **Sign in** (F3): email link only, no passwords.
- **Organiser view** (F4): create and edit runs; see who's coming.
- **Weekly digest** (F5): an email every Monday morning with the week's runs and RSVP buttons.

### P1
- **Turnout entry** (F6): organisers tick who actually came.
- **Calendar file** (F7): add a run to your calendar.

### Non-Goals
- Payments, race entries, route maps or GPS tracking.
- A native app.

## Key User Flows

### F2 — RSVP from the digest [P0]
- Member opens Monday's email, taps "I'm coming" next to Wednesday's run → a confirmation page, already signed in by the email link.
- Edge cases: link expired → "Sign in to RSVP" with a new link; run cancelled → "This run was cancelled".

### F5 — Weekly digest [P0]
- Every Monday at 7am local time, every member with email on gets the digest.
- Edge cases: no runs this week → no email; an organiser edits a run after sending → no re-send.

## Constraints

- Two volunteer organisers, no budget beyond about $20/month.
- About 120 members; under 50 RSVPs a week.
- Personal data is names and email addresses only.
