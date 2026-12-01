## Context

`App.tsx` picks `KeephubProvider` or `DevKeephubProvider`; `ThemedApp.tsx` calls `useKeephub()` directly and decodes the JWT. The bridge (2.0.1) exposes `onBeforeLift` on `KeephubProvider` and `bridge.setIframeHeight`. Standard: `keephub-plugin-frontend` skill (RetailInTouch/keephub-standards). No `<StrictMode>` is used and must stay that way.

## Goals / Non-Goals

**Goals:** single bridge reader, loading screen, iframe height, outside-host message, language fallback, env examples.
**Non-Goals:** fake dev host, Playwright, `GET /me`, i18next, glass design, backend changes.

## Decisions

- **`src/session/` module** exposing `useSession()`. It is the only file importing `useKeephub`. Returns `{ inKeephub, user, orgunits, token, language, bridge }`. `inKeephub` is true when the token is a non-empty string. Alternative (hooks per component) rejected: spreads bridge knowledge.
- **Loading gate in `App.tsx`**: `onBeforeLift` is wrapped in `useCallback` and flips a `ready` state; a 10 s timer shows a Reload button. Mock mode starts `ready = true`.
- **Iframe height**: a `Page` wrapper uses `ResizeObserver` on its element and calls `bridge.setIframeHeight(height)` on mount and resize; no-op when `bridge` is absent. Wraps the `<main>` content in `Plugin.tsx`.
- **Outside host**: when not mock mode and the page is not in an iframe (`window.self === window.top`), or `inKeephub` is false, render the message component instead of `Plugin`, so no API calls (and no console errors) happen.
- **Types**: extend `bridge.d.ts` with `bridge.setIframeHeight(number)` and typed `onBeforeLift`.

## Risks / Trade-offs

- Exact `onBeforeLift` / `bridge` method signatures are inferred from the bundled dist, not docs → verify in the real host before go-live (standard rule 16).
- Outside-host detection relies on the token shape (`{}` outside Keephub per the skill) → covered by a unit test.
