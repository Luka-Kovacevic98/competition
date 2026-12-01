---
name: choose-workflow
description: "Use when starting any task in a repository using this kit, before writing code or an OpenSpec change: infer or ask the size tier (Small, Feature, Architectural / risky), say it aloud, and route to the right process. Keywords: tier, workflow, OpenSpec, Superpowers, size, scope."
---

# Choose workflow

Picks the tier for a task and routes to the right process, per
[`.keephub-ai/workflow.md`](../../workflow.md). Do this before any code or OpenSpec change is
written.

## Step 1: determine the tier

Infer the tier from the task description and the repository's current state. Ask the person
only when it is genuinely ambiguous (for example, "add a cache" could be Small or
Architectural depending on scope).

| Tier | When |
|---|---|
| Small | Bug fix, text/config change, dependency bump, single-file change, no new observable behaviour |
| Feature | New behaviour a user or another system observes |
| Architectural / risky | New components or stores, interface or cross-repo contract changes, auth/security/data model, hard to undo |

**Ratchet rule:** if unsure, take the higher tier. A task may move up mid-task if scope grows,
never down.

## Step 2: say the tier aloud

State the chosen tier and a one-line reason before starting work, for example: "Tier: Feature
— this adds a new API endpoint other systems will call."

## Step 3: route

- **Small** → fix directly. Add a regression test when cheap. No OpenSpec change, no
  worktree required.
- **Feature** → run `/opsx:propose <change-name>` to create the OpenSpec change (proposal,
  delta specs, tasks), get it through plan review, then hand off to Superpowers execution
  (see [`.keephub-ai/superpowers-guide.md`](../../superpowers-guide.md)).
- **Architectural / risky** → same as Feature, plus a `design.md` and an Architecture
  Decision Record (see [`.keephub-ai/documentation.md`](../../documentation.md)). Use the
  `brainstorming` Superpowers skill before `design.md` if the approach is not yet settled.

## See also

- [`.keephub-ai/workflow.md`](../../workflow.md) — the full tier table, gates and the
  OpenSpec/Superpowers handoff policy.
- [`.keephub-ai/openspec-guide.md`](../../openspec-guide.md) — writing the OpenSpec change.
- [`.keephub-ai/superpowers-guide.md`](../../superpowers-guide.md) — executing it.
