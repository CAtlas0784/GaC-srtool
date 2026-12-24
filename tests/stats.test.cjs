const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const data = (name) => JSON.parse(readFileSync(join(__dirname, '../assets/data', name), 'utf8'));
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 0.11, `${actual} is not ${expected}`);

test('every character and Light Cone has its real base stats', () => {
  for (const [id, entry] of Object.entries(data('avatars.json'))) {
    assert.ok(entry.stats?.hp > 0 && entry.stats.spd > 0, `character ${id}`);
    assert.equal(Object.keys(entry.stats.traces).length, 10, `character ${id} traces`);
  }
  for (const [id, entry] of Object.entries(data('lightcones.json'))) assert.equal(entry.stats?.length, 3, `light cone ${id}`);
});

test('relic values match the game at both ends of the scale', async () => {
  const { substatValue, mainStat } = await import('../js/stats.js');
  near(substatValue(8, 1, 0), 2.592);
  near(substatValue(8, 1, 2), 3.24);
  near(substatValue(9, 4, 8), 25.92);
  near(mainStat(1, 1, 15)[1], 705.6);
  near(mainStat(1, 1, 0)[1], 112.9);
  assert.deepEqual(mainStat(5, 7, 15)[0], 'Lightning');
  assert.equal(mainStat(4, 9, 15), null);
});

test('only always-on effects count towards the details page', async () => {
  const { plainBonuses } = await import('../js/stats.js');
  assert.deepEqual(plainBonuses('Increases ATK by 12%.'), [['atk', 12]]);
  assert.deepEqual(plainBonuses("Increases the wearer's DEF by 24% and Effect Hit Rate by 24%. When the wearer attacks, SPD increases by 5%."), [['def', 24], ['ehr', 24]]);
  assert.deepEqual(plainBonuses("Increases the wearer's Energy Regeneration Rate by 10% and regenerates 1 Skill Point when the wearer uses their Ultimate."), [['energy', 10]]);
  assert.deepEqual(plainBonuses("Increases the wearer's base SPD by 12. When dealing DMG, ignores DEF."), [['spdBase', 12]]);
  assert.deepEqual(plainBonuses("Decreases the wearer's SPD by 8%. Before entering battle, more."), [['spd', -8]]);
  assert.deepEqual(plainBonuses("When the wearer uses their Skill, increases the wearer's ATK by 20%."), []);
  assert.deepEqual(plainBonuses("Increases the wearer's CRIT DMG dealt to enemy targets by 28%."), []);
});

test('a level 80 panel adds up base, Traces, Light Cone, relics and effects', async () => {
  const { panelStats } = await import('../js/stats.js');
  const s = panelStats({
    character: { hp: 1000, atk: 600, def: 400, spd: 100, energy: 120, traces: { 201: ['CriticalChanceBase', 0.027], 204: ['SpeedDelta', 2], 209: ['AttackAddedRatio', 0.1] } },
    element: 'Fire', cone: [1000, 400, 400], effects: ['Increases Fire DMG by 10%.', 'Increases SPD by 6%.'],
    relics: [{ relic_id: 61011, main_affix_id: 1, level: 15, sub_affixes: [{ sub_affix_id: 8, count: 2, step: 0 }] }, { relic_id: 61014, main_affix_id: 4, level: 15 }]
  });
  assert.equal(s.hp.total, 2705);
  assert.equal(s.atk.total, 1100);
  near(s.spd.total, 133);
  near(s.critRate, 5 + 2.7 + 5.184);
  assert.equal(s.elementDmg, 10);
  assert.equal(s.res, 0);
  const locked = panelStats({ character: { hp: 1, atk: 1, def: 1, spd: 100, traces: { 201: ['CriticalChanceBase', 0.027] } }, element: 'Fire', skills: { 1001001: 6 } });
  assert.equal(locked.critRate, 5);
});
