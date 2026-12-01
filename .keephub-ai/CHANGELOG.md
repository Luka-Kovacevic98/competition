# Changelog

All notable changes to this project are documented in this file.

## Unreleased

### Changed

- Updated Jira finalization guidance with explicit interactive gates, safer Checklist Text
  field discovery and write reconciliation, and clearer cross-host review handling.
- Added per-user Atlassian MCP setup guidance for Copilot CLI, Claude Code, VS Code, and
  WebStorm, using OAuth and existing Atlassian permissions.
- Expanded per-user Superhuman Docs MCP setup guidance to Claude Code, VS Code, and JetBrains
  Copilot, with client-specific configuration and tool restrictions; corrected the Copilot CLI
  bearer-token example.
- Updated repository references to the new `keephub-ai-kit` name.

## [0.3.0] - 2026-11-05

### Added

- Conditional `request-review` and `jira-finalize` skills for GitHub and Jira projects:
  revision-specific agent/PR review, hours-only worklogs, approved completion comments,
  developer-owned DoD updates, and verified Code Review/Test transitions.
- GitHub remote detection, a remembered interactive Jira choice, explicit integration
  flags for CI/Enterprise hosts, and a project-owned reviewer-guide template.
- Bootstrap tests for integration selection, persistence, dry runs, manifest coverage,
  and preserving project-owned skills and reviewer rosters.

### Changed

- Shared traceability guidance requires ticket keys in related commit subjects without
  relying on hooks and approval of the complete user-facing Jira comment before posting.
- Story acceptance checklists remain manual; other hosts/trackers keep the generic
  workflow without assumed Jira/GitHub access or requirements.
## [0.2.0] - 2026-10-26

### Added

- `index-project` skill and `core/project-indexing.md`: evidence-based inventory of an
  existing codebase in `docs/inventory/`, generic for any kind of product. Every phase
  (overview, modules, feature catalogue, assumptions, first specs) can be run on its own;
  missing input is asked for, never invented.
- Inventory templates in `core/templates/inventory/`, installed as
  `.keephub-ai/templates/inventory/`.
- Tests for the new skill and templates.

### Changed

- The managed `AGENTS.md` block lists the `index-project` skill.

## [0.1.0] - 2026-10-21

Initial release.

### Added

- Core workflow documents (`core/`), the `choose-workflow`, `adopt-setup` and
  `setup-openspec` skills, and the base OpenSpec config.
- Templates and the managed `AGENTS.md` block (`AGENTS.md` is the single
  instruction source; `CLAUDE.md` and Copilot files are stubs).
- `scripts/bootstrap.sh`: install and update the managed `.keephub-ai/`
  directory, skills and `AGENTS.md` block, with `--dry-run`, `--check`,
  `--ref` and `--no-copilot-stub`.
- Optional ticket-trail add-on (`optional/ticket-trail/`): `commit-msg` hook
  (ticket, `Spec:` and `Decision:` trailers), agent decision-trail hook,
  warning-only pull request check workflow, and plan-writer agents.
- `core/traceability.md` and the decision, status and verification templates
  (`core/templates/`, installed as `.keephub-ai/templates/`).
- `README.md` and the plain-bash test suite, including end-to-end scenarios.
