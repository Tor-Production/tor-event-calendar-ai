# nambli package and catalog status

## Verified on 29 December 2026

[nambli by Tor Production](https://chatgpt.com/plugins/plugin_asdk_app_6ac54a92dbf88191918a9a882ae4fc03) is publicly listed for ChatGPT and Codex. OpenAI showed **0.3.2 Published**, all **20 of 20 MCP tools published** and no findings in the latest MCP scan. Each workspace controls which plugins and tools users can access. Confirm the account and available tools in the active client.

The public plugin, the GitHub development branch and the npm CLI have separate release histories. No replacement package was submitted in this update. See the [ChatGPT guide](../ecosystems/chatgpt/README.md) and [Codex guide](../ecosystems/codex/README.md) for installation.

---

## Historical review notes through 20 October 2026

The dated records below describe the pre-publication review. The December check supersedes the pending status and approval prerequisites recorded here.

GitHub distribution, installed development packages and OpenAI catalog review are separate. Stable GitHub v0.3.2 and the frozen Portal package remain unchanged. The owner confirmed on 20 October that the current package is still under OpenAI review; the last direct Portal inspection recorded here is 15 October. No fresh Portal status, approval or completed scan is claimed today.

## Owner-directed release hold

- Keep the current 0.3.2 review intact. Do not upload a replacement, cancel/restart review, resubmit, publish, or change its saved metadata, account connection or attestations while approval is pending.
- Prepare source documentation and a pinned reference candidate now. The next OpenAI update is deferred until approval of the current submission is actually verified. Approval is a prerequisite, not evidence that a later update has been submitted or published.
- Public development candidate **0.3.3-dev.5** was integrated through [PR #36](https://github.com/Tor-Production/tor-event-calendar-ai/pull/36), source commit `259c89c184d0c7ca0786a5f08f1c3b7ede9d2239`, develop merge `4ffa1ac49bca4cd9ae75d545f520cae64a44ea70`. Its existing validated archives and the owner's installed development package are preserved. This documentation update does not rebuild them or change the package version.
- The fresh complete Codex + LinkedIn publication test is deliberately deferred by the owner to a future real post. That does not block this documentation/artifact preparation, but the complete uninterrupted workflow remains unverified. No extra test post is authorized.

The [post-approval update checklist](post-approval-update.md) pins the unchanged artifacts and separates completed preparation from final release assembly, deferred live acceptance and Portal-only steps. The existing dev.5 ZIP is a development reference, not a newly assembled submission ZIP containing these newer documents.

## Portal state verified on 15 October

The current **nambli 0.3.2** entry belongs to Tor Production and is **In review / Not published**. The developer completed all six legal declarations and submitted it on 6 October; the saved submission receipt records that outcome. The earlier preparation text saying "Not submitted" was stale. Skill checks remain **Passed** in the live Portal.

The separate old **Nembli 0.2.3** entry remains **Changes required / Not published** after its review was cancelled on 6 October. Its skill checks passed and its latest recorded MCP scan has no findings. The inspected entry exposes no itemized reviewer criticism; the status label alone does not establish a defect or authorize resubmitting that old package.

The initial 15 October rescan failed because scanning authorization was missing or no longer worked. After an authorized reconnection, the rescan finished at **18:47:30 UTC**. All **19 tool** detail panels show a reviewed timestamp and **0 findings**, including `claim_publication`, `report_publication_result` and `repair_publication_url`. The account connection shows **Configured / Authorized**, and the domain is verified.

The aggregate MCP panel still shows **Needs attention / Complete MCP setup** after reloading. Its separate **Server instructions** detail shows **Reviewed: Not available** and **Findings: Not scanned**; diagnostic download is disabled. The completed tool scans therefore do not establish that all MCP setup checks passed. No actionable reviewer criticism or code defect is identified by the inspected panels, and no cancellation or replacement upload was performed.

At the 6 October submission checkpoint, metadata, domain and MCP checks passed for 16 tools with an isolated synthetic reviewer connection. Calendar PRs [#118](https://github.com/Tor-Production/tor-event-calendar/pull/118) and [#119](https://github.com/Tor-Production/tor-event-calendar/pull/119) deployed the exact domain proof and corrected `move_event`'s destructive annotation. The five positive and three negative cases, demo URL and secure reviewer instructions were saved. Those historical results do not substitute for a current completed scan. Reviewer credentials never belong in this repository or release artifacts.

The frozen Portal archive is `nambli-store-0.3.2.zip`, SHA-256 `8243348b2d54720078e92ccd7ff72f1d093e22990a5003d23043b77121b0f9b2`, 3,611,768 bytes and 35 files. Its minimal public tree excludes internal reports/build scripts. The broader GitHub source distribution retains those public development and setup materials; its checksum is intentionally different. A source or installed-package update does not change that submitted archive.

Neither entry was published at the 15 October inspection. The owner reported the current review still pending on 20 October; no new Portal inspection was performed. No public directory URL is claimed; `docs/install-config.json` retains `listingStatus: draft` and `listingURL: null` to keep the unpublished install route disabled. This configuration label does not mean the 0.3.2 review was never submitted.

## Recorded workflows and remaining acceptance

All eight workflows appear in the updated English [review video](https://nambli.com/demo), with a separate [product demo](https://nambli.com/product-demo), deployed through calendar PR #117. P03 now shows saved typed `publication_draft_settings`; active `publishingSettings: null` is valid for an unpublished draft. P04 includes actual download/open/comparison in a labelled separate take. P05 shows preserved content and exact-fixture cleanup. No video retake is currently requested.

The filmed P04 fixture was 108 bytes; the reusable public fixture is 44 bytes. A new run must compare its own actual input/output, not a copied historical size/hash. N02 records a refusal to share anonymously after read-only checks. It therefore does not prove the final package's stricter zero-nambli-invocation expectation. Videos also do not establish the exact installed public package version. Record real exact-package test outcomes separately instead of inferring them from backend checks or the walkthrough.

Codex CLI 0.155.1 discovers the exact unmodified public package's nambli MCP tools through deferred tool metadata. The portable root `mcp.json` works; no speculative manifest pointer change was needed. The isolated native run now verifies all eight cases: P01–P05 and N01–N03. N01–N03 each completed with zero nambli calls, independently establishing the stricter N02 boundary that the video alone did not prove. P04 downloaded the real 44-byte attachment through the native flow and verified its SHA-256 against the input.

A fresh connection with the necessary grant also passed natural access-token expiry and OAuth refresh after more than 15 minutes. This is observed native refresh evidence, not an inference from advertised metadata. After the server-only guidance fix in calendar [PR #121](https://github.com/Tor-Production/tor-event-calendar/pull/121), strict P02 and P03 read-back passed. P03 verifies the exact canonical `post_text`, String `social_network: LinkedIn`, and JSON `publication_draft_settings` with the requested personal/public-feed/public audience choices and no reaction, comment or Featured action. The stable event ID and 11:00Z / 14:00 Europe/Bucharest start are preserved; `publicationStatus: not_published`, `publicationAutomated: false` and active `publishingSettings: null` are correct. The exact public package and frozen Portal ZIP were unchanged during those tests, and the final scan at that checkpoint reported no issues across all 16 tools. These results do not establish acceptance of the later 0.3.3-dev.5 publishing workflows.

The separate native IDE matrix is still open: post-restart VS Code 1.140 tool use and Cursor/Insiders execution remain unverified. A VS Code 1.120 connection previously discovered 16 tools and Copilot successfully called `get_profile`; that does not establish the later client results. These IDE checks do not block GitHub package distribution. Remaining catalog work is resolving or obtaining an explanation for the incomplete Server instructions check and aggregate MCP status, the review outcome, any actual reviewer requests, and authorized publication after approval. The six declarations and original submission are already complete.

Search Console confirms that all six public sitemap pages are indexed. Indexing does not guarantee ranking; HTTP-only checks do not establish physical-mobile browser acceptance.

## 19 October publication and recovery evidence

The real run tested draft retrieval, intended account/author/audience, exact copy/media/alt text, one LinkedIn submission, immediate configured followups and saved nambli status/permalink. The base post and calendar synchronization succeeded, but the initial full run **failed**: metadata diagnosis caused an unnecessary pairing attempt, paragraph spacing was lost, and followups were delayed/omitted.

Recovery used the same confirmed post, without another base submission. Reload verified restored paragraph spacing, one saved previous-post comment and Insightful; LinkedIn confirmed Featured placement. Fresh nambli readback confirmed all three followup outcomes completed, with the original post ID/permalink retained and execution still manual. This recovery does not turn the initial run into an immediate-followup pass. See the [acceptance review](../ecosystems/codex/PUBLICATION-ACCEPTANCE.md).

Calendar [PR #136](https://github.com/Tor-Production/tor-event-calendar/pull/136) deployed the revised connection-reuse and publication-order guidance after full checks and staging acceptance. Read-only production source checks matched the changed instructions. Refreshing the exact existing installed App exposed all **19 tools** and the revised result description in a fresh context without new authorization or another connection. This verifies deployed metadata delivery; it is not a new OpenAI review scan or approval.

The core explicit-only invocation policy, public package identities, existing OAuth bindings and stable release remain preserved. Other AI-host execution, unattended scheduling and a fresh uninterrupted real publication remain separate acceptance work.

## Release validation

The existing dev.5 artifacts were rechecked on 20 October against their pinned source commit, including complete ZIP/source parity and SHA-256 checks. The frozen 0.3.2 Portal ZIP also retained its recorded hash, size and 35-file inventory. These checks did not rebuild either artifact or validate newer documentation as archived content.

For a future distinct release version, use Node 22.18+ and Python 3.12+. Run `npm ci --ignore-scripts`, `npm test`, `python scripts/claude_code.py validate`, and `python scripts/test_claude_code.py`. Create `dist/`, run `npm pack --pack-destination dist`, `python scripts/package.py`, and `python scripts/test_package.py`. Package checks verify source bytes, versions, no private app bindings, review-case agreement, explicit invocation, wrapped skill layout and checksums. Synthetic tests make no production calendar or social writes. Source/build tests do not establish native OAuth or model acceptance.
