# nambli in Claude web and Desktop

[**Set up nambli in Claude**](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=nambli&connectorUrl=https%3A%2F%2Fnambli.com%2Fmcp) · [Setup on nambli](https://nambli.com/connect-ai?client=claude-desktop) · [Open the web calendar](https://nambli.com/app)

Use Chat on claude.ai or in the current Claude Desktop app. Both use your Claude account’s remote Streamable HTTP connector. This setup needs no local extension, config file or skill. The Desktop **Code** tab has a [separate guide](../claude-code/README.md).

## Connect once and check each client

Claude Free allows one custom connector. When that slot is occupied, **Add custom connector** may be disabled. If another connector fills the slot, keep it and use the web calendar. On Team or Enterprise, ask an authorized administrator to add nambli under **Organization settings → Connectors**. Each member connects their own calendar.

1. Open **Plugins → Your plugins → Show all**. If **nambli** points to `https://nambli.com/mcp`, reuse it. If it says **Not connected**, choose **Connect** and go to step 4. If already connected, go to step 5.
2. For a new connection, **Set up nambli in Claude** may [prefill the form](https://claude.com/docs/connectors/building/directory-vs-custom#custom-connector-install-link) or take you to **Plugins**. To enter the URL manually, choose **Plugins → Add → Add custom connector**. Older versions may show **Customize → Connectors**. Enter `https://nambli.com/mcp`.
3. Check the exact URL, then choose **Continue**. If Claude detects **Nambli MCP**, set the name to **nambli**. Keep **OAuth** with **Automatic registration (DCR)**. Choose **Add**. If the browser does not open automatically, choose **Connect**.
4. Use the same browser profile throughout sign-in, consent and the return to Claude. Check the nambli account, return destination and requested permissions. Approve only the access you intend. Reading uses `calendar.read`. Changes and uploads require `calendar.manage`. Keep credentials out of chats and URLs.
5. In a new chat in each client, check that nambli is enabled under **+ → Plugins → Connectors**. Ask **Use nambli to run only get_profile. Show the connected account and wait for my confirmation.** Stop on a mismatch or if the tool is unavailable.
6. After confirming the account, try **Use list_events to show up to five events today in Europe/Bucharest.** Ask for one event by ID with `get_event`. For a new draft, specify the title, date, time and IANA timezone. Use `create_event` once, then `update_event` with the saved ID and current `eventRevision` for edits. Check the result in a second chat. Calendar writes never publish or schedule social posts.

The Plugins and chat menus were checked on Claude web and Claude Desktop 20.12914.0.0 for Windows with a Free account. Other versions may label these controls differently.

## Reconnect or refresh

If Claude says it couldn’t confirm the request, return to the existing nambli connector and choose **Connect** again. Complete the new request in the browser profile where it opened. Moving the sign-in link to another browser can interrupt the return to Claude.

The remote server updates without a local package upgrade. Compare `get_capabilities` with the tools actually available in the chat. If one is missing, check connector permissions, refresh discovery once and start a new chat. For expired or revoked access or a missing scope, reconnect the intended connector and verify `get_profile` again. Review grants in [Connections & tokens](https://nambli.com/?settings=connections). Changing the website login leaves the existing grant in place.

If setup is declined, unavailable or blocked by policy, use the [web calendar](https://nambli.com/app). Without a connection, Claude can explain setup but cannot verify the calendar. See [Claude’s custom connector instructions](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

## Attach and download files

Claude [excludes custom connectors from built-in file transfers](https://support.claude.com/en/articles/18534325-send-files-to-connected-apps-and-save-files-from-them). A chat preview alone gives nambli no file bytes. Try this request without installing a skill.

> On my selected draft, use separate File fields named image and brief_pdf. Give me a private upload link for the PNG first. After I upload it, verify the filename and size, then repeat for the PDF.

- Read the selected fields with `get_event` and `customFieldKeys`. Declare any missing field as `File` in `customFieldTypes`, preserving other data. Keep file values out of `customFields`. Reread the revision before uploading. Replace an occupied field only on explicit request.
- Ask for `get_file_upload_link` for each field. Open one page at a time as the same nambli user, choose a file up to 25 MiB and upload it. Check the attachment ID, field, filename, size and new revision with `get_event` after each upload. If the draft changes while a page is open, reload and check the field again. If the tool is unavailable, open the draft in the web calendar.
- Only use `upload_file` with a supported original attachment input. A separate runtime with access to the original bytes and HTTPS may offer `prepare_file_upload`. It must complete the authorized transfer and verify the saved attachment. Keep one `uploadId` per file across uncertain retries and check the event before retrying.
- Ask for `get_file_download` with the current event ID, revision, attachment ID and field name. Open the returned `browserUrl` in the matching account and choose **Download file**. A link alone leaves delivery unverified. Where authenticated `resources/read` is available, the [shared file workflow](../../skills/nambli/references/files.md) also supports files up to 512 KiB. Compare saved bytes or SHA-256 with the original.

## Verification

For [#70](https://github.com/Tor-Production/tor-event-calendar/issues/70), run `python scripts/test_setup_docs.py` to check the form, copied URL and shared [MCP config](../../.mcp.json). The form starts custom setup. It grants no access and makes no directory listing claim.

Record [#80](https://github.com/Tor-Production/tor-event-calendar/issues/80) separately for web and Desktop. Include version, OS, plan, workspace permissions, clean setup steps, reuse and consent outcomes, actual tools and scope. Use a disposable draft to check persistence, replacement, retry and downloaded bytes. Distinguish browser actions from chat transfers. Check declined consent, wrong account, read-only access, deleted files and revoked grants only with isolated fixtures. Remove only test data and redact private details.
