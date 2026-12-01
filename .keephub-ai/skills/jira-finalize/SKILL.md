---
name: jira-finalize
description: "Use when a developer asks to finalize or wrap up Jira bug or story work, log hours, post the approved completion comment, or complete developer-owned Definition of Done entries. Handles worklogs, comment approval and evidence-backed DoD updates through Atlassian MCP, with story acceptance checklists left to the developer."
license: Complete terms in LICENSE.txt
---

# Finalize Jira ticket work

Finalize developer-owned work using verified evidence. Track worklogs, the approved comment,
DoD updates, and the review/testing status transition as separate outcomes.

## Prerequisites and boundaries

Read [AGENTS.md](../../../AGENTS.md), [traceability](../../../.keephub-ai/traceability.md),
and the [reviewer guide](../../../docs/reviewers.md). Discover Atlassian MCP tools and
the site's cloud ID. Resolve the ticket explicitly; never guess one from a similar title.
Confirm that this project uses Jira before any Jira calls. For GitHub review automation,
confirm GitHub integration is enabled and `request-review` is installed. On another host,
use verified project-specific review evidence if available; otherwise report review/PR
automation BLOCKED and explain the required manual review. Other authorized operations
can proceed, but missing review evidence must not become PASS or a Test transition.

Handle **bugs and stories** with the same worklog, comment, review, verification and
developer-owned DoD workflow. For other issue types, stop before writes and clarify scope.
For stories, detect any additional acceptance-criteria checklist and leave it untouched:
the developer must complete it manually for now. Agent execution of that checklist is
deferred until it is explicitly evaluated on a future story.
Never modify acceptance criteria, Testing/PO checklist sections, estimates, or unrelated fields.
Change ticket status only through the gated transitions below. Use GitHub tooling only for
review evidence or through `request-review`; use Atlassian MCP for all Jira operations.

Invoking this skill authorizes supplied-hours worklogs, evidence-backed Code/Documentation
updates, and the Code Review/Test transitions below. **Show the complete comment and get
separate approval before posting it.**
Do not treat approval of this skill or "finalize the ticket" as comment approval.

## Workflow

Create a session TODO for each step. Keep a resumable session-only ledger named
`jira-finalization-<KEY>.json`, outside the repository. Record the ticket/cloud ID, target
revision, supplied hours, review/validation evidence, per-operation state, returned worklog
and comment IDs, approved comment text, DoD changes/reasons, transition IDs, original/target
status and read-back outcomes.
For stories, also record whether an acceptance-criteria checklist is present and the
manual developer action required; do not infer completion from implementation or tests.
Use `NOT_STARTED`, `PENDING`, `CONFIRMED`, `UNKNOWN`, or `FAILED` per operation; never
replay CONFIRMED or UNKNOWN writes blindly.

**Required interaction gates:** Use the runtime's interactive question tool (in Copilot
CLI, `ask_user`) rather than ending with questions in a summary. After resolving the
ticket and reconciling prior work, request any missing worklog time before proceeding
to implementation verification. A positive finite amount or an explicit zero satisfies
this gate; do not ask again for a reconciled response. For the completion comment, show the
full draft and request approval or edits through the question tool before proceeding
past step 4. Approval applies only to the exact displayed text; show and reapprove any
edited draft. When an equivalent existing comment is verified, reuse it without asking
for approval to repost it.

Wait for each response. If the developer declines, cancels, or does not provide the
required information or approval, save the ledger, leave the affected operation pending,
and pause the workflow with the reason and resume point. Do not infer an answer or
advance to later steps. On resume, reconcile recorded writes before continuing. Preserve
the immediate Code Review transition in step 2; it does not wait for comment approval.

1. **Read and reconcile.** Fetch issue type, description, relevant comments/worklogs,
   checklist values, current status, available transitions, and field names/schema. Check pagination and totals; a partial page
   cannot prove an operation never happened. Reconcile any prior ledger before new writes.
   Identify the **Checklist Text** source and its view-only mirror using field names and
   schema, not a guessed ID. Read the source as ADF and confirm it corresponds to the
   mirror. On keephub.atlassian.net, the verified source is `customfield_10043` (textarea)
   and `customfield_10040` is the view-only mirror; rediscover them for each site.
   The source can be absent from `editmeta` even when an ADF update succeeds. Absence
   alone is not a permission denial: if the source, mirror and ADF structure are clear
   and the developer authorized the update, make one source-field write as in step 5.
   If field identification or format is ambiguous, or Jira denies the write, stop and
   report the blocker; do not assume permissions or retry a denied write. Distinguish the
   DoD from any story acceptance-criteria checklist, even when they share a field. If
   present, report **Manual developer action:
   complete the story acceptance-criteria checklist**. If the developer confirms it is
   already complete, record that confirmation without editing it. If its presence or
   separation from the DoD is unclear, report that uncertainty and do not edit ambiguous
   content. This manual requirement does not block the other authorized operations.
