const test = require('node:test');
const assert = require('node:assert/strict');

const load = () => import('../js/profiles.js');
const save = () => ({
  avatars: { 1: { avatar_id: 1, level: 80, promotion: 6, data: { rank: 0 } }, 2: { avatar_id: 2, level: 50, promotion: 3, data: { rank: 4 } } },
  lightcones: [{ item_id: 23, rank: 1, internal_uid: 5, equip_avatar: 1 }, { item_id: 24, rank: 2, internal_uid: 6, equip_avatar: 2 }],
  relics: [{ relic_id: 61011, internal_uid: 9, equip_avatar: 1 }, { relic_id: 61012, internal_uid: 3, equip_avatar: 2 }, { relic_id: 61013, internal_uid: 4, equip_avatar: 0 }]
});

test('switching profiles keeps each build as it was left', async () => {
  const { addProfile, chooseProfile, profilesOf, readBuild, removeProfile, writeBuild } = await load();
  const freesr = save();
  let entry = profilesOf({}, 1, 'First');
  entry = addProfile(entry, readBuild(freesr, 1), 'Second');
  assert.deepEqual([entry.active, entry.list.map(({ name }) => name)], [1, ['First', 'Second']]);
  // The second one is changed in the save, then the first is chosen again.
  freesr.avatars[1].data.rank = 6;
  freesr.relics[0].relic_id = 61021;
  let chosen = chooseProfile(entry, readBuild(freesr, 1), 0);
  writeBuild(freesr, 1, chosen.build);
  assert.equal(freesr.avatars[1].data.rank, 0);
  assert.deepEqual(freesr.relics.filter((relic) => relic.equip_avatar === 1).map((relic) => relic.relic_id), [61011]);
  chosen = chooseProfile(chosen.entry, readBuild(freesr, 1), 1);
  writeBuild(freesr, 1, chosen.build);
  assert.equal(freesr.avatars[1].data.rank, 6);
  // What others wear, and what nobody wears, is left alone; IDs stay unique.
  assert.equal(freesr.relics.length, 3);
  assert.equal(new Set(freesr.relics.map((relic) => relic.internal_uid)).size, 3);
  assert.equal(freesr.lightcones.find((cone) => cone.equip_avatar === 2).item_id, 24);
  const removed = removeProfile(chosen.entry);
  assert.deepEqual([removed.entry.active, removed.entry.list.length, removed.build.avatar.data.rank], [0, 1, 0]);
});

test('a copied build brings gear and level, and the Light Cone only on the same Path', async () => {
  const { copyBuild } = await load();
  for (const samePath of [true, false]) {
    const freesr = save();
    copyBuild(freesr, 1, 2, { samePath });
    assert.deepEqual([freesr.avatars[2].level, freesr.avatars[2].data.rank], [80, 4]);
    assert.deepEqual(freesr.relics.filter((relic) => relic.equip_avatar === 2).map((relic) => relic.relic_id), [61011]);
    assert.equal(freesr.lightcones.find((cone) => cone.equip_avatar === 2).item_id, samePath ? 23 : 24);
    assert.equal(freesr.relics.filter((relic) => relic.equip_avatar === 1).length, 1);
  }
});
