# nambli in GitHub Copilot CLI

[Copy setup commands](https://nambli.com/connect-ai?client=copilot) · [VS Code instructions](../vscode/README.md) · [GitHub installation guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli)

Use the standalone **GitHub Copilot CLI** in your terminal. All Copilot plans include CLI access subject to usage limits and organization policy. Check `copilot --version` and `copilot plugin marketplace --help`. These commands were checked with 1.0.129. If unavailable, update the CLI or use [calendar tools only](#calendar-tools-only) where permitted.

## Install for your user

1. Check `copilot plugin marketplace list`, `copilot plugin list`, `copilot skill list` and `copilot mcp list`. Keep other connections. Reuse an existing `nambli` server at `https://nambli.com/mcp` if you only need calendar tools. VS Code's Copilot Global can share user settings on the same host. A plugin may shadow an existing server, and a local skill can shadow a plugin skill. Resolve conflicts before adding anything.
2. For a new installation, register Tor Production's [public main branch](https://github.com/Tor-Production/tor-event-calendar-ai/tree/main) once. Skip registration if this exact source already owns the marketplace name. Stop if a different source owns it or policy disallows the marketplace.

   ```sh
   copilot plugin marketplace add Tor-Production/tor-event-calendar-ai#main
   ```

3. Review `copilot plugin marketplace browse nambli`. Check the plugin ID, owner and source before installing. Keep trust and tool approvals enabled.

   ```sh
   copilot plugin install tor-event-calendar-ai@nambli
   ```

4. Verify the enabled entry and version with `copilot plugin list --json`. Start a new `copilot` session. Check `/plugin`, `/skills` and `/mcp`. Invoke the core `nambli` skill explicitly using its displayed name. A skill alone cannot connect your account.

For updates, review the same source, run `copilot plugin marketplace update nambli`, then `copilot plugin update tor-event-calendar-ai`. Start a new session and repeat the checks below. The [marketplace route](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing) avoids deprecated direct repository installs. Copying commands never runs them.

## Calendar tools only

If you prefer a standalone HTTP server, use this **instead of** the plugin. Inspect your personal `$COPILOT_HOME/mcp-config.json` (default `~/.copilot/mcp-config.json`) and any workspace `.mcp.json` first. Reuse an existing correct entry. For a new one, run this once in the terminal.

```sh
copilot mcp add --transport http nambli https://nambli.com/mcp
```

Alternatively use [`/mcp add`](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers) with HTTP and the same name and URL. Merge only the [portable server entry](../vscode/copilot.mcp.json) if editing manually. Preserve existing tool restrictions. This route has no packaged skill. The hosted service updates independently.

## Verify the connection

1. In `/mcp`, select the server. Complete browser OAuth, checking the calendar account, callback and requested permissions before consenting. Use `calendar.read` for reads. Changes and uploads require `calendar.manage`. Keep credentials out of commands, chat and configuration.
2. Ask **Use nambli to run only get_profile. Show the connected account and wait for my confirmation.** Stop on an unexpected account. For expired or wrong access, use [`/mcp auth <server-name>`](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference) with the displayed server name. Verify `get_profile` again. Manage grants under [Connections & tokens](https://nambli.com/?settings=connections).
3. After confirmation, ask for `list_events` for today in Europe/Kyiv, limited to five results. Use the exact ID for `get_event`. Inspect the tools actually enabled in the session separately from `get_capabilities`. Refresh once if a tool is missing. Without a usable connector, sign in to the [web calendar](https://nambli.com/app).
4. For an authorized draft use `prepare_event` and `create_event` with one stable ID. Read it back, then use `update_event` with that ID and current `eventRevision` for edits. Refresh on conflict and preserve unrelated fields. Calendar writes never publish or schedule social posts.

## Work with files

Follow the [shared file workflow](../../skills/nambli/references/files.md). A terminal path, pasted image or chat preview alone does not give a remote server file bytes.

- Read the saved event and named field. Declare it explicitly as `File` in `customFieldTypes` when missing. Use `upload_file` only if the client exposes it and can pass supported file input. Keep the current revision and one stable `uploadId` for a retry. Reread after an uncertain result. Replace an occupied field only on request.
- If the CLI can read the authorized original and send HTTPS privately, use `prepare_file_upload` with the saved event ID, revision, field, stable `uploadId`, filename, MIME type, size and SHA-256. PUT the exact original bytes with the returned headers and length, disable redirects and keep temporary credentials private.
- Without a supported byte transfer, use `get_file_upload_link`, sign in to the same account and choose the file (up to 25 MiB). After either route confirm the attachment ID, field, filename and byte count with `get_event`. Never store file bytes in calendar JSON.
- Request `get_file_download` with the exact event, current revision, attachment ID and field. When supported, save the authenticated `resources/read` result for files up to 512 KiB. Otherwise open `browserUrl`, sign in and choose **Download file**. Verify the saved bytes or SHA-256. A link or `bytesDelivered:false` leaves delivery unconfirmed.

## Validation

Run `python scripts/test_setup_docs.py` at repository root. The [CLI catalog](../../.github/plugin/marketplace.json) points to the root [Agent Plugins manifest](../../plugin.json), [streamable HTTP definition](../../mcp.json) and shared skills. The [plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference) documents discovery. The CLI-specific catalog preserves the existing public ID independently of the Claude Code marketplace. The public command follows `main`. A change to `develop` does not release a package.

[Native verification #84](https://github.com/Tor-Production/tor-event-calendar/issues/84) is separate. With an authorized disposable profile, record client version, plan, original configuration, prompts and tool availability. Check declined consent, reconnect, read-only and wrong-account handling, then a single draft with synthetic PNG/PDF, repeat, replacement, reopen in another session and byte comparison. Record native and browser results separately. Remove only the test draft, files and access created for the test.
