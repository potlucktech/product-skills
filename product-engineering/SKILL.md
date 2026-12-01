---
name: product-engineering
description: >-
  Spec-driven dev loop. One-time setup (guardrails, CONFIG.md, approved service readiness), then
  milestone planning with every unit contract written upfront (automated T tests, manual E2E M
  walkthroughs, analytics events), ADRs, test-first build, an independent maker/verifier gate,
  and living-spec sync. Guardrails are locks, scaled by per-unit risk. Use when planning,
  developing, testing, refactoring, or verifying features and subsystems.
---

# product-engineering

Turns ad-hoc coding into a repeatable spec-and-test-driven loop.

**Roles in plain language:** The orchestrator coordinates planning and the workflow. The
**maker** (`loop-maker`) is a separate AI agent that writes tests first and builds one planned
unit; for high-risk units, `loop-maker-high` does the same job. A separate **verifier** checks
the work, and a **scribe** updates the documentation after verification. When introducing
these roles to the user for the first time, briefly explain what each does rather than assuming
the names are familiar.

| Phase | Goal | Run by | Leave when |
| :--- | :--- | :--- | :--- |
| 0 Setup (once per repo) | Locks exist; service readiness and any approved deferrals are recorded | Orchestrator + human | Guardrails pass and readiness is explicit |
| 1 Plan | Every unit contract written | Orchestrator | `check_loop.py plan` clean; user approves |
| 2 Decide | Non-obvious choices recorded as ADRs | Orchestrator | User aligned; ADR written |
| 3 Tests first | T tests exist and fail for the right reason | `loop-maker` | Red |
| 4 Build | Contract satisfied, code simplified | `loop-maker` | Green; lint and format clean |
| 5 Verify | Independent audit | `loop-verifier` | PASS; fingerprint unchanged |
| 6 Spec sync | Specs match shipped code | `loop-scribe` | Specs updated; user reviews diff |

Phases 3–6 repeat for each unit, in plan order.

---

## Core Tenets

1. **Plan everything, build in priority order.** Pre-document every unit contract in the milestone before writing Unit 01 code (Phase 1), so early decisions don't box in later units. Build order: walking skeleton → P0 → P1 → P2, with an optional reporting unit last. Each unit leaves the app runnable and testable.

2. **Four test tiers, automated first.** Full rules: [Test tiers](references/test-mapping-guide.md).
   - **Unit, integration, end-to-end** (T tokens): run on every `TEST_COMMAND`, nothing leaves the machine. End-to-end means the real app in a real browser (Playwright or equivalent) with outside services stubbed; behavior that only exists in a browser (focus, keyboard, JS state, layout, accessible names) is covered here, never by source-text assertions. Every journey unit automates its happy path end to end.
   - **Live**: real dev/sandbox services. **Free** live checks are automated T tests that run on every `TEST_COMMAND`, limited to `LIVE_ALLOWED_HOSTS`. **Paid** ones (LLM credits, SMS, paid APIs) and ones a program can't do (a real phone, a real inbox) are manual `[Live]` walkthroughs with a stated cost.
   - **Manual walkthroughs (M1..Mk)**: exact user actions, expected look, error recovery. They cover what automation can't judge and act as a human sanity pass over key flows the end-to-end tests already automate.

3. **Seams and determinism.** Domain logic lives in isolated core modules (`lib/`, domain packages, core models). Route handlers, API endpoints, and CLI tools are thin adapters. Multitenancy, permissions, and scoping are enforced at the data-access seam, so unscoped leaks are structurally impossible.

4. **Maker never self-approves.** A separate verifier audits mechanical CI facts, test fidelity, manual E2E repeatability, and acceptance criteria (Phase 5).

