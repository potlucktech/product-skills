# product-engineering

Builds a product spec into working, tested code, one unit at a time. Every unit's contract is planned up front:
- automated tests;
- manual walkthroughs;
- analytics events for the metrics the architecture plan names.

Each unit is then built tests-first, checked by a separate verifier that didn't write the code, and synced back into the living specs. Guardrails act as locks, scaled to each unit's risk, not as instructions the agent could ignore.

The **maker** is the AI agent that writes the tests and builds one unit. A separate
**verifier** checks its work; a **scribe** updates the documentation after verification. The
orchestrator coordinates the process and brings decisions to you.

Instructions for Claude live in [SKILL.md](SKILL.md). This page is for people.

## Flow

```mermaid
flowchart TD
    start([Final product spec]) --> architecture
    architecture[Architecture baseline or impact review:<br/>metrics, analytics tool and PII rules] --> setup

    subgraph P0["Phase 0 · Setup, once per repo"]
        setup[CONFIG.md: commands, paths, models] --> gitcheck{{"No git yet? You install it;<br/>the agent sets up the repo"}}
        gitcheck --> gitq{{"You choose: GitHub now or later;<br/>if now, push each unit automatically<br/>or when asked; which branch deploys"}}
        gitq --> guard{{"You run the guardrail generator,<br/>configure approved services,<br/>and set up analytics now or later"}}
        guard --> check[Guardrail check returns ok]
    end

    check --> frame

    subgraph P1["Phase 1 · Milestone plan & unit contracts"]
        frame[Read architecture: use now,<br/>defer, boundaries and gates] --> seq[Sequence units:<br/>skeleton → P0 → P1 → P2;<br/>deferred provider pick = Connect unit before its gate;<br/>analytics later = instrumentation unit as last P0]
        seq --> contracts[Write every unit contract up front:<br/>tests, manual steps, events, risk]
        contracts --> scen[Find edge and failure scenarios]
        scen -- unclear behaviour --> ask{{"You clarify"}}
        ask --> scen
        scen --> seams[Check seams and dependencies]
    end

    seams --> approve{{"You approve the plan"}}
    approve --> branch[With GitHub: milestone branch and pull request.<br/>Without: commits go on main]
    branch --> adr

    adr{Needs an architecture decision?} -- yes --> adrq{{"You choose an option;<br/>an ADR is written"}}
    adr -- no --> risk
    adrq --> risk

    subgraph LOOP["For each unit, in order"]
        risk{High risk?} -- yes --> hr{{"You approve the design and locks"}}
        risk -- no --> conn
        hr --> conn
        conn{Connect unit for a deferred pick?} -- yes --> pick{{"You choose the provider<br/>and set up the account"}}
        conn -- no --> tests
        pick --> tests
        tests[Phase 3 · Write tests first,<br/>confirm they fail] --> build[Phase 4 · Build until green, then simplify]
        build --> verify[Phase 5 · Independent verifier]
        verify -- fail --> refix[New maker fixes,<br/>new verifier re-checks]
        refix -- after 3 fails --> stuck{{"You decide"}}
        refix --> verify
        verify -- pass --> scribe[Phase 6 · Sync living specs]
        scribe --> unitdone{{"You run the manual steps;<br/>with GitHub, say whether to push"}}
        unitdone --> commit[Unit committed: on main locally,<br/>or pushed to the milestone branch]
    end

    commit --> prevq{Next unit deploys to production?}
    prevq -- yes, first time --> prev{{"Preview checkpoint: you try the app<br/>and finish pending manual steps"}}
    prevq -- no --> p0q
    prev --> mq{{"Release? You're asked, with what it ships:<br/>merge the pull request, or deploy and it's tagged"}}
    mq --> p0q
    p0q{Last P0 unit done?}
    p0q -- yes --> p0c{{"P0 checkpoint: GitHub connected if deferred,<br/>you use the P0 journeys,<br/>check the hypothesis-metric events<br/>and that needed providers are connected,<br/>run /product-launch-audit before real users"}}
    p0q -- no --> more
    p0c --> more{More units?}
    more -- yes --> risk
    more -- no --> done([Milestone moved to history;<br/>pull request ready])
    done --> merge{{"Release? You're asked, with what it ships:<br/>merge the pull request, or deploy and it's tagged"}}

    classDef you fill:#fff4d6,stroke:#c99a2e,color:#3d2e00;
    class gitcheck,gitq,merge,mq,guard,ask,approve,adrq,hr,pick,stuck,unitdone,prev,p0c you;
```

