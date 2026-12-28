const test = require('node:test');
const assert = require('node:assert/strict');

const load = () => import('../scripts/lib/monsters.mjs');
const nameOf = (monster) => ({ en: monster.en });
const m = (en, rank = 'Elite', child = [1]) => ({ en, rank, child });

test('the version a monster came in is compared, never read from its ID', async () => {
  const { buildMonsterList } = await load();
  const old = { 900: m('Old', 'Elite', [900]), 901: m('Known', 'Elite', [901]) };
  const now = { ...old, 100: m('New boss', 'BigBoss', [100, 10001]), 902: m('Known', 'Elite', [902]), 101: m('Newer', 'Elite', [101]), 5: m('Story', 'Minion', []) };
  const list = buildMonsterList({
    versions: [['4.7.55', old], ['4.8', { ...old, 100: now[100] }], ['4.8.51', now]], details: {}, nameOf,
    previous: [{ ids: [901], since: '3.0.0' }]
  });
  assert.deepEqual(list.map((entry) => [entry.name.en, entry.since]), [['Newer', '4.8.51'], ['Story', '4.8.51'], ['New boss', '4.8.0'], ['Known', '3.0.0'], ['Old', '']]);
  assert.deepEqual(list[2].ids, [100, 10001]);
  assert.deepEqual(list.map((entry) => Boolean(entry.story)), [false, true, false, false, false]);
});

test('an empty RobinSR save gets the newest boss that is already live, in its own room', async () => {
  const { newestBossRoom } = await load();
  const list = [{ since: '4.8.51', rank: 4, ids: [1] }, { since: '4.8.0', rank: 2, ids: [2] }, { since: '4.7.0', rank: 3, ids: [3, 30] }];
  const room = (stageId, waves) => ({ stageId, level: 95, waves });
  const catalog = { modes: { moc: { groups: [{ levels: [{ sides: [room(11, [[1]]), room(12, [[2], [30, 0]])] }] }] } } };
  const live = { 2: { child: [2] }, 3: { child: [3, 30] } };
  assert.deepEqual(newestBossRoom(list, catalog, live), { stage_id: 12, level: 95, waves: [[2], [30]], boss: 30 });
  assert.equal(newestBossRoom(list, catalog, {}), null);
});

test('every way to leave the enemies empty is filled on RobinSR and only there', async () => {
  const { buildRobinPayload } = await import('../js/robin.js');
  const { buildSyncPayload } = await import('../js/firefly.js');
  const { bossRoom, monsters } = require('../assets/data/monsters.json');
  assert.ok(monsters.some((entry) => entry.rank >= 3 && entry.ids.includes(bossRoom.boss)));
  for (const waves of [undefined, null, [], [[]], [[], []], [[{ monster_id: 0, level: 95 }]], [[{ monster_id: '' }], []]]) {
    const save = { avatars: {}, battle_config: { battle_type: 'MOC', stage_id: 0, monsters: waves } };
    const config = buildRobinPayload(save, { bossRoom }).battle_config;
    assert.equal(config.stage_id, bossRoom.stage_id);
    assert.deepEqual(config.monsters, bossRoom.waves.map((wave) => wave.map((monster_id) => ({ level: bossRoom.level, monster_id }))));
    assert.equal(buildSyncPayload(save).battle_config.monsters.length, 0);
    assert.ok(buildRobinPayload(save).battle_config.monsters.length);
  }
  assert.equal(buildRobinPayload({ avatars: {} }, { bossRoom }).battle_config.stage_id, bossRoom.stage_id);
  // One empty wave among others is left out; the rest of the battle stays.
  const mixed = buildRobinPayload({ battle_config: { stage_id: 5, monsters: [[], [{ monster_id: 7, level: 80 }]] } }, { bossRoom }).battle_config;
  assert.deepEqual([mixed.stage_id, mixed.monsters], [5, [[{ level: 80, monster_id: 7 }]]]);
});

test('monsters that hang the game cannot be picked', async () => {
  const { hangsGame, withAllMonsters } = await import('../js/monster-list.js');
  const list = require('../assets/data/monsters.json');
  // A server's own catalog can name monsters no battle can start.
  const server = { monster_ids: [4014024, 7001010, 1002030], monsters: { 4014024: { names: { en: 'Broken' } } } };
  const all = withAllMonsters(server, list);
  assert.deepEqual([4014024, 6042010, 7001010, 7002020, 4034020, 1002030, 4034015].map((id) => hangsGame(all, id)), [true, true, true, true, true, false, false]);
  assert.equal(all.monsters[4014024].names.en, 'Broken');
  assert.equal(hangsGame(withAllMonsters(server, list, { story: true }), 4034020), false);
  assert.equal(hangsGame(withAllMonsters(server, {}), 4014024), false);
});
