# Product Spec — CareLink (patient–clinic messaging for a regional health network)

**Status**: Final

## Open Questions

*None.*

## Users & Goals

- **Who**: patients of a regional health network (about 400,000 active patients across 60 clinics) and the clinic staff who answer them (about 2,500 nurses, doctors and front-desk staff).
- **Today**: patients phone the clinic; lines are busy at 8am; non-urgent questions take days. The network has already committed to replacing the phone queue with CareLink within a year.
- **Goals**: patients get a reply to non-urgent questions within one working day; clinic phone volume drops by 40%.
- **Organisation**: three engineering teams (patient app, clinic console, integrations), about 20 engineers, plus a security team and an on-call rota.

## Core Hypothesis

- **Hypothesis**: patients prefer secure messaging for non-urgent questions, so phone volume falls without harming care.
- **Hypothesis Metric**: share of non-urgent contacts arriving by message rather than phone, per clinic, after 3 months; continue if **≥ 50%**.

## Metrics & Observability

- Messages per day per clinic; median time to first reply; phone volume per clinic; message delivery failures.
- Never message content, names or medical details in analytics.

## Scope & Priorities

### P0
- **Patient messaging** (F1): a signed-in patient writes to their clinic team, optionally attaching a photo; gets a notification when someone replies.
- **Clinic inbox** (F2): staff see messages for their clinic, assign them, reply, and mark them done; urgent keywords are flagged for triage within 15 minutes.
- **Records sync** (F3): new messages and replies are filed in the patient's record in the network's existing electronic health record (EHR) through its standard interface.
- **Patient sign-in** (F4): through the network's existing patient identity service.

### P1
- **Automatic triage suggestions** (F5): an AI model suggests urgency and a reply draft; staff always review before sending.

### Non-Goals
- Video visits; prescriptions or payments; emergency care ("call emergency services" is shown everywhere).

## Key User Flows

### F1 — Patient sends a message [P0]
- Patient opens the app, writes a question and attaches a photo of a rash → it reaches their clinic's inbox within a minute; they're notified when a reply arrives.
- Edge cases: message mentions chest pain → flagged urgent and the patient is shown "call emergency services"; photo too large → resized; patient's clinic changed → message goes to the new clinic.

### F2 — Clinic replies [P0]
- Nurse opens the inbox, picks a message, replies → the reply is filed in the record and the patient is notified.

## Constraints

- Health data: the network is a US covered entity under HIPAA; every vendor that stores or processes patient data must sign a business associate agreement (BAA).
- Availability: the clinic inbox must be available 99.95% of clinic hours; no message may ever be lost.
- The network's security team must approve any new vendor; data must stay in the US.
- Peak load: about 30,000 messages a day, with a Monday-morning spike.
