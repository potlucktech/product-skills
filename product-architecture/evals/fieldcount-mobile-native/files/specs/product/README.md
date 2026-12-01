# Product Spec — FieldCount (offline wildlife surveys for volunteers)

**Status**: Final

## Open Questions

*None.*

## Users & Goals

- **Who**: volunteer surveyors for a regional wildlife trust (about 300 volunteers, iPhone and Android split roughly evenly) and the trust's two survey coordinators.
- **Today**: volunteers walk set routes, note sightings on paper, and type them into a spreadsheet at home days later. Records get lost, locations are vague, and coordinators spend hours cleaning data.
- **Moments**: on a route, often with no signal, phone in one hand; back home, syncing; coordinators reviewing on a laptop.
- **Goals**: every sighting captured on the spot with an accurate location and an optional photo, even with no signal; coordinators see clean data the same day.

## Core Hypothesis

- **Hypothesis**: if logging a sighting takes under 10 seconds on the phone, even offline, volunteers record more sightings and coordinators stop cleaning data by hand.
- **Hypothesis Metric**: share of active volunteers who log at least one survey a week through the app over 6 weeks; continue if **≥ 60%**.

## Metrics & Observability

- Surveys and sightings per volunteer per week; share logged offline; time from sighting to coordinator view; sync failures.
- Counts only; never exact locations of individual volunteers in analytics.

## Scope & Priorities

### P0
- **Log a sighting offline** (F1): pick a species from a list, count, optional photo; location from GPS; works with no signal.
- **Record a route** (F2): start a survey; the app records the route path in the background while the phone is locked; stop at the end.
- **Sync** (F3): surveys upload automatically when a connection returns; nothing is lost if the app is closed or the phone restarts.
- **Coordinator review** (F4): a web page where coordinators see, filter and export surveys (CSV).
- **Sign in** (F5): volunteers invited by email; stay signed in for months.

### P1
- **Survey reminders** (F6): a push notification the evening before a volunteer's scheduled survey.
- **Species photos for identification** (F7): a reference photo per species, available offline.

### Non-Goals
- Public sharing of sightings; tablets; smartwatches; payments.

## Key User Flows

### F1 — Log a sighting offline [P0]
- Volunteer on a route with no signal taps "+", picks "Kestrel", count 1, takes a photo → saved instantly with GPS location; shown in the survey list as "waiting to sync".
- Edge cases: GPS weak → location marked low-accuracy; storage full → photo skipped with a warning; species not in list → "Other" with a note.

### F3 — Sync [P0]
- Phone regains signal → queued surveys and photos upload in the background; coordinators see them within minutes.
- Edge cases: upload interrupted → resumes; the same survey edited on the web by a coordinator before upload → the coordinator's edit to notes is kept, and the volunteer's sightings are added.

## Constraints

- One developer, who knows JavaScript and some React; no native iOS or Android experience.
- Budget: about $100/month plus app-store fees.
- Locations of rare species are sensitive: they must not be visible outside the trust.
- Volunteers' phones range from 5-year-old Androids to new iPhones.
