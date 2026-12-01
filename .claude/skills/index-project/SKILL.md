---
name: index-project
description: "Use when an existing repository must be understood before a rewrite, a large change, a handover or the adoption of OpenSpec: describe it with an evidence-based inventory in docs/inventory/ (overview, one file per module, feature catalogue, optional assumptions and first specs). Each phase can be run on its own. Keywords: inventory, index project, document codebase, as-is analysis, feature catalogue, rewrite preparation, legacy."
---

# Index a project

Describes an existing codebase in `docs/inventory/`, following
[`.keephub-ai/project-indexing.md`](../../project-indexing.md). Read it fully before the first
phase; this skill adds the working steps. It applies to any kind of product (frontend,
backend, library, command-line tool, data pipeline, or a repository with several of these).

## Choose what to run

The person can ask for one phase or all of them. Match the request:

| Request | Run |
|---|---|
| "index this project", no phase named | Phase 1 only, then stop. Offer the next phase. |
| "overview" | Phase 1 |
| "module <name>" or "modules" | Phase 2 (for the named module, or the confirmed list) |
| "catalogue" or "feature catalogue" | Phase 3 |
| "assumptions" | Phase 4 |
| "specs" | Phase 5 |
| "all phases" | Phases 1 to 3 in order, stopping for review after each (and after each module) |

For any phase, first look at what already exists under `docs/inventory/` and check the
"Running a phase on its own" table in `project-indexing.md`. Missing input is never invented:
ask, offer the earlier phase, or mark **UNVERIFIED**.

## Before you start (every run)

1. Everything you write is in **English**, even when the conversation is not (see
   [`.keephub-ai/documentation.md`](../../documentation.md)).
2. Confirm with the person: the scope (folders or applications; exclude generated code,
   vendored dependencies and build output), who reviews this phase, and whether the optional
   Phases 4 and 5 are wanted.
3. Record the current commit for the document header:
   `git log -1 --format='%h %ad' --date=short`, plus the version from the manifest or tags.
4. Read-only: change nothing in the repository except files under `docs/inventory/` (and
   `openspec/specs/` in Phase 5). Never reproduce a secret you find: name the file and line,
   describe it, flag it for rotation.

## Phase 1: overview

1. Copy `.keephub-ai/templates/inventory/overview.md` to `docs/inventory/00-overview.md`.
2. Sources, in this order: dependency manifests and lockfiles, entry points and route or
   command definitions, configuration files and every read of environment variables (search
   for them, for example `process.env`, `import.meta.env`, `os.environ`), deploy and CI files,
   `.gitignore`, `git log`.
3. Fill every section that applies; write "Not applicable" for the rest. Link each claim to
   the file and line. Mark anything unproven **UNVERIFIED** and say what would verify it.
4. If the project has its own architecture or hosting standards, compare today's setup with
   them in section 9 and name the standard.
5. End with the proposed module list. **Stop and ask for review.**

## Phase 2: modules

1. Get the module list: from section 10 of `00-overview.md` once confirmed, or from the
   person. Without an overview, ask for the module name and its boundaries (or propose them
   from a quick read-only scan and wait for confirmation).
2. For each module, in the agreed order, copy `.keephub-ai/templates/inventory/module.md` to
   `docs/inventory/modules/<module>.md`.
3. Trace each flow end to end through the code (screens, API calls, commands or jobs). Record
   business rules with IDs, error handling and silent failures, and open questions.
4. If a module cannot be traced in one sitting, say so and propose a split.
5. **Stop after each module** for review, unless the reviewer asked for all at once. Keep
   one module per session when the repository is large.

## Phase 3: feature catalogue

1. Needs at least one module file; otherwise offer Phase 2 first. Rows come only from module
   files, never from the code alone.
2. Copy `.keephub-ai/templates/inventory/feature-catalog.md` to
   `docs/inventory/feature-catalog.md`.
3. One row per feature, with a suggested decision and reason. Leave the **Decision** column
   empty.
4. Collect every open question from the module files, grouped by who can answer them, with
   IDs.
5. **Stop and ask for review.**

## Phase 4: assumptions (only if asked)

Needs the catalogue's open questions. Record each assumed answer, with its basis, in
`docs/inventory/assumptions.md` from `.keephub-ai/templates/inventory/assumptions.md`.

## Phase 5: first specs (only if asked)

Needs catalogue rows with the Decision column filled in. Create OpenSpec specs for those
features, following [`.keephub-ai/openspec-guide.md`](../../openspec-guide.md); if OpenSpec is
not set up, offer the `setup-openspec` skill first. Reference feature and decision IDs in
each requirement.

## Re-running a phase

Update the existing file in place. Keep reviewer answers and all IDs, change only what no
longer matches the code, and name the new commit in the header.

## Hard rules

- Do not invent facts about production (hosting, users, access). Ask, or mark **UNVERIFIED**.
- Stop for review at the end of each phase; do not continue into the next one on your own.
- Say at the end of each run which phase is next and what it needs.
