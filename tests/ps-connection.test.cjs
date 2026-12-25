const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const load = () => import('../js/ps-connection.js');
const PAGE = 'https://site.example/';

test('addresses are sorted into this device, this network and the internet', async () => {
  const { addressSpace } = await load();
  const expected = {
    loopback: ['http://localhost:21000', 'http://LOCALHOST', 'http://127.0.0.1:21000', 'http://127.8.9.1', 'http://127.1', 'http://[::1]:21000', 'https://app.localhost'],
    local: ['http://192.168.1.41:3000', 'http://10.0.0.5', 'http://172.16.0.1', 'http://172.31.255.1', 'http://100.64.0.1', 'http://169.254.1.1', 'http://my-pc.local:21000', 'http://[fd00::1]', 'http://[fe80::1]'],
    public: ['http://ps.example.com:21000', 'https://ps.example.com', 'http://172.15.0.1', 'http://172.32.0.1', 'http://192.169.1.1', 'http://100.128.0.1', 'http://11.0.0.1', 'http://localhost.example.com', 'http://10.example.com', 'http://[2606:4700::1111]'],
    '': ['', 'localhost', 'localhost:21000', 'http://', 'http://999.1.1.1', 'not a url', 'file:///c:/x', null, undefined]
  };
  for (const [space, urls] of Object.entries(expected)) {
    for (const url of urls) assert.equal(addressSpace(url), space, String(url));
  }
});

test('the option is only sent where it is needed and understood', async () => {
  const { spaceOption } = await load();
  class Knows { constructor(url, { targetAddressSpace }) { if (!['local', 'loopback', 'public'].includes(targetAddressSpace)) throw new TypeError(); } }
  class OldValues { constructor(url, { targetAddressSpace }) { if (!['local', 'private'].includes(targetAddressSpace)) throw new TypeError(); } }
  assert.deepEqual(spaceOption('http://localhost:21000', Knows), { targetAddressSpace: 'loopback' });
  assert.deepEqual(spaceOption('http://192.168.1.2', Knows), { targetAddressSpace: 'local' });
  assert.deepEqual(spaceOption('http://ps.example.com', Knows), {});
  assert.deepEqual(spaceOption('nonsense', Knows), {});
  assert.deepEqual(spaceOption('http://localhost:21000', OldValues), {});
});

test('the permission falls back to the older name, and an error means unknown', async () => {
  const { permissionStatus } = await load();
  const only = (...known) => ({ query: async ({ name }) => { if (!known.includes(name)) throw new TypeError(); return { state: 'granted', name }; } });
  assert.equal((await permissionStatus('http://localhost', only('loopback-network'))).name, 'loopback-network');
  assert.equal((await permissionStatus('http://10.0.0.1', only('local-network'))).name, 'local-network');
  assert.equal((await permissionStatus('http://10.0.0.1', only('local-network-access'))).name, 'local-network-access');
  assert.equal(await permissionStatus('http://localhost', only()), null);
  assert.equal(await permissionStatus('http://localhost', undefined), null);
  assert.equal(await permissionStatus('http://ps.example.com', only('local-network')), null);
});

// A browser whose permission is `state` and whose fetch does `answer`.
const browser = (state, answer = async () => ({ ok: true, status: 200, statusText: 'OK', text: async () => '{}' }), href = PAGE) => {
  const sent = [];
  const status = Object.assign(new EventTarget(), { state });
  return {
    sent, status, location: { href }, Request: class {},
    navigator: { permissions: { query: async () => status } },
    fetch: (url, options) => { sent.push([url, options]); return answer(options); }
  };
};

test('nothing is sent before the visitor asks to connect', async () => {
  const { psFetch } = await load();
  const env = browser('prompt');
  await assert.rejects(psFetch('http://localhost:21000', {}, {}, env), { code: 'ask' });
  await assert.rejects(psFetch('localhost21000/srtools', {}, { ask: true }, env), { code: 'address' });
  assert.equal(env.sent.length, 0);
  let warned = 0;
  assert.equal((await psFetch('http://localhost:21000', {}, { ask: true, onPrompt: () => { warned += 1; } }, env)).status, 200);
  assert.deepEqual([env.sent.length, warned], [1, 1]);
  // A page that is itself on this device needs no permission.
  const local = browser('prompt', undefined, 'http://localhost:5173/');
  await psFetch('http://localhost:21000', {}, {}, local);
  assert.equal(local.sent.length, 1);
});

