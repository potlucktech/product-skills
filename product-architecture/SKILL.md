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
  and let simplicity drive the recommendation, without hiding conventional options. Judge the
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
- **Specific, not generic.** The plan is about the tech stack and the decisions that matter for
  this product. Before anything goes into the plan or the conversation, ask: would a competent
  engineer building this product do it differently without being told? If not, leave it out.
  Writing tests, keeping secrets out of code, HTTPS, CI and code review are how
  `product-engineering` already works. Keep what is true of this product: a core module tested
  against golden sets, a server that fetches untrusted URLs, a metric that needs counts by
  account. A safeguard tied to a specific risk is specific.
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
- **Existing plan:** start with what it left open: open questions, assumptions, deferred picks
  and deferred safeguards, and where the code now differs from the plan. Settle what the code or
  specs answer and say how. Bring the rest to the user one at a time, most urgent first, as in
  the guided session below.

Ask a focused question only when the answer could change the system shape or a hard-to-reverse
choice; otherwise record an assumption or open question with a recommended default.

### 2. Shape the system

Draw one system diagram (actors, components, data stores and what each owns, external services
and what crosses each boundary, trust boundaries) and the critical flows. Then work out the
choices pillar by pillar. These are prompts for your thinking, not sections to fill: decide what
the stage needs and name what would justify more. Only what is specific to this product reaches
the plan; a pillar with nothing beyond standard practice says so in one line.

1. **Infrastructure & hosting:** deployment shape, environments, stateful services, access to
   production, traffic and availability assumptions.
2. **Code quality & testing:** module boundaries, core logic versus adapters, what is tested and
   how; for AI features, how output quality is evaluated before release.
3. **Security & data:** source of truth and what each store owns, data classification,
   ownership and access enforcement, sign-in, secrets, retention and deletion, data sent to third
   parties or AI providers.
4. **Observability & cost:** how failures surface, recurring and usage-based costs, and the
   analytics decisions below.
5. **Failure & rollback:** likely failures, safe retry, backups and restore, deploy rollback,
   and who acts when recovery is manual.

