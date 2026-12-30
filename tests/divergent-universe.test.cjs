const test = require('node:test');
const assert = require('node:assert/strict');
const data = require('../assets/divergent-universe.json');
const load = () => import('../js/divergent-universe.js');

test('the lists are whole and every ID is there once', async () => {
  const { DU_KINDS, DU_USABLE, battleId } = await load();
  assert.deepEqual(DU_KINDS.map((kind) => data[kind].length), [144, 104, 245, 337, 13]);
  for (const kind of DU_KINDS) assert.equal(new Set(data[kind].map(({ id }) => id)).size, data[kind].length, kind);
  // Blessings and the buffs of Equations share one field in a battle.
  const ids = DU_USABLE.flatMap((kind) => data[kind].map((entry) => battleId(kind, entry)));
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every((id) => Number.isInteger(id) && id > 0));
  assert.ok(data.blessings.every(({ text }) => text.length === 2 && text.every(Boolean)));
});

test('an Equation goes to the battle as its buff, not as its own ID', async () => {
  const { battleId, describeBlessing } = await load();
  const equation = data.equations.find(({ id }) => id === 3105001);
  assert.equal(battleId('equations', equation), 617120);
  assert.equal(describeBlessing(data, 617120).entry.name, equation.name);
  assert.equal(describeBlessing(data, 3105001), null);
});

test('search finds a name, an ID and a Path', async () => {
  const { findEntries } = await load();
  assert.deepEqual(findEntries(data, 'blessings', 'infallible inst').map(({ id }) => id), [617130]);
  assert.deepEqual(findEntries(data, 'equations', '617120').map(({ id }) => id), [3105001]);
  assert.equal(findEntries(data, 'blessings', '', 'Elation').length, 18);
  assert.ok(findEntries(data, 'equations', '', 'Elation').every(({ needs }) => needs.some(({ path }) => path === 'Elation')));
});

test('choosing keeps blessings of other modes and their values', async () => {
  const { withBlessing } = await load();
  const saved = [{ id: 3033100, level: 1, dynamic_values: [{ key: 'A', value: 1 }] }];
  const added = withBlessing(saved, 617130, 2);
  assert.deepEqual(added, [...saved, { id: 617130, level: 2 }]);
  assert.deepEqual(withBlessing(added, 617130, 1)[1], { id: 617130, level: 1 });
  assert.deepEqual(withBlessing(added, 617130, 0), saved);
  assert.deepEqual(withBlessing(saved, 5, 0), saved);
});
