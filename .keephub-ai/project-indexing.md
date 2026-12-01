# Project indexing: describing an existing codebase

Applies when: a repository has no inventory and its behaviour must be understood before a
rewrite, a large change, a handover, or the adoption of OpenSpec. Works for any kind of
product: web or mobile frontends, backends and APIs, libraries, command-line tools, data
pipelines, and repositories that contain several of these.

Indexing produces an **evidence-based inventory** in `docs/inventory/`: what the system does
today, proven from the code, with every unproven claim marked. The inventory is the input for
decisions (keep, change, drop) and for the first OpenSpec specs.

## Output

| File | Phase | Template |
|---|---|---|
| `docs/inventory/00-overview.md` | 1 overview | `.keephub-ai/templates/inventory/overview.md` |
| `docs/inventory/modules/<module>.md` | 2 modules | `.keephub-ai/templates/inventory/module.md` |
| `docs/inventory/feature-catalog.md` | 3 catalogue | `.keephub-ai/templates/inventory/feature-catalog.md` |
| `docs/inventory/assumptions.md` | 4 assumptions (optional) | `.keephub-ai/templates/inventory/assumptions.md` |
| `openspec/specs/<capability>/spec.md` | 5 specs (optional) | [`openspec-guide.md`](openspec-guide.md) |

## Rules

### Evidence

1. Every claim about the system MUST link to the code, as a relative link with line numbers,
   for example `[orders.ts:46](../../src/api/orders.ts#L46)`.
2. The header of each document MUST name the commit (short hash, version, date) that its line
   numbers refer to. When the commit differs from the one in `00-overview.md`, say so.
3. A claim that cannot be proven from the repository MUST be marked **UNVERIFIED**, with what
   would verify it.
4. Information from people (owner, users, operations) MUST name the source and date, for
   example "(product owner, 2026-09-25)".
5. Evidence from sibling repositories MAY be used when marked with the repository name and
   the date of its last commit.
6. Secrets found in the code MUST NOT be reproduced. Name the file and line, say what kind of
   secret it is, and flag it for rotation.
7. Do not invent facts about production (hosting, users, traffic, access). Ask, or mark
   **UNVERIFIED**.

### Process

8. Indexing is **read-only**: no code, configuration or dependency changes in the indexed
   repository. Only files under `docs/inventory/` are written.
9. Work in phases and stop for review after each phase. Phase 2 stops after each module
   unless the reviewer says otherwise.
10. Every phase can be run on its own, see "Running a phase on its own".
11. Questions that come up go to the "Open questions" section of the document they came
    from. The feature catalogue collects them, grouped by who can answer them.

### IDs

12. Use stable IDs so decisions can be referred to from code comments, specs and tickets:

| Kind | Format | Where defined |
|---|---|---|
| Business rule | Module letter(s) + number, e.g. `S5` | Module file, section 3 |
| Feature | Area letter + number, e.g. `C7`; new capabilities `N1`, `N2` … | Feature catalogue |
| Risk | `R1`, `R2` … | Feature catalogue |
| Finding (security, platform, operations) | `F1`, `F2` … | Feature catalogue, area F |
| Open question | `Q-<group letter><number>`, e.g. `Q-U3` (users), `Q-O` (operations), one letter per party | Feature catalogue |
| Decision | `D1`, `D2` … | Feature catalogue |

13. IDs MUST NOT be reused or renumbered. A dropped item keeps its ID with the status
    "Dropped".

## Phases

### Phase 1: overview

Scan the repository and fill the overview template: what the system is, tech stack with
declared and locked versions and their support status, project structure, entry points, how
it is built and deployed, every configuration setting (from the code, not only from the
docs), hardcoded values, external dependencies, scheduled jobs, early observations. End with
a proposed module split and a suggested order.

Sources, in this order: dependency manifests and lockfiles, entry points and route or
command definitions, configuration files and every read of environment variables, deploy and
CI files, `.gitignore` (for what is missing from the repository), `git log` (dates, authors,
ticket IDs). Describe only the sections that apply to the product; write "Not applicable" for
the rest, so a reader knows it was checked.

Repositories with several applications get one subsection per application. If the whole
repository is too large for one pass, index it one application or folder at a time (the
agreed scope) and say in the header what is left out.

### Phase 2: modules

One module file per module: purpose, user flows (or API calls, commands, jobs), business rules
with IDs, data, integrations, error handling and silent failures, code quality notes, open
questions. Describe behaviour that a user or another system can observe, including the odd
parts. Those are what a rewrite silently breaks.

A module is a cohesive area of behaviour, usually 5 to 10 for a whole system. Split a module
that cannot be traced in one sitting.

### Phase 3: feature catalogue

One row per feature, taken from the module files, with a **suggested** decision (Keep,
Change, Drop, Unsure), a reason, and an empty **Decision** column for the owner. Add risks,
candidate new capabilities, and all open questions grouped by who can answer them.

### Phase 4: assumptions (optional)

When the owner asks to proceed before all questions are answered, record each assumed answer
with its basis. Every assumption can be overruled later.

### Phase 5: first specs (optional)

Turn the decided features into OpenSpec specs, one capability per folder, following
[`openspec-guide.md`](openspec-guide.md). Reference feature and decision IDs in each
requirement's description so the link to the inventory stays visible.

## Running a phase on its own

Each phase has inputs it prefers. When an input is missing, the phase does not silently
invent it:

| Phase | Needs | If missing |
|---|---|---|
| 1 overview | the repository | Nothing is required. |
| 2 modules | the module name and a short description of its boundaries | Take them from overview section 10 when it exists; otherwise ask the person, or run a quick read-only scan to propose them, and wait for confirmation. |
| 3 catalogue | at least one module file | Offer to run Phase 2 first; never fill rows from the code alone. |
| 4 assumptions | the catalogue's open questions | Offer to run Phase 3 first. |
| 5 specs | decided rows in the catalogue (Decision column filled) | Ask for the decisions; never decide for the owner. |

A phase run on its own still follows every rule above. Re-running a phase updates the existing
file in place: keep reviewer answers and IDs, and change only what no longer matches the
code (name the new commit in the header).

## Scale and cost

The cost of indexing grows with the size of the repository, mostly in Phase 2.

- Agree the scope first and exclude generated code, vendored dependencies, build output and
  lockfile contents (read the manifest, not the lockfile body).
- Search before reading: find entry points and references with grep, then read only the files
  a flow passes through.
- Run Phase 2 one module per session, so each session starts with a small context.
- To estimate the total, run Phase 1 and one representative module, then extrapolate from the
  usage of those two runs.
- Accuracy depends on how much a human reviews. Structure facts (dependencies, routes,
  configuration) are checkable by link; business rules need a reviewer who knows the product.
  Spot-check a few links per phase.

## After indexing

- The inventory is **frozen** as a record of the system as found. Correct factual mistakes,
  but do not update it to follow later changes. The specs take over.
- `AGENTS.md` links to the inventory and to the feature catalogue for background on decisions.
- Code comments MAY refer to inventory IDs (for example `// finding F4`) to explain why code
  is the way it is.

## See also

- [`documentation.md`](documentation.md) — language and where facts live.
- [`openspec-guide.md`](openspec-guide.md) — Phase 5 and the first change after indexing.
