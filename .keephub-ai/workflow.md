# Workflow: three tiers

Applies when: starting any change, to any repository using this kit.

Every change gets a tier, picked before work starts. The tier decides how much process the
change needs — a small fix stays cheap, a risky change gets a plan and a review before code.

## The three tiers

| Tier | When | Process |
|---|---|---|
| Small | Bug fix, text/config change, dependency bump, single-file change, no new observable behaviour | Fix directly. Add a regression test when cheap. No spec, no worktree required. |
| Feature | New behaviour a user or another system observes | OpenSpec change (proposal, delta specs, tasks) → plan review → Superpowers execution (worktree, TDD, review, verification) → verify → archive |
| Architectural / risky | New components or stores, interface or cross-repo contract changes, auth/security/data model, hard to undo | Feature process plus `design.md` and an ADR; Superpowers brainstorming and subagent-driven execution |

**Rule:** if unsure, take the higher tier; a task may move up mid-task, never down.

## Flow

```mermaid
flowchart TD
    T["Pick up a task"] --> TIER{"Pick a tier"}
    TIER -- Small --> FIX["Fix directly<br/>+ regression test if cheap"]
    FIX --> DONE1["Done"]
    TIER -- "Feature or<br/>Architectural" --> P["Propose:<br/>OpenSpec change<br/>(proposal, delta specs, tasks;<br/>+ design.md + ADR if Architectural)"]
    P --> G1{{"Gate 1<br/>plan review"}}
    G1 -- changes needed --> P
    G1 -- approved --> I["Implement:<br/>Superpowers execution<br/>(worktree, TDD, tasks in order)"]
    I -- plan turns out wrong --> U["Update the OpenSpec change"] --> I
    I --> V["Verify:<br/>tests, build, lint"]
    V --> PR["Pull request"]
    PR --> G2{{"Gate 2<br/>code review"}}
    G2 -- changes needed --> I
    G2 -- approved --> AR["Archive the change<br/>(specs updated)"]
    AR --> M["Merge"]
```

## OpenSpec owns requirements, Superpowers owns execution

- OpenSpec owns requirements: the proposal, delta specs and task list are the accepted scope.
- Superpowers owns execution: worktree, TDD, implementation plan, subagents, verification.
- When an OpenSpec change exists, Superpowers MUST read it as the accepted scope. It MUST NOT
  create a competing spec, design doc or task list: a Superpowers `docs/superpowers/specs/`
  document is not used in this workflow, and its own plan only adds execution detail (file
  paths, test commands, concrete steps), never new or changed requirements.
- A requirement change (scope, behaviour, acceptance criteria) goes back to the OpenSpec
  change, not into a Superpowers plan.

## Handoff policy (OpenSpec change → Superpowers execution)

1. Read the OpenSpec change first: `proposal.md`, the delta specs, `design.md` if present,
   and `tasks.md`.
2. Treat it as the accepted scope. Do not re-derive or re-argue requirements already decided.
3. Superpowers adds execution detail only (how, with what files and commands) — never a
   competing spec, design doc or task list.
4. If a requirement looks wrong or incomplete, ask before changing it; update the OpenSpec
   change rather than silently working around it.
5. Run the repository's tests and go through code review as usual; update `tasks.md` status
   as tasks complete.
6. Verify (real test/lint/build output) before archiving the OpenSpec change.

## Gates

Projects using GitHub and/or Jira can enable the conditional
[review and finalization integrations](review-finalization.md). Other projects use these
generic gates without GitHub/Jira-specific requirements.

- **Plan review** (Feature and Architectural tiers): before any code is written.
- **Code review**: before merge, on every tier.
- **Verification**: real test, lint and build output before claiming a task or change is done.
  Required on all tiers, including Small.

## Emergencies

Ship first when a production issue demands it. Write the OpenSpec change (or the ADR, for an
architectural fix) afterwards, and say so explicitly in the pull request description.

## See also

- [`openspec-guide.md`](openspec-guide.md) — how to write and manage OpenSpec changes.
- [`superpowers-guide.md`](superpowers-guide.md) — how Superpowers executes a change.
- [`review-gates.md`](review-gates.md) — what each gate checks.
- [`documentation.md`](documentation.md) — where facts about a project live.
- [`traceability.md`](traceability.md) — tickets, branches, commit lines, the decision log and the pull request check.
