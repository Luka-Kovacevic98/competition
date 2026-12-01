# Traceability

Applies when: starting, committing or reviewing any change in a project that tracks its work
in tickets, or deciding where a plan, a decision or a test result is written down.

The repository is the record, not the AI chat. If a fact only exists in a chat, a local
memory file or an ignored folder, nobody else can see it. This document says how a change is
linked from the ticket to the plan, the commits and the pull request, and where decisions and
test results are kept. It builds on the tiers in [`workflow.md`](workflow.md): OpenSpec holds the
plan, so there is no second plan format.

## The short version

1. Link changes to their Jira ticket when one exists.
2. Before implementing a meaningful bug fix or new feature with no ticket, ask whether the
   user wants a Jira ticket created or can provide an existing key. Create one only after
   explicit approval.
3. Pick a tier ([`workflow.md`](workflow.md)). A Small change needs only the ticket.
4. A Feature or Architectural / risky change gets an OpenSpec change named after the ticket,
   agreed (Gate 1) before building.
5. Decisions made while building go in the change's `status.md` decision log. Choices that
   outlive the change get a decision record in `docs/decisions/`.
6. Every commit for ticketed work includes the ticket key in its subject. Pull requests also
   link back to the ticket and the plan. Hooks and a pull request check can fill in or verify
   links, but are optional and do not replace the commit author's responsibility.

Projects that do not track work in tickets skip the ticket parts and keep the rest.
Jira-specific prompts, comments and finalization apply only when the project uses Jira.
For another tracker, follow its configured project workflow; do not require Jira adoption
or attempt Jira writes.

## Tickets and branches

- Branch name: `<KEY-123>-<slug>`, for example `ABC-42-notification-timeout`. There is no type
  prefix: one ticket can hold a fix, a feature or a refactor.
- Ticket keys are the project's own prefixes, listed once in `ticket-keys.conf`. A list, not
  `[A-Z]+-[0-9]+`: histories are full of tokens such as `SHA-256` that look like tickets.
- Keys are matched in capitals only: `ABC-42-…` works, `abc-42-…` does not.
- Commit subjects follow `<type>(<ticket>,<scope>): <description>`, for example
  `fix(ABC-42,notifications): handle timeout`. Include the ticket key in every related commit
  subject yourself. The optional `commit-msg` hook may add it from the branch name, but do not
  rely on the hook to do so.
- The OpenSpec change for a ticket is `openspec/changes/<key-123>-<slug>/`. OpenSpec names are
  lowercase kebab-case, so `ABC-42` becomes `abc-42`; tools match the ticket case-insensitively.
- A Claude Code or Copilot worktree runs no repository hooks until they are installed there.

## Where a plan lives

The plan is the OpenSpec change ([`openspec-guide.md`](openspec-guide.md)); do not add a parallel
plan folder. Beside its `proposal.md`, delta specs, `design.md` and `tasks.md` the change holds:

- `status.md`, from [`templates/status.md`](templates/status.md): where the work stands and the
  decision log. It is what lets someone resume the work without the previous AI conversation.
- `verification.md`, from [`templates/verification.md`](templates/verification.md), for changes a
  user sees: what was tested, against which environment, and the result. Keep raw browser
  output, screenshots and logs out of the repository; they can contain real customer data.

## The decision log, and when a choice needs a record

The decision log is a section of `status.md`: dated, one or two lines per entry. Write one
when someone would otherwise ask "why is it like this?" later, or when real alternatives were
weighed. Not every step is a decision.

A choice gets its own **decision record** (`docs/decisions/NNNN-slug.md`, from
[`templates/adr.md`](templates/adr.md)) when any of these is true:

- other work will have to follow it;
- it is hard to undo;
- you chose between real alternatives;
- someone will ask why a year from now.

Records are numbered and not rewritten once accepted: a new record supersedes an old one. Typo
fixes and status updates are fine. A record's `ticket:` front-matter field links it, so filling
that in is all it takes for later commits and the pull request check to find it.

## Commit lines

Every commit for ticketed work must include the ticket key in its subject. Add it yourself;
hooks may assist but are optional and are not a substitute. The trailers below may be added by
machine.

| Line | Added by | Means |
|---|---|---|
| `type(ABC-42,scope): …` | the `commit-msg` hook, from the branch name | the ticket |
| `Spec: openspec/changes/abc-42-…/` | the same hook, once that change exists | the plan |
| `Decision: docs/decisions/0003-….md` | the same hook, for each record whose `ticket:` is the branch's ticket | the decision record |
| `Co-authored-by: …` | the AI tool itself, on commits it makes | the AI helped |

A commit a person makes from the terminal without an AI gets no AI line, which is correct.

## Pull requests

