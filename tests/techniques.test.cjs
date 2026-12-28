const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = () => import(pathToFileURL(path.join(__dirname, '../js/techniques.js')).href);

test('technique buffs come from the game table', async () => {
  const { isConditionalTechnique, techniqueBuffIds, techniquesFor } = await load();
  assert.deepStrictEqual(techniqueBuffIds(1308), [130803]);
  assert.deepStrictEqual(techniqueBuffIds(1407), [140701, 140703]);
  // Simulated Universe effects and all but one of the one-of-these results stay out.
  assert.deepStrictEqual([1303, 1304, 1401, 8009].map(techniqueBuffIds), [[130301], [130403], [140101], [800901]]);
  assert.deepStrictEqual(techniqueBuffIds(1601), [160101]);
  assert.deepStrictEqual(techniqueBuffIds(1602), [160201]);
  assert.deepStrictEqual(techniqueBuffIds(1312), [131201]);
  assert.deepStrictEqual(techniqueBuffIds(8008), [800701]);
  assert.deepStrictEqual(techniqueBuffIds(1202), []);
  assert.deepStrictEqual(techniqueBuffIds(1408), [140801]);
  assert.strictEqual(isConditionalTechnique(1408), true);
  assert.strictEqual(isConditionalTechnique('1308'), false);
  assert.deepStrictEqual(techniqueBuffIds(99999), []);
  assert.deepStrictEqual(techniquesFor({ techniques: [130801] }, 1308, true), [130803]);
  assert.deepStrictEqual(techniquesFor({ techniques: [7] }, 99999, true), [7]);
  assert.deepStrictEqual(techniquesFor({ techniques: [130803] }, 1308, false), []);
});

test('guessed IDs are repaired and other lists are left alone', async () => {
  const { repairTechniques } = await load();
  const save = { avatars: { 1308: { techniques: [130801] }, 1003: { techniques: [100301] }, 1202: { techniques: [120201] }, 1310: { techniques: [131002, 131001] }, 1001: { techniques: [] }, 1408: { techniques: [140801] } } };
  const { avatars } = repairTechniques(save);
  assert.deepStrictEqual(avatars[1308].techniques, [130803]);
  assert.deepStrictEqual(avatars[1003].techniques, [100301]);
  assert.deepStrictEqual(avatars[1202].techniques, []);
  assert.deepStrictEqual(avatars[1408].techniques, [140801]);
  assert.deepStrictEqual(avatars[1310].techniques, [131002, 131001]);
  assert.deepStrictEqual(save.avatars[1308].techniques, [130801]);
});

test('lists the site saved before 1.6.21 are repaired', async () => {
  const { repairTechniques } = await load();
  const { avatars } = repairTechniques({ avatars: { 1401: { techniques: [140102, 140101] }, 1304: { techniques: [130401, 130402, 130403] }, 1407: { techniques: [140703] }, 1506: { techniques: [] } } });
  assert.deepStrictEqual(Object.values(avatars).map((avatar) => avatar.techniques), [[130403], [140101], [140701, 140703], []]);
});

// Save Character once threw on a variable that had been removed.
test('saving a character refers to no removed technique variable', () => {
  const source = require('node:fs').readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
  assert.doesNotMatch(source, /\btechVal\b/);
});
