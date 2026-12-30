const test = require('node:test');
const assert = require('node:assert/strict');

const load = () => import('../js/version-diff.js');

test('game text gets its numbers and loses its markup', async () => {
  const { fillText } = await load();
  assert.equal(fillText('Deals <unbreak>#1[i]%</unbreak> DMG\\nfor #2[i] turn(s), +#3[f1]%', [0.5, 2, 0.125]), 'Deals 50% DMG for 2 turn(s), +12.5%');
  assert.equal(fillText('#4[i]', [1]), '?');
});

test('lists and records tell what is new, gone and changed', async () => {
  const { compareLists, compareRecords, readRecord } = await load();
  assert.deepEqual(compareLists({ 1: {}, 2: {} }, { 2: {}, 3: {} }), { added: ['3'], removed: ['1'] });
  const record = (value, more = {}) => readRecord('character', {
    sp_need: 100, stats: { 6: { hp_base: 100, hp_add: 1, attack_base: 1, attack_add: 1, defence_base: 1, defence_add: 1, speed_base: 105 } },
    skills: { 1: { name: 'Cut', type: 'Normal', type_name: 'Basic', desc: 'Deals #1[i]%', level: { 1: { param_list: [0.1] }, 6: { param_list: [value] } } } }, ...more
  });
  assert.deepEqual(compareRecords(record(1), record(1)), []);
  assert.deepEqual(compareRecords(record(1), record(1.1)), [{ name: 'Basic Cut', enhanced: false, before: 'Deals 100%', after: 'Deals 110%' }]);
  assert.deepEqual(compareRecords(record(1), record(1, { ranks: { 1: { name: 'A', desc: 'B' } } })), [{ name: 'E1 A', enhanced: false, before: '', after: 'B' }]);
  const set = (value) => readRecord('relicset', { require_num: { 2: { desc: '+#1[i]%', param_list: [value] } } });
  assert.deepEqual(compareRecords(set(0.08), set(0.1)), [{ name: '×2', enhanced: false, before: '+8%', after: '+10%' }]);
});

test('only the changed words are marked', async () => {
  const { compareWords } = await load();
  assert.deepEqual(compareWords('Deals 50% DMG', 'Deals 60% DMG'), [
    { kind: 'same', text: 'Deals ' }, { kind: 'old', text: '50% ' }, { kind: 'new', text: '60% ' }, { kind: 'same', text: 'DMG' }
  ]);
  assert.equal(compareWords('提高10%', '提高20%').filter(({ kind }) => kind !== 'same').length, 2);
});
