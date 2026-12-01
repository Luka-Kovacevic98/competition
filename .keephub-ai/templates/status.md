---
title: <FEATURE TITLE>
phase: RESEARCH
state: ACTIVE
last_updated: <YYYY-MM-DD>
---

<!-- Template from this kit. Copy it to openspec/changes/<change>/status.md and delete
     these comments. The decision trail hook refuses commits until this file has changed
     on the branch. -->

# Feature status — <Feature title>

## Current state

**Phase:** `RESEARCH`

**State:** `ACTIVE`

Possible states:

- `ACTIVE`
- `WAITING_FOR_INPUT`
- `BLOCKED`
- `READY_FOR_REVIEW`
- `DONE`

## Artifacts

| Artifact | Status |
|---|---|
| `proposal.md` | NOT STARTED |
| `design.md` | NOT STARTED |
| `tasks.md` | NOT STARTED |

Suggested artifact states:

- `NOT STARTED`
- `DRAFT`
- `IN REVIEW`
- `APPROVED`
- `IN PROGRESS`
- `COMPLETE`

## Open questions

### Q1 — <Short description>

**Source:** `proposal.md / design.md`
**Owner:** <Product / Engineering / Other>
**Status:** OPEN

<One sentence describing what needs to be decided.>

If none: `No blocking open questions.`

## Blockers

- ...

If none: `No blockers.`

## Decision log

Dated, one or two lines each, newest last. Write an entry when someone would
otherwise ask "why is it like this?" later, or when real alternatives were
weighed. Not for every step: "added the test" is not a decision.

A choice that other work will have to follow, or that is hard to undo, gets a
decision record in `docs/decisions/` instead (see `adr.md`, next to this template), linked
from here. Keep this file in the OpenSpec change folder.

- <YYYY-MM-DD> — <what was decided>, because <why>. <Rejected: alternative, if any.>

## Last completed action

- ...

## Current work

- ...

If no work is actively in progress: `None.`

## Next action

<One concrete next action.>

Examples:

- Resolve open question Q2 with the relevant owner.
- Review and approve `proposal.md`.
- Create `design.md` from the approved proposal.
- Continue implementation with the next task.
- Run tests, build and lint.

## Handoff notes

Only information needed to resume work that is not already obvious from the
other artifacts. Keep this section short; do not duplicate the proposal or
design.

- ...

## Resume instructions

When resuming this feature:

1. Read this file.
2. Read the current `proposal.md` and delta specs.
3. Read `design.md` if it exists.
4. Read `tasks.md` if implementation has started.
5. Inspect the current Git state.
6. Continue from **Next action**.

The previous AI conversation must not be required to resume this feature.
