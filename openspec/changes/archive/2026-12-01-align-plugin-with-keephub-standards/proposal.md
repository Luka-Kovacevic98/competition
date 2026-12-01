## Why

A review of `plugin/` against the `keephub-plugin-frontend` skill (RetailInTouch/keephub-standards) found gaps in the bridge integration: no single session module, no loading screen, no iframe height reporting, no "outside Keephub" message, and incomplete env examples. Inside the real Keephub app this can cause a clipped iframe, a blank screen before the bridge answers, and a crash when `user` is `undefined`.

## What Changes

- Add one session module (`useSession()`) that is the only code reading `useKeephub()`; it validates that `jwtPluginToken` is a non-empty string and tolerates an undefined `user`.
- Show a loading screen until the bridge calls `onBeforeLift` (stable callback), and offer a reload when Keephub does not answer.
- Report the iframe height on mount and on content size changes through the bridge's `setIframeHeight`.
- Show an "only works inside Keephub" message when opened outside Keephub, without console errors (mock mode is unaffected).
- Fall back to English when `user.preferredLanguage` is missing.
- Add `.env.production.example`; keep `.env.example` listing every `VITE_*` key.

Out of scope (deferred): fake dev host, Playwright e2e, `GET /me` rights, i18next, glass design.

## Capabilities

### New Capabilities
- `keephub-host-integration`: how the plugin starts up, sizes itself and behaves inside and outside the Keephub host.

### Modified Capabilities
- `competition-plugin-app`: the "Plugin runs inside the KeepHub bridge" requirement now reads the bridge only through the session module.

## Impact

- `plugin/src/App.tsx`, `ThemedApp.tsx`, `DevKeephubProvider.tsx`, `bridge.d.ts`, new `src/session/`, `src/components/` (loading, outside-host message).
- `plugin/.env.production.example`, `plugin/.gitignore` unchanged.
- No new runtime dependencies; no backend changes.
