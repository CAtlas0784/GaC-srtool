const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = () => import(pathToFileURL(path.join(__dirname, '../js/update-check.js')).href);

test('only a different, readable build counts as an update', async () => {
  const { isNewBuild } = await load();
  assert.equal(isNewBuild({ version: '1.3.1', commit: 'aaa' }, { version: '1.3.1', commit: 'bbb' }), true);
  assert.equal(isNewBuild({ version: '1.3.1', commit: 'aaa' }, { version: '1.3.1', commit: 'aaa' }), false);
  assert.equal(isNewBuild({ version: '1.3.1' }, { version: '1.4.0' }), true);
  assert.equal(isNewBuild({ version: '1.3.1' }, {}), false);
  assert.equal(isNewBuild(null, { version: '1.4.0' }), false);
});

test('a build is reloaded for only once', async () => {
  const { markReloadedFor, mayReloadFor } = await load();
  const kept = {};
  const storage = { getItem: (key) => kept[key] ?? null, setItem: (key, value) => { kept[key] = value; } };
  assert.equal(mayReloadFor({ commit: 'bbb' }, storage), true);
  markReloadedFor({ commit: 'bbb' }, storage);
  assert.equal(mayReloadFor({ commit: 'bbb' }, storage), false);
  assert.equal(mayReloadFor({ commit: 'ccc' }, storage), true);
});