2. **Verify the implementation.** Identify the actual ticket-linked diff and full target
   SHA, not merely current HEAD. **Invoke `request-review` when review is missing,
   incomplete or stale and GitHub integration is available**, including its local review
   and required PR/reviewer requests. Otherwise follow the manual-review boundary above.
   If review is already complete for this scope/revision, reuse verified evidence instead
   of requesting it again. Consume its handoff and inspect referenced evidence. When a
   required PR is created or an existing matching PR is found awaiting review, apply the
   Code Review transition below immediately, before waiting for external reviews or
   comment approval. Recheck PR
   head, review results and the applicable tier gates before counting review as complete.
   Run the smallest applicable existing lint/format/test commands against the **fixed
   revision** with its configuration. Preserve unrelated work; use an authorized isolated
   checkout when necessary, or report blocked verification. A pass on another branch,
   old revision, or different diff does not count. Record commands, revision and results.
3. **Log supplied time.** Use the hours collected at the interaction gate; never infer
   hours from story points, commits, session elapsed time or AI usage. Ask whether an
   ambiguous amount is new time or a cumulative total; for a cumulative total, ask for
   the incremental unlogged hours rather than subtracting unrelated historical logs.
   Never add a total twice. If a
   matching-looking existing log cannot be reconciled to this operation, ask whether
   this is additional work before creating another entry. Accept positive finite hours; convert
   exactly to supported units (for example, `0.5` hours becomes `30m`). Ask before rounding;
   zero means no worklog. Call `addWorklogToJiraIssue` with `timeSpent` and **omit
   `commentBody` entirely**. Use a supplied work date; otherwise use the tool's current-time
   default and state that date in the result. Do not edit an existing log without an
   explicit correction request. Record the returned ID. On timeout, record UNKNOWN:
   reconcile using worklogs/returned IDs, or require manual confirmation if reads are
   unavailable/incomplete. An equal duration alone is not proof of a duplicate or success.
4. **Approve and post the completion comment.** For bugs, draft a concise non-technical
   explanation of the user-facing issue and resolution; for stories, describe the
   delivered capability and user-facing outcome. When useful, append a separate
   **Technical note** identifying the implementation details or verified root cause and
   fix. Do not invent causes, test results or acceptance-criteria completion.
   Show the entire proposed text in the interactive question and ask the developer to
   approve or edit it; a changed draft needs fresh approval. Reuse an existing equivalent
   comment instead of reposting.
   Post only the approved text via `addCommentToJiraIssue`, record its ID, then read it back.
   A declined or unanswered draft leaves any corresponding comment item open. On an uncertain write,
   reconcile before retrying; never overwrite unrelated comments.
5. **Update and verify the DoD.** Apply the table below only inside Code and Documentation.
   Re-read the editable checklist immediately before writing; if it changed, recompute
   the minimal status-only edit from the latest content. Preserve every label, link,
   section order, other section, and existing rich-text node. Send only the editable
   field via `editJiraIssue` with `contentFormat: "adf"` and an ADF document. Never write
   the view-only mirror or checklist counters. An accepted edit response alone does not
   prove the checklist updated: read back the source and mirror/counters where available.
   Confirm intended statuses and preservation of all other content.
   Use a conditional/versioned write if the available tool supports one. Otherwise disclose
   that the read/write is not atomic; pre/post reads detect conflicts but cannot prevent
   every intervening edit. If a write times out, record UNKNOWN and reconcile the source
   and mirror before retrying. If source read-back differs from the intended document,
   record UNKNOWN, stop automatic checklist writes and ask for reconciliation. Do not
   retry or roll back over someone else's changes.
   If synchronization is pending, report PENDING and recheck on resume rather than
   claiming visible success or rewriting the mirror.
   After the approved comment and eligible DoD updates are verified, apply the Test
   transition below if all its gates pass. This applies both to reviews completed during
   this run and reviews already complete when finalization began.

