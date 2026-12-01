---
name: setup-openspec
description: "Use when a repository adopts OpenSpec, when the bootstrap script warns about openspec/config.yaml, or before the first OpenSpec change: run openspec init for Claude Code (the one OpenSpec structure every AI tool uses), point other AI tools to it from AGENTS.md, write openspec/config.yaml from the base (.keephub-ai/openspec/config.base.yaml) plus project context. Keywords: openspec init, openspec config, config.yaml, config.base.yaml, project context, spec setup."
---

# Set up OpenSpec

Runs `openspec init`, writes `openspec/config.yaml` from the kit's base plus this project's
context, and makes sure every AI tool follows the same OpenSpec workflow through `AGENTS.md`.

## Before you start

1. All of `config.yaml` and the project context are written in **English**, even when the
   conversation is not.
2. Check that `.keephub-ai/openspec/config.base.yaml` exists. If not, the kit is not synced:
   stop and ask the person to run the bootstrap script first.
3. Check that the `openspec` command is available (`openspec --version`). If not, stop and
   point to the OpenSpec README (https://github.com/Fission-AI/OpenSpec) for installation.
4. Check whether `AGENTS.md` exists. If it is missing, recommend creating it first from the
   kit's `templates/AGENTS.md`. Continue only if the person agrees; mention the gap in the
   final summary.
5. Look for OpenSpec integrations of other tools (for example `.cursor/commands/opsx-*.md`,
   `.cursor/skills/openspec-*`, or other `opsx`/`openspec-*` files outside `.claude/`). They
   are second copies of the same workflows (see Step 1). List any found and recommend the
   person removes them; do not delete them yourself.
6. Confirm with the person who reviews the project context once it is written.

## Step 1: initialise OpenSpec

This kit keeps **one** OpenSpec integration per repository, the Claude Code one
(`.claude/skills/openspec-*/SKILL.md` and `.claude/commands/opsx/`). Other AI tools follow
those same files through the pointer in `AGENTS.md` (Step 1b). Generating an integration per
tool would create copies of the same workflows that drift apart.

- No `openspec/` folder: run `openspec init --tools claude`.
- `openspec/` exists: do not run `init`. Run `openspec update` only if the person wants the
  integration refreshed.
- Never run `openspec init --tools` with a tool other than `claude`, also when someone asks
  for "support for Cursor" or similar: that support is the pointer in Step 1b.

What `openspec init` and `openspec update` do to existing files:

- They keep `openspec/config.yaml`, `openspec/specs/` and `openspec/changes/`.
- They regenerate the integration files in `.claude/`, so local edits to those generated
  files are lost. Check `git status` before and after, and tell the person which generated
  files changed.
- They do not remove the integration of another tool. Removing one is done by hand.

When `init` has just created `config.yaml` itself, that file is OpenSpec's default and is
replaced in Step 2.

## Step 1b: point other AI tools to the workflows

Make sure `AGENTS.md` contains a section pointing to the OpenSpec workflows, one row per
workflow, linking to its `.claude/skills/openspec-*/SKILL.md`. Check that every linked file
exists (the set of workflows depends on the OpenSpec profile).

A tool that does not read `AGENTS.md` gets its own instruction file with only a pointer to
`AGENTS.md` (see [`.keephub-ai/documentation.md`](../../documentation.md)).

## Step 2: write the shared part

Read `openspec/config.yaml` if it exists, and find the line
`# --- Project context below this line ---`.

| Current file | What to do |
|---|---|
| Missing | Copy `.keephub-ai/openspec/config.base.yaml` to `openspec/config.yaml` exactly. |
| No marker line (OpenSpec default, or written by hand) | Show the person what it contains. Replace it with a copy of the base. Move any project-specific text it had into the project context (Step 3) instead of losing it. |
| Has the marker line | Keep everything the project added: the text below the marker and extra rules. Make everything above the marker identical to the base, and make sure every base rule is present. |

The shared part MUST stay identical to the base, so it can be compared after the next sync.
Never edit `.keephub-ai/` itself — it is managed and synced read-only.

## Step 3: write the project context

Add it below the marker line, indented as part of `context: |`. It is sent with every
OpenSpec artifact instruction, so keep it short (aim for under 40 lines; OpenSpec's hard
limit is 50 KB) and include only what changes how a proposal, spec, design or task list is
written:

1. **What the system is**, in 3 to 5 lines: what it does, for whom, where it runs, and its
   status (live, not deployed, replacing another system).
2. **Where the facts are**: `AGENTS.md` (stack, layout, commands) and the project-context
   file. Link; do not repeat them.
3. **Capabilities in use**: the folder names in `openspec/specs/` and in open changes
   (`openspec list --specs`, `openspec list`), so new changes reuse them. Write "none yet" if
   there are none.
4. **Domain terms** that are easy to get wrong, one line each. Ask the person where unsure.
5. **Constraints** that every change must respect, for example an external contract that
   must not change, or data that must never appear in artifacts.

Sources, in this order: `AGENTS.md`, the project-context file, `README.md`. Ask the person
for anything these do not answer. Do not invent facts; leave them out instead.

Never write credentials, tokens, customer data or real identifiers of people into
`config.yaml`. Name a setting, never its value.

## Step 4: project rules (optional)

Add rules under `rules:` below the base rules, only when they are specific to this project,
for example how tests are written or which parts of the repo a proposal's Impact must name.

## Step 5: check

1. The file parses as YAML, and `context` is a string.
2. Everything above the marker line is identical to
   `.keephub-ai/openspec/config.base.yaml`, and every base rule is present.
3. `openspec list --json` shows a `root` for the repository.
4. Show the person the project context and **stop for review**. Do not commit unless the
   person asks. When they do, commit it on its own (tooling), separate from feature changes.

## Hard rules

- Do not change files in `.keephub-ai/`, application code, or other configuration.
- Do not weaken or remove base rules. Projects may only add stricter ones.
- Run `openspec init` only with `--tools claude`, and only when there is no `openspec/` yet.
  Never delete, reset or recreate `openspec/`, its `config.yaml`, specs or changes.
- Do not generate OpenSpec integrations for other tools, and do not copy skills into other
  tool folders; point to `.claude/` instead.

## See also

- [`.keephub-ai/openspec-guide.md`](../../openspec-guide.md) — writing OpenSpec changes once
  this is set up.
- [`.keephub-ai/documentation.md`](../../documentation.md) — `AGENTS.md` as the single source
  and tool stubs.