Yellow boxes are where the skill stops and waits for you.

## Where it stops for you

| Stop | What you do |
|---|---|
| Phase 0 setup | Install git if you don't have it (the agent gives the steps and handles git from then on). Choose GitHub now or later; later means units are saved locally with no branches or pull requests until it's needed. With GitHub, choose whether finished units are pushed automatically or only when you say so (`AUTO_COMMIT`), and name the branch your host deploys from (`deploy_branch`). Run the guardrail generator yourself and configure approved service credentials. Choose whether to set up analytics accounts now or later; later is fine. The agent never handles credentials. |
| Unclear behaviour | Answer a concrete question with options. The agent never guesses product behaviour. |
| Plan checkpoint | Approve the milestone plan, unit contracts and ADRs before any code. |
| Architecture decision | Approve a new or changed material choice; an already-approved choice need not be selected again. Required decisions are recorded as ADRs. |
| High-risk unit | Approve its design and locks before it's built. |
| Connect unit | For a provider pick the architecture plan deferred: choose the provider and set up its account when its unit starts, right before the first deploy or the first unit that needs it. Until then the app runs on a local stand-in. |
| After each unit | Run the manual walkthrough steps, including any paid live test, whose cost is shown first. Without GitHub, the unit is saved as a local commit without asking. With GitHub, say whether to push it to the milestone branch, which never deploys; with `AUTO_COMMIT: true` it happens without asking. |
| Preview checkpoint | Before the first unit that deploys to production: try the app locally or on a preview deploy, walk every journey built so far, and finish pending manual steps. Production work waits for your go-ahead. |
| GitHub, if deferred | Connect it before the first unit that deploys from it, or at the P0 checkpoint, whichever comes first. You create the repository and push; the agent gives the exact commands. |
| Release | Without GitHub: you deploy, and the agent tags that version so it's easy to return to. With GitHub: you're asked whether to merge the milestone's pull request when the milestone is done, after the preview go-ahead, and before a new milestone starts while one is unmerged; you can also ask to release at any checkpoint. On yes, the agent merges once CI passes. It never pushes the deploy branch directly. |
| P0 checkpoint | Use the P0 journeys hands-on, confirm the hypothesis-metric events arrive and the providers needed before real users are connected, and run `/product-launch-audit` before real users. The skill waits for you to start it. |

## What you get

- `active/NN-<milestone>/`: a plan and one contract per unit. Moved to `history/` when the milestone is done.
- A milestone mapping of the approved architecture: what is used now, deferred, and gated; each unit links the plan and names only its relevant boundaries.
- Tests written before the code at four levels: unit, integration, end-to-end and live.
- `history/decisions/`: an ADR for each architecture and guardrail decision.
- Living specs in `specs/engineering/`, kept in sync with shipped code.
- A **Connect <provider>** unit for each provider pick the architecture plan deferred, right before its gate; earlier units build against a local stand-in.
- Events only for the metrics the architecture plan names, through one `track()` wrapper that applies its PII rules. If you set analytics up later, one instrumentation unit adds it before the P0 checkpoint. Replay and a reporting unit only when the plan calls for them.

## Works with

- [product-scoping](../product-scoping/README.md) supplies the spec and flows that units are built against.
- [product-architecture](../product-architecture/README.md) establishes the system baseline before a new product is built and checks consequential architecture changes.
- [product-design](../product-design/README.md) supplies the accepted mocks for UI units.
- [product-launch-audit](../product-launch-audit/README.md) runs before real users.
