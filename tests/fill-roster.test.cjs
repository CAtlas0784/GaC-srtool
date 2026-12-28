const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = (name) => import(pathToFileURL(path.join(__dirname, '../js', name)).href);

test('adds every missing character and leaves the saved ones alone', async () => {
  const { withAllAvatars } = await load('fill-roster.js');
  const save = { avatars: { 8005: { avatar_id: 8005, level: 70 } } };
  const { freesr, added } = withAllAvatars(save, ['1313', '8001', '8005']);

  assert.equal(added, 2);
  assert.deepEqual(Object.keys(freesr.avatars).sort(), ['1313', '8001', '8005']);
  assert.equal(freesr.avatars[8005], save.avatars[8005]);
  assert.equal(freesr.avatars[1313].data.rank, 0);
  assert.deepEqual(freesr.avatars[1313].techniques, [131301]);
  assert.ok(Object.keys(freesr.avatars[1313].data.skills).length > 0);
  assert.deepEqual(Object.keys(save.avatars), ['8005']);
});

test('leaves a complete or missing save as it is', async () => {
  const { withAllAvatars } = await load('fill-roster.js');
  const save = { avatars: { 8001: { avatar_id: 8001 } } };
  assert.equal(withAllAvatars(save, ['8001']).freesr, save);
  assert.equal(withAllAvatars(null, ['8001']).added, 0);
});

test('a synced save carries the added characters to push-only servers', async () => {
  const { withAllAvatars } = await load('fill-roster.js');
  const { buildSyncPayload } = await load('firefly.js');
  const { buildRobinPayload } = await load('robin.js');
  const { freesr } = withAllAvatars({ avatars: {}, lightcones: [], relics: [] }, ['1313']);

  for (const payload of [buildSyncPayload(freesr), buildRobinPayload(freesr)]) {
    assert.equal(payload.avatars['1313'].sp_value, 70);
    assert.ok(Object.keys(payload.avatars['1313'].data.skills).length > 0);
  }
});
