const test = require('node:test');
const assert = require('node:assert/strict');

const build = { cavern: 136, planar: 308, body: 4, feet: 4, sphere: 1, rope: 2, substats: [8, 9, 7, 12] };
const relic = (set, slot, main = 1) => ({
  relic_id: 60000 + set * 10 + slot, main_affix_id: main, sub_affixes: [{ sub_affix_id: 9, count: 1 }, { sub_affix_id: 8, count: 4 }]
});
const worn = () => [relic(136, 1), relic(136, 2), relic(136, 3, 4), relic(136, 4, 4), relic(308, 5, 1), relic(308, 6, 2)];

test('a bare character starts from the recommended build and needs all six pieces', async () => {
  const { currentChoice, slotsToReplace } = await import('../js/guide-build.js');
  const choice = currentChoice([], 23070, build);
  assert.deepEqual(choice, { lc: 23070, cavern: [136, 136, 136, 136], planar: 308, body: 4, feet: 4, sphere: 1, rope: 2, sub: 8 });
  assert.deepEqual(slotsToReplace([], choice, choice), [1, 2, 3, 4, 5, 6]);
});

test('only the pieces a pick changes are replaced', async () => {
  const { currentChoice, slotsToReplace } = await import('../js/guide-build.js');
  const relics = worn();
  const before = currentChoice(relics, 1, build);
  const slots = (change) => slotsToReplace(relics, { ...before, ...change }, before);
  assert.deepEqual(slots({}), []);
  assert.deepEqual(slots({ lc: 2 }), []);
  assert.deepEqual(slots({ body: 5 }), [3]);
  assert.deepEqual(slots({ planar: 310 }), [5, 6]);
  assert.deepEqual(slots({ cavern: [136, 136, 114, 114] }), [3, 4]);
  assert.deepEqual(slots({ sub: 9 }), [1, 2, 3, 4, 5, 6]);
});

test('a mixed planar pair is left alone until a planar set is picked', async () => {
  const { currentChoice, slotsToReplace } = await import('../js/guide-build.js');
  const relics = worn();
  relics[5] = relic(310, 6, 2);
  const before = currentChoice(relics, 1, build);
  assert.deepEqual(slotsToReplace(relics, before, before), []);
  assert.deepEqual(slotsToReplace(relics, { ...before, planar: 310 }, before), [5]);
});

test('the leading substat is read from the head, whatever the relic order', async () => {
  const { currentChoice } = await import('../js/guide-build.js');
  const relics = worn();
  relics[2].sub_affixes = [{ sub_affix_id: 7, count: 4 }];
  assert.equal(currentChoice([relics[2], ...relics.slice(0, 2), ...relics.slice(3)], 1, build).sub, 8);
});

test('the picked substat leads the rolls', async () => {
  const { buildFromChoice } = await import('../js/guide-build.js');
  assert.deepEqual(buildFromChoice({ sub: 7 }, build).substats, [7, 8, 9, 12]);
});

test('the build picker offers the recommended build first and nothing twice', async () => {
  const { buildOptions } = await import('../js/guide-build.js');
  const record = { signature: 23007, lightcones: [23007, 23043], ingame: { cavern: [108, 117], planar: [312, 303] } };
  assert.deepEqual(buildOptions({ cavern: 117, planar: 312 }, record, {
    lc: [23043, NaN, 22000], cavern: [undefined, [108, 108, 117, 117], [117, 117, 108, 108], [117, 117, 117, 117]], planar: [308, 312]
  }), { lc: [23007, 23043, 22000], cavern: [117, 108, [108, 108, 117, 117]], planar: [312, 303, 308] });
  assert.deepEqual(buildOptions({ cavern: 120, planar: 314 }), { lc: [], cavern: [120], planar: [314] });
});
