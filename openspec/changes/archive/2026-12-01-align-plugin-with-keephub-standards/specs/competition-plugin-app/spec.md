## MODIFIED Requirements

### Requirement: Plugin runs inside the KeepHub bridge
The plugin SHALL render inside `KeephubProvider` from `@retailintouch/keephub-plugin-bridge`, read the user, theme and `jwtPluginToken` only through the session module (`useSession()`), and use the token as a bearer token for backend calls.

#### Scenario: Themed from the host
- **WHEN** the host provides a `themeConfig` with primary colour `#1b7f3b`
- **THEN** buttons and headers in the plugin use `#1b7f3b` as the primary colour

#### Scenario: Backend call is authenticated
- **WHEN** the plugin requests `GET /api/v1/competitions`
- **THEN** the request has the header `Authorization: Bearer <jwtPluginToken>`

#### Scenario: Impersonated session
- **WHEN** the decoded `jwtPluginToken` has `userData.impersonated = true`
- **THEN** the plugin shows only the impersonation warning and does not load competition data
