const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = () => import(pathToFileURL(path.join(__dirname, '../js/multipath.js')).href);

test('adds every missing Trailblazer and March 7th form, and nothing else', async () => {
  const { withMultipathAvatars } = await load();
  const save = { avatars: { 8005: { avatar_id: 8005, level: 70 } } };
  const { freesr, added } = withMultipathAvatars(save, ['1001', '1224', '1601', '8001', '8005']);

  assert.equal(added, 3);
  assert.deepEqual(Object.keys(freesr.avatars).sort(), ['1001', '1224', '8001', '8005']);
  assert.equal(freesr.avatars[8005], save.avatars[8005]);
  assert.equal(freesr.avatars[8001].data.rank, 0);
  assert.ok(Object.keys(freesr.avatars[8001].data.skills).length > 0);
  assert.deepEqual(Object.keys(save.avatars), ['8005']);
});

test('leaves a complete or missing save as it is', async () => {
  const { withMultipathAvatars } = await load();
  const save = { avatars: { 8001: { avatar_id: 8001 } } };
  assert.equal(withMultipathAvatars(save, ['8001']).freesr, save);
  assert.equal(withMultipathAvatars(null, ['8001']).added, 0);
});

test('a synced save carries the added forms to push-only servers', async () => {
  const { withMultipathAvatars } = await load();
  const module = (name) => import(pathToFileURL(path.join(__dirname, '../js', name)).href);
  const { buildSyncPayload } = await module('firefly.js');
  const { buildRobinPayload } = await module('robin.js');
  const { freesr } = withMultipathAvatars({ avatars: {}, lightcones: [], relics: [] }, ['8001']);

  for (const payload of [buildSyncPayload(freesr), buildRobinPayload(freesr)]) {
    assert.equal(payload.avatars['8001'].sp_value, 70);
    assert.ok(Object.keys(payload.avatars['8001'].data.skills).length > 0);
  }
});
