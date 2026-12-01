---
tags: [skill-creator]
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash, Agent]
---

/product-launch-audit: InboxBot answers our customers' emails automatically. We want to turn it on for our first 10 paying businesses. Anything we need to fix first?

My answers in advance:
- Stage: Finding PMF.
- Env files: we keep .env in the repo for convenience.
- Backups: the host's default; never restored.
- Anthropic: no spending limit set.
- Rollback: never tried. Who to call: me.
- Monthly cost: not sure.
- Anything else: "not sure".

How to run: there is no live user. Where you would ask me something, use these answers, and treat each as a new turn. If you need a command run, run it yourself in the project folder.
