---
type: llm
focus: trace
weight: 1
---

architecture-plan.md meets the security baseline without front-loading it: from the start, the owner of user data is decided and carried in the data with where it will be enforced (on the server, or in database access rules when clients reach the database directly), and privileged keys stay off the client; before real users or data, deny by default with named public entry points, ownership enforced for every store, abuse limits on public entry points, and a check against a named standard