**Analytics: always ask**, even when setup waits. The metrics are the spec's (its metrics
section, led by the hypothesis metric); don't restate or redesign them, and don't define events,
which `product-engineering` derives from the spec. Decide only what the architecture owns: the
tool, how events are tied to users (an account ID, never an email), the PII rules, and when events
must arrive. Raise a metric only when it changes one of those (for example, per-account retention
needs events tied to an account). Recommend a hosted product analytics tool, or record "choose
before real users". An events table in the app's own database is not a default: list it only as "Also
possible, but not common: your own events table. Worth it if event data can't go to a third
party, or no tool can answer the question at a reasonable cost." Recommend it only when the spec
or the user gives such a reason. A metric the app's data already holds can be read with a query,
but that is no reason to skip the tool. Record the PII rules
for event data (what is never sent, what is hashed or truncated), applied through the tool's own
settings and filtering hook, and when events must arrive (default: the hypothesis metric's events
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

**Attack surface.** Reason about this system rather than reciting a list of attacks. From the
diagram, list each place untrusted input enters: public or signed-out endpoints, sign-in, content
one user shows to others, URLs or files the server fetches or opens for users, webhooks, and
model prompts. For each, note who can reach it, what it can touch (the database, other users'
data, the server's network, other people's browsers), and the safeguard that stops misuse, with
its gate, as a row in Risks and safeguards. Prefer frameworks and libraries whose defaults
already handle the common attacks, and record that turning one of those protections off needs
a recorded reason. Name a maintained standard for engineering and the launch audit to verify
against (for a web app, OWASP ASVS level 1 unless the risk calls for more); don't copy its
checklist into the plan.

### 3. Guided session: technology, then vendors

Settle the choices with the user one decision at a time, not as one proposal to approve. This is
a conversation, not a form: each step is its own message, and each question waits for the
user's answer before the next one starts.

**Pacing**
- **Cards hide the message.** A question card can cover the message it follows, so the user may
  never see what came before it. When the user must read something to answer (goals to confirm,
  a group of easy choices, the final summary), put it in the message and ask in plain text with
  no card, then end your turn. Use a card only for a choice whose options stand on their own.
  Write that content out in full in the last message of your turn, after any status or wrap-up
  calls the host app uses, since earlier text may be collapsed or cut. Never point to it with
  "listed above".
- **Stage alone first.** If the stage isn't confirmed, ask it on its own and wait.
- **Goals and non-goals next, before the overview.** Only the few that will steer the
  decisions, not a restatement of the spec: three to five goals and three or four non-goals, each
  one short line, as two bulleted lists. Keep a number only when it decides a choice. For
  example: "Previews feel instant (under 1 s)", "Each library private to its owner, on every
  device", "Cheap and simple for one founder to run"; non-goals "Offline or native apps", "Built
  for large scale now". Ask the user to confirm or change them in the same message, as plain
  text with no question card, and end your turn to wait. The decisions that follow are judged
  against the confirmed goals, and the plan records them as confirmed goals.
- **Overview, as its own message, then stop.** About 120 words: "The system in plain words" in
  three or four sentences (what it is, its core piece, what sits around it, later pieces named
  by their feature), then the decisions ahead as a bulleted list, each the area and your lean
  in a few words. No table: the table of choices comes once, in the summary at the end (step
  4). Details belong in each decision. End the turn with a plain-text "Ready for the first
  decision?" so the overview isn't buried under it.
- **One decision per question card.** Never batch two decisions, even independent ones.
- **The comparison lives in the chat, not in the question.** The framing sentence and the table
  go in the message; the question is one short line with option labels of a few words. The
  question card may hide the message, so each option's description must stand on its own: one
  or two plain sentences saying what the option is, its main strength for this product and its
  main downside ("Python with Django: the strongest Korean and Cantonese romanization libraries
  and a built-in admin for takedowns; previews wait on the server, and the editor needs some
  separate JavaScript.").
- **Offer to explain more.** End each decision's options with "Explain more" ("Walk me through
  these options in more detail before I choose"), as long as the card has room for it. When the
  user picks it, give the fuller comparison: the table again with fuller cells and any rows the
  short version left out (effort to build, what the user would notice, supporting detail such as
  library names), then a paragraph per option in plain words on how it would work for this
  product, what the user and the founder would notice day to day, and what it would take to
  change later, with a concrete example from the spec. Then ask the same decision in plain text
  with no card, and end the turn, so the explanation isn't covered. Skip the option when the card
  is a single confirmation.
- **Short decision messages.** About 150 words before the card: one sentence on what's being
  decided and why it matters here, the table, and a one-line recommendation with its reason. The
  table has one column per option and three rows: good at, downsides here, cost and lock-in.
  Each cell is a phrase, about 12 words at most, naming only the point that decides it for this
  product ("Best romanization libraries"; "Every preview waits on the server"). Leave supporting
  detail (library names, how a piece works, sizes) to "Explain more". Add an "Also possible" line
  only for an unusual alternative the user is likely to ask about.
- **Product impact before technical detail.** Compare options by what the founder or user would
  notice: the spec's riskiest piece, speed on their devices, cost, effort to build, how hard it
  is to change later. Raise a technical detail (framework internals, runtime models) only when
  it changes one of those, and explain it in plain words when you do.

1. **Overview first:** the overview above, so the user sees where the session is going.
2. **One real decision per question,** in dependency order: language and framework (for a new
   product; hosting follows from it; it settles the screens too, so each option says whether
   pages come from the server or from a separate front-end app, and the front-end shape is never
   left for a later confirmation), hosting, data, sign-in, AI, analytics. A decision is real
   when more than one option would suit this product as scoped. For each, say in a sentence what
   is being decided and why it matters here; compare the conventional options that meet the goals in a
   short table with what each is good at, its downsides for this product (the recommendation's
   too), cost, and lock-in. Weigh how each would feel to the user (load and response times on
   their devices) alongside quality; mention it where the options differ, as a consideration
   rather than a constraint unless the spec sets a target. Recommend; and ask which the user wants,
   recommendation first, as a multiple-choice question where the tool offers one. Settle the
   technology before its vendor.
3. **Show every valid option; don't decide for the user.** The table holds every conventional,
   widely used option that meets the goals, including multi-part shapes such as a separate front
   end plus an API in another language. That shape belongs in the table when it combines
   strengths the product needs (for example, a rich touch UI plus a language with the best
   libraries for the core piece). Its extra parts (languages, codebases, deploys) go in its
   downsides row rather than ruling it out; simplicity decides the recommendation, not which
   options you show. Use "Also possible" only for unusual options, one line each. If only one
   option suits, state it with its downsides and confirm it; never add a weak alternative to
   fill a table. Features the
   spec defers or rules out (offline, native apps) are not options. The system shape is a
   question only when the product could reasonably take more than one.
4. **Group the easy ones:** technology or vendor choices that follow from the spec, earlier
   answers or existing code get one confirmation. The group holds only choices the user could
   reasonably make differently. These don't belong in it: standard practice (tests,
   environments, secrets handling), components the product doesn't need (background jobs,
   caching), later features that simply run inside the existing app (link import as part of the
   same server), implementation details (how a module is tested, where data files live), and
   safeguards (limits on fetching pages, crediting sources). Those go straight into the plan and
   show up in the final summary. If nothing qualifies, skip the group. Never put a real decision
   (one where more than one option would suit) in the group, and never put in it a choice the
   user skipped or deferred.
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
7. **When the user skips, says "decide later" or has no preference, don't decide for them.**
   Record the choice as open, with the point by which it must be settled and, for a vendor, the
   stand-in until then. Never fill it in with your recommendation, here or later in the session,
   the summary or the plan. Choices that depend on it stay conditional ("email sender: only if
   the sign-in pick doesn't send its own links"), not settled as if your recommendation won. If
   deferring isn't safe (the code would be built on that vendor from day one), say so once and
   ask again; if the user still defers, record it as a blocking open question.

Keep each decision to a sentence, a table and a one-line question, never dropping the downsides,
and don't re-explain an accepted choice.

### 4. Review

**Agent review.** Write the plan to `specs/product/architecture-plan.md` as Proposed, using
`templates/ARCHITECTURE_PLAN_TEMPLATE.md`. Then, without being asked and before showing the user
anything, review the written file as its own pass; checking while drafting doesn't count. Where
you can start a subagent, give a fresh reviewer only the spec, the plan and this checklist;
otherwise re-read the whole file yourself.

The review checks and cuts; it doesn't design. Fix only architecture gaps: a piece of data with
no owner, a critical flow that breaks, choices that don't fit together, a risk without a
safeguard, an entry point without a row. A finding below architecture level (how a limit is
counted, admin sign-in hardening, scrubbing error reports, per-failure responses) becomes one line
under "For engineering" in the plan's open-questions section, or is dropped. A finding that would
change anything the user chose becomes a question for the user review, never an edit. The
checklist:
- every critical flow walks through the diagram with a clear owner for each piece of data;
- the choices fit together (hosting runs the chosen database and runtime, sign-in fits data
  ownership) and nothing uses a vendor feature the plan says to avoid;
- every place untrusted input enters the diagram has an attack-surface row with a safeguard;
- each pillar and risk is covered or marked not applicable with a reason, and each deferred
  vendor or safeguard has a stand-in or interim boundary and a gate;
- it is right-sized, each fact appears once, and anything generic (true of any well-built app)
  is cut;
- the tech stack and key decisions read clearly on their own, without the rest of the plan;
- the plan is about 1,200–1,500 words; cut repetition and detail before anything else.

**User review.** Show a summary of about 250 words, written out in full in the turn's last
message. Lead with what the user has to do, because that is the point of the message:
- **Needs you:** approval, plus each question that needs the user's call (including any change
  the review proposed to their choices), and only the risks that need the founder to act or
  decide, such as arranging a legal review. Name what each one needs and by when.
- **For reference, below that:** the system in two or three sentences; the tech stack, one line
  per part, with deferred picks and their gate; and the review in one line ("found 6 things,
  fixed them; 3 noted for engineering"). Other risks stay in the plan: engineering builds and
  checks their safeguards, and the launch audit checks them again, so the summary doesn't list
  them.

Ask for approval or changes. Handle a change as in the guided session and show the summary again.
Don't mark the plan Approved or hand off until the user approves the choices and every blocking
question.

### 5. Hand off and keep current

Mark the plan Approved, give the user its path and the open questions, and recommend running
`/product-engineering` when they are ready; don't invoke it. Engineering builds against the plan
without re-asking settled choices or building deferred work early, records durable decisions as
ADRs, and updates the plan's Status. A deferred component is not drift because it is unbuilt.

For a checkpoint, keep the approved plan and add a dated entry under **Architecture impact
reviews**: what changed and why, what it affects, and what it replaces. Ask the user to approve
only new or changed choices. Once approved, update the affected sections so the plan stays the
current intended system, and keep the previous decision in the review entry or a superseding ADR.
Never rewrite an approved ADR.
