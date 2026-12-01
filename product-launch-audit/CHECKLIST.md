# Checklist by stage

Organised by the five pillars. Each stage includes the rows of the stages before it, and the
"any stage" sections always apply. Apply a row only when it fits the app (AI rows only if the
app calls a model, mobile rows only if there's an app) and list skipped rows with a reason. A
row marked **Blocks** stops the launch when it fails or can't be verified. This is a floor, not
a ceiling: flag any other security issue you notice.

## Product stages

Stages are about how proven the thing is: PMF is proving it works, Growth is proving it repeats,
Scale is proving it holds.

- **Finding Product-Market-Fit (PMF):** testing whether a specific group finds enough value to
  return, pay, or change its behavior, including pilots. Prioritize learning quickly while
  protecting users and their data.
- **Growth:** evidence that the product works for a group; the focus is acquiring and serving
  more of them reliably. Make delivery, support and operations repeatable.
- **Scale:** substantial or demanding usage where failures have broad impact, or multiple teams
  and stricter expectations. Manage reliability, security, cost and coordination.

These are not user-count thresholds. Judge actual risk: a small product with sensitive data may
need strong controls now; a popular simple one may not need elaborate infrastructure.

## 1. Infrastructure & hosting

| Stage | Check | Evidence | |
| :--- | :--- | :--- | :--- |
| PMF | Code is in a real git repo with a remote, not only an editor's or AI tool's history | `git remote` | **Blocks** |
| PMF | Hosting stays warm: a real visitor isn't left waiting through a cold start (unless the plan accepts it for this product) | host plan and config | |
| PMF | Database backups run on a schedule and live where a mistake in the app can't delete them | user's answer | **Blocks** |
| PMF | Deploy and cloud tokens are scoped to one environment; production tokens live only in the host's dashboard | user's answer | |
| Growth | Branch protection: nothing pushes straight to production | repo settings | |
| Growth | A staging environment that mirrors production | host config | |
| Scale | Every AI agent (coding agents included) has scoped, granular permissions, never blanket production access | agent config | |

## 2. Code quality & testing

| Stage | Check | Evidence | |
| :--- | :--- | :--- | :--- |
| PMF | One automated test covers the single most critical user flow, and the ownership rule is proven by a test that actually asserts it | test files | |
| PMF | The audit itself lists the handful of shortcuts that threaten stability, security or the next feature, ranked by risk with a rough size to fix. Not a pass/fail row: no file is required, and the list is never exhaustive | the code | |
| Growth | Tests cover the top flows; PR review is required before merge; CI runs the tests on every change | CI config, repo settings | |
| Growth | User flows are documented and test cases written up front | specs | |
| Scale | AI-written pull requests get an adversarial review from a separate agent session or a person; the author never reviews its own code | process | |
| Scale | Known tech debt has owners and rough timelines, wherever the team tracks work | user's answer | |

## 3. Security & data

### Security baseline (any stage, before real users)
*The same baseline `product-architecture` defines.*

| Check | Evidence | |
| :--- | :--- | :--- |
| No secret in the code or its git history, and no committed `.env`: environment variables only | gitleaks report (or a stated "history not scanned"); `git ls-files` | **Blocks** |
| No secret or privileged key reaches the browser or a mobile app build | client-visible variable names and where they're used | **Blocks** |
| Deny by default: every entry point requires sign-in unless the plan (or, without a plan, the product's purpose) makes it deliberately public | each route, server action and webhook, read with its middleware | **Blocks** |
| Object-level ownership: every piece of user data is checked against its owner, not just "signed in" (an endpoint like `/api/orders/123` must refuse someone else's 123). Enforced where the plan says: server checks, or database access rules such as row-level security on every table and bucket when clients reach the database directly. Identity comes from the session, never the request body | queries and access rules, table by table | **Blocks** |
| Public entry points have abuse limits: rate limits on sign-in and anything costly; webhooks verify their sender | limiter config; signature checks | **Blocks** |
| Session tokens are in an httpOnly cookie, not localStorage | auth setup | |
| Framework protections (output escaping, cross-site request protection, secure cookies) are on, or off with a recorded reason | framework config | |
| Dependencies are checked for known vulnerabilities and abandoned packages, with a committed lockfile | `npm audit` / `pip-audit`; lockfile | |
| AI coding tools work against seed or synthetic data, never a live copy of production | user's answer | |
| Checked against the plan's named standard (OWASP ASVS level 1 for a web or mobile app by default); entry points missing from the plan's attack surface are listed | the plan and the entry-point map | |

### Data and privacy

| Stage | Check | Evidence | |
| :--- | :--- | :--- | :--- |
| PMF | Where personal data is collected: a privacy notice, a way to delete an account and its data, and a stated retention | pages and routes | **Blocks** |
| PMF | Regulated data (health, payments, children's or financial data): the plan's compliance review is done before real data | user's answer | **Blocks** |
| PMF | Personal data sent to third parties (AI providers, analytics) is minimised; the providers' retention and training terms are checked and covered in the privacy notice | code, plan, privacy notice | |
| PMF | Analytics follows the plan's PII rules (account ID, never email or content); session replay is off for real users unless masking is verified | tracking calls, tool settings | |
| PMF | A third-party security audit has been considered, especially when raising money or holding sensitive data | user's answer | |
| Growth | Secrets are audited on a schedule, and CI scans every push for secrets | CI config | |
| Growth | Role-based access is enforced in code, not just hidden in the UI | permission checks | |
| Scale | A data governance and retention policy: what's collected, how long it's kept, who can access it, by sensitivity | policy | |

### AI features (any stage, only if the app calls a model)
*The same fields `product-architecture` records for each AI feature.*

| Check | Evidence | |
| :--- | :--- | :--- |
| Prompt injection: no feature combines private data, untrusted content (email, web pages, uploads, notes, tickets, other users' text) and a way to send data out, unless a human approves each send | the feature's inputs, tools and outputs | **Blocks** |
| You know exactly what each agent can read, write, delete or expose; the model gets only the tools and data its feature needs, scoped to the current user | tool definitions and what they reach | **Blocks** |
| Irreversible actions (send, delete, pay, publish) need a human's approval, bound to the exact action | the code path from model output to action | **Blocks** |
| A cost ceiling per user or per day, a bound on any tool loop, and a hard spending cap at the provider | code limits; user's answer | **Blocks** |
| What users see when the model is wrong, slow or unavailable | error and timeout handling | |
| The plan's quality bar has evidence before real users | evaluation results | |

## 4. Observability & cost

| Stage | Check | Evidence | |
| :--- | :--- | :--- | :--- |
| PMF | Error tracking is wired up, so crashes surface on a dashboard, not from an angry user | error tracker setup | |
| PMF | Every paid API has a provider-enforced hard spending cap (alerts alone are not a cap) | user's answer | |
| PMF | The spec's hypothesis metric can be measured before real users | tracking calls | |
| Growth | Uptime monitoring, with alerts going to a channel the team actually watches | monitoring setup | |
| Growth | Cost is visible by feature; analytics show key events and where people drop off | billing, analytics | |
| Scale | Each task uses the cheapest model tier that's good enough, escalating only when it fails | model calls | |
| Scale | Someone owns the budget and knows the monthly number across hosting, database and usage-based tools | user's answer | |

## 5. Failure & rollback

Three questions, decided before they're needed: can you roll back, who do you call, and what do
you do if there's a data breach?

| Stage | Check | Evidence | |
| :--- | :--- | :--- | :--- |
| PMF | A rollback has been tried once, on purpose | user's answer | |
| PMF | A named person to call, a short runbook for the common failures (errors after a deploy, slow or down, sign-in broken, numbers drop to zero) and what to do on a data breach | docs or user's answer | |
| PMF | *Mobile apps:* the server keeps working with older app versions still in use | API changes and versioning | |
| Growth | A written runbook with links to the dashboards; incidents are logged | docs | |
| Scale | A blameless review after every incident | process | |
