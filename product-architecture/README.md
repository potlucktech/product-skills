# product-architecture

Creates a founder-readable architecture plan before implementation, and reviews it when a
consequential change could invalidate it. It walks you through the choices one decision at a
time, technology first and then vendor, and writes the outcome as a short design doc. The plan
is the intended system; what actually shipped lives in `specs/engineering/`.

## Flow

```mermaid
flowchart TD
    scope[Product spec] --> open{Existing plan?}
    open -->|yes| oq{{"Settle what it left open first"}}
    open -->|no| shape
    oq --> shape[Shape the system: diagram, flows, five pillars, analytics, risks]
    shape --> guided{{"Guided session: one decision at a time, technology then vendor;<br/>you choose, or decide later"}}
    guided -->|you change an earlier choice| effects[Revisit only the choices it affects]
    effects --> guided
    guided -->|all agreed| areview[Agent reviews the written plan and fixes gaps]
    areview --> hreview{{"Stop: you review a one-screen summary and approve"}}
    hreview -->|changes| effects
    hreview -->|approved| plan[Approved architecture plan]
    plan --> eng[product-engineering]
    checkpoint[Consequential change, stage change, or an open question comes due] --> review[Focused impact review]
    review --> plan
```

## What you get

`specs/product/architecture-plan.md`, a design doc in seven sections:

1. **Context and scope**
2. **Goals and non-goals**
3. **Architecture:** an overview diagram with critical flows; technology choices grouped by the
   five pillars (infrastructure & hosting, code quality & testing, security & data, observability
   & cost, failure & rollback), including the analytics plan; and a vendors table with what to
   avoid so each vendor stays swappable
4. **Alternatives considered**
5. **Risks and safeguards**, each with the use it gates
6. **Open questions and deferred work**, each with when it must be settled
7. **Status**, plus dated architecture impact reviews

How it gets there:
- It prefers a conventional shape that fits the product (usually a web app with a server, one
  managed database and standard sign-in) and handles risks with ordinary controls, not unusual
  designs.
- Each question compares the realistic options with their downsides and a recommendation. A
  vendor can wait ("decide later") when the app can run on a local stand-in until a named point,
  such as the first deploy.
- It always asks about analytics: the metrics that matter, who reads each, PII rules, and when
  events must arrive. Account setup can wait.
- The agent reviews the whole plan before you see it; you approve once.
- A later run starts with what the plan left open.

Budgets are in USD unless you name another currency. See [SKILL.md](SKILL.md) for the workflow
and [the template](templates/ARCHITECTURE_PLAN_TEMPLATE.md) for the output.

## Works With

- [product-scoping](../product-scoping/README.md) defines user outcomes, scope, and flows.
- [product-engineering](../product-engineering/README.md) turns the approved architecture and
  product scope into buildable units and keeps the shipped engineering specs current.
- [product-launch-audit](../product-launch-audit/README.md) checks an existing app before launch.
