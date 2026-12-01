# OpenSpec guide

Applies when: writing, reviewing or managing an OpenSpec change (proposal, specs, design,
tasks) for a Feature or Architectural / risky change.

OpenSpec ([github.com/Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec)) is the
source of accepted requirements for this project. It does not replace judgement: use the
lightest set of artifacts that the tier needs.

## When a change is needed

| Kind of work | OpenSpec change? |
|---|---|
| New feature, or changed behaviour | **Yes** |
| Bug fix where the code does not do what the spec says | No; fix the code and add a regression test |
| Bug fix where no spec covers the behaviour | **Yes**, a small change that adds the missing requirement |
| Refactor, dependency update, tooling, documentation only | No (see [`workflow.md`](workflow.md), Small tier) |
| Security finding | **Yes** (the requirement prevents the finding from coming back) |

When in doubt, make a change; a small one costs minutes.

## Lightest suitable artifacts

Use only what the tier requires:

| Artifact | Required | Contains |
|---|---|---|
| `proposal.md` | Yes | **Why** (trigger: ticket, bug, finding), **What changes**, **Capabilities** affected, **Impact** (files, configuration, other repos) |
| `specs/<capability>/spec.md` | When behaviour changes | Delta requirements (`ADDED` / `MODIFIED` / `REMOVED`) with scenarios |
| `design.md` | Architectural / risky, or when there is more than one reasonable approach | Approach, alternatives considered, risks, migration/rollback |
| `tasks.md` | Yes | Small, ordered, checkable tasks; the last task runs the verification commands |

A Small-tier change (see [`workflow.md`](workflow.md)) needs none of these.

## Capabilities and requirements

- A capability is one area of observable behaviour, named in kebab-case (`api-cors`,
  `stock-lookup`), not a code module or a screen.
- Each requirement states **one** behaviour with SHALL or MUST, in terms of observable input
  and output — no implementation detail unless it is part of the contract (a setting name, a
  route).
- Each requirement has at least one scenario (`#### Scenario:` with **WHEN** / **THEN**,
  optionally **GIVEN** / **AND**), including the failure or edge case, not only the happy path.
- Use concrete values in scenarios (real names, example payloads), not placeholders.

## Brownfield rule

A proposal only specifies the behaviour the change touches. Do not document untouched parts
of the codebase in the same change, and do not create a change to describe existing behaviour
that is not being modified.

## Commands

| Step | Command |
|---|---|
| Explore (optional) | `/opsx:explore` |
| Propose | `/opsx:propose <change-name>` |
| Apply / implement | `/opsx:apply` |
| Archive | `/opsx:archive` |
| Validate | `openspec validate <change-name> --strict` |

Validate before every commit that touches a change's artifacts, and again before archiving.

## Archiving

Archive as the last commit before merge, after the change has been reviewed and verified, so
the main branch's `openspec/specs/` always describes the main branch's code.

## See also

- [`workflow.md`](workflow.md) — the tiers, gates and the OpenSpec/Superpowers handoff.
- [`superpowers-guide.md`](superpowers-guide.md) — execution once a change is approved.
