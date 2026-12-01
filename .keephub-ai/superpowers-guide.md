# Superpowers guide

Applies when: executing a Feature or Architectural / risky change whose requirements already
exist in an approved OpenSpec change (see [`workflow.md`](workflow.md)).

[Superpowers](https://github.com/obra/superpowers) is a set of composable skills for
executing a change once its requirements are accepted. It owns **execution**, not
requirements: see the handoff policy in [`workflow.md`](workflow.md).

## Install

Install differs per tool; copy the exact command from the official README at install time
(these were current when this guide was written):

- **Claude Code** (official marketplace):

  ```bash
  /plugin install superpowers@claude-plugins-official
  ```

- **GitHub Copilot CLI**:

  ```bash
  copilot plugin marketplace add obra/superpowers-marketplace
  copilot plugin install superpowers@superpowers-marketplace
  ```

If these commands no longer work, see the official README:
https://github.com/obra/superpowers

## Skills used in this workflow

- `using-git-worktrees` — isolate execution in its own worktree before touching code.
- `test-driven-development` — write the failing test before the implementation, for every
  task in `tasks.md`.
- `systematic-debugging` — when a test fails or behaviour is unexpected, before proposing a
  fix.
- `requesting-code-review` — before merging, verify the work meets the OpenSpec change.
- `verification-before-completion` — run real tests/lint/build and confirm output before
  claiming a task or change is done.

## Tier-specific execution skill

- **Feature tier:** use `executing-plans` to work through `tasks.md` in order, ticking tasks
  as they complete.
- **Architectural / risky tier:** use `subagent-driven-development` to delegate independent
  tasks to subagents under supervision, plus `brainstorming` before `design.md` is written if
  the approach is not yet settled.

## Rules

- Start from the OpenSpec change already on disk; do not write a competing spec, design doc
  or task list (see [`workflow.md`](workflow.md)).
- Work through `tasks.md` in order; update its checkboxes as tasks complete.
- When the plan turns out to be wrong (a task is impossible, scope grows), stop and update
  the OpenSpec change first, then continue.
- Every task's tests MUST be written before its implementation (red, then green).
- Verify with real command output (tests, lint, build) before considering any task — or the
  whole change — done.

## See also

- [`workflow.md`](workflow.md) — the tiers, gates and the OpenSpec/Superpowers handoff.
- [`openspec-guide.md`](openspec-guide.md) — how the change being executed was written.
- [`review-gates.md`](review-gates.md) — what the code review and verification gates check.