test('a refused permission is told apart from a server that is down', async () => {
  const { psFetch } = await load();
  await assert.rejects(psFetch('http://localhost', {}, { ask: true }, browser('denied')), { code: 'denied' });
  const fail = async () => { throw new TypeError('Failed to fetch'); };
  await assert.rejects(psFetch('http://localhost', {}, {}, browser('granted', fail)), { code: 'network' });
  const env = browser('prompt', async () => { env.status.state = 'denied'; throw new TypeError('Failed to fetch'); });
  await assert.rejects(psFetch('http://localhost', {}, { ask: true }, env), { code: 'denied' });
});

test('the clock waits for the answer, then gives the server its usual time', async () => {
  const { psFetch } = await load();
  const hang = ({ signal }) => new Promise((resolve, reject) => signal.addEventListener('abort', () => reject(new Error('aborted'))));
  await assert.rejects(psFetch('http://localhost', {}, { timeoutMs: 20 }, browser('granted', hang)), { code: 'timeout' });
  const env = browser('prompt', hang);
  let over = false;
  const request = psFetch('http://localhost', {}, { timeoutMs: 20, ask: true }, env).catch((error) => { over = true; return error; });
  await new Promise((resolve) => setTimeout(resolve, 80));
  assert.equal(over, false);
  env.status.dispatchEvent(new Event('change'));
  assert.equal((await request).code, 'timeout');
});

test('a failure names the likely reasons, and is only certain when it can be', async () => {
  const { failureReasons, readBrowser } = await load();
  const why = (url, agent = {}, code = 'network', pageUrl = PAGE) => failureReasons({ code, url, pageUrl, browser: { ios: false, mobile: false, brave: false, ...agent } });
  assert.deepEqual(why('http://ps.example.com'), { certain: true, reasons: ['psPublicHttp'] });
  assert.deepEqual(why('http://localhost', {}, 'denied'), { certain: true, reasons: ['psDenied'] });
  assert.deepEqual(why('oops'), { certain: true, reasons: ['psBadAddress'] });
  assert.deepEqual(why('http://localhost'), { certain: false, reasons: ['psClosedOrCors'] });
  assert.deepEqual(why('http://localhost', { ios: true, mobile: true }).reasons, ['psIos', 'psPhoneLocalhost', 'psClosedOrCors']);
  assert.deepEqual(why('http://localhost', { mobile: true, brave: true }).reasons, ['psBrave', 'psPhoneLocalhost', 'psClosedOrCors']);
  assert.deepEqual(why('http://192.168.1.2', { mobile: true }, 'timeout').reasons, ['fireflyMixedContentHint', 'psNoAnswer']);
  assert.deepEqual(why('https://ps.example.com').reasons, ['psClosedOrCors']);
  assert.deepEqual(why('http://192.168.1.2', {}, 'network', 'http://localhost:5173/').reasons, ['psClosedOrCors']);
  assert.equal(readBrowser({ userAgent: 'Mozilla/5.0 (Macintosh)', maxTouchPoints: 5 }).ios, true);
  assert.equal(readBrowser({ userAgent: 'Mozilla/5.0 (Macintosh)', maxTouchPoints: 0 }).ios, false);
  assert.equal(readBrowser({ userAgent: 'Mozilla/5.0 (Linux; Android 16) Mobile' }).mobile, true);
});

test('app.js reaches private servers only through psFetch', () => {
  const app = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
  for (const [call] of app.matchAll(/(?<![\w.])fetch\([^\n]*/g)) {
    assert.doesNotMatch(call, /fetch\((url|`\$\{(state\.apiUrl|cleanBase|base|endgameApiBase))/, call);
  }
});

test('the number of a computer is enough as an address', async () => {
  const { completeAddress } = await import('../js/ps-connection.js');
  assert.equal(completeAddress(' 192.168.1.5 '), 'http://192.168.1.5:21000');
  assert.equal(completeAddress('192.168.1.5:8080/'), 'http://192.168.1.5:8080');
  assert.equal(completeAddress('localhost'), 'http://localhost:21000');
  assert.equal(completeAddress('https://ps.example.com/'), 'https://ps.example.com');
  assert.equal(completeAddress('localhost21000'), 'localhost21000');
});

test('no two characters look the same in a list', async () => {
  const { AVATAR_METADATA, getAvatarInfo } = await import('../js/avatars-data.js');
  for (const lang of ['th', 'en']) {
    const names = Object.keys(AVATAR_METADATA).map((id) => getAvatarInfo(id, lang)).map(({ name, element, path }) => `${name} ${element} ${path}`);
    assert.deepEqual(names.filter((name, index) => names.indexOf(name) !== index), []);
  }
});
