const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = (name) => import(pathToFileURL(path.join(__dirname, '../js', name)).href);

test('a toggled Ex-Rank is listed and reaches every push-only payload', async () => {
  const { localExRanks, setExRank } = await load('exrank.js');
  const { buildSyncPayload } = await load('firefly.js');
  const { buildRobinPayload } = await load('robin.js');
  const catalog = { 1204: { hasExRank: true }, 1205: {} };
  const save = { avatars: { 1204: { avatar_id: 1204, data: { skills: {} } } }, lightcones: [], relics: [] };

  setExRank(save.avatars[1204], 1204, true);
  assert.deepEqual(localExRanks(catalog, save), [{ avatar_id: 1204, ex_rank_id: 120401, unlocked: true }]);
  for (const payload of [buildSyncPayload(save), buildRobinPayload(save)]) {
    assert.deepEqual(payload.avatars[1204].data.ex_rank_id_list, [120401]);
  }

  setExRank(save.avatars[1204], 1204, false);
  assert.equal(localExRanks(catalog, save)[0].unlocked, false);
  assert.equal(buildRobinPayload(save).avatars[1204].data.ex_rank_id_list, undefined);
});