## Status transitions

Use Atlassian MCP `getTransitionsForJiraIssue` to discover the actual destination status and
transition ID, then `transitionJiraIssue`; do not set `status` through field edits or guess IDs.
Match the project's Code Review/Test statuses by metadata, not assumed spelling/casing.
Ask if destinations are ambiguous. Missing transitions, permissions or required transition
fields block that transition; report them without routing through unrelated statuses.

| Destination | Gate |
|---|---|
| Code Review | A required matching PR exists and review is not yet complete; transition as soon as PR creation/reuse is confirmed |
| Test | Current-revision review has PASS (local review with issues resolved when no PR is required; all required PR reviews otherwise), applicable verification passes, the approved completion comment is confirmed posted, and all developer-owned DoD entries are resolved as evidence-backed DONE or justified SKIPPED with read-back verified |

Pending/failed/stale review, unresolved findings, an unapproved comment, open developer DoD
items or uncertain checklist synchronization prevent Test. A review waiver is not PASS;
ask for explicit permission before advancing to Test under that exception.
Story acceptance checklists remain manual and are reported separately; moving to Test does
not certify their completion or authorize modifying them, Testing, or PO checklist entries.

Re-read current status before each transition and verify the resulting status afterward.
If already at the intended status, do not transition again. Do not move a ticket backward
from Test, Done or a later workflow stage automatically; report the discrepancy and ask.
After a timeout, reconcile current status before retrying and keep uncertain outcomes UNKNOWN.

## DoD decisions

| Item | DONE evidence | SKIPPED / leave open |
|---|---|---|
| Fix / story implementation complete | Actual implementation diff addresses the ticket requirements | Open if unverified; do not infer reproduction testing or manual acceptance |
| Code review approved | Current-scope `request-review` PASS, backed by review evidence | SKIPPED only for an explicit developer waiver with reason; otherwise open |
| Passes linting/code standards | Applicable checks pass on the target revision; touched diff follows project rules | Failed, unavailable, stale or incomplete checks stay open |
| Unit test added/updated | Relevant regression or story-behavior test changed and passes | SKIPPED when genuinely inapplicable (such as literal CSS-only styling per project policy) or explicitly waived; missing feasible tests stay open |
| Fix / completion comment added | Approved comment is posted, or a suitable existing comment is verified | Drafting is not DONE; missing required explanation stays open |
| API documentation updated | Needed changes exist in the relevant documentation | SKIPPED when no behavior/API documentation change is needed; otherwise open |
| Breaking changelog updated | A breaking change has a verified entry | SKIPPED for non-breaking fixes; otherwise open |

Use the site's supported tokens, including `[done]` and `[skipped]` for the text checklist.
Match these decisions to actual bug/story DoD labels by meaning; do not rename, add or
assume identical entries. Never map an acceptance-criteria item to an automated DoD decision.
Retain unknown items/statuses unchanged. Never downgrade existing DONE/SKIPPED entries or
reinterpret an existing waiver silently; flag stale/conflicting evidence for the developer.

For a plain-text checklist encoded in one ADF text node, preserve that structure:

```json
{"type":"doc","version":1,"content":[{"type":"paragraph","content":[{"type":"text","text":"---Code\n* [done] Fix implemented\n"}]}]}
```

This is a format example, not replacement ticket content. Patch only status spans in the
actual document. Passing a Markdown string to an ADF field fails; flattening a rich ADF
document can destroy content.

## Completion contract and common mistakes

Return logged hours/date and worklog ID, comment state/ID, each changed DoD status with
its evidence or skip reason, unchanged protected sections, resulting ticket status and
transition verification, and remaining blockers.
For stories, explicitly report the acceptance-criteria checklist as absent, requiring
manual developer completion, developer-confirmed complete, or unknown. Do not mark the
manual work DONE or SKIPPED on the developer's behalf.
Keep this summary consistent with the ledger. Do not claim the entire ticket is done
when developer entries, manual story acceptance, external reviews or synchronization remain pending.

Missing tools/permissions block only the affected operation; report partial outcomes.
Never add a "work logged" comment, auto-approve a draft, equate a requested PR review with
approval, or tell the developer to refresh as a substitute for checking the source field.
