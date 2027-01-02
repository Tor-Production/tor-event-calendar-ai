// Exercise the static Pages markup and its inline script without opening any client.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const html = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'Missing Pages handlers');
const server = 'https://nambli.com/mcp';
const vscode = html.split('<details id="client-vscode">')[1].split('<details id="client-copilot">')[0];
const cli = html.split('<details id="client-copilot">')[1].split('<details id="client-gemini">')[0];
const config = encodeURIComponent(JSON.stringify({name: 'nambli', type: 'http', url: server}));
const links = [...vscode.matchAll(/<a class="button([^"]*)" href="([^"]+)"/g)];
assert.deepEqual(links.map(link => link.slice(1)), [
  [' primary', 'vscode:mcp/install?' + config],
  ['', 'vscode-insiders:mcp/install?' + config],
]);
assert.match(vscode, /MCP: Add Server/);
assert.doesNotMatch(cli, /ghapp:|vscode:|copilot plugin install [^<]*\//);
for (const [guide, folder] of [[vscode, 'vscode'], [cli, 'copilot-cli']]) {
  assert.ok(guide.includes('https://github.com/Tor-Production/tor-event-calendar-ai/blob/develop/ecosystems/' + folder + '/README.md'));
  assert.match(guide, /OAuth.*get_profile.*upload or download/);
  assert.doesNotMatch(guide, /stage\.nambli\.com/);
}

const commands = {
  'config-vscode': server,
  'copilot-marketplace': 'copilot plugin marketplace add Tor-Production/tor-event-calendar-ai#main',
  'config-copilot': 'copilot plugin install tor-event-calendar-ai@nambli',
  'copilot-manual': 'copilot mcp add --transport http nambli ' + server,
};
const ids = [...(vscode + cli).matchAll(/data-copy="([^"]+)"/g)].map(match => match[1]);
assert.deepEqual(ids, Object.keys(commands));
const fields = Object.fromEntries(ids.map(id => {
  const values = [...html.matchAll(new RegExp('<code id="' + id + '">([^<]*)</code>', 'g'))];
  assert.equal(values.length, 1);
  return [id, {textContent: values[0][1]}];
}));
for (const [suffix, expected] of [
  ['', null], ['?client=other', null], ['?client=vscode', 'vscode'], ['#client-vscode', 'vscode'],
  ['?client=copilot&ref=other&url=https://example.test', 'copilot'], ['#client-copilot', 'copilot'],
]) {
  const guides = ['vscode', 'copilot'].map(key => ({key, open: false, scrollIntoView() { this.scrolled = true; }}));
  const buttons = ids.map(copy => ({dataset: {copy}, addEventListener(type, handler) { this[type] = handler; }}));
  let copied;
  runInNewContext(script, {
    URLSearchParams, location: new URL(suffix, 'https://tor-production.github.io/tor-event-calendar-ai/'),
    document: {
      querySelector: () => ({}),
      querySelectorAll: selector => selector === '[data-copy]' ? buttons : [],
      getElementById: id => fields[id] ?? guides.find(guide => id === 'client-' + guide.key),
    },
    navigator: {clipboard: {writeText: async text => { copied = text; }}},
  });
  for (const guide of guides) {
    assert.equal(guide.open, guide.key === expected);
    assert.equal(!!guide.scrolled, guide.open && suffix.startsWith('?'));
  }
  for (const button of buttons) {
    await button.click();
    assert.equal(copied, commands[button.dataset.copy]);
  }
}
console.log('PASS VS Code, Insiders and Copilot CLI setup, deep links and clipboard actions');
