const test = require('node:test');
const assert = require('node:assert/strict');

test('rooms the game fills with its own monsters are told apart', async () => {
  const { bringsOwnMonsters, listStages } = await import('../js/stage-picker.js');
  const { challengeCatalogFromEndgame } = await import('../js/endgame.js');
  const stages = listStages(challengeCatalogFromEndgame(require('../assets/firefly-endgame.json')));
  const own = (id) => bringsOwnMonsters(stages.find(({ stageId }) => stageId === id));
  // 30511022 (Anomaly Arbitration) once brought Asat Pramad instead of the chosen monster.
  assert.equal(own(30511022), true);
  assert.equal(own(30129121), false);
  assert.equal(bringsOwnMonsters(undefined), false);
  assert.ok(stages.filter((stage) => !bringsOwnMonsters(stage)).length > 1000);
});

test('the story stage of a monster is found by its number where that monster can be fought', async () => {
  const { filterStages, listStages } = await import('../js/stage-picker.js');
  const { withAllMonsters } = await import('../js/monster-list.js');
  const { challengeCatalogFromEndgame } = await import('../js/endgame.js');
  const web = challengeCatalogFromEndgame(require('../assets/firefly-endgame.json'));
  const list = require('../assets/data/monsters.json');
  const found = (options, query) => filterStages(listStages(withAllMonsters(web, list, options)), query).map(({ stageId }) => stageId);
  assert.deepEqual(found({ story: true }, '204810706'), [204810706]);
  assert.deepEqual(found({ story: true }, 'vessel of the destruction'), [204810706]);
  assert.deepEqual(found({}, '204810706'), []);
});
