# keephub-ai-kit

A small kit that gives any repository the same AI-assisted workflow: one
instruction file (`AGENTS.md`), a shared set of workflow documents, and
skills that pick the right process for each change and describe existing code. It works with Copilot CLI,
VS Code and JetBrains Copilot, and Claude Code; Cursor can be added later.

`scripts/bootstrap.sh` installs the kit into a repository. Everything the kit
owns lives in `.keephub-ai/` and is replaced on every run; everything else in
your repository stays yours.

## Quick start: new repository

```sh
git clone <kit-url> keephub-ai-kit
keephub-ai-kit/scripts/bootstrap.sh /path/to/your-repo
```

Then, in your repository: run `openspec init`, install the Superpowers plugin
for your tool, fill in the `## Commands` section of `AGENTS.md`, and start a
new AI session.

## Quick start: existing repository

1. Run `scripts/bootstrap.sh /path/to/your-repo`. It never rewrites your
   existing files: it appends a managed block to `AGENTS.md` and warns when
   `CLAUDE.md` or `.github/copilot-instructions.md` hold their own content.
2. In a new AI session, run the `adopt-setup` skill. It merges the duplicated
   instructions into `AGENTS.md` on a branch, shows the diff, and asks for
   approval before removing anything.
3. Run the `setup-openspec` skill to configure OpenSpec for the project.
4. Optional, when the codebase is not yet understood: run the `index-project` skill (see
   below).

## Indexing an existing codebase

The `index-project` skill writes an evidence-based inventory to `docs/inventory/`
(method: `.keephub-ai/project-indexing.md`). It fits any kind of product. Each phase
runs on its own, so ask for exactly the one you need:

| Phase | Ask for | Output |
|---|---|---|
| 1 | "index-project: overview" | `00-overview.md`, with a proposed module list |
| 2 | "index-project: module `<name>`" | `modules/<name>.md` |
| 3 | "index-project: catalogue" | `feature-catalog.md` |
| 4 | "index-project: assumptions" (optional) | `assumptions.md` |
| 5 | "index-project: specs" (optional) | OpenSpec specs |

It is read-only, stops for review after each phase, and does not invent missing input.

## Update

Re-run the script, optionally pinned to a release:

```sh
scripts/bootstrap.sh /path/to/your-repo --ref v0.1.0
```

Use `--dry-run` to see what would change without writing anything. The script
refuses to overwrite `.keephub-ai/` if it was edited locally; propose the
change in the kit instead, or pass `--force` to discard the local edits.
A second run with no new version changes nothing.

## CI

```sh
scripts/bootstrap.sh /path/to/your-repo --check
```

Exits non-zero when a file under `.keephub-ai/` no longer matches its manifest.

## Workflow tiers

Every change gets a tier before work starts. If unsure, take the higher tier.

| Tier | When | Process |
|---|---|---|
| Small | Bug fix, text/config change, dependency bump, single-file change | Fix directly; add a regression test when cheap |
| Feature | New behaviour that a user or another system observes | OpenSpec change, plan review, Superpowers execution, verify, archive |
| Architectural / risky | New components or stores, contract changes, auth/security/data model, hard to undo | Feature process plus `design.md` and an ADR |

Details: `core/workflow.md`, installed as
`.keephub-ai/workflow.md`.

## What gets installed

| Path | Owner | Notes |
|---|---|---|
| `.keephub-ai/` | Kit | Replaced on every run; checksummed in `.manifest` |
| `AGENTS.md` | Project | Created from a template if missing; only the block between `<!-- keephub-ai:start -->` and `<!-- keephub-ai:end -->` is managed |
| `CLAUDE.md` | Project | Stub (`@AGENTS.md`), created only when missing |
| `.github/copilot-instructions.md` | Project | Stub pointing at `AGENTS.md`, created only when missing |
| `.claude/skills/`, `.github/skills/` | Kit | Kit skills; a name clash with your own skill is skipped with a warning |
| `docs/reviewers.md` | Project | Created only when a GitHub/Jira integration is enabled and the file is missing; never overwritten |

## GitHub reviews and Jira finalization

Bootstrap detects GitHub from configured `github.com` remotes and installs `request-review`.
It asks whether the project uses Jira on the first interactive run, installing
`jira-finalize` when enabled. The Jira answer is remembered on updates. For CI, select
explicitly; without a saved answer, non-interactive runs skip Jira and print an enable hint:

```sh
scripts/bootstrap.sh /path/to/your-repo --jira
scripts/bootstrap.sh /path/to/your-repo --no-jira
scripts/bootstrap.sh /path/to/enterprise-repo --github --jira
```

`--github` enables GitHub Enterprise/SSH-alias projects; `--no-github` disables the integration.
Explicit GitHub overrides are remembered; otherwise remotes are re-detected. Dry runs never
prompt or save selections. Disabling an integration removes only its kit-managed client
skills, preserving project-owned skills and reviewer configuration.

Use `request-review` for local agent review and scope-appropriate PR/Copilot/developer review.
Use `jira-finalize` for hours-only worklogs, separately approved comments, developer-owned
DoD updates and Code Review/Test transitions. Story acceptance checklists remain manual.
On Jira projects using a different code host, review automation reports missing capabilities
instead of assuming GitHub. No integration is required for the generic kit workflow.

Full behavior: `core/review-finalization.md`, installed as
`.keephub-ai/review-finalization.md`. Fill in the project-owned `docs/reviewers.md` roster;
review requests do not count as approvals.

## Tools

| Tool | Reads | Skills |
|---|---|---|
| Copilot CLI | `AGENTS.md` | `.github/skills/` |
| VS Code Copilot | `AGENTS.md` | `.github/skills/` |
| JetBrains Copilot | `.github/copilot-instructions.md` (stub) | `.github/skills/` |
| Claude Code | `CLAUDE.md` (stub) | `.claude/skills/` |
| Cursor | Later; see `adapters/cursor/README.md` in the kit | |

## Why stubs exist

`AGENTS.md` is the single source of instructions. Not every tool reads it:
support differs per tool and per IDE, see GitHub's
[custom instructions support table](https://docs.github.com/en/copilot/reference/custom-instructions-support).
Claude Code reads `CLAUDE.md`, and some Copilot clients read only
`.github/copilot-instructions.md`. So those two files are thin stubs that
point to `AGENTS.md`, and nothing is duplicated. If you do not want the Copilot
stub, pass `--no-copilot-stub`.

## Optional: ticket trail

`optional/ticket-trail/` (see its README in the kit) is the opt-in traceability
layer described in `.keephub-ai/traceability.md`: a `commit-msg` hook that adds the
ticket from a `<KEY-123>-<slug>` branch to the subject (`fix(KEY-123,scope): ...`) and
`Spec:` / `Decision:` trailers, a decision-trail hook for Claude Code and Copilot
agents, a warning-only pull request check, and a plan-writer agent. Ticket prefixes
are configurable. It is not installed by the bootstrap script; the documents and
record templates (`.keephub-ai/templates/`) are.

## Developing the kit

Rules are in `AGENTS.md` in the kit. Every change bumps `VERSION` and
`CHANGELOG.md`. Run `bash tests/run.sh` before committing.
