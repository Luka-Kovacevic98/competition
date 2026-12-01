---
name: adopt-setup
description: "Use when onboarding an existing repository onto this kit: consolidate CLAUDE.md, .github/copilot-instructions.md and any linked context file into AGENTS.md, replace them with stubs, and report what changed. Never deletes content without showing a diff and getting approval. Keywords: adopt, consolidation, AGENTS.md, CLAUDE.md, copilot-instructions.md, project-context, migration."
---

# Adopt setup

Consolidates an existing repository's AI instruction files into `AGENTS.md`, the single
source this kit expects (see [`.keephub-ai/documentation.md`](../../documentation.md)). Run
this once per project, on a branch, never on `main` directly.

## Before you start

- Confirm you are on a dedicated branch, not the default branch. Create one if needed.
- This skill never deletes or overwrites content without first showing a diff and getting
  explicit approval from the person running it.

## Checklist

### 1. Read the existing files

Read `CLAUDE.md`, `.github/copilot-instructions.md`, and any linked context file they
reference (for example `.github/project-context.metadata.md`). Note every piece of unique
content: conventions, commands, stack facts, anything not already in `AGENTS.md`.

### 2. Merge into AGENTS.md

Merge the unique content into `AGENTS.md`, under the project's own headings (Overview, Stack,
Commands, Conventions, Path-specific rules, Links), outside the
`<!-- keephub-ai:start -->` / `<!-- keephub-ai:end -->` markers. De-duplicate: if the same
fact appears in more than one file, keep it once.

**Show the diff and get approval before removing anything** from `CLAUDE.md` or
`copilot-instructions.md`. Do not proceed to step 3 until the person has approved.

### 3. Replace the tool files with stubs

- Replace `CLAUDE.md` with exactly: `@AGENTS.md`
- Replace `.github/copilot-instructions.md` with the two-line stub pointing to `AGENTS.md`,
  unless the person chose `--no-copilot-stub`, in which case skip this file (leave it absent
  or removed, per their choice — confirm before deleting it).

### 4. Keep the project context file in place

A project-context file (for example `.github/project-context.metadata.md`) stays exactly
where it is; moving it would break links from skills and instructions that already point to
it. Add or confirm a link to it from `AGENTS.md`.

If the repository has no such file, create `docs/project-context.md` from the kit's
template, and only then fill it in. Do not create it if an equivalent file already exists
under another name or path.

### 5. List path-specific instructions

Find every `.github/instructions/*.instructions.md` file and list it under a
"Path-specific rules" section in `AGENTS.md`, so every AI tool — not only the one that reads
them natively — knows they exist.

### 6. Verify links resolve

Check that every link added or kept in `AGENTS.md`, and every link inside the skills and
path-specific instructions touched above, resolves to a file that exists. Fix or flag any
that do not.

### 7. Final report

Report, in three short lists:

- **Merged** — content moved into `AGENTS.md`, with its origin file.
- **Dropped as duplicate** — content that existed in more than one place, now kept once.
- **Left for a human decision** — anything ambiguous, contradictory, or that the person did
  not approve for removal.

## Hard rules

- Work on a branch; never commit directly to the default branch.
- Never delete or overwrite existing content without showing a diff and getting approval
  first.
- Never silently drop content: anything not merged is either reported as a duplicate or
  listed as left for a human decision.

## See also

- [`.keephub-ai/documentation.md`](../../documentation.md) — why `AGENTS.md` is the single
  source and how stubs work.
- [`.keephub-ai/workflow.md`](../../workflow.md) — the tier this kind of change falls under
  (usually Small).
