# Architecture Plan — [Product]

**Status:** [Proposed | Approved YYYY-MM-DD] · **Stage:** [Finding Product-Market-Fit (PMF) |
Growth | Scale] · **Product spec:** [link]

*Each fact lives in one section; elsewhere, link to it. Explain terms briefly for a
non-technical founder. Delete these italic notes.*

## 1. Context and scope

[What the product is and who it's for, in a short paragraph. Which journeys this plan covers now,
and which later features it leaves room for.]

**Constraints:** [Verified technical, legal, budget or product constraints, from the spec or the
user.]

## 2. Goals and non-goals

**Goals**
- [What the architecture must achieve, stated as outcomes: "preview in under 1 second", "each
  library readable only by its owner"]

**Non-goals:** [What it deliberately does not do.]

## 3. Architecture

### Overview

```mermaid
flowchart LR
    User[User] --> App[Application]
    App --> Data[(Data store)]
    App --> External[External service]
```

*Replace with the real system: actors, components, data stores, external services, trust
boundaries. Mark later components (P1, P2, option).*

[Plain-language explanation of how it fits together. Describe each component once, here.]

**Critical flows**
1. **[Journey]:** [actor → components → data or service → outcome]

### Technology choices

*What kind of thing each part is, and why, without vendor names. Group by pillar. Include data
and ownership choices (what is stored, who can read it) as well as technology. Mark anything
for a later feature with when it arrives. A pillar with nothing to decide gets one line saying
why.*

#### Infrastructure & hosting
- [Deployment shape, environments, access to production, stateful services]

#### Code quality & testing
- [Language and module boundaries, what is tested and how, AI evaluation if any]

#### Security & data
- [Source of truth and what it stores, ownership enforcement, sign-in, secrets, deletion]

#### Observability & cost
- [Error capture, budget, cost review]
- **Analytics:** [Counts or identified events, and the PII rules: what is never sent, what is
  hashed or truncated, enforced in the tool's settings plus its filtering hook or the app's own
  wrapper; say which.]

  | Metric (hypothesis metric first) | Read by | Events |
  |---|---|---|
  | | | |

  [When events must arrive (default: before real users). Session replay: not planned, or the
  question it answers and its gates. Acquisition tracking: not yet, or when.]

#### Failure & rollback
- [Backups and restore, deploy rollback, what the app does when something fails, who recovers]

### Vendors

*One row per service. "Avoid" is what would lock the pick in. A deferred pick names its
stand-in and the point by which it must be chosen. Costs are estimates in USD.*

| For | Pick | Status | Avoid (lock-in) | Cost |
|---|---|---|---|---|
| [Hosting] | [Vendor] | [Approved \| Choose before <gate>; <stand-in> until then \| Option] | [Vendor-only features] | [Estimate] |

## 4. Alternatives considered

- **[Option not chosen]:** [what it offered, and why it lost for this product]

## 5. Risks and safeguards

*Risks that cut across the design: risk profiles such as personal data, generative AI, payments
or copyrighted content, plus the main delivery risks. Unknown legal or provider obligations are
marked unverified and sent for qualified review.*

| Risk | Safeguard | When, and gate |
|---|---|---|
| [Risk and what is unknown] | [Control and how it is verified] | [Before which use; what stays off until then] |

## 6. Open questions and deferred work

**To validate in the first units**
- [Assumption, and what happens if it fails]

**Open, with when they must be settled**
- [Question, recommended default. **Settle by <point>.**]

**Deferred**
- [Feature or control, and when it is revisited]

**Decisions to record as ADRs when built:** [list, or none]

## 7. Status

- **As of [YYYY-MM-DD]:** [What is built, what remains; link `specs/engineering/` for detail.]

## Architecture impact reviews

*Checkpoints only, newest first. Approved changes also update the sections above.*

### [YYYY-MM-DD]: [Change] — [Proposed | Approved]
- **What changed and why:** [ ]
- **Sections and decisions affected:** [ ]
- **Previous decision:** [what it replaces, or link the superseded ADR]
- **Follow-up before implementation:** [ ]
