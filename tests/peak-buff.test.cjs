const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { describe, fillPeakBuffOptions } = require('../scripts/lib/nanoka-endgame.cjs');
const catalog = require('../assets/firefly-endgame.json');

const load = () => import(pathToFileURL(path.join(__dirname, '../js/endgame.js')).href);

test('the picked boss buff is sent even with the stage buffs off', async () => {
  const { buildFireflyBattleConfig, defaultEndgameSelection, resolveEndgameSelection } = await load();
  const selection = { ...defaultEndgameSelection(catalog, 'peak'), useBuff: false };
  const { stage } = resolveEndgameSelection(catalog, selection);
  const ids = (buffId) => buildFireflyBattleConfig(catalog, { ...selection, buffId }).blessings.map((buff) => buff.id);
  const invasion = stage.invasionBuffId ? [stage.invasionBuffId] : [];

  assert.ok(stage.buffOptions.length > 1);
  assert.deepStrictEqual(ids(stage.buffOptions[1].id), [stage.buffOptions[1].id, ...invasion]);
  assert.deepStrictEqual(ids(0), invasion);
  // A pick left over from another season falls back to the first choice.
  assert.deepStrictEqual(ids(1), [stage.buffOptions[0].id, ...invasion]);
});

test('a catalog without buff choices gets them filled in', async () => {
  const modes = { peak: { groups: [{ id: 9, stages: [{ kind: 'pre' }, { kind: 'boss' }, { kind: 'hard' }] }] } };
  const getJson = async (url) => url.endsWith('manifest.json')
    ? { hsr: { latest: '1' } }
    : { boss_config: { buff_list: [{ id: 5, name: 'A', desc: '<color=#fff>#1[i]%</color>', param: [0.5] }] } };
  await fillPeakBuffOptions(modes, getJson);
  const [pre, boss, hard] = modes.peak.groups[0].stages;
  assert.strictEqual(pre.buffOptions, undefined);
  assert.deepStrictEqual(boss.buffOptions, [{ id: 5, name: { en: 'A' }, desc: { en: '50%' } }]);
  assert.deepStrictEqual(hard.buffOptions, boss.buffOptions);
  assert.strictEqual(describe('<unbreak>#1[i]</unbreak> energy', [200]), '200 energy');
});