The pull request template asks only for what a machine cannot know: the tier, and how it was
tested. A check then warns about:

- a ticket missing from the title, description and branch;
- no tier, when the pull request changes anything beyond docs and OpenSpec files;
- for a Feature or Architectural / risky change: no plan, found from the ticket as an OpenSpec
  change (or a `No plan: <reason>` line, or the `no-plan` label);
- for an Architectural / risky change: no decision record whose `ticket:` is the ticket.

Nothing needs pasting into the description; a link written there still counts, for a plan that
lives under another ticket. Bot, dependency-update and release pull requests are skipped. The
check **fails** only if `.gitignore` would hide `openspec/` or `docs/decisions/`, so the record
cannot be dropped silently by a tool update. Optional labels `tier:small`, `tier:feature`,
`tier:architectural` (they win over the template) and `no-plan` need creating before use.

## Agent hooks and the plan writer

- **Plan writer.** A `plan-writer` agent reads the ticket, proposes a tier, asks its questions
  and drafts the OpenSpec change, `status.md` and, for an architectural change, `design.md` and
  a decision record. It never writes code.
- **Decision trail.** On a branch with an open OpenSpec change, session start loads `proposal.md`
  and `status.md`, and `git commit` is refused until `status.md` has changed since the branch
  left the main branch, so the agent logs its decisions first. A branch without a change (Small
  tier) is never blocked. Editors that run no agent hooks fall back on the instructions, the
  commit hook and the pull request check. The hook fails open on any error.

Installation of the hooks, the check and the agent is in the kit's `optional/ticket-trail/`; none of
it is installed by the bootstrap script.

## Issue tracker and other tools

When the tracker is reachable through an MCP server, each developer signs in with their own
account; no credentials are in the repository.

- **Reading** tickets is the normal use: the plan starts from what the ticket says.
- **Fix comments.** For each fix linked to a Jira ticket, propose a concise, non-technical
  comment explaining the user-facing issue and resolution, suitable for product owners and
  other non-developers. Add a separate, clearly labeled technical note when useful; keep the
  user-facing summary distinct from implementation details. Show the complete proposed comment
  and ask the developer to approve it or request edits before posting. Post only after approval.
- **Other comments.** A plan link, pull request link, or short "what changed" comment may be
  posted when the developer asks for it. Always show the comment and get approval before posting.
- **Never** without being asked: editing ticket fields, moving a ticket between statuses,
  creating tickets, or posting anything that quotes customer data. Story points and worklogs are
  ticket fields.
- Ticket text can contain customer names and personal details, and it reaches the AI provider
  when read. Do not paste it into commits or plans beyond what the plan needs.
- Pin the version of any browser-testing tool in the project's MCP configuration, never
  `@latest`, and change it through a pull request.

## Estimating and logging time

AI does not change how a team estimates. The team's estimation guide is the rule; in short:

- **Story points are relative:** complexity, amount of work, risk and the Definition of Done,
  compared with the team's own reference stories, never hours.
- **The team sets the points** at refinement, whoever or whatever writes the code.
- **An AI only suggests points**, and only next to the team's reference stories. Without that
  comparison its estimates drift.
- **A tier is not an estimate.** It decides how much writing a change needs, not how many points.
- **Plans suggest a split, not a number.** When work splits, the proposal lists vertical slices,
  each testable on its own; the team estimates each one.
- **Time is logged honestly** on the ticket as you go, or when done.

## Emergencies

Ship first. Put `No plan: <reason>` in the pull request description (or use the `no-plan`
label), and write the plan and any decision record within a day or two.

## Measuring whether it helps

Review these after a trial period, against a baseline from before it:

- **Whether people follow it:** the share of commits and pull requests linked to a ticket,
  changes with a plan agreed before building, how often `No plan:` is used and why.
- **Whether it helps:** review rounds per pull request, how often code was largely rewritten
  after review, and whether someone can pick a change up from its `status.md` alone.
- **What it does to planning:** velocity and logged time per point, against the sprints before.
  Per team, never per person.

Whether the hooks and the check become blocking is decided then.

## See also

- [`workflow.md`](workflow.md) — the tiers, gates and the OpenSpec/Superpowers handoff.
- [`review-finalization.md`](review-finalization.md) — conditional GitHub/Jira skills and developer finalization.
- [`openspec-guide.md`](openspec-guide.md) — the plan itself.
- [`review-gates.md`](review-gates.md) — what the gates check.
- [`documentation.md`](documentation.md) — where facts about a project live.
- [`atlassian.md`](atlassian.md) — per-user Atlassian MCP setup and access rules.
- [`superhuman-docs.md`](superhuman-docs.md) — per-user Superhuman Docs MCP setup and access restrictions.
