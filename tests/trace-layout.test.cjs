const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('every point a character has is on the wheel of their Path', async () => {
  const { TRACE_LAYOUT } = await import('../js/trace-layout.js');
  const avatars = require('../assets/data/avatars.json');
  const base = ['001', '002', '003', '004', '007', '101', '102', '103', ...Array.from({ length: 10 }, (_, index) => String(201 + index))];
  for (const [id, { path: name, points }] of Object.entries(avatars)) {
    assert.ok(fs.existsSync(path.join(__dirname, '../assets/skilltree', `${name}.webp`)), name);
    // Aha's 601 is a button beside the wheel.
    for (const suffix of [...base, ...Object.keys(points || {})].filter((entry) => entry !== '601')) {
      const [left, top] = TRACE_LAYOUT[name][suffix] || [];
      assert.ok(left > 0 && left < 100 && top > 0 && top < 100, `${id} ${suffix}`);
    }
  }
});
