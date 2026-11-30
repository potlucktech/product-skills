---
name: product-architecture
description: >-
  Create a founder-readable architecture plan for a new product, or review the architecture
  impact of a consequential feature or checkpoint. Walks the user through technology choices and
  vendors one decision at a time, covering infrastructure, code quality, security and data,
  observability and cost, and failure and rollback. Use before implementation begins, or when a
  change could alter system boundaries, data ownership, integrations, deployment, risk, or
  operating costs.
---

# product-architecture

Turn product scope and real constraints into an approved architecture plan before
implementation, and review it when consequential changes could invalidate it. The plan,
`specs/product/architecture-plan.md`, is the intended system: what kind of technology each part
is, which vendors provide it, what is still open, and the safeguards each use needs.
`product-engineering` builds against it and keeps `specs/engineering/` describing what actually
shipped; `product-launch-audit` checks the running app. An approved plan is not evidence that
anything shipped or is safe to launch.

## When to use

- **New product:** once its core journeys are clear, before the first implementation plan.
- **Checkpoint:** before a change to a system boundary, data ownership or sensitivity,
  authentication, an external service or model provider, deployment, reliability needs, or a
  material cost; when the product stage changes; or when an open question or deferred pick
  reaches the point by which it must be settled.
- **Existing product without a plan:** establish a baseline from the shipped system before a
  cross-cutting change.

Not for routine features inside established boundaries.

## Principles

- **Favor simplicity.** Prefer the simplest overall design that meets the goals at this stage,
  and make every option you present a simple design, not just the recommendation. Judge the
  whole system, not each part on its own: picking the best tool for every part can add up to a
  complicated whole. Each extra service, deploy, language or layer has a cost, so add one only
  when a stated goal needs it, and name the goal. Keep to well-trodden shapes: usually a web app
  with a server, one managed database as the source of truth, and standard sign-in; a mobile app,
  extension, CLI or static site when the product calls for it. Add a later component only for a
  concrete planned need, and label it.
- **Don't reshape the system around a risk.** A risk, an open legal question or an uncertain
  constraint gets ordinary controls (what is stored, who can see it, retention, takedown) and a
  gate, and goes to qualified review. If a risk seems to demand an unusual design, show the
  conventional option beside it with what each costs, and let the user choose.
- **Technology first, then vendor.** The technology choice is what the code depends on
  ("a relational database through an ORM") and changes only through a review. The vendor
  ("Postgres on Neon") is swappable unless the code uses its own features, so each vendor names
  what to avoid.
- **The user decides; the plan records.** Options and tradeoffs are discussed in the
  conversation. The plan states each outcome once, in one section, and links to it elsewhere.
- **Founder-readable and honest.** Explain terms briefly; frame tradeoffs as user impact, risk,
  cost and reversibility. Mark estimates, assumptions and unverified provider or legal terms;
  never guess. Budgets are in USD unless the user names another currency. Write no application
  code and never call a design secure because it is documented.

## Product stages

- **Finding Product-Market-Fit (PMF):** testing whether a specific group finds enough value to
  return, pay, or change its behavior, including pilots. Prioritize learning quickly while
  protecting users and their data.
- **Growth:** evidence that the product works for a group; the focus is acquiring and serving
  more of them reliably. Make delivery, support and operations repeatable.
- **Scale:** substantial or demanding usage where failures have broad impact, or multiple teams
  and stricter expectations. Manage reliability, security, cost and coordination.

These are not user-count thresholds. Judge actual risk: a small product with sensitive data may
need strong controls now; a popular simple one may not need elaborate infrastructure.

## Workflow

### 1. Gather context

- **Product:** read the spec and its flows. If outcomes, scope or priorities are unclear for a
  new product, recommend `/product-scoping` and stop.
- **Stage:** use a confirmed stage; otherwise explain the three briefly and ask the user to pick
  one.
- **Existing code:** read manifests, framework and deployment config, database and auth setup,
  and `specs/engineering/`. Note what is verified with its evidence; never infer a stack from
  skills or docs that don't describe the shipped app.
- **Existing plan:** start with the change that prompted this run, if there is one. Then raise
  only what the plan left open that the change touches or that is now due: open questions,
  assumptions, deferred picks and deferred safeguards, and where the code now differs from the
  plan. Leave the rest open. Settle what the code or
  specs answer and say how. Bring the rest to the user one at a time, most urgent first, as in
  the guided session below.
- **Existing product without a plan:** record the shipped system's current choices as they are,
  with evidence; don't re-ask them as open decisions. Then give an opinion against the five
  pillars and the product's stage: what is fine as it is, what is a risk now, and what would
  need to change before the planned change or the next stage. Bring only the recommended changes
  to the user, one at a time, as in the guided session below.

Ask a focused question only when the answer could change the system shape or a hard-to-reverse
choice; otherwise record an assumption or open question with a recommended default.

### 2. Shape the system

Draw one system diagram (actors, components, data stores and what each owns, external services
and what crosses each boundary, trust boundaries) and the critical flows. Then work out the
choices pillar by pillar. These are prompts, not sections to fill: decide what the stage needs
and name what would justify more.

1. **Infrastructure & hosting:** deployment shape, environments, stateful services, access to
   production, traffic and availability assumptions.
2. **Code quality & testing:** module boundaries, core logic versus adapters, what is tested and
   how; for AI features, how output quality is evaluated before release.
3. **Security & data:** source of truth and what each store owns, data classification,
   ownership and access enforcement, sign-in, secrets, retention and deletion, data sent to third
   parties or AI providers.
4. **Observability & cost:** how failures surface, recurring and usage-based costs, and the
   analytics plan below.
