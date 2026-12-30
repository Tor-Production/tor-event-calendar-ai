# Connections

## Identify the current host

For setup or a missing account manager, establish which runtime is handling this request: ChatGPT Chat/Work, local Codex, or another AI client. Inspect its installed plugin/App, selected connection and live tools. Do not infer the runtime from the ZIP filename, model response, a website login or another installed client.

In ChatGPT and Codex, reuse the matching nambli connection when available. For a first installation, open the official nambli listing by Tor Production through [Connect AI](https://nambli.com/connect-ai). Review the requested permissions in the browser. During setup, show the account returned by `get_profile`. Wait for the user to confirm it before reading events. Check the exposed tools before making changes. If the workspace permits custom MCP, the setup guide also covers that fallback.

In ChatGPT Chat/Work, use the host's remote MCP/App connection. A local Codex marketplace installation does not create a ChatGPT account App or copy its connected accounts. To test a portable package, use Plugin Creator or the host's supported installer where available. Attaching a ZIP to a chat only supplies input data. Check the installer result and connection before reporting success.

Never copy another user's private App ID into a public package or invent an account-manager URL. A private development App and a portable MCP plugin can have different identities and independent connections despite sharing a display name. Check what this host actually exposes; missing Apps controls on a direct MCP install do not mean calendar access is broken.

ChatGPT cloud cannot access the local keychain, shell or helper profiles on the user's computer. The portable ChatGPT candidate includes remote MCP and the three workflow skills; it deliberately excludes the local CLI and Claude Code helper. Local helper instructions below and in the Claude Code reference apply only in a supported local runtime with the separately installed complete package and an explicitly chosen route. Do not start device pairing merely because a cloud chat cannot execute those commands. A missing publisher/claim/receipt tool remains a specific capability limit; a package install cannot create it.

## Remote plugin connection

The ordinary route is one calendar plugin installation, then browser sign-in, account choice, and consent when the host requests it. The plugin supplies the remote MCP connection and skill together; no user-provided MCP URL, Node installation, local helper, or API token is required. The MCP resource is `https://nambli.com/mcp`; OAuth issuer is `https://nambli.com/api/v1/auth`. Ask for `calendar.read` to read and `calendar.manage` for writes or File upload links; `offline_access` permits refresh across access-token expiry. Consent is specific to the selected calendar account and exact server origin. Choose the intended connected account in the host and verify it with `get_profile`; a website login change does not move an existing grant. To disconnect/revoke when the user asks, use the host's plugin connection settings or the calendar's account connection controls; never ask the user to share a token.

## Host account management

Open nambli's installed plugin card in the host and use its **Apps** connection entry to reach **Connected accounts**. Where supported, this page shows the current **Primary** account and **Connect another account**. Use the account controls exposed by the current host and installed plugin; do not invent a deep link or reuse another user's private account-management URL. If the host does not expose these controls, explain that limitation and direct the user to its supported connection settings.

Add another account only when requested; preserve the existing accounts. A direct MCP server's gear opens server configuration, and its standalone grant is separate from the App's connections. Prefer exposed App-backed tools when using the host's account selection. Call `get_profile` through the selected route and use its verified identity for that operation; do not fall back to a different grant or a remembered email. When no matching tool is exposed, state that limitation and offer the account manager rather than claiming a profile lookup succeeded.

## Missing tools or stale metadata

Keep four facts separate: installed plugin/App ID, selected account identity, its live grant scopes, and the host's exposed tool schemas. Record non-secret evidence for this operation. A display name, current website login, package version or another Portal entry does not identify the connection in use. Two entries named nambli can point to different Apps; a direct MCP connection and local helper have their own grants.

If reads work and the selected grant already has `calendar.manage`, an absent write/claim/result tool is not proof that consent is missing. Inspect that exact existing App's tools and use its supported **Refresh** action when available, then rediscover the tools in a fresh context if necessary. Preserve its account bindings. Do not reconnect, revoke, reinstall or open device pairing to refresh tool metadata. A private/custom connection's refresh and a published plugin's review/rescan are different paths; do not rescan an unrelated Portal entry or assume it refreshes the installed App. For supported host details see [OpenAI custom MCP metadata refresh](https://developers.openai.com/plugins/deploy/connect-chatgpt#refresh-metadata) and [published MCP updates](https://developers.openai.com/plugins/deploy/submission#update-to-your-mcp-server).

If the host exposes no refresh, or the refreshed server still lacks a capability, report that specific limitation. Use an existing same-account helper only when that route is already chosen; do not silently fall back to a different grant. New authorization is for an actually missing, expired/revoked or insufficient grant, or a deliberately selected new account/runtime—not a missing tool name. If scope evidence is unavailable, say so rather than inferring either consent or its absence. Finish connection diagnostics before a publication sequence begins.

## Moving an existing connection to nambli

nambli's current MCP resource is `https://nambli.com/mcp` and its OAuth issuer is `https://nambli.com/api/v1/auth`. A grant for `https://eventcalendar.torproduction.com` or the former workers.dev origin stays bound to that origin and does not move by redirect or a display-name change. Existing clients continue to use their saved origin until you deliberately reconnect.

For an AI client, update or reinstall its connection configuration for the nambli MCP URL, start a fresh browser sign-in, choose the same verified calendar account, and review the new grant. Show the account returned by `get_profile` and wait for confirmation before a bounded read. Verify the connection before revoking the older grant at the user's request. Do not copy access or refresh tokens between origins. Signing in to the website alone does not connect the AI client.

The 0.2.0 CLI defaults new connections to nambli. Its technical command, profile directory, keyring service and origin-bound profile IDs remain unchanged so existing connections remain accessible. After installing version 0.2.0 or later, run `tor-calendar connect --origin https://nambli.com --default`, then `tor-calendar accounts list` and `tor-calendar whoami` to verify the new default. The old profile remains present; use its exact profile ID when deliberately disconnecting it. If the same email exists on both origins without a default, select an exact profile ID. The published v0.1.0 CLI still defaults to workers.dev; it can explicitly connect to nambli with `--origin https://nambli.com`. Upgrading never rewrites a saved profile origin or transfers a credential.

## Optional local CLI

Use this route only when the user chooses the local CLI. For a browser-only or mobile client, offer the [web calendar](https://nambli.com/app). If the host lacks a local shell or secure credential storage, explain that limitation. An MCP error alone does not authorize switching accounts, asking for credentials or repeating a write through another client.

Interactive setup requires Node.js 22.18 or later, npm, and an unlocked OS keychain. If the CLI is missing, install the stable npm package. Check the version and available profiles before starting a new connection.

```sh
npm install --global tor-event-calendar-ai
tor-calendar version
tor-calendar accounts list
```

Reuse a working profile matching the intended server origin and calendar account. With multiple profiles, use its ID from `accounts list` for `tor-calendar whoami --account PROFILE_ID` and `tor-calendar today --account PROFILE_ID`. Confirm the identity before reading events.

For a new connection or to replace expired or revoked access, run `tor-calendar connect --scope read`. Open the link it prints, check the device and account, and approve read access. Back in the terminal, run `tor-calendar whoami` and confirm the intended account before `tor-calendar today`. An empty event list is valid. If the calendar has no saved timezone, supply an IANA name, for example `tor-calendar today --zone Europe/Kyiv`. Request `tor-calendar connect --scope manage` only for an intended write with that account.

The CLI and remote plugin have separate grants. A local install does not authorize the remote plugin or establish native-client acceptance. For a user-selected source checkout, check its version with `node src/cli.mjs version`.

The CLI runs locally with Node 22.18+ and stores tokens in Windows Credential Manager, macOS Keychain or Linux Secret Service via pinned `@napi-rs/keyring` 2.1.0. Linux explicitly requires Secret Service; a missing/locked store fails closed. Only non-secret profile metadata is written to `%LOCALAPPDATA%/tor-event-calendar/profiles.json` (Windows) or `~/.config/tor-event-calendar/profiles.json` (macOS/Linux), outside repositories and installed skills.

`connect [--scope read|manage] [--name DEVICE] [--no-browser] [--default]` starts a device authorization pattern with a 10-minute single-use code, 5-second minimum polling and an S256 verifier binding. Check the browser's verified email, immutable calendar account ID, requesting device, code and requested permission. The token appears only in the HTTPS exchange and OS keychain; it is never printed or placed in argv, URLs, prompts or browser storage. Consent connects this local runtime only. `read` cannot mutate; `manage` covers calendar CRUD, files, preferences, receipt reporting and publication claims, not social network authorization. Paired tokens expire after 90 days and can be revoked independently.

`accounts list`, `accounts default VERIFIED_EMAIL_OR_ID`, `whoami --account SELECTOR`, `status`, and `disconnect --account SELECTOR` manage multiple connections. A single profile can be used without another approval. Multiple profiles need an explicit selector or explicitly selected default; every batch pins an immutable origin/account. Email is server-verified human metadata, not ownership. Changes to email refresh the same ID's metadata. Invalid/revoked credentials and mismatches never fall through to another profile or cookie. Reconnect only updates that profile; previous tokens remain visible for revocation in browser settings. Existing unrelated helper/automation tokens are preserved.

`disconnect` revokes this connection then removes the local credential/profile. `--local-only` forgets it locally, for example after independent browser revocation; it does not claim server revocation. Upgrading or uninstalling the CLI/skill leaves profiles and keychain intact. The skill installer replaces only its marked installations; it refuses an existing junction or unowned skill. Preserve an owner's junction and update its source deliberately.

All local agent ecosystems under the same OS user can reuse one CLI connection. Each other machine/cloud/container needs its own connection or secret-manager injection. ChatGPT cloud cannot access the local keychain. The local CLI uses its own browser pairing and token; the remote MCP OAuth connection is separate.

Headless route: use your runtime's secret manager to inject `TOR_EVENT_CALENDAR_API_TOKEN`, then explicitly pass `--environment --account IMMUTABLE_SERVER_ACCOUNT_ID [--origin HTTPS_ORIGIN]`. The CLI verifies `/api/me` before private work. Never type the secret as a command, commit it, or copy it into the chat. This is an explicit environment route, not an automatic fallback. There is no plaintext-file fallback, so Unix chmod is never treated as Windows ACL protection. An owner managing secret files independently must restrict real Windows ACLs or POSIX owner permissions before injection; that file workflow is outside this client.

`doctor` probes a random synthetic keychain entry, deletes it, retrieves public capability limits and lists non-secret profile identity metadata. It makes no private calendar writes or social calls. `whoami` confirms the selected account read-only. Pairing response loss after consumption requires fresh consent; no debug token retrieval exists.
