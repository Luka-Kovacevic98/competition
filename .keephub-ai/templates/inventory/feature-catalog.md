# <System name>: feature catalogue (Phase 3)

> Decision list for <the rewrite / the change>. Each row is one thing the current system does (or holds), with a suggested decision. Fill in the **Decision** column; the result becomes the requirements list for the next version.
>
> Background and evidence: [00-overview.md](00-overview.md) and the module files in [modules/](modules/). Links are relative to this file; line numbers refer to commit `<short hash>`.

<!-- Method: .keephub-ai/project-indexing.md. Rows come only from module files. Delete these comments when done. -->

## How to read this table

- **Complexity**: effort and risk to **rebuild** the feature (Low / Med / High), not how complicated the current code is.
- **Evidence of use**: usage statistics if they exist, otherwise indirect evidence (wired into the screens, recent git activity, tickets). "Unknown" means the code alone cannot tell.
- **Suggested decision**:
  - **Keep**: rebuild with the same behaviour.
  - **Change**: rebuild, with the behaviour changed as described.
  - **Drop**: don't rebuild.
  - **Unsure**: needs an answer from users or stakeholders first.

## Feature table

<!-- One subsection per area, lettered A, B, C ... Keep "F" for platform, security and operations findings, and "N" for candidate new capabilities. -->

### A. <Area>

| # | Feature | Description | Module | Main files | Complexity | Evidence of use | Suggested decision | Reason | Decision |
|---|---|---|---|---|---|---|---|---|---|
| A1 | | | [<module>](modules/<module>.md) | | | | | | |

### F. Platform, security and operations

| # | Feature | Description | Module | Main files | Complexity | Evidence of use | Suggested decision | Reason | Decision |
|---|---|---|---|---|---|---|---|---|---|
| F1 | | | | | | | | | |

### N. Candidate new capabilities (not in today's system)

| # | Capability | Why | Complexity | Suggested decision | Reason | Decision |
|---|---|---|---|---|---|---|
| N1 | | | | | | |

## Risks

Ordered roughly by impact.

| # | Risk | Why it is hard | Mitigation |
|---|---|---|---|
| R1 | | | |

## Open questions

Collected from all module documents and grouped by who can answer them. The reference in brackets points to the source module's "Open questions" list.

### For business owners and users
- **Q-U1** <!-- question --> ([<module>](modules/<module>.md) <n>)

### For operations
- **Q-O1**

<!-- Add one group per other party (for example content editors, a supplier, another team). When answered, add below the question: "  - ✅ **Answered YYYY-MM-DD (<who>):** answer". -->