5. **Failure & rollback:** likely failures, safe retry, backups and restore, deploy rollback,
   and who acts when recovery is manual.

**Analytics: always ask**, even when setup waits; ask once, at its place in the guided session
below. Agree which metrics matter, starting with the
spec's hypothesis metric, and who or what reads each; every event must feed a named metric,
report or decision. Recommend a tool, or record "choose before real users". Record the PII rules
for event data (what is never sent, what is hashed or truncated), applied through the tool's own
settings plus its filtering hook or the app's own wrapper, whichever the design uses, and when events must arrive (default: the hypothesis metric's events
before real users). Session replay and acquisition tracking are not defaults: replay only where
it answers a real question, with masking, access, retention, disclosure and consent, off for real
users until verified; acquisition tracking when there is traffic to attribute.

**Risks and safeguards.** From the spec and the actual data flows, identify the risk profiles
that apply (generative AI, personal or sensitive data, payments, healthcare, copyrighted or
user-posted content, consequential decisions) and the main delivery risks. Ask about unknown
users, data, jurisdictions or providers where they change the answer. For each, record the
safeguard, how it is verified, and the use it gates: what must hold before development, real
data, release, or a specific feature, and what can safely wait with its interim boundary and
revisit trigger. For generative AI, cover data sent to providers, their retention and training
terms, misuse, and a proportionate evaluation. Flag where qualified legal or domain advice is
needed. A deferral never overrides a guardrail; if an unknown could change a needed control, keep
that use gated.

### 3. Guided session: technology, then vendors

Settle the choices with the user one decision at a time, not as one proposal to approve.

1. **Overview first:** the system in plain words and every recommended choice in one line each,
   so the user sees where the session is going.
2. **One real decision per question,** in dependency order: language and framework (for a new
   product; hosting follows from it), hosting, data, sign-in, AI, analytics. A decision is real
   when more than one option would suit this product as scoped. For each, say in a sentence what
   is being decided and why it matters here; compare the simple options that meet the goals in a
   short table with what each is good at, its downsides for this product (the recommendation's
   too), cost, and lock-in. Weigh how each would feel to the user (load and response times on
   their devices) alongside quality; mention it where the options differ, as a consideration
   rather than a constraint unless the spec sets a target. Recommend; and ask which the user wants,
   recommendation first, as a multiple-choice question where the tool offers one. Settle the
   technology before its vendor.
3. **Show every valid option; don't decide for the user.** List more complicated alternatives
   the user might expect under the table, one line each: "Also possible: a separate API and
   React app. Worth it if the screens become a rich editor or a mobile app shares the API." The
   user can choose one or ask for a full comparison. If only one simple option suits, state it
   with its downsides and confirm it; never add a weak alternative to fill a table. Features the
   spec defers or rules out (offline, native apps) are not options. The system shape is a
   question only when the product could reasonably take more than one.
4. **Group the easy ones:** choices that follow from the spec, earlier answers or existing code
   get one confirmation.
5. **When the user changes something,** say whether it changes the vendor (Postgres to SQLite:
   still relational) or the technology (relational to a document store), and what it costs. Then
   revisit only the agreed choices it affects (SQLite needs a persistent disk, which affects
   hosting). If it conflicts with a guardrail or safeguard, say so and offer the closest choice
   that fits.
6. **Decide later:** offer it for a vendor when the code can run on a standard stand-in until a
   named point: a local database, an auth library, local file storage, an email stub. Record
   "choose before <first deploy | the first unit that needs it | real users>" with the stand-in;
   until then the code uses only the standard interface. Don't offer it when the code would be
   built on the vendor's own SDK, auth, runtime or database from day one, or when the choice would
   change the technology; say why. A deferred AI provider means re-running prompts and
   evaluations once chosen.

Keep each question to a sentence and a table, never dropping the downsides, and don't re-explain
an accepted choice.

### 4. Review

**Agent review.** Write the plan to `specs/product/architecture-plan.md` as Proposed, using
`templates/ARCHITECTURE_PLAN_TEMPLATE.md`, then check it and fix what you find:
- every critical flow walks through the diagram with a clear owner for each piece of data and a
  response to each failure;
- the choices fit together (hosting runs the chosen database and runtime, sign-in fits data
  ownership) and nothing uses a vendor feature the plan says to avoid;
- each pillar and risk is covered or marked not applicable with a reason, and each deferred
  vendor or safeguard has a stand-in or interim boundary and a gate;
- it is right-sized, and each fact appears once.

Anything that changes a choice the user made goes back to the user.

**User review.** Show a one-screen summary: the system in a few lines, the technology choices and
vendors in one line each (deferred picks with their gate), the risks that need attention first,
what the agent review changed, and what is open. Ask for approval or changes; handle a change as
in the guided session and show the summary again. Don't mark the plan Approved or hand off until
the user approves the choices and every blocking question. A question is blocking when it must
be settled before development starts; the rest stay open with their settle-by point.

### 5. Hand off and keep current

Mark the plan Approved, give the user its path and the open questions, and recommend running
`/product-engineering` when they are ready; don't invoke it. Engineering builds against the plan
without re-asking settled choices or building deferred work early, records durable decisions as
ADRs, and updates the plan's Status. A deferred component is not drift because it is unbuilt.

For a checkpoint, keep the approved plan (redo it only if the user asks) and add a dated entry under **Architecture impact
reviews**: what changed and why, what it affects, and what it replaces. Ask the user to approve
only new or changed choices. Once approved, update the affected sections so the plan stays the
current intended system, and keep the previous decision in the review entry or a superseding ADR.
Never rewrite an approved ADR.
