const test = require('node:test');
const assert = require('node:assert/strict');

const data = (file) => require(`../assets/data/${file}.json`);
const catalogs = { avatars: data('avatars'), lightcones: data('lightcones'), relicSets: data('relic-sets') };
// The shape Firefly SrTools tests its importer with.
const reply = () => ({ data: { avatar_list: [{
  id: 1308, level: 80, rank: 3,
  skills: [{ point_id: '1308001', level: 7 }, { point_id: '1308002', level: 8 }, { point_id: '1308101', level: 1 }],
  equip: { id: 23024, level: 80, rank: 2 },
  relics: [{ id: 61173, level: 15, main_property: { property_type: 53, value: '64.8%' },
    properties: [{ property_type: 52, value: '11.0%' }, { property_type: 51, value: '4' }, { property_type: 27, value: '1,000' }] }],
  ornaments: [{ id: 63055, level: 15, main_property: { property_type: 18, value: '38.8%' }, properties: [] },
    { id: 63056, level: 15, main_property: { property_type: 18, value: '1%' }, properties: [] }]
}, { id: 9999, level: 1 }] } });

test('a Battle Chronicle reply becomes a character, a light cone and relics', async () => {
  const { hoyolabToFreeSR } = await import('../js/hoyolab-import.js');
  const base = { avatars: { 1308: { avatar_id: 1308, techniques: [130803], data: { rank: 0, skills: { 1308003: 4 } } } }, lightcones: [{ internal_uid: 4 }], relics: [] };
  const before = JSON.stringify(base);
  const { freesr, report } = hoyolabToFreeSR(reply(), { base, ...catalogs });
  const avatar = freesr.avatars[1308];
  assert.equal(avatar.data.rank, 3);
  // Levels stop at what a save can hold; what the page does not say stays.
  assert.deepEqual(avatar.data.skills, { 1308001: 6, 1308002: 8, 1308003: 4 });
  assert.deepEqual(avatar.techniques, [130803]);
  assert.deepEqual(freesr.lightcones, [{ level: 80, item_id: 23024, equip_avatar: 1308, rank: 2, promotion: 6, internal_uid: 5 }]);
  assert.deepEqual(freesr.relics.map((relic) => [relic.relic_id, relic.relic_set_id, relic.main_affix_id]), [[61173, 117, 5], [63055, 305, 7]]);
  assert.deepEqual(freesr.relics[0].sub_affixes[0], { sub_affix_id: 8, count: 4, step: 2 });
  // The rope cannot have a DMG boost, and 1,000 HP is more than the game gives.
  assert.deepEqual(report, { unknownAvatars: 1, unknownCones: 0, badRelics: 1, adjusted: 1 });
  assert.equal(JSON.stringify(base), before);
});

test('anything else is refused', async () => {
  const { hoyolabToFreeSR } = await import('../js/hoyolab-import.js');
  for (const body of [null, {}, [], { data: { avatar_list: [] } }, { retcode: 10001, data: null }, [{ id: 1308 }]]) {
    assert.throws(() => hoyolabToFreeSR(body, catalogs), /HOYOLAB_INVALID/);
  }
});
