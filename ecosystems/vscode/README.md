# nambli in VS Code with GitHub Copilot

[**Add nambli to VS Code**](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522nambli%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fnambli.com%252Fmcp%2522%257D) · [**Add to VS Code Insiders**](https://vscode.dev/redirect?url=vscode-insiders%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522nambli%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fnambli.com%252Fmcp%2522%257D) · [Setup on nambli](https://nambli.com/connect-ai?client=vscode)

Use current desktop VS Code with **Copilot** selected as the session target. The [Copilot Global option](https://code.visualstudio.com/updates/v1_140) is available from VS Code 1.140. [Sign in to GitHub](https://code.visualstudio.com/docs/setup/copilot) with Copilot access, including Copilot Free where eligible. Check your remaining usage and any organization restrictions on MCP.

## Connect your calendar

1. Open **Chat: Open Customizations → MCP Servers** in the intended session. Reuse an existing `nambli` pointing to `https://nambli.com/mcp`. Stop if the same name points elsewhere. Copilot Global can share configuration with Copilot CLI on the same host. Verify access separately in each client.
2. For a new connection, choose the button for your editor above. The [installation URL](https://code.visualstudio.com/api/extension-guides/ai/mcp#install-an-mcp-server-from-configuration) opens server details. Review the name, HTTP endpoint, destination and trust prompt. This adds an MCP server only. It installs no skill and grants no calendar access.
3. If the browser cannot open VS Code or the intended destination is missing, use [**MCP: Add Server**](https://code.visualstudio.com/docs/agent-customization/mcp-servers) in the Command Palette. Choose **HTTP**, enter `https://nambli.com/mcp`, name it **nambli** and choose **Global → Copilot Global** for personal use. For one workspace, choose the workspace root `.mcp.json` when offered. Review the trust prompt.
4. Under **MCP: List Servers**, select **nambli → Start Server** and **Authenticate** when prompted. In the browser, check the nambli account, return destination and OAuth permissions before approving. Reading uses `calendar.read`. Edits and uploads need `calendar.manage`. Keep credentials out of chat, links and configuration.
5. Ask Copilot **Use nambli to run only `get_profile`. Show the account and wait for my confirmation.** Stop on a mismatch. After confirmation, try **Use `list_events` to show up to five events today in Europe/Kyiv.** Pick one ID for `get_event`.

For a new draft, specify title, date, local time and IANA timezone. Use `prepare_event` first, then `create_event` with the prepared UUID. If the response is lost, check the same ID before retrying the identical request. Use `update_event` with the saved ID and current `eventRevision` for edits, then reread the draft. Calendar writes never publish or schedule social posts.

## Configuration and recovery

Merge only the `nambli` entry into **one** [configuration destination](https://code.visualstudio.com/docs/agents/reference/mcp-configuration). Preserve other servers and existing tool restrictions.

| Configuration | Sample and location |
| --- | --- |
| Native Copilot | [copilot.mcp.json](copilot.mcp.json) uses `mcpServers` in workspace-root `.mcp.json` or personal `$COPILOT_HOME/mcp-config.json` (default `~/.copilot/mcp-config.json`). `["*"]` offers all tools subject to approvals. |
| Existing editor-managed connection | [mcp.json](mcp.json) uses `servers` in profile `mcp.json` or `.vscode/mcp.json`. VS Code can forward eligible definitions to Copilot. Use the native format for new configurations. |

The remote service updates automatically. Compare `get_capabilities` with the tools exposed in this session. If a tool is missing, check enablement and permissions, then [stop and start the server](https://code.visualstudio.com/docs/agents/run/manage-mcp-servers) once and open a fresh chat. For expired or revoked access, authenticate again and repeat `get_profile`. Review grants in [Connections & tokens](https://nambli.com/?settings=connections). Without a working connector, use the [web calendar](https://nambli.com/app). A skill alone cannot connect your account.

## Attach and retrieve files

> On my selected draft, attach the PNG to image and the PDF to brief_pdf. Use separate File fields. If you cannot send the originals, give me a private upload page for each file. Verify each save.

- Read `get_event` with the requested `customFieldKeys`. Declare missing fields as `File` in `customFieldTypes`, preserve unrelated data and reread the revision. Omit file values from `customFields` and `customFieldUpdates`. Replace an existing file only by explicit request.
- Use `upload_file` only with a supported attachment input. A preview or local path gives the server no bytes. If an authorized runtime can read the original and send HTTPS privately, use `prepare_file_upload` with the current event ID, revision, field, a unique `uploadId` UUID per file, filename, MIME type, size and SHA-256. PUT the original bytes to the returned URL with the supplied headers and exact length. Disable redirects and never print temporary credentials.
- Otherwise use `get_file_upload_link` and select each file (up to 25 MiB) as the same user in the browser. If unavailable, open the draft in the web calendar. After each save verify attachment ID, field, filename, size and revision with `get_event`. Check before retrying an uncertain transfer and keep the same `uploadId` for identical bytes.
- Request `get_file_download` with the current `eventId`, `eventRevision`, `attachmentId` and `fieldName`. For files up to 512 KiB use authenticated `resources/read` only if the session can read and save the resource. Otherwise open `browserUrl` as the same user and choose **Download file**. Confirm actual delivery before reporting success. See the [shared file workflow](../../skills/nambli/references/files.md).

## Verification

Run `python scripts/test_setup_docs.py` from the repository root for [#73](https://github.com/Tor-Production/tor-event-calendar/issues/73). Record native checks separately in [#83](https://github.com/Tor-Production/tor-event-calendar/issues/83).

- [ ] Record OS, editor build, Copilot version, plan, policy, session target, configuration source, scopes and exposed tools. Test clean setup, reuse, declined consent and missing connector guidance without a skill.
- [ ] Verify account, bounded reads, draft creation, edit and reopening from a second chat with the same time and timezone.
- [ ] Test original PNG and PDF uploads, retry, single-field replacement and download. Compare SHA-256 with the originals. Distinguish browser steps from in-chat transfers.
- [ ] Use isolated accounts and disposable fixtures for wrong account, read-only, deleted file, revoked access and reconnect checks. Redact private data, avoid publication and remove only test records.
