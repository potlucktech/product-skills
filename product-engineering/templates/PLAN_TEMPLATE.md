# Milestone NN — [Milestone Name]

*Built from [`specs/product/<slug>.md`](../../specs/product/<slug>.md) and the approved [architecture plan](../../specs/product/architecture-plan.md). Every unit below has a contract in `units/`. Order: walking skeleton → P0 → P1 → P2 → optional reporting. Validate with `check_loop.py plan`.*

## Target End State

[What the user can do once every unit has shipped.]

## Build Sequence

| # | Unit | Type | Serves | Tier | Status |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 01 | Walking skeleton + load-bearing decisions | infra | all | P0 | todo |
| 02 | [Infra the P0 journey needs] | infra | F1 | P0 | todo |
| 03 | [P0 journey] | journey | F1 | P0 | todo |
| 04 | Connect [provider] *(only for a pick the architecture plan defers; right before its gate)* | infra | F1 | P0 | todo |
| 05 | Analytics instrumentation *(only if analytics setup is later)* | infra | F1 | P0 | todo |
| 06 | [P1 journey] | journey | F2 | P1 | todo |
| 07 | [P2 journey] | journey | F3 | P2 | todo |
| 08 | Reports *(optional: only reports the analytics tool doesn't provide)* | reporting | all | — | todo |

*`Type`: infra · journey · reporting. `Serves`: flow ids, or `all`. `Tier` = most important tier among the flows served. **Preview checkpoint** comes before the first unit that deploys to production; **P0 checkpoint** after the last P0 unit.*

## Architecture for This Milestone

*Summarize only the relevant decisions. Keep existing defaults and ownership boundaries; don't
introduce later components early. A later need may be a later unit in this milestone. State why
the approved baseline is still sufficient.*

- **Initial delivery:** [Approved decisions and components, with plan links]
- **Later / not applicable:** [Concrete needs and their planned unit or later milestone and triggers]
- **Interim boundaries and gates:** [Safeguards needed before a deferred control is implemented, and the release/usage gate; or none]
- **Analytics:** [Setup now or later; planned metrics and which units emit their events; PII rules; replay if planned; or no metrics planned]
- **Risk-profile safeguards:** [Applicable safeguards and AI evaluation coverage mapped to units and verification before the relevant use; deferred work, interim boundaries, owners and triggers; or none]
- **Baseline assessment:** [Why it remains sufficient, or link to an approved impact review]

## Load-Bearing Decisions

*Made in the skeleton because later tiers would be expensive to retrofit (data scoping key, ID scheme, sync model, auth seam).*
- [Decision] — [ADR link] — protects [later unit/flow]

## Migration Matrix

*(Omit if no data or schema migrations.)*

## Notes

- [Manual testing notes, observations, re-prioritizations after the P0 checkpoint]
