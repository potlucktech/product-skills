# Architecture Plan — [Product]

**Status:** [Proposed | Approved YYYY-MM-DD] · **Stage:** [Finding Product-Market-Fit (PMF) |
Growth | Scale] · **Product spec:** [link]

*The tech stack and key decisions come first and should read on their own. Leave out anything
generic (true of any well-built app: tests, secrets out of code, HTTPS, CI); keep what is
specific to this product. Each fact lives in one section; elsewhere, link to it. Explain terms
briefly for a non-technical founder. Delete these italic notes.*

## 1. Context, goals and non-goals

[What the product is and who it's for, in a short paragraph. Which journeys this plan covers now,
and which later features it leaves room for.]

**Constraints:** [Verified technical, legal, budget or product constraints, from the spec or the
user.]

**Goals** (confirmed with the user)
- [What the architecture must achieve, stated as outcomes: "preview in under 1 second", "each
  library readable only by its owner"]

**Non-goals:** [What it deliberately does not do.]

## 2. Tech stack

*One row per part. Technology is what the code depends on; the vendor is swappable unless the
code uses its own features, so "Avoid" names those. A deferred pick names its stand-in and the
point by which it must be chosen. Later parts name the feature that brings them. Costs are
estimates in USD.*

| Part | Technology | Vendor | Status | Avoid (lock-in) | Cost |
|---|---|---|---|---|---|
| [Language & framework] | [ ] | — | [Decided] | | |
| [Hosting] | [ ] | [ ] | [Decided \| Choose before <gate>; <stand-in> until then] | [ ] | [ ] |
| [Database] | [ ] | [ ] | | | |
| [Sign-in] | [ ] | [ ] | | | |
| [Analytics] | [ ] | [ ] | | | |
| [Later: <part> (<feature>)] | [ ] | [Not chosen] | [Choose before <feature>] | | |

## 3. Key decisions

*The choices that shape this product, most consequential first: one entry each. Skip anything
that follows directly from another decision.*

### [Decision, e.g. "Python with Django"]
- **Chosen because:** [why, for this product]
- **Main alternative:** [what it offered, and why it lost here]
- **Cost to reverse:** [low / medium / high, and what changing it would take]

**Defaults and smaller picks** *(proposed defaults, choices confirmed as a group, and
low-stakes vendors; one line each)*
- **[Pick, e.g. "Postmark for sign-in email"]:** [why] · alternative: [option] · cost to reverse:
  [low, and what changing it would take]

## 4. Architecture

```mermaid
flowchart LR
    User[User] --> App[Application]
    App --> Data[(Data store)]
    App --> External[External service]
```

*Replace with the real system: actors, components, data stores and what each owns, external
services, trust boundaries. Mark later components (P1, P2, option).*

[Plain-language explanation of how it fits together. Describe each component once, here.]

**Critical flows** *(one line per flow, three to five flows; detail belongs to engineering)*
1. **[Journey]:** [actor → components → data or service → outcome]

## 5. Product-specific notes

*Only what this product needs beyond standard practice, stated as what must be true, not how
engineering builds or tests it (no test kinds or counts, library settings or CI steps). A pillar
with nothing specific says "Standard practice" in one line.*

- **Infrastructure & hosting:** [ ]
- **Code quality & testing:** [what must hold for quality, e.g. "romanization accuracy is
  measured against golden sets before release"; how it is tested is engineering's call]
- **Security & data:** [what each store owns, who can read it, retention and deletion, data sent
  to third parties]
- **Observability & cost:** [ ]
- **Failure & rollback:** [ ]

**Analytics:** [The tool (or "choose before real users"), how events are tied to users, and the
PII rules: what is never sent, what is hashed or truncated, enforced in the wrapper and the
tool's settings. When events must arrive (default: the hypothesis metric's before real users).
Session replay: not planned, or the question it answers and its gates. Acquisition tracking: not
yet, or when.] The metrics themselves are the spec's: [link its metrics section].

## 6. Risks and safeguards

*Risks that cut across the design: risk profiles such as personal data, generative AI, payments
or copyrighted content, plus the main delivery risks. Unknown legal or provider obligations are
marked unverified and sent for qualified review. Include one row per attack-surface entry point
(where untrusted input enters, who can reach it, what it can touch), and name the security
standard engineering and the launch audit verify against.*

**Security standard:** [e.g. OWASP ASVS level 1]

| Risk | Safeguard | When, and gate |
|---|---|---|
| [Risk and what is unknown] | [Control and how it is verified] | [Before which use; what stays off until then] |

## 7. Open questions, deferred work and status

**To validate in the first units**
- [Assumption, and what happens if it fails]

**Open, with when they must be settled**
- [Question, recommended default. **Settle by <point>.**]

**Deferred**
- [Feature or control, and when it is revisited]

**For engineering:** [One line per point the review raised below architecture level, or none.]

**Decisions to record as ADRs when built:** [list, or none]

**Status as of [YYYY-MM-DD]:** [What is built, what remains; link `specs/engineering/` for
detail.]

## Architecture impact reviews

*Checkpoints only, newest first. Approved changes also update the sections above.*

### [YYYY-MM-DD]: [Change] — [Proposed | Approved]
- **What changed and why:** [ ]
- **Sections and decisions affected:** [ ]
- **Previous decision:** [what it replaces, or link the superseded ADR]
- **Follow-up before implementation:** [ ]
