# ChatGPT installation and package

## Install from OpenAI

1. Open [nambli by Tor Production](https://chatgpt.com/plugins/plugin_asdk_app_6ac54a92dbf88191918a9a882ae4fc03) in ChatGPT. ChatGPT and Codex use the [same directory](https://developers.openai.com/plugins/concepts/plugins). Check the selected workspace and reuse its existing nambli connection when available.
2. If needed, review and install the plugin. When prompted, sign in to nambli in the browser and check the calendar account and permissions before approving access.
3. In a fresh Chat, try **Use nambli to confirm my connected account with get_profile. Wait for me to confirm it before listing today's events in Europe/Bucharest.** Repeat the check in Work if you use it.

Plugin availability and custom MCP setup depend on your account and workspace. A local Codex installation does not copy its connections into ChatGPT. Calendar edits require `calendar.manage`. If tools are missing despite sufficient access, refresh that connection and check the tools again. See [connection diagnosis](../../skills/nambli/references/connections.md).

## Alternative connections and testing

If the directory is unavailable and your workspace permits custom servers, use **Plugins → + → Add custom MCP server**, URL `https://nambli.com/mcp`, OAuth, then **Create as a plugin** if offered. Complete browser consent and the same account check. This route connects calendar tools without installing packaged skills. See the [official custom MCP quickstart](https://developers.openai.com/plugins/quickstart).

To test a portable candidate, use a supported plugin importer or Plugin Creator. Attaching a ZIP to a conversation supplies a file. Check the installer's component diagnostics and remote MCP connection to verify import. Keep private App bindings out of distributed packages. See [plugin packaging](https://developers.openai.com/plugins/build/plugins).

When an upload fails, retain the exact installer error and the archive's SHA-256. Distinguish a ZIP validation error, an unavailable installer, failed MCP conversion/authorization and stale tools. A model's response is not an archive-upload validator diagnostic. Do not tell a user that every ZIP or every ChatGPT plugin requires developer mode.

## Portable ChatGPT candidate

Build from the selected source checkout with Python 3.12+:

```sh
python scripts/package.py --target chatgpt
python scripts/test_chatgpt_package.py
```

The static test needs PyYAML (`python -m pip install PyYAML`). It parses the packaged JSON/YAML, checks all three skills and their resources, preserves the explicit-only core invocation policy, verifies deterministic bytes/checksums, and exercises missing resources, path traversal, private App/credential patterns and symlink rejection. It makes no host upload, OAuth, calendar or social calls.

Output is `dist/nambli-chatgpt-candidate-<version>.zip` with an adjacent `.zip.sha256`. This distinct **candidate** filename does not replace a released dev ZIP or the submitted store ZIP and is not a new release/version declaration. The archive contains one portable plugin root: `plugin.json`, `mcp.json`, all three `skills/` directories with references/assets, referenced listing artwork and `LICENSE`. It excludes marketplaces, other-host manifests, local CLI/runtime dependencies, local Claude helpers and private App bindings. The remote MCP route needs no Node installation or local keychain. Conditional local-helper instructions are usable only through a separately installed complete local package, not from a cloud ChatGPT chat.

The unchanged default `python scripts/package.py` (or `--target source`) still builds the broader source distribution and standalone skill ZIPs after `npm pack`. Those archives serve local/repository distribution. Do not use a broad source ZIP as evidence of a successful ChatGPT account import. Native import, MCP conversion, OAuth and real Chat/Work acceptance remain separate checks.

## Public review and acceptance

The published OpenAI listing is version **0.3.2**. The development candidate has its own version and additional skills. Building it leaves the published plugin unchanged. See [catalog status](../../submission/status.md) and the [OpenAI submission workflow](https://developers.openai.com/plugins/deploy/submission).

Check the active client's actual file inputs. Follow the [file workflow](../../skills/nambli/references/files.md) to verify the saved attachment in its named File field and separately check native downloads. Use the private browser upload or download page when the client cannot transfer files directly. [Review demo](https://nambli.com/demo) · [Product demo](https://nambli.com/product-demo)
