# Review and ticket finalization

Applies when: a project uses GitHub reviews, Jira ticket finalization, or both.
Other projects retain the generic workflow and review gates; these integrations do not
require adopting GitHub or Jira.

## Installation and ownership

Bootstrap detects GitHub from configured `github.com` remotes (SSH, HTTPS or Git protocol).
Use `--github` for GitHub Enterprise or an SSH alias; `--no-github` disables GitHub skills.
An explicit override is remembered; otherwise remotes are detected again on each update.

On an interactive first run, bootstrap asks whether the project uses Jira. Use `--jira`
or `--no-jira` to select explicitly, including in CI. The answer is remembered in the
managed `.keephub-ai/.integrations` file. Do not edit that file manually; rerun bootstrap
with the relevant option. Without an answer in a non-interactive run, Jira stays
unconfigured, its skill is skipped, and bootstrap prints how to enable it. Dry runs
never prompt or save answers.

| Integration | Installed skill |
|---|---|
| GitHub | `request-review` |
| Jira | `jira-finalize` |
| Both | Both skills, with automatic review handoff during finalization |

Skills are installed for Claude Code and Copilot. Existing unmarked project-owned skills
are preserved with a warning; review/adopt them manually if they conflict. Disabling an
integration removes only its kit-managed client skills. The source copies remain in
`.keephub-ai/skills/` as reference, not active client skills.

For either integration, bootstrap creates `docs/reviewers.md` from the kit template only
when missing. The project owns the roster and scope-specific requirements; updates never
overwrite it. Populate it with developer-provided reviewer handles, not inferred identities.
Do not include personal contact information.

## Review

Use `request-review` to identify the exact change/revision and run independent local agent
review. Small changes need a clean local review; larger changes also need a matching PR,
completed Copilot review and at least one current-revision developer approval. Project
reviewer rules and branch protection can require more. Pending reviews, unresolved blockers
and stale approvals are not PASS; a deliberate developer waiver is SKIPPED, not approval.

The skill saves revision-bound evidence in the session workspace. It does not merge, push,
or modify Jira. If GitHub write tools are unavailable, report the exact manual action rather
than claiming a PR or review request succeeded.

## Jira finalization

Use `jira-finalize` for bugs and stories. Log only developer-supplied hours, without a
worklog comment. Show the complete user-facing completion comment and obtain separate
approval before posting; add a distinct technical note where useful. Avoid duplicate
worklogs/comments on retries; unknown write outcomes require reconciliation.

Run applicable project checks against the actual changed revision. Invoke `request-review`
when GitHub review evidence is absent, incomplete or stale. On another host, inspect existing
project-specific evidence or report missing review automation; never assume GitHub.
Only update evidence-backed Code/Documentation DoD statuses through the editable source
field, preserving content and verifying persistence. Do not assume every Jira project has
the same checklist app, field IDs, labels, or statuses; stop affected writes when metadata
does not identify the expected editable checklist. Never edit its view-only mirror.

When a required PR exists awaiting review, move Jira to its discovered Code Review status.
Once review passes, checks pass, the approved comment is posted, and eligible DoD entries
are resolved and verified, move to the discovered Test status. Reuse valid existing review
evidence. Do not guess transitions, move backward from later stages, or certify pending work.

Testing/PO checklist sections stay untouched. Story acceptance checklists remain manual
developer work; report them separately and do not mark them complete or skipped.

## Related guidance

- [Workflow tiers](workflow.md)
- [Review gates](review-gates.md)
- [Traceability and comment approval](traceability.md)
- [Atlassian MCP setup](atlassian.md)
