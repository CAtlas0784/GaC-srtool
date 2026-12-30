const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = (file) => import(pathToFileURL(path.join(__dirname, '../js', file)).href);
const avatars = JSON.parse(fs.readFileSync(path.join(__dirname, '../assets/data/avatars.json'), 'utf8'));
const pathOf = (id) => avatars[id]?.path;
const keys = (found) => found.filter(({ error }) => error).map(({ key }) => key);

// "half of this character don't have technique or correct amount of energy and
// some of build character are gone": a file made by an older version.
function brokenSave() {
  const ids = Object.keys(avatars).slice(0, 60);
  return {
    avatars: Object.fromEntries(ids.map((id) => [id, { avatar_id: Number(id), level: 80, promotion: 6, techniques: [], sp_value: 70, sp_max: 140, data: { rank: 0 } }])),
    lightcones: ids.map((id, index) => ({ internal_uid: index + 1, item_id: 23007, equip_avatar: Number(id), level: 80, promotion: 6, rank: 1 })),
    relics: ids.flatMap((id, index) => [1, 2, 3, 4, 5, 6].map((slot) => ({
      internal_uid: index * 6 + slot, relic_id: 60000 + (slot > 4 ? 312 : 117) * 10 + slot, equip_avatar: Number(id), level: 15, main_affix_id: 1, sub_affixes: []
    })))
  };
}

test('the check finds what players reported', async () => {
  const { checkSave } = await load('export-save.js');
  const save = brokenSave();
  save.relics = save.relics.slice(12);
  const found = checkSave(save, { avatars, source: brokenSave() });
  assert.ok(['missing', 'energy', 'lostGear'].every((key) => keys(found).includes(key)), keys(found).join());
  assert.equal(found.find(({ key }) => key === 'lostGear').ids.length, 2);
  assert.ok(found.find(({ key }) => key === 'technique').ids.length > 30);
});

test('a file from the site has every character, real energy and all its gear', async () => {
  const { checkSave, exportSave } = await load('export-save.js');
  const source = brokenSave();
  const { freesr } = exportSave(source, { avatars, pathOf });
  assert.deepEqual(keys(checkSave(freesr, { avatars, source })), []);
  assert.equal(Object.keys(freesr.avatars).length, Object.keys(avatars).length);
  // A new character comes with its technique.
  const { techniqueBuffIds } = await load('techniques.js');
  for (const id of Object.keys(avatars).slice(60)) assert.deepEqual(freesr.avatars[id].techniques, techniqueBuffIds(id), id);
});

test('a file for an older game has nothing that game lacks', async () => {
  const { checkSave, exportSave } = await load('export-save.js');
  const source = brokenSave();
  const [newest, other] = Object.keys(source.avatars);
  source.relics.push({ internal_uid: 9999, relic_id: 61361, equip_avatar: 0 });
  source.battle_config = { custom_battle_lineup: { 0: Number(newest), 1: Number(other) } };
  const target = { version: 'old', avatars: Object.keys(avatars).map(Number).filter((id) => id !== Number(newest)), lightcones: [23007], relicSets: [117, 312] };
  assert.ok(keys(checkSave(source, { avatars, target })).includes('unknownSets'));
  const { freesr } = exportSave(source, { avatars, pathOf, target });
  assert.deepEqual(keys(checkSave(freesr, { avatars, target, source })), []);
  assert.equal(freesr.avatars[newest], undefined);
  assert.ok(!freesr.relics.some((relic) => relic.equip_avatar === Number(newest) || relic.relic_id === 61361));
  assert.deepEqual(freesr.battle_config.custom_battle_lineup, { 0: 0, 1: Number(other) });
  assert.ok(source.avatars[newest], 'the save itself is not changed');
});

test('gear with the same number or on nobody is reported', async () => {
  const { checkSave } = await load('export-save.js');
  const found = keys(checkSave({ avatars: {}, lightcones: [{ internal_uid: 1, equip_avatar: 5 }, { internal_uid: 1, equip_avatar: 0 }], relics: [] }, { avatars: {} }));
  assert.deepEqual(found, ['strayGear', 'sameUid']);
});
