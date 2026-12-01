## 1. Session module

- [x] 1.1 Create `plugin/src/session/` with `useSession()` (token validation, `en` fallback, undefined `user`), plus unit tests for the three token/user/language scenarios
- [x] 1.2 Move `useKeephub()` and JWT impersonation logic out of `ThemedApp.tsx` into the session module; update `bridge.d.ts` types (`setIframeHeight`, `onBeforeLift`)

## 2. Host behaviour

- [x] 2.1 Add the loading screen with stable `onBeforeLift` and 10 s Reload button in `App.tsx`; mock mode starts ready
- [x] 2.2 Add the `Page` wrapper reporting height via `setIframeHeight` on mount and resize; use it in `Plugin.tsx`
- [x] 2.3 Add the "This plugin only works inside Keephub" message and render it instead of `Plugin` when outside the host (not in mock mode)
- [x] 2.4 Add tests for loading/reload, height reporting and outside-host message

## 3. Config

- [x] 3.1 Add `plugin/.env.production.example`; confirm `.env.example` lists all `VITE_*` keys

## 4. Verification

- [x] 4.1 Run `cd plugin && npm run lint && npm run test:run && npm run build`, and check `npm run dev:mock` still shows all three screens
