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
    shape --> goals{{"You confirm the stage, then the goals and non-goals"}}
    goals --> overview{{"Overview: the system in plain words and the decisions ahead;<br/>you say when to start"}}
    overview --> guided{{"Guided session: one decision per question, technology then vendor;<br/>you choose, or decide later"}}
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

`specs/product/architecture-plan.md`, a design doc that leads with the tech stack and the
decisions that matter, and leaves out generic practice (tests, secrets, CI) that engineering
handles anyway:

1. **Context, goals and non-goals**, with the goals confirmed by you
2. **Tech stack:** one table of each part's technology, vendor, status, what to avoid so the
   vendor stays swappable, and cost
3. **Key decisions:** why each was chosen for this product, the main alternative, and the cost
   to reverse it
4. **Architecture:** an overview diagram with critical flows
5. **Product-specific notes** across the five pillars (infrastructure & hosting, code quality &
   testing, security & data, observability & cost, failure & rollback), including the analytics
   tool and data rules; "standard practice" where there's nothing specific
6. **Risks and safeguards**, each with the use it gates, including the attack surface (where
   untrusted input enters and what stops misuse) and the security standard to verify against
7. **Open questions, deferred work and status**, plus dated architecture impact reviews

How it gets there:
- It prefers a conventional shape that fits the product (usually a web app with a server, one
  managed database and standard sign-in) and handles risks with ordinary controls, not unusual
  designs.
- It goes at your pace: the stage on its own, then the goals and non-goals for you to confirm,
  then an overview of the system and the decisions ahead, then one decision per question with
  a short comparison table, each framed by what it means for your product before any technical
  detail. Each question offers "Explain
  more" if you want a fuller walk-through before choosing.
- Each question compares the realistic options with their downsides and a recommendation. A
  vendor can wait ("decide later") when the app can run on a local stand-in until a named point,
  such as the first deploy.
- It always asks about analytics, but only what the architecture owns: the tool, PII rules, and
  when events must arrive. The metrics stay in the product spec. Account setup can wait.
- The agent reviews the whole plan before you see it; you approve once.
- A later run starts with what the plan left open.

Budgets are in USD unless you name another currency. See [SKILL.md](SKILL.md) for the workflow
and [the template](templates/ARCHITECTURE_PLAN_TEMPLATE.md) for the output.

## Works With

- [product-scoping](../product-scoping/README.md) defines user outcomes, scope, and flows.
- [product-engineering](../product-engineering/README.md) turns the approved architecture and
  product scope into buildable units and keeps the shipped engineering specs current.
- [product-launch-audit](../product-launch-audit/README.md) checks an existing app before launch.
