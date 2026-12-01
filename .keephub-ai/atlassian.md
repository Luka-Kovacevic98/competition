# Atlassian MCP

Applies when: connecting an AI client to Jira, Confluence, or other Atlassian products
through the Atlassian Remote MCP Server.

Each developer connects with their own Atlassian account using OAuth 2.1. The server
respects that account's existing product permissions. Never share OAuth credentials or
commit authentication data to a repository.

## Access policy

Use the account with the least Atlassian access needed for the work. Start with reading and
searching tickets and pages. Only comment when asked, and show the proposed comment before
posting it. Do not edit ticket fields, change statuses, create tickets, post worklogs, or
perform other write actions without an explicit request.

MCP client tool selection is a safeguard, not an access boundary. Atlassian MCP may expose
write-capable actions; the user account's Atlassian permissions remain the effective access
control. Review each proposed write in the client before approving it.

## Server and authentication

Use Atlassian's current v2 endpoint:
`https://mcp.atlassian.com/v2/mcp`

Use the interactive OAuth 2.1 sign-in flow for personal, interactive use. Do not put an API
token or OAuth credential in command arguments, configuration files, chat, source files, or
logs. Atlassian API-token authentication is an optional organization-admin-enabled mode for
non-interactive integrations; it is not the recommended setup for a developer's interactive
client.

## Copilot CLI setup

Add the remote server to your user-level Copilot CLI configuration:

```sh
copilot mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp
```

Complete the Atlassian sign-in flow when prompted. Verify the connection with
`copilot mcp get atlassian`. Inspect the available tools and disable write-capable tools if
the client supports per-tool selection; still review and approve every write action.

## Claude Code setup

Add the server to your user scope:

```sh
claude mcp add --scope user --transport http atlassian https://mcp.atlassian.com/v2/mcp
```

Start a Claude Code session, run `/mcp`, and complete Atlassian OAuth. Verify the connection
with `claude mcp get atlassian`. Keep Claude Code's local authentication state private and
out of source control.

## VS Code Copilot setup

In VS Code, run **Chat: Open Customizations** from the Command Palette, select **MCP
Servers**, and add an HTTP server to **Global > Copilot Global** with:

- **Server ID:** `atlassian`
- **URL:** `https://mcp.atlassian.com/v2/mcp`

Alternatively, run **MCP: Add Server** and select a personal configuration destination.
Complete Atlassian OAuth when prompted. In Copilot Chat's **Agent** mode, inspect the tools
picker and disable write-capable tools when per-tool selection is available. Verify the
connection in the MCP Servers view.

## JetBrains Copilot setup

In WebStorm, open Copilot Chat in **Agent** mode, open the tools menu, and choose **Configure
your MCP server > Add MCP Tools**. In the personal `mcp.json` configuration, add:

```json
{
  "servers": {
    "atlassian": {
      "url": "https://mcp.atlassian.com/v2/mcp"
    }
  }
}
```

Complete Atlassian OAuth when prompted. In Copilot Chat's tools menu, inspect the available
Atlassian tools and disable write-capable tools when per-tool selection is available. Keep
the personal configuration and authentication state out of source control.

## Verify and protect access

In each client, confirm the Atlassian server is connected and that the signed-in account is
the intended one. For a low-impact first request, ask the client to search for a known
ticket or page without changing anything, then inspect the MCP tool call and result.

OAuth credentials are stored by each client for the signed-in user. Protect the client's
local configuration and credential store from access by other users. If a credential is
exposed, revoke it from Atlassian and sign in again.

## See also

- [`traceability.md`](traceability.md) — rules for reading tickets, comments, and other
  issue-tracker actions.
- [Atlassian Remote MCP Server setup](https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/)
- [Atlassian MCP authentication](https://support.atlassian.com/atlassian-ai-gateway/docs/authentication-and-authorization/)
