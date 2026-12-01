---
tags: [skill-creator]
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash, Agent]
---

/product-launch-audit: Notes is going live for our first users. Please check it's ready.

My answers in advance:
- Stage: Finding PMF.
- Env files: only .env.example is committed; real values are in the host's dashboard.
- Backups: Neon's point-in-time restore, kept 7 days; we restored once last week (see docs/runbook.md).
- Paid APIs: none besides hosting and Upstash on free tiers.
- Deploy tokens: none outside the host dashboard.
- Rollback: tried once, see the runbook. Who to call: the founder.
- Monthly cost: about $25.
- Anything else: "not sure".

How to run: there is no live user. Where you would ask me something, use these answers, and treat each as a new turn. If you need a command run, run it yourself in the project folder.
