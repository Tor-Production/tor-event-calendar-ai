// Run directly against the Pages source without packaging a plugin or contacting Claude.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const html = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8');
const card = html.match(/<details id="client-claude-desktop">([\s\S]*?)<\/details>/)?.[1];
assert.ok(card, 'Missing Claude web and Desktop guide');
const server = 'https://nambli.com/mcp';
const setup = 'https://claude.ai/customize/connectors?' + new URLSearchParams({
  modal: 'add-custom-connector', connectorName: 'nambli', connectorUrl: server,
});
const actions = [...card.matchAll(/<a class="button primary" href="([^"]+)"/g)];
assert.deepEqual(actions.map(match => match[1].replaceAll('&amp;', '&')), [setup]);
assert.ok(card.includes('href="https://github.com/Tor-Production/tor-event-calendar-ai/blob/develop/ecosystems/claude-web-desktop/README.md"'));
assert.ok(card.includes('href="https://nambli.com/app"'));
for (const step of [
  'Plugins → Your plugins → Show all', 'Not connected', 'one custom connector',
  'Plugins → Add → Add custom connector', 'OAuth', 'Automatic registration (DCR)',
  'same browser profile', '+ → Plugins → Connectors', 'get_profile', 'upload or download',
]) assert.ok(card.includes(step), `Missing Claude guidance: ${step}`);
assert.doesNotMatch(card, /claude mcp add|\/plugin install|stage\.nambli\.com/);

// Exercise the published inline handlers with just the card and a local clipboard.
const source = card.match(/<code id="config-claude-desktop">([^<]+)<\/code>/)?.[1];
const copy = card.match(/<button [^>]*data-copy="([^"]+)"/)?.[1];
assert.equal(source, server);
assert.equal(copy, 'config-claude-desktop');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'Missing Pages handlers');
for (const [suffix, shouldOpen] of [
  ['?client=claude-desktop', true], ['#client-claude-desktop', true],
  ['', false], ['?client=claude', false], ['#client-claude', false],
]) {
  const guide = {open: false};
  let copied;
  const button = {dataset: {copy}, addEventListener(type, handler) { this[type] = handler; }};
  runInNewContext(script, {
    URLSearchParams, location: new URL(suffix, 'https://tor-production.github.io/tor-event-calendar-ai/'),
    document: {
      querySelector: selector => selector === '#client-claude-desktop' ? guide : {},
      querySelectorAll: selector => selector === '[data-copy]' ? [button] : [],
      getElementById: id => id === 'config-claude-desktop' ? {textContent: source} : null,
    },
    navigator: {clipboard: {writeText: async text => { copied = text; }}},
  });
  assert.equal(guide.open, shouldOpen, `Claude guide state for ${suffix || 'default route'}`);
  await button.click();
  assert.equal(copied, server);
}
console.log('PASS Claude web and Desktop Pages setup, deep links and copy action');
