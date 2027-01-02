"""Check source setup guidance offline without installing a CLI or opening a grant."""
import html
import json
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlencode

ROOT = Path(__file__).resolve().parents[1]
README = (ROOT / 'README.md').read_text(encoding='utf-8')
SITE = (ROOT / 'docs/index.html').read_text(encoding='utf-8')
GUIDE = (ROOT / 'skills/nambli/references/connections.md').read_text(encoding='utf-8')
CALENDAR = 'https://nambli.com/app'
CLI = 'https://github.com/Tor-Production/tor-event-calendar-ai/blob/develop/README.md#optional-local-cli'
LISTING = 'https://chatgpt.com/plugins/plugin_asdk_app_6ac54a92dbf88191918a9a882ae4fc03'
FIRST_PROMPT = ("Use nambli to confirm my connected account with get_profile. "
                "Wait for me to confirm it before listing today's events in Europe/Bucharest.")


class SetupLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            self.links.append(dict(attrs))


class SetupDocs(unittest.TestCase):
    def test_claude_custom_form_matches_shared_server_and_manual_setup(self):
        server = 'https://nambli.com/mcp'
        for path in ('.mcp.json', 'ecosystems/claude-code/mcp.json'):
            config = json.loads((ROOT / path).read_text(encoding='utf-8'))
            self.assertEqual(config['mcpServers']['nambli'], {'type': 'http', 'url': server})
        form = 'https://claude.ai/customize/connectors?' + urlencode({
            'modal': 'add-custom-connector', 'connectorName': 'nambli', 'connectorUrl': server,
        })
        section = SITE.split('<details id="client-claude-desktop">')[1].split('</details>')[0]
        parsed = SetupLinks()
        parsed.feed(section)
        primary = [link for link in parsed.links if 'primary' in link.get('class', '').split()]
        self.assertEqual([link.get('href') for link in primary], [form])
        self.assertNotIn('hidden', primary[0])
        self.assertEqual(re.findall(r'<code id="config-claude-desktop">([^<]+)</code>', SITE), [server])
        self.assertIn('data-copy="config-claude-desktop"', section)
        self.assertIn(f'href="{CALENDAR}"', section)

        guide = 'ecosystems/claude-web-desktop/README.md'
        self.assertIn(f'({guide})', README)
        self.assertIn(f'/blob/develop/{guide}"', section)
        manual = README.split('#### Claude web and Desktop')[1].split('#### Cursor')[0]
        detail = (ROOT / guide).read_text(encoding='utf-8')
        for source in (manual, detail):
            self.assertIn(f']({form})', source)
            self.assertIn(server, source)
        for source in (section, manual, detail):
            self.assertIn('Plugins → Your plugins → Show all', source)
            self.assertIn('Not connected', source)
            self.assertIn('one custom connector', source)
            self.assertRegex(source, r'\bmay .*prefill.*\bPlugins\b')
            self.assertIn('Plugins → Add → Add custom connector', source)
            self.assertIn('Customize → Connectors', source)
            self.assertIn('Nambli MCP', source)
            self.assertIn('OAuth', source)
            self.assertIn('Automatic registration (DCR)', source)
            self.assertIn('same browser profile', source)
            self.assertIn('+ → Plugins → Connectors', source)
            self.assertNotIn('+ → Connectors', source)
            self.assertIn('get_profile', source)
        self.assertIn('https://nambli.com/connect-ai?client=claude-desktop', detail)
        for tool in ('get_file_upload_link', 'get_event', 'get_file_download'):
            self.assertIn(f'`{tool}`', detail)

    def test_shared_directory_is_first_install_route_without_javascript(self):
        config = json.loads((ROOT / 'docs/install-config.json').read_text(encoding='utf-8'))
        self.assertEqual(config['listingStatus'], 'published')
        self.assertEqual(config['listingURL'], LISTING)
        parsed = SetupLinks()
        parsed.feed(SITE)
        primary = [link for link in parsed.links if 'primary' in link.get('class', '').split()]
        self.assertEqual(primary[0]['href'], LISTING)
        self.assertNotIn('hidden', primary[0])
        hrefs = [link.get('href') for link in parsed.links]
        self.assertEqual([url for url in hrefs if url and url.startswith('https://chatgpt.com/plugins/')], [LISTING])
        self.assertIn('codex://plugins/install/tor-event-calendar-ai?marketplace=personal', hrefs)
        self.assertIn('codex://plugins', hrefs)
        self.assertIn('<code id="mcp-url">https://nambli.com/mcp</code>', SITE)

    def test_public_guides_share_one_listing(self):
        for path in ('README.md', 'ecosystems/chatgpt/README.md', 'ecosystems/codex/README.md'):
            with self.subTest(path=path):
                guide = (ROOT / path).read_text(encoding='utf-8')
                self.assertEqual(set(re.findall(r'\((https://chatgpt\.com/plugins/[^)]+)\)', guide)), {LISTING})
                self.assertIn('https://nambli.com/mcp', guide)
                self.assertIn('Tor Production', guide)

    def test_first_request_waits_for_account_confirmation(self):
        prompts = re.findall(r'<code id="first-prompt">([^<]+)</code>', SITE)
        self.assertEqual([html.unescape(prompt) for prompt in prompts], [FIRST_PROMPT])
        self.assertIn('data-copy="first-prompt"', SITE)
        for path in ('README.md', 'ecosystems/chatgpt/README.md', 'ecosystems/codex/README.md'):
            with self.subTest(path=path):
                guide = (ROOT / path).read_text(encoding='utf-8')
                self.assertIn(f'**{FIRST_PROMPT}**', guide)

    def test_copyable_prompt_matches_readme(self):
        prompts = re.findall(r'<code id="ai-setup-prompt">([^<]+)</code>', SITE)
        self.assertEqual(len(prompts), 1)
        prompt = html.unescape(prompts[0])
        self.assertIn(FIRST_PROMPT, prompt)
        self.assertIn('```text\n' + prompt + '\n```', README)
        self.assertIn('data-copy="ai-setup-prompt"', SITE)
        for url in ('https://nambli.com/mcp', CALENDAR, CLI):
            self.assertIn(url, prompt)
        fallback = SITE.split('<summary>Another client, or remote MCP is unavailable</summary>')[1].split('</details>')[0]
        for url in (CALENDAR, CLI):
            self.assertIn(f'href="{url}"', fallback)

    def test_identity_check_is_a_separate_copy_step(self):
        section = README.split('\n## Optional local CLI\n')[1].split('\n### ')[0]
        blocks = re.findall(r'```sh\n(.*?)\n```', section, re.DOTALL)
        self.assertIn('tor-calendar whoami', blocks)
        self.assertIn('tor-calendar today', blocks)
        self.assertLess(blocks.index('tor-calendar whoami'), blocks.index('tor-calendar today'))
        for block in blocks:
            if 'tor-calendar whoami' in block:
                self.assertNotIn('tor-calendar today', block)

    def test_local_setup_checks_profiles_and_starts_read_only(self):
        for source in (README, GUIDE):
            section = source.split('\n## Optional local CLI\n')[1].split('\n## ')[0]
            self.assertIn(f'({CALENDAR})', section)
            self.assertIn('npm install --global tor-event-calendar-ai', section)
            self.assertLess(section.index('tor-calendar accounts list'), section.index('tor-calendar connect --scope read'))
            self.assertNotRegex(section, r'(?m)^tor-calendar connect$')
            self.assertIn('expired or revoked access', section)
            self.assertIn('tor-calendar whoami', section)
            self.assertIn('tor-calendar today --zone', section)
        for command in ('whoami', 'today'):
            self.assertIn(f'tor-calendar {command} --account PROFILE_ID', GUIDE)


if __name__ == '__main__':
    unittest.main()
