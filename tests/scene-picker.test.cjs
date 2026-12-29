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

test('GaCy GO is offered the backgrounds its own table lists', async () => {
  const { filterScenes, isGacScene } = await import('../js/scene-picker.js');
  const offered = filterScenes().filter(({ id }) => isGacScene(id));
  assert.equal(offered.length, 48);
  assert.ok(isGacScene('1002') && !isGacScene(1000001) && !isGacScene(undefined));
});

test('a GaCy GO background stays out of the saves of other servers', async () => {
  const { buildRobinPayload } = await import('../js/robin.js');
  const { buildSyncPayload } = await import('../js/firefly.js');
  const save = { battle_config: { battle_scene_id: 1040201, stage_id: 5, monsters: [[{ monster_id: 7, level: 80 }]] } };
  for (const build of [buildRobinPayload, buildSyncPayload]) assert.equal('battle_scene_id' in build(save).battle_config, false);
});

test('the background of the Khaslana fight is told apart from the others of its map', async () => {
  const { filterScenes, sceneById, sceneName } = await import('../js/scene-picker.js');
  for (const query of ['khaslana', '204810706', '4034020']) assert.deepEqual(filterScenes(query).map(({ id }) => id), [2048103], query);
  assert.match(sceneName(sceneById(2048103), 'en', (key, vars) => (vars ? `${vars.name} fight` : key)), /Khaslana fight$/);
});
