const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const modesUrl = pathToFileURL(path.join(__dirname, '../js/modes.js'));

async function load() {
  return import(modesUrl.href);
}

test('GaCy GO keeps every tool feature', async () => {
  const { modeCapabilities } = await load();
  const caps = modeCapabilities('gac');
  for (const feature of [
    'saveManager', 'lineup', 'exranks', 'inventory', 'monsterSettings', 'damageAnalyst',
    'sceneCard', 'gmConsole', 'battleSummary', 'toolSession'
  ]) {
    assert.equal(caps[feature], true, `${feature} must be available on GaCy GO`);
  }
  assert.equal(caps.fireflyEndgame, false);
  assert.equal(caps.extraData, false);
  assert.equal(caps.ownedAvatarsOnly, false);
  assert.deepEqual(caps.jsonModes, ['freesr', 'persistent']);
});

test('FireflyGo hides every GaCy-only feature and exposes extra_data', async () => {
  const { modeCapabilities, modeSupports } = await load();
  const caps = modeCapabilities('firefly');
  for (const feature of [
    'saveManager', 'lineup', 'inventory', 'monsterSettings', 'damageAnalyst',
    'sceneCard', 'gmConsole', 'battleSummary', 'toolSession'
  ]) {
    assert.equal(caps[feature], false, `${feature} must be hidden on FireflyGo`);
  }
  assert.equal(caps.exranks, true);
  assert.equal(caps.extraData, true);
  assert.equal(caps.fireflyEndgame, true);
  assert.equal(caps.ownedAvatarsOnly, true);
  assert.deepEqual(caps.jsonModes, ['freesr']);
  assert.equal(modeSupports('extraData', 'firefly'), true);
  assert.equal(modeSupports('fireflyEndgame', 'firefly'), true);
  assert.equal(modeSupports('monsterSettings', 'firefly'), false);
  assert.equal(modeSupports('fireflyEndgame', 'gac'), false);
  // RobinSR-style servers read the same battle_config, so they share the picker.
  assert.equal(modeSupports('fireflyEndgame', 'robin'), true);
  assert.equal(modeSupports('extraData', 'robin'), false);
  // It fights with battle_config.custom_battle_lineup when the save has one.
  assert.equal(modeSupports('lineup', 'robin'), true);
});

test('March7thHoney is push-only, needs a login and has no extra_data', async () => {
  const { SERVER_MODES, MODE_LABELS, modeSupports, modeCapabilities } = await load();
  assert.ok(SERVER_MODES.includes('march7th'));
  assert.equal(MODE_LABELS.march7th, 'March7thHoney');
  assert.equal(modeSupports('pushOnly', 'march7th'), true);
  assert.equal(modeSupports('needsLogin', 'march7th'), true);
  assert.equal(modeSupports('extraData', 'march7th'), false);
  // battle_config travels in the snapshot, so the endgame room picker is offered.
  assert.equal(modeSupports('fireflyEndgame', 'march7th'), true);
  // The team goes to the Calyx as a command, and so does what is typed in the console.
  assert.equal(modeSupports('lineup', 'march7th'), true);
  assert.equal(modeSupports('gmConsole', 'march7th'), true);
  for (const [mode, own] of [['gac', false], ['firefly', false], ['robin', true], ['march7th', true]]) {
    assert.equal(modeSupports('battleTeam', mode), own, mode);
  }
  assert.equal(modeSupports('needsLogin', 'robin'), false);
  assert.deepEqual(modeCapabilities('march7th').jsonModes, ['freesr']);
});

test('unknown modes fall back to GaCy GO', async () => {
  const { normalizeMode, modeCapabilities, modeSupports, MODE_LABELS } = await load();
  assert.equal(normalizeMode('nope'), 'gac');
  assert.equal(normalizeMode(undefined), 'gac');
  assert.equal(normalizeMode('firefly'), 'firefly');
  assert.deepEqual(modeCapabilities('legacy'), modeCapabilities('gac'));
  assert.equal(modeSupports('inventory', 'legacy'), true);
  assert.equal(MODE_LABELS.firefly, 'FireflyGo');
});

