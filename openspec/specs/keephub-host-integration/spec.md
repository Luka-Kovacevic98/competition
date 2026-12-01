# keephub-host-integration Specification

## Purpose

TBD - created by archiving change align-plugin-with-keephub-standards. Update Purpose after archive.

## Requirements

### Requirement: Single session module
The plugin SHALL read the Keephub bridge context in one session module only, and components SHALL obtain `user`, `orgunits`, `token`, `language` and the bridge through `useSession()`.

#### Scenario: Components use the session
- **WHEN** a component needs the user's language or the token
- **THEN** it calls `useSession()` and does not call `useKeephub()` or read `jwtPluginToken` itself

#### Scenario: Token is not a usable string
- **WHEN** `jwtPluginToken` is `{}` or an empty string
- **THEN** `useSession()` reports `inKeephub = false` and `token = ''`, and no backend call is made

#### Scenario: User is undefined
- **WHEN** the bridge provides `user = undefined`
- **THEN** the plugin renders without error with language `en` and no organisation units

### Requirement: Language fallback
The plugin SHALL use `user.preferredLanguage` as the language and SHALL fall back to `en` when it is missing.

#### Scenario: Preferred language present
- **WHEN** `user.preferredLanguage` is `nl`
- **THEN** the session language is `nl`

#### Scenario: Preferred language missing
- **WHEN** `user.preferredLanguage` is not set
- **THEN** the session language is `en`

### Requirement: Loading screen until the host answers
The plugin SHALL show a loading screen until the bridge calls `onBeforeLift`, using a stable (memoised) callback, and SHALL offer a reload button when Keephub has not answered within 10 seconds.

#### Scenario: Host answers in time
- **WHEN** the bridge calls `onBeforeLift` after 1 second
- **THEN** the loading screen disappears and the plugin screens render

#### Scenario: Host does not answer
- **WHEN** 10 seconds pass without `onBeforeLift`
- **THEN** the loading screen shows a "Reload" button that reloads the page

### Requirement: Iframe height reporting
The plugin SHALL report its content height to Keephub with the bridge's `setIframeHeight` on mount and whenever the content size changes.

#### Scenario: Content grows
- **WHEN** the leaderboard grows from 400 px to 900 px
- **THEN** `setIframeHeight` is called with a value of 900

### Requirement: Outside Keephub message
The plugin SHALL show the message "This plugin only works inside Keephub" instead of the screens when it is not embedded in the Keephub iframe or has no valid token, and SHALL NOT log console errors.

#### Scenario: Opened directly in a browser
- **WHEN** `http://localhost:5173/` is opened with `VITE_USE_MOCK=false` and the page is not inside an iframe
- **THEN** the message is shown and the console has no errors

#### Scenario: Mock mode
- **WHEN** the dev server runs with `VITE_USE_MOCK=true`
- **THEN** the plugin renders its screens with mock data and no outside-Keephub message

### Requirement: Environment examples
The repository SHALL contain `.env.example` and `.env.production.example`, each listing every `VITE_*` key used by the plugin (`VITE_API_URL`, `VITE_USE_MOCK`, `VITE_COMPETITION_CODE`).

#### Scenario: Production example
- **WHEN** a developer opens `plugin/.env.production.example`
- **THEN** it lists the three keys with `VITE_USE_MOCK=false` and no secret values
