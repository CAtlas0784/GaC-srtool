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
  const { packOdyssey, withOdyssey } = await load();
  const { buildRobinPayload } = await import('../js/robin.js');
  const odyssey = packOdyssey(group, team);
  const avatar = (id) => ({ avatar_id: id, level: 80, promotion: 6, techniques: [id * 100 + 1], data: { rank: 0, skills: {} } });
  const save = (stage) => ({
    avatars: { 1602: avatar(1602), 1510: avatar(1510), 1005: avatar(1005) }, lightcones: [], relics: [],
    battle_config: { battle_type: 'DEFAULT', stage_id: stage, cycle_count: 5, monsters: [[{ monster_id: 1002020, level: 60 }]], blessings: [{ id: 3035017, level: 1 }, { id: 3035132, level: 1 }] }
  });
  const room = save(group.levels[0].sides[0].stageId);
  const before = JSON.stringify(room);
  const sent = buildRobinPayload(withOdyssey(room, odyssey));
  assert.deepEqual(sent.avatars[1510].techniques, [151001, 3035132, 3035120]);
  assert.deepEqual(sent.avatars[1602].techniques, [160201, 3035145]);
  assert.deepEqual(sent.avatars[1005].techniques, [100501]);
  assert.deepEqual(sent.battle_config.blessings.map((buff) => buff.id), [3035017]);
  assert.equal(JSON.stringify(room), before);
  // The game limits the cycles of these stages itself; other rooms keep theirs.
  assert.equal(sent.battle_config.cycle_count, 0);
  assert.equal(buildRobinPayload(save(30129121)).battle_config.cycle_count, 5);
  assert.deepEqual(buildRobinPayload(withOdyssey(save(30129121), odyssey)).avatars[1510].techniques, [151001]);
});

test('a stage has as many levels as the run could have given', async () => {
  const { enhancementLimit } = await load();
  const limit = (floor) => enhancementLimit(group, group.levels.find((level) => level.floor === floor));
  const last = group.levels.filter((level) => level.floor > 400);
  assert.equal(limit(101), 3);
  assert.equal(limit(103), 5);
  assert.equal(limit(last.at(-1).floor), 3 + last.filter((level) => !/^Final Trial/.test(level.name.en)).length);
});

test('characters a server overrides are left alone, and what comes back is clean', async () => {
  const { GAC_FIXED, packOdyssey, withOdyssey, withoutOdyssey } = await load();
  const save = { avatars: { 1602: { techniques: [160201] }, 1510: { techniques: [] } }, battle_config: { stage_id: group.levels[0].sides[0].stageId, blessings: [] } };
  const sent = withOdyssey(save, packOdyssey(group, team), GAC_FIXED);
  assert.deepEqual(sent.avatars[1602].techniques, [160201, 3035145]);
  assert.deepEqual(sent.avatars[1510].techniques, []);
  assert.deepEqual(withoutOdyssey(sent), { ...sent, avatars: save.avatars });
});

test('an enhancement does not count as a technique that needs an opener', async () => {
  const { withOpener } = await import('../js/techniques.js');
  const avatars = { 1602: { techniques: [3035145] }, 1005: { techniques: [] } };
  assert.equal(withOpener(avatars, 1005), avatars);
});
