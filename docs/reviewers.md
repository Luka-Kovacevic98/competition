# Reviewer guide

Used by `request-review` and `jira-finalize`. Maintain this file when reviewer eligibility,
ownership areas, or approval requirements change. Do not infer eligibility from commit history
or add people without developer-provided GitHub handles.

The GitHub/Copilot requirements below apply to projects using GitHub. For another host,
record that project's actual review policy here instead; do not assume GitHub accounts or
Copilot review are available. Jira finalization can inspect verified project-specific
review evidence but must report missing review automation honestly.

## Required reviews

| Change tier | Local agent | Pull request | Copilot | Developer approval |
|---|---|---|---|---|
| Small | Required | Not required by this guide | Not required without a PR | Not required by this guide |
| Feature | Required | Required | Completed review, blocking findings resolved | At least one eligible developer |
| Architectural / risky | Required | Required | Completed review, blocking findings resolved | At least one eligible developer; ask whether scope needs additional reviewers |

Stricter repository rules and branch protection always apply. Count only approvals valid for
the current revision. A reviewer request is not an approval, and Copilot cannot fill a human
approval slot. The author cannot approve their own change. A local agent's clean review
satisfies the Small review gate; do not mark it SKIPPED just because there is no PR.

For Architectural / risky work, agree any additional reviewer count or required expertise with
the developer before requesting reviews. Until that is settled, report the review as PENDING.
Record an explicit waiver as SKIPPED with its reason, never as an approval.

## Eligible reviewers

No reviewers are configured yet. Ask the developer for an eligible GitHub handle before
requesting human review. Verify repository access when tooling permits; do not invent entries.

| GitHub handle | Review areas | Scope restrictions / eligibility |
|---|---|---|

Keep entries limited to review-relevant GitHub handles and responsibilities; do not add personal
contact information.

## Additional scope-specific requirements

None configured. Add agreed rows below when a scope needs more than the default, such as a
specific expertise area or additional independent approvals. A count is the total number of
distinct developer approvals required for that scope.

| Scope / paths | Required expertise | Minimum developer approvals |
|---|---|---|

## Updating the guide

Update the roster or requirements only on a developer's instruction. Check the current guide
on each review request, and let the developer resolve ambiguous ownership or overlapping
requirements. For a one-off reviewer selection, do not silently make a permanent roster entry.
