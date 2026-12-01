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

## Purpose

Help a founder, often non-technical, make the few hard-to-reverse technical decisions
consciously before building starts, and record them so engineering builds on them without
asking again. That is four jobs:

1. **Surface the real decisions** and put the realistic options in front of the user in plain
   words, so they choose rather than inherit a default.
2. **Record each decision once:** what was chosen, why for this product, the main alternative,
   and the cost to reverse. What the user deferred is recorded as deferred.
3. **Flag the risks that need a gate:** what must be true before which use, and who must act.
4. **Stop at the architecture level.** How to build it, test it and design its details is
   `product-engineering`'s job.

The bar is a system that can safely go live for the users and stage in the spec. At Finding PMF,
real users' data and accounts are protected and failures are recoverable; at Growth, delivery and
on-call are repeatable; at Scale, reliability, security and cost are actively managed. Nothing
beyond what the stage needs.

**Security baseline.** Most of it can wait until just before going live; only what is costly
to retrofit comes first.
- **From the first build:** the owner of each kind of user data is decided and carried in the
  data (an owner on every record), with where it will be enforced (on the app server, or in the
  database's own access rules when clients reach the database directly, as with Supabase or
  Firebase); and secrets and privileged keys stay out of the code, the browser and any mobile
  app build, since a leaked key can't be taken back.
- **Before real users or real data** (including any public deploy that holds real data): deny by
  default, so every way in requires sign-in unless the plan names it as deliberately public;
  ownership enforced for every table and file, and proven; abuse limits on each public entry
  point; the framework's built-in protections on unless a recorded reason says otherwise; and a
  check against a maintained standard (OWASP ASVS level 1 for a web or mobile app, higher if the
  risk calls for it), not a list of our own.

The plan records the deliberately public entry points and where ownership is enforced;
`product-engineering` builds the first part from the start and gates real users on the second,
and `product-launch-audit` checks both against the running code.

The plan, `specs/product/architecture-plan.md`, is the intended system. `product-engineering`
builds against it and keeps `specs/engineering/` describing what actually shipped;
`product-launch-audit` checks the running app. An approved plan is not evidence that anything
shipped or is safe to launch.

## When to use

- **New product:** once its core journeys are clear, before the first implementation plan.
- **Checkpoint:** before a change to a system boundary, data ownership or sensitivity, sign-in,
  an external service or model provider, deployment, reliability needs, or a material cost; when
  the product stage changes; or when an open question or deferred pick reaches its settle-by
  point.
- **Existing product without a plan:** establish a baseline from the shipped system before a
  cross-cutting change.

Not for routine features inside established boundaries.

## What counts as an architecture decision

A choice belongs in this session and the plan when it **shapes the system and is costly to
change later**: the language and framework (including whether screens come from the server or a
separate front-end app), the hosting shape, where data lives and who owns it, sign-in, and
anything that crosses a trust boundary (AI providers, fetching other people's pages, content
shown to strangers). Vendors for those parts belong too, and so do the safeguards a specific risk
needs.

These don't belong, in the conversation or the plan:
- **Standard practice** any competent engineer follows without being told: writing tests, CI,
  keeping secrets out of code, HTTPS, code review.
- **Design below the architecture:** endpoint lists, table schemas, step-by-step flows, build
  order, how a limit is counted, per-failure responses.