5. **Docs by lifecycle.**
   ```
   active/                       # work in progress
     NN-<milestone>/
       plan.md                   # roadmap + status tracker
       units/NN-<slug>.md        # unit contracts
   specs/                        # product intent, architecture baseline, and shipped system
     README.md                   # index: system overview, links to both halves
     product/                    # product scope and approved architecture (may describe future intent)
     engineering/                # shipped how: one file per layer/subsystem, never per milestone
   history/                      # append-only record of change
     decisions/NNN-<slug>.md     # ADRs
     milestones/NN-<milestone>/  # finished active/ folders, moved here intact
   ```
   - Milestone plans and unit contracts live in `active/`; product scope and the approved architecture plan live in `specs/product/` and can describe future intent. Clearly distinguish target, dated implementation status, and historical findings.
   - `specs/engineering/` describes shipped behavior, not roadmaps or unbuilt features. Gaps between intent and reality go under **Known Gaps**. A spec outlives the milestone that created it.
   - ADRs are written when the decision is made, never edited once accepted; a new ADR supersedes an old one. Finished milestone folders are frozen.
   - **Git without GitHub** (`GITHUB_SETUP: later`): one commit per unit straight on `main`, made at its checkpoint without asking: a local commit is a save point, not a release. No branches, since nothing deploys from them. The release is the human's deploy; when they confirm one, tag that commit `release-YYYY-MM-DD` so the last live version is easy to find.
   - **Git with GitHub**: each milestone is built on its own branch, `milestone/NN-<slug>`, cut from the deploy branch (`deploy_branch` in `.agent/guardrails.json`, usually `main`) once the plan is approved, or from the previous milestone's branch while that one is unmerged. Its first commit is the approved plan, contracts and ADRs. Each unit is one commit on it, pushed at its Phase 6 checkpoint; with `AUTO_COMMIT: false` (the default) the checkpoint asks first. The first push opens one pull request for the milestone, and later pushes update it. Merging that pull request is the release, so the agent asks before merging it (see **Merge, with GitHub**, Phase 6) and can't push the deploy branch directly. Also denied, because git can't undo them: force-push, `reset --hard`, `clean -f`, and secrets or user data entering a commit.

6. **Measure what the spec names.** The metrics come from the product spec's metrics section, led by the hypothesis metric; the approved architecture plan sets the tool, PII rules and when it must be live. No event without a reader: only units that produce a planned metric emit events, and a dropped metric's events and tests are removed with it. Account setup can wait (Phase 0 asks); the P0 checkpoint is the gate, with the hypothesis-metric events arriving before real users. Replay only when the plan includes it. Full rules: [Analytics](references/analytics.md).

7. **Guardrails are locks, not prompts.** Lock only what git can't undo; everything else gets a check. Every unit has a **Risk** (low / medium / high, from blast radius and reversibility; unsure means higher) and a **Guardrails ADR**: low cites the baseline ADR; medium, high, and any design-system change write their own. Higher risk means more locks and a stricter verifier. Runtime locks for AI features in the app are built by the unit that adds them and audited at launch by `product-launch-audit`. Full rules: [Guardrails](references/guardrails.md).

8. **Roles at model tiers, not model names.** `CONFIG.md` maps tiers to each tool's models; `scripts/gen_guardrails.py` writes one subagent per role with its model.

   | Role | Phases | Tier | Gets |
   | :--- | :--- | :--- | :--- |
   | Planner / orchestrator (main session) | 0–2, then spawns the rest and relays `BLOCKED:` questions to the user | top | Everything |
   | `loop-maker` (`loop-maker-high` for high risk) | 3–4 | mid (high risk: top) | Contract path only |
   | `loop-verifier` (`loop-verifier-strict` for medium and high risk) | 5 | mid (medium/high: top) | Contract path, diff, `check_loop.py` JSON |
   | `loop-scribe` | 6 | small | Contract path, verdict table, diff |

   Planning errors compound across every unit, so planning gets the top tier; the build spends the most tokens, so it gets mid. Never put the verifier below mid: a weak verifier approves what it's shown. Tests are never written at the small tier. Name roles in prompts and docs, never models. If the main session runs below `PLANNER_TIER`, say so before Phase 1. Codex agents use underscores (`loop_maker`).
   - **No subagent tool?** Stop and ask the user to run that role in a fresh session on the role's model, given only that role's inputs. Never run a role inline, least of all verification.
   - **On Codex**, a subagent can't be made read-only: medium- and high-risk verification runs in a fresh `codex --sandbox read-only` session instead ([Guardrails](references/guardrails.md#setup-once-by-a-human-in-phase-0)).

