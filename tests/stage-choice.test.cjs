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
