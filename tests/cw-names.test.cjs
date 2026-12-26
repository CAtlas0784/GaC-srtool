const test = require('node:test');
const assert = require('node:assert/strict');

test('Currency Wars items have names, the ones new in 4.8.51 included', async () => {
  const { cwItemName } = await import('../js/cw-names.js');
  assert.equal(cwItemName(353607, 'en'), 'Finality Clock');
  assert.equal(cwItemName('3552005022', 'th'), 'Finality: Contra-Break Emblem');
  assert.equal(cwItemName(350101, 'th'), 'ประแจถอดแยก (Disassembly Wrench)');
  assert.equal(cwItemName(350101, 'ja'), 'Disassembly Wrench');
  assert.equal(cwItemName(1, 'en'), '');
});
