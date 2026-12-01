# Dependency upgrades and known vulnerabilities

Applies when: adding, upgrading or removing a dependency, or when an audit tool reports a
vulnerability.

## Versions

1. Every direct dependency MUST be pinned to an exact version, not a range (`18.3.1`, not
   `^18.3.1`). Git or URL dependencies MUST point to a commit, not a branch or a tag.
   **Reason:** only exact versions guarantee the build installs what was tested; ranges and
   moving tags can silently change what ships.
2. The lockfile MUST be committed, and installs for development, tests and CI MUST use the
   lockfile-respecting install command (for example `npm ci`, not `npm install`/`npm update`).
3. Every package the code imports MUST be a direct dependency. Code MUST NOT rely on a
   package that is only present as a transitive or peer dependency: it can disappear or
   change version when the package that brought it in changes.

## When to upgrade

4. An audit (`npm audit`, or the project's equivalent) MUST run on every change that touches
   the dependency manifest or lockfile, and SHOULD run at least once a month for every
   actively deployed component.
5. Critical and high findings in dependencies that reach users MUST be fixed, or recorded as
   an exception (rule 10), before the component's next release.
6. Critical and high findings in dev-only dependencies (test runners, build tools) SHOULD be
   fixed the same way; they do not reach users but do run on developer machines and in CI.
7. Moderate and low findings SHOULD be fixed in the next routine upgrade of that component.

## How to fix a finding

8. Classify every finding into one route, and fix it by that route:

   | Route | When | Fix |
   |---|---|---|
   | Patch | A fixed version exists within the same major version | Raise the exact version |
   | Lockfile | The vulnerable package is indirect, and a fixed version is already allowed | Update the lockfile only |
   | Major | The fix needs a new major version | Upgrade as its own change (rule 11) |
   | Replace | The package is abandoned (no fix will come) | Move to an alternative, with tests |
   | No fix | No fixed release exists for any version | Record an exception (rule 10); recheck next upgrade |

9. A tool's "auto-fix" flag that applies suggestions blindly (for example `npm audit fix
   --force`) MUST NOT be used: it can apply downgrades or breaking changes without review.
   Peer-dependency conflicts MUST NOT be forced past with flags like `--legacy-peer-deps` or
   `--force`; packages whose ranges depend on each other are upgraded together instead.
10. An exception (a finding left unfixed) MUST be recorded in the change that handled the
    upgrade (`design.md`, or the commit message for a Small-tier bump), with: the advisory ID,
    the package and version, why it is not fixed, who accepted it and when, and when it will
    be checked again.

## Larger upgrades

11. A major upgrade of a core framework or library MUST be its own Feature-tier (or
    Architectural / risky, if breaking) change — see [`workflow.md`](workflow.md). Packages
    coupled through peer ranges move together, in the same change.
12. Before a major upgrade or a replacement, the affected code MUST have tests covering the
    behaviour at risk, passing before the upgrade starts. Without such tests, add them first,
    as their own change.
13. Official migration tools (codemods) SHOULD be used, with their output committed on its
    own before manual fixes, and checked: a codemod can leave code that compiles but behaves
    differently.
14. Routine patch and minor upgrades with no behaviour change MAY be grouped as a Small-tier
    change.

## Done

15. An upgrade is done when, from a clean install: the tests, build and any smoke tests pass,
    and the audit shows no critical or high findings without a recorded exception. Record the
    before/after finding counts in the change.

## See also

- [`workflow.md`](workflow.md) — which tier a given upgrade belongs to.
- [`review-gates.md`](review-gates.md) — verification checklist that applies here too.
