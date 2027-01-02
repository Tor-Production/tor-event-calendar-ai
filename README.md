# nambli — your calendar in your AI client

Open nambli, connect your calendar, and ask for what you need.

[**Open nambli for ChatGPT and Codex**](https://chatgpt.com/plugins/plugin_asdk_app_6ac54a92dbf88191918a9a882ae4fc03) · [Setup guide](https://nambli.com/connect-ai)

1. Open **nambli** by **Tor Production** in the plugin directory. Use your existing connection if available. Otherwise review and install the plugin and choose **Connect** when prompted.
2. Sign in to your calendar, check the account and requested access, and choose **Allow access**.
3. Start a new chat in ChatGPT or Codex. Try **Use nambli to confirm my connected account with get_profile. Wait for me to confirm it before listing today's events in Europe/Bucharest.**

The [nambli listing](https://chatgpt.com/plugins/plugin_asdk_app_6ac54a92dbf88191918a9a882ae4fc03) shows version 0.3.2. ChatGPT and Codex use a [shared OpenAI directory](https://developers.openai.com/plugins/concepts/plugins). A first installation needs no custom marketplace. Availability depends on your account and workspace. Check the connection in the client where you plan to work. Installing a skill alone does not connect an account.

Recording a demo with an existing installation? Follow the [English recording guide](submission/recording-guide.txt), with exact prompts, the isolated demo identity and Europe/Bucharest examples. Show the installed plugin and connection; reinstalling is unnecessary.

## First installation

Use the directory above for [ChatGPT](ecosystems/chatgpt/README.md) or [Codex](ecosystems/codex/README.md). To update a plugin, check which source you already use before adding another one.

### Alternative Codex setup

If you already added the GitHub marketplace, [open nambli in Codex](codex://plugins/install/tor-event-calendar-ai?marketplace=nambli).

In Codex's plugin browser, add the GitHub marketplace `https://github.com/Tor-Production/tor-event-calendar-ai`, open **nambli**, and install it. If your Codex version offers only custom MCP setup, use **Settings → Plugins → MCPs → Add → custom MCP**, name it **nambli**, choose **Streamable HTTP**, and enter `https://nambli.com/mcp`. This manual route connects calendar tools; it does not install the packaged skill.

The optional terminal route is:

```sh
codex plugin marketplace add Tor-Production/tor-event-calendar-ai --ref main
codex plugin add tor-event-calendar-ai@nambli
```

The stable combined plugin includes the remote calendar tools, approved light/dark artwork, and explicitly invoked `nambli` skill. Ask to use nambli or invoke `$nambli`; implicit invocation stays disabled for this core skill.

## Social planning choices in 0.3.3-dev.4

Adds Instagram, Facebook, YouTube, TikTok and Snapchat alongside LinkedIn, X and Reddit. Save content types and optional account names/URLs without configuring a publisher. All five new automatic adapters remain unsupported; calendar writes never publish. See [platform fields, official sources and receipt limits](docs/SOCIAL_PLATFORMS.md). The connected server must advertise the matching schema; the package alone cannot upgrade it.

## Content and publication workflows in 0.3.3-dev.3

The combined development package also contains [nambli-content](skills/nambli-content/SKILL.md), for creating and saving social drafts, and [nambli-publish](skills/nambli-publish/SKILL.md), for an authorized publication workflow and immediate result/link reconciliation. These two skills can be discovered for relevant nambli requests; the original calendar skill remains explicit-only. Each has a separate standalone ZIP from the package script. The local CLI's `install-skill CLIENT` continues to install only the core `nambli` skill.

The package supplies no social publisher or shared LinkedIn credentials. It targets Codex + LinkedIn first and checks the actual publisher, installed App, selected account, grant and live tool inventory. Claim/result/repair tools require a supporting server and current host metadata; missing tools do not prove missing consent. Version `0.3.3-dev.6` introduced explicit future native scheduling claims and compatible LinkedIn settings normalization. It retains the complete post/followup preflight, formatting checks, durable receipts and uninterrupted authorized social sequence. Recovery reconciles the existing queue or post without resubmitting. See [publication rules](skills/nambli/references/publication.md), [portable architecture](ecosystems/PUBLISHING_ARCHITECTURE.md) and the [real-run acceptance review](ecosystems/codex/PUBLICATION-ACCEPTANCE.md). Package validation does not establish native scheduling/publication acceptance or an OpenAI catalog release.

The stable `main` route serves v0.3.2. Development candidates are integrated into `develop`. For the stable `0.3.3` CLI, use the npm install command in [Optional local CLI](#optional-local-cli). See [Codex source selection and update verification](ecosystems/codex/README.md). A server deployment does not update installed skill files.

## Claude Code

The development package uses the Claude plugin ID **nambli**, with skill `/nambli:nambli` and server `plugin:nambli:nambli`. The published v0.3.2 release and `main` use the former ID; `develop` includes the rename and local-file helper. For Claude Code, select the reviewed source revision and follow the [local update and retest steps](ecosystems/claude-code/README.md#update-an-existing-claude-test).

To use the development source, run this in an interactive Claude Code session:

```text
/plugin install nambli --marketplace Tor-Production/tor-event-calendar-ai#develop
```

The command installs hosted source, so it does not load an unpublished local candidate. Review the marketplace/plugin and choose the installation scope, then open `/mcp` and authenticate if requested. Verify the intended calendar account before using its data. The package targets Claude Code 2.1.283+; the interactive one-command route requires 2.1.275+. Invoke `/nambli:nambli` explicitly when you want the renamed packaged skill. Codex and npm keep their existing `tor-event-calendar-ai` identity.

Claude Free does not include Claude Code. A plan with Code access, such as Pro, or separately billed API access is required. See [Claude Code setup, updates and the manual MCP fallback](ecosystems/claude-code/README.md) and the [native tester checklist](ecosystems/claude-code/NATIVE-VERIFICATION.md). Development checks and package validation do not establish native OAuth/draft/file acceptance. The [12 October tester report](ecosystems/claude-code/NATIVE-VERIFICATION.md#reported-native-results--2026-10-12) records OAuth, calendar and file round trips for the exact renamed local ZIP on Claude Code 2.1.296; remaining installation and authorization checks stay open in #79.

## Updating an existing installation

The [v0.3.2 nambli package release](https://github.com/Tor-Production/tor-event-calendar-ai/releases/tag/v0.3.2) uses nambli.com and the renamed skill. Inspect `codex plugin marketplace list --json` and `codex plugin list --marketplace nambli --json` first. Refresh a Git-backed marketplace with `codex plugin marketplace upgrade nambli`, then update its installation with `codex plugin add tor-event-calendar-ai@nambli` and start a new session. A local marketplace must first receive the reviewed source in its registered directory; refreshing a Git ref does not update a local source. Never edit the plugin cache. A Personal marketplace pinned to an older commit keeps that version until its source ref is deliberately updated. See the [source-specific update steps](ecosystems/codex/README.md). Existing [v0.2.4 release assets](https://github.com/Tor-Production/tor-event-calendar-ai/releases/tag/v0.2.4) retain their original Nembli identity. A source update does not transfer an OAuth grant between domains; reconnect only when required and confirm the account.

Version 0.3.2 adds selected-account verification, generic host account-management guidance and explicit no-lookup boundaries for unsupported public sharing, email search and date arithmetic. It contains no owner-private app binding. The 0.3.2 package uses **nambli** for the MCP connection and skill name, with new connections at nambli.com. Invoke `$nambli` in Codex or `/nambli` for a standalone slash skill. The package ID stays stable so existing marketplace installations can update. Codex may request a fresh connection under the new MCP name: sign in, approve the intended account, and check its profile before using it. Existing calendar records and website grants are not deleted or transferred.

The local CLI's `install-skill CLIENT` installs `skills/nambli`. On upgrade it moves an older CLI-managed `tor-event-calendar` skill into `skill-backups` outside skill discovery, preserving all its files for rollback. Owner-managed junctions and unowned skills are preserved and reported for deliberate migration. The new standalone archive is `nambli-skill-0.3.2.zip`, with one top-level `nambli/` folder. Restart or reload the client after updating; old published packages retain their original skill name.

## Your calendar connection

The MCP endpoint is `https://nambli.com/mcp`. Browser consent binds one grant to one calendar account. `get_profile` confirms its stable ID and verified email. Read access uses `calendar.read`; edits use `calendar.manage`; refresh may request `offline_access`. Review or revoke grants in [Connections & tokens](https://nambli.com/?settings=connections). Changing the website login does not change an existing Codex connection.

Use an exact date, time and IANA timezone for changes. Custom values stay in `customFields`; types stay in `customFieldTypes`. Named File fields accept chat attachments through `upload_file` in hosts that support file inputs, including supported Codex and ChatGPT flows, with a 25 MiB file limit. Attach a file and ask nambli to add it to a specific event and File field. Other hosts retain an authenticated browser upload fallback. Calendar actions never publish or schedule social posts. [API reference](skills/nambli/references/api.md) · [Publication rules](skills/nambli/references/publication.md)

## Other AI clients

For other clients, use the instructions below or the [setup guide](https://tor-production.github.io/tor-event-calendar-ai/#other-clients).

### Ask your AI to set it up

Copy this request into your AI client:

```text
Help me connect nambli to this AI client. Use the client's official MCP setup method for a remote Streamable HTTP server named nambli at https://nambli.com/mcp, with browser OAuth. Inspect the existing configuration and preserve other connections. Configure it here if possible. Otherwise give me the exact steps for this client. Let me finish sign-in and account consent in my browser. Use nambli to confirm my connected account with get_profile. Wait for me to confirm it before listing today's events in Europe/Bucharest. If remote OAuth MCP is unavailable, offer the web calendar at https://nambli.com/app. If this client can run local commands and I choose the CLI, follow https://github.com/Tor-Production/tor-event-calendar-ai/blob/develop/README.md#optional-local-cli. Do not claim success until the connection is verified.
```

### Manual setup

#### Claude Code

See the [Claude Code connector guide](ecosystems/claude-code/README.md) for native plugin installation, scoped HTTP MCP configuration, browser OAuth, file fallbacks, updates and disposable verification. Native acceptance is tracked separately in [#79](https://github.com/Tor-Production/tor-event-calendar/issues/79).

Run the command below, then open /mcp in Claude Code and authenticate nambli in your browser.

```text
claude mcp add --transport http nambli https://nambli.com/mcp
```

[Official instructions](https://code.claude.com/docs/en/mcp)

#### Claude web and Desktop

[**Set up nambli in Claude**](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=nambli&connectorUrl=https%3A%2F%2Fnambli.com%2Fmcp) · [Claude web and Desktop guide](ecosystems/claude-web-desktop/README.md)

Use the same Claude account on web and Desktop to share the connection. First open **Plugins → Your plugins → Show all**. If **nambli** is listed, reuse it. If it says **Not connected**, choose **Connect**.

For a new connection, the setup link may prefill the form or take you to **Plugins**. To open the form manually, choose **Plugins → Add → Add custom connector**. Older versions may show **Customize → Connectors**. Check or paste the URL below and choose **Continue**.

```text
https://nambli.com/mcp
```

Set the name to **nambli** if Claude suggests **Nambli MCP**. Keep **OAuth** and **Automatic registration (DCR)**. Choose **Add**, then **Connect** if prompted.

Complete sign-in and consent in the same browser profile from start to finish. Review the calendar account and permissions. In a new chat in each client, check **+ → Plugins → Connectors** and ask nambli to run only `get_profile`. Confirm the account before reading events.

Claude Free allows one custom connector. If another connector fills that slot, keep it and use the [web calendar](https://nambli.com/app). Team and Enterprise members may need help from their organization. For files, ask for an authenticated browser upload or download link. Claude's built-in file transfers exclude custom connectors.

#### Cursor

The [Cursor-native plugin candidate](ecosystems/cursor/README.md) bundles the shared skills, remote MCP and Cursor browser-publication adapter. Its build and native acceptance gates are separate from the MCP-only setup below and from the frozen OpenAI review.

Merge this entry into your global ~/.cursor/mcp.json or project .cursor/mcp.json. Open the MCP settings and connect nambli to finish browser sign-in.

```json
{
  "mcpServers": {
    "nambli": { "url": "https://nambli.com/mcp" }
  }
}
```

[Official instructions](https://cursor.com/docs/mcp)

#### VS Code / GitHub Copilot

[**Add nambli to VS Code**](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522nambli%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fnambli.com%252Fmcp%2522%257D) · [**Add to VS Code Insiders**](https://vscode.dev/redirect?url=vscode-insiders%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522nambli%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fnambli.com%252Fmcp%2522%257D) · [Setup on nambli](https://nambli.com/connect-ai?client=vscode)

Check **MCP Servers** for an existing nambli connection. Review the HTTP server, scope and trust prompt in the editor. This adds calendar tools only. For manual setup use **MCP: Add Server → HTTP**, enter `https://nambli.com/mcp`, name it `nambli` and choose **Copilot Global** or the workspace. Finish browser OAuth and verify `get_profile` before a calendar request. See [configuration samples and file checks](ecosystems/vscode/README.md).

#### GitHub Copilot CLI

Check `/plugin` and `/mcp` first. If you already have the intended server through Copilot Global, you can reuse it. For a new plugin install, register the public marketplace once in your terminal.

```sh
copilot plugin marketplace add Tor-Production/tor-event-calendar-ai#main
```

Verify the source and review `copilot plugin marketplace browse nambli`. Install for your user.

```sh
copilot plugin install tor-event-calendar-ai@nambli
```

For MCP tools only, skip both commands above and use this alternative once.

```sh
copilot mcp add --transport http nambli https://nambli.com/mcp
```

Start a new session, select nambli in `/mcp`, finish browser OAuth and verify `get_profile`. Invoke the plugin’s core skill explicitly. See [CLI setup, updates and file checks](ecosystems/copilot-cli/README.md).

#### Gemini CLI

Merge this entry into ~/.gemini/settings.json. Restart Gemini CLI, then run /mcp auth nambli to complete browser sign-in.

```json
{
  "mcpServers": {
    "nambli": { "httpUrl": "https://nambli.com/mcp" }
  }
}
```

[Official instructions](https://geminicli.com/docs/tools/mcp-server/)

#### Hermes Agent

Merge this entry into ~/.hermes/config.yaml. From a fresh terminal, run hermes mcp login nambli and finish browser sign-in. Restart your chat to load the connection.

```yaml
mcp_servers:
  nambli:
    url: "https://nambli.com/mcp"
    auth: oauth
```

[Official instructions](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp/)

For another client, add a remote Streamable HTTP server named **nambli** at `https://nambli.com/mcp`, finish browser OAuth, and verify your connected account. Merge configuration examples with existing settings. Manual MCP setup does not install the packaged skill. If your client cannot use remote OAuth MCP, open the [web calendar](https://nambli.com/app) or choose the [local CLI](#optional-local-cli) on a computer with a terminal.

## Optional local CLI

If you use a phone or browser-only chat, open the [web calendar](https://nambli.com/app) directly. A cloud chat cannot run commands on your computer. For interactive CLI use, you need Node.js 22.18 or later, npm, and an unlocked OS keychain.

Install the stable CLI from npm and check the version and existing profiles.

```sh
npm install --global tor-event-calendar-ai
tor-calendar version
tor-calendar accounts list
```

If you already have a working profile for the intended account and server, reuse it. With multiple profiles, use the same ID from `accounts list` for both `tor-calendar whoami --account PROFILE_ID` and `tor-calendar today --account PROFILE_ID`.

For a new connection or to replace expired or revoked access, request read access. Open the link printed by the CLI and check the device and calendar account before approving it.

```sh
tor-calendar connect --scope read
```

Back in the terminal, check the account first. Pairing a new profile can leave a previous default in place. If you have multiple profiles, use `tor-calendar whoami --account PROFILE_ID` with the ID from `accounts list` or the `profile` value printed by `connect`.

```sh
tor-calendar whoami
```

Continue only if the account matches the one you intended. If you selected a profile above, use `tor-calendar today --account PROFILE_ID` with the same ID.

```sh
tor-calendar today
```

If your calendar has no saved timezone, specify one with an IANA name, for example `tor-calendar today --zone Europe/Kyiv`. An empty event list is a valid result. To create or edit events, request `tor-calendar connect --scope manage` for that account.

The CLI has its own browser grant and stores credentials in the OS keychain. Never paste credentials into a conversation. See the [connection reference](skills/nambli/references/connections.md#optional-local-cli) for account selection and revocation.

To install the optional skill for a local AI client, run `tor-calendar install-skill codex` and invoke the installed skill explicitly. Other supported client names are `claude`, `cursor`, `copilot`, `gemini`, and `hermes`. The development channel is available as `tor-event-calendar-ai@dev`.

### Recover an uncertain save

If `tor-calendar create` returns `EVENT_SAVE_UNCONFIRMED`, check `tor-calendar get <eventId>` using the reported `details.eventId` and the same account. To complete the original request, run `tor-calendar retry-create <recoveryId>` using `details.recoveryId`, on the same machine with the same account and origin. The retry keeps the original UUID, scheduled instant, timezone and publishing settings, including defaults resolved from relative dates and platform preferences. It also checks attached source files against their original hashes before uploading them.

The CLI stores the pending request, absolute source paths and file hashes in the current user's calendar configuration directory. Treat it as private draft data. It is removed after a confirmed save or a definitive initial failure. To clear an abandoned retry, run `tor-calendar discard-create-recovery <recoveryId>` with the same account and origin. For an uncertain `update` or `move`, compare the saved entry with your edits and include the reported `details.eventRevision` in an `update` retry.

## Source validation and support

Run `python scripts/test_setup_docs.py` to check the directory link, setup prompt and fallback links offline. Run `python scripts/test_chatgpt_package.py` with [the ChatGPT test requirements](ecosystems/chatgpt/README.md#portable-chatgpt-candidate) to validate the portable package, and `node scripts/test-download.mjs` for the local download checks.

From a clean checkout run `npm ci --ignore-scripts`, `npm test`, create `dist/`, then run `npm pack --pack-destination dist`, `python scripts/package.py`, and `python scripts/test_package.py`. Package checks do not establish catalog approval or OAuth acceptance. [Support](https://github.com/Tor-Production/tor-event-calendar-ai/issues) · [Privacy](https://nambli.com/privacy) · [Terms](https://nambli.com/ai/terms) · [Catalog status](submission/status.md)

## Plugin development workspace

This repository contains the ecosystem plugins. The calendar service hosts MCP and supports downloads. See the [ecosystem guides](ecosystems/README.md) and [file workflow](skills/nambli/references/files.md) for setup and recovery.

OpenAI lists nambli 0.3.2 publicly. The [catalog status](submission/status.md) records the December scan and earlier review history. The GitHub releases, development candidates and public plugin have separate release histories. Review of the 0.3.2 package covered eight native Codex cases and OAuth refresh. Later publication workflows and other clients require separate verification. The [post-approval checklist](submission/post-approval-update.md) preserves earlier artifacts and the steps for a future update.

## Claude Code automatic-file candidate — 2026-10-13

Candidate `0.3.3-dev.2`, now integrated into `develop`, introduced the tor-calendar helper for agent-run uploads from accessible local Claude Code attachments. Version `0.3.3-dev.3` retains that helper and adds the content/publication workflows above. The helper uses separate browser pairing/OS keychain and checks MCP account, origin, scope and revision before sending file bytes. See [setup and focused native testing](ecosystems/claude-code/AUTO-UPLOAD.md). The supplied 13 October Mac report establishes app-attachment upload/download and credential reuse for the preserved `0.3.3-dev.1` ZIP; dev.2 added two diagnostics corrections. Native negative cases and final advertised installation remain open. The stable `main` marketplace retains the older Claude ID; no Anthropic directory listing is claimed.
