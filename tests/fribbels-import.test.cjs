const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = (file) => import(pathToFileURL(path.join(__dirname, '../js', file)).href);
const data = (file) => { const json = require(`../assets/data/${file}.json`); return json; };
const catalogs = { avatars: data('avatars'), lightcones: data('lightcones'), relicSets: data('relic-sets') };

const relic = (over = {}) => ({
  id: 'r1', part: 'Body', set: 'Hunter of Glacial Forest', enhance: 15, grade: 5,
  main: { stat: 'CRIT DMG', value: 64.8 },
  substats: [{ stat: 'CRIT Rate', value: 11.016 }, { stat: 'SPD', value: 4.6 }],
  ...over
});
const character = (over = {}) => ({
  id: '1212b1', equipped: { Body: 'r1' },
  form: { characterLevel: 80, characterEidolon: 1, lightCone: '23014', lightConeLevel: 80, lightConeSuperimposition: 2 },
  ...over
});

test('every possible substat value converts back to the same value', async () => {
  const { rollsForValue } = await load('fribbels-import.js');
  const { substatValue } = await load('stats.js');
  for (let id = 1; id <= 12; id += 1) {
    for (let count = 1; count <= 6; count += 1) {
      for (let step = 0; step <= 2 * count; step += 1) {
        const value = substatValue(id, count, step);
        const rolls = rollsForValue(id, value);
        assert.ok(rolls.exact);
        assert.ok(Math.abs(substatValue(id, rolls.count, rolls.step) - value) < 0.01, `${id}/${count}/${step}`);
      }
    }
  }
});

test('a worn build becomes a character, a light cone and relics', async () => {
  const { fribbelsToFreeSR } = await load('fribbels-import.js');
  const base = { avatars: {}, lightcones: [{ internal_uid: 4 }], relics: [{ internal_uid: 9 }] };
  const { freesr, report } = fribbelsToFreeSR({ relics: [relic()], characters: [character()] }, { base, ...catalogs });
  assert.equal(freesr.avatars[1212].data.rank, 1);
  assert.equal(freesr.avatars[1212].enhanced_id, 1);
  assert.deepEqual(freesr.lightcones, [{ level: 80, item_id: 23014, equip_avatar: 1212, rank: 2, promotion: 6, internal_uid: 5 }]);
  assert.deepEqual(freesr.relics, [{
    level: 15, relic_id: 61043, relic_set_id: 104, main_affix_id: 5,
    sub_affixes: [{ sub_affix_id: 8, count: 4, step: 2 }, { sub_affix_id: 7, count: 2, step: 2 }],
    internal_uid: 10, equip_avatar: 1212
  }]);
  assert.deepEqual(Object.values(report), [0, 0, 0, 0, 0]);
});

test('trace levels of a saved character are kept and the save is not changed', async () => {
  const { fribbelsToFreeSR } = await load('fribbels-import.js');
  const base = { avatars: { 1308: { avatar_id: 1308, techniques: [130803], data: { rank: 0, skills: { 1308001: 3 } } } } };
  const before = JSON.stringify(base);
  const { freesr } = fribbelsToFreeSR({ relics: [relic()], characters: [character({ id: '1308' })] }, { base, ...catalogs });
  assert.deepEqual(freesr.avatars[1308].data.skills, { 1308001: 3 });
  assert.deepEqual(freesr.avatars[1308].techniques, [130803]);
  assert.equal(JSON.stringify(base), before);
});

test('what cannot be imported is counted, not guessed', async () => {
  const { fribbelsToFreeSR } = await load('fribbels-import.js');
  const relics = [relic(), relic({ id: 'r2', part: 'Feet', set: 'No Such Set', main: { stat: 'SPD' } }),
    relic({ id: 'r3', part: 'Head', main: { stat: 'HP' }, substats: [{ stat: 'CRIT DMG', value: 99 }] })];
  const { freesr, report } = fribbelsToFreeSR({
    relics,
    characters: [character({ equipped: { Body: 'r1', Feet: 'r2', Head: 'r3' }, form: { lightCone: '99999' } }),
      character({ id: '9999' }), character({ id: '1308', equipped: {} })]
  }, catalogs);
  assert.deepEqual(Object.keys(freesr.avatars), ['1212']);
  assert.equal(freesr.relics.length, 2);
  assert.deepEqual(report, { unequipped: 1, unknownAvatars: 1, unknownCones: 1, badRelics: 1, adjusted: 1 });
  assert.throws(() => fribbelsToFreeSR({ avatars: {} }, catalogs), /FRIBBELS_INVALID/);
  assert.throws(() => fribbelsToFreeSR({ relics: [], characters: [character()] }, catalogs), /FRIBBELS_NO_BUILDS/);
});
