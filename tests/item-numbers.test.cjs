const test = require('node:test');
const assert = require('node:assert/strict');

const relic = (internal_uid, equip_avatar = 0) => ({ internal_uid, equip_avatar, relic_id: 61011 });

test('no relic shares a number with a Light Cone, and good numbers stay', async () => {
  const { fixItemNumbers } = await import('../js/item-numbers.js');
  const save = {
    relics: [relic(1, 1001), relic(3), relic(3186, 8011), relic(3197, 8012), relic(3, 1002), relic(0, 1003), relic(undefined, 1004)],
    lightcones: [{ internal_uid: 0, equip_avatar: 1001 }, { internal_uid: 547 }, { internal_uid: 547, equip_avatar: 1002 }]
  };
  assert.equal(fixItemNumbers(save), 6);
  const numbers = save.relics.map((item) => item.internal_uid);
  assert.ok(numbers.every((number) => number >= 1 && number < 3000));
  assert.equal(new Set(numbers).size, numbers.length);
  // The worn relic keeps 3; the loose one with the same number moves.
  assert.deepEqual([numbers[0], numbers[4], save.lightcones[0].internal_uid, save.lightcones[2].internal_uid], [1, 3, 0, 547]);
  assert.equal(new Set(save.lightcones.map((item) => item.internal_uid)).size, 3);
  assert.deepEqual(save.relics[2].equip_avatar, 8011);
  assert.equal(fixItemNumbers(save), 0);
  assert.equal(fixItemNumbers(null), 0);
});

test('worn relics come first when there are more than fit', async () => {
  const { fixItemNumbers } = await import('../js/item-numbers.js');
  const save = { relics: [...Array.from({ length: 3100 }, (_, i) => relic(i + 1)), relic(3150, 8011)], lightcones: [] };
  fixItemNumbers(save);
  assert.ok(save.relics.at(-1).internal_uid < 3000);
  const numbers = save.relics.map((item) => item.internal_uid);
  assert.equal(new Set(numbers).size, numbers.length);
  assert.ok(numbers.every((number) => number < 3000 || number >= 1000000));
});
