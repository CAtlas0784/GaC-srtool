const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = () => import(pathToFileURL(path.join(__dirname, '..', 'js', 'march7th.js')).href);

test('march7thUrl follows the URL normalisation rules', async () => {
  const { march7thUrl } = await load();
  assert.equal(march7thUrl('localhost:21000'), 'http://localhost:21000/sr-tools');
  assert.equal(march7thUrl('http://127.0.0.1:21000/'), 'http://127.0.0.1:21000/sr-tools');
  assert.equal(march7thUrl('https://ps.example.com'), 'https://ps.example.com/sr-tools');
  assert.equal(march7thUrl('http://192.168.1.50:21000/sr-tools'), 'http://192.168.1.50:21000/sr-tools');
  assert.equal(march7thUrl('http://host:1/SR-Tools'), 'http://host:1/SR-Tools');
  assert.equal(march7thUrl(''), 'http://localhost:21000/sr-tools');
});

test('commands go to the console of the same server', async () => {
  const { march7thConsoleUrl, march7thLineupCommand, MARCH7TH_CATALOG_PATH } = await load();
  assert.equal(march7thConsoleUrl('localhost:21000'), 'http://localhost:21000/console/exec');
  assert.equal(march7thConsoleUrl('http://host:1/SR-Tools', MARCH7TH_CATALOG_PATH), 'http://host:1/console/catalog');
  assert.equal(march7thLineupCommand({ 0: 1310, 1: 0, 2: 1506, 3: 1502, 4: 1405, 10: 1511 }), '/calyx lineup 1310 1506 1502 1405 1511');
  assert.equal(march7thLineupCommand([1310, 1310]), '/calyx lineup 1310 1310');
  assert.equal(march7thLineupCommand({ 0: 0, 1: 0 }), '/calyx lineup reset');
  assert.equal(march7thLineupCommand(), '/calyx lineup reset');
});

test('the console suggests what the account may use', async () => {
  const { inspectMarch7thCommand } = await load();
  const commands = [
    { name: 'calyx', description: 'd', usage: 'u', aliases: [], subcommands: [], allowed: true },
    { name: 'lineup', aliases: ['lu'], subcommands: ['mp', 'heal'], usage: 'l', allowed: true },
    { name: 'kick', aliases: [], subcommands: [], allowed: false }
  ];
  assert.deepEqual(inspectMarch7thCommand('', 0, commands).suggestions.map((entry) => entry.value), ['/calyx', '/lineup']);
  assert.deepEqual(inspectMarch7thCommand('/ki', 3, commands).suggestions, []);
  const second = inspectMarch7thCommand('/lu h', 5, commands);
  assert.equal(second.command.name, 'lineup');
  assert.deepEqual(second.suggestions.map((entry) => entry.value), ['heal']);
  assert.deepEqual([second.start, second.end], [4, 5]);
  assert.deepEqual(inspectMarch7thCommand('/x', 2, []).suggestions, []);
});

test('the probe sends only the login, a sync adds data and never extra_data', async () => {
  const { buildMarch7thBody } = await load();
  const probe = buildMarch7thBody({ username: '10001', password: 'pw' });
  assert.deepEqual(probe, { username: '10001', password: 'pw' });
  assert.equal('data' in probe, false);

  const sync = buildMarch7thBody({ username: '10001', password: 'pw' }, { avatars: {}, lightcones: [], relics: [] });
  assert.deepEqual(Object.keys(sync).sort(), ['data', 'password', 'username']);
  assert.ok(Array.isArray(sync.data.lightcones));
  assert.ok(Array.isArray(sync.data.relics));
});

test('replies are judged by status, error field and HTML', async () => {
  const { inspectMarch7thReply } = await load();
  assert.equal(inspectMarch7thReply({ status: 200, message: 'OK' }).kind, 'ok');
  assert.equal(inspectMarch7thReply(null, 'plain text').kind, 'ok');
  assert.deepEqual(inspectMarch7thReply({ status: 200, error: 'Invalid password' }), { kind: 'error', message: 'Invalid password' });
  assert.equal(inspectMarch7thReply({ status: 401, message: 'no' }).kind, 'error');
  assert.equal(inspectMarch7thReply({ error: '' , status: 200 }).kind, 'ok');
  assert.equal(inspectMarch7thReply(null, '<html>502</html>').kind, 'html');
  // The server seen in the wild answers { retcode, message, data }.
  assert.deepEqual(inspectMarch7thReply({ retcode: -1, message: 'Account not found.', data: null }), { kind: 'error', message: 'Account not found.' });
  assert.equal(inspectMarch7thReply({ retcode: 0, message: 'OK', data: null }).kind, 'ok');
  assert.equal(inspectMarch7thReply({ retcode: 0, message: 'OK', data: {} }).kind, 'ok');
  assert.equal(inspectMarch7thReply([1]).kind, 'unknown');
});