9. **A change ships with its ripple.** When a written spec, contract, schema, rule or event changes, grep every name it renames or redefines across `specs/`, `active/` and `history/decisions/`, fix every hit in the same pass (accepted ADRs get a superseding ADR, not an edit), then re-run `check_loop.py plan`. Never hand the leftovers back as a question.

---

## Phase 0: Setup (once per repo)

Do not repeat completed setup. `check_loop.py guardrails` verifies guardrails, not service
credentials, live verification, or launch readiness; assess these separately. A user-approved
service deferral must be recorded in `CONFIG.md` or another project setup record with offline
coverage, blocked live checks, and its release gate, then carried into the milestone and affected
contracts during planning. Analytics is simpler: `ANALYTICS_SETUP: later` is enough, and the P0
checkpoint is its gate. So is GitHub: `GITHUB_SETUP: later` is enough, and its gate is the first
unit that deploys from it, or the P0 checkpoint, whichever comes first. Never defer the dev-time locks or bypass a safety gate.
Before selecting or configuring services, read the approved
`specs/product/architecture-plan.md`; if there is no approved baseline, stop and ask the user to
run `/product-architecture` first (for an existing product, establish the shipped-system baseline).
Do not invoke it automatically or select services based on setup defaults. Resume only after the
approved baseline is available.

