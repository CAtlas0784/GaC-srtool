const test = require('node:test');
const assert = require('node:assert/strict');

test('a server without modes keeps the old page', async () => {
  const { readVoracity } = await import('../js/voracity.js');
  assert.equal(readVoracity({ level: 2, levels: [] }), null);
  assert.deepEqual(readVoracity({ mode: '', level: null, voracity_level: 0 }), { mode: '', voracity: 0, help: 0 });
});

test('each mode sends only what it uses', async () => {
  const { readVoracity, sameVoracity, voracityRequest } = await import('../js/voracity.js');
  const saved = readVoracity({ mode: 'custom', voracity_level: 4, level: 3 });
  assert.deepEqual(voracityRequest(saved), { mode: 'custom', voracity_level: 4, level: 3 });
  assert.deepEqual(voracityRequest({ ...saved, mode: 'game' }), { mode: 'game' });
  assert.equal(voracityRequest({ ...saved, mode: '' }), null);
  assert.equal(sameVoracity({ ...saved, mode: 'game' }, { mode: 'game', voracity: 0, help: 0 }), true);
  assert.equal(sameVoracity(saved, { ...saved, help: 0 }), false);
});