- **How engineering works:** how many tests or which kinds ("one end-to-end test"), CI steps,
  library settings. Say what must be true ("the digest logic is tested against the spec's edge
  cases"), never how to get there.
- **Things the product doesn't need** (background jobs, caching) and later features that simply
  run inside the existing app.
- **What the spec already owns**, such as goals in full detail and metrics.

The test for any line: would a competent engineer building this product do it differently
without being told? If not, leave it out. Capturing every important decision matters more than
brevity, but nothing below the line above should crowd them out.

## Principles

- **Favor simplicity in the recommendation, not in what you show.** Recommend the simplest whole
  system that meets the goals at this stage; each extra service, deploy, language or layer has a
  cost, so name the goal that needs it. Keep to well-trodden shapes: usually a web app with a
  server, one managed database as the source of truth, and standard sign-in. When the product
  gives a reason to choose (bilyrics' romanization depends on Python libraries), show every
  conventional option that meets the goals, including multi-part shapes such as a separate front
  end plus an API in another language when it combines strengths the product needs; its extra
  parts go in its downsides. When nothing in the product favors one option, there is nothing to
  choose: propose the common default (for example TypeScript and Postgres) and let the user
  change it.
- **Don't reshape the system around a risk.** A risk, an open legal question or an uncertain
  constraint gets ordinary controls (what is stored, who can see it, retention, takedown) and a
  gate, and goes to qualified review. If a risk seems to demand an unusual design, show the
  conventional option beside it with what each costs, and let the user choose.
- **Technology first, then vendor.** The technology is what the code depends on ("a relational
  database through an ORM") and changes only through a review. The vendor ("Postgres on Neon")
  is swappable unless the code uses its own features, so each vendor names what to avoid.
- **The user decides; the plan records.** Never fill in a choice the user skipped, deferred or
  had no preference on, and never change one they made without asking. Each outcome appears once
  in the plan.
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
- **Existing code:** read manifests, framework and deployment config, database and auth setup,
  and `specs/engineering/`. Note what is verified and how; never infer a stack from skills or
  docs that don't describe the shipped app.
- **Existing plan:** start with what it left open (open questions, deferred picks and
  safeguards, where the code now differs) and settle what the code or specs answer. Bring the
  rest to the user one at a time, most urgent first.

### 2. Think it through (before talking)

Work out the system privately first, so the conversation only carries real decisions.

- **Shape:** one diagram of actors, components, data stores and what each owns, external
  services and what crosses each boundary, and trust boundaries; three to five critical flows.
- **The five pillars as prompts:** infrastructure and hosting; code quality and testing
  (module boundaries, core logic versus adapters, how AI output is evaluated if any); security
  and data (source of truth, ownership and access, sign-in, retention and deletion, data sent to
  third parties); observability and cost; failure and rollback. Decide what the stage needs and
  name what would justify more. A pillar with nothing beyond standard practice gets one line.
- **Analytics.** The metrics are the spec's; don't restate them or define events. Decide only
  what the architecture owns: the tool, how events are tied to users (an account ID, never an
  email), the PII rules (what is never sent, what is hashed or truncated, enforced through the
  tool's settings), and when events must arrive (default: the hypothesis metric's before real
  users). Recommend a hosted product analytics tool, or "choose before real users". Your own
  events table is uncommon; recommend it only when data can't go to a third party or no tool
  answers the question at a reasonable cost. Session replay and acquisition tracking are off
  unless they answer a real question, with replay off for real users until masking is verified.
- **Risks and safeguards.** From the spec and the data flows, identify the risk profiles that
  apply (generative AI, personal or sensitive data, payments, healthcare, copyrighted or
  user-posted content, consequential decisions) and the main delivery risks. For each, the
  safeguard, how it is verified, and the use it gates; what can wait, with its interim boundary.
  For generative AI, see AI features below. Flag where qualified legal or domain advice is
  needed. When the spec involves regulated data (health, payments, children's or financial data),
  gate real data on a qualified compliance review of the whole design, besides any vendor
  agreements, and never call the design compliant. A deferral never overrides a guardrail.
- **AI features.** For each feature that calls a model, decide what shapes the system and record
  it: what data goes to the provider, and its retention and training terms; whether the model only
  suggests or also acts, and if it acts, which tools and permissions it gets (the least the
  feature needs); where a human approves, at minimum before anything irreversible (send, delete,
  pay, publish); what users see and what the app falls back to when the model is wrong, slow or
  unavailable; a cost ceiling per user or per day, so a loop or abuse can't run up the bill; and
  the quality bar before release (what "good enough" means for this feature, not how it is
  tested). Never let one feature combine private data, untrusted content (web pages, emails,
  uploads, other users' text) and a way to send data out, without a human approving each send:
  injected instructions in the untrusted content can make the model leak the data. Gate real
  users on the quality bar and the approvals being in place.
- **Attack surface.** Start from the security baseline above. List each place untrusted input
  enters (public or signed-out endpoints, sign-in, content one user shows to others, URLs or files
  the server fetches for users, webhooks, model prompts), who can reach it, what it can touch, and
  its safeguard, as risk rows. Prefer frameworks whose defaults handle the common attacks; turning
  one off needs a recorded reason. Name the standard for engineering and the launch audit to
  verify against, without copying it in.
- **Sort the choices.** A choice is a real decision only when something in this product makes
  the options differ in a way the founder would care about: a library the core piece depends on,
  a cost or budget limit, a risk, a constraint in the spec. Otherwise it's a default: the common,
  well-trodden pick (such as TypeScript and Postgres for a typical web app). Also sort out the
  low-stakes swappable vendors, the choices that follow from earlier ones, and what isn't a
  decision at all (see above). Only real decisions and low-stakes vendors become questions;
  defaults are proposed for the user to accept or change.

### 3. The conversation

Settle choices with the user in order, each step waiting for their answer:

1. **Stage**, on its own, if not already confirmed.
2. **Goals and non-goals:** three to five goals and three or four non-goals, one short line each,
   only those that will steer the decisions ("Previews feel instant (under 1 s)", "Cheap and
   simple for one founder to run"; "Offline or native apps"). Ask to confirm or change.
3. **Overview:** the system in three or four plain sentences; then the defaults you propose,
   one line each with a few words on why ("TypeScript with Next.js: common, cheap to host, nothing
   here needs another language"), which the user can change by saying so; then the decisions
   ahead as a short bulleted list with your lean on each. No table. End with "Change any of the
   defaults, or ready for the first decision?"
4. **The real decisions that shape the product, one per turn,** in dependency order among
   language and framework (which also settles the screens), hosting, data, sign-in and AI,
   skipping any that are defaults. Each: one sentence on
   what's being decided and why it matters here, a short comparison of the conventional options
   (good at, downsides here, cost and lock-in), and a one-line recommendation with its reason.
   Settle the technology before its vendor. If only one option suits, state it with its
   downsides and confirm it; never pad a table. Features the spec defers or rules out are not
   options.
5. **Low-stakes vendors, together in one question card** (email sender, error tracking,
   analytics tool, a search API for a later feature), one question each, each with "Decide
   later". The plan records each under "Defaults and smaller picks" in one line: why, the
   alternative and the cost to reverse.
6. **Anything that follows from earlier answers** and the user could reasonably choose
   differently gets one grouped confirmation; skip it if nothing qualifies. Defaults and grouped
   choices also go under "Defaults and smaller picks", one line each with their why. Never put a
   real decision, or one the user skipped, in the group.

**When the user changes something,** say whether it changes the vendor (Postgres to SQLite:
still relational) or the technology (relational to a document store) and what it costs, then
revisit only the choices it affects. If it conflicts with a safeguard, say so and offer the
closest choice that fits.

**When the user defers, skips or has no preference,** record it as open with its settle-by point
("choose before first deploy | the first unit that needs it | real users") and, for a vendor, the
standard stand-in until then (a local database, an auth library, an email stub); the code uses
only the standard interface meanwhile. Choices that depend on it stay conditional. If deferring
isn't safe because the code would be built on that vendor's own SDK or runtime from day one, say
so once and ask again; if the user still defers, record it as a blocking open question. A
deferred AI provider means re-running prompts and evaluations once chosen.

### 4. Write and review

Write the plan to `specs/product/architecture-plan.md` as Proposed, using
`templates/ARCHITECTURE_PLAN_TEMPLATE.md`. Size it to the product: a few hundred words for a
small one, around 1,500 for a larger one, as a guide; never cut a decision or its reasoning to
fit.

Then, before showing the user anything, review the written file as its own pass. Where you can
start a subagent, give a fresh reviewer only the spec, the plan and this checklist; otherwise
re-read the whole file yourself. The review checks and cuts; it doesn't design:
- every decision made in the session is in the plan, with why, the main alternative and the cost
  to reverse, exactly as the user chose or deferred it;
- every critical flow walks through the diagram with a clear owner for each piece of data;
- the choices fit together (hosting runs the chosen database and runtime, sign-in fits data
  ownership) and nothing uses a vendor feature the plan says to avoid;
- each of the five pillars (infrastructure and hosting, code quality and testing, security and
  data, observability and cost, failure and rollback) has its product-specific notes, or says
  "standard practice" when there's nothing specific;
- the security baseline holds: public entry points are named with their limits, and the plan
  says where ownership will be enforced, carried in the data from the start and enforced
  everywhere before real data;
- each AI feature records what it may do, where a human approves, its fallback, cost ceiling and
  quality bar, and none combines private data, untrusted content and a way out without approval;
- each risk and attack-surface entry has a safeguard and a gate; each deferral has a stand-in or
  interim boundary and a settle-by point;
- nothing from "what doesn't belong" above is in it, and each fact appears once.

Fix architecture gaps. Put a finding below architecture level as one line under "For
engineering", or drop it. A finding that would change anything the user chose becomes a question
for them, never an edit.

### 5. Approval and hand-off

Show a summary led by what the user has to do:
- **Needs you:** approval; each question that needs their call (including any change the review
  proposed to their choices); and only the risks that need the founder to act, such as arranging
  a legal review, each with what it needs and by when.
- **For reference:** the system in two or three sentences, the tech stack one line per part
  (deferred picks with their gate), and the review in one line ("found 6 things, fixed them; 3
  noted for engineering"). Other risks stay in the plan for engineering and the launch audit.

Handle a change as in the conversation and show the summary again. Once the user approves the
choices and every blocking question, mark the plan Approved, give its path and the open
questions, and recommend `/product-engineering` when they're ready; don't invoke it. Engineering
builds against the plan without re-asking settled choices or building deferred work early,
records durable decisions as ADRs, and updates the plan's Status. A deferred component is not
drift because it is unbuilt.

**Checkpoints:** keep the approved plan and add a dated entry under **Architecture impact
reviews** (what changed and why, what it affects, what it replaces). Ask the user to approve
only new or changed choices, then update the affected sections so the plan stays the current
intended system. Keep the previous decision in the review entry or a superseding ADR; never
rewrite an approved ADR.

## How to talk to the user

These come from watching real sessions go wrong:

- **Question cards can cover the message before them,** so the user may never see it. Whenever
  the user must read something to answer (goals, the overview, a grouped confirmation, an
  explanation, the summary), write it in full in the last message of your turn and ask in plain
  text with no card. Never refer to it as "listed above". Use a card only for a choice whose
  options make sense on their own.
- **On a card, each option stands alone:** one or two plain sentences on what it is, its main
  strength for this product and its main downside. End a decision's options with "Explain more"
  when there's room.
- **"Explain more"** gets the fuller comparison: the table with fuller cells and any rows the
  short version left out, then a paragraph per option on how it would work for this product,
  what the user would notice day to day, and what it would take to change later, with an example
  from the spec. Then ask the same decision again in plain text.
- **Keep messages short.** Word counts are guides, never limits: about 120 words for the
  overview, about 150 for a decision before its question, about 250 for the approval summary.
  Go over when a decision or its reasoning needs it; never drop a downside to fit. A decision
  message is the framing sentence, a table whose cells are a phrase each, and the
  recommendation. Library names and how a piece works go in "Explain more". Lead with
  product impact (the spec's riskiest piece, speed on the user's device, cost, effort, how hard
  it is to change) and raise a technical detail only when it changes one of those, in plain
  words.
- **Don't re-explain an accepted choice.**
