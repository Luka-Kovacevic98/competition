# Review gates

Applies when: reviewing a plan or code for a Feature or Architectural / risky change, or
verifying any change before it is called done.

Plan review gates changes above Small; code review and verification gate every tier (see
[`workflow.md`](workflow.md)).

## Gate 1: plan review

Before any code is written, a second person (or the requester, for behaviour choices)
reviews the OpenSpec change's `proposal.md`, delta specs, `design.md` (if present) and
`tasks.md`. They check:

- **Why** is correct and traceable to a real trigger (ticket, bug, finding).
- The scenarios describe the behaviour actually wanted, including edge cases.
- Nothing material is out of scope that should be in scope, or vice versa.
- The design (if present) is safe: migration and rollback are covered, alternatives were
  considered for anything non-obvious.

Changes requested here go back to the proposal before any implementation starts.

## Gate 2: code review

Review applies to every tier. For GitHub projects, `request-review` coordinates local agent
review for Small changes and additional PR/Copilot/developer review for larger changes.
See [review and finalization](review-finalization.md) for conditional installation and gates.

Before merge, the reviewer checks the code against the ticket requirements and, when present,
the **delta specs**, not against their own idea of what the change should do:

- Every scenario in the delta specs is implemented and has a passing test.
- Nothing is added that the specs do not cover (scope creep goes back to the OpenSpec change,
  not silently into the code).
- The project's own conventions and standards hold (see the repository's `AGENTS.md`).
- Tests actually exercise the behaviour, not just the implementation detail.

## Verification checklist

Required before any task, pull request or archive is called done, on every tier:

- [ ] The repository's test command passes, with real output shown (not assumed).
- [ ] The repository's build/lint commands pass, if applicable.
- [ ] For Feature/Architectural tiers: `openspec validate <change-name> --strict` passes.
- [ ] For Feature/Architectural tiers: every task in `tasks.md` is ticked, or left unticked
      with a written reason.
- [ ] Nothing claimed as "done" or "fixed" without having run the command that proves it.

A claim of "it works" without shown command output does not satisfy this gate.

## See also

- [`workflow.md`](workflow.md) — where these gates sit in the overall flow.
- [`review-finalization.md`](review-finalization.md) — optional GitHub/Jira review and finalization.
- [`openspec-guide.md`](openspec-guide.md) — the artifacts Gate 1 reviews.
- [`superpowers-guide.md`](superpowers-guide.md) — `verification-before-completion` and
  `requesting-code-review` skills that implement this checklist during execution.
