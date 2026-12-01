# 0001 - Build the competition plugin as a React app on the KeepHub bridge

Status: Proposed
Change: `openspec/changes/build-react-competition-plugin`

## Context

The Store Competition design exists only as a static HTML mockup. The original plugin (InTouchPlugin-Competition) uses an older React/Material-UI v4 stack. The newer plugin template (keephubplugin-exact-payslip) uses React 19, TypeScript, Vite, MUI and `@retailintouch/keephub-plugin-bridge` 2.x.

## Decision

Build a new plugin application in `plugin/` following the payslip template, integrated with KeepHub through the bridge (user, theme, `jwtPluginToken`). Talk to the existing competition backend through its `/api/v1` contract behind a `DataSource` interface, with an in-memory mock implementation for local runs. Validate score CSV files in the browser and reject the whole file on any error.

## Consequences

- The plugin works inside KeepHub with the host theme and authentication.
- The backend is unchanged and out of scope; the contract must stay compatible.
- Depends on a private GitHub Packages dependency.
- Import is stricter than the original: files the old backend tolerated can now be rejected.
- Hard to undo once other teams build on `plugin/`; the HTML mockup is kept as the design reference.
