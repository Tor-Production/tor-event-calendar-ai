# Codex package

## Install from OpenAI

Open [nambli by Tor Production](https://chatgpt.com/plugins/plugin_asdk_app_6ac54a92dbf88191918a9a882ae4fc03) in the [shared plugin directory](https://developers.openai.com/plugins/concepts/plugins). If your workspace offers the plugin, review and install it or reuse the installation you already have. A first installation from the directory needs no Personal marketplace or local helper.

When prompted, connect in your browser and review the account and requested access. In a new Codex session, try **Use nambli to confirm my connected account with get_profile. Wait for me to confirm it before listing today's events in Europe/Bucharest.** If the tools are missing, check the active connection and permissions before adding another source.

## GitHub and local sources

Installation sources are at the repository root: `.codex-plugin/plugin.json`, `.agents/plugins/marketplace.json`, `skills/`, and shared artwork. The package ID stays `tor-event-calendar-ai` in marketplace `nambli`. Ordinary remote MCP uses `https://nambli.com/mcp` with browser OAuth.

The `develop` version retains the explicitly invoked `$nambli` calendar skill and two workflows discoverable for relevant nambli requests: `nambli-content` and `nambli-publish`. It supports future native scheduling claims, claim-bound queue receipts and LinkedIn settings guidance while preserving connection reuse, formatting checks and one preflighted post/followup sequence with durable recovery. Publication still requires a separately available authorized publisher and a deployed server exposing the matching tools. The five additional public-content planning platforms retain unsupported automatic adapters. Installing the package does not publish or schedule a post or prove native acceptance.

## Select the source and update

Inspect the existing source and installation before changing them:

```sh
codex plugin marketplace list --json
codex plugin list --marketplace nambli --json
```

The stable `main` source remains v0.3.2. `develop` is the integration branch; use a reviewed commit for a reproducible candidate or `develop` when intentionally following development updates. Check the manifest version after integration instead of assuming a branch contains an unpublished local change. For a new Git-backed candidate installation:

```sh
codex plugin marketplace add Tor-Production/tor-event-calendar-ai --ref develop
codex plugin add tor-event-calendar-ai@nambli --json
```

For an existing Git-backed marketplace, preserve its chosen ref, run `codex plugin marketplace upgrade nambli`, then `codex plugin add tor-event-calendar-ai@nambli --json`. A pinned tag or commit stays pinned; select a new ref deliberately. Avoid registering a second source with the same marketplace name while an existing local source is active.

For a local marketplace, update its registered source directory with the reviewed package first, then run `codex plugin add tor-event-calendar-ai@nambli --json`. Keep a checksum inventory and backup of the old source. Preserve local account/app bindings, connection configuration, unrelated files and settings; public archives contain no owner-specific bindings. Do not edit the installed cache, clear credentials or revoke grants as an update step. A Git marketplace refresh does not update a separate local source.

Start a new session after updating. Restart the desktop app if it still shows old files. Verify the installed version and the explicit-only policy for the core skill. For a development installation check both additional workflow skills as well. Verify actual tool discovery separately from skill installation. Reauthenticate only if the host requests it. A calendar server deployment alone does not refresh skill files.

If only some tools are missing, inspect the installed App/connection ID, selected account, scopes and actual tools. Use that existing App's supported metadata **Refresh**, then a fresh tool context if required; do not reconnect to refresh schemas. A similarly named Portal entry or direct MCP server can be a different App/grant. Follow [connection diagnosis](../../skills/nambli/references/connections.md#missing-tools-or-stale-metadata), including existing helper profiles before optional pairing. The [19 October acceptance review](PUBLICATION-ACCEPTANCE.md) records the observed 16-to-19-tool refresh without a new grant and the remaining live regression gates.

The installed CLI must support these commands; check `codex plugin --help` if unavailable. Source and cache behavior are documented in [OpenAI's package guide](https://developers.openai.com/plugins/build/plugins), with command options in the [CLI reference](https://learn.chatgpt.com/docs/cli/reference). No archive upload or native package update tool is assumed.

Validate with the [shared package checks](../../README.md). Inspect the actual `upload_file` input schema before using chat attachments. Follow the [file workflow](../../skills/nambli/references/files.md) to verify the saved file in the named File field. Check native downloads separately. The private browser links support hosts that cannot transfer files directly.
