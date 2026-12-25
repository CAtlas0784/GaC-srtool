const test = require('node:test');
const assert = require('node:assert/strict');

const load = () => import('../js/odyssey.js');
const [group] = require('../assets/firefly-endgame.json').modes.horiz.groups;
const team = [{ id: 1602, role: 'Assist', level: 2 }, { id: 1510, role: 'DPS', level: 4 }];

test('own effects stay with their character, team effects reach everyone', async () => {
  const { effectsOn } = await load();
  const texts = (id) => effectsOn(group, team, id).map(({ from, tier }) => [from, tier.desc.en]);
  assert.deepEqual(texts(1602), [[1602, "All allies' Independent DMG increases by 25%."]]);
  assert.deepEqual(texts(1510), [
    [1602, "All allies' Independent DMG increases by 25%."],
    [1510, 'Independent DMG increases by 107%.'],
    [1510, 'Independent DMG increases by 25%.']
  ]);
});

test('RobinSR gets the enhancements on the characters, only in an Odyssey room', async () => {
  const { packOdyssey } = await load();
  const { buildRobinPayload } = await import('../js/robin.js');
  const odyssey = packOdyssey(group, team);
  const avatar = (id) => ({ avatar_id: id, level: 80, promotion: 6, techniques: [id * 100 + 1], data: { rank: 0, skills: {} } });
  const save = (stage) => ({
    avatars: { 1602: avatar(1602), 1510: avatar(1510), 1005: avatar(1005) }, lightcones: [], relics: [],
    battle_config: { battle_type: 'DEFAULT', stage_id: stage, cycle_count: 5, monsters: [[{ monster_id: 1002020, level: 60 }]], blessings: [{ id: 3035017, level: 1 }, { id: 3035132, level: 1 }] }
  });
  const room = save(group.levels[0].sides[0].stageId);
  const before = JSON.stringify(room);
  const sent = buildRobinPayload(room, { odyssey });
  assert.deepEqual(sent.avatars[1510].techniques, [151001, 3035132, 3035120]);
  assert.deepEqual(sent.avatars[1602].techniques, [160201, 3035145]);
  assert.deepEqual(sent.avatars[1005].techniques, [100501]);
  assert.deepEqual(sent.battle_config.blessings.map((buff) => buff.id), [3035017]);
  assert.equal(JSON.stringify(room), before);
  assert.deepEqual(buildRobinPayload(save(30129121), { odyssey }).avatars[1510].techniques, [151001]);
});
