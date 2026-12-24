const test = require('node:test');
const assert = require('node:assert/strict');

const PAGE = `x.resolve(1, () => [{data:{entries:[{id:1001,hash:"2d4f",name:{key:"1",text:"March {7th}",override:null},path_id:6,type_id:4,assets:{a:"1"}},
{id:1601,hash:"92f9",path_id:10,type_id:2}],refs:{types:{"2":{id:2,name:{key:"3",text:"Fire",override:null},icon_path_hash:"77"}},
paths:{"6":{id:6,name:{key:"4",text:"Preservation",override:null}},"10":{id:10,name:{key:"5",text:"{RUBY_B#x}Finality{RUBY_E#}",override:null},
description:{key:"6",text:"a } \\"b\\" \\u003Ccolor>",override:null},small_icon_path_hash:"11",medium_icon_path_hash:"12",big_icon_path_hash:"13"}},
assets:{"11":{id:"11",url:"https://cdn.gachabase.net/hsr/assets/aa.png"},"13":{id:"13",url:"https://cdn.gachabase.net/hsr/assets/cc.png"},"12":{id:"12",url:"https://evil.example/bb.png"}}}}}])`;

test('names and icons of a new path are read from the catalog page', async () => {
  const { parseEnumCatalog } = await import('../scripts/lib/game-enums.mjs');
  const catalog = parseEnumCatalog(PAGE);
  const { path, element } = catalog.characters[1601];
  assert.equal(catalog.path[path].name, 'Finality');
  assert.deepEqual(catalog.path[path].icons, ['https://cdn.gachabase.net/hsr/assets/cc.png', 'https://cdn.gachabase.net/hsr/assets/aa.png']);
  assert.equal(catalog.element[element].name, 'Fire');
  assert.equal(parseEnumCatalog('<html>Failed to fetch character data</html>'), null);
});

test('synced names are used until a translation exists', async () => {
  const { registerSyncedEnums, translatePath } = await import('../js/i18n.js');
  assert.equal(translatePath('BrandNewPath'), 'BrandNewPath');
  registerSyncedEnums({ paths: { BrandNewPath: { names: { en: 'Brand New' } }, Harmony: { names: { en: 'No', th: 'No' } } } });
  assert.equal(translatePath('BrandNewPath'), 'Brand New');
  assert.notEqual(translatePath('Harmony'), 'No');
  registerSyncedEnums({});
});

test('every Trailblazer form maps to its own id', async () => {
  const { trailblazerForms } = await import('../js/avatars-data.js');
  const ids = Object.fromEntries(trailblazerForms().map((form) => [form.key, form.id]));
  assert.equal(ids.MalePhysical, 8001);
  assert.equal(ids.FemaleHarmony, 8006);
  assert.equal(ids.MaleRemembrance, 8007);
  assert.equal(ids.FemaleRemembrance, 8008);
  assert.equal(ids.FemaleElation, 8010);
  const next = trailblazerForms({ 8011: { path: 'Finality' }, 8012: { path: 'Finality' }, 1601: { path: 'Finality' } });
  assert.deepEqual(next.map((form) => [form.key, form.id]), [['MaleFinality', 8011], ['FemaleFinality', 8012]]);
});
