---
ticket: <KEY-123 or none>
date: <YYYY-MM-DD>
environment: <local / preview URL / test tenant / ...>
---

# Verification — <Change title>

A summary, not the raw output: screenshots and logs stay out of the repository. Before saving,
check nothing here contains credentials, tokens, customer names or personal data.

## Automated checks

| Check | Result | Notes |
|---|---|---|
| `<test command>` | PASS / FAIL | |
| `<build or lint command>` | PASS / FAIL / NOT RUN | |
| `openspec validate <change-name> --strict` | PASS / FAIL | |

## By hand

| Scenario (from the delta specs) | What was done | Result |
|---|---|---|
| <scenario name> | <the steps taken, the input used> | PASS / FAIL |

## Not verified

What could not be checked, and why (for example, it needs a production environment).
