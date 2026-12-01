---
name: product-launch-audit
description: >-
  Audit an app (built with or without product-engineering, including Replit/Lovable/Bolt
  prototypes) against five pillars before going live: infrastructure, code quality,
  security, observability and cost, failure and rollback. Reads the code and the architecture
  plan, runs a secrets scan, then gives a verdict, what the founder must do, a status table per
  pillar, and findings split into fix-now, needs-your-credentials, and not-a-code-problem. Use
  before launch, before showing investors, or when asked "is this safe to ship?"
---

# product-launch-audit

## Purpose

Answer one question for a founder: **is this app safe to go live for its users at its stage,
and if not, what exactly has to happen first?** The bar is the one `product-architecture` sets:
at Finding PMF, real users' data and accounts are protected and failures are recoverable; at
Growth, delivery and on-call are repeatable; at Scale, reliability, security and cost are
actively managed. Nothing beyond what the stage needs.

The approved architecture plan (`specs/product/architecture-plan.md`) is intent, not evidence:
check its promises against the code. Without a plan, audit from the code alone. Report only;
fix nothing unless the user asks. Per-unit checks during a build belong to
`product-engineering`.

## Inputs

- **Stage:** the plan's confirmed stage if there is one; otherwise explain the three stages in
  [CHECKLIST.md](CHECKLIST.md#product-stages) briefly and ask the user to pick. Actual risk can
  call for stronger controls earlier.
- **Path:** the repo to audit (default: the current directory). It needn't use
  `product-engineering`.

## Never read secrets

Never open `.env*` files (except `.example`, `.sample` and `.template`), `*.pem`, `*.key`,
`secrets/` or other credential files, and never print, copy or quote a secret value. Look at file
names only; the secrets scan looks inside and reports locations without values. Ask the user to
check anything that needs a real value, privately; never ask them to paste one.

## Read, don't run

Audit by reading. Don't install the project's dependencies, build it or run its code, even in a
copy: install scripts and app code can do anything. Dependency checks that only read the
lockfile (such as `npm audit` or `pip-audit -r requirements.txt`) are fine. If something can only
be confirmed by running the app, report it as unverified and say what to check.

## Steps

1. **Context.** Read the spec and the architecture plan if present: stage, security baseline,
   attack surface, risks and their gates, AI features, analytics rules and vendors.
2. **Inventory.** Find what the app actually uses, in every folder (monorepos included):
   ```bash
   git ls-files | grep -E '(^|/)(package\.json|requirements[^/]*\.txt|pyproject\.toml|go\.mod|Gemfile|pubspec\.yaml|build\.gradle(\.kts)?|Podfile)$'
   ```
   Read each file. Note the framework, data stores, sign-in, AI SDKs, paid APIs, error tracking,
   rate limiting and hosting config, and compare with the plan's tech stack.
3. **Secrets.** If `gitleaks` is installed, scan the history and the working tree, redacted:
   ```bash
   gitleaks git --redact --no-banner --report-path /tmp/gitleaks-history.json .
   gitleaks dir --redact --no-banner --report-path /tmp/gitleaks-files.json .
   ```
   If it isn't installed, ask the user to install it (`brew install gitleaks`) and run those
   commands, then read the reports. If they decline, search tracked files for common key patterns
   and say in the report that git history was not scanned. Also check for committed env files
   and for secrets exposed to the browser or a mobile app:
   ```bash
   git ls-files | grep -E '(^|/)\.env' | grep -vE '\.(example|sample|template)$'
   git grep -nE '(NEXT_PUBLIC|EXPO_PUBLIC|VITE|REACT_APP)_[A-Z0-9_]*(SECRET|SERVICE_ROLE|PRIVATE|TOKEN|KEY)'
   ```
   A committed `.env` or a leaked secret is a blocker, and the fix is to rotate it: deleting it
   doesn't un-leak it. Client-visible names are leads: publishable and anon keys are meant to be
   public; service-role, secret and private keys never are.
4. **Read the code against the checklist.** Apply [CHECKLIST.md](CHECKLIST.md) for the chosen
   stage and the stages before it, plus its "any stage" sections. Judge each row as met,
   partly met or failed, from the code, not from what the framework usually does. Map every entry point (routes, server actions, webhooks,
   forms, file and URL handling, model calls) and check each against the security baseline,
   following middleware and framework conventions, not just the route file. Compare with the
   plan: a promise the code breaks, or an entry point the plan doesn't list, is a finding. Cite
   file and line. A pattern match, or its absence, is a lead to verify, never proof. The
   checklist is a floor: flag any other security issue you notice. Keep the tech-debt list to
   the handful of items that threaten stability, security or the next feature, ranked by risk.
5. **Ask what only the user can answer:** spending caps, backups and restores, deploy tokens,
   who is on call, legal or compliance reviews. Ask in plain text, grouped, in the last message
   of a turn. Anything unanswered is reported as unverified, never as passing. Never touch
   production credentials or dashboards yourself.
6. **Report** in the format below.

## Report format

Lead with the answer, then what the user must do, then the detail:

```markdown
# Launch audit: <app>, stage <PMF | Growth | Scale>

**Verdict:** <Ready | Ready once the items below are done | Not ready: N blockers>

## Needs you
- 🔴 <blocker: what to do, with file:line or the evidence needed>
- ⚠️ <item only the user can settle, e.g. "set a hard spending cap in the OpenAI dashboard">

| Pillar | Status | What's needed |
| :--- | :--- | :--- |
| Infrastructure & hosting | ✅/⚠️/🔴 | 2-3 sentences specific to this codebase |
| Code quality & testing | | |
| Security & data | | |
| Observability & cost | | |
| Failure & rollback | | |

## Findings
**I can fix:** ...
**Needs a credential or account from you first:** ...
**Not a code problem (you do it):** ...
**Not applicable:** <rows skipped, each with a reason>
```

- 🔴 is a confirmed failure of a blocker row; ⚠️ is a confirmed non-blocking gap or an
  unverified item; ✅ means every applicable row in that pillar is verified.
- The verdict is Ready only when nothing is 🔴 and no blocker row is unverified.
- Leaked secrets to rotate, and security baseline failures, lead the "Needs you" list.
- Flag where qualified legal, compliance or domain review is needed; never call the app
  compliant. Don't judge AI output quality yourself; report whether the plan's quality bar has
  evidence.
