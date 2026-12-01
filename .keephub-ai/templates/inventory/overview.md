# <System name>: system overview (Phase 1)

> Inventory of the system as found. This document describes what exists today, based on the code in this repository at commit `<short hash>` (<version>, <YYYY-MM-DD>). Anything that cannot be proven from the code is marked **UNVERIFIED**.
>
> Scope: <whole repository, or the folders and applications covered; what is left out>.
>
> Links are relative to this file. Line numbers refer to that commit.

<!-- Method: .keephub-ai/project-indexing.md. Write in English. Every claim gets a code link or UNVERIFIED. Never reproduce secrets. Write "Not applicable" for a section that does not fit this product. Delete these comments when done. -->

---

## 1. What the system is, in one paragraph

<!-- What it does, for whom, where it runs. Who uses it and how much (with source), and whether it is actively maintained (from git log: last change, tickets, contributors). -->

---

## 2. Tech stack

<!-- One subsection per application or package in the repository. -->

### 2.1 <Application> (`<folder>/`)

| Component | Declared version | Locked version | Status / notes |
|---|---|---|---|
| | | | <!-- supported / outdated / deprecated / end of life, with date --> |

<!-- Also note: mismatches between manifest and lockfile, several lockfiles, undeclared dependencies that are imported, declared dependencies that are never imported. -->

---

## 3. Project structure

| Path | What it contains |
|---|---|
| | |

---

## 4. Entry points

<!-- Use the subsections that fit: services and APIs, user interfaces, command-line tools, libraries (public API), jobs. Say how access is controlled and what is unknown. -->

### 4.1 Services and APIs

| Method & path (or operation) | What it does | Access | Defined in |
|---|---|---|---|
| | | | |

### 4.2 User interfaces

| URL or screen | What the user sees | Defined in |
|---|---|---|
| | | |

### 4.3 Command-line tools, scripts and public library API

---

## 5. How to build, run and deploy

| Step | <Application> | <Application> |
|---|---|---|
| Install | | |
| Local development | | |
| Test | | |
| Build | | |
| Run in production | | |

<!-- Required runtime versions, private packages, CI/CD, release process (from git history), where it runs in production (or UNVERIFIED). -->

---

## 6. Configuration and environment variables

<!-- The complete list taken from the code, not only from the docs. Say which documentation is incomplete. -->

### 6.1 <Application>

| Variable | Used in | Default if missing | Purpose |
|---|---|---|---|
| | | | |

### 6.2 Hardcoded values and hidden business settings

| Value | Where | What it means |
|---|---|---|
| | | <!-- never write a secret value; describe it --> |

---

## 7. External dependencies

| System | Used for | How | Evidence |
|---|---|---|---|
| | | | |

<!-- End with what was looked for and not found (email sending, queues, analytics, monitoring, ...). -->

---

## 8. Scheduled jobs, cron tasks and background workers

---

## 9. Early observations

<!-- Short bullets, details follow in Phase 2: security, fragile parts, unused or dead code (with evidence: no imports found), duplication, tests, and whether today's hosting or architecture matches the project's own standards (name the standard). -->

---

## 10. Proposed modules for Phase 2

Please confirm, merge, split or rename these before Phase 2 starts. Each will get its own file in `docs/inventory/modules/`.

| # | Module | What it covers | Main files |
|---|---|---|---|
| 1 | `<kebab-case-name>` | | |

Suggested order for Phase 2: <order, with the reason>.
