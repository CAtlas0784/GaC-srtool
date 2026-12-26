const test = require('node:test');
const assert = require('node:assert/strict');

test('battle backgrounds are found by map name in both languages, by number and by world', async () => {
  const { filterScenes, sceneById, sceneName } = await import('../js/scene-picker.js');
  const all = filterScenes();
  assert.equal(new Set(all.map(({ id }) => id)).size, all.length);
  // The number is sent as an unsigned 32-bit integer.
  assert.ok(all.every(({ id }) => id > 0 && id <= 0xFFFFFFFF));
  assert.ok(filterScenes('', 'Jarilo-VI').length > 0);
  assert.deepEqual(filterScenes('terra innominata').map(({ id }) => id), [1060101, 2060101, 2060102, 2060201]);
  assert.ok(all.every(({ names }) => names.en && names.th));
  for (const query of ['vortex of genesis', 'วังวนนิรมิต', '1040201']) {
    assert.deepEqual(filterScenes(query).map(({ id }) => id), [1040201]);
  }
  assert.deepEqual(filterScenes('vortex', 'Penacony'), []);
  const names = all.map((scene) => sceneName(scene, 'en', (key) => key));
  assert.equal(new Set(names).size, names.length);
  assert.equal(sceneById('10402'), undefined);
});

test('RobinSR gets the background only when one was chosen', async () => {
  const { buildRobinPayload } = await import('../js/robin.js');
  assert.equal(buildRobinPayload({}, { scene: 1040201 }).battle_config.battle_area_id, 1040201);
  assert.ok(!('battle_area_id' in buildRobinPayload({}).battle_config));
});
