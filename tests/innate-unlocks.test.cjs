const test = require('node:test');
const assert = require('node:assert/strict');

test('an Elation innate trace reaches level 2 with Aha at E2, not with its own Eidolon', async () => {
  const { innateLevel } = await import('../js/innate-unlocks.js');
  const ranks = (map) => (id) => map[id];
  assert.equal(innateLevel('150529', ranks({ 1505: 6, 1511: 0 })).level, 1);
  assert.equal(innateLevel('150529', ranks({ 1505: 0, 1511: 2 })).level, 2);
  assert.equal(innateLevel('150529', ranks({ 1505: 6 })).level, 0);
  assert.deepEqual(innateLevel('150529', ranks({})).top, { avatar: 1511, eidolon: 2 });
  assert.equal(innateLevel('801130', ranks({ 8011: 0 })).max, 1);
  assert.equal(innateLevel('999', ranks({})), null);
});
