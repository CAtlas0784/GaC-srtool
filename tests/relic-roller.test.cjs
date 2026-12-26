const test = require('node:test');
const assert = require('node:assert/strict');

// Small seeded generator, so a failure can be repeated.
const seeded = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
};

test('every rolled piece is one the game could drop', async () => {
  const { farmSubstats } = await import('../js/relic-roller.js');
  const random = seeded(1);
  for (let i = 0; i < 2000; i += 1) {
    const subs = farmSubstats([8, 9, 7, 5], 8, random);
    assert.equal(new Set(subs.map((sub) => sub.sub_affix_id)).size, 4);
    assert.ok(subs.every((sub) => sub.sub_affix_id !== 8 && sub.sub_affix_id >= 1 && sub.sub_affix_id <= 12));
    const rolls = subs.reduce((sum, sub) => sum + sub.count, 0);
    assert.ok(rolls === 8 || rolls === 9, `rolls ${rolls}`);
    assert.ok(subs.every((sub) => sub.cnt === sub.count && sub.step >= 0 && sub.step <= sub.count * 2 && sub.count <= 6));
  }
});

test('a full set lands like a normal account: some wanted rolls, never all', async () => {
  const { farmSubstats } = await import('../js/relic-roller.js');
  const random = seeded(2);
  const wanted = [8, 9, 7, 5];
  let good = 0;
  let all = 0;
  for (let i = 0; i < 6000; i += 1) {
    for (const sub of farmSubstats(wanted, null, random)) {
      all += sub.count;
      if (wanted.includes(sub.sub_affix_id)) good += sub.count;
    }
  }
  assert.ok(good / all > 0.4 && good / all < 0.6, `share ${good / all}`);
});

test('changing the number of rolls keeps a value the game can give', async () => {
  const { setRolls } = await import('../js/relic-roller.js');
  const random = seeded(3);
  const added = new Set();
  for (let i = 0; i < 200; i += 1) {
    const sub = { count: 2, step: 4 };
    setRolls(sub, 3, random);
    assert.equal(sub.count, 3);
    added.add(sub.step - 4);
    setRolls(sub, 1, random);
    assert.ok(sub.count === 1 && sub.step >= 0 && sub.step <= 2);
  }
  assert.deepEqual([...added].sort(), [0, 1, 2]);
  const worst = { count: 5, step: 0 };
  setRolls(worst, 2, random);
  assert.equal(worst.step, 0);
});
