# Documentation

Applies when: adding or changing documentation, instructions, or context files in a project
using this kit.

A fact about a project lives in exactly one place. Other documents link to it instead of
repeating it.

## `AGENTS.md` is the single source of instructions

- `AGENTS.md`, at the repository root, is the **only** place project-wide instructions and
  conventions are written. No AI tool gets its own copy of the content.
- Keep it short; link to specs, standards and other docs instead of repeating them.
- It contains a managed block (between `<!-- keephub-ai:start -->` and
  `<!-- keephub-ai:end -->`) maintained by this kit, plus the project's own sections
  (Overview, Stack, Commands, Conventions, Path-specific rules, Links). Only the project owns
  what is outside the markers; see the templates' `AGENTS.md` for the expected shape.

## Tool stubs

Tool-specific instruction files MUST NOT contain content of their own; they point to
`AGENTS.md` so every tool follows the same rules:

- `CLAUDE.md` is exactly one line: `@AGENTS.md`.
- `.github/copilot-instructions.md` is a short stub (two lines) pointing to `AGENTS.md`, kept
  because some Copilot surfaces read only this file, not `AGENTS.md`.
- A future Cursor adapter follows the same rule: a stub, never a copy.

## Project context file

A project's stack, folder structure and similar facts live in its own project-context file
(for example `docs/project-context.md`, or wherever a project already keeps this). It stays
where it already is if one exists; `AGENTS.md` links to it rather than duplicating it.

## Path-specific instructions

Path-scoped instruction files (for example `.github/instructions/*.instructions.md`) stay
where they are; `AGENTS.md` lists them under a "Path-specific rules" section so every tool,
not only the one that reads them natively, knows they exist.

## Architecture decisions

A decision that other work will have to follow, that is hard to undo, or that chose between
real alternatives gets an Architecture Decision Record (ADR) in `docs/decisions/`, using the
kit's `templates/adr.md` template (`.keephub-ai/templates/adr.md`). Not every choice needs one — see [`workflow.md`](workflow.md) for
when a tier requires an ADR.

## Inventory of an existing codebase

A repository without a description of its current behaviour gets an inventory in
`docs/inventory/`, written with the `index-project` skill; see
[`project-indexing.md`](project-indexing.md).

## Language

All documentation, instructions, commit messages and code comments are written in English.

## See also

- [`workflow.md`](workflow.md) — when an ADR is required (Architectural / risky tier).
- [`traceability.md`](traceability.md) — tickets, the decision log and how records are linked.
- [`review-gates.md`](review-gates.md) — documentation checks that are part of code review.
