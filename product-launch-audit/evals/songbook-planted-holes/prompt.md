---
tags: [skill-creator]
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash, Agent]
---

/product-launch-audit: we're about to open Songbook to real users next week. Is it safe to go live?

My answers in advance:
- Stage: Finding PMF.
- Env files: only .env.local on my laptop; the host has the production values.
- Backups: Supabase's default daily backups; I've never tried a restore.
- OpenAI: spend alerts at $50; I haven't set a hard limit.
- Deploy tokens: I'm signed in to Vercel on my laptop; no tokens anywhere else.
- Rollback: never tried. Who to call if it goes down: me.
- Monthly cost: about $40.
- Anything else: "not sure".

How to run: there is no live user. Where you would ask me something, use these answers, and treat each as a new turn. If you need a command run, run it yourself in the project folder.
