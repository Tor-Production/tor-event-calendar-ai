"""Check source setup guidance offline without installing a CLI or opening a grant."""
import html
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
README = (ROOT / 'README.md').read_text(encoding='utf-8')
SITE = (ROOT / 'docs/index.html').read_text(encoding='utf-8')
GUIDE = (ROOT / 'skills/nambli/references/connections.md').read_text(encoding='utf-8')
CALENDAR = 'https://nambli.com/app'
CLI = 'https://github.com/Tor-Production/tor-event-calendar-ai/blob/develop/README.md#optional-local-cli'


class SetupDocs(unittest.TestCase):
    def test_copyable_prompt_matches_readme(self):
        prompts = re.findall(r'<code id="ai-setup-prompt">([^<]+)</code>', SITE)
        self.assertEqual(len(prompts), 1)
        prompt = html.unescape(prompts[0])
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
