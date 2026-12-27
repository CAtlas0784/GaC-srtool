const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = (name) => import(pathToFileURL(path.join(__dirname, '../js', name)).href);

test('a toggled Ex-Rank is listed and reaches every push-only payload', async () => {
  const { localExRanks, setExRank } = await load('exrank.js');
  const { buildSyncPayload } = await load('firefly.js');
  const { buildRobinPayload } = await load('robin.js');
  const catalog = { 1204: { hasExRank: true }, 1205: {} };
  const save = { avatars: { 1204: { avatar_id: 1204, data: { skills: {} } } }, lightcones: [], relics: [] };

  setExRank(save.avatars[1204], 1204, true);
  assert.deepEqual(localExRanks(catalog, save), [{ avatar_id: 1204, ex_rank_id: 120401, unlocked: true }]);
  for (const payload of [buildSyncPayload(save), buildRobinPayload(save)]) {
    assert.deepEqual(payload.avatars[1204].data.ex_rank_id_list, [120401]);
  }

  setExRank(save.avatars[1204], 1204, false);
  assert.equal(localExRanks(catalog, save)[0].unlocked, false);
  assert.equal(buildRobinPayload(save).avatars[1204].data.ex_rank_id_list, undefined);
});

test('bundled Ex-Rank catalog covers all hasExRank characters and tracks panel stats', async () => {
  const fs = require('node:fs');
  const { EX_RANK_CATALOG, exRankId, exRankPanelBonuses, getExRankCatalogEntry, getNovaFlareSummary } = await load('exrank.js');
  const { SUPPORTED_LANGUAGES } = await load('i18n.js');
  const avatars = JSON.parse(fs.readFileSync(path.join(__dirname, '../assets/data/avatars.json'), 'utf8'));
  const exAvatarIds = Object.keys(avatars).filter((id) => avatars[id].hasExRank);
  assert.ok(exAvatarIds.length >= 3);
  assert.equal(SUPPORTED_LANGUAGES.length, 13);

  for (const avatarId of exAvatarIds) {
    const id = exRankId(avatarId);
    assert.ok(EX_RANK_CATALOG[id], `missing EX_RANK_CATALOG entry for ${id}`);
    for (const { code } of SUPPORTED_LANGUAGES) {
      const entry = getExRankCatalogEntry(id, code);
      assert.equal(entry.hasLang, true, `${id} missing ${code} flag`);
      assert.ok(entry.name.trim(), `${id} missing ${code} name`);
      assert.ok(entry.tag.trim(), `${id} missing ${code} tag`);
      assert.ok(entry.desc.trim(), `${id} missing ${code} desc`);
      assert.doesNotMatch(entry.name + entry.desc, /\{RUBY_B#|<unbreak>/, `${id} ${code} leaked markup`);
      assert.ok(entry.params[0].length > 0, `${id} missing params`);
      assert.match(entry.icon, /^https:\/\//);
    }
    const en = getExRankCatalogEntry(id, 'en');
    assert.deepEqual(exRankPanelBonuses(en.enDesc, en.params), [], `${id} should be combat-only`);
  }

  const nfIds = Object.keys(avatars).filter((id) => avatars[id].enhanced).map(Number);
  assert.ok(nfIds.length >= 14);
  for (const id of nfIds) {
    const enLines = getNovaFlareSummary(id, 'en').lines;
    for (const { code } of SUPPORTED_LANGUAGES) {
      const nf = getNovaFlareSummary(id, code);
      assert.ok(nf, `missing NOVA_FLARE_SUMMARIES entry for ${id}`);
      assert.equal(nf.translated, true, `NovaFlare ${id} not translated for ${code}`);
      assert.ok(nf.lines.length > 0, `NovaFlare ${id} empty for ${code}`);
      if (code !== 'en') {
        assert.notDeepEqual(nf.lines, enLines, `NovaFlare ${id} ${code} fell back to English`);
      }
    }
  }

  assert.deepEqual(exRankPanelBonuses('Increases ATK by #1[i]%.', [[0.2]]), [['atk', 20]]);
});

test('character modal exposes Ex-Rank hooks and applyTranslations refreshes push-only Ex-Ranks', () => {
  const fs = require('node:fs');
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  const app = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
  assert.match(html, /id="modal-exrank-box"/);
  assert.match(html, /id="overview-exrank-note"/);
  assert.match(html, /id="btn-enhance-tab-exrank"/);
  assert.match(html, /id="btn-enhance-tab-novaflare"/);
  assert.match(html, /id="enhance-panel-exrank"/);
  assert.match(html, /id="enhance-panel-novaflare"/);
  assert.match(html, /id="novaflare-list"/);
  assert.match(app, /function renderModalExRank\(/);
  assert.match(app, /function renderNovaFlares\(/);
  assert.match(app, /state\.serverMode !== 'gac' \|\| state\.statusData\?\.ex_ranks/);
});

test('localNovaFlares lists all enhanced characters and novaFlareTraceDiff finds stat swaps', async () => {
  const fs = require('node:fs');
  const { localNovaFlares, novaFlareTraceDiff } = await load('exrank.js');
  const { isEnhancedForm, setEnhancedForm } = await load('skills.js');
  const avatars = JSON.parse(fs.readFileSync(path.join(__dirname, '../assets/data/avatars.json'), 'utf8'));
  const expected = Object.keys(avatars).filter((id) => avatars[id].enhanced).map(Number).sort((a, b) => a - b);
  assert.ok(expected.length >= 14);

  const save = { avatars: { 1004: { avatar_id: 1004, data: { skills: {} } } } };
  setEnhancedForm(save.avatars[1004], 1004, true);
  const list = localNovaFlares(avatars, save, (id, av) => isEnhancedForm(av, id, false));
  assert.deepEqual(list.map((item) => item.avatar_id), expected);
  assert.equal(list.find((item) => item.avatar_id === 1004).unlocked, true);
  assert.equal(list.find((item) => item.avatar_id === 1005).unlocked, false);

  const weltDiff = novaFlareTraceDiff(avatars['1004'].stats.traces, avatars['1004'].enhanced.traces);
  assert.deepEqual(weltDiff.removed, [['atk', 28]]);
  assert.deepEqual(weltDiff.added, [['ehr', 28]]);
  assert.deepEqual(novaFlareTraceDiff(avatars['1005'].stats.traces, avatars['1005'].enhanced.traces), { removed: [], added: [] });
});
