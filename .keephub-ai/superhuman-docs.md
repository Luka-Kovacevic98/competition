# Superhuman Docs MCP

Applies when: configuring an AI client to read or edit approved Superhuman Docs content.

Each developer uses their own Personal Access Token (PAT). Never share a token or commit one
to a repository.

## Access policy

Before connecting, agree which workspaces, folders, or documents the developer needs. Issue a
personal PAT with read and edit access only to those approved paths, using the narrowest
permissions available. Do not connect if the account cannot enforce the approved content
scope.

The AI may read and edit existing pages and table data in the approved paths. It must not
create pages or documents, duplicate content, or delete pages or documents.

## Copilot CLI setup

Use the official endpoint:
`https://docs.superhuman.com/apis/mcp`

For Copilot CLI, expose only the tools needed to search, read, and edit existing pages and
tables:

```text
search
content_read
document_outline
page_describe
content_modify
page_update
table_rows_read
table_rows_manage
table_columns_read
```

If `superhuman-docs` is already configured with broader tools, remove that user-level entry
first with `copilot mcp remove superhuman-docs`. Then enter the PAT without echoing it and
add the server:

```sh
read -rsp 'Superhuman Docs PAT: ' SUPERHUMAN_DOCS_PAT
printf '\n'
copilot mcp add --transport http \
  --header "Authorization: Bearer $SUPERHUMAN_DOCS_PAT" \
  --tools 'search,content_read,document_outline,page_describe,content_modify,page_update,table_rows_read,table_rows_manage,table_columns_read' \
  superhuman-docs https://docs.superhuman.com/apis/mcp
unset SUPERHUMAN_DOCS_PAT
```

Do not expose `page_create`, `document_create`, `content_duplicate`, or any delete tools.
The MCP configuration stores the PAT locally; run the command only in a trusted terminal
and never enable shell tracing while handling it.

The allowlist limits tools available through this Copilot CLI configuration; it does not
change the PAT's permissions or prevent another MCP client from using the token's full
permissions. Prefer a server-enforced permission that also prevents creating pages. If the
service cannot enforce that restriction, treat the client allowlist as a safeguard only and
do not connect the PAT to other clients without equivalent restrictions.

## Claude Code setup

Only connect Claude Code when the server or PAT itself enforces the approved content scope
and prevents page or document creation, duplication, and deletion. Claude Code does not use
the Copilot CLI tool allowlist.

Enter the PAT in a trusted terminal without echoing it, then add a user-scoped server:

```sh
read -rsp 'Superhuman Docs PAT: ' SUPERHUMAN_DOCS_PAT
printf '\n'
claude mcp add --scope user --transport http \
  --header "Authorization: Bearer $SUPERHUMAN_DOCS_PAT" \
  superhuman-docs https://docs.superhuman.com/apis/mcp
unset SUPERHUMAN_DOCS_PAT
```

Check the connection with `claude mcp get superhuman-docs` or Claude Code's `/mcp` command.
The user-scoped connection is stored in `~/.claude.json`; keep it private and out of source
control.

## VS Code Copilot setup

In VS Code, open **Chat: Open Customizations** from the Command Palette, select **MCP
Servers**, and add the server to **Global > Copilot Global** (not a workspace configuration).
Alternatively, add it to the user-level `~/.copilot/mcp-config.json`:

```json
{
  "mcpServers": {
    "superhuman-docs": {
      "type": "http",
      "url": "https://docs.superhuman.com/apis/mcp",
      "headers": {
        "Authorization": "Bearer REPLACE_WITH_YOUR_PAT"
      }
    }
  }
}
```

Replace the placeholder only in the local user configuration; never put the PAT in a
workspace file such as `.vscode/mcp.json`. In Copilot Chat's **Agent** mode, open the tools
picker and enable only the tools in the allowlist above. Disable page/document creation,
duplication, deletion, and every other unneeded tool.

## JetBrains Copilot setup

In WebStorm, open Copilot Chat in **Agent** mode, open the tools menu, and choose **Configure
your MCP server > Add MCP Tools**. In the personal `mcp.json` configuration, add:

```json
{
  "servers": {
    "superhuman-docs": {
      "url": "https://docs.superhuman.com/apis/mcp",
      "requestInit": {
        "headers": {
          "Authorization": "Bearer REPLACE_WITH_YOUR_PAT"
        }
      }
    }
  }
}
```

Replace the placeholder only in the local, untracked configuration. In Copilot Chat's tools
menu, enable only the tools in the allowlist above and disable all others, especially
creation, duplication, and deletion tools.

These IDE tool selections are client-side safeguards, not server-side permission controls.
Only connect if the server or PAT also enforces the approved content scope and disallows
creation, duplication, and deletion. Review the available tools again after a server update.

## Keep the token local

Enter the PAT only in your local terminal, never in chat, source files, command examples,
shared scripts, or logs. Copilot CLI stores MCP credentials in the user-level
`~/.copilot/mcp-config.json`; Claude Code stores them in `~/.claude.json`. Protect those
files and any personal JetBrains MCP configuration from access by other users. On Linux and
macOS, use:

```sh
chmod 600 ~/.copilot/mcp-config.json
chmod 600 ~/.claude.json
```

After setup, run `copilot mcp get superhuman-docs` and confirm the server is enabled and its
tools are restricted to the allowlist above. In Claude Code, verify server-side restrictions;
in VS Code and WebStorm, confirm the server is connected and the tool pickers contain only
permitted tools. If a token is exposed, revoke it and issue a replacement.

## See also

- [`traceability.md`](traceability.md) — issue tracker accounts and related tool rules.
