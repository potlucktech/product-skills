# product-launch-audit

A pre-launch check that answers one question: **is this app safe to go live for its users at its stage, and if not, what has to happen first?** Run it before launch, before showing investors, and again when launch risks change. It covers five areas:
- infrastructure;
- code quality;
- security;
- observability and cost;
- failure and rollback.

It works on any codebase, including Replit, Lovable or Bolt prototypes, whether or not it was built with `product-engineering`. It reports only; it fixes nothing unless you ask.

Instructions for Claude live in [SKILL.md](SKILL.md). This page is for people.

## Flow

```mermaid
flowchart TD
    start([Repo to audit]) --> stage{{"Confirm the stage:<br/>Finding Product-Market-Fit / Growth / Scale"}}
    stage --> context[Read the spec and the architecture plan]
    context --> inventory[Inventory what the app uses, in every folder]
    inventory --> secrets{gitleaks installed?}
    secrets -- yes --> scan[Scan files and git history for secrets, redacted]
    secrets -- no --> run{{"You install and run gitleaks,<br/>or skip it (history not scanned)"}}
    run --> scan
    scan --> judge[Read the code against the checklist;<br/>compare with the plan; cite file and line]
    judge --> ask{{"You answer what only you can:<br/>spending caps, backups, on-call"}}
    ask --> report[Report: verdict, what you must do,<br/>status per area, findings]
    report --> fix{{"You decide what to fix"}}
    fix --> done([Fixes only if you ask])

    classDef you fill:#fff4d6,stroke:#c99a2e,color:#3d2e00;
    class stage,run,ask,fix you;
```

Yellow boxes are where the skill stops and waits for you.

## Where it stops for you

| Stop | What you do |
|---|---|
| Start | Confirm Finding Product-Market-Fit (PMF), Growth or Scale, unless already confirmed in the architecture plan. [Stage definitions](CHECKLIST.md#product-stages) guide the checklist; actual risks may call for stronger controls earlier. |
| Secrets scan | If gitleaks isn't installed, install it and run the two commands the skill gives you, or skip it; the report then says git history wasn't scanned. |
| Questions only you can answer | Answer from your accounts or dashboards, e.g. whether a paid API key has a hard spending cap, or whether a backup restore has been tried. Never share secret values. Nothing is marked as passing on a guess. |
| Report | Choose what to fix, if anything. |

## What you get

- **A verdict first:** ready, ready once some items are done, or not ready with the number of blockers.
- **Needs you:** each blocker and each item only you can settle, with what to do. Leaked secrets to rotate and security failures come first.
- **A status table** for the five areas: ✅, ⚠️ or 🔴.
- **Findings** in groups: fixes the AI can make, fixes that need a credential or account from you first, things that aren't a code problem (such as a rollback dry run or a spending cap), and checks that don't apply, with why.

## How it checks

- **The checklist** ([CHECKLIST.md](CHECKLIST.md)) is organised by the five pillars: one section per pillar, with rows for PMF, Growth and Scale (each stage includes the ones before it), plus sections that apply at any stage, such as the security baseline and AI features. Only security, data and real failure risks block a launch; paperwork doesn't. It's a floor, not a ceiling: the audit flags any other security issue it notices.
- **It matches the architecture plan.** It checks the same security baseline and AI-feature decisions that `product-architecture` records, and treats the plan as intent to verify against the code, not proof.
- **It reads; it doesn't run.** It never installs your dependencies, builds the app or runs its code. Anything that can only be confirmed with the app running is reported as unverified, with what to check.
- **It never touches secrets.** It doesn't open `.env` or key files and never prints a secret value. gitleaks looks inside, scans your git history too (a key deleted later is still leaked), and reports only the file, line and kind of secret.
- **Tech debt** is a short list in the report, the handful of shortcuts that threaten stability, security or the next feature, not a file you need to keep.

## Works with

- [product-engineering](../product-engineering/README.md) asks you to run this audit before real users; it does not start it automatically.
- [product-architecture](../product-architecture/README.md) supplies the approved intent and release gates; the audit verifies actual readiness rather than assuming the plan is implemented.
