const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

test('technique buffs follow the character ID, with the known exceptions', async () => {
  const { techniqueBuffIds, techniquesFor } = await import(pathToFileURL(path.join(__dirname, '../js/techniques.js')).href);
  assert.deepStrictEqual(techniqueBuffIds(1601), [160101]);
  assert.deepStrictEqual(techniqueBuffIds(8012), [801101]);
  assert.deepStrictEqual(techniqueBuffIds(1310), [131001, 131002]);
  assert.deepStrictEqual(techniqueBuffIds(1602), []);
  assert.deepStrictEqual(techniquesFor({ techniques: [] }, 1001, true), [100101]);
  assert.deepStrictEqual(techniquesFor({ techniques: [7] }, 1001, true), [7]);
  assert.deepStrictEqual(techniquesFor({ techniques: [7] }, 1001, false), []);
});
