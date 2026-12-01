# <Repository name>

<!-- Template from this kit. Keep this file short: link to other documents
     instead of repeating them. Delete these comments when done. -->

<!-- keephub-ai:start -->
## AI workflow

Pick a tier before starting any change:

- **Small** — bug fix, text/config change, dependency bump, single-file change: fix directly.
- **Feature** — new observable behaviour: OpenSpec change, then Superpowers execution.
- **Architectural / risky** — new components/stores, contract changes, auth/security/data
  model, hard to undo: Feature process plus `design.md` and an ADR.

Do not use OpenSpec or Superpowers for Small changes.
If unsure, take the higher tier; a task may move up, never down.

Full process: [`.keephub-ai/workflow.md`](.keephub-ai/workflow.md); tickets, decisions and
commit links: [`.keephub-ai/traceability.md`](.keephub-ai/traceability.md).
Skills: `choose-workflow`, `adopt-setup`, `setup-openspec`, `index-project`.
GitHub/Jira integrations: [review and finalization](.keephub-ai/review-finalization.md).
<!-- keephub-ai:end -->

## OpenSpec workflows

Use the shared OpenSpec workflows for changes that need OpenSpec:

| Workflow | Instructions |
|---|---|
| OpenSpec overview | [.claude/skills/openspec/SKILL.md](.claude/skills/openspec/SKILL.md) |
| Explore | [.claude/skills/openspec-explore/SKILL.md](.claude/skills/openspec-explore/SKILL.md) |
| Propose | [.claude/skills/openspec-propose/SKILL.md](.claude/skills/openspec-propose/SKILL.md) |
| Apply | [.claude/skills/openspec-apply-change/SKILL.md](.claude/skills/openspec-apply-change/SKILL.md) |
| Update | [.claude/skills/openspec-update-change/SKILL.md](.claude/skills/openspec-update-change/SKILL.md) |
| Sync specifications | [.claude/skills/openspec-sync-specs/SKILL.md](.claude/skills/openspec-sync-specs/SKILL.md) |
| Archive | [.claude/skills/openspec-archive-change/SKILL.md](.claude/skills/openspec-archive-change/SKILL.md) |

<One paragraph: what this repository is, who uses it, where it runs.>

## Overview

<One or two sentences on purpose and scope, if not already said above.>

## Stack

<!-- Languages, frameworks and major versions. Link the project-context file
     instead of repeating details here. -->

See [`docs/project-context.md`](docs/project-context.md) for the full stack and
folder structure.

## Commands

```bash
# Install
<command>

# Build
<command>

# Test
<command>

# Lint
<command>
```

## Conventions

<!-- Project-specific conventions only: naming, exports, formatting, error
     handling, i18n. -->

## Path-specific rules

<!-- One row per `.github/instructions/*.instructions.md` file, so every AI
     tool knows it exists even if it does not read it natively. -->

| Path pattern | Instructions |
|---|---|
| | |

## Links

<!-- Specs, standards, decision records and anything else worth pointing to. -->

- Architecture decisions: [`docs/decisions/`](docs/decisions/)