test('mode UI strings exist in Thai and English', async () => {
  const { TRANSLATIONS } = await import('../js/i18n.js');
  const keys = [
    'serverModeFirefly',
    'apiUrlHintGaC', 'apiUrlHintFirefly', 'apiUrlHintRobin',
    'march7thEndgameTitle', 'march7thEndgameDescription', 'march7thEndgameRule',
    'march7thEndgameSynced', 'march7thEndgameCustomDescription',
    'serverModeMarch7th', 'apiUrlHintMarch7th', 'badgePersistenceMarch7th', 'lblMarch7thUser',
    'lblMarch7thPass', 'march7thLoginHint', 'march7thNeedLogin', 'march7thProbeSuccess',
    'march7thSyncSuccess', 'march7thTimeout', 'march7thServerError', 'march7thNotServer',
    'serverModeRobin', 'robinProbeSuccess', 'robinSyncSuccess', 'robinTimeout',
    'robinNotSrtoolsServer', 'robinServerError', 'syncPushFailed', 'fireflyAutoSynced',
    'robinEndgameTitle', 'robinEndgameDescription', 'robinEndgameRule',
    'robinEndgameSynced', 'robinEndgameCustomDescription',
    'ffEndgameCustomStage', 'ffEndgameCustomStagePlaceholder', 'ffEndgameCustomStageHint',
    'enkaImportTitle', 'enkaImportSubtitle', 'enkaUidLabel', 'enkaUidPlaceholder',
    'enkaUidInvalid', 'enkaModeMerge', 'enkaModeReplace', 'btnEnkaFetch',
    'enkaPasteLabel', 'enkaPastePlaceholder', 'btnEnkaParsePaste',
    'enkaFetching', 'enkaImportDone', 'enkaUidNotFound', 'enkaRateLimited',
    'enkaFetchFailed', 'enkaFetchFailedDetail', 'enkaNoAvatars', 'enkaPasteEmpty',
    'enkaPasteInvalid', 'enkaProxyUnavailable', 'enkaSyncFailed',
    'fireflyExtrasTitle', 'fireflyExtrasBadge', 'fireflyExtrasSubtitle',
    'fireflyMultiPathTitle', 'fireflyMultiPathMain', 'fireflyMultiPathMarch7',
    'fireflyMultiPathMainList', 'fireflyMultiPathMarch7List',
    'fireflySettingTitle', 'fireflySettingCensorship',
    'fireflySettingHideUi', 'fireflySettingInvasion',
    'fireflyChallengeTitle', 'fireflyChallengeSkipNode', 'fireflyChallengeGroupId',
    'fireflyChallengeGroupList', 'fireflyTheoryTitle', 'fireflyTheoryMode',
    'fireflyTheoryCycleCount', 'fireflyTheoryStageId', 'fireflyTheoryLineup',
    'fireflyTheoryHp', 'fireflyLuaLabel', 'fireflyLuaDesc', 'fireflyLuaPlaceholder',
    'fireflySettingDesc', 'fireflySettingHideUiDesc', 'fireflySettingCensorshipDesc',
    'fireflySettingInvasionDesc', 'fireflyInvasionPresets', 'fireflyListPlaceholder',
    'btnFireflyProbe', 'btnFireflySaveExtra', 'btnFireflySync',
    'fireflyProbing', 'fireflySyncing', 'fireflyProbeSuccess', 'fireflySyncSuccess',
    'fireflyRequestFailed', 'fireflyRequestFailedDetail', 'fireflyTimeout',
    'fireflyNoData', 'fireflyExtraSaved', 'fireflyHpInvalid',
    'ffEndgameTitle', 'ffEndgameTablistLabel', 'ffEndgameDescription', 'ffEndgameRule', 'ffEndgameModePeak',
    'ffEndgameLoading', 'ffEndgameReady', 'ffEndgameCatalogError', 'ffEndgameSeason',
    'ffEndgameFloor', 'ffEndgameFloorValue', 'ffEndgameSide', 'ffEndgameSideFirst',
    'ffEndgameSideSecond', 'ffEndgameSideThird', 'ffEndgameStage', 'ffEndgameStageValue',
    'ffEndgameStageKindPre', 'ffEndgameStageKindBoss', 'ffEndgameStageKindHard',
    'ffEndgameStageId', 'ffEndgamePreview', 'ffEndgameNoStages', 'ffEndgameUseCycle',
    'ffEndgameUseBuff', 'ffEndgameCycles', 'ffEndgameBlessings', 'ffEndgameMonsterCount',
    'ffEndgameApply', 'ffEndgameApplySync', 'ffEndgameReset', 'ffEndgameResetDone',
    'ffEndgameSaving', 'ffEndgameSaved', 'ffEndgameSynced', 'ffEndgameApplyError',
    'ffEndgameNoData', 'ffEndgameSyncError', 'ffEndgameCustomDescription',
    'ffEndgameAddWave', 'ffEndgameRemoveWave', 'ffEndgameAddMonster',
    'ffEndgameRemoveMonster', 'ffEndgameMonsterId', 'ffEndgameMonsterLevel',
    'ffEndgameMonsterAmount', 'ffEndgameCycleCount'
  ];
  for (const lang of ['th', 'en']) {
    for (const key of keys) {
      const value = TRANSLATIONS[lang]?.[key];
      assert.equal(typeof value, 'string', `${lang}.${key} must be a string`);
      assert.ok(value.trim().length > 0, `${lang}.${key} must not be empty`);
      assert.notEqual(value, key, `${lang}.${key} must be translated`);
    }
  }
});