1. **Config**: copy `CONFIG.example.md` to the repo root as `CONFIG.md` (not into the skill folder, which may be a symlink shared across repos). Set the commands, paths, breakpoints, and analytics fields for this stack (blank while analytics setup waits). Once GitHub is set up (now or later), ask whether each finished unit should be pushed to the milestone branch automatically or after they say so at its checkpoint, and record `AUTO_COMMIT` (`true` or `false`); don't leave the default unasked. Ask which branch their host deploys from (or will), so the human sets `deploy_branch` when running the guardrail generator below.
2. **Git** (required; GitHub isn't): git is how every unit can be undone and how `check_loop.py` and the verifier see what changed, so there is no setup without it. Run `git --version`. If it's missing, stop and give the user the install steps for their OS: on macOS, run `xcode-select --install` and accept the prompt (or install from git-scm.com); on Windows, Git for Windows from git-scm.com with the default options; on Linux, the distro's package (`sudo apt install git`). Then `git init` here yourself if there's no repo, and set `user.name` and `user.email` for this repo if they're unset (ask for the name; the email can be any address the user picks). Explain nothing about git beyond this: from here on the agent handles it.
3. **Guardrails** (a human runs it; the generated files are protected from the agent): `scripts/gen_guardrails.py --init --git-hook`, plus `--ci` once GitHub is connected; then commit everything as the repo's first commit. Set `deploy_branch` to the branch the host deploys from and `adr_required_paths` to where this repo's design system lives. The agent drafts the **baseline guardrails ADR** (`templates/GUARDRAILS_ADR_TEMPLATE.md`). Details: [Guardrails](references/guardrails.md).
4. **Human-only steps**: stop and ask, with exact instructions. Never work around a missing one.
   - **Dev credentials only on this machine and in this repo.** Tell the user plainly: assume the agent can read any file or variable here, so never put a production key, host token or cloud credential where it runs. Production credentials live in the host's dashboard. A dev database login without `DELETE`/`DROP`.
   - **GitHub**: ask whether to back the code up to GitHub now or later, and record `GITHUB_SETUP`. Later is a normal choice: units are then committed locally, which still gives undo and the commit checks. What waits is the off-machine backup, the CI copy of the guardrail checks, and pull requests. If now, or when its gate comes: the user creates an empty private GitHub repository and, with exact commands from you, adds it as `origin`, re-runs `gen_guardrails.py --git-hook --ci`, commits the workflow and pushes `main` themselves (the agent can't push the deploy branch). Then set `GITHUB_SETUP: now` and ask the `AUTO_COMMIT` question.
   - **Analytics**: ask whether to set up the planned tool's accounts now or later, and record `ANALYTICS_SETUP`. Later is a normal choice, not a blocker. If now: dev and prod projects and keys, plus dev read-back access ([Analytics](references/analytics.md#phase-0-set-up-now-or-later-human-only)).
   - For each outside service the app uses: the dev/sandbox credentials needed for its live check, unless explicitly deferred by the user. For free services, also request a **read-only, narrowly scoped dev credential** so tests can read back what arrived. Their hosts go in `LIVE_ALLOWED_HOSTS`. Paid services get a spend limit on their dev key and never go on that list ([Test tiers](references/test-mapping-guide.md#when-live-tests-run)).
5. **Check**: `check_loop.py guardrails` returns `"ok": true`. Phase 1 doesn't start until it does.

---

## Phase 1: Milestone Plan & Unit Contracts

1. **Frame the product and stack**
   - Read `CONFIG.md`, the approved `specs/product/architecture-plan.md`, and `specs/engineering/` for the target, actual stack and storage. If no approved baseline exists, stop and ask the user to run `/product-architecture`. Reuse approved decisions without asking again; surface a conflict between the baseline and shipped code for review, not silent replacement.
   - Read `specs/product/`: prioritized scope and tier-tagged flows (F1..Fm `[P0|P1|P2]`). If it doesn't exist, define them with the user first: outcomes, user stories, out-of-scope boundaries, and a tier per flow (P0 = the flows that test the riskiest assumption).
   - Frame tradeoffs as user gains vs. losses and concrete engineering cost. If non-obvious architectural forks exist, **ask the user first** with concrete options.
2. **Sequence the units** to cover **every** P0–P2 flow, in this order:
   1. **Walking skeleton** (`infra`): app shell, data layer, one end-to-end round trip, tests and lint running. Only what every journey needs. For a provider pick the plan defers, build against its stand-in through the standard interface (plain SQL through the ORM, the auth library), never one vendor's features. Verify the git repo (and the remote, if GitHub is set up), secrets handling, rate limits on public and login endpoints. If analytics is set up now, install the tool, the `track()` wrapper with the PII rules, and the test kit ([Analytics](references/analytics.md#phase-1-where-analytics-goes-in-the-plan)). From the start, follow the architecture plan's security baseline for what is costly to retrofit: every record of user data carries its owner, and secrets and privileged keys stay out of the code and any client build. The rest of the baseline (sign-in on every entry point except the plan's named public ones, ownership enforced and proven for every store where the plan says, abuse limits on public paths, framework protections on, a check against the plan's standard) is a gate before real users or real data, at the latest the P0 checkpoint; plan it as a unit, and until then keep the app off the public internet or on test data only. Add a **dev-only sign-in bypass** when needed for walkthroughs ([Guardrails](references/guardrails.md#dev-only-sign-in-bypass)); cite the baseline guardrails ADR separately from any unit-specific ADR. An error tracker is not automatic; follow the approved architecture and require review before adding a new provider or processor.
   2. **Load-bearing decisions** also go in the skeleton, even when the feature using them is P2: choices expensive to retrofit (data scoping key such as `owner_id`/`tenant_id`, ID scheme, sync model, auth seam as an interface). One ADR each.
   3. **P0 journeys**, then **P1**, then **P2**. Feature-specific infrastructure (external API seam, eval harness, invite tables, scheduler) arrives just in time, as an `infra` unit right before the first journey that needs it. Each provider pick the plan defers gets a **Connect <provider>** `infra` unit right before its gate (the first deploy, or the first unit that needs the real service): ask the user to choose the provider and set up the account at its start, swap the stand-in for it, and prove the round trip against it. If the plan still says "choose before" and the user wants a recommendation, ask them to run `/product-architecture` for a focused review. If analytics setup is `later`, the **Analytics instrumentation** unit is the last P0 unit ([Analytics](references/analytics.md#phase-1-where-analytics-goes-in-the-plan)). Every unit that deploys to production or changes production data follows [Production data](references/guardrails.md#production-data).
   4. **Reporting** (optional, last): only when the plan names reports or dashboards the analytics tool doesn't provide.
   - Every unit leaves the app runnable and states what a human can try once it ships. Infra units prove themselves through the skeleton's round trip or a runnable harness, never "nothing visible yet."
   - Before sequencing: read the approved `specs/product/architecture-plan.md` and current `specs/engineering/`. For a new or changed decision affecting product stage or scale, data ownership, sensitivity or access, integrations, model providers, deployment, recovery, material cost or a foundational boundary, stop and ask the user to run `/product-architecture` for a focused review before continuing. In the milestone plan link the baseline, map relevant choices to use in the initial delivery / later unit or later milestone / not applicable, state interim safeguards and release/usage gates, and explain why it remains sufficient. Map applicable risk-profile safeguards and proportionate AI evaluations to units and tests before the relevant use; record deferred safeguards, interim boundaries, owner and trigger. Do not enable a gated use until its prerequisites are verified. A component serving a later need is not required in earlier units; if its flow is in this milestone, still plan its unit in sequence. Carry only unit-relevant boundaries and gates into each contract and link the baseline.
3. **Write every contract** with `templates/UNIT_TEMPLATE.md` at `active/NN-<milestone>/units/NN-<slug>.md`. No placeholders. Fill `Type`, `Serves` (flows), `Tier`, `Risk`, `Guardrails ADR`, and **Living Specs Affected** (which `specs/product/` and `specs/engineering/` files it will create or update). Write `active/NN-<milestone>/plan.md` with `templates/PLAN_TEMPLATE.md`.
4. **Find the scenarios**
   - **Read `references/scenarios.md` before writing any T or M scenario.** Walk each flow across its 8 dimensions: Actor/Auth, Flow Paths/Abandonment, Data Volumes/Zero State, Input Boundaries, AI Failures, Human Agency/Recovery, Network/Concurrency, Platform/A11y.
   - **Read `references/test-mapping-guide.md` to place each one**: T or M, and which tier (unit, integration, end-to-end, live). Prefer automated; manual only for human judgment, paid calls, or what a program can't do.
   - Fill the **Scenario Coverage** table: each dimension lists its T/M tokens or a one-line reason it's skipped, and **Tiers used** names any tier skipped and why. Consider every dimension; don't test every one.
   - **Clarification gate**: if expected behavior is ambiguous or has several valid UX readings, **stop before writing contracts** and ask the user (protocol: `references/scenarios.md` §2). Never guess product behavior.
   - **Part A, T scenarios**: deterministic logic, dirty payloads, schema repair, boundary inputs, security invariants. Every journey unit has an end-to-end happy-path T (`(e2e)`). Every unit that calls a free outside service has a `[Live]` T (`(live)`). Once ownership is enforced, any unit that reads or changes account-owned data, at any risk level, has a T proving one account can't read or change another's. Medium and high risk add a `[Guardrail]` scenario per lock (the blocked action stays blocked); high risk adds an `[Abuse]` scenario (injection, wrong-tenant access, replay).
   - **Part B, M scenarios**: key flows, mobile/responsive states, error recovery and human override. Every step must be doable by a person once this unit ships; a step that needs a later unit, an account or key the human doesn't have yet, or a particular time of day moves to the unit that makes it doable (or uses a dev override). UI walkthroughs name their expected look: the mock frames for the screens they cover plus a short "what to look for" list. Paid or non-automatable live checks are `[Live]` walkthroughs that state their cost per run and when they run.
   - **Part C, Instrumentation**: the planned-metric events this unit produces, each with its metric, plus an `[Instrumentation]` T scenario; `None` for units that produce none ([Analytics](references/analytics.md#unit-contracts-part-c)).
   - Format for all three: `UNIT_TEMPLATE.md`. UI units: follow `VIEWPORT_BREAKPOINTS` and `PARITY_REFERENCE_URL` in `CONFIG.md`.
5. **Check seams and dependencies**: does each unit get the schema or seam it relies on from an earlier one? Resolve schema, API, or contract conflicts before any code. Manually check the architecture baseline link, approval, milestone mapping and each contract's relevant boundaries and gates; the plan validator does not verify them. Then run the validator and fix every error it reports:
   ```bash
   python .claude/skills/product-engineering/scripts/check_loop.py plan
   ```
6. **Checkpoint**: present the plan, contracts, and ADRs; pause for approval to build. **High-risk units** pause again before their build: present the design and the locks, and get approval.

---

o ## Phase 2: Architectural Decision Gate

1. **Triggers**: framework or runtime choices, schema migrations, third-party API providers, security boundaries, deliberate cuts of planned scope, and guardrails: the baseline in the skeleton, one ADR per medium- or high-risk unit, any loosening of a lock or lowering of a risk level (a new ADR superseding the old one), and design-system changes (tokens, type, color, spacing, global styles, shared components) at any risk level. UI copy needs none.
2. **Align, then write**: honor decisions already approved in the architecture plan; record an ADR when required without asking the user to choose them again. For a new or changed material choice, present options, user and technical tradeoffs, and a recommendation; obtain approval before changing the baseline. Once aligned, write `templates/ADR_TEMPLATE.md` at `history/decisions/NNN-<slug>.md`: context and problem, decision and how its boundary is enforced, alternatives rejected and why, consequences and accepted costs.
3. **Infrastructure chosen** (host, cloud, database service, infrastructure-as-code tool): list its destructive commands (delete, destroy, down, reset) and check `denied_bash_patterns` in `.agent/guardrails.json` covers them. Anything missing goes in the ADR as a lock for the human to add ([Production data](references/guardrails.md#production-data)).

---

## Phases 3–4: Tests First, then Build (`loop-maker`)

For an existing active contract without an architecture link or relevant boundaries, the
orchestrator reconciles it with the approved baseline and updates the contract before spawning
the maker. Resolve any material conflict through the review and approval process; never alter
an accepted ADR or finished milestone.
Spawn a fresh `loop-maker` (`loop-maker-high` for high risk) with the contract path and nothing else from planning. If it returns `BLOCKED:`, put the question to the user, record the answer in the contract, and spawn a new maker.
The contract links the architecture plan. On a major decision or proposed change, the maker
consults it; for a conflict, an unapproved new boundary, or a changed ownership or cost
assumption, return `BLOCKED:` before implementing. The orchestrator asks the user to run
`/product-architecture` for a focused review and waits for approval where needed, then updates
the affected contracts and writes a new or superseding ADR when required. For an approved later
component, confirm its original need, boundary and cost assumptions still hold before building
it. Routine work within the contract needs no separate architecture review.

**Phase 3, tests first**
1. Tests go in `tests/<subsystem>/` or the configured test directory, named by token (`test_t1_happy_path`).
2. Unit, integration and end-to-end tests stub networks, third-party APIs (e.g. Resend, Stripe), clocks, and AI model calls (patterns: `references/test-mapping-guide.md` §3); they run fast and deterministically. Free live tests reach only `LIVE_ALLOWED_HOSTS` and skip-and-report without a dev key. The test network lock blocks everything else, and paid keys are stripped from the test environment ([Guardrails](references/guardrails.md#test-network-lock)). `TEST_COMMAND` runs every automated tier, so Phase 5 sees them all.
3. Run them and confirm they fail for the expected reasons.

**Phase 4, build**
1. Business logic, validations, and data models in pure core modules first. Keep deterministic rules out of LLM prompts and UI glue.
2. Thin adapters second: routes, controllers, templates, CLI. Enforce scoping at the data-access seam. Emit events through the single `track()` wrapper and add new ones to the catalogue with their metric ([Analytics](references/analytics.md#the-track-wrapper-and-test-kit)).
3. When a test fails unexpectedly, read the full output and trace the root cause before editing. No shotgun fixes. Never weaken a contract-mandated assertion to make it pass.
4. Once green, simplify the changed files: inline single-use wrappers, drop speculative abstractions and redundant comments. Re-run tests, then `LINT_COMMAND` and `FORMAT_COMMAND`.

---

## Phase 5: Independent Verification (`loop-verifier`)

1. Run `check_loop.py fingerprint`.
2. Spawn a fresh `loop-verifier` (`loop-verifier-strict` for medium and high risk). Its prompt gets only: the contract path, the `git diff` of the unit's changes, the `check_loop.py` JSON, and a pointer to [verification steps](references/verification.md). Never pass the maker's reasoning, summaries, or "known issues" notes. The verifier has no write tools, and the guard hook limits its Bash to read-only commands, `check_loop.py`, and `verifier_bash_allow`.
3. Free live tests run inside `TEST_COMMAND`. If an approved dev-only `ANALYTICS_ACCESS` (or the service's MCP) provides read-back without a separate credential, give the verifier the result labelled **semi-automated**; before accounts are set up, a skipped analytics `[Live]` test is reported unverified, not passed ([Analytics](references/analytics.md#verify-phase-5)). Paid `[Live]` walkthroughs are not run here: they run at the Phase 6 checkpoint, by the user or with the user's OK for that run.
4. When it returns, run `check_loop.py fingerprint` again. A different hash voids the verdict; re-run with a new verifier.
5. It returns the verdict table plus findings with a certainty of 1–10. Findings at 7+ block a PASS (5+ for high risk); 4–6 are listed as **Unverified**; below 4 are dropped.
6. **On FAIL**: a new maker gets the contract path plus the findings, then a **new** verifier re-runs the full gate. Don't reuse the old verifier or narrow its scope to the fixes. After 3 fix → re-verify cycles, stop and ask the user.

---

## Phase 6: Living Spec Sync (`loop-scribe`)

Spawn `loop-scribe` with the contract path, the verdict table, and the diff. Review its file list before the checkpoint. A unit isn't complete until this is done.

1. **Sync specs**: every file in **Living Specs Affected**, plus any other area the unit changed: `specs/engineering/<subsystem>.md` (`templates/LIVING_SPEC_TEMPLATE.md`) and, if requirements changed, the existing product spec in `specs/product/`. Preserve the existing product spec structure; do not require another skill's template. Engineering specs describe shipped behavior from code; where it differs from the contract or product intent, note the gap instead of rewriting approved product requirements to match the code. Update product intent only for an approved requirements change. Record non-obvious domain invariants in the engineering spec. Update `CONFIG.md` for tooling quirks, and `specs/README.md` when routes, modules, or env vars changed. Remove obsolete descriptions (no strikethroughs).
   Update the architecture plan's dated implementation status when it changes, and link shipped
   engineering details rather than copying them. A planned but unbuilt later component is not
   drift. Material decision changes require the focused review and approval above; preserve
   accepted ADRs and use superseding ADRs when needed.
   If the scribe returns `BLOCKED:`, resolve the mismatch or obtain the required review before
   retrying the sync; do not mark the unit complete.
2. **Update status**: tick acceptance criteria in the contract, update its row in `plan.md`, and note manual testing observations. **Last unit done**: `git mv active/NN-*/ history/milestones/NN-*/` in the same pass and repoint links to it (`check_loop.py plan` fails on a plan whose units are all done). The milestone is then ready to release: ask (**Merge, with GitHub** or **Release, without GitHub**, below).
3. **Reference screenshots (UI units)**: capture each page the unit's M steps cover at every `VIEWPORT_BREAKPOINTS` width (signed in through the dev bypass where needed) into `active/NN-*/units/NN-reference/`, and link them from the M step so the user has something to compare against.
4. **Checkpoint**: present user impact, modified files, test results, the verdict table, and exact M steps for the user, including any paid `[Live]` walkthrough with its cost. Then commit the unit and queue the next one for Phase 3.
   - **Commit, without GitHub**: stage the unit's files by path (never `git add -A`) and make one commit on `main` named for the unit, without asking. Don't mention git unless the user asks.
   - **Commit and push, with GitHub**: with `AUTO_COMMIT: false`, the checkpoint's decision is whether to commit and push this unit: *yes* or *not yet*. With `true`, do it without asking. Stage the unit's files by path (never `git add -A`), make one commit named for the unit, and push the milestone branch; the first push opens the milestone's pull request with `gh pr create`. Pushing the milestone branch never deploys, so never hold a commit for a later checkpoint. On *not yet*, leave the diffs and tell the user the next unit's changes will land in the same uncommitted working tree.
   - **Release, without GitHub**: at the same points as **Merge, with GitHub** below, say in plain words which units are ready and what's still unverified, and that releasing means deploying them. When the user says they've deployed, tag the commit (`git tag release-YYYY-MM-DD`). If the next step needs GitHub (its gate), ask them to set it up first (Phase 0).
   - **Merge, with GitHub**: merging the milestone's pull request is the release, so ask; don't assume the user knows a pull request is waiting. Ask when the milestone is complete, right after the Preview checkpoint go-ahead, and before starting a new milestone while an earlier one is unmerged; the user can also ask to release at any checkpoint. In plain words, say which units it holds, what's still unverified, and what merging does: before anything is deployed, it only updates `deploy_branch`; once the host deploys from it, those units go live. On *yes*, wait for CI to pass, then `gh pr merge --merge` (keeps one commit per unit) and say what was released. On *not yet*, record it in `plan.md` and ask again at the next of those points. Never push the deploy branch directly.
   - **End with the one decision the user must make now, or with nothing.** Don't append side items. Anything unresolved goes in the **Open Questions** section of the unit it blocks and is raised when that unit is next worked on.

---

## Where Work Stands

Don't make the user type phase commands. Inspect `active/`, `specs/`, and `tests/` and advance:
- `check_loop.py guardrails` fails → Phase 0; pause for the human-only steps.
- No plan → Phases 1–2; pause for approval.
- No approved architecture baseline, or a material architecture change → ask the user to run `/product-architecture` and stop before sequencing or building the affected work.
- `CONFIG.md` has no `GITHUB_SETUP` (set up before it existed) → `now` if the repo has an `origin` remote, otherwise ask (Phase 0), and record it.
- `GITHUB_SETUP: later` and the next unit deploys from GitHub, or the P0 checkpoint is next → ask the user to set up GitHub (Phase 0) before continuing. When it's connected mid-milestone, the remaining units go on a milestone branch cut from `main`.
- An earlier milestone's pull request still open and not declined at the last ask → ask whether to merge it before starting new work.
- Incomplete unit in `plan.md` → Phases 3–6 for it in one sequence, each through its role; pause at the Phase 6 checkpoint.
- **Preview checkpoint**: before the first unit that deploys to production or changes production data, pause. The user previews the app locally or on a preview deploy of the milestone branch, walks through every journey built so far, and finishes any pending manual (M) steps from earlier units. Production work starts only after they confirm, then ask whether to release (**Merge, with GitHub** or **Release, without GitHub**); what they find becomes fixes first.
- **P0 checkpoint**: after the last P0 unit, pause before any P1 work. If GitHub is still deferred, it's connected first (Phase 0): real users shouldn't depend on code that lives on one machine. The user runs the P0 journeys hands-on and the paid `[Live]` walkthroughs shipped so far, and confirms the hypothesis-metric events are arriving. Provider picks needed before real users must be chosen and connected; a P0 journey still running on a stand-in is not complete. If analytics isn't set up yet, ask the user to set it up now and report measurement as blocked; the checkpoint is not complete and P1 work does not start until the gate is met. Before real users, ask the user to run `/product-launch-audit` and wait for its results; do not invoke it automatically or bypass launch gates. If what they learn changes priorities, update the spec and re-run `check_loop.py plan`.

---

## References

* [Guardrails: locks, not prompts](references/guardrails.md)
* [Analytics: planned metrics, set up when needed](references/analytics.md)
* [Verification steps (Phase 5)](references/verification.md)
* [Scenario discovery and clarification](references/scenarios.md)
* [LLM and probabilistic failure archetypes](references/llm-failure-archetypes.md)
* [Test levels and mocking](references/test-mapping-guide.md)
