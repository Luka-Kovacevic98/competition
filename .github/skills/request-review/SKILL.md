---
name: request-review
description: "Use when a developer requests code review, local agent review, PR creation, Copilot review, reviewer selection, or review readiness before finalizing Jira work. Coordinates tier-based reviews and produces revision-specific evidence for jira-finalize."
license: Complete terms in LICENSE.txt
---

# Request review

Arrange independent review of the actual change, not whichever branch happens to be checked out.
Use this skill to arrange GitHub reviews. Confirm that the project uses GitHub before
requesting PRs or remote reviews. If a project `code-review` skill exists, use its findings
format and rules; otherwise use AGENTS.md and applicable project review instructions.
Report findings first, ordered by severity, with file/line references, impact and a concrete
fix. Do not assume a frontend/backend stack, particular test runner or instruction filename.

## Prerequisites

Read [AGENTS.md](../../../AGENTS.md), the accepted OpenSpec change when present, and
the [reviewer guide](../../../docs/reviewers.md). Identify the ticket, repository, base
revision, target revision, and tier. Discover available GitHub MCP tools before calling them.
Never fabricate PRs, reviewers, requests, approvals, or tool capabilities.

## Workflow

Create a session TODO for each step. Do not modify Jira, merge, or push code through this skill.
When invoked by `jira-finalize`, that caller owns Jira transitions.

1. **Resolve the scope.** Find the ticket-linked implementation and exact diff. Record full
   base/head SHAs and affected paths; do not assume current HEAD is the target. Include intended
   uncommitted changes only when requested, recording a diff fingerprint as well. If the scope
   is ambiguous, ask. Apply the repository's tier rules; uncertainty selects the higher tier.
2. **Run local review.** Delegate one bounded, read-only review to a code-review agent. Supply
   ticket requirements, base/head SHAs, diff, applicable project rules, and accepted specs.
   Require findings with file/line references, blocking/non-blocking disposition, and the
   exact reviewed revision. An existing independent review can be reused only for the same
   scope/revision. If no review agent is available, report BLOCKED, not self-review approval.
   Present blockers; do not silently implement fixes. Once fixes are made, review the changed
   revision and affected paths again. Unresolved blockers prevent PASS.
3. **Apply the tier gate.** Follow the table below. For larger changes, discover an existing PR
   by repository, head/base branches and ticket before creating one. Verify its diff matches
   the intended scope. If publishing requires pushing or committing, ask first. Create/reuse
   the PR and request reviews only through available, authenticated GitHub tooling; if writes
   are unavailable, provide the exact manual action and report BLOCKED. Never install
   tooling or bypass permissions to obtain write access.
   When a required PR is created/reused and review is still pending, immediately hand its
   verified URL, head SHA and pending-review state back to `jira-finalize` so the caller
   can move the ticket to Code Review before awaiting reviews. Do not wait for final PASS
   to expose the PR, and do not claim that PR creation itself satisfies review.
4. **Verify review state.** Inspect actual local findings, Copilot results, human approvals
   and unresolved review threads at the current PR head. A request, assignment, successful CI
   build, or merged PR is not review evidence. Do not count the author as an approving
   developer. Ignore dismissed reviews; approvals on older revisions need current-head
   confirmation. Apply stricter branch protection and reviewer-guide requirements. New code
   changes invalidate the previous PASS. Do not poll indefinitely for people or Copilot:
   return PENDING with the missing action.
5. **Produce the handoff.** Save the evidence below in the session workspace, outside the
   repository, as `review-evidence-<ticket-or-head>.json`. Return the verdict, reviewed SHA,
   findings, PR URL if any, missing approvals and artifact path. `jira-finalize` consumes this
   evidence and rechecks the target revision; the artifact is not a permanent approval.

## Tier gates

| Tier | Required for PASS |
|---|---|
| Small | Completed local agent review on the target revision, no unresolved blocking findings; no PR required by this skill |
| Feature / Architectural or risky | Local review plus a matching PR, completed Copilot review with blocking findings resolved, and at least one current-head developer approval; apply any stricter configured requirements |

Use the reviewer guide to choose eligible reviewers; ask when none are configured.
Copilot review is required evidence, not a substitute for human approval.
Only an explicit developer waiver produces SKIPPED, with its exact scope and reason.
A small change is not automatically exempt from local review.

## Evidence contract

Record these JSON fields; use `null` or empty arrays for unavailable facts:

- `ticket`, `repository`, `tier`, `baseSha`, `headSha`, `diffFingerprint` (for dirty scope).
- `localReview`: `reviewer`, `headSha`, `result`, `findings` (including disposition),
  `evidenceRef` (session review output or a durable review URL).
- `pullRequest`: `url`, `headSha`, `copilot` (`state`, `headSha`, `blockers`, `evidenceRefs`),
  `developerApprovals` (reviewer, head SHA, state, evidence URL), `requiredDeveloperApprovals`.
- `requirements`: author identity, reviewer eligibility evidence, applicable guide/branch
  rules and their sources, agreed scope-specific requirements, unresolved-thread disposition.
- `verdict`: `PASS`, `PENDING`, `BLOCKED`, or `SKIPPED`; `blockers`, `waiver`, `verifiedAt`.

For Small changes without a PR, `pullRequest` is `null`. A waiver never becomes PASS.
Use PENDING for required reviews or decisions still awaited, BLOCKED for missing tooling,
unresolvable scope, or blocking findings. Label unknown/missing evidence in `blockers`;
an empty array alone does not establish that a check passed.
Keep the final human summary and JSON verdict consistent. Do not commit raw review artifacts
or ticket content; do not edit the reviewer roster without a developer's instruction.

## Common mistakes

| Mistake | Correct action |
|---|---|
| Treating "requested review" as approved | Inspect completed results and current-head approval evidence |
| Reviewing a similarly named file on another branch | Bind review to the actual base/head diff |
| Guessing reviewers from commit authors | Use configured handles or ask |
| Reporting "done" while waiting on review | Report PENDING and list what remains |