test('the removed paused notice is no longer referenced', () => {
  const app = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
  assert.equal(app.includes('serverModesPausedNotice'), false);
});

test('app.js does not use the undeclared AVATARS_DATA name', () => {
  const app = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
  assert.equal(/\bAVATARS_DATA\b/.test(app), false);
});

test('mode-gated DOM hooks exist in index.html', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  for (const id of [
    'tab-btn-dashboard', 'tab-btn-inventory', 'tab-btn-monster-settings', 'tab-btn-persistent', 'tab-btn-exrank',
    'card-lineup', 'card-server-status', 'card-firefly-extras', 'api-url-mode-hint',
    'enka-uid-input', 'enka-import-mode', 'btn-enka-fetch', 'enka-import-status',
    'enka-paste-input', 'btn-enka-paste',
    'ff-multi-path-main', 'ff-multi-path-march7', 'ff-multi-path-main-list',
    'ff-multi-path-march7-list', 'ff-setting-censorship',
    'ff-setting-hide-ui', 'ff-setting-invasion-percent',
    'ff-challenge-skip-node', 'ff-challenge-peak-group', 'ff-challenge-peak-list',
    'ff-theory-mode', 'ff-theory-cycle-count', 'ff-theory-stage-id', 'ff-theory-lineup',
    'march7th-credentials', 'setting-m7-username', 'setting-m7-password',
    'ff-theory-hp', 'ff-lua', 'ff-lua-enabled', 'ff-setting-invasion-value', 'btn-firefly-probe', 'btn-firefly-save-extra',
    'btn-firefly-sync', 'firefly-extra-status',
    'monster-settings-gac', 'monster-settings-firefly', 'ff-endgame-tabs',
    'ff-endgame-status', 'ff-endgame-view', 'ff-endgame-reset',
    'ff-endgame-apply', 'ff-endgame-apply-sync',
    'ff-endgame-title', 'ff-endgame-description', 'ff-endgame-rule'
  ]) {
    assert.ok(html.includes(`id="${id}"`), `index.html must contain #${id}`);
  }
});

test('dashboard tab and lineup card are gated by lineup capability', () => {
  const app = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
  assert.match(app, /const dashboardTabVisible = caps\.lineup \|\| caps\.sceneCard \|\| caps\.battleSummary \|\| caps\.gmConsole;/);
  assert.match(app, /setVisible\(el\.tabBtnDashboard, dashboardTabVisible\);/);
  assert.match(app, /setVisible\(el\.cardLineup, caps\.lineup\);/);
  assert.match(app, /if \(!dashboardTabVisible\) hiddenTabs\.push\('tab-dashboard'\);/);
  assert.match(app, /async function saveLineupToServer\(lineupData\) \{\s*if \(!lineupData \|\| !modeSupports\('lineup', state\.serverMode\)\) return;/);
});
