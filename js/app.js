import { COMMANDS, usage, inspectCommand, completeCommand, setCommandLanguage, describeCommand } from './command-assistant.mjs';
import { AVATAR_METADATA, avatarMatches, getAvatarInfo, trailblazerForms } from './avatars-data.js?v=2.54';
import { LIGHTCONE_METADATA, RELIC_SET_METADATA, getLightconeInfo, getRelicSetInfo } from './equipment-data.js?v=2.58';
import { initializeItemCatalog } from './item-catalog.js?v=43';
import { initializeUnstuck } from './unstuck.js?v=34';
import { DATA_MANIFEST, loadGameData, assetVersion } from './game-data.js?v=1';
import { buildFromChoice, buildOptions, currentChoice, sameCavern, slotsToReplace } from './guide-build.js?v=2';
import { farmSubstats, rollQuality, setRolls } from './relic-roller.js?v=2';
import { SCHEDULED_MODES, openSeasons, timeForSeason } from './season-clock.js?v=1';
import { cut, mainStat, panelStats, substatValue } from './stats.js?v=1';
import { eidolonLevels, nanokaTextLang, skillTextsFromFirefly, skillTextsFromNanoka } from './skill-source.js?v=7';
import { EXTRA_SKILL_LABELS, extraSkills, uniqueTexts } from './extra-skills.js?v=2';
import { innateLevel } from './innate-unlocks.js?v=1';
import { PRYDWEN_BUILD_GUIDES } from './build-guides-data.js';
import { SUPPORTED_LANGUAGES, TRANSLATIONS, getCurrentLanguage, registerSyncedEnums, setLanguage, t, translateElement, translatePath } from './i18n.js?v=3.34';
import { enkaToFreeSR, mergeFreeSR, countFreeSRContent, normalizeEnkaUid } from './enka-import.js?v=2';
import { fribbelsToFreeSR } from './fribbels-import.js?v=3';
import { hoyolabToFreeSR } from './hoyolab-import.js?v=2';
import { buildSyncPayload, buildSyncExtraData, inspectFireflyReply, normalizeExtraData, fireflySyncUrl, FIREFLY_EXTRA_FALLBACK } from './firefly.js?v=5';
import { monsterUsage, pickMonster } from './monster-picker.js?v=8';
import { hangsGame, loadMonsterList, MAX_MONSTER_HP, withAllMonsters } from './monster-list.js?v=3';
import { bringsOwnMonsters, listStages, pickStage } from './stage-picker.js?v=5';
import { isGacScene, pickScene, sceneById, sceneName } from './scene-picker.js?v=9';
import { readVoracity, sameVoracity, voracityRequest } from './voracity.js?v=1';
import { createToolSession } from './tool-session.js?v=1';
import { playCardWipe } from './card-wipe.js?v=15';
import { markReloadedFor, mayReloadFor, watchForUpdate } from './update-check.js?v=3';
import { MODE_LABELS, normalizeMode, modeCapabilities, modeSupports } from './modes.js?v=9';
import { buildRobinPayload, classifyRobinReply, ROBIN_DEFAULT_STAGE_ID, isOdysseyStage, robinSrtoolsUrl } from './robin.js?v=22';
import { buildMarch7thBody, inspectMarch7thCommand, inspectMarch7thReply, march7thConsoleUrl, march7thLineupCommand, march7thUrl, MARCH7TH_CATALOG_PATH } from './march7th.js?v=4';
import { GAC_DEFAULT_ENHANCED, isEnhancedForm, maxAvatarSkills, registerSkillPoints, setEnhancedForm, skillPrefix } from './skills.js?v=3';
import { unbuiltAvatar } from './fill-roster.js?v=2';
import { addProfile, chooseProfile, copyBuild, profilesOf, readBuild, removeProfile, renameProfile, writeBuild } from './profiles.js?v=1';
import { TRACE_LAYOUT, traceKind } from './trace-layout.js?v=1';
import { GAC_FIXED, ODYSSEY_ROLES, effectsOn, enhancementLimit, labelIcon, memberTiers, odysseyRoute, packOdyssey, roleOf, stageLabels, withIseesOdyssey, withOdyssey, withoutOdyssey } from './odyssey.js?v=4';
import { renderVoyage, showStop, stageEmblem, stageStar } from './odyssey-map.js?v=2';
import { damageByWave, damageOverTime, groupMonsters, parseFireflyReport, reportMonster } from './battle-report.js?v=2';
import { runTour } from './tour.js?v=1';
import { UPDATE_LOG, unseenVersions, updateLogKey } from './update-log.js?v=34';
import { PsError, completeAddress, crossesInwards, failureReasons, permissionStatus, psFetch, readBrowser } from './ps-connection.js?v=3';
import { energyAt, realEnergy, withRealEnergy } from './energy.js?v=1';
import { checkSave, exportSave } from './export-save.js?v=1';
import { DU_KINDS, DU_USABLE, battleId, describeBlessing, findEntries, maxLevel, withBlessing } from './divergent-universe.js?v=1';
import { LISTS, compareLists, compareRecords, compareWords, gameVersions, getDetail, getList, inTurns, readRecord, sourceLanguage, targetFor } from './version-diff.js?v=1';
import { exRankId, exRankPanelBonuses, getExRankCatalogEntry, getNovaFlareSummary, localExRanks, localNovaFlares, novaFlareTraceDiff, setExRank } from './exrank.js?v=4';
import {
  ENDGAME_MODES,
  FIREFLY_ENDGAME_CATALOG_URL,
  battleTypeForMode,
  battleTypeForServer,
  buildFireflyBattleConfig,
  buildFireflyChallenge,
  defaultEndgameSelection,
  findSelectionByStageId,
  selectedBuffId,
  groupList,
  monsterInfo,
  resolveEndgameSelection,
  summarizeEndgameSelection,
  mainMonsterId,
  challengeCatalogFromEndgame,
  mergeChallengeCatalogs
} from './endgame.js?v=10';
import { isConditionalTechnique, openerUses, repairTechniques, techniqueBuffIds, techniquesFor } from './techniques.js?v=8';
import {
  ENDGAME_CATALOG_PATH,
  ENDGAME_PLACEMENTS_URL,
  buildEndgameCatalogPayload,
  endgameCatalogErrors,
  endgamePushReason,
  parseEndgameStatus,
  summarizeEndgameStatus
} from './endgame-sync.js?v=1';
import {
  getAvatarIconUrl,
  getLightconeArtUrl,
  getLightconeThumbUrl,
  handleAvatarImgError,
  handleAvatarPortraitError,
  handleLcImgError,
  GACHABASE_IMAGE_CACHE,
  KNOWN_GACHABASE_ASSETS
} from './gachabase.js?v=4';
import { fixItemNumbers } from './item-numbers.js?v=1';
import { localImage } from './local-images.js?v=3';

// Expose image resolvers & error handlers to window for inline onclick/onerror attributes
window.handleAvatarImgError = handleAvatarImgError;

const IMAGE_FALLBACK_SRC = 'assets/logo.png';
document.addEventListener('error', (event) => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || img.hasAttribute('onerror')) return;
  if (!img.getAttribute('src') || img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = IMAGE_FALLBACK_SRC;
}, true);
window.handleAvatarPortraitError = handleAvatarPortraitError;
window.handleLcImgError = handleLcImgError;
window.getAvatarIconUrl = getAvatarIconUrl;
window.getLightconeArtUrl = getLightconeArtUrl;
window.getLightconeThumbUrl = getLightconeThumbUrl;
window.GACHABASE_IMAGE_CACHE = GACHABASE_IMAGE_CACHE;
window.KNOWN_GACHABASE_ASSETS = KNOWN_GACHABASE_ASSETS;

// Application State
const state = {
  serverMode: normalizeMode(localStorage.getItem('gac_srtool_mode') || 'gac'), // 'gac' | 'firefly' | 'robin' | 'march7th'
  apiUrl: localStorage.getItem('gac_srtool_api_url') || 'http://localhost:21000',
  pingIntervalSec: 10,
  isConnected: false,
  fireflyConnected: false,
  // RobinSR is push-only too: tracks the last explicit POST /srtools result.
  robinConnected: false,
  // March7thHoney: same push-only rule, plus an account login. The username is
  // kept in localStorage; the password only lives for the browser session.
  march7thConnected: false,
  march7thUser: readStoredCredential('local', 'gac_srtool_m7_user'),
  march7thPass: readStoredCredential('session', 'gac_srtool_m7_pass'),
  fireflyExtraData: readStoredFireflyExtra(),
  statusData: null,
  avatarsList: [],
  fullFreesrData: null,
  persistentData: null,
  dataGameData: null,
  currentJsonMode: 'freesr',
  activeTab: 'tab-avatars',
  selectedLineupSlot: null,
  selectedAvatarDetail: null,
  creativeMode: localStorage.getItem('gac_srtool_creative_mode') === 'true' || localStorage.getItem('gac_srtool_default_creative') === 'true',
  defaultEnergy: parseInt(localStorage.getItem('gac_srtool_default_energy') || '50', 10),
  autoSync: localStorage.getItem('gac_srtool_auto_sync') !== 'false',
  defaultCreative: localStorage.getItem('gac_srtool_default_creative') === 'true',
  showcaseRolls: localStorage.getItem('gac_srtool_showcase_rolls') !== 'false',
  showcaseAura: localStorage.getItem('gac_srtool_showcase_aura') !== 'false',
  eqActiveSubtab: 'lc',
  inventoryItems: [],
  inventorySaved: {},
  inventoryDraft: {},
  inventoryPage: 0,
  monsterSettings: { activeMode: 'moc', catalog: null, groupId: '', stageId: '', customStage: '', customScene: 0, customBlessings: [], waves: [], savedFingerprint: '', ready: false, canEdit: false, aaRoundSelection: null, aaRoundSelectionLoaded: false, aaRoundSelectionBusy: false, aaRoundSelectionError: '', aaRoundSelectionErrorKey: '' },
  // PUT/GET /api/endgame/catalog. phase: idle | checking | pushing | synced |
  // unsupported | offline | rejected | error.
  endgameSync: { phase: 'idle', status: null, errors: [], error: '', local: null, pushedAt: null, inFlight: null, openGroups: new Set() },
  fireflyEndgame: {
    activeMode: 'moc',
    catalog: null,
    catalogState: 'idle',
    catalogError: '',
    catalogPromise: null,
    selections: {},
    statusKey: '',
    statusVars: null,
    statusState: 'info'
  },
};

// UI Elements Map
const el = {
  serverModeSelect: document.getElementById('server-mode-select'),
  settingServerMode: document.getElementById('setting-server-mode'),
  march7thCredentials: document.getElementById('march7th-credentials'),
  settingM7User: document.getElementById('setting-m7-username'),
  settingM7Pass: document.getElementById('setting-m7-password'),
  lblActiveMode: document.getElementById('lbl-active-mode'),
  langSelect: document.getElementById('lang-select'),
  statusDot: document.getElementById('status-dot'),
  connectionStatusText: document.getElementById('connection-status-text'),
  btnQuickPing: document.getElementById('btn-quick-ping'),
  btnOpenSettings: document.getElementById('btn-open-settings'),
  modalSettings: document.getElementById('modal-settings'),
  btnCloseModal: document.getElementById('btn-close-modal'),
  btnModalCancel: document.getElementById('btn-modal-cancel'),
  btnModalSave: document.getElementById('btn-modal-save'),
  modalApiUrl: document.getElementById('modal-api-url'),
  
  // Dashboard
  statAvatars: document.getElementById('stat-avatars'),
  statLightcones: document.getElementById('stat-lightcones'),
  statRelics: document.getElementById('stat-relics'),
  lblApiUrl: document.getElementById('lbl-api-url'),
  lblPlaneId: document.getElementById('lbl-plane-id'),
  lblFloorId: document.getElementById('lbl-floor-id'),
  lblCoordinates: document.getElementById('lbl-coordinates'),
  lineupContainer: document.getElementById('lineup-container'),
  toggleCreativeMode: document.getElementById('toggle-creative-mode'),
  badgeCreativeMode: document.getElementById('badge-creative-mode'),
  // Mini Battle Summary & Team Stats
  cardBattleSummary: document.getElementById('card-battle-summary'),
  cardLineup: document.getElementById('card-lineup'),
  tabBtnDashboard: document.getElementById('tab-btn-dashboard'),
  cardServerStatus: document.getElementById('card-server-status'),
  badgeMiniBattleStatus: document.getElementById('badge-mini-battle-status'),
  miniTotalDmg: document.getElementById('mini-total-dmg'),
  miniTeamDps: document.getElementById('mini-team-dps'),
  miniBreakDmg: document.getElementById('mini-break-dmg'),
  miniBattleTurns: document.getElementById('mini-battle-turns'),
  miniBattleAvatarsList: document.getElementById('mini-battle-avatars-list'),
  btnMiniViewFullAnalyst: document.getElementById('btn-mini-view-full-analyst'),
  synergyAvgLevel: document.getElementById('synergy-avg-level'),
  synergyAvgEidolon: document.getElementById('synergy-avg-eidolon'),
  synergyLcReady: document.getElementById('synergy-lc-ready'),
  synergyRelicReady: document.getElementById('synergy-relic-ready'),

  // Damage Analyst
  tabDamageAnalyst: document.getElementById('tab-damage-analyst'),
  tabBtnDamageAnalyst: document.getElementById('tab-btn-damage-analyst'),
  badgeAnalystStatus: document.getElementById('badge-analyst-status'),
  chkAnalystAutosync: document.getElementById('chk-analyst-autosync'),
  btnAnalystFetch: document.getElementById('btn-analyst-fetch'),
  inputAnalystFile: document.getElementById('input-analyst-file'),
  btnAnalystImport: document.getElementById('btn-analyst-import'),
  btnAnalystExport: document.getElementById('btn-analyst-export'),
  btnAnalystClear: document.getElementById('btn-analyst-clear'),
  analystTeamDamage: document.getElementById('analyst-team-damage'),
  analystDamageAv: document.getElementById('analyst-damage-av'),
  analystCycles: document.getElementById('analyst-cycles'),
  analystCyclesNote: document.getElementById('analyst-cycles-note'),
  analystTotalTurns: document.getElementById('analyst-total-turns'),
  analystAutoTurns: document.getElementById('analyst-auto-turns'),
  analystDuration: document.getElementById('analyst-duration'),
  analystBattleMeta: document.getElementById('analyst-battle-meta'),
  analystTotalShareLabel: document.getElementById('analyst-total-share-label'),
  analystCharactersContainer: document.getElementById('analyst-characters-container'),
  analystEnemiesContainer: document.getElementById('analyst-enemies-container'),
  analystEnemiesCard: document.getElementById('analyst-enemies-card'),

  // GM Command Dispatcher & Live Log Console
  cardGmConsole: document.getElementById('card-gm-console'),
  btnConsoleCopyLog: document.getElementById('btn-console-copy-log'),
  btnConsoleClearLog: document.getElementById('btn-console-clear-log'),
  consoleTerminalLog: document.getElementById('console-terminal-log'),
  formConsoleCmd: document.getElementById('form-console-cmd'),
  consoleCmdInput: document.getElementById('console-cmd-input'),
  consoleSuggestions: document.getElementById('console-command-suggestions'),
  consoleSuggestionCount: document.getElementById('console-suggestion-count'),
  consoleSuggestionOptions: document.getElementById('console-suggestion-options'),
  btnConsoleCmdSend: document.getElementById('btn-console-cmd-send'),
  lblConsoleConnStatus: document.getElementById('lbl-console-conn-status'),

  // Avatars
  avatarsGrid: document.getElementById('avatars-grid'),
  avatarsSummary: document.getElementById('avatars-summary'),
  avatarSearch: document.getElementById('avatar-search'),
  avatarFilterRarity: document.getElementById('avatar-filter-rarity'),
  avatarFilterElement: document.getElementById('avatar-filter-element'),
  avatarFilterPath: document.getElementById('avatar-filter-path'),
  btnMaxAllAvatars: document.getElementById('btn-max-all-avatars'),
  btnReloadAvatars: document.getElementById('btn-reload-avatars'),

  // Equipment
  lightconesGrid: document.getElementById('lightcones-grid'),
  relicsGrid: document.getElementById('relics-grid'),
  badgeTotalLc: document.getElementById('badge-total-lc'),
  badgeTotalRelics: document.getElementById('badge-total-relics'),
  eqSearch: document.getElementById('eq-search'),
  eqFilterRarity: document.getElementById('eq-filter-rarity'),
  eqFilterEquipped: document.getElementById('eq-filter-equipped'),
  eqFilterExtra: document.getElementById('eq-filter-extra'),
  btnEqSubtabLc: document.getElementById('btn-eq-subtab-lc'),
  btnEqSubtabRelic: document.getElementById('btn-eq-subtab-relic'),
  eqInspectorCard: document.getElementById('eq-inspector-card'),
  btnOpenAddLc: document.getElementById('btn-open-add-lc'),
  modalAddLc: document.getElementById('modal-add-lc'),
  btnCloseAddLcModal: document.getElementById('btn-close-add-lc-modal'),
  btnCancelAddLc: document.getElementById('btn-cancel-add-lc'),
  formAddLc: document.getElementById('form-add-lc'),
  addLcSelect: document.getElementById('add-lc-select'),
  addLcSearch: document.getElementById('add-lc-search'),
  addLcFilterPath: document.getElementById('add-lc-filter-path'),
  addLcFilterRarity: document.getElementById('add-lc-filter-rarity'),
  addLcVisualGrid: document.getElementById('add-lc-visual-grid'),
  addLcSelectedId: document.getElementById('add-lc-selected-id'),
  addLcPreviewThumb: document.getElementById('add-lc-preview-thumb'),
  addLcPreviewName: document.getElementById('add-lc-preview-name'),
  addLcPreviewMeta: document.getElementById('add-lc-preview-meta'),
  addLcLevel: document.getElementById('add-lc-level'),
  addLcPromotion: document.getElementById('add-lc-promotion'),
  addLcRank: document.getElementById('add-lc-rank'),
  addLcAvatar: document.getElementById('add-lc-avatar'),
  addLcAvatarBtn: document.getElementById('add-lc-avatar-btn'),
  btnOpenAddRelic: document.getElementById('btn-open-add-relic'),
  modalAddRelic: document.getElementById('modal-add-relic'),
  btnCloseAddRelicModal: document.getElementById('btn-close-add-relic-modal'),
  btnCancelAddRelic: document.getElementById('btn-cancel-add-relic'),
  formAddRelic: document.getElementById('form-add-relic'),
  addRelicSet: document.getElementById('add-relic-set'),
  addRelicSlot: document.getElementById('add-relic-slot'),
  addRelicLevel: document.getElementById('add-relic-level'),
  addRelicMainAffix: document.getElementById('add-relic-main-affix'),
  addRelicAvatar: document.getElementById('add-relic-avatar'),
  addRelicAvatarBtn: document.getElementById('add-relic-avatar-btn'),

  // Persistent Tab
  tabBtnPersistent: document.getElementById('tab-btn-persistent'),
  cardPersistentChars: document.getElementById('card-persistent-chars'),
  cardPersistentGlobal: document.getElementById('card-persistent-global'),
  cardPersistentCamera: document.getElementById('card-persistent-camera'),
  cardPersistentTime: document.getElementById('card-persistent-time'),
  formPersistentChars: document.getElementById('form-persistent-chars'),
  persistentMcSelect: document.getElementById('persistent-mc-select'),
  persistentMarchSelect: document.getElementById('persistent-march-select'),
  toggleSwGlobal: document.getElementById('toggle-sw-global'),
  toggleCastoriceGlobal: document.getElementById('toggle-castorice-global'),
  toggleAhaGlobal: document.getElementById('toggle-aha-global'),
  btnSavePersistentToggles: document.getElementById('btn-save-persistent-toggles'),

  // Mode-gated tabs & cards
  tabBtnInventory: document.getElementById('tab-btn-inventory'),
  tabBtnMonsterSettings: document.getElementById('tab-btn-monster-settings'),
  cardFireflyExtras: document.getElementById('card-firefly-extras'),
  tabBtnFireflyExtras: document.getElementById('tab-btn-firefly-extras'),
  apiUrlModeHint: document.getElementById('api-url-mode-hint'),
  badgePersistenceMode: document.getElementById('badge-persistence-mode'),

  // Material Inventory
  inventorySearch: document.getElementById('inventory-search'),
  inventoryBody: document.getElementById('inventory-materials-body'),
  inventoryCount: document.getElementById('inventory-count'),
  inventoryDirtyCount: document.getElementById('inventory-dirty-count'),
  inventoryStatus: document.getElementById('inventory-status'),
  inventoryPageLabel: document.getElementById('inventory-page-label'),
  btnInventorySave: document.getElementById('btn-inventory-save'),
  btnInventoryDiscard: document.getElementById('btn-inventory-discard'),
  btnInventoryPrev: document.getElementById('btn-inventory-prev'),
  btnInventoryNext: document.getElementById('btn-inventory-next'),

  // Enhancements (Ex-Rank & NovaFlare)
  tabBtnExrank: document.getElementById('tab-btn-exrank'),
  exrankList: document.getElementById('exrank-list'),
  btnExrankEnableAll: document.getElementById('btn-exrank-enable-all'),
  btnExrankDisableAll: document.getElementById('btn-exrank-disable-all'),
  novaflareList: document.getElementById('novaflare-list'),
  btnNovaflareEnableAll: document.getElementById('btn-novaflare-enable-all'),
  btnNovaflareDisableAll: document.getElementById('btn-novaflare-disable-all'),

  // JSON Tab
  btnSelectFreesr: document.getElementById('btn-select-freesr'),
  btnSelectPersistent: document.getElementById('btn-select-persistent'),
  btnSelectDatagame: document.getElementById('btn-select-datagame'),
  btnJsonBeautify: document.getElementById('btn-json-beautify'),
  btnJsonDownload: document.getElementById('btn-json-download'),
  btnJsonSave: document.getElementById('btn-json-save'),
  jsonFileInput: document.getElementById('json-file-input'),
  jsonEditor: document.getElementById('json-editor'),
  jsonStatusInfo: document.getElementById('json-status-info'),

  // Settings
  formSettings: document.getElementById('form-settings'),
  settingApiUrl: document.getElementById('setting-api-url'),
  btnTestConnection: document.getElementById('btn-test-connection'),
  pingLatencyBadge: document.getElementById('ping-latency-badge'),
  settingAutoSync: document.getElementById('setting-auto-sync'),
  settingDefaultCreative: document.getElementById('setting-default-creative'),
  settingShowcaseRolls: document.getElementById('setting-showcase-rolls'),
  settingShowcaseAura: document.getElementById('setting-showcase-aura'),
  lblCacheUsage: document.getElementById('lbl-cache-usage'),
  btnClearBrowserCache: document.getElementById('btn-clear-browser-cache'),
  btnResetSettings: document.getElementById('btn-reset-settings'),

  // Character Detail Modal
  modalAvatarDetail: document.getElementById('modal-avatar-detail'),
  btnCloseAvatarModal: document.getElementById('btn-close-avatar-modal'),
  modalCharTitle: document.getElementById('modal-char-title'),
  modalCharSwitcher: document.getElementById('modal-char-switcher'),
  modalCharImg: document.getElementById('modal-char-img'),
  modalCharName: document.getElementById('modal-char-name'),
  modalCharMeta: document.getElementById('modal-char-meta'),
  modalCharLevel: document.getElementById('modal-char-level'),
  modalCharPromotion: document.getElementById('modal-char-promotion'),
  modalCharEidolonBtns: document.getElementById('modal-char-eidolon-btns'),
  btnModalQuickE0: document.getElementById('btn-modal-quick-e0'),
  btnModalQuickE6: document.getElementById('btn-modal-quick-e6'),
  btnModalMaxSkills: document.getElementById('btn-modal-max-skills'),
  btnModalSaveAvatar: document.getElementById('btn-modal-save-avatar'),
  btnModalE6S5: document.getElementById('btn-modal-e6s5'),
  btnModalE0S1: document.getElementById('btn-modal-e0s1'),

  // Overview Tab in Modal (Neonteam style)
  overviewPortraitImg: document.getElementById('overview-portrait-img'),
  overviewCharName: document.getElementById('overview-char-name'),
  overviewCharMeta: document.getElementById('overview-char-meta'),
  overviewStatsGrid: document.getElementById('overview-stats-grid'),
  overviewLcThumb: document.getElementById('overview-lc-thumb'),
  overviewLcName: document.getElementById('overview-lc-name'),
  overviewLcRank: document.getElementById('overview-lc-rank'),
  overviewRelicsSummary: document.getElementById('overview-relics-summary'),

  // Relics Tab in Modal
  modalRelicsSlotsGrid: document.getElementById('modal-relics-slots-grid'),
  modalRelicsActiveSets: document.getElementById('modal-relics-active-sets'),
  btnModalRelicsAuto: document.getElementById('btn-modal-relics-auto'),
  btnModalRelicsClear: document.getElementById('btn-modal-relics-clear'),
  modalSelectRelicSlot: document.getElementById('modal-select-relic-slot'),
  modalSlotPickerTitle: document.getElementById('modal-slot-picker-title'),
  btnCloseSlotPicker: document.getElementById('btn-close-slot-picker'),
  btnSlotPickerQuickGen: document.getElementById('btn-slot-picker-quick-gen'),
  slotPickerInventoryList: document.getElementById('slot-picker-inventory-list'),

  // Skills Info Steppers & Rich Descs (Inspired by srtools.punklorde.org/skills-info)
  rangeSkillBasic: document.getElementById('range-skill-basic'),
  skillIconBasic: document.getElementById('skill-icon-basic'),
  skillRealNameBasic: document.getElementById('skill-real-name-basic'),
  skillDescBasic: document.getElementById('skill-desc-basic'),

  rangeSkillSkill: document.getElementById('range-skill-skill'),
  skillIconSkill: document.getElementById('skill-icon-skill'),
  skillRealNameSkill: document.getElementById('skill-real-name-skill'),
  skillDescSkill: document.getElementById('skill-desc-skill'),

  rangeSkillUltra: document.getElementById('range-skill-ultra'),
  skillIconUltra: document.getElementById('skill-icon-ultra'),
  skillRealNameUltra: document.getElementById('skill-real-name-ultra'),
  skillDescUltra: document.getElementById('skill-desc-ultra'),

  rangeSkillTalent: document.getElementById('range-skill-talent'),
  skillIconTalent: document.getElementById('skill-icon-talent'),
  skillRealNameTalent: document.getElementById('skill-real-name-talent'),
  skillDescTalent: document.getElementById('skill-desc-talent'),

  rangeCharEnergy: document.getElementById('range-char-energy'),
  valCharEnergy: document.getElementById('val-char-energy'),
  btnModalEnergy50: document.getElementById('btn-modal-energy-50'),
  btnModalEnergy100: document.getElementById('btn-modal-energy-100'),

  checkTraceTechnique: document.getElementById('check-trace-technique'),
  skillIconTechnique: document.getElementById('skill-icon-technique'),
  skillRealNameTechnique: document.getElementById('skill-real-name-technique'),
  skillDescTechnique: document.getElementById('skill-desc-technique'),

  checkTraceA2: document.getElementById('check-trace-a2'),
  traceIconA2: document.getElementById('trace-icon-a2'),
  traceNameA2: document.getElementById('trace-name-a2'),
  traceDescA2: document.getElementById('trace-desc-a2'),

  checkTraceA4: document.getElementById('check-trace-a4'),
  traceIconA4: document.getElementById('trace-icon-a4'),
  traceNameA4: document.getElementById('trace-name-a4'),
  traceDescA4: document.getElementById('trace-desc-a4'),

  checkTraceA6: document.getElementById('check-trace-a6'),
  traceIconA6: document.getElementById('trace-icon-a6'),
  traceNameA6: document.getElementById('trace-name-a6'),
  traceDescA6: document.getElementById('trace-desc-a6'),

  checkTraceStats: document.getElementById('check-trace-stats'),

  // Light Cone View in Modal
  modalLcArtWrapper: document.getElementById('modal-lc-art-wrapper'),
  modalLcFullImg: document.getElementById('modal-lc-full-img'),
  modalLcNoArt: document.getElementById('modal-lc-no-art'),
  modalLcNameDisplay: document.getElementById('modal-lc-name-display'),
  modalLcMetaDisplay: document.getElementById('modal-lc-meta-display'),
  modalLcRankBadge: document.getElementById('modal-lc-rank-badge'),
  rangeLcLevel: document.getElementById('range-lc-level'),
  modalLcLvlVal: document.getElementById('modal-lc-lvl-val'),
  modalLcLevel: document.getElementById('modal-lc-level'),
  modalLcRankBtns: document.getElementById('modal-lc-rank-btns'),
  modalLcPassiveDesc: document.getElementById('modal-lc-passive-desc'),
  selectModalChangeLc: document.getElementById('select-modal-change-lc'),
  btnModalApplyChangeLc: document.getElementById('btn-modal-apply-change-lc'),
  modalLcId: document.getElementById('modal-lc-id'),

  // Showcase View in Modal
  showcaseCardContainer: document.getElementById('showcase-card-container'),
  btnShowcaseCopyText: document.getElementById('btn-showcase-copy-text'),
  btnShowcaseExportImg: document.getElementById('btn-showcase-export-img'),
  btnShowcaseAutoRelics: document.getElementById('btn-showcase-auto-relics'),

  // Lineup Picker Modal
  modalLineupPicker: document.getElementById('modal-lineup-picker'),
  btnClosePickerModal: document.getElementById('btn-close-picker-modal'),
  modalPickerTitle: document.getElementById('modal-picker-title'),
  pickerSearch: document.getElementById('picker-search'),
  pickerAvatarsGrid: document.getElementById('picker-avatars-grid'),

  // Avatar Assignment Picker (Add Relic / Add Light Cone)
  modalAvatarAssign: document.getElementById('modal-avatar-assign'),
  modalAssignTitle: document.getElementById('modal-assign-title'),
  modalAssignSubtitle: document.getElementById('modal-assign-subtitle'),
  assignPickerSearch: document.getElementById('assign-picker-search'),
  assignPickerGrid: document.getElementById('assign-picker-grid'),
  assignPickerCurrentValue: document.getElementById('assign-picker-current-value'),
  btnCloseAssignPicker: document.getElementById('btn-close-assign-picker'),
  btnCancelAssignPicker: document.getElementById('btn-cancel-assign-picker'),
  btnConfirmAssignPicker: document.getElementById('btn-confirm-assign-picker'),

  toastContainer: document.getElementById('toast-container'),
  syncStatus: document.getElementById('sync-status'),
  syncStatusText: document.getElementById('sync-status-text'),
  btnSyncRetry: document.getElementById('btn-sync-retry'),
  badgeVersion: document.getElementById('badge-version')
};

// Toast notification helper
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  toast.innerHTML = `<span class="toast-message">${message}</span>`;

  el.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// An error a failed push already explained is not shown a second time.
function showError(err) {
  if (!err.reported) showToast(t('toastErrorMessage', { message: err.message }), 'error');
}

// Low-level API caller
// Set while the browser would ask the visitor first and nobody pressed connect.
let psWaitsForVisitor = false;

function psErrorText(error) {
  const { certain, reasons } = failureReasons({ code: error.code, url: error.url, pageUrl: location.href, browser: readBrowser() });
  const texts = reasons.map((key) => t(key, { url: error.url }));
  return certain ? texts[0] : [t('psMaybe', { url: error.url }), ...texts].join('\n• ');
}

// The line under the address in both connection forms.
function showConnectionHelp(text = '', tone = 'error') {
  document.querySelectorAll('.connection-help').forEach((node) => {
    node.textContent = text;
    node.dataset.tone = tone;
    node.hidden = !text;
  });
}

// On every page, until the visitor connects or puts it off.
let connectNoticePutOff = false;
function showConnectNotice(code) {
  const notice = document.getElementById('connect-notice');
  const wanted = (code === 'ask' || code === 'denied') && !connectNoticePutOff && state.autoSync;
  notice.hidden = !wanted;
  if (wanted) setI18nText(document.getElementById('connect-notice-text'), code === 'ask' ? 'connectNotice' : 'psDenied');
  document.getElementById('btn-notice-connect').hidden = code === 'denied';
}

async function renderTourPermission() {
  const status = crossesInwards(location.href, state.apiUrl) ? await permissionStatus(state.apiUrl) : null;
  const line = document.getElementById('tour-permission');
  if (line) line.textContent = state.isConnected ? t('online') : t(`tourPermission_${status?.state || 'unknown'}`);
}

// The connect button of the tour, with how it stands beside it.
function tourConnection() {
  const box = document.createElement('div');
  const { ios, mobile } = readBrowser();
  box.innerHTML = `<div class="tour-connect"><button type="button" class="btn btn-sm btn-primary">${t('tourConnect')}</button><span id="tour-permission" role="status"></span></div>
    <div class="connection-help" role="status" hidden></div>
    ${mobile ? `<p>${t(ios ? 'tourApple' : 'tourPhone')}</p>` : ''}`;
  box.querySelector('button').addEventListener('click', connectNow);
  // Only after the card is on the page.
  queueMicrotask(renderTourPermission);
  return box;
}

const TOUR_SEEN = 'gac_srtool_tour_seen';
function startTour(from = 0) {
  localStorage.setItem(TOUR_SEEN, 'true');
  const step = (number, more = {}) => ({ title: t(`tour${number}Title`), text: t(`tour${number}Text`), ...more });
  return runTour(document.getElementById('tour'), [
    step(1, { before: () => document.querySelector('.tab-btn[data-tab="tab-avatars"]').click() }),
    step(2, { target: '#server-mode-select' }),
    step(3, { target: '#btn-open-settings', extra: tourConnection }),
    step(4, { target: '.avatar-card' }),
    step(5, { target: '#sync-status' }),
    step(6, { target: '.tab-btn[data-tab="tab-settings"]' })
  ], t, from);
}

// How to import, shown the first time the JSON page is opened.
const JSON_GUIDE_SEEN = 'gac_srtool_json_guide_seen';
function startJsonGuide() {
  const dialog = document.getElementById('tour');
  if (dialog.open) return undefined;
  localStorage.setItem(JSON_GUIDE_SEEN, 'true');
  const step = (number, target, source) => ({
    title: t(`jsonGuide${number}Title`),
    text: t(`jsonGuide${number}Text`),
    target,
    before: source && (() => showImportPanel(document.getElementById(`import-tab-${source}`)))
  });
  return runTour(dialog, [
    step(1, '.import-tabs', 'enka'),
    step(2, '#card-enka-import', 'enka'),
    step(3, '#card-hoyolab-import', 'hoyolab'),
    step(4, '#card-fribbels-import', 'fribbels'),
    step(5, '.json-actions'),
    step(6, '#card-build-picker')
  ], t).then(() => showImportPanel(document.getElementById('import-tab-enka')));
}

function connectNow() {
  document.getElementById('connect-notice').hidden = true;
  resetPushServerState();
  return refreshStatus({ ask: true }).finally(renderTourPermission);
}

// psFetch with errors a player can act on.
async function psRequest(url, options, settings) {
  try {
    const res = await psFetch(url, options, {
      ...settings,
      onPrompt: () => {
        showConnectionHelp(t('psPromptNow'), 'info');
        showToast(t('psPromptNow'), 'info');
      }
    });
    psWaitsForVisitor = false;
    showConnectNotice();
    showConnectionHelp();
    return res;
  } catch (error) {
    if (!(error instanceof PsError)) throw error;
    psWaitsForVisitor = error.code === 'ask';
    showConnectNotice(error.code);
    error.message = psErrorText(error);
    showConnectionHelp(error.message, psWaitsForVisitor ? 'info' : 'error');
    throw error;
  }
}

// `ask`: the visitor did this, so the browser may ask for permission. Reads run
// by themselves too, so the ones behind a button have to say so.
async function apiCall(endpoint, method = 'GET', data = null, { ask = method !== 'GET' } = {}) {
  const cleanBase = state.apiUrl.replace(/\/+$/, '');
  const url = `${cleanBase}${endpoint}`;

  const options = {
    method,
    cache: method === 'GET' ? 'no-store' : 'default',
    headers: {
      'Content-Type': 'application/json',
      'X-GaC-Srtool': '1'
    }
  };

  if (data && (method === 'POST' || method === 'PUT')) {
    options.body = JSON.stringify(data);
  }

  const res = await psRequest(url, options, { timeoutMs: 6000, ask });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  const reply = JSON.parse(res.text);
  if (method === 'GET' && reply?.data?.avatars) reply.data = withoutOdyssey(reply.data);
  return reply;
}

// FireflyGo transport. Firefly_Srtools exposes a single POST /sync endpoint and
// has no CORS preflight handling, so no custom headers are sent here.
async function fireflyRequest(body, { timeoutMs = 8000, ask = true } = {}) {
  const url = fireflySyncUrl(state.apiUrl);
  try {
    const res = await psRequest(url, {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body ?? {})
    }, { timeoutMs, ask });
    const { text } = res;
    let parsed = null;
    if (text) {
      try { parsed = JSON.parse(text); } catch (e) { parsed = null; }
    }
    if (!res.ok) {
      const serverMessage = parsed && typeof parsed === 'object'
        ? (typeof parsed.message === 'string' && parsed.message) || (typeof parsed.error === 'string' && parsed.error) || ''
        : '';
      throw new Error(fireflyServerMessage(serverMessage) || `HTTP ${res.status}: ${res.statusText}`);
    }
    const problem = fireflyReplyProblem(parsed, text);
    if (problem) throw new Error(problem);
    return parsed || {};
  } catch (err) {
    if (err.code === 'timeout') err.message = `${t('fireflyTimeout')} ${err.message}`;
    throw err;
  }
}

function fireflyServerMessage(message) {
  return /player data is not loaded yet/i.test(message || '') ? t('fireflyPlayerNotLoaded') : (message || '');
}

function fireflyReplyKindLabel(kind) {
  return kind === 'sdk-fallback' ? t('fireflyReplySdkFallback') : t('fireflyReplyUnknown');
}

// A real FireflyGo /sync reply carries { status, message, extra_data, warnings,
// stats } and may report a failure in the body while HTTP says 200. Servers
// without /sync answer with an SDK fallback ({ retcode: 0, message: 'OK' }) or
// an HTML page. Both used to be reported as "connected" although nothing was
// saved; see inspectFireflyReply in firefly.js.
function fireflyReplyProblem(parsed, text) {
  const verdict = inspectFireflyReply(parsed, text);
  if (verdict.kind === 'ok') return '';
  if (verdict.kind === 'error') return fireflyServerMessage(verdict.message) || t('fireflyRequestFailed');
  return t('fireflyNotSyncServer', { kind: fireflyReplyKindLabel(verdict.kind) });
}

function setFireflyConnected(connected) {
  state.fireflyConnected = connected;
  setConnectionStatus(connected, connected ? '' : t('offline'));
}

// The connect probe: no `data` key, so FireflyGo only reports its state and
// returns the current extra_data without overwriting the save file.
async function probeFirefly({ silent = false, auto = false, ask = !auto } = {}) {
  let result;
  try {
    result = await fireflyRequest({ username: '', password: '' }, { timeoutMs: auto ? 2500 : 8000, ask });
  } catch (err) {
    setFireflyConnected(false);
    throw err;
  }
  setFireflyConnected(true);

  const extra = normalizeExtraData(result?.extra_data);
  // The server holds the real settings, so an automatic connect loads them too,
  // unless the form has edits that were not sent yet.
  if (extra && !(auto && fireflyExtrasDirty)) {
    state.fireflyExtraData = extra;
    persistFireflyExtra(extra);
    renderFireflyExtras({ force: !auto });
  }

  const warnings = Array.isArray(result?.warnings)
    ? result.warnings.filter(w => typeof w === 'string' && w.trim())
    : [];
  if (!silent) {
    if (warnings.length) {
      showToast(warnings.join(' • '), 'warning');
    } else {
      showToast(t('fireflyProbeSuccess'), 'success');
    }
  }
  return result;
}

// RobinSR transport. Its sdkserver exposes a single POST /srtools endpoint
// whose CORS layer only allows Content-Type, so no custom headers are sent.
// The server answers HTTP 200 for every handled request and reports failures
// in the body ({ message, status: 500 }); a body serde rejects comes back as a
// plain-text 4xx that names the offending field.
function robinReplyKindLabel(kind) {
  return kind === 'sdk-fallback' ? t('fireflyReplySdkFallback') : t('fireflyReplyUnknown');
}

function robinReplyProblem(parsed) {
  const kind = classifyRobinReply(parsed);
  if (kind === 'ok') return '';
  if (kind === 'error') {
    return t('robinServerError', { message: typeof parsed?.message === 'string' && parsed.message ? parsed.message : `status ${parsed?.status}` });
  }
  return t('robinNotSrtoolsServer', { kind: robinReplyKindLabel(kind) });
}

async function robinRequest(body, { timeoutMs = 8000, ask = true } = {}) {
  const url = robinSrtoolsUrl(state.apiUrl);
  try {
    const res = await psRequest(url, {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body ?? {})
    }, { timeoutMs, ask });
    const { text } = res;
    let parsed = null;
    if (text) {
      try { parsed = JSON.parse(text); } catch (e) { parsed = null; }
    }
    if (!res.ok) {
      const detail = (parsed && typeof parsed.message === 'string' && parsed.message) || text.trim().slice(0, 200);
      throw new Error(detail ? t('robinServerError', { message: detail }) : `HTTP ${res.status}: ${res.statusText}`);
    }
    const problem = robinReplyProblem(parsed);
    if (problem) throw new Error(problem);
    return parsed;
  } catch (err) {
    if (err.code === 'timeout') err.message = `${t('robinTimeout')} ${err.message}`;
    // A server that crashes on the save answers without CORS headers, which
    // looks the same as no answer. One that still takes an empty request is up.
    if (err.code === 'network' && body?.data && await robinRequest({}, { timeoutMs: 2500, ask: false }).then(() => true, () => false)) {
      throw new Error(t('robinSaveRejected'));
    }
    throw err;
  }
}

function setRobinConnected(connected) {
  state.robinConnected = connected;
  setConnectionStatus(connected, connected ? '' : t('offline'));
}

// The connect probe: no `data` key, so RobinSR answers OK without touching
// freesr-data.json.
async function probeRobin({ silent = false, auto = false, ask = !auto } = {}) {
  try {
    const result = await robinRequest({}, { timeoutMs: auto ? 2500 : 8000, ask });
    setRobinConnected(true);
    if (!silent) showToast(t('robinProbeSuccess'), 'success');
    return result;
  } catch (err) {
    setRobinConnected(false);
    throw err;
  }
}

const maxEnergyOf = (avatarId) => AVATAR_METADATA[avatarId]?.stats?.energy;

// What leaves the app (sync and download) carries every character.
const outgoingFreesr = (freesr = state.fullFreesrData) =>
  exportSave(freesr, { avatars: AVATAR_METADATA, pathOf: avatarPath, target: gameTarget });

// The IDs of the game version the visitor's server runs; null sends everything.
const GAME_TARGET_KEY = 'gac_srtool_game_target';
let gameTarget = null;
try { gameTarget = JSON.parse(localStorage.getItem(GAME_TARGET_KEY)); } catch { /* unreadable: send everything */ }

// RobinSR and ppSR start a Calyx battle without saying who opened it, so the
// visitor picks that character. Kept in this browser: a save has no field for it.
const OPENER_KEY = 'gac_srtool_opener';
const battleOpener = () => Number(localStorage.getItem(OPENER_KEY)) || 0;

// The battle background, for RobinSR and ppSR. It is not part of a room, so it
// stays when another one is applied.
const SCENE_KEY = 'gac_srtool_battle_scene';
const battleScene = () => sceneById(localStorage.getItem(SCENE_KEY))?.id || 0;

function renderSceneChoice() {
  const section = monsterElement('section', 'scene-choice');
  const current = sceneById(battleScene());
  const button = monsterElement('button', 'monster-choice-button');
  button.type = 'button';
  button.append(monsterElement('span', '', current ? sceneName(current, getCurrentLanguage(), t) : t('sceneDefault')),
    monsterElement('span', 'monster-choice-change', t(current ? 'monsterPickerChange' : 'monsterPickerOpen')));
  button.addEventListener('click', async () => {
    const picked = await pickScene({ currentId: battleScene(), language: getCurrentLanguage(), t });
    if (picked === null) return;
    localStorage.setItem(SCENE_KEY, String(picked));
    const next = renderSceneChoice();
    section.replaceWith(next);
    next.querySelector('button').focus();
    if (await tryPushOrCacheFreesr() && state.autoSync) showToast(t('sceneSaved'), 'success');
  });
  section.append(monsterElement('h3', 'monster-settings-picker-title', t('sceneTitle')), button, monsterElement('p', 'card-subtitle', t('sceneHint')));
  return section;
}

// --- One character out of many, by face ---
const characterFace = (id) => `<img src="${getAvatarIconSrc(id)}" onerror="handleAvatarImgError(this, ${id})" alt="" loading="lazy">`;

/** Lets the visitor pick one of `ids`: the ID, 0 for `none`, or null when closed. */
function pickCharacter({ title, ids, selected = 0, none = '' }) {
  const dialog = document.getElementById('character-picker');
  const search = document.getElementById('character-picker-search');
  const list = document.getElementById('character-picker-list');
  document.getElementById('character-picker-title').textContent = title;
  search.value = '';
  const names = ids.map((id) => [id, getAvatarInfo(id)]).sort((a, b) => a[1].name.localeCompare(b[1].name, getCurrentLanguage()));
  const draw = () => {
    const query = search.value.trim().toLowerCase();
    const shown = names.filter(([id]) => !query || avatarMatches(id, query));
    list.innerHTML = [
      none && !query ? `<button type="button" class="character-choice" data-id="0" aria-pressed="${!selected}"><span class="character-choice-none" aria-hidden="true">–</span><strong>${escapeHtml(none)}</strong></button>` : '',
      ...shown.map(([id, info]) => `<button type="button" class="character-choice" data-id="${id}" aria-pressed="${id === selected}">${characterFace(id)}<span><strong>${escapeHtml(info.name)}</strong><small>${escapeHtml(`${info.element} · ${info.path}`)}</small></span></button>`)
    ].join('') || `<p>${escapeHtml(t('characterPickerEmpty'))}</p>`;
  };
  draw();
  return new Promise((resolve) => {
    search.oninput = draw;
    list.onclick = (event) => {
      const choice = event.target.closest('[data-id]');
      if (!choice) return;
      resolve(Number(choice.dataset.id));
      dialog.close();
    };
    // Not the close event: a busy page can deliver it late, after the window was
    // opened again, and it would then cancel that pick.
    dialog.oncancel = () => resolve(null);
    document.getElementById('btn-character-picker-cancel').onclick = () => {
      resolve(null);
      dialog.close();
    };
    dialog.showModal();
    list.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'center' });
  });
}

// A button that shows who is picked.
function showPickedCharacter(button, id, none = '') {
  button.innerHTML = id ? `${characterFace(id)}<span>${escapeHtml(getAvatarInfo(id).name)}</span>` : `<span>${escapeHtml(none)}</span>`;
}

// Beside each part of the open character that acts on whoever opened the battle.
function renderOpenerChoices(avatarId) {
  const cone = (state.fullFreesrData?.lightcones || []).find((lc) => lc.equip_avatar === Number(avatarId));
  const uses = openerUses(avatarId, cone?.item_id);
  const opener = battleOpener();
  const picked = AVATAR_METADATA[opener] && opener !== Number(avatarId) ? opener : 0;
  for (const box of document.querySelectorAll('[data-opener]')) {
    const use = box.dataset.opener;
    box.hidden = !uses.includes(use);
    box.replaceChildren();
    if (box.hidden) continue;
    const label = t(use === 'talent' ? 'openerPartner' : 'openerLabel');
    box.append(monsterElement('span', 'form-label', label));
    if (state.serverMode !== 'robin') {
      box.append(monsterElement('p', '', t('openerOnlyRobin')));
      continue;
    }
    const button = monsterElement('button', 'picked-character');
    button.type = 'button';
    showPickedCharacter(button, picked, t(use === 'technique' ? 'openerNone' : 'openerHighestBreak'));
    button.setAttribute('aria-label', `${label}: ${button.textContent}`);
    button.addEventListener('click', () => chooseOpener(avatarId, label, use));
    box.append(button, monsterElement('p', '', t({ talent: 'openerHintPartner', cone: 'openerHintCone' }[use] || 'openerHint')));
  }
}

async function chooseOpener(avatarId, title, use) {
  const picked = await pickCharacter({
    title, selected: battleOpener(), none: t(use === 'technique' ? 'openerNone' : 'openerHighestBreak'),
    ids: Object.keys(AVATAR_METADATA).map(Number).filter((id) => id !== Number(avatarId))
  });
  if (picked === null) return;
  localStorage.setItem(OPENER_KEY, String(picked));
  renderOpenerChoices(avatarId);
  document.querySelector(`[data-opener="${use}"] button`)?.focus();
  if (await tryPushOrCacheFreesr() && state.autoSync) showToast(t('openerSaved'), 'success');
}

// The save as RobinSR and ppSR read it. An Odyssey stage brings the season's
// Fortune and the enhancements of the team; without the tables it is sent as it is.
async function robinSave(freesr, options) {
  const stage = Number(freesr?.battle_config?.stage_id);
  if (isOdysseyStage(stage)) {
    const catalog = await ensureFireflyEndgameCatalog();
    const group = catalog?.modes?.horiz?.groups?.find((entry) => entry.levels.some((level) => level.sides.some((side) => side.stageId === stage)));
    freesr = withIseesOdyssey(freesr, group, savedOdyssey()?.team);
  }
  const { bossRoom } = await loadMonsterList();
  return buildRobinPayload(freesr, { ...options, bossRoom });
}

// Push the local FreeSR snapshot to RobinSR (POST /srtools).
async function pushRobinSync({ silent = false } = {}) {
  try {
    const result = await robinRequest({ data: await robinSave(outgoingFreesr().freesr, { opener: battleOpener(), scene: battleScene() }) });
    setRobinConnected(true);
    if (!silent) showToast(t('robinSyncSuccess'), 'success');
    return result;
  } catch (err) {
    setRobinConnected(false);
    throw err;
  }
}

// March7thHoney transport. POST /sr-tools takes { username, password, data? };
// a body without `data` only checks the account. Failures can arrive inside an
// HTTP 200, so the body is inspected as well (see inspectMarch7thReply).
function readStoredCredential(kind, key) {
  try {
    return (kind === 'session' ? sessionStorage : localStorage).getItem(key) || '';
  } catch (e) {
    return '';
  }
}

function storeMarch7thCredentials() {
  try {
    localStorage.setItem('gac_srtool_m7_user', state.march7thUser);
    // Never written to localStorage: it is gone when the tab closes.
    sessionStorage.setItem('gac_srtool_m7_pass', state.march7thPass);
  } catch (e) {
    console.warn('Could not store the March7thHoney login:', e);
  }
}

function march7thReplyProblem(parsed, text) {
  const verdict = inspectMarch7thReply(parsed, text);
  if (verdict.kind === 'ok') return '';
  if (verdict.kind === 'error') return t('march7thServerError', { message: verdict.message || t('fireflyRequestFailed') });
  return t('march7thNotServer');
}

async function march7thRequest(buildBody, { timeoutMs = 8000, ask = true, url = march7thUrl(state.apiUrl) } = {}) {
  if (!state.march7thUser.trim() || !state.march7thPass) throw new Error(t('march7thNeedLogin'));
  try {
    const res = await psRequest(url, {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildBody({ username: state.march7thUser.trim(), password: state.march7thPass }))
    }, { timeoutMs, ask });
    const { text } = res;
    let parsed = null;
    if (text) {
      try { parsed = JSON.parse(text); } catch (e) { parsed = null; }
    }
    if (!res.ok) {
      const detail = (parsed && typeof parsed === 'object' && ((typeof parsed.error === 'string' && parsed.error) || (typeof parsed.message === 'string' && parsed.message)))
        || text.trim().slice(0, 200);
      throw new Error(detail && !detail.startsWith('<') ? t('march7thServerError', { message: detail }) : `HTTP ${res.status}: ${res.statusText}`);
    }
    const problem = march7thReplyProblem(parsed, text);
    if (problem) throw new Error(problem);
    return parsed || {};
  } catch (err) {
    if (err.code === 'timeout') err.message = `${t('march7thTimeout')} ${err.message}`;
    throw err;
  }
}

// Runs one chat command as the player and returns what the server printed.
async function march7thCommand(command) {
  logToConsole(command, 'CMD');
  try {
    const result = await march7thRequest((login) => ({ ...login, command }), { url: march7thConsoleUrl(state.apiUrl) });
    const output = String(result.output || result.message || '').trim();
    logToConsole(output, 'NET');
    return output;
  } catch (err) {
    if (/player offline/i.test(err.message)) err.message = t('march7thPlayerOffline');
    else if (/^HTTP 404/.test(err.message)) err.message = t('march7thNoConsole');
    logToConsole(err.message, 'ERR');
    throw err;
  }
}

// The server's own command list, once for each account.
let march7thCommands = { key: '', list: [] };
async function loadMarch7thCommands() {
  const key = `${state.apiUrl} ${state.march7thUser}`;
  if (march7thCommands.key === key || !state.march7thUser.trim() || !state.march7thPass) return;
  march7thCommands = { key, list: [] };
  try {
    const result = await march7thRequest((login) => login, { url: march7thConsoleUrl(state.apiUrl, MARCH7TH_CATALOG_PATH), ask: false });
    march7thCommands.list = result.data?.commands || [];
    if (document.activeElement === el.consoleCmdInput) renderGMCommandSuggestions();
  } catch (err) {
    // Commands still run without the list; the next focus asks for it again.
    march7thCommands.key = '';
  }
}

// The team goes to the Calyx, which first needs the room of the web switched on.
async function applyMarch7thTeam() {
  const command = march7thLineupCommand(state.statusData?.lineups);
  if (command.endsWith('reset')) return showToast(t('march7thTeamEmpty'), 'warning');
  try {
    await trackedPush(() => pushMarch7thSync({ silent: true }), sendBuildsNow);
    await march7thCommand('/calyx on');
    showToast(t('march7thServerError', { message: await march7thCommand(command) }), 'info');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function resetMarch7thTeam() {
  await quickClearLineup();
  try {
    showToast(t('march7thServerError', { message: await march7thCommand(march7thLineupCommand()) }), 'info');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function setMarch7thConnected(connected) {
  state.march7thConnected = connected;
  setConnectionStatus(connected, connected ? '' : t('offline'));
}

// The connect probe: no `data`, so the server only checks the account.
async function probeMarch7th({ silent = false, auto = false, ask = !auto } = {}) {
  try {
    const result = await march7thRequest((login) => buildMarch7thBody(login), { timeoutMs: auto ? 2500 : 8000, ask });
    setMarch7thConnected(true);
    if (!silent) showToast(t('march7thProbeSuccess'), 'success');
    return result;
  } catch (err) {
    setMarch7thConnected(false);
    throw err;
  }
}

// Push the local FreeSR snapshot to March7thHoney (POST /sr-tools).
async function pushMarch7thSync({ silent = false } = {}) {
  try {
    const result = await march7thRequest((login) => buildMarch7thBody(login, withTeamBuffs(outgoingFreesr().freesr)));
    setMarch7thConnected(true);
    if (!silent) showToast(t('march7thSyncSuccess'), 'success');
    return result;
  } catch (err) {
    setMarch7thConnected(false);
    throw err;
  }
}

// Push-only servers have no read endpoint, so "connected" only means the last
// probe or push worked. Probe (write-free) whenever we are not connected, so the
// indicator corrects itself without pressing Test connection, for example when
// the server starts after the page loaded.
let pushServerProbe = null;
function autoProbePushServer({ ask = false } = {}) {
  if (pushServerProbe) return pushServerProbe;
  let probe = null;
  if (state.serverMode === 'firefly' && !state.fireflyConnected) probe = probeFirefly({ silent: true, auto: true, ask });
  else if (state.serverMode === 'robin' && !state.robinConnected) probe = probeRobin({ silent: true, auto: true, ask });
  // Only probe with a login on file: an empty one would just be refused.
  else if (state.serverMode === 'march7th' && !state.march7thConnected && state.march7thUser && state.march7thPass) probe = probeMarch7th({ silent: true, auto: true, ask });
  if (!probe) return null;
  pushServerProbe = probe.catch((error) => {
    if (ask) showToast(error.message, 'error');
  }).finally(() => { pushServerProbe = null; });
  return pushServerProbe;
}

// A changed address or an explicit refresh must be checked again from scratch.
function resetPushServerState() {
  state.fireflyConnected = false;
  state.robinConnected = false;
  state.march7thConnected = false;
}

// API check: calls every endpoint this page reads in the current mode and
// shows what each one actually answered (status, time, server error text).
const API_CHECKS = {
  gac: [
    { path: '/api/status', method: 'GET' },
    { path: '/api/freesr', method: 'GET' },
    { path: '/api/persistent', method: 'GET' },
    { path: '/api/monster-settings/catalog', method: 'GET' },
    { path: '/api/monster-settings/aa-round', method: 'GET' },
    { path: '/api/aha-help', method: 'GET' },
    { path: '/api/time-mod', method: 'GET' },
    { path: '/api/battle_report', method: 'GET' }
  ],
  firefly: [
    { path: '/sync', method: 'POST', body: { username: '', password: '' }, firefly: true }
  ],
  robin: [
    { path: '/srtools', method: 'POST', body: {}, robin: true }
  ],
  march7th: [
    { path: '/sr-tools', method: 'POST', march7th: true }
  ]
};

function apiCheckBodyError(parsed, text) {
  if (parsed && typeof parsed === 'object') {
    if (typeof parsed.error === 'string' && parsed.error) return parsed.error;
    if (Number(parsed.status) >= 400) return typeof parsed.message === 'string' ? parsed.message : `status ${parsed.status}`;
    if (parsed.ok === false || parsed.success === false) return typeof parsed.message === 'string' ? parsed.message : 'ok=false';
    return '';
  }
  return '';
}

async function runOneApiCheck(base, check) {
  const url = check.firefly ? fireflySyncUrl(base) : check.robin ? robinSrtoolsUrl(base) : check.march7th ? march7thUrl(base) : `${base}${check.path}`;
  const t0 = performance.now();
  try {
    const res = await psRequest(url, {
      method: check.method,
      cache: 'no-store',
      headers: (check.firefly || check.robin || check.march7th) ? { 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json', 'X-GaC-Srtool': '1' },
      body: check.march7th
        ? JSON.stringify(buildMarch7thBody({ username: state.march7thUser.trim(), password: state.march7thPass }))
        : check.body ? JSON.stringify(check.body) : undefined
    }, { timeoutMs: 6000, ask: true });
    const ms = Math.round(performance.now() - t0);
    const { text } = res;
    let parsed = null;
    try { parsed = text ? JSON.parse(text) : null; } catch (e) { parsed = null; }
    let problem = '';
    if (!res.ok) {
      problem = apiCheckBodyError(parsed, text) || text.slice(0, 160) || res.statusText;
    } else if (check.firefly) {
      problem = fireflyReplyProblem(parsed, text);
    } else if (check.robin) {
      problem = robinReplyProblem(parsed);
    } else if (check.march7th) {
      problem = march7thReplyProblem(parsed, text);
    } else {
      problem = apiCheckBodyError(parsed, text);
      if (problem) problem = t('apiCheckServerError', { message: problem });
    }
    return { ...check, url, status: res.status, ms, ok: !problem, detail: problem };
  } catch (err) {
    return { ...check, url, status: 0, ms: Math.round(performance.now() - t0), ok: false, detail: t('apiCheckNoReply', { message: err.message }) };
  }
}

async function runApiCheck() {
  const list = document.getElementById('api-check-results');
  const summary = document.getElementById('api-check-summary');
  const button = document.getElementById('btn-api-check');
  if (!list || !summary) return;
  const base = completeAddress(el.settingApiUrl?.value || state.apiUrl);
  const checks = API_CHECKS[state.serverMode] || API_CHECKS.gac;
  if (button) button.disabled = true;
  summary.textContent = t('apiCheckRunning');
  summary.dataset.state = 'running';
  list.innerHTML = '';
  const results = await Promise.all(checks.map((check) => runOneApiCheck(base, check)));
  const passed = results.filter((r) => r.ok).length;
  summary.textContent = t('apiCheckSummary', { ok: passed, total: results.length });
  summary.dataset.state = passed === results.length ? 'ok' : 'error';
  list.innerHTML = results.map((r) => `
    <li class="api-check-row" data-state="${r.ok ? 'ok' : 'error'}">
      <span class="api-check-icon">${r.ok ? '' : ''}</span>
      <code class="api-check-path">${escapeHtml(r.method)} ${escapeHtml(r.path)}</code>
      <span class="api-check-meta">${r.status ? `HTTP ${r.status}` : '—'} · ${r.ms} ms · ${escapeHtml(r.ok ? t('apiCheckOk') : t('apiCheckFail'))}</span>
      ${r.detail ? `<div class="api-check-detail">${escapeHtml(r.detail)}</div>` : ''}
    </li>`).join('');
  if (button) button.disabled = false;
}

// The endgame catalog is checked once per connection, not on every lease renewal.
let endgameCheckedThisConnection = false;
// Lets GaCy GO use the custom battle for as long as this page is open.
const toolSession = createToolSession({
  post: async () => {
    const result = await apiCall('/api/tool-session', 'POST', { connected: true, client: 'GaC-Srtool' }, { ask: false });
    if (!endgameCheckedThisConnection) {
      endgameCheckedThisConnection = true;
      syncEndgameCatalog({ auto: true });
    }
    return result;
  },
  end: (base) => navigator.sendBeacon(`${base}/api/tool-session`, JSON.stringify({ connected: false, client: 'GaC-Srtool' })),
  onChange: () => document.getElementById('monster-custom-session')?.replaceWith(makeCustomSessionStatus())
});
window.addEventListener('pagehide', () => toolSession.close());
// A browser slows down or stops the timers of a page behind a full-screen game.
const renewWhenVisible = () => { if (!document.hidden) toolSession.renew(); };
document.addEventListener('visibilitychange', renewWhenVisible);
// Back from the browser's page cache, where leaving had ended the session.
window.addEventListener('pageshow', (event) => { if (event.persisted) refreshStatus(); });

function makeCustomSessionStatus() {
  const on = toolSession.status === 'on';
  const line = monsterElement('p', on ? 'custom-session' : 'custom-session stage-choice-warning', t(on ? 'customSessionOn' : toolSession.status === 'unsupported' ? 'customSessionUnsupported' : 'customSessionOff'));
  line.id = 'monster-custom-session';
  line.setAttribute('role', 'status');
  return line;
}

// One push status shared by every server mode. The header chip reads it, so a
// failed push stays visible (with Retry) after its toast has faded. Declared
// before setConnectionStatus, which runs during startup.
const syncStatus = { state: 'idle', at: null, error: '', retry: null };
el.btnSyncRetry?.addEventListener('click', () => (syncStatus.retry || sendBuildsNow)());
// Edits made in the character editor show on the roster as soon as it closes.
const characterEditor = el.modalCharTitle?.closest('.modal-overlay');
if (characterEditor) {
  let editorWasOpen = false;
  new MutationObserver(() => {
    const open = characterEditor.classList.contains('active');
    if (editorWasOpen && !open && state.activeTab === 'tab-avatars') renderAvatarsGrid();
    editorWasOpen = open;
  }).observe(characterEditor, { attributes: true, attributeFilter: ['class'] });
}
// The Bulk menu closes once one of its actions is chosen.
document.querySelectorAll('.bulk-menu button').forEach(btn => {
  btn.addEventListener('click', () => { btn.closest('details').open = false; });
});

// Update connection status UI
function setConnectionStatus(connected, extraText = '') {
  const connectionChanged = state.isConnected !== connected;
  // Only the GaCy GO gateway has it.
  if (!modeSupports('toolSession', state.serverMode)) toolSession.close();
  else if (connected) toolSession.open(state.apiUrl.replace(/\/+$/, ''));
  else toolSession.lost();
  state.isConnected = connected;
  if (connectionChanged && !connected) {
    endgameCheckedThisConnection = false;
    resetEndgameSync();
  }
  // FireflyGo's endgame picker is local-only, so only GaCy needs a reload here.
  if (connectionChanged && state.serverMode === 'gac' && state.activeTab === 'tab-monster-settings') loadMonsterSettings();
  updateCameraSaveStatus();
  updateTimeSaveStatus();
  if (connected) {
    el.statusDot.classList.add('connected');
    el.connectionStatusText.textContent = extraText || t('online');
    el.connectionStatusText.style.color = 'var(--accent-green)';
    if (el.lblConsoleConnStatus) {
      setI18nText(el.lblConsoleConnStatus, 'consoleConnOnline');
      el.lblConsoleConnStatus.style.color = 'var(--accent-green)';
    }
  } else {
    el.statusDot.classList.remove('connected');
    el.connectionStatusText.textContent = psWaitsForVisitor ? t('psTapToConnect') : extraText || t('offline');
    el.connectionStatusText.style.color = 'var(--ink-2)';
    if (el.lblConsoleConnStatus) {
      setI18nText(el.lblConsoleConnStatus, 'consoleConnOffline');
      el.lblConsoleConnStatus.style.color = 'var(--text-muted)';
    }
  }
  // Every connection badge reads the same state, so none can claim "live" offline.
  if (el.badgeVersion) {
    setI18nText(el.badgeVersion, connected ? 'apiLive' : 'apiOffline');
    el.badgeVersion.dataset.state = connected ? 'online' : 'offline';
  }
  if (el.badgeAnalystStatus?.dataset.idle === '1') renderAnalystIdleBadge();
  // Push-only servers never "connect"; only GaCy edits made offline stay local.
  const editsStayLocal = !state.autoSync || (!connected && !modeSupports('pushOnly', state.serverMode));
  if (editsStayLocal && syncStatus.state !== 'failed') {
    setSyncStatus('local');
  } else if (!editsStayLocal && syncStatus.state === 'local') {
    setSyncStatus('idle');
  }
}

// Set a node's text from a translation key and record the key, so the next
// applyTranslations() pass re-renders the current state instead of a stale one.
function setI18nText(node, key) {
  node.setAttribute('data-i18n', key);
  node.textContent = t(key);
}

// Helper to get element CSS class
// Canonical element & path maps (handles English and all 13 supported languages)
const CANONICAL_ELEMENTS = {
  physical: 'Physical', fire: 'Fire', ice: 'Ice', lightning: 'Lightning',
  wind: 'Wind', quantum: 'Quantum', imaginary: 'Imaginary', thunder: 'Lightning'
};

const CANONICAL_PATHS = {
  destruction: 'Destruction', hunt: 'Hunt', 'the hunt': 'Hunt', erudition: 'Erudition',
  harmony: 'Harmony', nihility: 'Nihility', preservation: 'Preservation',
  abundance: 'Abundance', remembrance: 'Remembrance', elation: 'Elation'
};

// Names and icons of paths and elements that are newer than this code.
const GAME_ENUMS = await loadGameData('enums.json');
registerSyncedEnums(GAME_ENUMS);
registerSkillPoints(AVATAR_METADATA);
for (const [table, group] of [[CANONICAL_ELEMENTS, GAME_ENUMS.elements], [CANONICAL_PATHS, GAME_ENUMS.paths]]) {
  for (const [value, entry] of Object.entries(group || {})) {
    for (const name of [value, ...Object.values(entry.names || {})]) table[name.trim().toLowerCase()] ??= value;
  }
}
const enumIconSrc = (group, value) => `assets/${GAME_ENUMS[group]?.[value]?.icon || `${group}/${value}.png`}`;

// Filter choices. Paths and elements that only exist in the synced game data
// (new in the current version) are added after the known ones.
const withSynced = (known, key, ...tables) => [...new Set([
  ...known, ...tables.flatMap(table => Object.values(table).map(meta => meta[key])).filter(Boolean)
])];
const GAME_PATHS = withSynced(
  ['Destruction', 'Hunt', 'Erudition', 'Harmony', 'Nihility', 'Preservation', 'Abundance', 'Remembrance', 'Elation'],
  'path', AVATAR_METADATA, LIGHTCONE_METADATA
);
const GAME_ELEMENTS = withSynced(
  ['Fire', 'Ice', 'Lightning', 'Wind', 'Physical', 'Quantum', 'Imaginary'], 'element', AVATAR_METADATA
);

// Labels a filter's options in the current language and adds missing ones.
function translateFilterOptions(select, values, translate) {
  const selected = select.value;
  values.forEach(value => {
    let option = Array.from(select.options).find(entry => entry.value === value);
    if (!option) {
      option = new Option(value, value);
      select.add(option);
    }
    option.textContent = translate(value);
  });
  select.value = selected;
}

// Dynamically index all translated element and path strings across languages
for (const langKey in TRANSLATIONS) {
  const tr = TRANSLATIONS[langKey];
  if (tr.elements) {
    for (const [enKey, locVal] of Object.entries(tr.elements)) {
      if (locVal) CANONICAL_ELEMENTS[String(locVal).trim().toLowerCase()] = enKey;
    }
  }
  if (tr.paths) {
    for (const [enKey, locVal] of Object.entries(tr.paths)) {
      if (locVal) CANONICAL_PATHS[String(locVal).trim().toLowerCase()] = (enKey === 'The Hunt' ? 'Hunt' : enKey);
    }
  }
}

function normalizeElement(elem) {
  if (!elem) return 'Physical';
  return CANONICAL_ELEMENTS[String(elem).trim().toLowerCase()] || elem;
}

function normalizePath(p) {
  if (!p) return 'Destruction';
  return CANONICAL_PATHS[String(p).trim().toLowerCase()] || (p === 'The Hunt' ? 'Hunt' : p);
}

function getElementClass(elem) {
  const canonical = normalizeElement(elem);
  const map = {
    Fire: 'elem-fire',
    Ice: 'elem-ice',
    Lightning: 'elem-lightning',
    Wind: 'elem-wind',
    Physical: 'elem-physical',
    Quantum: 'elem-quantum',
    Imaginary: 'elem-imaginary'
  };
  return map[canonical] || 'elem-physical';
}

// Render Element Icon HTML (Official Star Rail Game Icon)
function getElementIconHtml(element, size = 20) {
  if (!element) return '';
  const canonical = normalizeElement(element);
  const elemClass = getElementClass(canonical);
  return `<span class="icon-badge element-icon-badge ${elemClass}" title="${element}">
    <img src="${enumIconSrc('elements', canonical)}"
         alt="${element}"
         style="width: ${size}px; height: ${size}px;"
         onerror="if(this.src.indexOf('StarRailRes')===-1){this.src='https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/element/${canonical === 'Lightning' ? 'Thunder' : canonical}.png';}else{this.parentElement.hidden=true;}">
  </span>`;
}

// A set without captured affix groups remains browse-only.
let relicClientCapture = null;
const relicCaptureReady = fetch('./assets/relic-client-capture.json')
  .then(response => response.ok ? response.json() : null)
  .then(data => { relicClientCapture = data; })
  .catch(error => console.warn('Client relic capture unavailable', error));
function canCreateRelicSet(setId) {
  const meta = RELIC_SET_METADATA[setId];
  if (meta?.clientCaptureRequired) {
    const rows = relicClientCapture?.relics?.filter(row => Number(row.SetID) === Number(setId)) || [];
    return [5, 6].every(slot => rows.some(row => Number(row.Type) === slot &&
      relicClientCapture.main_affixes?.some(affix => affix.GroupID === row.MainAffixGroup) &&
      relicClientCapture.sub_affixes?.some(affix => affix.GroupID === row.SubAffixGroup)));
  }
  return meta?.creationAvailable !== false;
}
function isCapturedMainAffixValid(setId, slot, mainAffixId) {
  if (!RELIC_SET_METADATA[setId]?.clientCaptureRequired) return true;
  const relic = relicClientCapture?.relics?.find(row => Number(row.SetID) === Number(setId) && Number(row.Type) === Number(slot));
  return !!relic && relicClientCapture.main_affixes.some(row => row.GroupID === relic.MainAffixGroup && row.AffixID === Number(mainAffixId));
}

function areCapturedSubAffixesValid(setId, slot, mainAffixId, subAffixes) {
  if (!RELIC_SET_METADATA[setId]?.clientCaptureRequired) return true;
  const relic = relicClientCapture?.relics?.find(row => Number(row.SetID) === Number(setId) && Number(row.Type) === Number(slot));
  if (!relic) return false;
  const main = relicClientCapture.main_affixes.find(row => row.GroupID === relic.MainAffixGroup && row.AffixID === Number(mainAffixId));
  if (!main) return false;
  const ids = new Set();
  return subAffixes.every(sub => {
    const id = Number(sub.sub_affix_id);
    const row = relicClientCapture.sub_affixes.find(entry => entry.GroupID === relic.SubAffixGroup && entry.AffixID === id);
    if (!row || row.Property === main.Property || ids.has(id)) return false;
    ids.add(id);
    return true;
  });
}

// Official in-game property icons (same set used by the overview tab)
function getRelicImage(setId, slot = 5) {
  return localImage(RELIC_SET_METADATA[setId]?.setIcon || RELIC_SET_METADATA[setId]?.images?.[slot] || RELIC_SET_METADATA[setId]?.images?.[5] || `https://cdn.jsdelivr.net/gh/Mar-7th/StarRailRes@master/icon/relic/${setId}.png`);
}
function getLightconeIconSrc(id) {
  return localImage(LIGHTCONE_METADATA[id]?.images?.thumbnail || `https://static.nanoka.cc/assets/hsr/lightconemediumicon/${id}.webp`);
}

const STAT_PROPERTY_ICON_CDN = 'https://cdn.jsdelivr.net/gh/Mar-7th/StarRailRes@master/icon/property';
function getStatIconHtml(iconName, size = 15, alt = '') {
  if (!iconName) return '';
  return `<img class="showcase-stat-icon" src="${localImage(`${STAT_PROPERTY_ICON_CDN}/${iconName}.png`)}" alt="${alt}" width="${size}" height="${size}" style="width:${size}px;height:${size}px;">`;
}

// Render Path Icon HTML (Official Star Rail Game Icon)
function getPathIconHtml(path, size = 20) {
  if (!path) return '';
  const canonical = normalizePath(path);
  return `<span class="icon-badge path-icon-badge" title="${path}">
    <img src="${enumIconSrc('paths', canonical)}"
         alt="${path}"
         style="width: ${size}px; height: ${size}px;"
         onerror="if(this.src.indexOf('StarRailRes')===-1){this.src='https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/${canonical}.png';}else{this.parentElement.hidden=true;}">
  </span>`;
}

function updateEquipmentFilterExtraOptions() {
  if (!el.eqFilterExtra) return;
  const selected = el.eqFilterExtra.value || 'all';
  if (state.eqActiveSubtab === 'relic') {
    const slots = [
      ['head', 1], ['hands', 2], ['body', 3],
      ['feet', 4], ['sphere', 5], ['rope', 6]
    ];
    el.eqFilterExtra.innerHTML = `<option value="all">${t('filterAllRelicSlots')}</option>${slots.map(([slot, id]) => {
      const key = `relicSlot${slot.charAt(0).toUpperCase()}${slot.slice(1)}`;
      return `<option value="${id}">${id} - ${t(key)}</option>`;
    }).join('')}`;
  } else {
    el.eqFilterExtra.innerHTML = `<option value="all">${t('filterAllTypes')}</option>${GAME_PATHS.map(path => `<option value="${path}">${translatePath(path)}</option>`).join('')}`;
  }
  if (Array.from(el.eqFilterExtra.options).some(option => option.value === selected)) {
    el.eqFilterExtra.value = selected;
  }
}

// Update filter dropdown options to current language
function updateFilterDropdownTranslations() {
  if (el.avatarFilterElement) {
    if (el.avatarFilterElement.options[0]) {
      el.avatarFilterElement.options[0].textContent = t('filterAllElements') || 'ทุกธาตุ';
    }
    translateFilterOptions(el.avatarFilterElement, GAME_ELEMENTS, translateElement);
    const chips = document.getElementById('avatar-element-chips');
    GAME_ELEMENTS.forEach(element => {
      let chip = chips?.querySelector(`[data-element="${element}"]`);
      if (!chips || (chip && !chip.dataset.synced)) return;
      if (!chip) {
        chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'element-chip';
        chip.dataset.element = element;
        chip.dataset.synced = 'true';
        chip.setAttribute('aria-pressed', 'false');
        if (GAME_ENUMS.elements?.[element]?.icon) {
          chip.innerHTML = `<img src="${enumIconSrc('elements', element)}" alt="" width="22" height="22">`;
        }
        chips.append(chip);
      }
      const name = translateElement(element);
      chip.title = name;
      chip.setAttribute('aria-label', name);
      if (!chip.querySelector('img')) chip.textContent = name;
    });
  }

  if (el.avatarFilterPath) {
    if (el.avatarFilterPath.options[0]) {
      el.avatarFilterPath.options[0].textContent = t('filterAllPaths') || 'ทุกประเภท';
    }
    translateFilterOptions(el.avatarFilterPath, GAME_PATHS, translatePath);
  }

  const addLcFilter = document.getElementById('add-lc-filter-path');
  if (addLcFilter) {
    if (addLcFilter.options[0]) addLcFilter.options[0].textContent = t('filterAllPaths') || 'ทุกสาย';
    translateFilterOptions(addLcFilter, GAME_PATHS, translatePath);
  }

  const lcPickerFilter = document.getElementById('lc-picker-filter-path');
  if (lcPickerFilter) {
    if (lcPickerFilter.options[0]) lcPickerFilter.options[0].textContent = t('filterAllPaths') || 'ทุกสาย';
    if (lcPickerFilter.options[1]) lcPickerFilter.options[1].textContent = t('filterSamePath') || 'สายเดียวกัน';
    translateFilterOptions(lcPickerFilter, GAME_PATHS, translatePath);
  }

  document.querySelectorAll('[data-superimposition-rank]').forEach((option) => {
    option.textContent = t('superimpositionRank', { rank: option.value });
  });
  document.querySelectorAll('#lc-picker-rank option').forEach((option) => {
    option.textContent = t('superimpositionRank', { rank: option.value });
  });
  document.querySelectorAll('[data-relic-slot]').forEach((option) => {
    const slotKey = option.dataset.relicSlot;
    const slotLabel = t(`relicSlot${slotKey.charAt(0).toUpperCase()}${slotKey.slice(1)}`);
    option.textContent = `${option.value}: ${slotLabel}`;
  });

  updateEquipmentFilterExtraOptions();

  const dict = TRANSLATIONS[getCurrentLanguage()] || TRANSLATIONS.en || TRANSLATIONS.th;
  if (el.persistentMcSelect && dict.tbOptions) {
    const curVal = el.persistentMcSelect.value;
    TRAILBLAZER_FORMS.forEach(form => {
      let option = Array.from(el.persistentMcSelect.options).find(entry => entry.value === form.key);
      if (!option) {
        option = new Option(form.key, form.key);
        el.persistentMcSelect.add(option);
      }
      // "Trailblazer (Male) - Harmony" gives the wording for forms without a text of their own.
      const prefix = String(dict.tbOptions[`${form.gender}Harmony`] || '').split(' - ')[0];
      if (!dict.tbOptions[form.key]) option.textContent = `${prefix} - ${translatePath(form.path)}`;
    });
    Array.from(el.persistentMcSelect.options).forEach(opt => {
      if (dict.tbOptions[opt.value]) {
        opt.textContent = dict.tbOptions[opt.value];
      }
    });
    el.persistentMcSelect.value = curVal;
  }

  if (el.persistentMarchSelect && dict.marchOptions) {
    const curVal = el.persistentMarchSelect.value;
    Array.from(el.persistentMarchSelect.options).forEach(opt => {
      if (dict.marchOptions[opt.value]) {
        opt.textContent = dict.marchOptions[opt.value];
      }
    });
    el.persistentMarchSelect.value = curVal;
  }
}

// Robust Dual Storage (IndexedDB + localStorage fallback)
const DB_NAME = 'GaCSrtoolDB';
const DB_STORE = 'cache_store';

function openIDB() {
  return new Promise((resolve) => {
    if (!window.indexedDB) {
      resolve(null);
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE);
      }
    };
    request.onsuccess = (e) => resolve(e.target.result);
    request.onerror = () => resolve(null);
  });
}

async function idbSet(key, value) {
  try {
    const db = await openIDB();
    if (db) {
      return new Promise((resolve) => {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).put(value, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
  } catch (e) {}
  return false;
}

async function idbGet(key) {
  try {
    const db = await openIDB();
    if (db) {
      return new Promise((resolve) => {
        const tx = db.transaction(DB_STORE, 'readonly');
        const req = tx.objectStore(DB_STORE).get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      });
    }
  } catch (e) {}
  return null;
}

async function idbDelete(key) {
  try {
    const db = await openIDB();
    if (db) {
      return new Promise((resolve) => {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).delete(key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
  } catch (e) {}
  return false;
}

async function idbClear() {
  try {
    const db = await openIDB();
    if (db) {
      return new Promise((resolve) => {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
  } catch (e) {}
  return false;
}

// Storage Cache Handlers for Offline & Upload Persistence
async function saveFreesrCache(data) {
  if (!data) return;
  try {
    // 1. Primary: IndexedDB (handles large multi-MB FreeSR files easily)
    await idbSet('gac_srtool_freesr_cache', data);
  } catch (e) {
    console.warn('Failed to save freesr cache to IndexedDB:', e);
  }

  // 2. Secondary: localStorage
  try {
    localStorage.setItem('gac_srtool_freesr_cache', JSON.stringify(data));
  } catch (e) {
    console.warn('localStorage quota exceeded for freesr cache, safely persisted in IndexedDB:', e);
  }
  updateCacheUsageDisplay();
}

async function savePersistentCache(data) {
  if (!data) return;
  try {
    await idbSet('gac_srtool_persistent_cache', data);
  } catch (e) {
    console.warn('Failed to save persistent cache to IndexedDB:', e);
  }

  try {
    localStorage.setItem('gac_srtool_persistent_cache', JSON.stringify(data));
  } catch (e) {
    console.warn('localStorage quota exceeded for persistent cache, safely persisted in IndexedDB:', e);
  }
  updateCacheUsageDisplay();
}

// FireflyGo data-in-game.json structure and path mappings (from FFGO dumps)
const DEFAULT_DATA_GAME = {
  leader: 0,
  lineups: {
    "0": 1506,
    "1": 1502,
    "2": 1511,
    "3": 1503
  },
  position: {
    x: 8000,
    z: 1550,
    y: 715,
    rot_y: 131000
  },
  scene: {
    plane_id: 80112,
    floor_id: 80112001,
    entry_id: 801120102,
    map_rotation_group_id: 0
  },
  player_outfit: [ 1003 ],
  char_path: {
    main: 8010,
    march_7: 1224
  },
  char_enhanced: {
    "1004": 1,
    "1005": 0,
    "1006": 1,
    "1102": 1,
    "1205": 1,
    "1212": 1,
    "1217": 1,
    "1306": 1,
    "1307": 1,
    "1310": 1
  }
};

// Built from the character data, so a new Trailblazer path appears by itself.
const TRAILBLAZER_FORMS = trailblazerForms();
const FIREFLY_MC_MAP = Object.fromEntries(TRAILBLAZER_FORMS.map(form => [form.key, form.id]));
const FIREFLY_MC_REVERSE_MAP = Object.fromEntries(TRAILBLAZER_FORMS.map(form => [form.id, form.key]));
const FIREFLY_MARCH_MAP = {
  'MarchPreservation': 1001,
  'MarchHunt': 1224
};
const FIREFLY_MARCH_REVERSE_MAP = {
  1001: 'MarchPreservation',
  1224: 'MarchHunt'
};

async function saveDataGameCache(data) {
  if (!data) return;
  try {
    await idbSet('gac_srtool_datagame_cache', data);
  } catch (e) {
    console.warn('Failed to save data-in-game cache to IndexedDB:', e);
  }
  try {
    localStorage.setItem('gac_srtool_datagame_cache', JSON.stringify(data));
  } catch (e) {
    console.warn('localStorage quota exceeded for data-in-game cache:', e);
  }
  updateCacheUsageDisplay();
}

async function loadCachedStorageData() {
  try {
    buildProfiles = await idbGet(PROFILES_KEY) || {};
    buildPresets = await idbGet(PRESETS_KEY) || null;
    jsonBackups = await idbGet(JSON_BACKUP_KEY) || {};
    renderPresets();
    renderJsonUndo();
    let cachedFreesr = await idbGet('gac_srtool_freesr_cache');
    if (!cachedFreesr) {
      const raw = localStorage.getItem('gac_srtool_freesr_cache');
      if (raw) cachedFreesr = JSON.parse(raw);
    }
    if (cachedFreesr) {
      state.fullFreesrData = cachedFreesr;
      if (cachedFreesr.avatars) {
        for (const aid in cachedFreesr.avatars) {
          const av = cachedFreesr.avatars[aid];
          const found = state.avatarsList.find(a => a.avatar_id === parseInt(aid, 10));
          if (found) {
            found.level = av.level || 80;
            found.promotion = av.promotion || 6;
            found.rank = av.data?.rank ?? 6;
          }
        }
      }
      if (cachedFreesr.lineups && (!state.statusData || !state.statusData.lineups)) {
        state.statusData = state.statusData || {};
        state.statusData.lineups = cachedFreesr.lineups;
      }
    }
  } catch (e) {
    console.warn('Failed to load cached freesr data:', e);
  }

  try {
    let cachedPersistent = await idbGet('gac_srtool_persistent_cache');
    if (!cachedPersistent) {
      const raw = localStorage.getItem('gac_srtool_persistent_cache');
      if (raw) cachedPersistent = JSON.parse(raw);
    }
    if (cachedPersistent) {
      state.persistentData = cachedPersistent;
      if (cachedPersistent.lineups && (!state.statusData || !state.statusData.lineups)) {
        state.statusData = state.statusData || {};
        state.statusData.lineups = cachedPersistent.lineups;
      }
    }
  } catch (e) {
    console.warn('Failed to load cached persistent data:', e);
  }

  try {
    let cachedDataGame = await idbGet('gac_srtool_datagame_cache');
    if (!cachedDataGame) {
      const raw = localStorage.getItem('gac_srtool_datagame_cache');
      if (raw) cachedDataGame = JSON.parse(raw);
    }
    if (cachedDataGame) {
      state.dataGameData = cachedDataGame;
      if (state.serverMode === 'firefly' && cachedDataGame.lineups && (!state.statusData || !state.statusData.lineups)) {
        state.statusData = state.statusData || {};
        state.statusData.lineups = cachedDataGame.lineups;
      }
    }
  } catch (e) {
    console.warn('Failed to load cached data-in-game data:', e);
  }
}

// Apply multi-language translations across UI
// The build a bug report came from, at the foot of the menu. version.json gets
// the commit when the site is deployed; the script number is always there.
let appVersion = null;
function renderAppVersion() {
  const button = document.getElementById('app-version');
  if (!button || !appVersion) return;
  const build = appVersion.commit || `app ${new URL(import.meta.url).searchParams.get('v')}`;
  button.textContent = t('appVersion', { version: appVersion.version, build });
  button.hidden = false;
}

// Extra motion is opt-in: styles.css only plays it under html[data-motion="on"].
function initMotionSetting() {
  const apply = on => { document.documentElement.dataset.motion = on ? 'on' : 'off'; };
  const toggle = document.getElementById('setting-motion');
  toggle.checked = localStorage.getItem('gac_srtool_motion') === 'on';
  apply(toggle.checked);
  toggle.addEventListener('change', () => {
    localStorage.setItem('gac_srtool_motion', toggle.checked ? 'on' : 'off');
    apply(toggle.checked);
  });
}

async function readLiveVersion() {
  const response = await fetch('./version.json', { cache: 'no-cache' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

// Edits that only live in a form of this page and would be lost with it.
function hasUnsentForms() {
  const { savedFingerprint } = state.monsterSettings;
  return (savedFingerprint && monsterWavesFingerprint() !== savedFingerprint)
    || cameraSettingsCache.dirty || timeSettingsCache.dirty || fireflyExtrasDirty
    || inventoryDirtyIds().length > 0
    || !!document.activeElement?.matches('textarea, input[type="text"], input[type="number"]');
}

async function reloadForUpdate() {
  // An open character is saved first; a server that hangs must not hold the update.
  if (el.modalAvatarDetail.classList.contains('active') && avatarFormState() !== savedAvatarForm) {
    await Promise.race([saveAvatarDetails(false).catch(() => {}), new Promise((resolve) => setTimeout(resolve, 3000))]);
  }
  location.reload();
}

// Everyone moves to the newest version: at once in a hidden tab, otherwise after a
// short notice, but never over a half-filled form.
let updateTimer = null;
function takeUpdate(latest) {
  document.getElementById('update-notice').hidden = false;
  if (updateTimer || !mayReloadFor(latest, sessionStorage)) return;
  const attempt = () => {
    if (hasUnsentForms()) {
      updateTimer = setTimeout(attempt, 15000);
      return;
    }
    markReloadedFor(latest, sessionStorage);
    reloadForUpdate();
  };
  updateTimer = setTimeout(attempt, document.hidden ? 0 : 10000);
}

async function initAppVersion() {
  try {
    appVersion = await readLiveVersion();
  } catch (error) {
    console.warn('Could not read version.json:', error);
    return;
  }
  renderAppVersion();
  document.getElementById('btn-update-reload').addEventListener('click', reloadForUpdate);
  watchForUpdate(appVersion, readLiveVersion, takeUpdate);
  document.getElementById('app-version')?.addEventListener('click', async () => {
    // Everything someone needs to paste into a bug report.
    const report = [
      document.getElementById('app-version').textContent,
      `app ${new URL(import.meta.url).searchParams.get('v')}`,
      `game data ${DATA_MANIFEST?.game?.latest || '?'}`,
      `server ${MODE_LABELS[state.serverMode]}`,
      navigator.userAgent
    ].join(' | ');
    try {
      await navigator.clipboard.writeText(report);
      showToast(t('toastVersionCopied'), 'success');
    } catch {
      // Clipboard access needs https or localhost; show the text to copy by hand.
      window.prompt(t('titleAppVersion'), report);
    }
  });
}

function renderUpdateLog() {
  const list = document.getElementById('update-log');
  const open = new Set([...list.querySelectorAll('details[open]')].map((item) => item.dataset.version));
  list.innerHTML = UPDATE_LOG.map(({ version, date }, index) => `
    <details data-version="${version}" ${list.children.length ? (open.has(version) ? 'open' : '') : (index ? '' : 'open')}>
      <summary><strong>${version}</strong> <time datetime="${date}">${new Date(`${date}T00:00`).toLocaleDateString(getCurrentLanguage(), { dateStyle: 'medium' })}</time></summary>
      <ul>${t(updateLogKey(version)).split('\n').map((change) => `<li>${escapeHtml(change)}</li>`).join('')}</ul>
    </details>`).join('');
}

// What changed since this browser was last here, at the bottom right.
const SEEN_VERSION_KEY = 'gac_srtool_seen_version';
let whatsNew = [];

function startWhatsNew() {
  const newest = UPDATE_LOG[0].version;
  // On a first visit everything is new, and the tour is on.
  if (!localStorage.getItem(TOUR_SEEN)) localStorage.setItem(SEEN_VERSION_KEY, newest);
  whatsNew = unseenVersions(localStorage.getItem(SEEN_VERSION_KEY));
  const close = () => {
    localStorage.setItem(SEEN_VERSION_KEY, newest);
    whatsNew = [];
    renderWhatsNew();
  };
  document.getElementById('btn-whats-new-close').addEventListener('click', close);
  document.getElementById('btn-whats-new-all').addEventListener('click', () => {
    close();
    document.querySelector('.tab-btn[data-tab="tab-settings"]').click();
    document.getElementById('update-log').closest('.card').scrollIntoView({ block: 'center' });
  });
  renderWhatsNew();
}

function renderWhatsNew() {
  const box = document.getElementById('whats-new');
  box.hidden = !whatsNew.length;
  if (box.hidden) return;
  document.getElementById('whats-new-title').textContent = t('whatsNew', { version: whatsNew[0].version });
  document.getElementById('whats-new-list').replaceChildren(...whatsNew.flatMap(({ version }) => t(updateLogKey(version)).split('\n')).map((change) => {
    const item = document.createElement('li');
    item.textContent = change;
    return item;
  }));
}

function applyTranslations() {
  renderAppVersion();
  renderUpdateLog();
  renderWhatsNew();
  setCommandLanguage(getCurrentLanguage());
  document.querySelectorAll('[data-i18n]').forEach(elem => {
    const key = elem.getAttribute('data-i18n');
    const val = t(key);
    if (val && val !== key) {
      elem.textContent = val;
      const equipmentIcons = {
        modalAddLcTitle: './assets/lightcones/22009-icon.webp',
        eqLcTitle: './assets/lightcones/22009-icon.webp',
        modalAddRelicTitle: './assets/relic-slots/1.png',
        eqRelicTitle: './assets/relic-slots/1.png'
      };
      if (equipmentIcons[key]) {
        const icon = document.createElement('img');
        icon.src = equipmentIcons[key];
        icon.alt = '';
        icon.className = 'game-inline-icon';
        elem.prepend(icon, ' ');
      }
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(elem => {
    const key = elem.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (val) elem.placeholder = val;
  });

  document.querySelectorAll('[data-i18n-title]').forEach(elem => {
    const key = elem.getAttribute('data-i18n-title');
    const val = t(key);
    if (val) elem.title = val;
  });

  document.querySelectorAll('[data-i18n-alt]').forEach(elem => {
    const key = elem.getAttribute('data-i18n-alt');
    const val = t(key);
    if (val) elem.alt = val;
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach(elem => {
    const key = elem.getAttribute('data-i18n-aria-label');
    const val = t(key);
    if (val) elem.setAttribute('aria-label', val);
  });

  // Update dynamic filter dropdown options
  updateFilterDropdownTranslations();

  // Update connection status text with new language
  setConnectionStatus(state.isConnected);
  document.getElementById('aha-help-options')?.setAttribute('aria-label', t('ahaHelpTitle'));

  // Update server mode badges & labels for current language
  setupServerModes();

  // Re-render team synergy in new language
  renderTeamSynergy(state.statusData?.lineups);

  renderLineup(state.statusData?.lineups);
  if (state.serverMode !== 'gac' || state.statusData?.ex_ranks || !state.connected) {
    renderExRanks(state.statusData?.ex_ranks);
  }
  renderNovaFlares();
  if (state.avatarsList.length > 0) {
    renderAvatarsGrid();
  }

  // Keep the equip-target chips and the avatar picker in the active language.
  renderEquipTargetDisplay('relic');
  renderEquipTargetDisplay('lc');
  if (el.modalAvatarAssign?.classList.contains('active')) {
    updateAvatarAssignCurrent();
    renderAvatarAssignGrid();
  }

  // The open build picker, or just the count on its button.
  if (document.getElementById('modal-build-picker').classList.contains('active')) renderBuildPicker();
  else updateBuildPickerCount();
  renderPresets();
  if (state.activeTab === 'tab-json') renderGameVersions();
  if (state.activeTab === 'tab-version-diff') openVersionDiff();

  // Keep the camera panel (mode cards, distance readout, save state) translated.
  renderCameraModeOptions();
  syncCameraUi();
  // Keep the time scale panel (readout, save state) in the active language.
  syncTimeUi();

  loadEquipment();
  if (analystState.currentReport) {
    renderDamageAnalyst();
  } else {
    renderEmptyDamageAnalyst();
  }
  updateDashboardBattleBanner();
  renderSyncStatus();
  updateDocumentTitle();
  renderGMCommandPreview();
  if (state.activeTab === 'tab-monster-settings') {
    renderMonsterSettings();
    if (state.serverMode === 'gac' && state.monsterSettings.activeMode === 'aha') loadAhaHelpSettings();
  } else renderEndgameSyncPanel();
  refreshOpenAvatarDetailModal();
}

// Re-localize the character detail modal while it is open so that names and
// dynamic content follow a language switch instead of keeping the old strings.
function refreshOpenAvatarDetailModal() {
  const modal = document.getElementById('modal-avatar-detail');
  if (!modal || !modal.classList.contains('active') || !state.selectedAvatarDetail) return;

  const aid = state.selectedAvatarDetail.avatar_id;
  const meta = getAvatarInfo(aid);

  if (el.modalCharTitle) el.modalCharTitle.textContent = `${t('modalTitleCharEdit')}: ${meta.name} (ID: ${aid})`;
  if (el.modalCharName) el.modalCharName.textContent = meta.name;
  if (el.modalCharMeta) {
    el.modalCharMeta.innerHTML = `
      ${getElementIconHtml(meta.element, 24)}
      ${getPathIconHtml(meta.path, 24)}
      <span class="avatar-badge-rarity rarity-${meta.rarity}" style="position: static;">★ ${meta.rarity}</span>
    `;
  }

  renderModalSwitcher(aid);

  const activeBtn = document.querySelector('.modal-subtab-btn.active');
  const activeTab = activeBtn?.getAttribute('data-modaltab') || 'modaltab-overview';
  const activeContent = document.getElementById(activeTab);
  const contentScroll = modal.querySelector('.modal-content')?.scrollTop ?? 0;
  const tabScroll = activeContent?.scrollTop ?? 0;

  // Lightcone section lives outside the sub-tabs, so refresh it explicitly.
  const equippedLc = (state.fullFreesrData?.lightcones || []).find(lc => lc.equip_avatar === aid);
  const activeLcId = equippedLc?.item_id || SIGNATURE_LIGHTCONES[aid] || 21001;
  populateModalChangeLcDropdown(meta.path);
  updateModalLcFullView(activeLcId, selectedLcRank || equippedLc?.rank || 5, equippedLc?.level || 80);
  renderModalEidolonPips(state.selectedAvatarDetail.rank ?? 6);
  renderModalExRank(aid);

  // Re-render every sub-tab so hidden tabs never keep strings from the old language.
  renderModalOverviewTab(aid);
  renderModalRelicsTab(aid);
  renderModalSkillsTab(aid);
  renderShowcaseCard(aid);
  renderCharacterBuildGuide(aid);

  switchModalSubtab(activeTab);

  const modalContent = modal.querySelector('.modal-content');
  if (modalContent) modalContent.scrollTop = contentScroll;
  if (activeContent) activeContent.scrollTop = tabScroll;
}

// Setup Language Selector
function setupLanguageSelector() {
  el.langSelect.innerHTML = '';
  SUPPORTED_LANGUAGES.forEach(lang => {
    const opt = document.createElement('option');
    opt.value = lang.code;
    opt.textContent = `${lang.flag} ${lang.name}`;
    if (lang.code === getCurrentLanguage()) {
      opt.selected = true;
    }
    el.langSelect.appendChild(opt);
  });

  el.langSelect.addEventListener('change', (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    applyTranslations();
    showToast(t('languageChanged', { language: SUPPORTED_LANGUAGES.find(l => l.code === newLang)?.name || newLang }), 'info');
  });
}

// The endgame room picker is shared by every push-only server that reads
// battle_config. Its intro texts name the server, so RobinSR and March7thHoney get their own keys.
function usesEndgamePicker() {
  return modeSupports('fireflyEndgame', state.serverMode);
}

function endgameTextKey(name) {
  const prefix = { robin: 'robinEndgame', march7th: 'march7thEndgame' }[state.serverMode] || 'ffEndgame';
  return `${prefix}${name}`;
}

// Server Mode Setup
// RobinSR and March7thHoney take pushes only: nothing can be read back, so
// code that would fetch from the server falls through to the browser cache.
function isRobinLikeMode() {
  return state.serverMode === 'robin' || state.serverMode === 'march7th';
}

let serverModesBound = false;

// Re-applies every mode-dependent piece of UI. Safe to call repeatedly (it is
// also called from applyTranslations so labels follow a language switch).
function applyModeDisplay(mode) {
  mode = normalizeMode(mode);
  const caps = modeCapabilities(mode);
  state.serverMode = mode;
  localStorage.setItem('gac_srtool_mode', mode);

  if (el.serverModeSelect) el.serverModeSelect.value = mode;
  if (el.settingServerMode) el.settingServerMode.value = mode;
  if (el.lblActiveMode) el.lblActiveMode.textContent = MODE_LABELS[mode];

  const setVisible = (node, visible) => {
    if (node) node.style.display = visible ? '' : 'none';
  };

  // Tabs that need an endpoint the selected backend does not implement.
  // The Monster Setting tab doubles as the FireflyGo endgame room picker, so
  // it stays visible for either capability.
  const monsterTabVisible = caps.monsterSettings || caps.fireflyEndgame;
  const dashboardTabVisible = caps.lineup || caps.sceneCard || caps.battleSummary || caps.gmConsole;
  setVisible(el.tabBtnDashboard, dashboardTabVisible);
  setVisible(el.tabBtnInventory, caps.inventory);
  setVisible(el.tabBtnMonsterSettings, monsterTabVisible);
  setVisible(el.tabBtnDamageAnalyst, caps.damageAnalyst);
  setVisible(el.tabBtnPersistent, caps.saveManager);
  setVisible(el.tabBtnExrank, caps.exranks);
  setVisible(el.tabBtnFireflyExtras, caps.extraData);
  // Each server keeps its own last-received stamp.
  if (syncStatus.state !== 'pending') syncStatus.state = 'idle';
  renderSyncStatus();

  // Cards/panels driven by GaCy-only endpoints.
  setVisible(el.cardLineup, caps.lineup);
  setVisible(document.getElementById('lineup-robin-note'), mode === 'robin');
  setVisible(document.getElementById('lineup-march7th-note'), mode === 'march7th');
  setVisible(document.getElementById('console-unstuck'), mode === 'gac');
  setVisible(document.getElementById('client-unstuck-status'), mode === 'gac');
  setI18nText(document.getElementById('console-subtitle'), mode === 'march7th' ? 'march7thConsoleSubtitle' : 'consoleSubtitle');
  if (el.consoleCmdInput) {
    const key = mode === 'march7th' ? 'march7thConsolePlaceholder' : 'consolePlaceholder';
    el.consoleCmdInput.setAttribute('data-i18n-placeholder', key);
    el.consoleCmdInput.placeholder = t(key);
  }
  setVisible(document.querySelector('.dash-column'), caps.sceneCard || caps.battleSummary);
  setVisible(el.cardServerStatus, caps.sceneCard);
  setVisible(el.cardGmConsole, caps.gmConsole);
  setVisible(el.cardBattleSummary, caps.battleSummary);
  setVisible(el.cardPersistentChars, caps.saveManager);
  setVisible(el.cardPersistentGlobal, caps.saveManager);
  setVisible(el.cardPersistentCamera, caps.saveManager);
  setVisible(el.cardPersistentTime, caps.saveManager);
  setVisible(el.cardFireflyExtras, caps.extraData);
  setVisible(el.march7thCredentials, caps.needsLogin);
  setVisible(el.btnQuickSyncPersistent, caps.saveManager);
  setVisible(el.btnSelectPersistent, caps.saveManager);
  setVisible(el.btnSelectDatagame, caps.jsonModes.includes('datagame'));

  if (el.tabBtnPersistent && caps.saveManager) {
    el.tabBtnPersistent.textContent = t('tabPersistentGaC');
  }
  if (el.badgePersistenceMode) {
    el.badgePersistenceMode.textContent = t(caps.extraData ? 'badgePersistenceFirefly'
      : caps.saveManager ? 'badgePersistenceGaC'
      : mode === 'march7th' ? 'badgePersistenceMarch7th' : 'badgePersistenceRobin');
    el.badgePersistenceMode.className = caps.saveManager ? 'badge-creative' : 'badge-super-tag';
  }
  if (el.apiUrlModeHint) {
    el.apiUrlModeHint.textContent = t(caps.extraData ? 'apiUrlHintFirefly'
      : mode === 'robin' ? 'apiUrlHintRobin'
      : mode === 'march7th' ? 'apiUrlHintMarch7th' : 'apiUrlHintGaC');
  }

  // Never leave a hidden tab selected.
  const hiddenTabs = [];
  if (!dashboardTabVisible) hiddenTabs.push('tab-dashboard');
  if (!caps.inventory) hiddenTabs.push('tab-inventory');
  if (!monsterTabVisible) hiddenTabs.push('tab-monster-settings');
  if (!caps.damageAnalyst) hiddenTabs.push('tab-damage-analyst');
  if (!caps.saveManager) hiddenTabs.push('tab-persistent');
  if (!caps.exranks) hiddenTabs.push('tab-exrank');
  if (!caps.extraData) hiddenTabs.push('tab-firefly-extras');
  const activeTabId = document.querySelector('.tab-btn.active')?.getAttribute('data-tab') || state.activeTab;
  if (hiddenTabs.includes(activeTabId)) {
    // Characters exists on every server, so it is the safe landing page.
    const charactersBtn = document.querySelector('.tab-btn[data-tab="tab-avatars"]');
    if (charactersBtn) charactersBtn.click();
  }

  // Only one backend's Monster Setting implementation is usable at a time.
  const gacMonster = document.getElementById('monster-settings-gac');
  const fireflyMonster = document.getElementById('monster-settings-firefly');
  if (gacMonster) gacMonster.hidden = !caps.monsterSettings;
  if (fireflyMonster) fireflyMonster.hidden = !caps.fireflyEndgame;
  // Point the intro texts at the keys for this server; data-i18n is updated
  // too so a language switch keeps the right wording.
  for (const [id, name] of [['ff-endgame-title', 'Title'], ['ff-endgame-description', 'Description'], ['ff-endgame-rule', 'Rule']]) {
    const node = document.getElementById(id);
    if (!node) continue;
    node.setAttribute('data-i18n', endgameTextKey(name));
    node.textContent = t(endgameTextKey(name));
  }

  // JSON editor: only offer file modes the backend can round-trip.
  if (!caps.jsonModes.includes(state.currentJsonMode)) {
    loadJsonData(caps.jsonModes[0] || 'freesr');
  }

  if (caps.extraData) renderFireflyExtras();
  if (monsterTabVisible && state.activeTab === 'tab-monster-settings') loadMonsterSettings();

  // Creative Mode is OPEN for all server modes.
  if (el.toggleCreativeMode) {
    el.toggleCreativeMode.disabled = false;
    el.toggleCreativeMode.checked = state.creativeMode;
  }
  if (el.badgeCreativeMode) {
    el.badgeCreativeMode.style.display = state.creativeMode ? 'inline-flex' : 'none';
  }
}

function setupServerModes() {
  const handleModeChange = (mode) => {
    const next = normalizeMode(mode);
    const changed = next !== state.serverMode;
    applyModeDisplay(next);
    if (!changed) {
      refreshStatus({ ask: true });
      return;
    }
    // FireflyGo is push-only, so its connection state must never carry over.
    state.fireflyConnected = false;
    state.robinConnected = false;
    state.march7thConnected = false;
    showToast(t('toastServerSwitched', { mode: MODE_LABELS[next] }), 'info');
    refreshStatus({ ask: true });
  };

  if (!serverModesBound) {
    serverModesBound = true;
    if (el.serverModeSelect) {
      el.serverModeSelect.addEventListener('change', (e) => handleModeChange(e.target.value));
    }
    if (el.settingServerMode) {
      el.settingServerMode.addEventListener('change', (e) => handleModeChange(e.target.value));
    }
  }

  applyModeDisplay(state.serverMode);
}

// Initialize Avatars Database: Populates all known avatars from metadata
function initAvatarsList(force = false) {
  // Prune any non-playable or CW-only avatars that might have been loaded
  state.avatarsList = state.avatarsList.filter(a => AVATAR_METADATA[a.avatar_id]);
  if (state.avatarsList.length > 0 && !force) {
    let missing = false;
    for (const aidStr in AVATAR_METADATA) {
      const aid = parseInt(aidStr, 10);
      if (!state.avatarsList.some(a => a.avatar_id === aid)) {
        state.avatarsList.push({
          avatar_id: aid,
          level: 80,
          promotion: 6,
          rank: 6
        });
        missing = true;
      }
    }
    if (missing) {
      state.avatarsList.sort((a, b) => b.avatar_id - a.avatar_id);
    }
    return;
  }
  const list = [];
  for (const aidStr in AVATAR_METADATA) {
    const aid = parseInt(aidStr, 10);
    list.push({
      avatar_id: aid,
      level: 80,
      promotion: 6,
      rank: 6
    });
  }
  list.sort((a, b) => b.avatar_id - a.avatar_id);
  state.avatarsList = list;
}


// Default lineup matching our persistent server data
const DEFAULT_LINEUP = { 0: 1511, 1: 1506, 2: 1502, 3: 1503 };

// RobinSR and March7thHoney fight with the team set in the game until the web
// sends one, so no team is shown there as if it had been chosen.
function defaultLineup() {
  return modeSupports('battleTeam', state.serverMode) ? { 0: 0, 1: 0, 2: 0, 3: 0 } : DEFAULT_LINEUP;
}

// RobinSR leaves a character out of the battle when the save does not have it.
// It replaces 8001 and 1001 with the path chosen in the game.
function missingInRobinSave(avatarId) {
  return state.serverMode === 'robin' && ![8001, 1001].includes(Number(avatarId))
    && !state.fullFreesrData?.avatars?.[avatarId];
}

// Refresh status from server
async function refreshStatus({ ask = false } = {}) {
  try {
    let data;
    if (state.serverMode === 'gac') {
      const isNewest = freesrFetch();
      const [status, freesr] = await Promise.all([
        apiCall('/api/status', 'GET', null, { ask }),
        apiCall('/api/freesr', 'GET', null, { ask }).catch(() => null)
      ]);
      data = status;
      // GAC status contains persistent settings and lineup only. Refresh the
      // FreeSR snapshot separately so the avatar editor shows the server's
      // latest skills/Trace values instead of a stale browser cache.
      if (freesr?.data && isNewest()) {
        state.fullFreesrData = freesr.data;
        resetReceivedBuilds();
        await saveFreesrCache(freesr.data);
      }
    } else {
      // FireflyGo (POST /sync) and RobinSR (POST /srtools) are push-only and
      // have no read endpoints, so the dashboard is rebuilt from the local
      // FreeSR snapshot and the ping loop never touches the network.
      // `state.fireflyConnected` / `state.robinConnected` track the last
      // explicit push result instead.
      // Not awaited: the dashboard must not wait for a slow or missing server.
      autoProbePushServer({ ask });
      const freesr = state.fullFreesrData;
      if (freesr) {
        data = {
          status: 200,
          avatar_count: Object.keys(freesr.avatars || {}).length,
          lightcone_count: (freesr.lightcones || []).length,
          relic_count: (freesr.relics || []).length,
          lineups: freesr.battle_config?.custom_battle_lineup || (state.serverMode === 'robin' && freesr.custom_battle_lineup) || defaultLineup(),
          ex_ranks: []
        };
      } else {
        data = {
          status: 200,
          avatar_count: 0,
          lightcone_count: 0,
          relic_count: 0,
          lineups: defaultLineup(),
          ex_ranks: []
        };
      }
    }

    state.statusData = data;
    setConnectionStatus(state.serverMode === 'firefly' ? state.fireflyConnected
      : state.serverMode === 'robin' ? state.robinConnected
      : state.serverMode === 'march7th' ? state.march7thConnected : true);

    el.lblApiUrl.textContent = state.apiUrl;
    el.statAvatars.textContent = data.avatar_count ?? state.avatarsList.length;
    el.statLightcones.textContent = data.lightcone_count ?? 0;
    el.statRelics.textContent = data.relic_count ?? 0;

    if (data.scene) {
      el.lblPlaneId.textContent = data.scene.plane_id || '-';
      el.lblFloorId.textContent = data.scene.floor_id || '-';
    }

    if (data.position) {
      const { x = 0, y = 0, z = 0 } = data.position;
      el.lblCoordinates.textContent = `X: ${x}, Y: ${y}, Z: ${z}`;
    }

    if (el.badgePersistenceMode) {
      if (state.serverMode === 'gac') {
        el.badgePersistenceMode.textContent = t('badgePersistenceGaC');
        el.badgePersistenceMode.className = 'badge-creative';
      } else if (state.serverMode === 'firefly') {
        el.badgePersistenceMode.textContent = t('badgePersistenceFirefly');
        el.badgePersistenceMode.className = 'badge-super-tag';
      } else if (state.serverMode === 'march7th') {
        el.badgePersistenceMode.textContent = t('badgePersistenceMarch7th');
        el.badgePersistenceMode.className = 'badge-super-tag';
      } else {
        el.badgePersistenceMode.textContent = t('badgePersistenceRobin');
        el.badgePersistenceMode.className = 'badge-super-tag';
      }
    }

    // Creative Mode is OPEN for all servers
    if (el.toggleCreativeMode) {
      el.toggleCreativeMode.disabled = false;
      el.toggleCreativeMode.checked = state.creativeMode;
      if (el.badgeCreativeMode) {
        el.badgeCreativeMode.style.display = state.creativeMode ? 'inline-flex' : 'none';
      }
    }

    renderLineup(data.lineups || defaultLineup());
    renderExRanks(data.ex_ranks || []);
    loadAvatars();
    if (analystState.currentReport) {
      renderDamageAnalyst();
      updateDashboardBattleBanner();
    }
  } catch (err) {
    if (state.serverMode === 'firefly') {
      setConnectionStatus(state.fireflyConnected);
    } else if (state.serverMode === 'robin') {
      setConnectionStatus(state.robinConnected);
    } else if (state.serverMode === 'march7th') {
      setConnectionStatus(state.march7thConnected);
    } else {
      setConnectionStatus(false, t('offline'));
    }
    if (ask) showToast(err.message, 'error');
    el.lblApiUrl.textContent = state.apiUrl;

    if (state.fullFreesrData) {
      const avCount = Object.keys(state.fullFreesrData.avatars || {}).length;
      const lcCount = (state.fullFreesrData.lightcones || []).length;
      const relicCount = (state.fullFreesrData.relics || []).length;
      el.statAvatars.textContent = avCount || state.avatarsList.length;
      el.statLightcones.textContent = lcCount;
      el.statRelics.textContent = relicCount;
    } else {
      el.statAvatars.textContent = state.avatarsList.length;
    }

    if (el.badgePersistenceMode) {
      if (state.serverMode === 'gac') {
        el.badgePersistenceMode.textContent = t('badgePersistenceGaC');
        el.badgePersistenceMode.className = 'badge-creative';
      } else if (state.serverMode === 'firefly') {
        el.badgePersistenceMode.textContent = t('badgePersistenceFirefly');
        el.badgePersistenceMode.className = 'badge-super-tag';
      } else if (state.serverMode === 'march7th') {
        el.badgePersistenceMode.textContent = t('badgePersistenceMarch7th');
        el.badgePersistenceMode.className = 'badge-super-tag';
      } else {
        el.badgePersistenceMode.textContent = t('badgePersistenceRobin');
        el.badgePersistenceMode.className = 'badge-super-tag';
      }
    }

    // Keep rendering with current or default lineup so UI is always functional
    renderLineup(state.statusData?.lineups || defaultLineup());
    loadAvatars();
  }
}

// Render party lineup cards
function renderLineup(lineups) {
  if (el.toggleCreativeMode) {
    el.toggleCreativeMode.checked = state.creativeMode;
    el.toggleCreativeMode.disabled = false;
  }
  if (el.badgeCreativeMode) {
    el.badgeCreativeMode.style.display = state.creativeMode ? 'inline-flex' : 'none';
  }

  el.lineupContainer.innerHTML = '';
  let currentLineup = lineups || state.statusData?.lineups || defaultLineup();

  // Handle array format if provided
  if (Array.isArray(currentLineup)) {
    const mapped = {};
    currentLineup.forEach((id, idx) => { mapped[idx] = id; });
    currentLineup = mapped;
  }

  // Determine slots to render
  let slotKeys = [];
  if (state.creativeMode) {
    slotKeys = Object.keys(currentLineup).map(k => parseInt(k, 10)).sort((a, b) => a - b);
    if (slotKeys.length === 0) slotKeys = [0];
  } else {
    slotKeys = [0, 1, 2, 3];
    // Every slot is sent, so those past the fourth stay in sight.
    if (modeSupports('battleTeam', state.serverMode)) {
      slotKeys.push(...Object.keys(currentLineup).map(Number).filter((slot) => slot > 3 && currentLineup[slot]).sort((a, b) => a - b));
    }
  }

  slotKeys.forEach(slot => {
    const avatarId = currentLineup[slot] || currentLineup[String(slot)] || 0;
    const slotCard = document.createElement('div');
    slotCard.className = `lineup-slot-card ${avatarId ? 'filled' : ''}`;
    slotCard.title = t('slotTooltip');
    // The slot opens the team picker, so it behaves as a button for keyboards too.
    slotCard.setAttribute('role', 'button');
    slotCard.tabIndex = 0;

    const removeSlotBtnHtml = state.creativeMode ? `
      <button type="button" class="btn-lineup-remove-slot" title="${t('deleteItem')}" aria-label="${t('deleteItem')}" data-slot="${slot}"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
    ` : '';

    if (avatarId === 0) {
      slotCard.innerHTML = `
        <div class="lineup-slot-num">${t('slot')} ${slot + 1}</div>
        ${removeSlotBtnHtml}
        <span class="lineup-slot-plus" aria-hidden="true"></span>
        <span class="lineup-slot-empty">${t('slotEmpty')}</span>
      `;
    } else {
      const info = getAvatarInfo(avatarId);
      const element = normalizeElement(info.rawElement || info.element).toLowerCase();
      const saved = state.fullFreesrData?.avatars?.[avatarId];
      const listed = state.avatarsList.find(a => a.avatar_id === avatarId);
      const level = saved?.level ?? listed?.level ?? 80;
      const rank = saved?.data?.rank ?? listed?.rank ?? 0;
      slotCard.style.setProperty('--entry-hl', `var(--hl-${element}, var(--hl-physical))`);
      slotCard.innerHTML = `
        <div class="lineup-slot-num">${t('slot')} ${slot + 1}</div>
        ${removeSlotBtnHtml}
        <img class="lineup-slot-img"
             src="${getAvatarIconSrc(avatarId)}"
             onerror="handleAvatarImgError(this, ${avatarId})"
             alt="">
        <span class="lineup-slot-name">${info.name}</span>
        <span class="entry-hl" aria-hidden="true"></span>
        <span class="entry-stats">${missingInRobinSave(avatarId) ? t('lineupNotInSave') : `LV ${level} · E${rank}`}</span>
        <span class="lineup-slot-icons">
          ${getElementIconHtml(info.element, 20)}
          ${getPathIconHtml(info.path, 20)}
        </span>
      `;
    }

    slotCard.addEventListener('click', (e) => {
      if (e.target.closest('.btn-lineup-remove-slot')) {
        e.stopPropagation();
        removeLineupSlot(slot);
        return;
      }
      openLineupPicker(slot);
    });
    slotCard.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === slotCard) {
        e.preventDefault();
        openLineupPicker(slot);
      }
    });
    el.lineupContainer.appendChild(slotCard);
  });

  // In Creative Mode: render "+ เพิ่ม Slot" button card
  if (state.creativeMode) {
    const addSlotCard = document.createElement('div');
    addSlotCard.className = 'lineup-slot-card lineup-add-slot-card';
    addSlotCard.title = t('btnAddSlot');
    addSlotCard.setAttribute('role', 'button');
    addSlotCard.tabIndex = 0;
    addSlotCard.innerHTML = `
      <span class="lineup-slot-plus" aria-hidden="true"></span>
      <span class="lineup-slot-empty">${t('btnAddSlot')}</span>
    `;
    addSlotCard.addEventListener('click', () => {
      addLineupSlot();
    });
    addSlotCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); addLineupSlot(); }
    });
    el.lineupContainer.appendChild(addSlotCard);
  }

  // Update Team Combat Synergy Analysis
  renderTeamSynergy(currentLineup);
}

// ==========================================
// Mini Battle Summary & Team Stats
// ==========================================
const ELEMENT_COLORS = {
  Physical: '#cbd5e1',
  Fire: '#ef4444',
  Ice: '#38bdf8',
  Lightning: '#c084fc',
  Thunder: '#c084fc',
  Wind: '#34d399',
  Quantum: '#818cf8',
  Imaginary: '#fbbf24'
};

function renderMiniBattleSummary() {
  if (!el.miniBattleAvatarsList) return;
  const report = analystState.currentReport;

  if (!report || !Array.isArray(report.avatars) || report.avatars.length === 0) {
    if (el.badgeMiniBattleStatus) {
      el.badgeMiniBattleStatus.textContent = t('miniNoBattleTitle');
      el.badgeMiniBattleStatus.style.background = 'rgba(156, 163, 175, 0.12)';
      el.badgeMiniBattleStatus.style.color = 'var(--text-muted)';
      el.badgeMiniBattleStatus.style.borderColor = 'rgba(156, 163, 175, 0.25)';
    }
    if (el.miniTotalDmg) el.miniTotalDmg.textContent = '-';
    if (el.miniTeamDps) el.miniTeamDps.textContent = '-';
    if (el.miniBreakDmg) el.miniBreakDmg.textContent = '-';
    if (el.miniBattleTurns) el.miniBattleTurns.textContent = '-';

    el.miniBattleAvatarsList.innerHTML = `
      <div style="background: rgba(0,0,0,0.25); border: 1px dashed rgba(255,255,255,0.1); border-radius: var(--radius-sm); padding: 0.85rem 1rem; text-align: center;">
        <div style="font-size: 1.35rem; margin-bottom: 0.25rem;"></div>
        <div style="font-size: 0.85rem; font-weight: 700; color: #fff;">${t('miniNoBattleTitle')}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.2rem;">
          ${t('miniNoBattleDesc')}
        </div>
        <div style="margin-top: 0.6rem; display: flex; justify-content: center; gap: 0.5rem; flex-wrap: wrap;">
          <button type="button" class="btn btn-sm btn-secondary" onclick="window.fetchLatestBattleReport(false)" style="font-size: 0.75rem; padding: 0.25rem 0.6rem;">
            ${t('miniBtnFetch')}
          </button>
          <button type="button" class="btn btn-sm btn-secondary" onclick="window.loadDemoBattleReport()">
            ${t('miniBtnDemo')}
          </button>
        </div>
      </div>
    `;
    return;
  }

  // Active Report
  const status = String(report.end_status || 'WIN').toUpperCase();
  const isLive = analystState.isLive || status === 'LIVE';
  const isWin = status === 'WIN';
  if (el.badgeMiniBattleStatus) {
    const statusKey = isLive ? 'analystStatusLive'
      : isWin ? 'analystStatusWin'
        : status === 'QUIT' ? 'analystStatusQuit' : 'analystStatusLose';
    const color = isLive || isWin ? 'var(--accent-green)' : status === 'QUIT' ? '#fbbf24' : '#f87171';
    el.badgeMiniBattleStatus.textContent = t(statusKey);
    el.badgeMiniBattleStatus.style.background = isLive || isWin ? 'rgba(52, 211, 153, 0.15)' : status === 'QUIT' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(239, 68, 68, 0.15)';
    el.badgeMiniBattleStatus.style.color = color;
    el.badgeMiniBattleStatus.style.borderColor = isLive || isWin ? 'rgba(52, 211, 153, 0.4)' : status === 'QUIT' ? 'rgba(245, 158, 11, 0.4)' : 'rgba(239, 68, 68, 0.4)';
  }

  const durationSec = report.cost_time || 0;
  const teamDps = durationSec > 0 ? (report.team_total_damage / durationSec) : 0;
  const orderedAvatars = orderBattleReportAvatars(report.avatars);
  const hasAvatarDamage = hasAvatarDamageData(orderedAvatars);
  const hasAvatarStats = hasAvatarBattleStatsData(orderedAvatars);
  let totalBreakDmg = 0;
  orderedAvatars.forEach(a => {
    totalBreakDmg += (a.total_break_damage || 0);
  });

  if (el.miniTotalDmg) el.miniTotalDmg.textContent = formatNumber(report.team_total_damage);
  if (el.miniTeamDps) el.miniTeamDps.textContent = `${formatNumber(Math.round(teamDps))}/s`;
  if (el.miniBreakDmg) el.miniBreakDmg.textContent = hasAvatarStats ? formatNumber(totalBreakDmg) : '—';
  if (el.miniBattleTurns) el.miniBattleTurns.textContent = `${t('analystTurnValue', { count: report.total_battle_turns || 0 })} (${formatDuration(durationSec)})`;

  el.miniBattleAvatarsList.innerHTML = `${hasAvatarDamage ? '' : `<div style="font-size: 0.72rem; color: var(--text-muted);">${t('analystShareUnavailable')}</div>`}${orderedAvatars.map(av => {
    const meta = getAvatarInfo(av.avatar_id);
    const elemColor = ELEMENT_COLORS[meta.element] || '#38bdf8';
    const pct = getAvatarDamagePercent(av, report.team_total_damage || 0, hasAvatarDamage);
    const iconUrl = getAvatarIconUrl(av.avatar_id);
    const rankStr = report.is_currency_wars ? (av.rank ? `${av.rank}★` : '1★') : (av.rank !== undefined ? `E${av.rank}` : '');
    const lvlStr = av.level ? `Lv.${av.level}` : '';
    const metaSub = [lvlStr, rankStr, translatePath(meta.path)].filter(Boolean).join(' • ');

    return `
      <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: var(--radius-sm); padding: 0.45rem 0.65rem; transition: background 0.2s ease;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; min-width: 0;">
            <img src="${iconUrl}" onerror="window.handleAvatarImgError(this, ${av.avatar_id})" style="width: 28px; height: 28px; border-radius: 50%; border: 1.5px solid ${elemColor}; object-fit: cover; flex-shrink: 0;" alt="${meta.name}">
            <div style="min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
              <div style="font-size: 0.825rem; font-weight: 700; color: #fff; line-height: 1.1;">${meta.name}</div>
              <div style="font-size: 0.675rem; color: var(--text-muted);">${metaSub}</div>
            </div>
          </div>
          <div style="text-align: right; flex-shrink: 0;">
            <span style="font-size: 0.875rem; font-weight: 800; color: ${elemColor}; font-family: monospace;">${hasAvatarDamage ? formatNumber(av.total_damage) : '—'}</span>
            <span style="font-size: 0.725rem; font-weight: 700; color: #fff; background: rgba(255,255,255,0.08); padding: 0.1rem 0.35rem; border-radius: 4px; margin-left: 0.35rem;">${pct === null ? '—' : `${pct.toFixed(1)}%`}</span>
          </div>
        </div>
        <div style="height: 5px; width: 100%; background: rgba(0,0,0,0.4); border-radius: 3px; overflow: hidden;">
          <div style="height: 100%; width: ${pct ?? 0}%; background: ${elemColor}; border-radius: 3px; transition: width 0.4s ease;"></div>
        </div>
      </div>
    `;
  }).join('')}`;
}

function hasAvatarDamageData(avatars) {
  return Array.isArray(avatars) && avatars.some(avatar =>
    Number(avatar?.total_damage) > 0 || Number(avatar?.damage_percent) > 0
  );
}

function hasAvatarBattleStatsData(avatars) {
  return Array.isArray(avatars) && avatars.some(avatar => {
    const scalarStats = [
      avatar?.total_damage, avatar?.total_damage_taken, avatar?.total_heal,
      avatar?.total_hp_recover, avatar?.total_shield, avatar?.total_shield_taken,
      avatar?.total_break_damage, avatar?.total_turns, avatar?.extra_turns,
      avatar?.die_times, avatar?.revive_times, avatar?.break_times
    ];
    const damageProperties = [
      avatar?.attack_type_damage, avatar?.attack_type_break_damage,
      avatar?.attack_type_max_damage
    ];
    return scalarStats.some(value => Number(value) > 0)
      || damageProperties.some(properties => properties && Object.values(properties).some(value => Number(value) > 0))
      || (Array.isArray(avatar?.skill_times) && avatar.skill_times.length > 0);
  });
}

function hasAvatarDamageBreakdownData(avatar) {
  const damageTypes = avatar?.attack_type_damage;
  return Number(avatar?.total_break_damage) > 0
    || (damageTypes && Object.keys(damageTypes).length > 0);
}

function hasAvatarMaxHitData(avatar) {
  const maxDamage = avatar?.attack_type_max_damage;
  return Boolean(maxDamage && Object.values(maxDamage).some(value => Number(value) > 0));
}

function getAvatarDamagePercent(avatar, teamDamage, available) {
  if (!available) return null;
  const reportedPercent = Number(avatar?.damage_percent);
  const damage = Math.max(0, Number(avatar?.total_damage) || 0);
  const percent = Number.isFinite(reportedPercent) && (reportedPercent > 0 || damage === 0)
    ? reportedPercent
    : teamDamage > 0 ? (damage / teamDamage) * 100 : 0;
  return Math.max(0, Math.min(100, percent));
}

function renderTeamSynergy(lineups) {
  const currentLineup = lineups || state.statusData?.lineups || defaultLineup();

  // Extract active character IDs
  const activeIds = [];
  for (const slot in currentLineup) {
    const aid = parseInt(currentLineup[slot], 10);
    if (aid && aid > 0 && !activeIds.includes(aid)) {
      activeIds.push(aid);
    }
  }

  let totalLevel = 0;
  let totalEidolon = 0;
  let lcCount = 0;
  let fullRelicCount = 0;

  activeIds.forEach(aid => {
    const av = state.fullFreesrData?.avatars?.[aid];
    const lvl = av?.level || 80;
    const rank = av?.data?.rank ?? (state.avatarsList.find(a => a.avatar_id === aid)?.rank ?? 0);

    totalLevel += lvl;
    totalEidolon += rank;

    // LC check
    const hasLc = (state.fullFreesrData?.lightcones || []).some(l => l.equip_avatar === aid);
    if (hasLc) lcCount++;

    // Relics check (count how many relics equipped)
    const relCount = (state.fullFreesrData?.relics || []).filter(r => r.equip_avatar === aid).length;
    if (relCount >= 6) fullRelicCount++;
  });

  const count = activeIds.length || 1;
  const avgLevel = activeIds.length ? (totalLevel / count).toFixed(1) : '-';
  const avgEidolon = activeIds.length ? `E${(totalEidolon / count).toFixed(1)}` : '-';

  // Metrics
  if (el.synergyAvgLevel) el.synergyAvgLevel.textContent = activeIds.length ? `Lv.${avgLevel}` : '-';
  if (el.synergyAvgEidolon) el.synergyAvgEidolon.textContent = avgEidolon;
  if (el.synergyLcReady) el.synergyLcReady.textContent = activeIds.length ? `${lcCount}/${activeIds.length}` : '-';
  if (el.synergyRelicReady) el.synergyRelicReady.textContent = activeIds.length ? `${fullRelicCount}/${activeIds.length}` : '-';

  renderMiniBattleSummary();
}

// ==========================================
// GM Command Dispatcher & Live Log Console
// ==========================================
const consoleState = {
  history: [],
  historyIndex: -1,
  maxLogs: 200,
  suggestions: [],
  suggestionIndex: -1
};

let consoleCatalogs = {};
let cwItemName = () => '';
let consoleCatalogRequest = null;
async function loadConsoleCommandCatalogs() {
  if (state.serverMode === 'march7th') return loadMarch7thCommands();
  if (!state.isConnected || consoleCatalogRequest) return consoleCatalogRequest;
  consoleCatalogRequest = (async () => {
    try {
      const [result, names] = await Promise.all([apiCall('/api/command-completions'), import('./cw-names.js?v=1').catch(() => null)]);
      if (names) ({ cwItemName } = names);
      consoleCatalogs = result?.choices || {};
    } catch (err) { consoleCatalogRequest = null; }
    if (document.activeElement === el.consoleCmdInput) renderGMCommandSuggestions();
  })();
  return consoleCatalogRequest;
}
function consoleCommandModel(value = el.consoleCmdInput?.value || '', caret = el.consoleCmdInput?.selectionStart ?? 0) {
  if (state.serverMode === 'march7th') {
    const model = inspectMarch7thCommand(value, caret, march7thCommands.list);
    return { ...model, preview: model.preview || t('consolePreviewHint') };
  }
  const catalogs = { ...consoleCatalogs, avatars: Object.keys(AVATAR_METADATA).map(id => ({ value:id, label:getAvatarInfo(id).name })) };
  if (catalogs.cw_roles) catalogs.cw_roles = catalogs.cw_roles.map(c => ({ ...c, label:`${getAvatarInfo(c.avatar).name} · Role ${c.value} · ${c.star}★` }));
  // The server only knows the internal names of these.
  for (const list of ['cw_equip', 'cw_orb', 'cw_consumable', 'cw_forge']) {
    if (catalogs[list]) catalogs[list] = catalogs[list].map(c => ({ ...c, label: cwItemName(c.value, getCurrentLanguage()) || c.label }));
  }
  return inspectCommand(value, caret, catalogs);
}
function renderGMCommandPreview(model = consoleCommandModel()) {
  const preview = document.getElementById('console-command-preview');
  const hint = document.getElementById('console-command-argument');
  if (preview) preview.textContent = model.preview;
  if (hint) hint.textContent = model.hint;
  const description = document.getElementById('console-command-description');
  if (description) description.textContent = model.command?.description || t('consoleDescriptionHint');
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}


function hideGMCommandSuggestions() {
  consoleState.suggestions = [];
  consoleState.suggestionIndex = -1;
  if (el.consoleSuggestions) el.consoleSuggestions.hidden = true;
  if (el.consoleCmdInput) {
    el.consoleCmdInput.setAttribute('aria-expanded', 'false');
    el.consoleCmdInput.removeAttribute('aria-activedescendant');
  }
}

function renderGMCommandSuggestions() {
  if (!el.consoleSuggestions || !el.consoleSuggestionOptions) return;
  consoleState.model = consoleCommandModel();
  renderGMCommandPreview(consoleState.model);
  consoleState.suggestions = consoleState.model.suggestions;
  consoleState.suggestionIndex = -1;

  if (consoleState.suggestions.length === 0) {
    hideGMCommandSuggestions();
    return;
  }

  el.consoleSuggestionOptions.replaceChildren();
  consoleState.suggestions.forEach((suggestion, index) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'console-suggestion-option';
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', 'false');
    option.dataset.suggestionIndex = String(index);

    const command = document.createElement('span');
    command.className = 'console-suggestion-command';
    command.textContent = `${suggestion.value}${suggestion.label && suggestion.label !== suggestion.value ? " · " + suggestion.label : ""}`;
    option.appendChild(command);

    const description = document.createElement('span');
    description.className = 'console-suggestion-description';
    description.textContent = suggestion.description;
    option.appendChild(description);
    el.consoleSuggestionOptions.appendChild(option);
  });

  if (el.consoleSuggestionCount) {
    el.consoleSuggestionCount.textContent = `‹ 0/${consoleState.suggestions.length} ›`;
  }
  el.consoleSuggestions.hidden = false;
  el.consoleCmdInput?.setAttribute('aria-expanded', 'true');
}

function selectGMCommandSuggestion(index) {
  const suggestion = consoleState.suggestions[index];
  if (!suggestion || !el.consoleCmdInput) return false;

  const completed = completeCommand(el.consoleCmdInput.value, consoleState.model, suggestion);
  el.consoleCmdInput.value = completed.value;
  consoleState.historyIndex = -1;
  el.consoleCmdInput.focus();
  el.consoleCmdInput.setSelectionRange(completed.caret, completed.caret);
  renderGMCommandSuggestions();
  return true;
}

function moveGMCommandSuggestion(direction) {
  if (consoleState.suggestions.length === 0) return false;
  const count = consoleState.suggestions.length;
  if (consoleState.suggestionIndex < 0) {
    consoleState.suggestionIndex = direction > 0 ? 0 : count - 1;
  } else {
    consoleState.suggestionIndex = (consoleState.suggestionIndex + direction + count) % count;
  }

  const options = el.consoleSuggestionOptions?.querySelectorAll('[role="option"]') || [];
  options.forEach((option, index) => {
    const selected = index === consoleState.suggestionIndex;
    option.setAttribute('aria-selected', String(selected));
    if (selected) { el.consoleCmdInput?.setAttribute('aria-activedescendant', `console-command-option-${index}`); option.scrollIntoView({block:'nearest'}); }
    option.id = `console-command-option-${index}`;
  });
  if (el.consoleSuggestionCount) {
    el.consoleSuggestionCount.textContent = `‹ ${consoleState.suggestionIndex + 1}/${count} ›`;
  }
  const candidate = completeCommand(el.consoleCmdInput.value, consoleState.model, consoleState.suggestions[consoleState.suggestionIndex]);
  renderGMCommandPreview(consoleCommandModel(candidate.value, candidate.caret));
  return true;
}

function logToConsole(message, tag = 'SYS') {
  if (!el.consoleTerminalLog) return;
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

  let tagClass = 'tag-sys';
  const upperTag = String(tag).toUpperCase();
  if (upperTag === 'CMD' || upperTag === 'GM') tagClass = 'tag-cmd';
  else if (upperTag === 'OK' || upperTag === 'SUCCESS') tagClass = 'tag-ok';
  else if (upperTag === 'ERR' || upperTag === 'ERROR') tagClass = 'tag-err';
  else if (upperTag === 'NET') tagClass = 'tag-net';

  const lineEl = document.createElement('div');
  lineEl.className = 'log-line';
  lineEl.innerHTML = `
    <span class="log-time">${timeStr}</span>
    <span class="log-tag ${tagClass}">[${escapeHtml(upperTag)}]</span>
    <span class="log-msg">${escapeHtml(message)}</span>
  `;

  el.consoleTerminalLog.appendChild(lineEl);

  // Trim excess logs if above maxLogs
  while (el.consoleTerminalLog.children.length > consoleState.maxLogs) {
    el.consoleTerminalLog.removeChild(el.consoleTerminalLog.firstChild);
  }

  // Auto scroll to bottom
  el.consoleTerminalLog.scrollTop = el.consoleTerminalLog.scrollHeight;
}

async function dispatchGMCommand(rawCmd) {
  const cmd = (rawCmd || '').trim();
  if (!cmd) return;

  // Save to history
  if (consoleState.history[consoleState.history.length - 1] !== cmd) {
    consoleState.history.push(cmd);
  }
  consoleState.historyIndex = -1;

  if (state.serverMode === 'march7th') {
    await march7thCommand(cmd).catch(() => {});
    return;
  }

  // Log user command
  logToConsole(cmd, 'CMD');

  // Handle local /help command immediately
  if (cmd.toLowerCase() === '/help') {
    logToConsole('Available GM commands:', 'SYS');
    COMMANDS.forEach(c => logToConsole(`${usage(c)} - ${describeCommand(c)}`, 'SYS'));
    return;
  }

  // If server is online, try dispatching to backend
  if (state.isConnected) {
    try {
      const res = await apiCall('/api/command', 'POST', { command: cmd });
      if (res) {
        const succeeded = res.success !== false;
        const msg = res.output || res.message || res.msg || (succeeded ? 'Command completed.' : 'Command failed.');
        logToConsole(msg, succeeded ? 'OK' : 'ERR');
        if (!succeeded) return;

        // Command specific post-processing
        const lowerCmd = cmd.toLowerCase();
        if (lowerCmd.startsWith('/heal')) {
          showToast('Team HP and Energy restored.', 'success');
          refreshStatus();
        } else if (lowerCmd.startsWith('/teleport') || lowerCmd.startsWith('/scene')) {
          showToast('Scene change command sent.', 'success');
          refreshStatus();
        } else if (lowerCmd.startsWith('/clear lineup')) {
          showToast('Active lineup cleared.', 'info');
          refreshStatus();
        } else if (lowerCmd.startsWith('/max')) {
          showToast('Characters updated to max level and Eidolon rank.', 'success');
          refreshStatus();
        } else if (lowerCmd.startsWith('/give') || lowerCmd.startsWith('/item')) {
          showToast('Item command completed.', 'success');
        } else if (lowerCmd.startsWith('/avatar')) {
          showToast('Character updated.', 'success');
          loadAvatars();
        }
        return;
      }
    } catch (err) {
      logToConsole(`Server dispatcher: ${err.message}. Trying local fallback.`, 'NET');
    }
  }

  // Fallback to client-side local executions if server is offline or doesn't support the command
  const lowerCmd = cmd.toLowerCase();
  if (lowerCmd.startsWith('/heal')) {
    logToConsole('Local fallback: restoring team Energy to 100%.', 'OK');
    if (state.fullFreesrData?.avatars) {
      for (const av of Object.values(state.fullFreesrData.avatars)) av.sp_value = av.sp_max ??= 140;
      tryPushOrCacheFreesr();
    }
    showToast('Team Energy restored.', 'success');
  } else if (lowerCmd.startsWith('/max')) {
    logToConsole('Local fallback: setting all characters to maximum values...', 'SYS');
    await maxAllAvatars({ englishOnly: true });
    logToConsole('Local: all characters updated to Level 80, E6 and S5.', 'OK');
  } else if (lowerCmd.startsWith('/clear lineup')) {
    logToConsole('Local fallback: clearing the active lineup...', 'SYS');
    await quickClearLineup({ englishOnly: true });
    logToConsole('Local: active lineup cleared.', 'OK');
  } else if (lowerCmd.startsWith('/teleport') || lowerCmd.startsWith('/scene')) {
    const parts = cmd.split(/\s+/);
    const planeId = parseInt(parts[1], 10) || 20001;
    const floorId = parseInt(parts[2], 10) || 1;
    logToConsole(`Local fallback: setting scene to Plane ID ${planeId}, Floor ${floorId}.`, 'OK');
    if (state.fullFreesrData) {
      state.fullFreesrData.scene = state.fullFreesrData.scene || {};
      state.fullFreesrData.scene.plane_id = planeId;
      state.fullFreesrData.scene.floor_id = floorId;
      tryPushOrCacheFreesr();
      refreshStatus();
    }
    showToast(`Scene changed to Plane ${planeId}.`, 'success');
  } else if (lowerCmd.startsWith('/avatar')) {
    const parts = cmd.split(/\s+/);
    const aid = parseInt(parts[1], 10);
    const lvl = parseInt(parts[2], 10) || 80;
    const rank = parseInt(parts[3], 10) || 6;
    if (aid) {
      if (!state.fullFreesrData) state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
      state.fullFreesrData.avatars = state.fullFreesrData.avatars || {};
      state.fullFreesrData.avatars[aid] = {
        owner_uid: 0,
        avatar_id: aid,
        level: lvl,
        promotion: lvl > 70 ? 6 : (lvl > 60 ? 5 : 4),
        data: { rank, skills: { 1: 10, 2: 10, 3: 10, 4: 10 } }
      };
      tryPushOrCacheFreesr();
      loadAvatars();
      logToConsole(`Local: Avatar ${aid} added or updated (Lv.${lvl}, E${rank}).`, 'OK');
      showToast(`Character ${aid} updated.`, 'success');
    } else {
      logToConsole('Invalid syntax. Usage: /avatar <id> [level] [rank]', 'ERR');
    }
  } else if (lowerCmd.startsWith('/give') || lowerCmd.startsWith('/item')) {
    const parts = cmd.split(/\s+/);
    const itemId = parseInt(parts[1], 10);
    const count = parseInt(parts[2], 10) || 1;
    if (itemId) {
      logToConsole(`Local: Item ID ${itemId} x${count.toLocaleString()} added.`, 'OK');
      showToast(`Item ${itemId} x${count} added.`, 'success');
    } else {
      logToConsole('Invalid syntax. Usage: /give <item_id> [count]', 'ERR');
    }
  } else {
    logToConsole(`Unknown or unsupported command in offline mode: "${cmd}". Type /help for available commands.`, 'ERR');
  }
}

function setupGMConsoleEvents() {
  if (el.formConsoleCmd) {
    el.formConsoleCmd.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!el.consoleCmdInput) return;
      const cmd = el.consoleCmdInput.value.trim();
      if (!cmd) return;
      hideGMCommandSuggestions();
      el.consoleCmdInput.value = '';
      renderGMCommandPreview();
      dispatchGMCommand(cmd);
    });
  }

  if (el.consoleCmdInput) {
    el.consoleCmdInput.addEventListener('input', () => {
      consoleState.historyIndex = -1;
      renderGMCommandSuggestions();
    });

    el.consoleCmdInput.addEventListener('focus', () => { renderGMCommandSuggestions(); loadConsoleCommandCatalogs(); });
    el.consoleCmdInput.addEventListener('click', renderGMCommandSuggestions);
    el.consoleCmdInput.addEventListener('keyup', e => { if (['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) renderGMCommandSuggestions(); });
    el.consoleCmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && consoleState.suggestionIndex >= 0) { e.preventDefault(); selectGMCommandSuggestion(consoleState.suggestionIndex); return; }

      if (e.key === 'Escape' && consoleState.suggestions.length > 0) {
        e.preventDefault();
        hideGMCommandSuggestions();
        return;
      }

      if (e.key === 'Tab' && consoleState.suggestions.length > 0) {
        e.preventDefault();
        if (e.shiftKey) moveGMCommandSuggestion(-1);
        else selectGMCommandSuggestion(consoleState.suggestionIndex >= 0 ? consoleState.suggestionIndex : 0);
        return;
      }

      if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && consoleState.suggestions.length > 0) {
        e.preventDefault();
        moveGMCommandSuggestion(e.key === 'ArrowDown' ? 1 : -1);
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (consoleState.history.length === 0) return;
        if (consoleState.historyIndex === -1) {
          consoleState.historyIndex = consoleState.history.length - 1;
        } else if (consoleState.historyIndex > 0) {
          consoleState.historyIndex--;
        }
        el.consoleCmdInput.value = consoleState.history[consoleState.historyIndex] || '';
        hideGMCommandSuggestions();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (consoleState.history.length === 0 || consoleState.historyIndex === -1) return;
        if (consoleState.historyIndex < consoleState.history.length - 1) {
          consoleState.historyIndex++;
          el.consoleCmdInput.value = consoleState.history[consoleState.historyIndex];
        } else {
          consoleState.historyIndex = -1;
          el.consoleCmdInput.value = '';
        }
        hideGMCommandSuggestions();
      }
    });
  }

  if (el.consoleSuggestionOptions) {
    el.consoleSuggestionOptions.addEventListener('mousedown', e => e.preventDefault());
    el.consoleSuggestionOptions.addEventListener('click', (e) => {
      const option = e.target.closest('[data-suggestion-index]');
      if (!option) return;
      selectGMCommandSuggestion(Number(option.dataset.suggestionIndex));
    });
  }

  if (el.btnConsoleCopyLog) {
    el.btnConsoleCopyLog.addEventListener('click', () => {
      if (!el.consoleTerminalLog) return;
      const text = el.consoleTerminalLog.innerText || el.consoleTerminalLog.textContent;
      navigator.clipboard?.writeText(text).then(() => {
        showToast('Console log copied.', 'success');
      }).catch(() => {
        showToast('Could not copy the console log.', 'error');
      });
    });
  }

  if (el.btnConsoleClearLog) {
    el.btnConsoleClearLog.addEventListener('click', () => {
      if (el.consoleTerminalLog) {
        el.consoleTerminalLog.innerHTML = '';
        logToConsole('Console log cleared.', 'SYS');
      }
    });
  }

  renderGMCommandPreview();
  logToConsole(t('consoleReadyLine'), 'SYS');
}

// Add extra slot in Creative Mode
async function addLineupSlot() {
  state.statusData = state.statusData || {};
  let currentLineup = { ...(state.statusData.lineups || defaultLineup()) };
  if (Array.isArray(currentLineup)) {
    const mapped = {};
    currentLineup.forEach((id, idx) => { mapped[idx] = id; });
    currentLineup = mapped;
  }
  const keys = Object.keys(currentLineup).map(k => parseInt(k, 10)).sort((a, b) => a - b);
  const nextSlot = keys.length > 0 ? Math.max(...keys) + 1 : 0;
  currentLineup[nextSlot] = 0;
  state.statusData.lineups = currentLineup;

  if (state.fullFreesrData) {
    state.fullFreesrData.lineups = currentLineup;
    if (state.fullFreesrData.battle_config) {
      state.fullFreesrData.battle_config.custom_battle_lineup = currentLineup;
    }
  }

  await saveLineupToServer(currentLineup);

  renderLineup(currentLineup);
  openLineupPicker(nextSlot);
}

// Remove slot in Creative Mode
async function removeLineupSlot(slotIndex) {
  state.statusData = state.statusData || {};
  let currentLineup = { ...(state.statusData.lineups || defaultLineup()) };
  if (Array.isArray(currentLineup)) {
    const mapped = {};
    currentLineup.forEach((id, idx) => { mapped[idx] = id; });
    currentLineup = mapped;
  }

  const keys = Object.keys(currentLineup).map(k => parseInt(k, 10)).sort((a, b) => a - b);
  const newLineup = {};
  let newIdx = 0;
  for (const k of keys) {
    if (k !== slotIndex) {
      newLineup[newIdx] = currentLineup[k];
      newIdx++;
    }
  }

  if (Object.keys(newLineup).length === 0) {
    newLineup[0] = 0;
  }

  state.statusData.lineups = newLineup;

  if (state.fullFreesrData) {
    state.fullFreesrData.lineups = newLineup;
    if (state.fullFreesrData.battle_config) {
      state.fullFreesrData.battle_config.custom_battle_lineup = newLineup;
    }
  }

  await saveLineupToServer(newLineup);

  renderLineup(newLineup);
  const toastMsg = t('toastSlotRemoved', { slot: slotIndex + 1 }) || `ลบ Slot ${slotIndex + 1} เรียบร้อยแล้ว`;
  showToast(toastMsg, 'info');
}

// Lineup Picker Modal
function openLineupPicker(slotIndex) {
  state.selectedLineupSlot = slotIndex;
  el.modalPickerTitle.textContent = `${t('pickerTitle')} - Slot ${slotIndex + 1}`;
  el.pickerSearch.value = '';
  renderPickerGrid();
  el.modalLineupPicker.classList.add('active');
}

function renderPickerGrid() {
  const search = el.pickerSearch.value.trim().toLowerCase();
  el.pickerAvatarsGrid.innerHTML = '';

  // Option to remove character from slot
  const removeCard = document.createElement('div');
  removeCard.className = 'picker-remove-card';
  removeCard.innerHTML = `
    <span style="font-size: 1.15rem; line-height: 1;"></span>
    <span>${t('removeFromTeam')}</span>
  `;
  removeCard.addEventListener('click', async () => {
    await assignAvatarToLineup(state.selectedLineupSlot, 0);
    el.modalLineupPicker.classList.remove('active');
  });
  el.pickerAvatarsGrid.appendChild(removeCard);

  // Available avatars (sorted descending by avatar_id)
  const sortedAvatars = [...state.avatarsList].sort((a, b) => b.avatar_id - a.avatar_id);
  sortedAvatars.forEach(item => {
    const meta = getAvatarInfo(item.avatar_id);
    if (search && !avatarMatches(item.avatar_id, search)) {
      return;
    }

    const card = document.createElement('div');
    card.className = `picker-card-item card-rarity-${meta.rarity}`;

    card.innerHTML = `
      <div class="picker-avatar-img-wrap">
        <img class="picker-avatar-img"
             src="${getAvatarIconSrc(item.avatar_id)}"
             onerror="handleAvatarImgError(this, ${item.avatar_id})"
             alt="${meta.name}">
      </div>
      <div class="picker-avatar-info">
        <div class="picker-avatar-name" title="${meta.name}">${meta.name}</div>
        <div class="picker-avatar-subinfo">
          ${getElementIconHtml(meta.element, 18)}
          ${getPathIconHtml(meta.path, 18)}
          <span style="font-weight: 600; margin-left: 0.2rem;">Lv. ${item.level} • E${item.rank}</span>
        </div>
      </div>
    `;

    card.addEventListener('click', async () => {
      await assignAvatarToLineup(state.selectedLineupSlot, item.avatar_id);
      el.modalLineupPicker.classList.remove('active');
    });

    el.pickerAvatarsGrid.appendChild(card);
  });
}

/* ==========================================================================
   Avatar Assignment Picker (Add Relic / Add Light Cone)
   ========================================================================== */
const avatarAssignState = { kind: 'relic', pending: 0 };

function avatarAssignSelectEl(kind) {
  return kind === 'lc' ? el.addLcAvatar : el.addRelicAvatar;
}

function avatarAssignButtonEl(kind) {
  return kind === 'lc' ? el.addLcAvatarBtn : el.addRelicAvatarBtn;
}

function getRelicSlotNumber() {
  return parseInt(el.addRelicSlot?.value || '1', 10) || 1;
}

// What (if anything) the given avatar currently wears in this slot.
function findAvatarEquippedItem(kind, avatarId, relicSlot) {
  if (kind === 'lc') {
    const lc = (state.fullFreesrData?.lightcones || []).find(l => l.equip_avatar === avatarId);
    return lc ? { name: getLightconeInfo(lc.item_id).name } : null;
  }
  const relic = (state.fullFreesrData?.relics || [])
    .find(r => r.equip_avatar === avatarId && (r.relic_id % 10) === relicSlot);
  if (!relic) return null;
  const setId = Math.floor((relic.relic_id % 10000) / 10);
  return { name: getRelicSetInfo(setId).name };
}

// Keep the hidden <select> as the source of truth for the submit handlers,
// but only ever hold the single selected option (instead of ~100 <option>s).
function setAvatarAssignValue(kind, avatarId) {
  const select = avatarAssignSelectEl(kind);
  if (!select) return;
  const value = parseInt(avatarId, 10) || 0;
  const option = document.createElement('option');
  option.value = String(value);
  option.textContent = value ? getAvatarInfo(value).name : t('unassigned');
  select.innerHTML = '';
  select.appendChild(option);
  select.value = String(value);
}

function getAssignItemLabel(kind) {
  if (kind === 'lc') {
    const lcId = parseInt(el.addLcSelectedId?.value || '23001', 10);
    return getLightconeInfo(lcId).name;
  }
  const setId = parseInt(el.addRelicSet?.value || '0', 10);
  return `${getRelicSetInfo(setId).name} • ${getSlotInfo(getRelicSlotNumber()).short}`;
}

function renderEquipTargetDisplay(kind) {
  const btn = avatarAssignButtonEl(kind);
  const select = avatarAssignSelectEl(kind);
  if (!btn) return;

  const avatarId = parseInt(select?.value || '0', 10) || 0;
  const meta = avatarId ? getAvatarInfo(avatarId) : null;

  if (!meta) {
    btn.classList.add('is-empty');
    btn.title = '';
    btn.innerHTML = `
      <span class="equip-target-avatar"></span>
      <span class="equip-target-body">
        <span class="equip-target-name">${t('assignKeepInventory')}</span>
        <span class="equip-target-sub">${t('assignChooseHint')}</span>
      </span>
      <span class="equip-target-cta">${t('assignChoose')}</span>
    `;
    return;
  }

  btn.classList.remove('is-empty');
  const avatar = (state.avatarsList || []).find(a => a.avatar_id === avatarId);
  const levelText = avatar ? `Lv.${avatar.level} • E${avatar.rank}` : '';
  const existing = findAvatarEquippedItem(kind, avatarId, getRelicSlotNumber());
  const warnText = existing
    ? t(kind === 'lc' ? 'assignReplaceLc' : 'assignReplaceRelic', { name: existing.name })
    : '';
  btn.title = warnText;
  btn.innerHTML = `
    <span class="equip-target-avatar">
      <img src="${getAvatarIconSrc(avatarId)}" onerror="handleAvatarImgError(this, ${avatarId})" alt="${meta.name}">
    </span>
    <span class="equip-target-body">
      <span class="equip-target-name">${meta.name}</span>
      <span class="equip-target-sub">
        ${getElementIconHtml(meta.element, 12)}
        ${getPathIconHtml(meta.path, 12)}
        <span>${levelText}</span>
      </span>
    </span>
    <span class="equip-target-cta${existing ? ' has-warning' : ''}">${existing ? '' : ''}${t('assignChange')}</span>
  `;
}

function openAvatarAssignPicker(kind) {
  if (!el.modalAvatarAssign) return;
  avatarAssignState.kind = kind;
  avatarAssignState.pending = parseInt(avatarAssignSelectEl(kind)?.value || '0', 10) || 0;

  if (el.modalAssignTitle) {
    el.modalAssignTitle.textContent = t(kind === 'lc' ? 'assignPickerTitleLc' : 'assignPickerTitleRelic');
  }
  if (el.modalAssignSubtitle) {
    el.modalAssignSubtitle.innerHTML = t('assignPickerSubtitle', {
      item: `<strong>${getAssignItemLabel(kind)}</strong>`
    });
  }
  if (el.assignPickerSearch) el.assignPickerSearch.value = '';

  renderAvatarAssignGrid();
  updateAvatarAssignCurrent();
  el.modalAvatarAssign.classList.add('active');
  setTimeout(() => el.assignPickerSearch?.focus(), 40);
}

function renderAvatarAssignGrid() {
  if (!el.assignPickerGrid) return;
  const kind = avatarAssignState.kind;
  const search = (el.assignPickerSearch?.value || '').trim().toLowerCase();
  const relicSlot = getRelicSlotNumber();
  el.assignPickerGrid.innerHTML = '';

  // "Keep in inventory" option
  const inventoryCard = document.createElement('div');
  inventoryCard.className = 'assign-inventory-card' + (avatarAssignState.pending === 0 ? ' is-selected' : '');
  inventoryCard.setAttribute('role', 'option');
  inventoryCard.setAttribute('aria-selected', avatarAssignState.pending === 0 ? 'true' : 'false');
  inventoryCard.innerHTML = `
    <span class="assign-inventory-icon"></span>
    <span class="assign-inventory-text">
      <strong>${t('assignKeepInventory')}</strong>
      <small>${t('assignKeepInventoryHint')}</small>
    </span>
    <span class="assign-check">✓</span>
  `;
  inventoryCard.addEventListener('click', () => selectAvatarAssign(0, inventoryCard));
  el.assignPickerGrid.appendChild(inventoryCard);

  const sortedAvatars = [...(state.avatarsList || [])].sort((a, b) => b.avatar_id - a.avatar_id);
  let visible = 0;

  sortedAvatars.forEach(item => {
    const meta = getAvatarInfo(item.avatar_id);
    if (search && !avatarMatches(item.avatar_id, search)) {
      return;
    }
    visible += 1;

    const equipped = findAvatarEquippedItem(kind, item.avatar_id, relicSlot);
    const isSelected = avatarAssignState.pending === item.avatar_id;
    const card = document.createElement('div');
    card.className = `picker-card-item assign-avatar-card card-rarity-${meta.rarity}${isSelected ? ' is-selected' : ''}`;
    card.setAttribute('role', 'option');
    card.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    card.innerHTML = `
      <div class="picker-avatar-img-wrap">
        <img class="picker-avatar-img"
             src="${getAvatarIconSrc(item.avatar_id)}"
             onerror="handleAvatarImgError(this, ${item.avatar_id})"
             alt="${meta.name}">
      </div>
      <div class="picker-avatar-info">
        <div class="picker-avatar-name" title="${meta.name}">${meta.name}</div>
        <div class="picker-avatar-subinfo">
          ${getElementIconHtml(meta.element, 18)}
          ${getPathIconHtml(meta.path, 18)}
          <span style="font-weight: 600; margin-left: 0.2rem;">Lv. ${item.level} • E${item.rank}</span>
        </div>
        ${equipped ? `<div class="assign-equipped-badge">${t(kind === 'lc' ? 'assignReplaceLc' : 'assignReplaceRelic', { name: equipped.name })}</div>` : ''}
      </div>
    `;

    card.addEventListener('click', () => selectAvatarAssign(item.avatar_id, card));
    card.addEventListener('dblclick', () => {
      selectAvatarAssign(item.avatar_id, card);
      confirmAvatarAssign();
    });

    el.assignPickerGrid.appendChild(card);
  });

  if (visible === 0) {
    const empty = document.createElement('div');
    empty.className = 'assign-picker-empty';
    empty.textContent = t('assignNoResults');
    el.assignPickerGrid.appendChild(empty);
  }
}

function selectAvatarAssign(avatarId, cardEl) {
  avatarAssignState.pending = parseInt(avatarId, 10) || 0;
  el.assignPickerGrid?.querySelectorAll('.is-selected').forEach(node => node.classList.remove('is-selected'));
  cardEl?.classList.add('is-selected');
  el.assignPickerGrid?.querySelectorAll('[role="option"]').forEach(node => {
    node.setAttribute('aria-selected', node === cardEl ? 'true' : 'false');
  });
  updateAvatarAssignCurrent();
}

function updateAvatarAssignCurrent() {
  if (!el.assignPickerCurrentValue) return;
  el.assignPickerCurrentValue.textContent = avatarAssignState.pending === 0
    ? t('assignKeepInventory')
    : getAvatarInfo(avatarAssignState.pending).name;
}

function closeAvatarAssignPicker() {
  el.modalAvatarAssign?.classList.remove('active');
}

function confirmAvatarAssign() {
  const kind = avatarAssignState.kind;
  setAvatarAssignValue(kind, avatarAssignState.pending);
  renderEquipTargetDisplay(kind);
  closeAvatarAssignPicker();
}

function resetAvatarAssignForForm(kind) {
  setAvatarAssignValue(kind, 0);
  renderEquipTargetDisplay(kind);
}

// Assign avatar to lineup slot
async function assignAvatarToLineup(slot, avatarId) {
  try {
    state.statusData = state.statusData || {};
    const lineups = { ...(state.statusData.lineups || defaultLineup()) };

    // In Normal Mode: Prevent duplicates by clearing other slots that had this avatar
    if (!state.creativeMode && avatarId !== 0) {
      for (const s in lineups) {
        if (parseInt(s, 10) !== slot && lineups[s] === avatarId) {
          lineups[s] = 0;
        }
      }
    }

    lineups[slot] = avatarId;
    state.statusData.lineups = lineups;

    if (state.fullFreesrData) {
      state.fullFreesrData.lineups = lineups;
      if (state.fullFreesrData.battle_config) {
        state.fullFreesrData.battle_config.custom_battle_lineup = lineups;
      }
    }

    await saveLineupToServer(lineups);

    renderLineup(lineups);
    const name = avatarId ? getAvatarInfo(avatarId).name : t('slotEmpty');
    showToast(t('toastSlotUpdated', { slot: slot + 1, name }), 'success');
  } catch (err) {
    showError(err);
  }
}

// Load and Render Avatars
async function loadAvatars() {
  initAvatarsList();

  // Sync from cached / in-memory freesr data first
  if (state.fullFreesrData?.avatars) {
    for (const aid in state.fullFreesrData.avatars) {
      const serverAv = state.fullFreesrData.avatars[aid];
      const found = state.avatarsList.find(a => a.avatar_id === parseInt(aid, 10));
      if (found) {
        found.level = serverAv.level || 80;
        found.promotion = serverAv.promotion || 6;
        found.rank = serverAv.data?.rank ?? 6;
      }
    }
  }

  if (state.isConnected && state.serverMode === 'gac') {
    try {
      const res = await apiCall('/api/freesr/avatars');
      if (res && res.avatars && res.avatars.length > 0) {
        res.avatars.forEach(serverAv => {
          const found = state.avatarsList.find(a => a.avatar_id === serverAv.avatar_id);
          if (found) {
            found.level = serverAv.level;
            found.promotion = serverAv.promotion;
            found.rank = serverAv.rank;
          }
        });
      }
    } catch (err) {
      console.warn('Live avatar list fetch failed, using local list:', err);
    }
  }
  state.avatarsList.sort((a, b) => b.avatar_id - a.avatar_id);
  renderAvatarsGrid();
}

// The characters that can be edited: favorites first, then the newest.
function rosterAvatars() {
  // FireflyGo only ever loads the characters present in freesr-data.json, so
  // the roster must not advertise characters the server cannot spawn.
  const owned = modeCapabilities().ownedAvatarsOnly ? state.fullFreesrData?.avatars || {} : null;
  const favorites = readFavorites();
  return state.avatarsList
    .filter(item => !owned || owned[item.avatar_id])
    .sort((a, b) => (favorites.has(b.avatar_id) - favorites.has(a.avatar_id)) || (b.avatar_id - a.avatar_id));
}

function renderAvatarsGrid() {
  const searchTerm = el.avatarSearch.value.trim().toLowerCase();
  const rarityFilter = el.avatarFilterRarity.value;
  const elementFilter = el.avatarFilterElement.value;
  const pathFilter = el.avatarFilterPath ? el.avatarFilterPath.value : 'all';

  const favorites = readFavorites();
  const filtered = rosterAvatars().filter(item => {
    const meta = getAvatarInfo(item.avatar_id);
    const matchesSearch = avatarMatches(item.avatar_id, searchTerm);
    const matchesRarity = rarityFilter === 'all' || String(meta.rarity) === rarityFilter;
    const elemCanonical = normalizeElement(meta.rawElement || meta.element);
    const matchesElement = elementFilter === 'all' || elemCanonical === normalizeElement(elementFilter);
    const pathCanonical = normalizePath(meta.rawPath || meta.path);
    const matchesPath = pathFilter === 'all' || pathCanonical === normalizePath(pathFilter);
    const matchesFavorite = !favoritesOnly || favorites.has(item.avatar_id);
    return matchesSearch && matchesRarity && matchesElement && matchesPath && matchesFavorite;
  });

  const builds = snapshotBuilds();
  const pending = pendingAvatarIds(builds);
  renderAvatarsSummary(filtered.length, pending.size);

  if (filtered.length === 0) {
    el.avatarsGrid.innerHTML = `<div class="planner-empty">${t(favoritesOnly && !favorites.size ? 'favoritesEmpty' : 'noAvatarsFound')}</div>`;
    return;
  }

  const lcByAvatar = new Map();
  (state.fullFreesrData?.lightcones || []).forEach(lc => {
    if (lc.equip_avatar) lcByAvatar.set(lc.equip_avatar, lc);
  });

  el.avatarsGrid.innerHTML = '';
  filtered.forEach(item => {
    const meta = getAvatarInfo(item.avatar_id);
    const element = normalizeElement(meta.rawElement || meta.element).toLowerCase();
    const lc = lcByAvatar.get(item.avatar_id);
    const lcLine = lc
      ? `${getLightconeInfo(lc.item_id).name}`
      : t('lcNoneEquipped');
    // Show what will be pushed: the save data wins over the roster defaults.
    const saved = state.fullFreesrData?.avatars?.[item.avatar_id];
    const level = saved?.level ?? item.level;
    const rank = saved?.data?.rank ?? item.rank;
    const stats = `LV ${level} · E${rank}${lc ? ` · S${lc.rank || 1}` : ''}`;

    // The entry holds two real buttons: open the editor, and star as a favorite.
    const isFavorite = favorites.has(item.avatar_id);
    const card = document.createElement('div');
    card.className = `card avatar-card planner-entry card-rarity-${meta.rarity}`;
    card.classList.toggle('is-favorite', isFavorite);
    card.dataset.avatarId = item.avatar_id;
    card.style.setProperty('--entry-hl', `var(--hl-${element}, var(--hl-physical))`);
    card.classList.toggle('is-pending', pending.has(item.avatar_id));

    card.innerHTML = `
      <button type="button" class="entry-main">
      <span class="entry-portrait">
        <img class="avatar-img"
             src="${getAvatarIconSrc(item.avatar_id)}"
             onerror="handleAvatarImgError(this, ${item.avatar_id})"
             alt="">
        <span class="avatar-icon-placeholder" style="display: none;">${meta.name.charAt(0)}</span>
      </span>
      <span class="entry-body">
        <span class="entry-name">${meta.name}</span>
        <span class="entry-hl" aria-hidden="true"></span>
        <span class="entry-stats">${stats}</span>
        <span class="entry-lc">${lcLine}</span>
      </span>
      <span class="entry-meta">
        <span class="entry-rarity" data-rarity="${meta.rarity}" title="${meta.rarity}★"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M6 .8l1.6 3.3 3.6.5-2.6 2.5.6 3.6L6 9l-3.2 1.7.6-3.6L.8 4.6l3.6-.5z" fill="currentColor"/></svg>${meta.rarity}</span>
        <span class="entry-icons">${getElementIconHtml(meta.element, 18)}${getPathIconHtml(meta.path, 18)}</span>
      </span>
      <span class="entry-pending">${t('entryPendingLabel')}</span>
      </button>
      <button type="button" class="entry-fav" aria-pressed="${isFavorite}"
              aria-label="${t(isFavorite ? 'favoriteRemove' : 'favoriteAdd', { name: meta.name })}"
              title="${t(isFavorite ? 'favoriteRemove' : 'favoriteAdd', { name: meta.name })}">
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M8 1.6l1.95 4 4.4.62-3.18 3.1.75 4.38L8 11.64l-3.92 2.06.75-4.38L1.65 6.22l4.4-.62z"/></svg>
      </button>
    `;

    // The main button opens the full character editor.
    const open = card.querySelector('.entry-main');
    open.addEventListener('click', () => openAvatarDetailModal(item));
    // A head start for the art the portrait turns into.
    const fetchArt = () => { if (motionOn()) new Image().src = getAvatarSplashSrc(item.avatar_id); };
    open.addEventListener('pointerdown', fetchArt);
    let resting = 0;
    open.addEventListener('pointerenter', () => { resting = setTimeout(fetchArt, 90); });
    open.addEventListener('pointerleave', () => clearTimeout(resting));
    card.querySelector('.entry-fav').addEventListener('click', () => {
      toggleFavorite(item.avatar_id);
    });

    el.avatarsGrid.appendChild(card);
  });
}

// ---------------------------------------------------------------------------
// Favorites: kept per viewer in this browser, they sort first and can be
// filtered on their own.
// ---------------------------------------------------------------------------
const FAVORITES_KEY = 'gacy.favoriteAvatars';
let favoritesOnly = false;

function readFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    return new Set(Array.isArray(stored) ? stored.map(Number).filter(Number.isFinite) : []);
  } catch {
    return new Set();
  }
}

function toggleFavorite(avatarId) {
  const favorites = readFavorites();
  if (favorites.has(avatarId)) favorites.delete(avatarId);
  else favorites.add(avatarId);
  try { localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites])); } catch {}
  renderAvatarsGrid();
  // The entry moved; keep keyboard focus on its star.
  el.avatarsGrid.querySelector(`.planner-entry[data-avatar-id="${avatarId}"] .entry-fav`)?.focus();
}

// ---------------------------------------------------------------------------
// Pending marks: an entry is "not sent" while its build differs from what the
// server last received. Before any push, the loaded data is the baseline.
// ---------------------------------------------------------------------------
let receivedBuilds = null;

function snapshotBuilds() {
  const data = state.fullFreesrData;
  const builds = new Map();
  if (!data?.avatars) return builds;
  const gear = new Map();
  const add = (aid, item) => {
    if (!aid) return;
    if (!gear.has(aid)) gear.set(aid, []);
    gear.get(aid).push(item);
  };
  (data.lightcones || []).forEach(lc => add(lc.equip_avatar, lc));
  (data.relics || []).forEach(relic => add(relic.equip_avatar, relic));
  Object.entries(data.avatars).forEach(([id, av]) => {
    const aid = parseInt(id, 10);
    builds.set(aid, JSON.stringify([av.level, av.promotion, av.data, gear.get(aid) || []]));
  });
  return builds;
}

function pendingAvatarIds(builds = snapshotBuilds()) {
  if (!receivedBuilds) receivedBuilds = new Map(builds);
  const pending = new Set();
  builds.forEach((signature, aid) => {
    // An entry the baseline has never seen joins it as-is (it came from a load).
    if (!receivedBuilds.has(aid)) receivedBuilds.set(aid, signature);
    else if (receivedBuilds.get(aid) !== signature) pending.add(aid);
  });
  return pending;
}

// The server now holds exactly what the browser holds.
function markBuildsReceived() {
  receivedBuilds = snapshotBuilds();
  refreshPendingMarks();
}

// Data was replaced by a load (server, cache or file): start a fresh baseline.
function resetReceivedBuilds() {
  receivedBuilds = null;
}

function refreshPendingMarks() {
  if (!el.avatarsGrid) return;
  const pending = pendingAvatarIds();
  el.avatarsGrid.querySelectorAll('.planner-entry').forEach(card => {
    card.classList.toggle('is-pending', pending.has(parseInt(card.dataset.avatarId, 10)));
  });
  renderAvatarsSummary(el.avatarsGrid.querySelectorAll('.planner-entry').length, pending.size);
}

function renderAvatarsSummary(count, pendingCount) {
  if (!el.avatarsSummary) return;
  el.avatarsSummary.textContent = pendingCount
    ? t('avatarsSummaryPending', { count, pending: pendingCount })
    : t('avatarsSummary', { count });
  el.avatarsSummary.classList.toggle('has-pending', pendingCount > 0);
}

// Quick Set Single Avatar to E0S1 (Lv 80 + Prom 6 + E0 + Max Skills + S1 Signature Light Cone)
async function setAvatarE0S1(avatarId) {
  const aid = parseInt(avatarId, 10);
  const meta = getAvatarInfo(aid);
  const target = state.avatarsList.find(a => a.avatar_id === aid);
  if (target) {
    target.level = 80;
    target.promotion = 6;
    target.rank = 0;
  }
  if (!state.fullFreesrData) {
    state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
  }
  state.fullFreesrData.avatars = state.fullFreesrData.avatars || {};
  state.fullFreesrData.lightcones = state.fullFreesrData.lightcones || [];

  if (!state.fullFreesrData.avatars[aid]) {
    state.fullFreesrData.avatars[aid] = {
      owner_uid: 0,
      avatar_id: aid,
      level: 80,
      promotion: 6,
      techniques: techniqueBuffIds(aid),
      sp_max: 140,
      sp_value: 70,
      data: { rank: 0, skills: {}, skills_by_anchor_type: {} }
    };
  }
  const av = state.fullFreesrData.avatars[aid];
  av.level = 80;
  av.promotion = 6;
  av.data = av.data || {};
  av.data.rank = 0;
  maxAvatarSkills(av.data, aid, avatarPath(aid));

  const lcId = SIGNATURE_LIGHTCONES[aid] || 21001;

  let existingLc = state.fullFreesrData.lightcones.find(lc => lc.equip_avatar === aid);
  if (existingLc) {
    existingLc.item_id = lcId;
    existingLc.level = 80;
    existingLc.promotion = 6;
    existingLc.rank = 1;
  } else {
    const maxUid = state.fullFreesrData.lightcones.reduce((m, lc) => Math.max(m, lc.internal_uid || 0), 0);
    state.fullFreesrData.lightcones.push({
      internal_uid: maxUid + 1,
      item_id: lcId,
      level: 80,
      promotion: 6,
      rank: 1,
      equip_avatar: aid
    });
  }

  // Equip optimal relics
  await autoEquipRecommendedRelics(aid, false);

  renderAvatarsGrid();
  loadEquipment();

  if (canPushFreesr()) {
    try {
      if (state.serverMode === 'gac') {
        await apiCall('/api/avatar/rank', 'POST', { avatar_id: aid, rank: 0 });
        await apiCall('/api/freesr/avatars', 'POST', { avatar_id: aid, level: 80, promotion: 6, rank: 0 });
      } else {
        await saveFreesrChangesToServer();
      }
    } catch (e) {
      console.warn('Sync E0S1 failed:', e);
    }
  }

  if (state.selectedAvatarDetail?.avatar_id === aid) {
    openAvatarDetailModal(target || { avatar_id: aid, level: 80, promotion: 6, rank: 0 });
  }
  showToast(t('toastE0S1Applied', { name: meta.name }), 'success');
}

// Quick Set Single Avatar to E6S5 (Lv 80 + Prom 6 + E6 + Max Skills + S5 Signature Light Cone)
async function setAvatarE6S5(avatarId) {
  const aid = parseInt(avatarId, 10);
  const meta = getAvatarInfo(aid);
  const target = state.avatarsList.find(a => a.avatar_id === aid);
  if (target) {
    target.level = 80;
    target.promotion = 6;
    target.rank = 6;
  }
  if (!state.fullFreesrData) {
    state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
  }
  state.fullFreesrData.avatars = state.fullFreesrData.avatars || {};
  state.fullFreesrData.lightcones = state.fullFreesrData.lightcones || [];

  if (!state.fullFreesrData.avatars[aid]) {
    state.fullFreesrData.avatars[aid] = {
      owner_uid: 0,
      avatar_id: aid,
      level: 80,
      promotion: 6,
      techniques: techniqueBuffIds(aid),
      sp_max: 140,
      sp_value: 70,
      data: { rank: 6, skills: {}, skills_by_anchor_type: {} }
    };
  }
  const av = state.fullFreesrData.avatars[aid];
  av.level = 80;
  av.promotion = 6;
  av.data = av.data || {};
  av.data.rank = 6;
  maxAvatarSkills(av.data, aid, avatarPath(aid));

  const lcId = SIGNATURE_LIGHTCONES[aid] || 21001;

  let existingLc = state.fullFreesrData.lightcones.find(lc => lc.equip_avatar === aid);
  if (existingLc) {
    existingLc.item_id = lcId;
    existingLc.level = 80;
    existingLc.promotion = 6;
    existingLc.rank = 5;
  } else {
    const maxUid = state.fullFreesrData.lightcones.reduce((m, lc) => Math.max(m, lc.internal_uid || 0), 0);
    state.fullFreesrData.lightcones.push({
      internal_uid: maxUid + 1,
      item_id: lcId,
      level: 80,
      promotion: 6,
      rank: 5,
      equip_avatar: aid
    });
  }

  // Equip optimal relics
  await autoEquipRecommendedRelics(aid, false);

  renderAvatarsGrid();
  loadEquipment();

  if (canPushFreesr()) {
    try {
      if (state.serverMode === 'gac') {
        await apiCall('/api/avatar/rank', 'POST', { avatar_id: aid, rank: 6 });
        await apiCall('/api/freesr/avatars', 'POST', { avatar_id: aid, level: 80, promotion: 6, rank: 6 });
      } else {
        await saveFreesrChangesToServer();
      }
    } catch (e) {
      console.warn('Sync E6S5 failed:', e);
    }
  }

  if (state.selectedAvatarDetail?.avatar_id === aid) {
    openAvatarDetailModal(target || { avatar_id: aid, level: 80, promotion: 6, rank: 6 });
  }
  showToast(t('toastE6S5Applied', { name: meta.name }), 'success');
}

// Quick Max Single Avatar (Lv 80 + Prom 6 + E6 + Max Traces)
async function maxSingleAvatar(avatarId) {
  await setAvatarE6S5(avatarId);
}

// Active Lightcone Superimposition Rank in Modal (1 - 5)
let selectedLcRank = 5;

// Modal Sub-tabs Handler
// Signature light cones and recommended builds are generated by
// scripts/sync-data.mjs. Per character it keeps the hand-written entry from
// scripts/data/overrides.json when there is one, otherwise the game's own
// recommendation adjusted by player usage data.
const GAME_BUILDS = await loadGameData('builds.json');
const SIGNATURE_LIGHTCONES = Object.fromEntries(Object.entries(GAME_BUILDS)
  .filter(([, record]) => record.signature).map(([id, record]) => [id, record.signature]));
const CHARACTER_OPTIMAL_BUILDS = Object.fromEntries(Object.entries(GAME_BUILDS)
  .filter(([, record]) => record.build).map(([id, record]) => [id, record.build]));

function getOptimalBuildForAvatar(avatarId) {
  const aid = parseInt(avatarId, 10);
  if (CHARACTER_OPTIMAL_BUILDS[aid]) {
    return CHARACTER_OPTIMAL_BUILDS[aid];
  }
  const meta = getAvatarInfo(aid);
  const elem = normalizeElement(meta.rawElement || meta.element);
  const path = normalizePath(meta.rawPath || meta.path);

  const elemAffixMap = {
    Physical: 4, Fire: 5, Ice: 6, Lightning: 7, Thunder: 7, Wind: 8, Quantum: 9, Imaginary: 10
  };
  const sphereAffix = elemAffixMap[elem] || 2;

  if (path === 'Destruction') {
    return { cavern: 119, planar: 314, body: 4, feet: 4, sphere: sphereAffix, rope: 4, substats: [8, 9, 7, 5] };
  } else if (path === 'Hunt') {
    return { cavern: 120, planar: 314, body: 4, feet: 4, sphere: sphereAffix, rope: 4, substats: [8, 9, 7, 5] };
  } else if (path === 'Erudition') {
    return { cavern: 115, planar: 306, body: 4, feet: 2, sphere: sphereAffix, rope: 4, substats: [8, 9, 5, 7] };
  } else if (path === 'Harmony') {
    return { cavern: 114, planar: 310, body: 1, feet: 4, sphere: 1, rope: 2, substats: [7, 11, 4, 6] };
  } else if (path === 'Nihility') {
    if (['Fire', 'Wind'].includes(elem)) {
      return { cavern: 116, planar: 311, body: 2, feet: 4, sphere: sphereAffix, rope: 4, substats: [7, 5, 10, 12] };
    }
    return { cavern: 110, planar: 312, body: 7, feet: 4, sphere: sphereAffix, rope: 2, substats: [7, 10, 11, 4] };
  } else if (path === 'Preservation') {
    return { cavern: 103, planar: 304, body: 3, feet: 4, sphere: 3, rope: 5, substats: [6, 7, 11, 4] };
  } else if (path === 'Abundance') {
    return { cavern: 101, planar: 302, body: 6, feet: 4, sphere: 1, rope: 2, substats: [7, 4, 11, 6] };
  } else if (path === 'Remembrance') {
    return { cavern: 121, planar: 316, body: 4, feet: 4, sphere: sphereAffix, rope: 2, substats: [8, 9, 7, 11] };
  }
  return { cavern: 120, planar: 314, body: 4, feet: 4, sphere: sphereAffix, rope: 4, substats: [8, 9, 7, 5] };
}

// Recommended Relic Builds by Path (Fallback summary)
const RECOMMENDED_RELIC_BUILDS = {
  Preservation: { cavern: 103, planar: 304, name: "Knight of Purity (4) + Belobog (2)" },
  Abundance: { cavern: 101, planar: 302, name: "Passerby (4) + Fleet (2)" },
  Harmony: { cavern: 114, planar: 310, name: "Messenger (4) + Broken Keel (2)" },
  Nihility: { cavern: 110, planar: 312, name: "Eagle (4) + Penacony (2)" },
  Hunt: { cavern: 120, planar: 314, name: "Valorous (4) + Duran (2)" },
  Destruction: { cavern: 119, planar: 315, name: "Iron Cavalry (4) + Kalpagni (2)" },
  Erudition: { cavern: 115, planar: 306, name: "Grand Duke (4) + Inert Salsotto (2)" },
  Remembrance: { cavern: 121, planar: 316, name: "Sacerdos (4) + Lushaka (2)" },
  Elation: { cavern: 115, planar: 306, name: "Grand Duke (4) + Inert Salsotto (2)" }
};

// Lightcone Art URL Resolvers (our own copy -> Metadata -> Gachabase CDN -> StarRailRes)
const getLightconeArtSrc = (lcId) => localImage(lightconeArtUrl(lcId));
function lightconeArtUrl(lcId) {
  const id = parseInt(lcId, 10);
  const meta = LIGHTCONE_METADATA[id];
  if (meta?.images?.fullArt) return meta.images.fullArt;
  if (meta?.images?.thumbnail) return meta.images.thumbnail;
  if (GACHABASE_IMAGE_CACHE.lightcones[id]) return GACHABASE_IMAGE_CACHE.lightcones[id];
  if (KNOWN_GACHABASE_ASSETS.lightcones[id]) return KNOWN_GACHABASE_ASSETS.lightcones[id];
  if (id === 23065) {
    return './assets/lightcones/23065.png';
  }
  return `https://static.nanoka.cc/assets/hsr/lightconemaxfigures/${id}.webp`;
}

function getLightconeArtFallback(lcId) {
  const id = parseInt(lcId, 10);
  const meta = LIGHTCONE_METADATA[id];
  if (meta?.images?.thumbnail) return meta.images.thumbnail;
  if (meta?.images?.fullArt) return meta.images.fullArt;
  if (GACHABASE_IMAGE_CACHE.lightconeThumbs[id]) return GACHABASE_IMAGE_CACHE.lightconeThumbs[id];
  if (KNOWN_GACHABASE_ASSETS.lightconeThumbs[id]) return KNOWN_GACHABASE_ASSETS.lightconeThumbs[id];
  if (GACHABASE_IMAGE_CACHE.lightcones[id]) return GACHABASE_IMAGE_CACHE.lightcones[id];
  if (KNOWN_GACHABASE_ASSETS.lightcones[id]) return KNOWN_GACHABASE_ASSETS.lightcones[id];
  if (id === 23065) {
    return 'https://cdn.gachabase.net/hsr/assets/500cfc18698932759756f6b3ba4db417.png';
  }
  return `https://cdn.jsdelivr.net/gh/Mar-7th/StarRailRes@master/image/light_cone_preview/${id}.png`;
}

const getAvatarIconSrc = (aid) => localImage(avatarIconUrl(aid));
function avatarIconUrl(aid) {
  const id = parseInt(aid, 10);
  const meta = AVATAR_METADATA[id];
  if (meta?.images?.icon) return meta.images.icon;
  if (meta?.images?.square) return meta.images.square;
  if (GACHABASE_IMAGE_CACHE.avatars[id]) return GACHABASE_IMAGE_CACHE.avatars[id];
  if (KNOWN_GACHABASE_ASSETS.avatars[id]) return KNOWN_GACHABASE_ASSETS.avatars[id];
  return `./assets/avatars/${id}.png`;
}

const getAvatarSplashSrc = (aid) => localImage(avatarSplashUrl(aid));
function avatarSplashUrl(aid) {
  const id = parseInt(aid, 10);
  const meta = AVATAR_METADATA[id];
  if (meta?.images?.splash) return meta.images.splash;
  if (meta?.images?.fullArt) return meta.images.fullArt;
  if (GACHABASE_IMAGE_CACHE.avatarSplash[id]) return GACHABASE_IMAGE_CACHE.avatarSplash[id];
  if (KNOWN_GACHABASE_ASSETS.avatarSplash[id]) return KNOWN_GACHABASE_ASSETS.avatarSplash[id];
  return `https://cdn.jsdelivr.net/gh/Mar-7th/StarRailRes@master/image/character_portrait/${id}.png`;
}


// Modal Sub-tabs Handler
function switchModalSubtab(targetId) {
  const tabBtns = document.querySelectorAll('.modal-subtab-btn');
  tabBtns.forEach(b => {
    if (b.getAttribute('data-modaltab') === targetId) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });
  document.querySelectorAll('.modal-subtab-content').forEach(c => {
    if (c.id === targetId) {
      c.style.display = 'block';
      c.classList.add('active');
      // Only when the tabs are used: opening the editor has its own entrance.
      if (motionOn() && el.modalAvatarDetail.classList.contains('active')) {
        c.animate([{ opacity: 0, translate: '0 14px' }, {}], { duration: 170, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
      }
    } else {
      c.style.display = 'none';
      c.classList.remove('active');
    }
  });
  if (state.selectedAvatarDetail) {
    const aid = state.selectedAvatarDetail.avatar_id;
    if (targetId === 'modaltab-showcase') {
      renderShowcaseCard(aid);
    } else if (targetId === 'modaltab-overview') {
      renderModalOverviewTab(aid);
    } else if (targetId === 'modaltab-relics') {
      renderModalRelicsTab(aid);
    } else if (targetId === 'modaltab-skills') {
      renderModalSkillsTab(aid);
    } else if (targetId === 'modaltab-build-guide') {
      renderCharacterBuildGuide(aid);
    }
  }
}

// One ranked list of the build guide. Items: { name, icon?, usage?, value? }.
// An item with a value can be picked for `group` (a key of the build choice).
function renderGuideList(title, items, group) {
  const percent = (usage) => (usage < 0.1 ? '<0.1' : Number(usage).toLocaleString(undefined, { maximumFractionDigits: 1 }));
  const rows = (items || []).map(item => {
    const body = `${item.icon || ''}<span class="guide-name">${escapeHtml(item.name)}</span>
      ${item.usage === undefined ? '' : `<strong>${escapeHtml(percent(item.usage))}%</strong>`}`;
    return item.value === undefined
      ? `<li><span class="guide-pick is-fixed">${body}</span></li>`
      : `<li><button type="button" class="guide-pick" data-guide-group="${group}" data-guide-value="${escapeHtml(JSON.stringify(item.value))}" aria-pressed="false"><span class="guide-mark" aria-hidden="true"></span>${body}</button></li>`;
  }).join('');
  return `<div class="guide-list"><h4>${escapeHtml(title)}</h4>${rows ? `<ol>${rows}</ol>` : `<p>${escapeHtml(t('buildGuideNoSample'))}</p>`}</div>`;
}

const guideArt = (src, kind) => `<img class="guide-art ${kind}" src="${escapeHtml(src)}" alt="" onerror="this.style.visibility='hidden'">`;
const guideCone = (id) => ({ value: Number(id), name: getLightconeInfo(id).name, icon: guideArt(getLightconeIconSrc(id), 'is-cone') });
const guideSet = (id) => ({ value: Number(id), name: getRelicSetInfo(id).name, icon: guideArt(getRelicImage(id), 'is-set') });

// Usage data names everything in English; show our own names and art for what
// we can match and the original text for the rest.
function guideUsageCone(item) {
  const id = Object.keys(LIGHTCONE_METADATA).find(key => LIGHTCONE_METADATA[key].names?.en === item.name);
  return { ...(id ? guideCone(id) : { name: item.name }), usage: item.usage };
}
function guideUsageSet(item, recommended, paired = () => []) {
  // "Set A, Set B" is a 2+2 build and "Set A, Flex" leaves the other two free;
  // a set name can hold a comma itself.
  const at = (key) => item.name.indexOf(RELIC_SET_METADATA[key].names.en);
  const ids = Object.keys(RELIC_SET_METADATA)
    .filter(key => RELIC_SET_METADATA[key].names?.en && at(key) >= 0)
    .sort((a, b) => at(a) - at(b));
  if (!ids.length) return item; // a set we have no data for cannot be picked
  const names = ids.map(id => getRelicSetInfo(id).name);
  let value = Number(ids[0]);
  if (ids.length > 1) value = [ids[0], ids[0], ids[1], ids[1]].map(Number);
  if (item.name.endsWith(', Flex')) {
    names.push(t('buildGuideFlex'));
    // The free pair takes the best recommended set that is not the fixed one and
    // has no row of its own, so two rows never stand for the same build.
    const other = recommended.find(id => id !== value && !paired(value).includes(id));
    value = other ? [value, value, other, other] : value;
  }
  return { value, name: names.join(' + '), icon: guideSet(ids[0]).icon, usage: item.usage };
}
const GUIDE_STAT_KEYS = {
  HP: 'hp', ATK: 'atk', DEF: 'def', 'CRIT Rate': 'critRate', 'CRIT DMG': 'critDmg', 'Outgoing Healing Boost': 'heal',
  'Effect Hit Rate': 'ehr', 'Break Effect': 'breakEffect', 'Energy Regeneration Rate': 'energy'
};
function guideUsageStat(item, slot) {
  const element = SPHERE_ELEMENTS.find(name => item.name === `${name} DMG Boost`);
  const stat = PERCENT_STAT_LABELS[GUIDE_STAT_KEYS[item.name]];
  let icon = '';
  let name = item.name;
  if (element) [icon, name] = [elementStatIcon(element), t('statDmgBoost', { element: translateElement(element) })];
  else if (item.name === 'SPD') [icon, name] = ['IconSpeed', t('statSpd')];
  else if (stat) [icon, name] = [stat[0], t(stat[1])];
  let value = MAIN_STAT_BY_SLOT[slot].indexOf(GUIDE_STAT_KEYS[item.name]) + 1;
  if (element) value = SPHERE_ELEMENTS.indexOf(element) + 4;
  if (item.name === 'SPD') value = 4;
  return { value: value || undefined, name, icon: getStatIconHtml(icon, 18), usage: item.usage };
}

const BUILD_GUIDE_MODE_KEYS = {
  'Memory of Chaos': 'buildGuideModeMoc',
  'Pure Fiction': 'buildGuideModePf',
  'Apocalyptic Shadow': 'buildGuideModeAs',
  'Anomaly Arbitration': 'buildGuideModeAa'
};

const BUILD_SOURCE_KEYS = {
  manual: 'buildGuideSourceManual',
  usage: 'buildGuideSourceUsage',
  ingame: 'buildGuideSourceIngame',
  path: 'buildGuideSourcePath'
};

// The game ships its own recommended sets and stats for every character,
// including unreleased ones, so a new character has guidance before any
// player statistics exist.
function renderIngameRecommendation(avatarId) {
  const record = GAME_BUILDS[String(avatarId)];
  const ingame = record?.ingame;
  if (!ingame) return '';
  const stats = (slot, ids) => ids.map(id => {
    const main = relicMainStat(slot, id, 15);
    return { value: id, name: main?.label || getRelicMainAffixName(slot, id), icon: getStatIconHtml(main?.icon, 18) };
  });
  const substats = ingame.substats.map(id => {
    const stat = relicSubstat(id);
    return { value: id, name: stat.label, icon: getStatIconHtml(stat.icon, 18) };
  });
  const sourceKey = BUILD_SOURCE_KEYS[record.source] || BUILD_SOURCE_KEYS.path;
  return `
    <section class="guide-section">
      <div class="skill-section-head">
        <h3>${escapeHtml(t('buildGuideIngameTitle'))}</h3>
        <button type="button" class="btn btn-sm btn-secondary" id="btn-guide-open-equipment">${escapeHtml(t('buildGuideOpenEquipment'))}</button>
      </div>
      <p class="guide-note">${escapeHtml(t('buildGuideIngameNote'))} ${escapeHtml(t('buildGuideAutoSource', { source: t(sourceKey) }))}</p>
      ${AVATAR_METADATA[String(avatarId)]?.beta ? `<p class="guide-note is-warning">${escapeHtml(t('buildGuideBeta'))}</p>` : ''}
      <div class="guide-gear">
        ${renderGuideList(t('buildGuideIngameLightCones'), (record.lightcones || []).map(guideCone), 'lc')}
        ${renderGuideList(t('buildGuideIngameRelicSets'), ingame.cavern.map(guideSet), 'cavern')}
        ${renderGuideList(t('buildGuideIngamePlanarSets'), ingame.planar.map(guideSet), 'planar')}
      </div>
      <div class="guide-stats">
        ${renderGuideList(t('buildGuideBody'), stats(3, ingame.body), 'body')}
        ${renderGuideList(t('buildGuideFeet'), stats(4, ingame.feet), 'feet')}
        ${renderGuideList(t('buildGuideSphere'), stats(5, ingame.sphere), 'sphere')}
        ${renderGuideList(t('buildGuideRope'), stats(6, ingame.rope), 'rope')}
        ${renderGuideList(t('buildGuideSubstats'), substats, 'sub')}
      </div>
    </section>
  `;
}

// The relic sets players use, as sets that can be equipped.
function usageCaverns(avatarId) {
  const sets = PRYDWEN_BUILD_GUIDES.profiles[String(avatarId)]?.relicSets || [];
  const recommended = GAME_BUILDS[String(avatarId)]?.ingame?.cavern || [];
  // Sets that a "Set A, Set B" row already pairs with `id`.
  const pairs = sets.filter(item => !item.name.endsWith(', Flex'))
    .map(item => guideUsageSet(item, []).value).filter(Array.isArray);
  const paired = (id) => pairs.filter(pair => pair.includes(id)).flat();
  return sets.map(item => guideUsageSet(item, recommended, paired));
}

function renderUsageGuide(avatarId) {
  const profile = PRYDWEN_BUILD_GUIDES.profiles[String(avatarId)];
  const source = PRYDWEN_BUILD_GUIDES.source;
  const count = Number(profile?.count || profile?.sampleSize || 0);
  const modeKey = BUILD_GUIDE_MODE_KEYS[profile?.mode];
  const url = `https://www.prydwen.gg/star-rail/characters/${profile?.slug ? encodeURIComponent(profile.slug) : ''}`;
  const facts = [
    count > 0 && t('buildGuideSampleCount', { count: count.toLocaleString(), mode: modeKey ? t(modeKey) : (profile.mode || 'endgame') }),
    t('buildGuideSnapshot', { version: source.version, date: source.collectedAt })
  ].filter(Boolean).join(' · ');
  const stat = (key, slot) => (profile.mainStats[key] || []).map(item => guideUsageStat(item, slot));
  return {
    hasData: count > 0,
    html: `
    <section class="guide-section">
      <div class="skill-section-head">
        <h3>${escapeHtml(t('buildGuideTitle'))}</h3>
        <a class="btn btn-sm btn-secondary" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('buildGuideOpenPrydwen'))}</a>
      </div>
      ${count > 0 ? `
        <p class="guide-note">${escapeHtml(facts)}</p>
        <p class="guide-note">${escapeHtml(t('buildGuideDescription'))}</p>
        ${count < 20 ? `<p class="guide-note is-warning">${escapeHtml(t('buildGuideLowSample'))}</p>` : ''}
        <div class="guide-gear">
          ${renderGuideList(t('buildGuideLightCones'), profile.lightCones?.map(guideUsageCone), 'lc')}
          ${renderGuideList(t('buildGuideRelicSets'), usageCaverns(avatarId), 'cavern')}
          ${renderGuideList(t('buildGuidePlanarSets'), profile.planarSets?.map(item => guideUsageSet(item, [])), 'planar')}
        </div>
        <div class="guide-stats">
          ${renderGuideList(t('buildGuideBody'), stat('body', 3), 'body')}
          ${renderGuideList(t('buildGuideFeet'), stat('feet', 4), 'feet')}
          ${renderGuideList(t('buildGuideSphere'), stat('sphere', 5), 'sphere')}
          ${renderGuideList(t('buildGuideRope'), stat('rope', 6), 'rope')}
        </div>
      ` : `<p class="guide-note">${escapeHtml(t('buildGuideNoData'))}</p>`}
      <p class="guide-note guide-credit">${escapeHtml(t('buildGuideCredit', { credit: source.credit }))} <a href="https://huggingface.co/datasets/LvlUrArti/MocDataProcessed" target="_blank" rel="noopener noreferrer">${escapeHtml(source.dataset)}</a></p>
    </section>`
  };
}

function renderCharacterBuildGuide(avatarId) {
  const container = document.getElementById('build-guide-content');
  if (!container) return;
  const aid = parseInt(avatarId, 10);
  const relics = (state.fullFreesrData?.relics || []).filter(r => r.equip_avatar === aid);
  const worn = (state.fullFreesrData?.lightcones || []).find(lc => lc.equip_avatar === aid);
  const start = currentChoice(relics, worn?.item_id || SIGNATURE_LIGHTCONES[aid], getOptimalBuildForAvatar(aid));
  // Rolled pieces do not always lead with the substat that was asked for.
  start.sub = guideSubByAvatar[aid] ?? getOptimalBuildForAvatar(aid).substats[0];
  guidePick = { aid, relics, start, hasCone: Boolean(worn), choice: { ...start } };

  // Whichever source has something to say comes first.
  const usage = renderUsageGuide(avatarId);
  const ingame = renderIngameRecommendation(avatarId);
  container.innerHTML = `
    <div class="guide-equip">
      <p class="guide-note">${escapeHtml(t('buildGuidePickHint'))}</p>
      <button type="button" class="btn btn-sm btn-primary" id="btn-guide-equip">${escapeHtml(t('buildGuideEquip'))}</button>
    </div>
    ${usage.hasData ? usage.html + ingame : ingame + usage.html}`;
  updateGuidePicks(container);
  container.querySelectorAll('.guide-pick[data-guide-group]').forEach(button => button.addEventListener('click', () => {
    const { guideGroup: group, guideValue } = button.dataset;
    const value = JSON.parse(guideValue);
    guidePick.choice[group] = group === 'cavern' ? cavernSlots(value) : value;
    updateGuidePicks(container);
  }));
  document.getElementById('btn-guide-equip')?.addEventListener('click', equipGuidePick);
  document.getElementById('btn-guide-open-equipment')?.addEventListener('click', () => switchModalSubtab('modaltab-relics'));
}

// The picks of the open Build Guide: `start` is what the character wears.
let guidePick = null;
const guideSubByAvatar = {};
const cavernSlots = (value) => (Array.isArray(value) ? value : [value, value, value, value]);

function guideChanges() {
  const { relics, start, choice, hasCone } = guidePick;
  return {
    cone: Boolean(choice.lc) && (!hasCone || choice.lc !== start.lc),
    slots: slotsToReplace(relics, choice, start)
  };
}

function updateGuidePicks(container) {
  container.querySelectorAll('.guide-pick[data-guide-group]').forEach(button => {
    const { guideGroup: group, guideValue } = button.dataset;
    const value = JSON.parse(guideValue);
    const picked = guidePick.choice[group];
    button.setAttribute('aria-pressed', String(group === 'cavern' ? sameCavern(cavernSlots(value), picked) : value === picked));
  });
  const { cone, slots } = guideChanges();
  document.getElementById('btn-guide-equip').disabled = !cone && !slots.length;
}

async function equipGuidePick() {
  const { aid, choice } = guidePick;
  const { cone, slots } = guideChanges();
  const button = document.getElementById('btn-guide-equip');
  button.disabled = true;
  guideSubByAvatar[aid] = choice.sub;
  if (slots.length) setBuildRelicsLocal(aid, buildFromChoice(choice, getOptimalBuildForAvatar(aid)), slots);
  if (cone) {
    // Saves the relics above too, and reports the result itself.
    await equipLightconeToAvatar(aid, choice.lc, selectedLcRank || 5, 80);
  } else {
    const saved = await tryPushOrCacheFreesr();
    if (saved) showToast(t('buildGuideEquipped', { name: getAvatarInfo(aid).name }), 'success');
  }
  loadEquipment();
  if (state.selectedAvatarDetail?.avatar_id !== aid) return;
  renderModalOverviewTab(aid);
  renderModalRelicsTab(aid);
  renderShowcaseCard(aid);
  renderCharacterBuildGuide(aid);
}

// ==========================================
// Builds for many characters at once (JSON page)
// ==========================================
// avatar ID -> { on, lc, cavern, planar }; kept until the page is reloaded.
const buildPicks = new Map();

function buildPickerOptions(aid) {
  const profile = PRYDWEN_BUILD_GUIDES.profiles[String(aid)] || {};
  return buildOptions(getOptimalBuildForAvatar(aid), GAME_BUILDS[String(aid)], {
    lc: (profile.lightCones || []).map(item => Number(guideUsageCone(item).value)),
    cavern: usageCaverns(aid).map(item => item.value),
    planar: (profile.planarSets || []).map(item => guideUsageSet(item, []).value).filter(Number.isInteger)
  });
}

function buildPickOf(aid) {
  if (!buildPicks.has(aid)) {
    const options = buildPickerOptions(aid);
    buildPicks.set(aid, { on: false, lc: options.lc[0] || 0, cavern: options.cavern[0], planar: options.planar[0] });
  }
  return buildPicks.get(aid);
}

function buildPickerIds() {
  const search = document.getElementById('build-picker-search').value.trim().toLowerCase();
  return Object.keys(AVATAR_METADATA).map(Number).filter(id => !search || avatarMatches(id, search)).sort((a, b) => b - a);
}

function renderBuildPicker() {
  const list = document.getElementById('build-picker-list');
  const setName = (value) => [...new Set([value].flat())].map(id => getRelicSetInfo(id).name).join(' + ');
  const select = (aid, group, values, picked, name) => `
    <select class="form-select" data-build-group="${group}" aria-label="${escapeHtml(`${t(`buildPicker_${group}`)} · ${getAvatarInfo(aid).name}`)}">
      ${values.map(value => `<option value="${escapeHtml(JSON.stringify(value))}" ${JSON.stringify(value) === JSON.stringify(picked) ? 'selected' : ''}>${escapeHtml(name(value))}</option>`).join('')}
    </select>`;
  const rows = buildPickerIds().map(aid => {
    const options = buildPickerOptions(aid);
    const pick = buildPickOf(aid);
    return `
      <div class="build-row ${pick.on ? 'is-on' : ''}" data-avatar-id="${aid}">
        <label class="build-row-who">
          <input type="checkbox" ${pick.on ? 'checked' : ''}>
          <img src="${getAvatarIconSrc(aid)}" onerror="handleAvatarImgError(this, ${aid})" loading="lazy" alt="">
          <span>${escapeHtml(getAvatarInfo(aid).name)}</span>
        </label>
        ${select(aid, 'lc', [...options.lc, 0], pick.lc, value => (value ? getLightconeInfo(value).name : t('buildPickerKeepCone')))}
        ${select(aid, 'cavern', options.cavern, pick.cavern, setName)}
        ${select(aid, 'planar', options.planar, pick.planar, setName)}
      </div>`;
  });
  list.innerHTML = rows.join('') || `<p class="build-picker-empty">${escapeHtml(t('buildPickerNoMatch'))}</p>`;
  updateBuildPickerCount();
}

function updateBuildPickerCount() {
  const count = [...buildPicks.values()].filter(pick => pick.on).length;
  const button = document.getElementById('btn-build-picker-apply');
  button.disabled = !count;
  button.textContent = t('buildPickerApply', { count });
}

function tickBuildPicks(ids, on) {
  ids.forEach(id => { buildPickOf(id).on = on; });
  renderBuildPicker();
}

async function applyBuildPicks() {
  const button = document.getElementById('btn-build-picker-apply');
  button.disabled = true;
  const preset = { E0S1: { rank: 0, cone: 1 }, E6S5: { rank: 6, cone: 5 } }[document.getElementById('build-picker-rank').value];
  const picked = [...buildPicks].filter(([, pick]) => pick.on);
  await keepJsonBackup('freesr');
  try {
    const save = state.fullFreesrData ||= { avatars: {}, lightcones: [], relics: [] };
    save.avatars ||= {};
    save.lightcones ||= [];
    initAvatarsList();
    for (const [aid, pick] of picked) {
      const avatar = save.avatars[aid] ||= unbuiltAvatar(aid, avatarPath(aid));
      if (preset) {
        avatar.level = 80;
        avatar.promotion = 6;
        (avatar.data ||= {}).rank = preset.rank;
        maxAvatarSkills(avatar.data, aid, avatarPath(aid), { keepExisting: true });
      }
      const listed = state.avatarsList.find(item => item.avatar_id === aid);
      if (listed) Object.assign(listed, { level: avatar.level, promotion: avatar.promotion, rank: avatar.data?.rank ?? 0 });
      let cone = save.lightcones.find(item => item.equip_avatar === aid);
      if (!cone && pick.lc) {
        cone = { internal_uid: nextConeUid(), item_id: pick.lc, level: 80, promotion: 6, rank: 1, equip_avatar: aid };
        save.lightcones.push(cone);
      }
      if (cone && pick.lc) cone.item_id = pick.lc;
      if (cone && preset) Object.assign(cone, { level: 80, promotion: 6, rank: preset.cone });
      setBuildRelicsLocal(aid, { ...getOptimalBuildForAvatar(aid), cavern: pick.cavern, planar: pick.planar });
    }
    const saved = await tryPushOrCacheFreesr();
    renderAvatarsGrid();
    loadEquipment();
    showFreesrInEditor();
    if (el.statAvatars) el.statAvatars.textContent = Object.keys(save.avatars).length;
    buildPicks.forEach(pick => { pick.on = false; });
    document.getElementById('modal-build-picker').classList.remove('active');
    if (saved) showToast(t('buildPickerDone', { count: picked.length }), 'success');
  } catch (err) {
    showError(err);
  }
  updateBuildPickerCount();
}

function setupBuildPicker() {
  const modal = document.getElementById('modal-build-picker');
  const list = document.getElementById('build-picker-list');
  const close = () => modal.classList.remove('active');
  const on = (id, type, run) => document.getElementById(id).addEventListener(type, run);
  on('btn-build-picker', 'click', () => {
    renderBuildPicker();
    modal.classList.add('active');
    document.getElementById('build-picker-search').focus();
  });
  on('btn-close-build-picker', 'click', close);
  modal.addEventListener('click', event => { if (event.target === modal) close(); });
  on('build-picker-search', 'input', renderBuildPicker);
  on('btn-build-picker-all', 'click', () => tickBuildPicks(buildPickerIds(), true));
  on('btn-build-picker-none', 'click', () => tickBuildPicks([...buildPicks.keys()], false));
  on('btn-build-picker-apply', 'click', applyBuildPicks);
  list.addEventListener('change', event => {
    const row = event.target.closest('.build-row');
    const pick = buildPickOf(Number(row.dataset.avatarId));
    const group = event.target.dataset.buildGroup;
    if (group) pick[group] = JSON.parse(event.target.value);
    // Choosing a build for a character means wanting it.
    pick.on = group ? true : event.target.checked;
    row.querySelector('input').checked = pick.on;
    row.classList.toggle('is-on', pick.on);
    updateBuildPickerCount();
  });
}

function setupModalSubtabs() {
  const tabBtns = document.querySelectorAll('.modal-subtab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-modaltab');
      switchModalSubtab(targetId);
    });
  });
}

function updateLcRankPips(rank) {
  selectedLcRank = rank;
  document.querySelectorAll('.lc-super-pip').forEach(btn => {
    const r = parseInt(btn.getAttribute('data-rank'), 10);
    btn.classList.toggle('active', r <= rank);
    btn.classList.toggle('is-current', r === rank);
    btn.setAttribute('aria-pressed', String(r === rank));
  });
}

// Lightcone Passive Skill Descriptions with dynamic rank values
function getLightconePassiveDesc(lcId, rank = 5) {
  const id = parseInt(lcId, 10);
  const r = Math.max(1, Math.min(5, rank));
  const meta = LIGHTCONE_METADATA[id];
  if (meta?.passive) {
    const values = meta.passive.values[r - 1];
    return (meta.passive[getCurrentLanguage()] || meta.passive.en).replace(/\{(\d+)\}(%?)/g, (_, index, percent) => `<strong>${values[Number(index)]}${percent}</strong>`);
  }

  // The rank-scaled descriptions below are authored in Thai. Other locales use
  // the localized description shipped with the lightcone metadata instead.
  if (getCurrentLanguage() === 'th') {
  const passives = {
    21001: `ทำให้ DEF ของผู้สวมใส่เพิ่มขึ้น <strong>${16 + (r - 1) * 2}%</strong> หลังจากเข้าสู่การต่อสู้ จะทำให้ความต้านทานทุกประเภทของตัวละครฝ่ายเราทั้งหมดเพิ่มขึ้น <strong>${8 + (r - 1)}%</strong> โดยสกิลชนิดเดียวกันจะไม่สามารถซ้อนทับได้`,
    23024: `ทำให้ CRIT DMG ของผู้สวมใส่เพิ่มขึ้น <strong>${36 + (r - 1) * 6}%</strong> เมื่อโจมตีโดนเป้าหมาย จะติดสถานะ Mirage Fizzle ทำให้ได้รับความเสียหายเพิ่มขึ้น <strong>${24 + (r - 1) * 4}%</strong> และความเสียหายท่าไม้ตายเพิ่มขึ้น <strong>${24 + (r - 1) * 4}%</strong>`,
    23025: `ทำให้ Break Effect ของผู้สวมใส่เพิ่มขึ้น <strong>${60 + (r - 1) * 10}%</strong> เมื่อสร้าง Break DMG จะทำให้เป้าหมายติดสถานะ Routed ได้รับ Break DMG เพิ่มขึ้น <strong>${24 + (r - 1) * 4}%</strong> และลด SPD ลง 20%`,
    23001: `ทำให้ CRIT Rate ของผู้สวมใส่เพิ่มขึ้น <strong>${18 + (r - 1) * 3}%</strong> ระหว่างการต่อสู้ ทุกๆ 10 หน่วยของ SPD ที่เกิน 100 จะเพิ่ม DMG การโจมตีปกติและสกิล <strong>${6 + (r - 1)}%</strong> และเพิ่ม CRIT DMG ท่าไม้ตาย <strong>${12 + (r - 1) * 2}%</strong>`,
    23010: `ทำให้ CRIT DMG ของผู้สวมใส่เพิ่มขึ้น <strong>${36 + (r - 1) * 6}%</strong> เพิ่ม DMG สกิลและท่าไม้ตาย <strong>${18 + (r - 1) * 3}%</strong> และเสริม Somnus Corpus เพิ่ม DMG โจมตีต่อเนื่อง <strong>${48 + (r - 1) * 8}%</strong>`,
    23019: `ทำให้ Break Effect ของผู้สวมใส่เพิ่มขึ้น <strong>${60 + (r - 1) * 10}%</strong> หลังจากผู้สวมใส่ปล่อยท่าไม้ตาย ทีมสร้าง DMG เพิ่มขึ้น <strong>${24 + (r - 1) * 4}%</strong> 3 เทิร์น และฟื้นฟูแต้มสกิล 1 แต้ม`,
    23022: `ทำให้ DEF ของผู้สวมใส่เพิ่มขึ้น <strong>${40 + (r - 1) * 5}%</strong> เมื่อมอบโล่ให้เพื่อนร่วมทีม จะเพิ่ม CRIT DMG <strong>${40 + (r - 1) * 5}%</strong> 2 เทิร์น และทำให้ศัตรูได้รับ DMG เพิ่มขึ้น <strong>${10 + (r - 1) * 2}%</strong>`,
    23026: `เมื่อเพื่อนร่วมทีมโจมตี ผู้สวมใส่จะได้รับ Cantillation 1 ชั้น แต่ละชั้นเพิ่ม Energy Regeneration Rate <strong>${3 + (r - 1) * 0.5}%</strong> สูงสุด 5 ชั้น และเพิ่ม ATK ของทั้งทีม <strong>${48 + (r - 1) * 8}%</strong>`,
    23006: `ทำให้ DMG ของผู้สวมใส่เพิ่มขึ้น <strong>${24 + (r - 1) * 4}%</strong> หลังการโจมตีแต่ละครั้ง SPD เพิ่มขึ้น <strong>${4.8 + (r - 1) * 0.8}%</strong> สูงสุด 3 ชั้น และทำให้เป้าหมายติดสถานะ Erode เกิด DoT สายฟ้า <strong>${60 + (r - 1) * 10}%</strong>`,
    23030: `ทำให้ CRIT Rate ของผู้สวมใส่เพิ่มขึ้น <strong>${15 + (r - 1) * 2.5}%</strong> เมื่อโจมตีต่อเนื่อง ได้รับ Luminflux ซ้อนทับ 2 ชั้น แต่ละชั้นทำให้ท่าไม้ตายเมิน DEF ศัตรู <strong>${27 + (r - 1) * 4.5}%</strong>`,
    23014: `ทำให้ CRIT DMG ของผู้สวมใส่เพิ่มขึ้น <strong>${20 + (r - 1) * 3}%</strong> เมื่อเพื่อนร่วมทีมเสีย HP จะได้รับ Eclipse ซ้อนทับ 3 ชั้น ทำให้การโจมตีถัดไปสร้าง DMG เพิ่มขึ้น <strong>${14 + (r - 1) * 2.5}%</strong> และเมิน DEF <strong>${12 + (r - 1) * 2}%</strong>`,
    23015: `ทำให้ CRIT Rate ของผู้สวมใส่เพิ่มขึ้น <strong>${18 + (r - 1) * 3}%</strong> เมื่อปล่อย Basic ATK จะได้รับ Dragons Call เพิ่ม ATK <strong>${18 + (r - 1) * 3}%</strong> และ Energy Regeneration Rate <strong>${6 + (r - 1)}%</strong>`,
    23033: `ทำให้ Break Effect ของผู้สวมใส่เพิ่มขึ้น <strong>${60 + (r - 1) * 10}%</strong> เมื่อสร้าง Break DMG จะทำให้ศัตรูติดสถานะ Vulnerability ได้รับ DMG เพิ่มขึ้น <strong>${18 + (r - 1) * 3}%</strong>`,
    23032: `ทำให้ Energy Regeneration Rate ของผู้สวมใส่เพิ่มขึ้น <strong>${12 + (r - 1) * 2}%</strong> เมื่อปล่อยสกิลต่อสู้หรือท่าไม้ตาย จะเพิ่ม CRIT DMG ของพันธมิตร <strong>${48 + (r - 1) * 8}%</strong>`,
    23034: `ทำให้ CRIT Rate ของผู้สวมใส่เพิ่มขึ้น <strong>${12 + (r - 1) * 2}%</strong> เมื่อปล่อยท่าไม้ตาย จะสร้าง DMG น้ำแข็งเพิ่มเติม <strong>${60 + (r - 1) * 10}%</strong> ของ ATK แก่ศัตรูทั้งหมด`,
    23036: `ทำให้ HP สูงสุดของผู้สวมใส่เพิ่มขึ้น <strong>${30 + (r - 1) * 5}%</strong> และเมื่ออยู่ในสนามรบ สมาชิกทีมทุกคนสร้าง DMG เพิ่มขึ้น <strong>${24 + (r - 1) * 4}%</strong>`,
    24001: `เมื่อผู้สวมใส่โจมตี จะเพิ่ม ATK <strong>${8 + (r - 1) * 2}%</strong> สูงสุด 4 ชั้น และเมื่อทำลายจุดอ่อนศัตรู จะเพิ่ม DMG <strong>${12 + (r - 1) * 3}%</strong> เป็นเวลา 2 เทิร์น`
  };

  if (passives[id]) return passives[id];
  }

  const metaDesc = meta?.desc;
  if (metaDesc) return metaDesc;
  const pathName = meta ? translatePath(meta.path) : translatePath('Unknown');
  return t('lcPassiveFallback', { path: pathName, value: 12 + (r - 1) * 3 });
}

// Update Modal Lightcone Full Artwork and Details (Matching srtools / Firefly)
function updateModalLcFullView(lcId, rank = 5, level = 80) {
  const id = parseInt(lcId, 10);
  if (!id || !LIGHTCONE_METADATA[id]) {
    if (el.modalLcFullImg) el.modalLcFullImg.style.display = 'none';
    if (el.modalLcNoArt) el.modalLcNoArt.style.display = 'block';
    if (el.modalLcNameDisplay) el.modalLcNameDisplay.textContent = t('lcNoneEquipped');
    if (el.modalLcMetaDisplay) el.modalLcMetaDisplay.innerHTML = '';
    if (el.modalLcRankBadge) el.modalLcRankBadge.textContent = '-';
    if (el.modalLcPassiveDesc) el.modalLcPassiveDesc.innerHTML = t('lcSelectPrompt');
    return;
  }

  const meta = LIGHTCONE_METADATA[id];
  const info = getLightconeInfo(id);

  if (el.modalLcId) el.modalLcId.value = id;
  if (el.modalLcLevel) el.modalLcLevel.value = level;
  if (el.rangeLcLevel) el.rangeLcLevel.value = level;
  if (el.modalLcLvlVal) el.modalLcLvlVal.textContent = `${level} / 80`;

  // Full artwork image
  if (el.modalLcFullImg) {
    el.modalLcFullImg.style.display = 'block';
    if (el.modalLcNoArt) el.modalLcNoArt.style.display = 'none';
    const primarySrc = getLightconeArtSrc(id);
    const fallbackSrc = getLightconeArtFallback(id);
    el.modalLcFullImg.src = primarySrc;
    el.modalLcFullImg.onerror = function() {
      if (this.src !== fallbackSrc) {
        this.src = fallbackSrc;
      }
    };
  }

  if (el.modalLcArtWrapper) {
    el.modalLcArtWrapper.className = `lc-art-wrapper rarity-${info.rarity}`;
  }

  if (el.modalLcNameDisplay) {
    el.modalLcNameDisplay.textContent = info.name;
  }
  const stripName = document.getElementById('modal-lc-strip-name');
  if (stripName) stripName.textContent = `S${rank} ${info.name}`;
  const stripThumb = document.getElementById('modal-lc-strip-thumb');
  if (stripThumb) {
    stripThumb.hidden = false;
    stripThumb.onerror = () => { stripThumb.hidden = true; };
    stripThumb.src = getLightconeIconSrc(id);
  }

  if (el.modalLcMetaDisplay) {
    el.modalLcMetaDisplay.innerHTML = `
      ${getPathIconHtml(meta.path, 22)}
      <span class="path-badge" style="font-size: 0.75rem;">${info.path}</span>
      <span class="avatar-badge-rarity rarity-${info.rarity}" style="position: static; font-size: 0.75rem; padding: 0.15rem 0.5rem;">★ ${info.rarity}</span>
      <span style="font-size: 0.75rem; color: var(--text-muted);">(ID: ${id})</span>
    `;
  }

  if (el.modalLcRankBadge) {
    el.modalLcRankBadge.textContent = `S${rank} • Lv.${level}`;
  }

  updateLcRankPips(rank);

  if (el.modalLcPassiveDesc) {
    el.modalLcPassiveDesc.innerHTML = getLightconePassiveDesc(id, rank);
  }

  if (el.selectModalChangeLc) {
    el.selectModalChangeLc.value = id;
  }
}

// Populate Modal Change Lightcone Dropdown
function populateModalChangeLcDropdown(avatarPath) {
  if (!el.selectModalChangeLc) return;
  el.selectModalChangeLc.innerHTML = '';

  const allIds = Object.keys(LIGHTCONE_METADATA).sort((a, b) => {
    const metaA = LIGHTCONE_METADATA[a];
    const metaB = LIGHTCONE_METADATA[b];
    if (metaB.rarity !== metaA.rarity) return metaB.rarity - metaA.rarity;
    return parseInt(b, 10) - parseInt(a, 10);
  });

  const samePathGroup = document.createElement('optgroup');
  samePathGroup.label = t('lcSamePathGroup', { path: avatarPath });

  const otherPathGroup = document.createElement('optgroup');
  otherPathGroup.label = t('lcOtherPathGroup');

  allIds.forEach(id => {
    const meta = LIGHTCONE_METADATA[id];
    const info = getLightconeInfo(id);
    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = `★${info.rarity} [${info.path}] ${info.name} (ID: ${id})`;

    if (normalizePath(meta.path) === normalizePath(avatarPath)) {
      samePathGroup.appendChild(opt);
    } else {
      otherPathGroup.appendChild(opt);
    }
  });

  if (samePathGroup.children.length > 0) {
    el.selectModalChangeLc.appendChild(samePathGroup);
  }
  el.selectModalChangeLc.appendChild(otherPathGroup);
}

// Slot full definitions for relics
const SLOT_NAMES_FULL = {
  1: { nameKey: 'relicSlotHead', shortKey: 'slotHeadShort', icon: './assets/relic-slots/1.png', defaultStat: "HP (Flat)" },
  2: { nameKey: 'relicSlotHands', shortKey: 'slotHandsShort', icon: './assets/relic-slots/2.png', defaultStat: "ATK (Flat)" },
  3: { nameKey: 'relicSlotBody', shortKey: 'slotBodyShort', icon: './assets/relic-slots/3.png', defaultStat: "CRIT Rate / DMG" },
  4: { nameKey: 'relicSlotFeet', shortKey: 'slotFeetShort', icon: './assets/relic-slots/4.png', defaultStat: "SPD / ATK%" },
  5: { nameKey: 'relicSlotSphere', shortKey: 'slotSphereShort', icon: './assets/relic-slots/5.png', defaultStat: "Elemental DMG%" },
  6: { nameKey: 'relicSlotRope', shortKey: 'slotRopeShort', icon: './assets/relic-slots/6.png', defaultStat: "ERR / Break / ATK%" }
};

function getSlotInfo(slot) {
  const info = SLOT_NAMES_FULL[slot];
  if (!info) return { name: `${t('slot')} ${slot}`, short: `${t('slot')} ${slot}`, icon: '', defaultStat: '' };
  const name = t(info.nameKey);
  return { ...info, name, short: t(info.shortKey) };
}

function getRelicMainAffixName(slot, affixId) {
  const affixesBySlot = {
    1: { 1: "HP (Flat)" },
    2: { 1: "ATK (Flat)" },
    3: { 1: "HP%", 2: "ATK%", 3: "DEF%", 4: "CRIT Rate%", 5: "CRIT DMG%", 6: "Healing Boost%", 7: "Effect Hit Rate%" },
    4: { 1: "HP%", 2: "ATK%", 3: "DEF%", 4: "SPD" },
    5: { 1: "HP%", 2: "ATK%", 3: "DEF%", 4: "Physical DMG%", 5: "Fire DMG%", 6: "Ice DMG%", 7: "Lightning DMG%", 8: "Wind DMG%", 9: "Quantum DMG%", 10: "Imaginary DMG%" },
    6: { 1: "Break Effect%", 2: "Energy Regen Rate%", 3: "HP%", 4: "ATK%", 5: "DEF%" }
  };
  return affixesBySlot[slot]?.[affixId] || `Main Affix ${affixId}`;
}

function getRelicSubAffixName(affixId) {
  const map = {
    1: "HP (Flat)",
    2: "ATK (Flat)",
    3: "DEF (Flat)",
    4: "HP%",
    5: "ATK%",
    6: "DEF%",
    7: "SPD",
    8: "CRIT Rate%",
    9: "CRIT DMG%",
    10: "Effect Hit Rate%",
    11: "Effect RES%",
    12: "Break Effect%"
  };
  return map[affixId] || `Sub Affix ${affixId}`;
}

export const RELIC_SUBSTATS_CONFIG = [
  { id: 8, name: "CRIT Rate%", short: "CRIT Rate", icon: "IconCriticalChance" },
  { id: 9, name: "CRIT DMG%", short: "CRIT DMG", icon: "IconCriticalDamage" },
  { id: 7, name: "SPD", short: "SPD", icon: "IconSpeed" },
  { id: 5, name: "ATK%", short: "ATK%", icon: "IconAttack" },
  { id: 4, name: "HP%", short: "HP%", icon: "IconMaxHP" },
  { id: 6, name: "DEF%", short: "DEF%", icon: "IconDefence" },
  { id: 12, name: "Break Effect%", short: "Break", icon: "IconBreakUp" },
  { id: 10, name: "Effect Hit Rate%", short: "EHR", icon: "IconStatusProbability" },
  { id: 11, name: "Effect RES%", short: "RES", icon: "IconStatusResistance" },
  { id: 2, name: "ATK (Flat)", short: "ATK", icon: "IconAttack" },
  { id: 1, name: "HP (Flat)", short: "HP", icon: "IconMaxHP" },
  { id: 3, name: "DEF (Flat)", short: "DEF", icon: "IconDefence" }
];

export function formatRelicSubstatValue(affixId, rolls = 1, step = 0) {
  const id = parseInt(affixId, 10);
  const value = substatValue(id, parseInt(rolls, 10) || 1, step);
  if (id <= 3) return `${cut(value)}`;
  // The game shows one decimal, but players add rolls up: six max CRIT DMG
  // rolls of 6.48% are 38.88%, not 38.8%.
  return id === 7 ? cut(value, 1).toFixed(1) : `${cut(value, 2).toFixed(2)}%`;
}

export function getConflictingSubstat(slot, mainAffixId) {
  const map = {
    1: { 1: 1 },
    2: { 1: 2 },
    3: { 1: 4, 2: 5, 3: 6, 4: 8, 5: 9, 7: 10 },
    4: { 1: 4, 2: 5, 3: 6, 4: 7 },
    5: { 1: 4, 2: 5, 3: 6 },
    6: { 1: 12, 3: 4, 4: 5, 5: 6 }
  };
  return map[slot]?.[mainAffixId] || null;
}

const STAR_RAIL_RES_LANGS = {
  th: 'th', en: 'en', es: 'es', pt: 'pt', ru: 'ru', vi: 'vi',
  de: 'de', fr: 'fr', id: 'id', ja: 'jp', ko: 'kr', 'zh-CN': 'cn', 'zh-TW': 'cht'
};

async function loadCharacterSkillsData(lang = null) {
  const currentLang = lang || getCurrentLanguage() || 'th';
  const resLang = STAR_RAIL_RES_LANGS[currentLang] || 'en';

  if (state.skillsData && state.skillsData[resLang] && state.skillTreesData && state.skillTreesData[resLang]) {
    return { skills: state.skillsData[resLang], trees: state.skillTreesData[resLang] };
  }

  state.skillsData = state.skillsData || {};
  state.skillTreesData = state.skillTreesData || {};

  try {
    const [skillsRes, treesRes] = await Promise.all([
      fetch(`https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/index_min/${resLang}/character_skills.json`).then(r => r.json()),
      fetch(`https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/index_min/${resLang}/character_skill_trees.json`).then(r => r.json())
    ]);
    state.skillsData[resLang] = skillsRes;
    state.skillTreesData[resLang] = treesRes;
    return { skills: skillsRes, trees: treesRes };
  } catch (err) {
    console.warn('Failed to fetch StarRailRes skills metadata:', err);
    return { skills: state.skillsData[resLang] || {}, trees: state.skillTreesData[resLang] || {} };
  }
}

// Skill texts with the game's colors, the word explanations and the levels each
// Eidolon adds. Empty where the site runs without api/skill-texts.js.
const fireflySkillCache = new Map();
async function loadFireflySkillTexts(avatarId, language, enhanced = false) {
  const key = `${avatarId}/${STAR_RAIL_RES_LANGS[language] || 'en'}`;
  if (!fireflySkillCache.has(key)) {
    const [id, lang] = key.split('/');
    const request = fetch(`/api/skill-texts?id=${id}&lang=${lang}`, { signal: AbortSignal.timeout(10000) })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      });
    fireflySkillCache.set(key, request);
    request.catch(() => fireflySkillCache.delete(key));
  }
  try {
    const { detail, translated } = await fireflySkillCache.get(key);
    return { ...skillTextsFromFirefly(detail, enhanced), otherLanguage: !translated };
  } catch (err) {
    console.warn('Failed to fetch Firefly skill texts:', err);
    return {};
  }
}

// Skill texts of one character from nanoka, for characters StarRailRes does not
// have yet. It covers beta versions; see js/skill-source.js.
const nanokaSkillCache = new Map();
async function loadNanokaSkillTexts(avatarId, language, enhanced = false) {
  const lang = nanokaTextLang(language);
  const key = `${lang}/${avatarId}${enhanced ? '/enhanced' : ''}`;
  const read = async (path) => {
    const response = await fetch(`https://static.nanoka.cc/${path}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  };
  const readRecord = (version) => read(`hsr/${version}/${lang}/character/${avatarId}.json`);
  if (!nanokaSkillCache.has(key)) {
    const request = (async () => {
      const ours = DATA_MANIFEST?.game?.latest;
      try {
        if (!ours) throw new Error('no game version');
        return await readRecord(ours);
      } catch (err) {
        // nanoka removes old versions, so our data can name one that is gone.
        const latest = (await read('manifest.json'))?.hsr?.latest;
        if (!latest || latest === ours) throw err;
        return readRecord(latest);
      }
    })().then((record) => skillTextsFromNanoka(enhanced ? record?.enhanced?.['1'] : record));
    nanokaSkillCache.set(key, request);
    request.catch(() => nanokaSkillCache.delete(key));
  }
  try {
    return await nanokaSkillCache.get(key);
  } catch (err) {
    console.warn('Failed to fetch nanoka skill texts:', err);
    return {};
  }
}

function formatSkillDesc(descTemplate, paramsArray, level) {
  if (!descTemplate) return '';
  // StarRailRes keeps gender-dependent wording as {M#...}{F#...} spans. Resolve
  // them with the Trailblazer gender from the persistent settings panel so the
  // description reads naturally instead of showing the raw markup.
  const isFemaleTb = (document.getElementById('persistent-mc-select')?.value || '').startsWith('Female');
  let formatted = descTemplate
    .replace(/\{M#([^{}]*)\}\{F#([^{}]*)\}/g, (_, male, female) => (isFemaleTb ? female : male))
    .replace(/\{[MF]#([^{}]*)\}/g, '$1');
  const lvlIndex = Math.max(0, Math.min(level - 1, (paramsArray?.length || 1) - 1));
  const lvlParams = paramsArray?.[lvlIndex] || [];
  formatted = formatted.replace(/#(\d+)\[[a-z0-9]+\](%?)/g, (match, number, percent) => {
    const param = lvlParams[number - 1];
    if (param === undefined) return match;
    // The sources hold 32-bit floats, so 0.2 can arrive as 0.20000000018626451.
    const value = percent ? `${Math.round(param * 1000) / 10}%` : `${Math.round(param * 1e4) / 1e4}`;
    return `<strong class="param-val">${value}</strong>`;
  });
  return formatted.replace(/\n/g, '<br>');
}

// The strip of faces above the editor: another character is one tap away.
function renderModalSwitcher(currentAvatarId) {
  const strip = el.modalCharSwitcher;
  const roster = rosterAvatars();
  // Rebuilt only when its content changes, so it keeps its scroll and focus.
  const key = `${getCurrentLanguage()}:${roster.map(av => av.avatar_id)}`;
  if (strip.dataset.key !== key) {
    strip.dataset.key = key;
    strip.innerHTML = roster.map(({ avatar_id: id }) => {
      const { name } = getAvatarInfo(id);
      return `<button type="button" class="modal-char-switcher-item" data-avatar-id="${id}" title="${name}" aria-label="${name}"><img src="${getAvatarIconSrc(id)}" onerror="handleAvatarImgError(this, ${id})" alt="" loading="lazy"></button>`;
    }).join('');
  }
  for (const item of strip.children) {
    const active = Number(item.dataset.avatarId) === currentAvatarId;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', active);
    // One tab stop for the whole strip; the arrow keys move inside it.
    item.tabIndex = active ? 0 : -1;
  }
}

function centerModalSwitcher() {
  const strip = el.modalCharSwitcher;
  const active = strip.querySelector('.active');
  if (active) strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
}

// Everything a save reads from the editor, to tell whether it was edited.
function avatarFormState() {
  const { avatar_id, rank, enhanced } = state.selectedAvatarDetail;
  const fields = [
    el.modalCharLevel, el.modalCharPromotion, el.rangeCharEnergy, el.modalLcId, el.modalLcLevel,
    ...Object.keys(SKILL_LEVEL_ROWS).map(key => el[`rangeSkill${key}`]),
    ...extraSkillRows().map(row => row.querySelector('input')),
    el.checkTraceTechnique, el.checkTraceA2, el.checkTraceA4, el.checkTraceA6, el.checkTraceStats
  ];
  return JSON.stringify([avatar_id, rank ?? 6, enhanced, selectedLcRank,
    fields.map(field => field?.type === 'checkbox' ? field.checked : field?.value)]);
}
let savedAvatarForm = '';

// The save reads the form before it first waits, so the editor can move on at once.
function saveAvatarEdits() {
  if (avatarFormState() !== savedAvatarForm) saveAvatarDetails(false);
}

// The editor covers the page, so another page in the menu has to close it.
// No closing animation: the new page should show right away.
function leaveAvatarDetail() {
  if (!el.modalAvatarDetail.classList.contains('active')) return;
  saveAvatarEdits();
  el.modalAvatarDetail.classList.remove('active');
}

// Opens another character from the strip on the same tab, at the same scroll.
// Edits are saved first: one tap on a face must not throw them away.
function switchAvatarDetail(avatarId) {
  const next = state.avatarsList.find(av => av.avatar_id === avatarId);
  if (!next || avatarId === state.selectedAvatarDetail?.avatar_id) return;
  saveAvatarEdits();
  showAvatarDetail(next);
}

// Fills the open editor again on the same tab, at the same scroll.
function showAvatarDetail(next) {
  const page = el.modalAvatarDetail.querySelector('.modal-content');
  const scroll = page.scrollTop;
  const tab = document.querySelector('.modal-subtab-btn.active')?.dataset.modaltab;
  openAvatarDetailModal(next);
  if (tab) switchModalSubtab(tab);
  page.scrollTop = scroll;
}

// --- Profiles: several builds for one character (js/profiles.js) ---
const PROFILES_KEY = 'gac_srtool_profiles';
let buildProfiles = {};

const openProfiles = (avatarId) => profilesOf(buildProfiles, avatarId, t('profileFirst'));

function renderProfiles(avatarId) {
  const { active, list } = openProfiles(avatarId);
  const select = document.getElementById('profile-select');
  select.replaceChildren(...list.map(({ name }, index) => new Option(name, String(index))));
  select.value = String(active);
  document.getElementById('btn-profile-remove').disabled = list.length < 2;
}

// `change` gets the profiles and the current build and returns { entry, build }:
// what to keep, and the build to put into the save if another one is wanted.
async function changeProfiles(change) {
  const detail = state.selectedAvatarDetail;
  saveAvatarEdits();
  // A character that was never saved has no build to keep yet.
  if (!state.fullFreesrData?.avatars?.[detail.avatar_id]) await saveAvatarDetails(false);
  const id = detail.avatar_id;
  const { entry, build } = change(openProfiles(id), readBuild(state.fullFreesrData, id));
  buildProfiles = { ...buildProfiles, [id]: entry };
  await idbSet(PROFILES_KEY, buildProfiles);
  if (build) {
    writeBuild(state.fullFreesrData, id, build);
    await showChangedBuild(id);
  }
  renderProfiles(id);
}

// After the save got another build for a character: the lists, the server and,
// if it is open, the editor.
async function showChangedBuild(avatarId) {
  const avatar = state.fullFreesrData.avatars[avatarId];
  const item = state.avatarsList.find((entry) => entry.avatar_id === Number(avatarId));
  Object.assign(item, { level: avatar.level, promotion: avatar.promotion, rank: avatar.data?.rank ?? 0 });
  if (state.selectedAvatarDetail?.avatar_id === item.avatar_id) showAvatarDetail(item);
  renderAvatarsGrid();
  loadEquipment();
  await tryPushOrCacheFreesr();
}

function setupProfileEvents() {
  const on = (id, type, run) => document.getElementById(id).addEventListener(type, run);
  const askName = (current) => window.prompt(t('profileNameAsk'), current)?.trim().slice(0, 40);
  on('profile-select', 'change', (event) => {
    const index = Number(event.target.value);
    changeProfiles((entry, build) => chooseProfile(entry, build, index));
  });
  on('btn-profile-add', 'click', () => {
    const name = askName(t('profileNumbered', { number: openProfiles(state.selectedAvatarDetail.avatar_id).list.length + 1 }));
    if (name) changeProfiles((entry, build) => ({ entry: addProfile(entry, build, name) }));
  });
  on('btn-profile-rename', 'click', () => {
    const { active, list } = openProfiles(state.selectedAvatarDetail.avatar_id);
    const name = askName(list[active].name);
    if (name) changeProfiles((entry) => ({ entry: renameProfile(entry, name) }));
  });
  on('btn-profile-remove', 'click', () => {
    const { active, list } = openProfiles(state.selectedAvatarDetail.avatar_id);
    if (window.confirm(t('profileRemoveAsk', { name: list[active].name }))) changeProfiles(removeProfile);
  });

  const dialog = document.getElementById('copy-build');
  let copyTarget = 0;
  const chooseTarget = async () => {
    const from = state.selectedAvatarDetail.avatar_id;
    const picked = await pickCharacter({
      title: t('copyBuildTarget'), selected: copyTarget,
      ids: rosterAvatars().map((item) => item.avatar_id).filter((id) => id !== from)
    });
    if (!picked) return false;
    copyTarget = picked;
    showPickedCharacter(document.getElementById('btn-copy-build-target'), picked);
    return true;
  };
  on('btn-copy-build-target', 'click', chooseTarget);
  on('btn-copy-build', 'click', async () => {
    const { avatar_id: from } = state.selectedAvatarDetail;
    saveAvatarEdits();
    document.getElementById('copy-build-text').textContent = t('copyBuildText', { name: getAvatarInfo(from).name });
    copyTarget = 0;
    if (await chooseTarget()) dialog.showModal();
  });
  on('btn-copy-build-cancel', 'click', () => dialog.close());
  on('btn-copy-build-go', 'click', async () => {
    const from = state.selectedAvatarDetail.avatar_id;
    const to = copyTarget;
    dialog.close();
    if (!state.fullFreesrData?.avatars?.[from]) await saveAvatarDetails(false);
    state.fullFreesrData.avatars[to] ||= unbuiltAvatar(to, avatarPath(to));
    const samePath = avatarPath(from) === avatarPath(to);
    copyBuild(state.fullFreesrData, from, to, { samePath });
    await showChangedBuild(to);
    showToast(t(samePath ? 'copyBuildDone' : 'copyBuildDoneNoCone', { name: getAvatarInfo(to).name }), 'success');
  });
}

// Combat stats from the equipped relics. The overview and the build card share
// them, so both always show the same numbers.
// What the in-game details page shows for one character in the save. `lc` and
// `level` win over the saved ones, so an open editor sees its own picks.
function computeCombatStats(avatarId, lc, relics, level) {
  const meta = AVATAR_METADATA[avatarId];
  const av = state.fullFreesrData?.avatars?.[avatarId];
  const cone = LIGHTCONE_METADATA[lc.id];
  const setCounts = {};
  relics.forEach(r => {
    const setId = Math.floor((r.relic_id % 10000) / 10);
    setCounts[setId] = (setCounts[setId] || 0) + 1;
  });
  const effects = Object.entries(setCounts).flatMap(([setId, count]) => {
    const set = RELIC_SET_METADATA[setId];
    return [count >= 2 && set?.desc2, count >= 4 && set?.desc4].filter(Boolean);
  });
  // A Light Cone's effect only works on its own Path.
  if (cone && cone.path === meta?.path) {
    const values = cone.passive?.values?.[lc.rank - 1] || [];
    effects.push((cone.passive?.en || '').replace(/\{(\d+)\}/g, (match, index) => values[index] ?? match));
  }
  // Include any future unconditional out-of-combat Ex-Rank panel stat bonus.
  if (meta?.hasExRank && isExRankUnlocked(avatarId)) {
    const ex = getExRankCatalogEntry(exRankId(avatarId), 'en');
    if (ex && exRankPanelBonuses(ex.enDesc, ex.params).length) {
      effects.push(ex.enDesc.replace(/#(\d+)\[[a-z0-9]+\](%?)/gi, (match, number, percent) => {
        const value = ex.params?.[0]?.[Number(number) - 1];
        if (value === undefined) return match;
        return percent ? `${Math.round(value * 1000) / 10}%` : `${Math.round(value * 1e4) / 1e4}`;
      }));
    }
  }
  const s = panelStats({
    character: meta?.enhanced?.traces && isNovaFlareOn(avatarId, av)
      ? { ...meta.stats, traces: meta.enhanced.traces }
      : meta?.stats || { hp: 0, atk: 0, def: 0, spd: 100, energy: 0 },
    element: normalizeElement(meta?.element), level, promotion: av?.promotion ?? 6, skills: av?.data?.skills,
    cone: cone?.stats, coneLevel: lc.level, conePromotion: lc.promotion ?? 6, relics, effects
  });
  const percent = (value) => cut(value, 1).toFixed(1);
  return {
    finalBaseHp: s.hp.base, extraHp: s.hp.extra, totalHp: s.hp.total,
    finalBaseAtk: s.atk.base, extraAtk: s.atk.extra, totalAtk: s.atk.total,
    finalBaseDef: s.def.base, extraDef: s.def.extra, totalDef: s.def.total,
    finalBaseSpd: s.spd.base, extraSpd: s.spd.extra, totalSpd: s.spd.total.toFixed(1),
    totalCritRate: percent(s.critRate), totalCritDmg: percent(s.critDmg), totalBreakEffect: percent(s.breakEffect),
    totalHealBoost: percent(s.heal), maxEnergy: s.maxEnergy, totalErr: percent(s.energy), totalEhr: percent(s.ehr),
    totalRes: percent(s.res), totalElemDmg: percent(s.elementDmg)
  };
}

// Overview tab: who this is, the final stats, and what is equipped.
function renderModalOverviewTab(avatarId) {
  const aid = parseInt(avatarId, 10);
  const meta = getAvatarInfo(aid);
  const element = normalizeElement(meta.rawElement || meta.element);

  if (el.overviewPortraitImg) {
    el.overviewPortraitImg.removeAttribute('data-err-step');
    el.overviewPortraitImg.style.display = '';
    el.overviewPortraitImg.alt = meta.name;
    el.overviewPortraitImg.onerror = function() {
      handleAvatarPortraitError(this, aid);
    };
    el.overviewPortraitImg.src = getAvatarSplashSrc(aid);
  }
  if (el.overviewCharName) el.overviewCharName.textContent = meta.name;
  document.getElementById('overview-char-band')?.style
    .setProperty('--entry-hl', `var(--hl-${element.toLowerCase()}, var(--hl-physical))`);
  if (el.overviewCharMeta) {
    el.overviewCharMeta.innerHTML = `${getElementIconHtml(meta.element, 22)}${getPathIconHtml(meta.path, 22)}<span>${meta.rarity}★</span>`;
  }

  const lc = (state.fullFreesrData?.lightcones || []).find(l => l.equip_avatar === aid);
  const lcId = lc?.item_id || SIGNATURE_LIGHTCONES[aid] || 21001;
  const lcInfo = getLightconeInfo(lcId);
  if (el.overviewLcThumb) {
    el.overviewLcThumb.onerror = function() {
      handleLcImgError(this, lcId);
    };
    el.overviewLcThumb.src = getLightconeIconSrc(lcId);
  }
  if (el.overviewLcName) el.overviewLcName.textContent = lcInfo.name || `Light Cone ${lcId}`;
  if (el.overviewLcRank) el.overviewLcRank.textContent = `S${lc?.rank || 5} · LV ${lc?.level || 80}`;

  const relics = (state.fullFreesrData?.relics || []).filter(r => r.equip_avatar === aid);
  const setCounts = {};
  relics.forEach(r => {
    const setId = Math.floor((r.relic_id % 10000) / 10);
    setCounts[setId] = (setCounts[setId] || 0) + 1;
  });
  if (el.overviewRelicsSummary) {
    const sets = Object.entries(setCounts).filter(([, count]) => count >= 2).sort((a, b) => b[1] - a[1]);
    el.overviewRelicsSummary.innerHTML = sets.length
      ? sets.map(([setId, count]) => `<div><span>${escapeHtml(getRelicSetInfo(setId).name)}</span><strong>${t('showcaseSetPieces', { count: count >= 4 ? 4 : 2 })}</strong></div>`).join('')
      : `<div class="is-none">${t('overviewRelicCount', { count: relics.length })}</div>`;
  }

  if (!el.overviewStatsGrid) return;
  const s = computeCombatStats(aid, { id: lcId, rank: lc?.rank || 5, level: lc?.level || 80, promotion: lc?.promotion },
    relics, state.fullFreesrData?.avatars?.[aid]?.level || 80);
  // [icon, label, total, base, bonus]; base and bonus only where the game splits them.
  const table = (title, rows) => `<div><h4>${t(title)}</h4><div class="showcase-stats">${rows.map(([icon, label, total, base, bonus]) => `
    <div><span>${getStatIconHtml(icon, 18)}${label}</span>${bonus > 0 ? `<small>${base.toLocaleString()} + ${bonus.toLocaleString()}</small>` : ''}<strong>${total.toLocaleString()}</strong></div>`).join('')}</div></div>`;
  el.overviewStatsGrid.innerHTML = `
    <div class="overview-stats-column">
      ${table('attrBasic', [
        ['IconMaxHP', t('statMaxHp'), s.totalHp, s.finalBaseHp, s.extraHp],
        ['IconAttack', t('statAtk'), s.totalAtk, s.finalBaseAtk, s.extraAtk],
        ['IconDefence', t('statDef'), s.totalDef, s.finalBaseDef, s.extraDef],
        ['IconSpeed', t('statSpd'), s.totalSpd, s.finalBaseSpd, s.extraSpd]
      ])}
      ${table('attrElemental', [
        [elementStatIcon(element), t('statDmgBoost', { element: translateElement(element) }), `${s.totalElemDmg}%`]
      ])}
    </div>
    ${table('attrAdvanced', [
      ['IconCriticalChance', t('statCritRate'), `${s.totalCritRate}%`],
      ['IconCriticalDamage', t('statCritDmg'), `${s.totalCritDmg}%`],
      ['IconBreakUp', t('statBreakEffect'), `${s.totalBreakEffect}%`],
      ['IconHealRatio', t('statHealBoost'), `${s.totalHealBoost}%`],
      ['IconEnergyRecovery', t('statMaxEnergy'), s.maxEnergy],
      ['IconEnergyRecovery', t('statEnergyRegen'), `${s.totalErr}%`],
      ['IconStatusProbability', t('statEhr'), `${s.totalEhr}%`],
      ['IconStatusResistance', t('statRes'), `${s.totalRes}%`]
    ])}`;

  const exNote = document.getElementById('overview-exrank-note');
  if (exNote) {
    if (!AVATAR_METADATA[aid]?.hasExRank) {
      exNote.hidden = true;
      exNote.textContent = '';
    } else {
      const unlocked = isExRankUnlocked(aid);
      const exId = exRankId(aid);
      const lang = getCurrentLanguage() || 'th';
      const ex = getExRankCatalogEntry(exId, lang);
      const name = ex?.name || t('exRankIdLabel', { id: exId });
      const bonuses = ex ? exRankPanelBonuses(ex.enDesc, ex.params) : [];
      exNote.hidden = false;
      exNote.classList.toggle('is-on', unlocked);
      exNote.textContent = unlocked
        ? (bonuses.length
          ? t('exRankOverviewStatsOn', { name, stats: formatExRankStatSummary(bonuses) })
          : t('exRankOverviewCombatOn', { name }))
        : t('exRankOverviewCombatOff', { name });
    }
  }
}

// Render Relics & Gear Tab (6 Slots + Equipped Lightcone)
function renderModalRelicsTab(avatarId) {
  const aid = parseInt(avatarId, 10);
  const meta = getAvatarInfo(aid);
  if (!el.modalRelicsSlotsGrid) return;
  el.modalRelicsSlotsGrid.innerHTML = '';

  // 1. Equipped Lightcone in Relics Tab
  const lc = (state.fullFreesrData?.lightcones || []).find(l => l.equip_avatar === aid);
  const lcId = lc?.item_id || SIGNATURE_LIGHTCONES[aid] || 21001;
  const lcInfo = getLightconeInfo(lcId);
  const lcRank = lc?.rank || 5;
  const lcLevel = lc?.level || 80;
  const lcMeta = LIGHTCONE_METADATA[lcId] || {};
  const hp = lcMeta.hp || (lcMeta.rarity === 5 ? 1164 : (lcMeta.rarity === 4 ? 953 : 846));
  const atk = lcMeta.atk || (lcMeta.rarity === 5 ? 582 : (lcMeta.rarity === 4 ? 423 : 317));
  const def = lcMeta.def || (lcMeta.rarity === 5 ? 529 : (lcMeta.rarity === 4 ? 396 : 264));

  const lcThumbEl = document.getElementById('relics-tab-lc-thumb');
  if (lcThumbEl) {
    lcThumbEl.src = getLightconeIconSrc(lcId);
    lcThumbEl.onerror = function() {
      handleLcImgError(this, lcId);
    };
  }
  const setText = (id, text) => { const node = document.getElementById(id); if (node) node.textContent = text; };
  renderOpenerChoices(aid);
  setText('relics-tab-lc-name', lcInfo.name || `Light Cone ${lcId}`);
  setText('relics-tab-lc-marks', `S${lcRank} · LV ${lcLevel} · ${lcInfo.rarity || 5}★`);
  const lcStatsEl = document.getElementById('relics-tab-lc-stats');
  if (lcStatsEl) {
    lcStatsEl.innerHTML = [['IconMaxHP', 'statMaxHp', hp], ['IconAttack', 'statAtk', atk], ['IconDefence', 'statDef', def]]
      .map(([icon, key, value]) => `<span class="showcase-sub" title="${escapeHtml(t(key))}">${getStatIconHtml(icon, 16, escapeHtml(t(key)))}${value.toLocaleString()}</span>`).join('');
  }
  const lcButton = document.getElementById('btn-relics-change-lc');
  if (lcButton) lcButton.onclick = () => openLightconePicker(aid);

  // 2. Relic Slots
  const equippedRelics = (state.fullFreesrData?.relics || []).filter(r => r.equip_avatar === aid);
  const setCountMap = {};
  equippedRelics.forEach(r => {
    const sId = Math.floor((r.relic_id % 10000) / 10);
    setCountMap[sId] = (setCountMap[sId] || 0) + 1;
  });

  for (let slot = 1; slot <= 6; slot++) {
    const slotInfo = getSlotInfo(slot);
    const equipped = equippedRelics.find(r => (r.relic_id % 10) === slot);
    const item = document.createElement('li');
    item.className = `gear-slot${equipped ? '' : ' is-empty'}`;

    if (equipped) {
      const setId = Math.floor((equipped.relic_id % 10000) / 10);
      const level = equipped.level ?? 15;
      const main = relicMainStat(slot, equipped.main_affix_id, level);
      const subs = (equipped.sub_affixes || []).slice(0, 4).map(sub => {
        const rolls = sub.count || sub.cnt || 1;
        const stat = relicSubstat(sub.sub_affix_id);
        return `<span class="showcase-sub" title="${escapeHtml(stat.label)}">${getStatIconHtml(stat.icon, 16, escapeHtml(stat.label))}${formatRelicSubstatValue(sub.sub_affix_id, rolls, sub.step)}<small>×${rolls}</small></span>`;
      }).join('');
      const unequipLabel = `${t('relicSlotUnequip')}: ${slotInfo.name}`;
      item.innerHTML = `
        <button type="button" class="gear-slot-main">
          <img class="gear-slot-art" src="${escapeHtml(RELIC_SET_METADATA[setId]?.images?.[slot] || getRelicImage(setId, slot))}" onerror="this.onerror=null;this.src='./assets/logo.png'" alt="">
          <span class="gear-slot-body">
            <span class="gear-slot-kind" title="${escapeHtml(t('relicSlotBadgeLabel', { slot: slotInfo.short }))}"><img class="relic-slot-type-icon" src="${slotInfo.icon}" alt="">${slotInfo.short} · +${level}</span>
            <span class="gear-slot-set">${escapeHtml(getRelicSetInfo(setId).name)}</span>
            ${main ? `<span class="gear-slot-stat">${getStatIconHtml(main.icon, 16)}${main.label}<strong>${main.value}</strong></span>` : ''}
            <span class="gear-slot-subs">${subs}</span>
          </span>
        </button>
        <button type="button" class="gear-slot-remove" title="${escapeHtml(unequipLabel)}" aria-label="${escapeHtml(unequipLabel)}"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
      `;
      item.querySelector('.gear-slot-remove').addEventListener('click', async () => {
        equipped.equip_avatar = 0;
        await pushOrCacheFreesr();
        renderModalRelicsTab(aid);
        renderModalOverviewTab(aid);
        renderShowcaseCard(aid);
        showToast(t('toastRelicUnequippedSlot', { slot: slotInfo.name }), 'info');
      });
    } else {
      item.innerHTML = `
        <button type="button" class="gear-slot-main">
          <span class="gear-slot-art"><img class="relic-slot-empty-icon" src="${slotInfo.icon}" alt=""></span>
          <span class="gear-slot-body">
            <span class="gear-slot-kind">${slotInfo.short}</span>
            <span class="gear-slot-set">${t('relicSlotNotEquipped')}</span>
            <span class="gear-slot-hint">${t('relicSlotCreateHint', { stat: slotInfo.defaultStat })}</span>
          </span>
        </button>
      `;
    }
    item.querySelector('.gear-slot-main').addEventListener('click', () => openSlotPicker(aid, slot));
    el.modalRelicsSlotsGrid.appendChild(item);
  }

  // 3. Set effects: four pieces also give the two-piece effect.
  if (el.modalRelicsActiveSets) {
    const active = Object.entries(setCountMap).filter(([, count]) => count >= 2).sort((a, b) => b[1] - a[1]);
    el.modalRelicsActiveSets.innerHTML = active.length ? active.map(([setId, count]) => {
      const info = getRelicSetInfo(setId);
      const effects = [[2, info.desc2 || t('relicSet2Fallback')]];
      if (count >= 4) effects.push([4, info.desc4 || t('relicSet4Fallback')]);
      return `<div class="gear-set"><h4>${escapeHtml(info.name)}</h4>${effects.map(([pieces, text]) =>
        `<p><strong>${t('showcaseSetPieces', { count: pieces })}</strong> ${text}</p>`).join('')}</div>`;
    }).join('') : `<p class="gear-none">${t('relicSetNoBonus')}</p>`;
  }
}

// Open Relic Slot Picker Modal (Spacious, Tabbed, Custom Set & Main Stat Builder + Substats Customizer + Inventory)
let slotPickerSelectedSetId = 101;
let slotPickerSelectedMainAffix = 1;
let slotPickerTargetRelic = null; // When non-null, editing an existing relic
let slotPickerSubstats = [];
let slotPickerInitialSubstats = [];

const savedSubstats = (subs) => subs.map(sub => {
  const count = parseInt(sub.count || sub.cnt || 1, 10);
  return { sub_affix_id: parseInt(sub.sub_affix_id, 10), cnt: count, count, step: Math.min(count * 2, parseInt(sub.step, 10) || 0) };
});

// The lines of one relic: kind, set, main stat and substats.
function relicPieceHtml(relic, kind) {
  const slot = relic.relic_id % 10;
  const setId = Math.floor((relic.relic_id % 10000) / 10);
  const main = relicMainStat(slot, relic.main_affix_id, relic.level ?? 15);
  const subs = (relic.sub_affixes || []).map(sub => {
    const stat = relicSubstat(sub.sub_affix_id);
    const rolls = sub.count || sub.cnt || 1;
    return `<span class="showcase-sub" title="${escapeHtml(stat.label)}">${getStatIconHtml(stat.icon, 16, escapeHtml(stat.label))}${formatRelicSubstatValue(sub.sub_affix_id, rolls, sub.step)}<small>×${rolls}</small></span>`;
  }).join('');
  return `<img class="gear-slot-art" src="${getRelicImage(setId, slot)}" onerror="this.src='./assets/logo.png'" alt="">
    <span class="gear-slot-body">
      <span class="gear-slot-kind">${kind} · +${relic.level ?? 15}</span>
      <span class="gear-slot-set">${escapeHtml(getRelicSetInfo(setId).name)}</span>
      ${main ? `<span class="gear-slot-stat">${getStatIconHtml(main.icon, 16)}${main.label} <strong>${main.value}</strong></span>` : ''}
      <span class="gear-slot-subs">${subs}</span>
    </span>`;
}

export function openSlotPickerForRelic(relic) {
  if (!relic) return;
  const slotNum = (relic.relic_id % 10) || 1;
  const aid = relic.equip_avatar || state.selectedAvatarDetail?.avatar_id || 1001;
  openSlotPicker(aid, slotNum, relic);
}
window.openSlotPickerForRelic = openSlotPickerForRelic;

async function openSlotPicker(avatarId, slotNum, targetRelicToEdit = null) {
  await relicCaptureReady;
  state.slotPickerAvatarId = parseInt(avatarId, 10);
  state.slotPickerSlot = parseInt(slotNum, 10);
  slotPickerTargetRelic = targetRelicToEdit || null;

  const aid = state.slotPickerAvatarId;
  const slot = state.slotPickerSlot;
  const meta = getAvatarInfo(aid);
  const rec = getOptimalBuildForAvatar(aid);
  const slotInfo = getSlotInfo(slot);

  const modal = document.getElementById('modal-select-relic-slot');
  if (!modal) return;

  // Title & Subtitle
  const titleEl = document.getElementById('modal-slot-picker-title');
  const subtitleEl = document.getElementById('modal-slot-picker-subtitle');
  const btnConfirmCustom = document.getElementById('btn-slot-picker-confirm-custom');

  if (slotPickerTargetRelic) {
    const curSetId = Math.floor((slotPickerTargetRelic.relic_id % 10000) / 10);
    const curSetInfo = getRelicSetInfo(curSetId);
    if (titleEl) titleEl.textContent = t('relicPickerEditTitle', { set: curSetInfo.name, slot: slotInfo.name, name: meta.name });
    if (subtitleEl) subtitleEl.textContent = t('relicPickerEditSubtitle', { id: slotPickerTargetRelic.internal_uid });
    if (btnConfirmCustom) btnConfirmCustom.textContent = t('relicPickerSaveChanges');
  } else {
    if (titleEl) titleEl.textContent = `${t('relicPickerTitle', { slot: slotInfo.name })} - ${meta.name}`;
    if (subtitleEl) subtitleEl.textContent = t('quickGenRecDesc');
    if (btnConfirmCustom) btnConfirmCustom.textContent = t('relicPickerEquipNow');
  }

  // Current Equipped Relic Banner
  const currentBox = document.getElementById('slot-picker-current-box');
  const allRelics = state.fullFreesrData?.relics || [];
  const currentRelic = slotPickerTargetRelic || allRelics.find(r => r.equip_avatar === aid && (r.relic_id % 10) === slot);

  if (currentBox) {
    if (currentRelic) {
      currentBox.className = 'relic-worn';
      currentBox.innerHTML = `
        ${relicPieceHtml(currentRelic, currentRelic.equip_avatar ? t('currentEquipped') : t('relicPickerInInventory'))}
        <div class="gear-actions">
          ${!slotPickerTargetRelic ? `<button type="button" class="btn btn-sm btn-secondary" id="btn-slot-picker-edit-curr" title="${t('relicPickerEditThisTitle')}">${t('relicPickerEditThis')}</button>` : ''}
          ${currentRelic.equip_avatar ? `<button type="button" class="btn btn-sm btn-danger" id="btn-slot-picker-unequip">${t('btnUnequip')}</button>` : ''}
        </div>`;

      document.getElementById('btn-slot-picker-edit-curr')?.addEventListener('click', () => {
        openSlotPicker(aid, slot, currentRelic);
      });

      document.getElementById('btn-slot-picker-unequip')?.addEventListener('click', async () => {
        currentRelic.equip_avatar = 0;
        await pushOrCacheFreesr();
        renderModalRelicsTab(aid);
        renderModalOverviewTab(aid);
        renderShowcaseCard(aid);
        loadEquipment();
        openSlotPicker(aid, slot);
  showToast(t('toastRelicUnequipped'), 'info');
      });
    } else {
      currentBox.className = 'relic-worn is-empty';
      currentBox.textContent = t('noRelicEquipped');
    }
  }

  // Set & Main Stat defaults
  const recSetId = slot <= 4 ? rec.cavern : rec.planar;
  let recMainStat = 1;
  if (slot === 1 || slot === 2) recMainStat = 1;
  else if (slot === 3) recMainStat = rec.body;
  else if (slot === 4) recMainStat = rec.feet;
  else if (slot === 5) recMainStat = rec.sphere;
  else if (slot === 6) recMainStat = rec.rope;

  if (slotPickerTargetRelic) {
    slotPickerSelectedSetId = Math.floor((slotPickerTargetRelic.relic_id % 10000) / 10);
    slotPickerSelectedMainAffix = slotPickerTargetRelic.main_affix_id;
    if (slotPickerTargetRelic.sub_affixes && slotPickerTargetRelic.sub_affixes.length > 0) {
      slotPickerSubstats = savedSubstats(slotPickerTargetRelic.sub_affixes);
    } else {
      applySubstatPreset('real', slot, slotPickerSelectedMainAffix, aid);
    }
  } else {
    slotPickerSelectedSetId = recSetId;
    slotPickerSelectedMainAffix = recMainStat;
    applySubstatPreset('real', slot, slotPickerSelectedMainAffix, aid);
  }

  // Clone initial substats for reset button
  slotPickerInitialSubstats = JSON.parse(JSON.stringify(slotPickerSubstats));

  // Populate Set Grid
  renderSlotPickerSetGrid(slot, recSetId);

  // Populate Main Stat Pills
  renderSlotPickerMainStatPills(slot, recMainStat);

  // Populate Substats Customizer
  renderSlotPickerSubstats(slot, slotPickerSelectedMainAffix);

  // Preset buttons
  document.querySelectorAll('.btn-substat-preset').forEach(btn => {
    btn.onclick = () => {
      const presetKey = btn.getAttribute('data-preset');
      applySubstatPreset(presetKey, slot, slotPickerSelectedMainAffix, aid);
    };
  });

  // Same substats and rolls, only their quality changes.
  document.querySelectorAll('.btn-substat-luck').forEach(btn => {
    btn.onclick = () => {
      for (const sub of slotPickerSubstats) sub.step = btn.dataset.luck === 'max' ? sub.count * 2 : rollQuality(sub.count);
      slotPickerSubstats.forEach((_, idx) => updateSubstatCardPreview(idx));
    };
  });

  // Reset Substats button
  const btnResetSubs = document.getElementById('btn-reset-substats');
  if (btnResetSubs) {
    btnResetSubs.onclick = () => {
      slotPickerSubstats = JSON.parse(JSON.stringify(slotPickerInitialSubstats));
      renderSlotPickerSubstats(slot, slotPickerSelectedMainAffix);
    };
  }

  // Tab 2: Inventory Grid
  renderSlotPickerInventoryGrid(aid, slot);

  // Mode Tabs Switching
  const tabQuickBtn = document.getElementById('tab-btn-relic-quick');
  const tabInvBtn = document.getElementById('tab-btn-relic-inventory');
  const paneQuick = document.getElementById('slot-picker-quick-tab');
  const paneInv = document.getElementById('slot-picker-inventory-tab');

  if (tabQuickBtn && tabInvBtn && paneQuick && paneInv) {
    tabQuickBtn.classList.add('active');
    tabInvBtn.classList.remove('active');
    paneQuick.hidden = false;
    paneInv.hidden = true;

    tabQuickBtn.onclick = () => {
      tabQuickBtn.classList.add('active');
      tabInvBtn.classList.remove('active');
      paneQuick.hidden = false;
      paneInv.hidden = true;
    };

    tabInvBtn.onclick = () => {
      tabInvBtn.classList.add('active');
      tabQuickBtn.classList.remove('active');
      paneQuick.hidden = true;
      paneInv.hidden = false;
    };
  }

  // Close Button
  const btnCloseSlot = document.getElementById('btn-close-slot-picker');
  if (btnCloseSlot) {
    btnCloseSlot.onclick = () => {
      modal.classList.remove('active');
      slotPickerTargetRelic = null;
    };
  }

  // Confirm Custom Button
  if (btnConfirmCustom) {
    btnConfirmCustom.onclick = async () => {
      if (!canCreateRelicSet(slotPickerSelectedSetId) || !isCapturedMainAffixValid(slotPickerSelectedSetId, slot, slotPickerSelectedMainAffix) || !areCapturedSubAffixesValid(slotPickerSelectedSetId, slot, slotPickerSelectedMainAffix, slotPickerSubstats)) {
        showToast(t('relicNeedsServerData'), 'warning');
        return;
      }
      if (slotPickerTargetRelic) {
        await saveEditedRelicSubstats(slotPickerTargetRelic, slotPickerSelectedSetId, slotPickerSelectedMainAffix, slotPickerSubstats);
      } else {
        await equipCustomSlotRelic(aid, slot, slotPickerSelectedSetId, slotPickerSelectedMainAffix, slotPickerSubstats);
      }
    };
  }

  modal.classList.add('active');
}

// Render Substats Customizer Grid
function renderSlotPickerSubstats(slot, mainAffixId) {
  const grid = document.getElementById('slot-picker-substats-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const conflictSub = getConflictingSubstat(slot, mainAffixId);

  // If any selected substat conflicts with main affix, swap it to a valid unused substat
  slotPickerSubstats.forEach((sub, idx) => {
    if (sub.sub_affix_id === conflictSub) {
      const unused = RELIC_SUBSTATS_CONFIG.find(c =>
        c.id !== conflictSub && !slotPickerSubstats.some((s, i) => i !== idx && s.sub_affix_id === c.id)
      );
      if (unused) sub.sub_affix_id = unused.id;
    }
  });

  slotPickerSubstats.forEach((sub, idx) => {
    const card = document.createElement('div');
    card.className = 'substat-row';

    const selectedStat = relicSubstat(sub.sub_affix_id);
    const options = RELIC_SUBSTATS_CONFIG.map(stat => {
      const conflict = stat.id === conflictSub;
      const used = slotPickerSubstats.some((other, i) => i !== idx && other.sub_affix_id === stat.id);
      const reason = conflict ? t('substatMainConflict') : (used ? t('substatAlreadyChosen') : '');
      return `<button type="button" class="substat-option" data-stat-id="${stat.id}" ${conflict || used ? 'disabled' : ''}>
        ${getStatIconHtml(stat.icon, 18, '')}<span>${relicSubstat(stat.id).label}${reason}</span></button>`;
    }).join('');
    card.innerHTML = `
      <details class="substat-menu">
        <summary class="substat-choice" aria-label="${t('substatSlotLabel', { n: idx + 1 })}">${getStatIconHtml(selectedStat.icon, 18, '')}<span>${selectedStat.label}</span></summary>
        <div class="substat-options">${options}</div>
      </details>
      <div class="substat-stepper">
        <button type="button" class="btn-substat-step minus" title="${t('substatDecreaseRoll')}">−</button>
        <input type="number" class="substat-count-input" data-idx="${idx}" min="1" max="25" value="${sub.count}" aria-label="${t('substatRollCountLabel')}">
        <button type="button" class="btn-substat-step plus" title="${t('substatIncreaseRoll')}">+</button>
      </div>
      <strong class="substat-value" id="substat-preview-${idx}">${formatRelicSubstatValue(sub.sub_affix_id, sub.count, sub.step)}</strong>
      <label class="substat-luck">
        <span class="substat-luck-min"></span>
        <input type="range" min="0" step="1" aria-label="${escapeHtml(t('substatLuckLabel', { name: selectedStat.label }))}">
        <span class="substat-luck-max"></span>
      </label>`;
    card.querySelectorAll('.substat-option').forEach(button => button.addEventListener('click', () => {
      slotPickerSubstats[idx].sub_affix_id = Number(button.dataset.statId);
      renderSlotPickerSubstats(slot, slotPickerSelectedMainAffix);
    }));

    // Stepper buttons
    card.querySelector('.btn-substat-step.minus')?.addEventListener('click', () => {
      if (slotPickerSubstats[idx].count > 1) {
        setRolls(slotPickerSubstats[idx], slotPickerSubstats[idx].count - 1);
        updateSubstatCardPreview(idx);
        updateTotalRollsCount();
      }
    });

    card.querySelector('.btn-substat-step.plus')?.addEventListener('click', () => {
      if (slotPickerSubstats[idx].count < 25) {
        setRolls(slotPickerSubstats[idx], slotPickerSubstats[idx].count + 1);
        updateSubstatCardPreview(idx);
        updateTotalRollsCount();
      }
    });

    card.querySelector('.substat-count-input')?.addEventListener('input', (e) => {
      let val = parseInt(e.target.value, 10);
      if (isNaN(val) || val < 1) val = 1;
      if (val > 30) val = 30;
      setRolls(slotPickerSubstats[idx], val);
      updateSubstatCardPreview(idx);
      updateTotalRollsCount();
    });

    // How well those rolls went; every stop is a value the game can give.
    card.querySelector('.substat-luck input').addEventListener('input', (e) => {
      slotPickerSubstats[idx].step = Number(e.target.value);
      updateSubstatCardPreview(idx);
    });

    grid.appendChild(card);
    updateSubstatCardPreview(idx);
  });

  updateTotalRollsCount();
}

function updateSubstatCardPreview(idx) {
  const sub = slotPickerSubstats[idx];
  if (!sub) return;
  const badge = document.getElementById(`substat-preview-${idx}`);
  const input = document.querySelector(`.substat-count-input[data-idx="${idx}"]`);
  if (badge) {
    badge.textContent = formatRelicSubstatValue(sub.sub_affix_id, sub.count, sub.step);
  }
  if (input) {
    input.value = sub.count;
  }
  const luck = input?.closest('.substat-row').querySelector('.substat-luck');
  if (!luck) return;
  const top = sub.count * 2;
  const range = luck.querySelector('input');
  range.max = top;
  range.value = sub.step;
  range.setAttribute('aria-valuetext', badge.textContent);
  luck.querySelector('.substat-luck-min').textContent = formatRelicSubstatValue(sub.sub_affix_id, sub.count, 0);
  luck.querySelector('.substat-luck-max').textContent = formatRelicSubstatValue(sub.sub_affix_id, sub.count, top);
}

function updateTotalRollsCount() {
  const lbl = document.getElementById('slot-picker-total-rolls');
  if (!lbl) return;
  const total = slotPickerSubstats.reduce((sum, s) => sum + (parseInt(s.count, 10) || 1), 0);
  lbl.textContent = total;
  lbl.classList.toggle('is-over', total > 9);
}

function applySubstatPreset(presetKey, slot, mainAffixId, avatarId) {
  const conflict = getConflictingSubstat(slot, mainAffixId);
  const aid = parseInt(avatarId, 10);
  const rec = getOptimalBuildForAvatar(aid);

  if (presetKey === 'real') {
    slotPickerSubstats = farmSubstats(rec.substats, conflict);
    renderSlotPickerSubstats(slot, mainAffixId);
    return;
  }

  // The other presets are perfect pieces: nine rolls, all of them top rolls.
  let targetIds = [];
  let rolls = [4, 3, 1, 1];

  if (presetKey === 'god') {
    const pool = [...rec.substats, 7, 8, 9, 5, 12, 11, 4, 6];
    for (const sid of pool) {
      if (targetIds.length >= 4) break;
      if (sid !== conflict && !targetIds.includes(sid)) targetIds.push(sid);
    }
    rolls = [4, 3, 1, 1];
  } else if (presetKey === 'crit') {
    const pool = [8, 9, 7, 5, 4, 12, 2];
    for (const sid of pool) {
      if (targetIds.length >= 4) break;
      if (sid !== conflict && !targetIds.includes(sid)) targetIds.push(sid);
    }
    rolls = [4, 3, 1, 1];
  } else if (presetKey === 'spd') {
    const pool = [7, 8, 9, 5, 12, 4, 2];
    for (const sid of pool) {
      if (targetIds.length >= 4) break;
      if (sid !== conflict && !targetIds.includes(sid)) targetIds.push(sid);
    }
    rolls = [5, 2, 1, 1];
  } else if (presetKey === 'break') {
    const pool = [12, 7, 5, 4, 11, 6, 2];
    for (const sid of pool) {
      if (targetIds.length >= 4) break;
      if (sid !== conflict && !targetIds.includes(sid)) targetIds.push(sid);
    }
    rolls = [5, 2, 1, 1];
  } else if (presetKey === 'tank') {
    const pool = [4, 6, 11, 7, 1, 3, 5];
    for (const sid of pool) {
      if (targetIds.length >= 4) break;
      if (sid !== conflict && !targetIds.includes(sid)) targetIds.push(sid);
    }
    rolls = [4, 3, 1, 1];
  }

  // Ensure 4 distinct items
  while (targetIds.length < 4) {
    const fallback = RELIC_SUBSTATS_CONFIG.find(c => c.id !== conflict && !targetIds.includes(c.id));
    if (fallback) targetIds.push(fallback.id);
    else break;
  }

  slotPickerSubstats = targetIds.slice(0, 4).map((sid, i) => ({
    sub_affix_id: sid,
    count: rolls[i] || 1,
    step: (rolls[i] || 1) * 2
  }));

  renderSlotPickerSubstats(slot, mainAffixId);
}

// Render Set Grid for Slot
function renderSlotPickerSetGrid(slot, recSetId) {
  const grid = document.getElementById('slot-picker-set-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const isCavern = slot <= 4;
  const eligibleSetIds = [];
  for (const sIdStr in RELIC_SET_METADATA) {
    const sId = parseInt(sIdStr, 10);
    if (isCavern && sId < 300) eligibleSetIds.push(sId);
    else if (!isCavern && sId >= 300) eligibleSetIds.push(sId);
  }
  eligibleSetIds.sort((a, b) => {
    if (a === recSetId) return -1;
    if (b === recSetId) return 1;
    return b - a;
  });

  eligibleSetIds.forEach(sId => {
    const sInfo = getRelicSetInfo(sId);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'guide-pick';
    card.setAttribute('aria-pressed', String(sId === slotPickerSelectedSetId));
    card.innerHTML = `<span class="guide-mark" aria-hidden="true"></span>
      <img src="${getRelicImage(sId, slot)}" onerror="this.src='./assets/logo.png'" alt="" loading="lazy">
      <span class="guide-name">${escapeHtml(sInfo.name)}${sId === recSetId ? `<small>${t('recommendedBadge')}</small>` : ''}</span>`;
    if (!canCreateRelicSet(sId)) {
      card.disabled = true;
      card.title = t('relicNeedsServerData');
    }
    card.addEventListener('click', () => {
      slotPickerSelectedSetId = sId;
      grid.querySelectorAll('.guide-pick').forEach(other => other.setAttribute('aria-pressed', String(other === card)));
    });

    grid.appendChild(card);
  });
}

// Main stat IDs of each slot, most used first.
const MAIN_AFFIX_ORDER = {
  1: [1], 2: [1], 3: [4, 5, 2, 1, 3, 6, 7], 4: [4, 2, 1, 3], 5: [4, 5, 6, 7, 8, 9, 10, 2, 1, 3], 6: [2, 1, 4, 3, 5]
};

function renderSlotPickerMainStatPills(slot, recMainStat) {
  const container = document.getElementById('slot-picker-mainstat-pills');
  if (!container) return;
  container.innerHTML = '';

  MAIN_AFFIX_ORDER[slot].forEach(id => {
    const main = relicMainStat(slot, id, 15);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'guide-pick';
    button.setAttribute('aria-pressed', String(id === slotPickerSelectedMainAffix));
    button.innerHTML = `<span class="guide-mark" aria-hidden="true"></span>${getStatIconHtml(main.icon, 18, '')}
      <span class="guide-name">${main.label}${id === recMainStat && slot > 2 ? `<small>${t('recommendedBadge')}</small>` : ''}</span><strong>${main.value}</strong>`;
    button.addEventListener('click', () => {
      slotPickerSelectedMainAffix = id;
      container.querySelectorAll('.guide-pick').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      renderSlotPickerSubstats(slot, slotPickerSelectedMainAffix);
    });
    container.appendChild(button);
  });
}

// Render Tab 2: Inventory Grid
function renderSlotPickerInventoryGrid(aid, slot) {
  const container = document.getElementById('slot-picker-inventory-list');
  const countBadge = document.getElementById('slot-picker-inv-count');
  if (!container) return;
  container.innerHTML = '';

  const allRelics = state.fullFreesrData?.relics || [];
  const matchingRelics = allRelics.filter(r => (r.relic_id % 10) === slot);
  if (countBadge) countBadge.textContent = matchingRelics.length;

  if (matchingRelics.length === 0) {
    container.innerHTML = `<p class="gear-none">${t('relicEmptyInventoryTitle')} ${t('relicEmptyInventoryHint')}</p>`;
    return;
  }

  matchingRelics.forEach(r => {
    const setId = Math.floor((r.relic_id % 10000) / 10);
    const rInfo = getRelicSetInfo(setId);
    const isCurrent = r.equip_avatar === aid;
    const wearerMeta = r.equip_avatar && r.equip_avatar !== aid ? getAvatarInfo(r.equip_avatar) : null;

    const where = isCurrent ? t('relicEquippedNow') : wearerMeta ? t('relicWornBy', { name: wearerMeta.name }) : t('relicFreeInInventory');
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'gear-slot-main';
    card.disabled = isCurrent;
    card.innerHTML = relicPieceHtml(r, escapeHtml(where));

    card.addEventListener('click', async () => {
      if (!isCurrent) {
        allRelics.forEach(other => {
          if (other.equip_avatar === aid && (other.relic_id % 10) === slot) {
            other.equip_avatar = 0;
          }
        });
        r.equip_avatar = aid;
        await pushOrCacheFreesr();
        renderModalRelicsTab(aid);
        renderModalOverviewTab(aid);
        renderShowcaseCard(aid);
        loadEquipment();
  showToast(t('toastRelicEquipped', { name: rInfo.name }), 'success');
        document.getElementById('modal-select-relic-slot')?.classList.remove('active');
      }
    });

    container.appendChild(card);
  });
}

// Equip custom created relic for avatar slot
async function equipCustomSlotRelic(avatarId, slotNum, setId, mainAffixId, customSubAffixes = null) {
  const aid = parseInt(avatarId, 10);
  const rec = getOptimalBuildForAvatar(aid);
  const relicId = 60000 + (setId * 10) + slotNum;

  if (!state.fullFreesrData) state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
  state.fullFreesrData.relics = state.fullFreesrData.relics || [];

  state.fullFreesrData.relics.forEach(r => {
    if (r.equip_avatar === aid && (r.relic_id % 10) === slotNum) {
      r.equip_avatar = 0;
    }
  });

  const subAffixes = customSubAffixes?.length
    ? savedSubstats(customSubAffixes)
    : farmSubstats(rec.substats, getConflictingSubstat(slotNum, mainAffixId));

  const nextUid = (state.fullFreesrData.relics.reduce((m, r) => Math.max(m, r.internal_uid || 0), 0)) + 1;
  const newRelic = {
    internal_uid: nextUid,
    relic_id: relicId,
    level: 15,
    equip_avatar: aid,
    main_affix_id: mainAffixId,
    sub_affixes: subAffixes
  };
  state.fullFreesrData.relics.push(newRelic);

  await pushOrCacheFreesr();
  renderModalRelicsTab(aid);
  renderModalOverviewTab(aid);
  renderShowcaseCard(aid);
  loadEquipment();
  document.getElementById('modal-select-relic-slot')?.classList.remove('active');
  const setInfo = getRelicSetInfo(setId);
  showToast(t('toastRelicEquipped', { name: setInfo.name }), 'success');
}

// Save edits to existing relic (main stat & substats)
async function saveEditedRelicSubstats(relic, newSetId, newMainAffixId, newSubAffixes) {
  if (!relic) return;
  const slotNum = (relic.relic_id % 10) || 1;
  if (newSetId) {
    relic.relic_id = 60000 + (newSetId * 10) + slotNum;
  }
  relic.main_affix_id = newMainAffixId;
  relic.sub_affixes = savedSubstats(newSubAffixes);

  await pushOrCacheFreesr();
  if (relic.equip_avatar) {
    renderModalRelicsTab(relic.equip_avatar);
    renderModalOverviewTab(relic.equip_avatar);
    renderShowcaseCard(relic.equip_avatar);
  }
  loadEquipment();
  showRelicInspector(relic);
  document.getElementById('modal-select-relic-slot')?.classList.remove('active');
  slotPickerTargetRelic = null;
  const rInfo = getRelicSetInfo(newSetId || Math.floor((relic.relic_id % 10000) / 10));
  showToast(t('toastSubstatsSaved', { name: rInfo.name }), 'success');
}

async function quickGenSlotRelic(avatarId, slotNum) {
  const aid = parseInt(avatarId, 10);
  const rec = getOptimalBuildForAvatar(aid);
  const setId = slotNum <= 4 ? rec.cavern : rec.planar;
  let mainAffix = 1;
  if (slotNum === 1 || slotNum === 2) mainAffix = 1;
  else if (slotNum === 3) mainAffix = rec.body;
  else if (slotNum === 4) mainAffix = rec.feet;
  else if (slotNum === 5) mainAffix = rec.sphere;
  else if (slotNum === 6) mainAffix = rec.rope;
}

// Open Lightcone Picker Modal
function openLightconePicker(avatarId) {
  state.lcPickerAvatarId = parseInt(avatarId, 10);
  const aid = state.lcPickerAvatarId;
  const meta = getAvatarInfo(aid);
  const modal = document.getElementById('modal-select-lightcone');
  if (!modal) return;

  const titleEl = document.getElementById('modal-lc-picker-title');
  if (titleEl) {
    titleEl.textContent = t('lcSelectTitle', { name: meta.name });
  }

  const sigLcId = SIGNATURE_LIGHTCONES[aid];
  const sigBox = document.getElementById('lc-picker-signature-box');
  const sigThumb = document.getElementById('lc-picker-sig-thumb');
  const sigName = document.getElementById('lc-picker-sig-name');
  const btnQuickSig = document.getElementById('btn-lc-picker-quick-sig');

  if (sigLcId && LIGHTCONE_METADATA[sigLcId]) {
    const sInfo = getLightconeInfo(sigLcId);
    if (sigBox) sigBox.style.display = 'flex';
    if (sigThumb) {
      sigThumb.src = getLightconeArtSrc(sigLcId);
      sigThumb.onerror = function() { this.src = getLightconeArtFallback(sigLcId); };
    }
    if (sigName) sigName.textContent = `${sInfo.name} (★${sInfo.rarity} ${sInfo.path})`;
    if (btnQuickSig) {
      btnQuickSig.onclick = async () => {
        const rank = parseInt(document.getElementById('lc-picker-rank')?.value || '5', 10);
        await equipLightconeToAvatar(aid, sigLcId, rank, 80);
        modal.classList.remove('active');
      };
    }
  } else if (sigBox) {
    sigBox.style.display = 'none';
  }

  const pathSelect = document.getElementById('lc-picker-filter-path');
  if (pathSelect) pathSelect.value = 'same';

  const searchInput = document.getElementById('lc-picker-search');
  if (searchInput) searchInput.value = '';

  renderLightconePickerGrid();
  modal.classList.add('active');
}

// Render Lightcone Picker Grid
function renderLightconePickerGrid() {
  const listEl = document.getElementById('lc-picker-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  const aid = state.lcPickerAvatarId;
  const avatarMeta = getAvatarInfo(aid);
  const search = document.getElementById('lc-picker-search')?.value.trim().toLowerCase() || '';
  const pathFilter = document.getElementById('lc-picker-filter-path')?.value || 'same';
  const rank = parseInt(document.getElementById('lc-picker-rank')?.value || '5', 10);

  const currentLc = (state.fullFreesrData?.lightcones || []).find(l => l.equip_avatar === aid);

  const allIds = Object.keys(LIGHTCONE_METADATA).map(id => parseInt(id, 10)).sort((a, b) => {
    const metaA = LIGHTCONE_METADATA[a];
    const metaB = LIGHTCONE_METADATA[b];
    if (metaB.rarity !== metaA.rarity) return metaB.rarity - metaA.rarity;
    return b - a;
  });

  const filtered = allIds.filter(id => {
    const meta = LIGHTCONE_METADATA[id];
    const info = getLightconeInfo(id);

    // Path match
    if (pathFilter === 'same' && normalizePath(meta.path) !== normalizePath(avatarMeta.path)) return false;
    if (pathFilter !== 'all' && pathFilter !== 'same' && normalizePath(meta.path) !== normalizePath(pathFilter)) return false;

    // Search match
    if (search) {
      const matchName = info.name.toLowerCase().includes(search);
      const matchId = String(id).includes(search);
      if (!matchName && !matchId) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 2rem;">${t('lcNoResults')}</div>`;
    return;
  }

  filtered.forEach(id => {
    const meta = LIGHTCONE_METADATA[id];
    const info = getLightconeInfo(id);
    const isCurrent = currentLc?.item_id === id;
    const isSig = SIGNATURE_LIGHTCONES[aid] === id;

    const card = document.createElement('div');
    card.className = `lc-picker-card rarity-${info.rarity} ${isCurrent ? 'active-equipped' : ''}`;

    let badgeHtml = '';
    if (isCurrent) {
      badgeHtml = `<span style="font-size: 0.65rem; background: var(--accent-gold); color: #000; font-weight: 800; padding: 0.1rem 0.4rem; border-radius: 4px;">${t('lcEquippedBadge')}</span>`;
    } else if (isSig) {
      badgeHtml = `<span style="font-size: 0.65rem; background: rgba(251, 191, 36, 0.2); border: 1px solid var(--accent-gold); color: var(--accent-gold); font-weight: 800; padding: 0.1rem 0.4rem; border-radius: 4px;">${t('lcSignatureBadge')}</span>`;
    }

    card.innerHTML = `
      <img class="lc-picker-thumb" src="${getLightconeArtSrc(id)}" onerror="this.src='${getLightconeArtFallback(id)}'" alt="${info.name}">
      <div style="flex: 1; min-width: 0;">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.35rem;">
          <span style="font-weight: 800; font-size: 0.85rem; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${info.name}">${info.name}</span>
          ${badgeHtml}
        </div>
        <div style="font-size: 0.725rem; color: var(--accent-gold); margin-top: 0.2rem;">${'★'.repeat(info.rarity || 5)}</div>
        <div style="font-size: 0.7rem; color: var(--accent-cyan); margin-top: 0.15rem;">
          ${getPathIconHtml(meta.path, 14)} ${info.path}
        </div>
      </div>
    `;

    card.addEventListener('click', async () => {
      await equipLightconeToAvatar(aid, id, rank, 80);
      document.getElementById('modal-select-lightcone')?.classList.remove('active');
    });

    listEl.appendChild(card);
  });
}

const nextConeUid = () => (state.fullFreesrData?.lightcones || []).reduce((max, lc) => Math.max(max, Number(lc.internal_uid) || 0), 0) + 1;

// Takes one item out of its list. Files can give several items the same number.
function removeItem(list, item) {
  const at = list.includes(item) ? list.indexOf(item) : list.findIndex((other) => other.internal_uid === item.internal_uid);
  if (at >= 0) list.splice(at, 1);
}

// Equip Lightcone directly to Avatar
async function equipLightconeToAvatar(avatarId, lcId, rank = 5, level = 80) {
  const aid = parseInt(avatarId, 10);
  const id = parseInt(lcId, 10);
  const meta = getAvatarInfo(aid);
  const lcInfo = getLightconeInfo(id);

  if (!state.fullFreesrData) state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
  state.fullFreesrData.lightcones = state.fullFreesrData.lightcones || [];

  // 1. Unassign other lightcones from this avatar
  state.fullFreesrData.lightcones.forEach(lc => {
    if (lc.equip_avatar === aid) lc.equip_avatar = 0;
  });

  // 2. Find or create lightcone entry
  let targetLc = state.fullFreesrData.lightcones.find(lc => lc.item_id === id && (!lc.equip_avatar || lc.equip_avatar === 0));
  if (!targetLc) {
    // Every copy is worn: make a new one, never take it from its wearer.
    let maxUid = 1000;
    state.fullFreesrData.lightcones.forEach(l => {
      if (l.unique_id >= maxUid) maxUid = l.unique_id + 1;
    });
    targetLc = {
      unique_id: maxUid,
      internal_uid: nextConeUid(),
      item_id: id,
      level: level,
      rank: rank,
      promotion: 6,
      equip_avatar: aid
    };
    state.fullFreesrData.lightcones.push(targetLc);
  } else {
    targetLc.equip_avatar = aid;
    targetLc.rank = rank;
    targetLc.level = level;
    targetLc.promotion = 6;
  }

  // The editor saves the Light Cone its strip shows, so keep the strip in step.
  if (state.selectedAvatarDetail?.avatar_id === aid) updateModalLcFullView(id, rank, level);

  const pushed = await tryPushOrCacheFreesr();

  renderModalOverviewTab(aid);
  renderModalRelicsTab(aid);
  renderShowcaseCard(aid);
  renderLightconesGrid();

  // A failed push has already reported itself; never follow it with success.
  if (pushed) showToast(t('toastLightConeEquipped', { lightcone: lcInfo.name, character: meta.name }), 'success');
}

// Unequip Lightcone from Avatar
async function unequipLightconeFromAvatar(avatarId) {
  const aid = parseInt(avatarId, 10);
  const meta = getAvatarInfo(aid);
  if (state.fullFreesrData?.lightcones) {
    state.fullFreesrData.lightcones.forEach(lc => {
      if (lc.equip_avatar === aid) lc.equip_avatar = 0;
    });
    const pushed = await tryPushOrCacheFreesr();
    renderModalOverviewTab(aid);
    renderModalRelicsTab(aid);
    renderShowcaseCard(aid);
    renderLightconesGrid();
    if (pushed) showToast(t('toastLightConeUnequipped', { character: meta.name }), 'info');
  }
}

// Path name of a character ("Elation", "Remembrance", ...), used to pick its skill points.
function avatarPath(avatarId) {
  return AVATAR_METADATA[avatarId]?.path || '';
}

// Quick Set All Avatars to E0S1 Standard (Lv.80, Prom 6, E0, S1 Signature LC)
// Only the Eidolon changes: levels, Light Cones and relics stay as they are.
async function quickSetFourStarsE6() {
  try {
    state.fullFreesrData ||= { avatars: {}, lightcones: [], relics: [] };
    const avatars = state.fullFreesrData.avatars ||= {};
    const ids = Object.keys(AVATAR_METADATA).filter(id => AVATAR_METADATA[id].rarity === 4);
    for (const id of ids) {
      const avatar = avatars[id] ||= unbuiltAvatar(id, avatarPath(id));
      (avatar.data ||= {}).rank = 6;
    }
    initAvatarsList();
    for (const item of state.avatarsList) {
      if (ids.includes(String(item.avatar_id))) item.rank = 6;
    }
    const pushed = await tryPushOrCacheFreesr();
    renderAvatarsGrid();
    if (el.statAvatars) el.statAvatars.textContent = Object.keys(avatars).length;
    if (pushed) showToast(t('toastFourStarsE6', { count: ids.length }), 'success');
  } catch (err) {
    showError(err);
  }
}

async function quickSetAllAvatarsE0S1() {
  try {
    if (!state.fullFreesrData) {
      state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
    }
    state.fullFreesrData.avatars = state.fullFreesrData.avatars || {};
    state.fullFreesrData.lightcones = state.fullFreesrData.lightcones || [];

    const allAvatarIds = Object.keys(AVATAR_METADATA).map(id => parseInt(id, 10));

    let nextUniqueId = 1000;
    state.fullFreesrData.lightcones.forEach(lc => {
      if (lc.unique_id >= nextUniqueId) nextUniqueId = lc.unique_id + 1;
    });

    for (const aid of allAvatarIds) {
      if (!state.fullFreesrData.avatars[aid]) {
        state.fullFreesrData.avatars[aid] = {
          owner_uid: 0,
          avatar_id: aid,
          level: 80,
          promotion: 6,
          techniques: techniqueBuffIds(aid),
          sp_max: 140,
          sp_value: 70,
          data: {
            rank: 0,
            skills: {},
            skills_by_anchor_type: {}
          }
        };
      } else {
        const av = state.fullFreesrData.avatars[aid];
        av.level = 80;
        av.promotion = 6;
        av.data = av.data || {};
        av.data.rank = 0;
      }
      // Points added to the game later are filled in without touching levels already set.
      maxAvatarSkills(state.fullFreesrData.avatars[aid].data, aid, avatarPath(aid), { keepExisting: true });

      // Equip S1 Signature Lightcone
      const sigLcId = SIGNATURE_LIGHTCONES[aid] || 21001;
      let existingLc = state.fullFreesrData.lightcones.find(l => l.equip_avatar === aid);
      if (existingLc) {
        existingLc.item_id = sigLcId;
        existingLc.rank = 1;
        existingLc.level = 80;
        existingLc.promotion = 6;
      } else {
        state.fullFreesrData.lightcones.push({
          unique_id: nextUniqueId++,
          internal_uid: nextConeUid(),
          item_id: sigLcId,
          level: 80,
          promotion: 6,
          rank: 1,
          equip_avatar: aid
        });
      }

      // E0S1 is a full standard build: recommended relics included.
      setRecommendedRelicsLocal(aid);
    }

    initAvatarsList();
    state.avatarsList.forEach(a => {
      a.level = 80;
      a.promotion = 6;
      a.rank = 0;
    });

    const pushed = await tryPushOrCacheFreesr();

    renderAvatarsGrid();
    loadEquipment();
    if (el.statAvatars) el.statAvatars.textContent = Object.keys(state.fullFreesrData.avatars).length;
    if (pushed) showToast(t('toastAllCharactersE0S1'), 'success');
  } catch (err) {
    showError(err);
  }
}

// The four skills with a level. `point` is the end of the point ID in the save.
const SKILL_LEVEL_ROWS = {
  Basic: { max: 6, type: 'Normal', anchor: '1', point: '001' },
  Skill: { max: 10, type: 'BPSkill', anchor: '2', point: '002' },
  Ultra: { max: 10, type: 'Ultra', anchor: '3', point: '003' },
  Talent: { max: 10, type: 'Talent', anchor: '4', point: '004' }
};
const TRACE_LABEL_KEYS = { Technique: 'modalTraceTechnique', A2: 'traceA2', A4: 'traceA4', A6: 'traceA6' };
let modalSkillTexts = {};

function renderSkillDesc(key) {
  const box = el[`skillDesc${key}`] || el[`traceDesc${key}`];
  if (!box) return;
  const text = modalSkillTexts[key];
  const base = SKILL_LEVEL_ROWS[key] ? parseInt(el[`rangeSkill${key}`]?.value, 10) || 1 : 1;
  const level = SKILL_LEVEL_ROWS[key] ? renderSkillUnlock(box, text, base) : base;
  const html = text?.desc ? skillBodyHtml(text, level) : '';
  box.classList.toggle('is-missing', !html);
  if (html) setSkillHtml(box, html);
  else box.textContent = t('skillTextMissing');
}

// Replaces a description and keeps its word list open while levels change.
function setSkillHtml(box, html) {
  const open = !!box.querySelector('details')?.open;
  box.innerHTML = html;
  if (open) box.querySelectorAll('details').forEach((details) => { details.open = true; });
}

// Description, then what one use costs and gives, then the underlined words explained.
function skillBodyHtml(text, level) {
  const stats = [
    text.tag && escapeHtml(text.tag),
    text.energy > 0 && `${t('skillStatEnergy')} <strong>+${text.energy}</strong>`,
    text.toughness > 0 && `${t('skillStatToughness')} <strong>${text.toughness}</strong>`,
    !!text.points && `${t('skillStatPoints')} <strong>${text.points > 0 ? '+' : '−'}${Math.abs(text.points)}</strong>`
  ].filter(Boolean).map((stat) => `<span>${stat}</span>`).join('');
  const terms = (text.terms || []).map((term) =>
    `<dt>${escapeHtml(term.name)}</dt><dd>${formatSkillDesc(term.desc, term.params, 1)}</dd>`).join('');
  return `${formatSkillDesc(text.desc, text.params, level)}${stats ? `<div class="skill-stats">${stats}</div>` : ''}${
    terms ? `<details class="skill-terms"><summary>${t('skillTerms')}</summary><dl>${terms}</dl></details>` : ''}`;
}

// The line above a description: the level in battle and a button for each Eidolon
// that raises it. Returns the level in battle. The save keeps the level without
// the Eidolons, because the game adds theirs itself.
function renderSkillUnlock(box, text, base) {
  const { sources, bonus } = eidolonLevels(modalSkillTexts, text?.id, state.selectedAvatarDetail?.rank ?? 0);
  let line = box.previousElementSibling;
  if (!line?.classList.contains('skill-unlock')) {
    line = document.createElement('div');
    line.className = 'skill-unlock';
    box.before(line);
  }
  line.hidden = !sources.length;
  const label = document.createElement('span');
  label.textContent = bonus
    ? t('skillLevelBoosted', { total: base + bonus, base, bonus })
    : t('skillLevelLocked', { level: base });
  line.replaceChildren(label, ...sources.map(({ rank, levels, active }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = `E${rank} +${levels}`;
    button.classList.toggle('is-on', active);
    button.setAttribute('aria-pressed', String(active));
    button.title = t(active ? 'skillEidolonOn' : 'skillEidolonUnlock', { rank, levels });
    button.disabled = active;
    button.addEventListener('click', () => chooseModalEidolon(rank));
    return button;
  }));
  return base + bonus;
}

// Sets one skill level everywhere it shows: the range (keyboard and save), the
// cells (pointer) and the numbers in the description.
function setSkillLevel(key, value) {
  const range = el[`rangeSkill${key}`];
  if (!range) return;
  const { max } = SKILL_LEVEL_ROWS[key];
  const level = Math.min(max, Math.max(1, parseInt(value, 10) || max));
  range.value = level;
  document.querySelectorAll(`#skill-cells-${key.toLowerCase()} > button`).forEach((cell, index) => {
    cell.classList.toggle('is-filled', index + 1 < level);
    cell.classList.toggle('is-current', index + 1 === level);
  });
  if (modalSkillTexts[key]) renderSkillDesc(key);
}

// The rows for skills that only some Paths have, built for the open character.
// `levels` is what the save holds, by the end of the point ID.
function renderExtraSkillRows(avatarId, levels) {
  const list = document.getElementById('skill-list-extra');
  list.replaceChildren(...extraSkills(avatarId, avatarPath(avatarId)).map(({ suffix, max }) => {
    const row = document.createElement('li');
    row.className = 'skill-entry';
    row.dataset.suffix = suffix;
    row.innerHTML = `
      <span class="skill-art"><img src="data:," alt="" hidden></span>
      <div class="skill-head"><span class="skill-title"></span><span class="skill-kind"></span></div>
      <div class="skill-level">
        <input type="range" min="1" max="${max}" class="skill-level-input">
        <div class="skill-cells" aria-hidden="true"></div>
      </div>
      <div class="skill-desc"></div>`;
    const range = row.querySelector('input');
    range.addEventListener('input', () => setExtraSkillLevel(row, range.value));
    for (let level = 1; level <= max; level++) {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.tabIndex = -1; // the range input is the keyboard and screen reader control
      cell.textContent = level;
      cell.addEventListener('click', () => setExtraSkillLevel(row, level));
      row.querySelector('.skill-cells').appendChild(cell);
    }
    setExtraSkillLevel(row, levels[suffix] ?? max);
    return row;
  }));
}

const extraSkillRows = () => [...document.querySelectorAll('#skill-list-extra > li')];

function setExtraSkillLevel(row, value) {
  const range = row.querySelector('input');
  const level = Math.min(Number(range.max), Math.max(1, parseInt(value, 10) || Number(range.max)));
  range.value = level;
  row.querySelectorAll('.skill-cells > button').forEach((cell, index) => {
    cell.classList.toggle('is-filled', index + 1 < level);
    cell.classList.toggle('is-current', index + 1 === level);
  });
  renderExtraSkillText(row);
}

// The first text names the row; the others follow under their own names.
function fillSkillRow(row, label, texts, describe, loading) {
  const [first] = texts;
  const icon = row.querySelector('img');
  row.querySelector('.skill-title').textContent = first?.name || label;
  row.querySelector('.skill-kind').textContent = label;
  row.querySelector('.skill-head').classList.toggle('is-unnamed', !first?.name);
  icon.hidden = !first?.icon;
  icon.onerror = () => { icon.hidden = true; };
  if (first?.icon) icon.src = localImage(first.icon);
  const box = row.querySelector('.skill-desc');
  box.classList.toggle('is-missing', !first);
  if (first) {
    setSkillHtml(box, texts.map((text, index) =>
      `${index ? `<h4>${escapeHtml(text.name)}</h4>` : ''}${describe(text)}`).join(''));
  } else box.textContent = t(loading ? 'skillTextLoading' : 'skillTextMissing');
}

function renderExtraSkillText(row, loading = false) {
  const { suffix } = row.dataset;
  const label = t(EXTRA_SKILL_LABELS[suffix]);
  const level = Number(row.querySelector('input').value);
  row.querySelector('input').setAttribute('aria-label', label);
  const texts = uniqueTexts(modalSkillTexts.points?.[suffix] || []);
  const boosted = renderSkillUnlock(row.querySelector('.skill-desc'), texts[0], level);
  fillSkillRow(row, label, texts, (text) => skillBodyHtml(text, boosted), loading);
}

// An Innate Trace has no level in the save: an Eidolon decides it, and for the
// Path of Elation that is Aha's. Returns the line with the button that sets that
// Eidolon and the active level, or null if the game's table lacks the skill.
function innateUnlockLine(skillId) {
  const open = state.selectedAvatarDetail;
  const rankOf = (id) => (Number(open?.avatar_id) === id
    ? open.rank ?? 6 : state.fullFreesrData?.avatars?.[id]?.data?.rank);
  const found = innateLevel(skillId, rankOf);
  if (!found) return null;
  const { level, max, top } = found;
  const line = document.createElement('div');
  line.className = 'skill-unlock';
  const label = document.createElement('span');
  line.append(label);
  if (max === 1) {
    label.textContent = t('innateSingleLevel');
    return { line, level };
  }
  const active = level === max;
  const { name } = getAvatarInfo(top.avatar);
  const missing = rankOf(top.avatar) === undefined;
  label.textContent = t('innateLevel', { level: Math.max(1, level), max });
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `${name} E${top.eidolon}`;
  button.classList.toggle('is-on', active);
  button.setAttribute('aria-pressed', String(active));
  button.disabled = active || missing;
  button.addEventListener('click', () => {
    if (Number(open.avatar_id) === top.avatar) chooseModalEidolon(top.eidolon);
    else {
      setAvatarRank(top.avatar, top.eidolon);
      renderInnateTraces();
    }
  });
  const hint = document.createElement('span');
  hint.textContent = t(missing ? 'innateMissing' : active ? 'innateActive' : 'innateNeeds',
    { name, level, max, eidolon: top.eidolon });
  line.append(button, hint);
  return { line, level };
}

function renderInnateTraces() {
  const list = document.getElementById('trace-list-innate');
  const unique = ['501', '601'].flatMap((suffix) => uniqueTexts(modalSkillTexts.points?.[suffix] || [])
    .map((text) => ({ text, suffix, label: t('modalUniqueAbility') })));
  const innate = uniqueTexts(modalSkillTexts.innate || []).map((text) => ({ text, suffix: 'innate', label: t('modalInnateTrace') }));
  list.replaceChildren(...[...unique, ...innate].map(({ text, suffix, label }) => {
    const row = document.createElement('li');
    row.className = 'skill-entry';
    row.dataset.suffix = suffix;
    row.innerHTML = `<span class="skill-art"><img src="data:," alt="" hidden></span>
      <div class="skill-head"><span class="skill-title"></span><span class="skill-kind"></span></div>
      <div class="skill-desc"></div>`;
    const unlock = innateUnlockLine(text.id);
    if (unlock) row.querySelector('.skill-desc').before(unlock.line);
    // Without a known condition every level is listed.
    const levels = unlock ? [Math.max(1, unlock.level)] : text.params.map((_, index) => index + 1);
    // The terms explain when it works, once below the last level.
    fillSkillRow(row, label, [text], () => levels.map((level, index) =>
      `${levels.length > 1 ? `<h4>${t('skillLevelShort', { level })}</h4>` : ''}${
        skillBodyHtml(index + 1 < levels.length ? { ...text, terms: [] } : text, level)}`).join(''));
    return row;
  }));
}

// --- The Trace wheel: the same rows, one at a time ---
const SKILL_VIEW_KEY = 'gac_srtool_skill_view';
let pickedTrace = '002';

// The row of a point. All ten stat points share the one switch a save can hold.
function traceRow(suffix) {
  const known = { '001': 'skill-desc-basic', '002': 'skill-desc-skill', '003': 'skill-desc-ultra', '004': 'skill-desc-talent',
    '007': 'skill-desc-technique', 101: 'trace-desc-a2', 102: 'trace-desc-a4', 103: 'trace-desc-a6' };
  const inside = known[suffix] || (traceKind(suffix) === 'stat' ? 'check-trace-stats' : '');
  return inside ? document.getElementById(inside).closest('li')
    : document.querySelector(`#skill-list-extra > [data-suffix="${suffix}"], #trace-list-innate > [data-suffix="${suffix}"]`);
}

function renderSkillWheel() {
  const wheel = document.getElementById('skill-wheel');
  const path = avatarPath(state.selectedAvatarDetail?.avatar_id);
  const icons = modalSkillTexts.icons || {};
  const layout = Object.entries(TRACE_LAYOUT[path] || {}).filter(([suffix]) => icons[suffix] && traceRow(suffix));
  const usable = layout.length > 0;
  const shown = usable && localStorage.getItem(SKILL_VIEW_KEY) !== 'list';
  document.getElementById('modaltab-skills').classList.toggle('is-wheel', shown);
  const toggle = document.getElementById('btn-skill-view');
  toggle.hidden = !usable;
  setI18nText(toggle, shown ? 'skillViewList' : 'skillViewWheel');
  if (!shown) return;

  wheel.style.backgroundImage = `url("./assets/skilltree/${path}.webp")`;
  wheel.replaceChildren(...layout.map(([suffix, [left, top]]) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `trace-node is-${traceKind(suffix)}`;
    node.dataset.suffix = suffix;
    Object.assign(node.style, { left: `${left}%`, top: `${top}%` });
    node.innerHTML = '<img alt=""><span class="trace-level"></span>';
    node.querySelector('img').src = localImage(icons[suffix]);
    return node;
  }));
  // The Innate Trace and Aha's own ability have no place on the wheel.
  const beside = document.createElement('div');
  beside.className = 'trace-beside';
  for (const [suffix, label] of [['innate', 'modalInnateTrace'], ['601', 'modalUniqueAbility']]) {
    if (!traceRow(suffix) || TRACE_LAYOUT[path][suffix]) continue;
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'btn btn-sm btn-secondary trace-innate';
    node.dataset.suffix = suffix;
    node.textContent = t(label);
    beside.append(node);
  }
  wheel.append(beside);
  if (!wheel.querySelector(`[data-suffix="${pickedTrace}"]`)) pickedTrace = '002';
  refreshSkillWheel();
}

// Levels and switches as the rows have them, and only the picked row on show.
function refreshSkillWheel() {
  const tab = document.getElementById('modaltab-skills');
  if (!tab.classList.contains('is-wheel')) return;
  tab.querySelectorAll('.skill-entry.is-picked').forEach((row) => row.classList.remove('is-picked'));
  const picked = traceRow(pickedTrace);
  picked?.classList.add('is-picked');
  if (pickedTrace === '003') tab.querySelector('.energy-entry').classList.add('is-picked');
  tab.querySelectorAll('#skill-wheel [data-suffix]').forEach((node) => {
    const row = traceRow(node.dataset.suffix);
    const range = row.querySelector('.skill-level-input');
    const toggle = row.querySelector('.switch input');
    node.setAttribute('aria-pressed', String(row === picked));
    node.classList.toggle('is-off', !!toggle && !toggle.checked);
    if (node.classList.contains('trace-innate')) return;
    const name = row.querySelector('.skill-title').textContent;
    node.title = name;
    node.setAttribute('aria-label', range ? `${name} ${range.value}/${range.max}` : name);
    node.querySelector('.trace-level').textContent = range ? `${range.value}/${range.max}` : '';
  });
}

function setupSkillWheel() {
  const tab = document.getElementById('modaltab-skills');
  document.getElementById('skill-wheel').addEventListener('click', (event) => {
    const node = event.target.closest('[data-suffix]');
    if (node) pickedTrace = node.dataset.suffix;
  });
  document.getElementById('btn-skill-view').addEventListener('click', () => {
    localStorage.setItem(SKILL_VIEW_KEY, tab.classList.contains('is-wheel') ? 'list' : 'wheel');
    renderSkillWheel();
  });
  // Whatever changed a row has done so by the time this runs.
  for (const type of ['click', 'input', 'change']) tab.addEventListener(type, () => setTimeout(refreshSkillWheel));
}

function setupSkillLevels() {
  setupSkillWheel();
  for (const [key, { max }] of Object.entries(SKILL_LEVEL_ROWS)) {
    const cells = document.getElementById(`skill-cells-${key.toLowerCase()}`);
    const range = el[`rangeSkill${key}`];
    if (!cells || !range) continue;
    for (let level = 1; level <= max; level++) {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.tabIndex = -1; // the range input is the keyboard and screen reader control
      cell.textContent = level;
      cell.addEventListener('click', () => setSkillLevel(key, level));
      cells.appendChild(cell);
    }
    range.addEventListener('input', () => setSkillLevel(key, range.value));
    setSkillLevel(key, range.value);
  }
}

function skillTextsFromStarRailRes(skills, trees, aid) {
  const own = Object.values(skills || {}).filter(s => String(s.id).startsWith(aid));
  const withIcon = (entry) => entry && {
    id: String(entry.id), name: entry.name, desc: entry.desc, params: entry.params,
    icon: entry.icon ? `https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/${entry.icon}` : ''
  };
  const out = {};
  Object.entries(SKILL_LEVEL_ROWS).forEach(([key, { type }], index) => {
    out[key] = withIcon(own.find(s => s.type === type) || own[index]);
  });
  out.Technique = withIcon(own.find(s => s.type === 'Maze')); // MazeNormal is the plain map attack
  for (const [key, suffix, anchor] of [['A2', '101', 'Point06'], ['A4', '102', 'Point07'], ['A6', '103', 'Point08']]) {
    out[key] = withIcon(trees?.[`${aid}${suffix}`] ||
      Object.values(trees || {}).find(node => String(node.id).startsWith(aid) && node.anchor === anchor));
  }
  const linked = new Set();
  out.points = {};
  out.icons = {};
  for (const node of Object.values(trees || {})) {
    if (String(node.id).slice(0, -3) !== aid) continue;
    out.icons[String(node.id).slice(-3)] = withIcon(node).icon;
    const ids = (node.level_up_skills || []).map(({ id }) => String(id));
    ids.forEach(id => linked.add(id));
    const texts = ids.map(id => withIcon(skills?.[id])).filter(Boolean);
    if (texts.length) out.points[String(node.id).slice(-3)] = texts;
  }
  out.innate = own.filter(s => s.type === 'Talent' && !linked.has(String(s.id))).map(withIcon);
  return out;
}

// Render the Skills tab: names, icons and descriptions of the open character
async function renderModalSkillsTab(avatarId) {
  const aid = String(avatarId);
  const currentLang = getCurrentLanguage() || 'th';
  const note = document.getElementById('skill-text-note');
  // Clear the previous character first, so its texts never sit under this name.
  modalSkillTexts = {};
  renderNovaFlareInfo();
  const keys = [...Object.keys(SKILL_LEVEL_ROWS), ...Object.keys(TRACE_LABEL_KEYS)];
  const show = (loading) => {
    for (const key of keys) {
      const text = modalSkillTexts[key];
      const icon = el[`skillIcon${key}`] || el[`traceIcon${key}`];
      const name = el[`skillRealName${key}`] || el[`traceName${key}`];
      if (name) name.textContent = text?.name || t(TRACE_LABEL_KEYS[key] || `modalSkill${key}`);
      name?.parentElement.classList.toggle('is-unnamed', !text?.name);
      if (icon) {
        icon.hidden = !text?.icon;
        icon.onerror = () => { icon.hidden = true; };
        if (text?.icon) icon.src = localImage(text.icon);
      }
      renderSkillDesc(key);
      if (loading) (el[`skillDesc${key}`] || el[`traceDesc${key}`]).textContent = t('skillTextLoading');
    }
    extraSkillRows().forEach(row => renderExtraSkillText(row, loading));
    renderInnateTraces();
  };
  if (note) note.hidden = true;
  show(true);

  const enhanced = !!state.selectedAvatarDetail?.enhanced && String(state.selectedAvatarDetail.avatar_id) === aid;
  let texts = await loadFireflySkillTexts(aid, currentLang, enhanced);
  let otherLanguage = !!texts.otherLanguage;
  // StarRailRes texts describe the original form, so the enhanced one reads nanoka.
  if (!texts.Basic && !enhanced) {
    const { skills, trees } = await loadCharacterSkillsData(currentLang);
    texts = skillTextsFromStarRailRes(skills, trees, aid);
    otherLanguage = false;
  }
  if (!texts.Basic) {
    texts = await loadNanokaSkillTexts(aid, currentLang, enhanced);
    otherLanguage = !!texts.Basic && currentLang !== 'en' && nanokaTextLang(currentLang) === 'en';
  }

  // A newer language or character may have started another render while this one
  // was still fetching; drop the stale result.
  if ((getCurrentLanguage() || 'th') !== currentLang) return;
  if (state.selectedAvatarDetail && String(state.selectedAvatarDetail.avatar_id) !== aid) return;
  if (!!state.selectedAvatarDetail?.enhanced !== enhanced) return;

  modalSkillTexts = texts;
  show(false);
  renderSkillWheel();
  if (note) {
    note.hidden = !otherLanguage;
    note.textContent = otherLanguage ? t('skillTextOtherLanguage') : '';
  }
}

// Character Detail / Build Modal (srtools & neonteam style)
function openAvatarDetailModal(avatarItem) {
  state.selectedAvatarDetail = avatarItem;
  const aid = avatarItem.avatar_id;
  const meta = getAvatarInfo(aid);
  avatarItem.enhanced = !!AVATAR_METADATA[aid]?.enhanced && isNovaFlareOn(aid);
  avatarItem.enhancedTouched = false;
  renderNovaFlareToggle();

  el.modalCharTitle.textContent = `${t('modalTitleCharEdit')}: ${meta.name} (ID: ${aid})`;
  el.modalCharImg.src = getAvatarIconSrc(aid);
  el.modalCharImg.onerror = function() {
    handleAvatarImgError(this, aid);
  };
  el.modalCharName.textContent = meta.name;
  el.modalCharMeta.innerHTML = `
    ${getElementIconHtml(meta.element, 24)}
    ${getPathIconHtml(meta.path, 24)}
    <span class="avatar-badge-rarity rarity-${meta.rarity}" style="position: static;">★ ${meta.rarity}</span>
  `;

  renderModalSwitcher(aid);
  renderProfiles(aid);

  // Default to Overview sub-tab
  switchModalSubtab('modaltab-overview');

  // Basic Status
  el.modalCharLevel.value = avatarItem.level || 80;
  el.modalCharPromotion.value = avatarItem.promotion || 6;
  renderModalEidolonPips(avatarItem.rank ?? 6);

  // Load avatar data from fullFreesrData if available
  const av = state.fullFreesrData?.avatars?.[aid];
  const skills = av?.data?.skills || {};
  const anchorSkills = av?.data?.skills_by_anchor_type || {};

  for (const [key, { max, anchor, point }] of Object.entries(SKILL_LEVEL_ROWS)) {
    setSkillLevel(key, anchorSkills[anchor] ?? skills[`${aid}${point}`] ?? max);
  }
  renderExtraSkillRows(aid, Object.fromEntries(Object.entries(skills).map(([point, level]) => [point.slice(-3), level])));

  // Ultimate Energy: what the save holds, or half full for a new character
  const energy = realEnergy(av, maxEnergyOf(aid));
  setCharEnergy(energy.sp_value, energy.sp_max);

  // Traces & Technique
  if (el.checkTraceTechnique) {
    // On means the save lists the buffs; a character not saved yet starts on.
    const usable = techniqueBuffIds(aid).length > 0;
    el.checkTraceTechnique.disabled = !usable;
    el.checkTraceTechnique.checked = usable && (av ? av.techniques?.length > 0 : true);
    renderOpenerChoices(aid);
    const note = document.getElementById('technique-note');
    const noteKey = !usable ? 'noteNoBattleTechnique' : isConditionalTechnique(aid) ? 'noteConditionalTechnique' : '';
    note.hidden = !noteKey;
    note.dataset.i18n = noteKey || 'noteNoBattleTechnique';
    note.textContent = noteKey ? t(noteKey) : '';
  }
  if (el.checkTraceA2) {
    el.checkTraceA2.checked = (anchorSkills['6'] ?? skills[`${aid}101`] ?? 1) > 0;
  }
  if (el.checkTraceA4) {
    el.checkTraceA4.checked = (anchorSkills['7'] ?? skills[`${aid}102`] ?? 1) > 0;
  }
  if (el.checkTraceA6) {
    el.checkTraceA6.checked = (anchorSkills['8'] ?? skills[`${aid}103`] ?? 1) > 0;
  }
  if (el.checkTraceStats) {
    el.checkTraceStats.checked = (anchorSkills['9'] ?? skills[`${aid}201`] ?? 1) > 0;
  }

  // Lightcone initialization & full preview
  populateModalChangeLcDropdown(meta.path);
  const equippedLc = (state.fullFreesrData?.lightcones || []).find(lc => lc.equip_avatar === aid);
  const activeLcId = equippedLc?.item_id || SIGNATURE_LIGHTCONES[aid] || 21001;
  const activeLcRank = equippedLc?.rank || 5;
  const activeLcLevel = equippedLc?.level || 80;

  selectedLcRank = activeLcRank;
  updateModalLcFullView(activeLcId, activeLcRank, activeLcLevel);

  // Render Subtabs
  renderModalOverviewTab(aid);
  renderModalRelicsTab(aid);
  renderModalSkillsTab(aid);
  renderShowcaseCard(aid);

  const wasOpen = el.modalAvatarDetail.classList.contains('active');
  el.modalAvatarDetail.classList.add('active');
  savedAvatarForm = avatarFormState();
  if (!wasOpen) {
    centerModalSwitcher();
    wipeAvatarDetail(aid);
  }
}

const motionOn = () => document.documentElement.dataset.motion === 'on';

// Gets the entrance of the Finality without being on that Path.
const HEARTHLORN = 1602;
// Hers goes on past the clock.
const AFTERFLARE = 1601;
// Trailblazer (Path of Finality) gets a custom volumetric entrance.
const FINALITY_MC = new Set([8011, 8012]);

// Between a card in the character list and the editor, when animations are on.
function wipeAvatarDetail(avatarId, closing = false) {
  if (!motionOn()) return Promise.resolve();
  const page = el.modalAvatarDetail;
  const id = Number(avatarId);
  const isFinalityMc = FINALITY_MC.has(id);
  page.classList.add('is-wiping');
  return playCardWipe({
    card: el.avatarsGrid.querySelector(`[data-avatar-id="${avatarId}"] .avatar-img`),
    page, closing, art: el.overviewPortraitImg, icon: el.modalCharImg, artSrc: getAvatarSplashSrc(avatarId),
    isFinality: AVATAR_METADATA[avatarId]?.path === 'Finality' || id === HEARTHLORN || isFinalityMc,
    isAfterflare: id === AFTERFLARE,
    isFinalityMc
  }).finally(() => page.classList.remove('is-wiping'));
}

let closingAvatarDetail = false;
async function closeAvatarDetailModal() {
  if (closingAvatarDetail || !el.modalAvatarDetail.classList.contains('active')) return;
  closingAvatarDetail = true;
  await wipeAvatarDetail(state.selectedAvatarDetail?.avatar_id, true).catch(() => {});
  el.modalAvatarDetail.classList.remove('active');
  closingAvatarDetail = false;
}

const eidolonTextCache = new Map();
async function loadEidolonTexts(avatarId, language, enhanced = false) {
  const { eidolons } = await loadFireflySkillTexts(avatarId, language, enhanced);
  if (eidolons?.length) return eidolons;
  if (enhanced) return (await loadNanokaSkillTexts(avatarId, language, true)).eidolons || [];
  const resLang = STAR_RAIL_RES_LANGS[language] || 'en';
  if (!eidolonTextCache.has(resLang)) {
    const request = fetch(`https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/index_min/${resLang}/character_ranks.json`)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      });
    eidolonTextCache.set(resLang, request);
    request.catch(() => eidolonTextCache.delete(resLang));
  }
  let ranks = {};
  try {
    ranks = await eidolonTextCache.get(resLang);
  } catch (err) {
    console.warn('Failed to fetch Eidolon texts:', err);
  }
  if (ranks[`${avatarId}01`]) {
    return [1, 2, 3, 4, 5, 6].map(r => {
      const rank = ranks[`${avatarId}0${r}`];
      return rank && { name: rank.name, desc: rank.desc, params: [], icon: `https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/${rank.icon}` };
    });
  }
  return (await loadNanokaSkillTexts(avatarId, language)).eidolons || [];
}

// Shows what the chosen Eidolon gives, and all six in the disclosure below it.
async function renderEidolonEffect(rank) {
  const box = document.getElementById('modal-eidolon-effect');
  const all = document.getElementById('modal-eidolon-all');
  const avatarId = state.selectedAvatarDetail?.avatar_id;
  if (!box || !all || !avatarId) return;
  const language = getCurrentLanguage() || 'th';
  const enhanced = !!state.selectedAvatarDetail.enhanced;
  const source = `${avatarId}:${language}:${enhanced}`;
  const requestKey = `${source}:${rank}`;
  box.dataset.request = requestKey;
  if (box.dataset.avatar !== source) {
    box.textContent = t('skillTextLoading');
    all.innerHTML = '';
  }
  const texts = await loadEidolonTexts(avatarId, language, enhanced);
  if (box.dataset.request !== requestKey) return; // another choice came first
  box.dataset.avatar = source;

  const fill = (host, level) => {
    const text = texts[level - 1];
    if (text?.icon) {
      const image = document.createElement('img');
      image.alt = '';
      image.onerror = () => image.remove();
      image.src = localImage(text.icon);
      host.appendChild(image);
    }
    const body = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = text?.name ? `E${level} ${text.name}` : `E${level}`;
    const desc = document.createElement('p');
    if (text?.desc) desc.innerHTML = formatSkillDesc(text.desc, text.params, 1);
    else desc.textContent = t('eidolonTextMissing');
    body.append(name, desc);
    host.appendChild(body);
  };
  box.textContent = '';
  if (rank > 0) fill(box, rank);
  else box.textContent = t('eidolonNone');
  all.innerHTML = '';
  for (let level = 1; level <= 6; level++) {
    const item = document.createElement('li');
    item.className = level <= rank ? 'build-step-effect' : 'build-step-effect is-locked';
    fill(item, level);
    all.appendChild(item);
  }
}

function chooseModalEidolon(rank) {
  if (state.selectedAvatarDetail) {
    state.selectedAvatarDetail.rank = rank;
    renderShowcaseCard(state.selectedAvatarDetail.avatar_id);
  }
  renderModalEidolonPips(rank);
  // The Eidolon decides how far the skills go.
  if (!modalSkillTexts.Basic) return;
  Object.keys(SKILL_LEVEL_ROWS).forEach(renderSkillDesc);
  extraSkillRows().forEach((row) => renderExtraSkillText(row));
  renderInnateTraces();
}

function renderModalEidolonPips(currentRank) {
  renderEidolonEffect(currentRank);
  if (state.selectedAvatarDetail?.avatar_id) renderModalExRank(state.selectedAvatarDetail.avatar_id);
  el.modalCharEidolonBtns.innerHTML = '';
  for (let r = 0; r <= 6; r++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `eidolon-pip modal-eidolon-pip ${currentRank >= r ? 'active' : ''} ${r === currentRank ? 'is-current' : ''}`;
    btn.setAttribute('aria-pressed', String(r === currentRank));
    btn.textContent = `E${r}`;
    btn.title = `Eidolon ${r}`;
    btn.addEventListener('click', () => chooseModalEidolon(r));
    el.modalCharEidolonBtns.appendChild(btn);
  }
}

// Nova Flare is the enhanced form some older characters have. A save that does
// not say either way counts as on only where the server turns it on itself.
function isNovaFlareOn(avatarId, avatar = state.fullFreesrData?.avatars?.[avatarId]) {
  const serverDefault = state.serverMode === 'gac' && GAC_DEFAULT_ENHANCED.has(Number(avatarId));
  return isEnhancedForm(avatar, avatarId, serverDefault);
}

// The open editor's pick, applied on Save like the Eidolon level.
function renderNovaFlareToggle() {
  const button = document.getElementById('btn-modal-nova-flare');
  const detail = state.selectedAvatarDetail;
  if (!button || !detail) return;
  button.hidden = !AVATAR_METADATA[detail.avatar_id]?.enhanced;
  const on = !!detail.enhanced;
  button.setAttribute('aria-pressed', String(on));
  button.classList.toggle('btn-primary', on);
  button.classList.toggle('btn-secondary', !on);
}

// What this character's Novaflare form changes, shown whether it is on or not so
// the choice can be made before pressing the button.
async function renderNovaFlareInfo() {
  const box = document.getElementById('modal-nova-flare-info');
  const avatarId = state.selectedAvatarDetail?.avatar_id;
  if (!box || !avatarId) return;
  const language = getCurrentLanguage() || 'th';
  const request = `${avatarId}:${language}`;
  box.dataset.request = request;
  box.hidden = true;
  if (!AVATAR_METADATA[avatarId]?.enhanced) return;
  const bundled = getNovaFlareSummary(avatarId, language);
  const paint = (lines, isTranslated) => {
    const title = document.createElement('strong');
    title.textContent = t('novaFlareAbout');
    const list = document.createElement('ul');
    for (const line of lines) {
      const item = document.createElement('li');
      item.textContent = line;
      list.appendChild(item);
    }
    box.replaceChildren(title, list);
    if (!isTranslated && language !== 'en') {
      const note = document.createElement('small');
      note.textContent = t('skillTextOtherLanguage');
      box.appendChild(note);
    }
    box.hidden = false;
  };
  if (bundled?.lines?.length && bundled.translated) {
    paint(bundled.lines, true);
    return;
  }
  const { summary = [] } = await loadNanokaSkillTexts(avatarId, language, true);
  if (box.dataset.request !== request || !summary.length) return;
  paint(summary, language === 'en' || nanokaTextLang(language) !== 'en');
}

function toggleNovaFlare() {
  const detail = state.selectedAvatarDetail;
  if (!detail) return;
  detail.enhanced = !detail.enhanced;
  detail.enhancedTouched = true;
  renderNovaFlareToggle();
  renderModalSkillsTab(detail.avatar_id);
  renderEidolonEffect(detail.rank ?? 6);
}

// Set avatar rank (Used by both card pips and modal)
async function setAvatarRank(avatarId, rank) {
  const target = state.avatarsList.find(a => a.avatar_id === avatarId);
  if (target) {
    target.rank = rank;
  }
  if (state.fullFreesrData?.avatars?.[avatarId]) {
    state.fullFreesrData.avatars[avatarId].data.rank = rank;
  }

  renderAvatarsGrid();

  if (state.selectedAvatarDetail && state.selectedAvatarDetail.avatar_id === avatarId) {
    state.selectedAvatarDetail.rank = rank;
    renderModalEidolonPips(rank);
  }

  if (canPushFreesr()) {
    try {
      if (state.serverMode === 'gac') {
        await apiCall('/api/avatar/rank', 'POST', { avatar_id: avatarId, rank });
      } else {
        await saveFreesrChangesToServer();
      }
      showToast(t('avatarRankSuccess', { id: avatarId, rank }), 'success');
    } catch (err) {
      console.warn('Rank sync to server failed:', err);
    }
  } else {
    await saveFreesrCache(state.fullFreesrData);
    showToast(t('toastLocalRankUpdated', { name: getAvatarInfo(avatarId).name, rank }), 'info');
  }
}

// Max Skills & Traces for character
function maxSkillsForAvatar() {
  for (const [key, { max }] of Object.entries(SKILL_LEVEL_ROWS)) setSkillLevel(key, max);
  for (const row of extraSkillRows()) setExtraSkillLevel(row, row.querySelector('input').max);
  // A preset leaves a conditional technique as it is: that one is the player's call.
  const presetId = state.selectedAvatarDetail?.avatar_id;
  if (el.checkTraceTechnique && !el.checkTraceTechnique.disabled && !isConditionalTechnique(presetId)) el.checkTraceTechnique.checked = true;
  if (el.checkTraceA2) el.checkTraceA2.checked = true;
  if (el.checkTraceA4) el.checkTraceA4.checked = true;
  if (el.checkTraceA6) el.checkTraceA6.checked = true;
  if (el.checkTraceStats) el.checkTraceStats.checked = true;

  showToast(t('toastAllSkillsMaxed'), 'info');
}

// Ultimate Energy the character starts a battle with (sp_value of sp_max).
function setCharEnergy(value, max = Number(el.rangeCharEnergy.max)) {
  el.rangeCharEnergy.max = max;
  el.rangeCharEnergy.value = value;
  const current = Number(el.rangeCharEnergy.value);
  el.valCharEnergy.textContent = `${current} / ${max} (${Math.round((current / max) * 100)}%)`;
}

function setCharEnergyRatio(ratio) {
  setCharEnergy(energyAt(Number(el.rangeCharEnergy.max), ratio));
}

// Max All Build For Current Avatar (Lv.80, Prom 6, E6, Max Skills, Max Traces, 100% Energy, LC Lv.80 S5)
async function maxAllBuildForCurrentAvatar() {
  if (!state.selectedAvatarDetail) return;
  const aid = state.selectedAvatarDetail.avatar_id;

  // Level & Eidolon
  el.modalCharLevel.value = 80;
  el.modalCharPromotion.value = 6;
  state.selectedAvatarDetail.level = 80;
  state.selectedAvatarDetail.promotion = 6;
  state.selectedAvatarDetail.rank = 6;
  renderModalEidolonPips(6);

  // Skills & Traces
  maxSkillsForAvatar();

  // Energy (Default 50% standard starting energy)
  setCharEnergyRatio(0.5);

  // Lightcone
  if (el.modalLcLevel) el.modalLcLevel.value = 80;
  updateLcRankPips(5);

  // Save changes
  await saveAvatarDetails();
}

// Save avatar details from modal
async function saveAvatarDetails(closeModal = true) {
  if (!state.selectedAvatarDetail) return;
  const aid = state.selectedAvatarDetail.avatar_id;
  const level = parseInt(el.modalCharLevel.value, 10) || 80;
  const promotion = parseInt(el.modalCharPromotion.value, 10) || 6;
  const rank = state.selectedAvatarDetail.rank ?? 6;

  state.selectedAvatarDetail.level = level;
  state.selectedAvatarDetail.promotion = promotion;
  state.selectedAvatarDetail.rank = rank;

  const target = state.avatarsList.find(a => a.avatar_id === aid);
  if (target) {
    target.level = level;
    target.promotion = promotion;
    target.rank = rank;
  }

  const maxSp = Number(el.rangeCharEnergy.max);
  const currentSp = Number(el.rangeCharEnergy.value);

  if (!state.fullFreesrData) {
    state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
  }
  if (!state.fullFreesrData.avatars) {
    state.fullFreesrData.avatars = {};
  }
  if (!state.fullFreesrData.avatars[aid]) {
    state.fullFreesrData.avatars[aid] = {
      owner_uid: 0,
      avatar_id: aid,
      level,
      promotion,
      techniques: techniqueBuffIds(aid),
      sp_value: currentSp,
      sp_max: maxSp,
      data: {
        rank,
        skills: {},
        skills_by_anchor_type: {}
      }
    };
  }

  const av = state.fullFreesrData.avatars[aid];
  av.level = level;
  av.promotion = promotion;
  av.data = av.data || {};
  av.data.rank = rank;
  av.sp_max = maxSp;
  av.sp_value = currentSp;

  // Extract skills values
  const basicVal = parseInt(el.rangeSkillBasic?.value, 10) || 6;
  const skillVal = parseInt(el.rangeSkillSkill?.value, 10) || 10;
  const ultraVal = parseInt(el.rangeSkillUltra?.value, 10) || 10;
  const talentVal = parseInt(el.rangeSkillTalent?.value, 10) || 10;
  av.techniques = techniquesFor(av, aid, !!el.checkTraceTechnique?.checked);
  const a2Val = el.checkTraceA2?.checked ? 1 : 0;
  const a4Val = el.checkTraceA4?.checked ? 1 : 0;
  const a6Val = el.checkTraceA6?.checked ? 1 : 0;
  const statVal = el.checkTraceStats?.checked ? 1 : 0;

  av.data.skills = av.data.skills || {};
  const { enhanced, enhancedTouched } = state.selectedAvatarDetail;
  // Only write the form once there is something to say, so a save that never
  // mentioned it keeps each server's own default.
  if (enhanced || enhancedTouched || typeof av.enhanced_id === 'number') setEnhancedForm(av, aid, !!enhanced);
  renderNovaFlares();
  const prefix = skillPrefix(aid, !!enhanced);
  av.data.skills[`${prefix}001`] = basicVal;
  av.data.skills[`${prefix}002`] = skillVal;
  av.data.skills[`${prefix}003`] = ultraVal;
  av.data.skills[`${prefix}004`] = talentVal;
  av.data.skills[`${prefix}007`] = 1;
  av.data.skills[`${prefix}101`] = a2Val;
  av.data.skills[`${prefix}102`] = a4Val;
  av.data.skills[`${prefix}103`] = a6Val;
  for (let i = 1; i <= 10; i++) {
    const pad = i < 10 ? `0${i}` : `${i}`;
    av.data.skills[`${prefix}2${pad}`] = statVal;
  }

  av.data.skills_by_anchor_type = {
    "1": basicVal,
    "2": skillVal,
    "3": ultraVal,
    "4": talentVal,
    "5": 1,
    "6": a2Val,
    "7": a4Val,
    "8": a6Val,
    "9": statVal,
    "10": statVal,
    "11": statVal,
    "12": statVal,
    "13": statVal,
    "14": statVal,
    "15": statVal,
    "16": statVal,
    "17": statVal,
    "18": statVal
  };

  for (const row of extraSkillRows()) av.data.skills[`${prefix}${row.dataset.suffix}`] = Number(row.querySelector('input').value);
  // The form has no fields for the other path-specific points: keep their
  // levels, or add them at maximum if the save lacks them.
  maxAvatarSkills(av.data, aid, avatarPath(aid), { keepExisting: true });

  // Lightcone update
  state.fullFreesrData.lightcones = state.fullFreesrData.lightcones || [];
  const lcId = parseInt(el.modalLcId?.value, 10);
  const lcLevel = parseInt(el.modalLcLevel?.value, 10) || 80;
  const lcRank = selectedLcRank || 5;
  const lcProm = lcLevel > 70 ? 6 : (lcLevel > 60 ? 5 : (lcLevel > 50 ? 4 : (lcLevel > 40 ? 3 : (lcLevel > 20 ? 1 : 0))));

  const existingLcIndex = state.fullFreesrData.lightcones.findIndex(lc => lc.equip_avatar === aid);
  if (lcId && lcId > 0) {
    if (existingLcIndex !== -1) {
      state.fullFreesrData.lightcones[existingLcIndex].item_id = lcId;
      state.fullFreesrData.lightcones[existingLcIndex].level = lcLevel;
      state.fullFreesrData.lightcones[existingLcIndex].rank = lcRank;
      state.fullFreesrData.lightcones[existingLcIndex].promotion = lcProm;
    } else {
      state.fullFreesrData.lightcones.push({
        internal_uid: nextConeUid(),
        item_id: lcId,
        equip_avatar: aid,
        level: lcLevel,
        rank: lcRank,
        promotion: lcProm
      });
    }
  } else if (existingLcIndex !== -1) {
    state.fullFreesrData.lightcones[existingLcIndex].equip_avatar = null;
  }

  savedAvatarForm = avatarFormState();
  renderAvatarsGrid();
  loadEquipment();
  if (closeModal) closeAvatarDetailModal();

  if (canPushFreesr()) {
    try {
      // Save the complete avatar record once. The full payload includes skills
      // and Trace values; a preceding rank-only request can trigger live sync
      // with an incomplete intermediate state.
      await saveFreesrChangesToServer();
      showToast(t('toastCharSaved', { name: getAvatarInfo(aid).name }), 'success');
    } catch (err) {
    showError(err);
    }
  } else {
    await saveFreesrCache(state.fullFreesrData);
    showToast(t('toastCharSaved', { name: getAvatarInfo(aid).name }), 'success');
  }
}

// Apply E6S5 Build (Lv.80, Prom 6, E6, Max Skills/Traces, 50% Energy, S5 Light Cone)
async function applyE6S5Build() {
  if (!state.selectedAvatarDetail) return;
  const aid = state.selectedAvatarDetail.avatar_id;

  // Level & Eidolon
  el.modalCharLevel.value = 80;
  el.modalCharPromotion.value = 6;
  state.selectedAvatarDetail.level = 80;
  state.selectedAvatarDetail.promotion = 6;
  state.selectedAvatarDetail.rank = 6;
  renderModalEidolonPips(6);

  // Skills & Traces
  maxSkillsForAvatar();

  // Energy: 50% standard
  setCharEnergyRatio(0.5);

  // Light Cone: Equip true Signature LC Lv 80, S5
  const sigLcId = SIGNATURE_LIGHTCONES[aid] || 21001;
  if (el.modalLcId) el.modalLcId.value = sigLcId;
  selectedLcRank = 5;
  updateModalLcFullView(sigLcId, 5, 80);

  // Equip optimal relics
  await autoEquipRecommendedRelics(aid, false);

  await saveAvatarDetails(false);
  renderShowcaseCard(aid);
  showToast(t('toastE6S5Applied'), 'success');
}

// Apply E0S1 Build (Lv.80, Prom 6, E0, Max Skills/Traces, 50% Energy, S1 Signature Light Cone)
async function applyE0S1Build() {
  if (!state.selectedAvatarDetail) return;
  const aid = state.selectedAvatarDetail.avatar_id;

  // Level & Eidolon
  el.modalCharLevel.value = 80;
  el.modalCharPromotion.value = 6;
  state.selectedAvatarDetail.level = 80;
  state.selectedAvatarDetail.promotion = 6;
  state.selectedAvatarDetail.rank = 0;
  renderModalEidolonPips(0);

  // Skills & Traces
  maxSkillsForAvatar();

  // Energy: 50% standard
  setCharEnergyRatio(0.5);

  // Light Cone: Equip true Signature LC Lv 80, S1
  const sigLcId = SIGNATURE_LIGHTCONES[aid] || 21001;
  if (el.modalLcId) el.modalLcId.value = sigLcId;
  selectedLcRank = 1;
  updateModalLcFullView(sigLcId, 1, 80);

  // Equip optimal relics
  await autoEquipRecommendedRelics(aid, false);

  await saveAvatarDetails(false);
  renderShowcaseCard(aid);
  showToast(t('toastE0S1Applied'), 'info');
}

// Icon and label of the percent stats a relic can have as its main stat.
const PERCENT_STAT_LABELS = {
  hp: ['IconMaxHP', 'statMaxHp'], atk: ['IconAttack', 'statAtk'], def: ['IconDefence', 'statDef'],
  critRate: ['IconCriticalChance', 'statCritRate'], critDmg: ['IconCriticalDamage', 'statCritDmg'],
  heal: ['IconHealRatio', 'statHealBoost'], ehr: ['IconStatusProbability', 'statEhr'],
  breakEffect: ['IconBreakUp', 'statBreakEffect'], energy: ['IconEnergyRecovery', 'statEnergyRegen']
};
const MAIN_STAT_BY_SLOT = {
  3: ['hp', 'atk', 'def', 'critRate', 'critDmg', 'heal', 'ehr'],
  4: ['hp', 'atk', 'def'],
  5: ['hp', 'atk', 'def'],
  6: ['breakEffect', 'energy', 'hp', 'atk', 'def']
};
const SPHERE_ELEMENTS = ['Physical', 'Fire', 'Ice', 'Lightning', 'Wind', 'Quantum', 'Imaginary'];
const elementStatIcon = (element) =>
  `Icon${element === 'Lightning' ? 'Thunder' : (SPHERE_ELEMENTS.includes(element) ? element : 'Physical')}AddedRatio`;

function relicMainStat(slot, affixId, level) {
  const [stat, value] = mainStat(slot, affixId, level) || [];
  if (!stat) return null;
  if (stat === 'hpFlat') return { icon: 'IconMaxHP', label: t('statMaxHp'), value: `${cut(value)}` };
  if (stat === 'atkFlat') return { icon: 'IconAttack', label: t('statAtk'), value: `${cut(value)}` };
  if (stat === 'spdFlat') return { icon: 'IconSpeed', label: t('statSpd'), value: cut(value, 1).toFixed(1) };
  const [icon, label] = PERCENT_STAT_LABELS[stat] || [];
  return {
    icon: icon || elementStatIcon(stat), value: `${cut(value, 1).toFixed(1)}%`,
    label: icon ? t(label) : t('statDmgBoost', { element: translateElement(stat) })
  };
}

const SUBSTAT_LABEL_KEYS = {
  1: 'statMaxHp', 2: 'statAtk', 3: 'statDef', 4: 'statMaxHp', 5: 'statAtk', 6: 'statDef', 7: 'statSpd',
  8: 'statCritRate', 9: 'statCritDmg', 10: 'statEhr', 11: 'statRes', 12: 'statBreakEffect'
};
// HP, ATK and DEF exist both flat and in percent, so those labels say which.
function relicSubstat(affixId) {
  const id = Number(affixId);
  const key = SUBSTAT_LABEL_KEYS[id];
  return {
    icon: RELIC_SUBSTATS_CONFIG.find(item => item.id === id)?.icon,
    label: key ? `${t(key)}${id >= 4 && id <= 6 ? ' %' : ''}` : getRelicSubAffixName(id)
  };
}

const SHOWCASE_STYLES = ['planner', 'poster'];
function getShowcaseStyle() {
  const saved = localStorage.getItem('gac_srtool_showcase_style');
  return SHOWCASE_STYLES.includes(saved) ? saved : 'poster';
}

// Render the build card. Both styles share this markup; css/styles.css lays it out.
function renderShowcaseCard(avatarId) {
  const card = el.showcaseCardContainer;
  if (!card) return;
  const aid = parseInt(avatarId, 10);
  const meta = getAvatarInfo(aid);
  const canonElem = normalizeElement(meta.rawElement || meta.element);
  const av = state.fullFreesrData?.avatars?.[aid];
  const level = av?.level || state.selectedAvatarDetail?.level || 80;
  // The card follows the Eidolon and Superimposition picked above it, saved or not.
  const open = state.selectedAvatarDetail?.avatar_id === aid ? state.selectedAvatarDetail : null;
  const rank = open?.rank ?? av?.data?.rank ?? 6;

  const equippedLc = (state.fullFreesrData?.lightcones || []).find(lc => lc.equip_avatar === aid);
  const lcId = equippedLc?.item_id || SIGNATURE_LIGHTCONES[aid] || 21001;
  const lcInfo = getLightconeInfo(lcId);
  const lcLevel = equippedLc?.level || 80;
  const lcRank = (open ? selectedLcRank : equippedLc?.rank) || 5;

  const relics = (state.fullFreesrData?.relics || []).filter(r => r.equip_avatar === aid);
  const setIdOf = (relic) => Math.floor((relic.relic_id % 10000) / 10);
  const setCounts = {};
  relics.forEach(r => { setCounts[setIdOf(r)] = (setCounts[setIdOf(r)] || 0) + 1; });
  const activeSets = Object.entries(setCounts).filter(([, count]) => count >= 2)
    .map(([setId, count]) => ({ name: getRelicSetInfo(setId).name, count: count >= 4 ? 4 : 2 }))
    .sort((a, b) => b.count - a.count);

  const icon = (name, alt = '') => getStatIconHtml(name, 16, alt);
  const showRolls = localStorage.getItem('gac_srtool_showcase_rolls') !== 'false';
  const showElementColor = localStorage.getItem('gac_srtool_showcase_aura') !== 'false';

  const s = computeCombatStats(aid, { id: lcId, rank: lcRank, level: lcLevel, promotion: equippedLc?.promotion }, relics, level);
  const stats = [
    ['IconMaxHP', t('statMaxHp'), s.totalHp.toLocaleString(), true],
    ['IconAttack', t('statAtk'), s.totalAtk.toLocaleString(), true],
    ['IconDefence', t('statDef'), s.totalDef.toLocaleString(), true],
    ['IconSpeed', t('statSpd'), s.totalSpd, true],
    ['IconCriticalChance', t('statCritRate'), `${s.totalCritRate}%`, true],
    ['IconCriticalDamage', t('statCritDmg'), `${s.totalCritDmg}%`, true],
    [elementStatIcon(canonElem), t('statDmgBoost', { element: translateElement(canonElem) }), `${s.totalElemDmg}%`, s.totalElemDmg > 0],
    ['IconBreakUp', t('statBreakEffect'), `${s.totalBreakEffect}%`, s.totalBreakEffect > 0],
    ['IconEnergyRecovery', t('statEnergyRegen'), `${s.totalErr}%`, s.totalErr > 100],
    ['IconStatusProbability', t('statEhr'), `${s.totalEhr}%`, s.totalEhr > 0],
    ['IconStatusResistance', t('statRes'), `${s.totalRes}%`, s.totalRes > 0],
    ['IconHealRatio', t('statHealBoost'), `${s.totalHealBoost}%`, s.totalHealBoost > 0]
  ];

  const relicHtml = [1, 2, 3, 4, 5, 6].map(slot => {
    const relic = relics.find(r => r.relic_id % 10 === slot);
    const slotName = getSlotInfo(slot).short;
    if (!relic) {
      return `<li class="showcase-relic is-empty"><span class="showcase-relic-art"></span>
        <span class="showcase-relic-set">${slotName}</span><span class="showcase-relic-none">${t('showcaseEmptySlot')}</span></li>`;
    }
    const setId = setIdOf(relic);
    const relicLevel = relic.level || 15;
    const main = relicMainStat(slot, relic.main_affix_id, relicLevel);
    const subs = (relic.sub_affixes || []).map(sub => {
      const rolls = sub.count || sub.cnt || 1;
      const config = RELIC_SUBSTATS_CONFIG.find(item => item.id === sub.sub_affix_id);
      return `<span class="showcase-sub">${icon(config?.icon, getRelicSubAffixName(sub.sub_affix_id))}${formatRelicSubstatValue(sub.sub_affix_id, rolls, sub.step)}${showRolls ? `<small>×${rolls}</small>` : ''}</span>`;
    }).join('');
    return `<li class="showcase-relic">
      <span class="showcase-relic-art"><img src="${RELIC_SET_METADATA[setId]?.images?.[slot] || getRelicImage(setId, slot)}" onerror="this.src='./assets/logo.png'" alt="${slotName}"></span>
      <span class="showcase-relic-set">${getRelicSetInfo(setId).name}<small>+${relicLevel}</small></span>
      <span class="showcase-relic-main">${main ? `<span class="showcase-relic-stat">${icon(main.icon)}${main.label}</span><strong>${main.value}</strong>` : ''}</span>
      <span class="showcase-relic-subs">${subs}</span>
    </li>`;
  }).join('');

  const style = getShowcaseStyle();
  card.className = `showcase-card is-${style}`;
  card.style.setProperty('--entry-hl', showElementColor ? `var(--hl-${canonElem.toLowerCase()}, var(--hl-physical))` : 'var(--rule-strong)');
  document.querySelectorAll('#showcase-style-switch [data-card-style]').forEach(button => {
    const active = button.dataset.cardStyle === style;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  card.innerHTML = `
    <div class="showcase-art">
      <img class="showcase-splash-img" src="${getAvatarSplashSrc(aid)}" onerror="handleAvatarPortraitError(this, ${aid})" alt="${meta.name}">
    </div>
    <div class="showcase-ident">
      <div class="showcase-name">${meta.name}</div>
      <span class="entry-hl"></span>
      <div class="showcase-marks">${getElementIconHtml(meta.element, 22)}${getPathIconHtml(meta.path, 22)}<span>LV ${level}</span></div>
      <div class="showcase-eidolons">${[1, 2, 3, 4, 5, 6].map(e => `<span class="${rank >= e ? 'is-on' : ''}">E${e}</span>`).join('')}${AVATAR_METADATA[aid]?.hasExRank ? `<span class="is-ex ${isExRankUnlocked(aid) ? 'is-on' : ''}">EX</span>` : ''}</div>
    </div>
    <div class="showcase-lc">
      <img src="${getLightconeIconSrc(lcId)}" onerror="handleLcImgError(this, ${lcId})" alt="">
      <div>
        <div class="showcase-lc-name">${lcInfo.name}</div>
        <div class="showcase-lc-marks">S${lcRank} · LV ${lcLevel}</div>
      </div>
    </div>
    <div class="showcase-sets">
      ${activeSets.length
        ? activeSets.map(set => `<div><span>${set.name}</span><strong>${t('showcaseSetPieces', { count: set.count })}</strong></div>`).join('')
        : `<div class="is-none">${t('showcaseNoSets')}</div>`}
    </div>
    <div class="showcase-stats">
      ${stats.map(([name, label, value, used]) => `<div class="${used ? '' : 'is-zero'}"><span>${icon(name)}${label}</span><strong>${value}</strong></div>`).join('')}
    </div>
    <ul class="showcase-relics">${relicHtml}</ul>
  `;
}

// Auto-equip recommended 6-piece relics for avatar
async function autoEquipRecommendedRelics(avatarId, notify = true) {
  const aid = parseInt(avatarId, 10);
  const meta = getAvatarInfo(aid);
  setRecommendedRelicsLocal(aid);

  await pushOrCacheFreesr();
  loadEquipment();
  renderShowcaseCard(aid);
  if (state.selectedAvatarDetail?.avatar_id === aid) {
    renderModalRelicsTab(aid);
    renderModalOverviewTab(aid);
  }
  if (notify) {
    showToast(t('toastRelicsEquipped', { name: meta.name }), 'success');
  }
}

// Replaces one avatar's relics with its recommended 6-piece set in the local
// snapshot only. Bulk actions call this per avatar and push once at the end.
function setRecommendedRelicsLocal(avatarId) {
  setBuildRelicsLocal(avatarId, getOptimalBuildForAvatar(avatarId));
}

// Makes the relics of `build` for the given slots; the other pieces stay.
// build.cavern is one set ID, or one per slot for a 2+2 build. Sets and main
// stats are as asked; substats are rolled like the game's, so luck varies.
function setBuildRelicsLocal(avatarId, build, slots = [1, 2, 3, 4, 5, 6]) {
  if (!state.fullFreesrData) {
    state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
  }
  state.fullFreesrData.relics = state.fullFreesrData.relics || [];
  const aid = parseInt(avatarId, 10);
  const rec = build;

  state.fullFreesrData.relics = state.fullFreesrData.relics
    .filter(r => r.equip_avatar !== aid || !slots.includes(r.relic_id % 10));

  let nextUid = (state.fullFreesrData.relics.reduce((m, r) => Math.max(m, r.internal_uid || 0), 0)) + 1;

  for (const slot of slots) {
    const setId = slot <= 4 ? [rec.cavern].flat()[slot - 1] ?? [rec.cavern].flat()[0] : rec.planar;
    const relicId = 60000 + (setId * 10) + slot;

    let mainAffixId = 1;
    if (slot === 1 || slot === 2) {
      mainAffixId = 1;
    } else if (slot === 3) {
      mainAffixId = rec.body;
    } else if (slot === 4) {
      mainAffixId = rec.feet;
    } else if (slot === 5) {
      mainAffixId = rec.sphere;
    } else if (slot === 6) {
      mainAffixId = rec.rope;
    }

    state.fullFreesrData.relics.push({
      internal_uid: nextUid++,
      relic_id: relicId,
      relic_set_id: setId,
      level: 15,
      equip_avatar: aid,
      main_affix_id: mainAffixId,
      sub_affixes: farmSubstats(rec.substats, getConflictingSubstat(slot, mainAffixId))
    });
  }
}

// Copy Showcase Card build text to clipboard
function copyShowcaseText(avatarId) {
  const meta = getAvatarInfo(avatarId);
  const av = state.fullFreesrData?.avatars?.[avatarId];
  const rank = av?.data?.rank ?? state.selectedAvatarDetail?.rank ?? 6;
  const lc = (state.fullFreesrData?.lightcones || []).find(l => l.equip_avatar === avatarId);
  const lcInfo = lc ? getLightconeInfo(lc.item_id) : { name: "None", rarity: 0 };
  const text = `✦ Honkai: Star Rail Character Build ✦
${t('copyCardName')}: ${meta.name} (ID: ${avatarId})
${t('copyCardPath')}: ${meta.path} | ${t('copyCardElement')}: ${meta.element}
${t('copyCardLevel')}: 80 | ${t('copyCardEidolon')}: E${rank}
${t('copyCardLightCone')}: ${lcInfo.name} (Lv. ${lc?.level || 80} / S${lc?.rank || 1})
${t('copyCardGenerated')}`;

  navigator.clipboard.writeText(text).then(() => {
    showToast(t('toastShowcaseCopied'), 'success');
  }).catch(() => {
    showToast(t('toastClipboardCopyFailed'), 'warning');
  });
}

// html2canvas ignores object-fit, so pre-render the splash art the way the card
// shows it: cropped to fill (Planner) or whole (Poster). Without this the
// portrait gets stretched to fill its box in the exported PNG.
async function prepareExportSplashCover(clone) {
  const img = clone.querySelector('.showcase-splash-img');
  if (!img || img.tagName !== 'IMG') return;

  const src = img.currentSrc || img.src;
  if (!src) return;

  const box = img.getBoundingClientRect();
  const boxW = Math.round(box.width);
  const boxH = Math.round(box.height);
  if (boxW <= 0 || boxH <= 0) return;

  const image = await new Promise(resolve => {
    const loader = new Image();
    loader.crossOrigin = 'anonymous';
    loader.onload = () => resolve(loader);
    loader.onerror = () => resolve(null);
    loader.src = src;
  });
  if (!image || !image.naturalWidth || !image.naturalHeight) return;

  // Match the html2canvas scale so the cropped art stays sharp.
  const scaleFactor = 2;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(boxW * scaleFactor);
  canvas.height = Math.round(boxH * scaleFactor);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const whole = getComputedStyle(img).objectFit === 'contain';
  const ratios = [canvas.width / image.naturalWidth, canvas.height / image.naturalHeight];
  const fit = whole ? Math.min(...ratios) : Math.max(...ratios);
  const drawW = image.naturalWidth * fit;
  const drawH = image.naturalHeight * fit;
  const drawX = (canvas.width - drawW) / 2;
  const drawY = (canvas.height - drawH) * (whole ? 0.5 : 0.25); // matches object-position

  try {
    ctx.drawImage(image, drawX, drawY, drawW, drawH);
    // toDataURL throws when the source image is not CORS-clean; in that case
    // keep the plain <img> so the export still succeeds (just without the crop).
    const cropped = document.createElement('img');
    cropped.src = canvas.toDataURL('image/png');
    cropped.alt = img.alt || '';
    cropped.className = 'showcase-splash-img';
    cropped.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;object-fit:fill;display:block;';
    img.replaceWith(cropped);
  } catch (err) {
    console.warn('Splash cover pre-render skipped:', err);
  }
}

// The same for every other picture that fills or fits a box: enemies, faces, items.
async function bakePictures(clone) {
  await Promise.all([...clone.querySelectorAll('img:not(.showcase-splash-img)')].map(async (img) => {
    const { objectFit } = getComputedStyle(img);
    const { offsetWidth: width, offsetHeight: height } = img;
    if (!['cover', 'contain'].includes(objectFit) || !width || !height || !img.src) return;
    const image = await new Promise(resolve => {
      const loader = new Image();
      loader.crossOrigin = 'anonymous';
      loader.onload = () => resolve(loader);
      loader.onerror = () => resolve(null);
      loader.src = img.currentSrc || img.src;
    });
    if (!image?.naturalWidth) return;
    const ratios = [width / image.naturalWidth, height / image.naturalHeight];
    // A picture with the shape of its box needs nothing.
    if (Math.abs(ratios[0] / ratios[1] - 1) < 0.02) return;
    const fit = (objectFit === 'cover' ? Math.max(...ratios) : Math.min(...ratios)) * 2;
    const canvas = document.createElement('canvas');
    canvas.width = width * 2;
    canvas.height = height * 2;
    const [w, h] = [image.naturalWidth * fit, image.naturalHeight * fit];
    canvas.getContext('2d').drawImage(image, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    try {
      img.src = canvas.toDataURL('image/png');
    } catch (err) {
      console.warn('Picture kept as it is:', err);
    }
  }));
}

// Paints a detached element to a canvas at a fixed width, so a picture never
// depends on the window: capturing the live element made html2canvas clip the
// canvas when it was narrower than its content on screen.
async function paintElement(clone, { width, backgroundColor = null, allowTaint = false, prepare }) {
  const holder = document.createElement('div');
  holder.setAttribute('aria-hidden', 'true');
  holder.style.cssText = `position:fixed;top:0;left:0;width:${width}px;z-index:-1;pointer-events:none;background:transparent;`;
  clone.style.width = `${width}px`;
  clone.style.maxWidth = 'none';
  clone.style.margin = '0';
  holder.appendChild(clone);
  document.body.appendChild(holder);
  try {
    // A picture that waits to be scrolled to would never load here.
    clone.querySelectorAll('img[loading]').forEach(img => img.removeAttribute('loading'));
    await prepare?.(clone);
    await bakePictures(clone);

    // Give the cloned artwork a moment to load before painting the canvas.
    const images = Array.from(clone.querySelectorAll('img'));
    await Promise.race([
      Promise.all(images.map(img => img.complete ? Promise.resolve() :
        new Promise(resolve => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        }))),
      new Promise(resolve => setTimeout(resolve, 3000))
    ]);

    // Let web fonts settle too; fallback metrics can reflow the clone taller.
    try {
      await document.fonts?.ready;
    } catch (err) { /* font loading API unavailable */ }

    // Yield a moment so the cloned layout settles. setTimeout is used instead of
    // requestAnimationFrame so exporting still works when the tab is backgrounded.
    await new Promise(resolve => setTimeout(resolve, 120));

    const measureExportClone = (el) => {
      const rect = el.getBoundingClientRect();
      let height = rect.height;
      for (const child of el.children) {
        height = Math.max(height, child.getBoundingClientRect().bottom - rect.top);
      }
      return {
        width: Math.ceil(Math.max(rect.width, el.scrollWidth)),
        height: Math.ceil(Math.max(height, el.scrollHeight))
      };
    };

    // html2canvas paints a *cloned* document inside its own iframe. That iframe
    // can lay the card out taller than the on-screen clone (different media
    // query state / font metrics), which used to cut the bottom off the PNG
    // while the canvas still reported the on-screen size. So measure inside the
    // clone on every pass and re-render when the painted size differs.
    let exportSize = measureExportClone(clone);
    let canvas = null;
    for (let pass = 0; pass < 3; pass++) {
      let paintedSize = null;
      canvas = await html2canvas(clone, {
        useCORS: true,
        allowTaint,
        scale: 2,
        backgroundColor,
        width: exportSize.width,
        height: exportSize.height,
        windowWidth: Math.max(window.innerWidth, width + 200),
        windowHeight: Math.max(window.innerHeight, exportSize.height + 200),
        scrollX: 0,
        scrollY: 0,
        // Copying the rest of the page is most of the work and none of the picture.
        ignoreElements: (node) => node.parentElement === document.body && node !== holder,
        onclone: (doc, el) => {
          // Pin the root/body font sizes so the cloned iframe keeps the exact
          // metrics of the live page instead of reflowing from its own defaults.
          try {
            doc.documentElement.style.fontSize = getComputedStyle(document.documentElement).fontSize;
            doc.body.style.fontSize = getComputedStyle(document.body).fontSize;
          } catch (err) { /* ignore */ }
          paintedSize = measureExportClone(el);
        }
      });
      if (!paintedSize) break;
      if (Math.abs(paintedSize.width - exportSize.width) <= 1 &&
          Math.abs(paintedSize.height - exportSize.height) <= 1) break;
      exportSize = paintedSize;
    }
    return canvas;
  } finally {
    holder.remove();
  }
}

// Export Showcase Card as high-res PNG image using html2canvas
async function exportShowcaseImage(avatarId) {
  const meta = getAvatarInfo(avatarId);
  const showcaseEl = document.getElementById('showcase-card-container');
  if (!showcaseEl) return;

  showToast(t('toastCardExporting'), 'info');

  if (typeof html2canvas !== 'undefined') {
    try {
      const clone = showcaseEl.cloneNode(true);
      clone.classList.add('showcase-export-mode');
      // Transparent canvas: the card has rounded corners, so a solid background
      // would show up as dark wedges in the four corners. html2canvas ignores
      // object-fit, so the splash "cover" crop is baked in first.
      const canvas = await paintElement(clone, { width: 1200, allowTaint: true, prepare: prepareExportSplashCover });

      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      // Keep letters from every script (Thai, CJK, Cyrillic, ...) in the file name.
      const cleanName = (meta.name || 'Showcase')
        .normalize('NFC')
        .replace(/[^\p{L}\p{N}_-]+/gu, '_')
        .replace(/^_+|_+$/g, '') || 'Showcase';
      a.download = `${cleanName}_Build_${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast(t('toastCardDownloaded'), 'success');
      return;
    } catch (err) {
      console.warn('html2canvas failed, falling back to print view:', err);
    }
  }

  const win = window.open('', '_blank');
  if (!win) {
    showToast(t('toastPopupRequired'), 'warning');
    return;
  }

  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${meta.name} - Star Rail Build Showcase</title>
      <link rel="stylesheet" href="css/styles.css">
      <style>
        body {
          background: #0b0f19;
          color: #f8fafc;
          padding: 2rem;
          font-family: 'Inter', -apple-system, sans-serif;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .print-btn-bar {
          margin-bottom: 1.5rem;
          display: flex;
          gap: 1rem;
        }
        button {
          background: #38bdf8;
          color: #000;
          font-weight: 700;
          border: none;
          padding: 0.6rem 1.25rem;
          border-radius: 8px;
          cursor: pointer;
        }
      </style>
    </head>
    <body>
      <div class="print-btn-bar">
        <button onclick="window.print()">${t('printSavePdf')}</button>
        <button onclick="window.close()" style="background: #334155; color: #fff;">✕ ${t('printClose')}</button>
      </div>
      <div style="max-width: 960px; width: 100%;">
        ${showcaseEl.outerHTML}
      </div>
    </body>
    </html>
  `);
  win.document.close();
  showToast(t('showcaseExport') || 'เปิดหน้าต่างสำหรับบันทึกการ์ดเรียบร้อย', 'info');
}

// Server Lineup Persistence Manager (GaC Persistent vs FireflyGo data-in-game vs FreeSR)
async function saveLineupToServer(lineupData) {
  if (!lineupData || !modeSupports('lineup', state.serverMode)) return;

  // 1. GaC server handles lineups in persistent
  if (state.serverMode === 'gac') {
    if (state.persistentData) {
      state.persistentData.lineups = lineupData;
      savePersistentCache(state.persistentData);
    }
    if (state.isConnected) {
      await trackedPush(() => apiCall('/api/persistent', 'POST', { lineups: lineupData })).catch(() => {});
    }
  }

  // 2. FireflyGo / FreeSR servers handle lineups in freesr-data.json
  if (!state.fullFreesrData) {
    state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
  }
  state.fullFreesrData.lineups = { ...lineupData };
  if (!state.fullFreesrData.battle_config) {
    state.fullFreesrData.battle_config = {};
  }

  // Dynamically map all active slots in order - never truncate slots in Creative Mode!
  const slotKeys = Object.keys(lineupData).sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
  const fullArr = slotKeys.map(k => lineupData[k] || 0);
  state.fullFreesrData.battle_config.custom_battle_lineup = fullArr;
  state.fullFreesrData.custom_battle_lineup = fullArr;
  await saveFreesrCache(state.fullFreesrData);

  // 3. Firefly live state in data-in-game.json
  if (state.dataGameData || state.serverMode === 'firefly') {
    state.dataGameData = state.dataGameData || { ...DEFAULT_DATA_GAME };
    state.dataGameData.lineups = { ...lineupData };
    await saveDataGameCache(state.dataGameData);
    if (state.isConnected && !isRobinLikeMode()) {
      await apiCall('/api/data-in-game', 'POST', state.dataGameData).catch(() => {});
    }
  }

  // March7thHoney takes the team from a command (applyMarch7thTeam), not from the save.
  if (canPushFreesr() && !['gac', 'march7th'].includes(state.serverMode)) {
    await saveFreesrChangesToServer().catch(() => {});
  }
}

// ============================================================================
// Quick Action Functions
// ============================================================================

// 1. Quick Set Entire Lineup to E0S1 Standard
async function quickSetLineupE0S1() {
  try {
    state.statusData = state.statusData || {};
    const lineups = state.statusData.lineups || defaultLineup();
    const lineupIds = Object.values(lineups).filter(id => id && id > 0);
    if (lineupIds.length === 0) {
      showToast(t('slotEmpty') || 'ไม่มีตัวละครในทีม', 'warning');
      return;
    }

    for (const aid of lineupIds) {
      await setAvatarE0S1(aid);
    }
    showToast(t('toastTeamE0S1'), 'success');
  } catch (err) {
    showError(err);
  }
}

// 2. Quick Equip Recommended Relics for Entire Lineup
async function quickEquipLineupRelics() {
  try {
    state.statusData = state.statusData || {};
    const lineups = state.statusData.lineups || defaultLineup();
    const lineupIds = Object.values(lineups).filter(id => id && id > 0);
    if (lineupIds.length === 0) {
      showToast(t('slotEmpty') || 'ไม่มีตัวละครในทีม', 'warning');
      return;
    }

    for (const aid of lineupIds) {
      await autoEquipRecommendedRelics(aid, false);
    }
    showToast(t('toastTeamRecommendedRelics'), 'success');
  } catch (err) {
    showError(err);
  }
}

// 2. Quick Unlock All 70+ Avatars
async function quickUnlockAllAvatars() {
  try {
    if (!state.fullFreesrData) {
      state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
    }
    state.fullFreesrData.avatars = state.fullFreesrData.avatars || {};

    const allIds = Object.keys(AVATAR_METADATA).map(id => parseInt(id, 10));
    allIds.forEach(aid => {
      if (!state.fullFreesrData.avatars[aid]) {
        state.fullFreesrData.avatars[aid] = {
          owner_uid: 0,
          avatar_id: aid,
          level: 80,
          promotion: 6,
          techniques: techniqueBuffIds(aid),
          sp_max: 140,
          sp_value: 70, // 50% standard starting energy
          data: {
            rank: 6,
            skills: {},
            skills_by_anchor_type: {}
          }
        };
      } else {
        const av = state.fullFreesrData.avatars[aid];
        av.level = 80;
        av.promotion = 6;
        av.data = av.data || {};
        av.data.rank = 6;
      }
      maxAvatarSkills(state.fullFreesrData.avatars[aid].data, aid, avatarPath(aid), { keepExisting: true });
    });

    initAvatarsList();
    state.avatarsList.forEach(a => {
      a.level = 80;
      a.promotion = 6;
      a.rank = 6;
    });

    let pushed = true;
    if (canPushFreesr()) {
      if (state.serverMode === 'gac') {
        await apiCall('/api/avatar/max_all', 'POST', {}).catch(() => {});
        pushed = await trySaveFreesr();
      } else {
        await saveFreesrChangesToServer();
      }
    } else {
      await saveFreesrCache(state.fullFreesrData);
    }

    renderAvatarsGrid();
    if (el.statAvatars) el.statAvatars.textContent = Object.keys(state.fullFreesrData.avatars).length;
    if (pushed) showToast(t('toastUnlockedAll') || 'ปลดล็อกตัวละครครบทุกตัว (70+ ตัว E6) เรียบร้อยแล้ว', 'success');
  } catch (err) {
    showError(err);
  }
}

// 3. Quick Add All 5-Star Signature Light Cones
async function quickAddAll5StarLightcones() {
  try {
    if (!state.fullFreesrData) {
      state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
    }
    state.fullFreesrData.lightcones = state.fullFreesrData.lightcones || [];

    const existingLcIds = new Set(state.fullFreesrData.lightcones.map(lc => lc.item_id));
    let nextUniqueId = 1000;
    state.fullFreesrData.lightcones.forEach(lc => {
      if (lc.unique_id >= nextUniqueId) nextUniqueId = lc.unique_id + 1;
    });

    let addedCount = 0;
    for (const idStr in LIGHTCONE_METADATA) {
      const meta = LIGHTCONE_METADATA[idStr];
      const itemId = parseInt(idStr, 10);
      if (meta.rarity === 5 && !existingLcIds.has(itemId)) {
        state.fullFreesrData.lightcones.push({
          unique_id: nextUniqueId++,
          item_id: itemId,
          level: 80,
          promotion: 6,
          rank: 5,
          equip_avatar: 0
        });
        existingLcIds.add(itemId);
        addedCount++;
      }
    }

    await pushOrCacheFreesr();
    loadEquipment();
    showToast(t('toastAddedAllLcs') || `เพิ่มกรวยแสง 5 ดาวทั้งหมด (${addedCount} ชิ้น) เข้าคลังแล้ว`, 'success');
  } catch (err) {
    showError(err);
  }
}

// 4. Quick Teleport to Astral Express Parlor Car
async function quickTeleportAstralExpress() {
  const trainLoc = {
    plane_id: 20001,
    floor_id: 20001001,
    entry_id: 2000101,
    x: 0,
    y: 0,
    z: 0,
    rot_y: 0
  };
  try {
    if (state.fullFreesrData) {
      state.fullFreesrData.scene = {
        plane_id: trainLoc.plane_id,
        floor_id: trainLoc.floor_id,
        entry_id: trainLoc.entry_id
      };
      state.fullFreesrData.position = {
        x: trainLoc.x,
        y: trainLoc.y,
        z: trainLoc.z,
        rot_y: trainLoc.rot_y
      };
    }

    if (canPushFreesr()) {
      if (state.serverMode === 'gac') {
        await apiCall('/api/teleport', 'POST', trainLoc).catch(async () => {
          await apiCall('/api/persistent', 'POST', {
            scene: { plane_id: trainLoc.plane_id, floor_id: trainLoc.floor_id, entry_id: trainLoc.entry_id },
            position: { x: trainLoc.x, y: trainLoc.y, z: trainLoc.z, rot_y: trainLoc.rot_y }
          });
        });
      } else {
        await saveFreesrChangesToServer();
      }
    } else {
      await saveFreesrCache(state.fullFreesrData);
    }

    if (el.lblPlaneId) el.lblPlaneId.textContent = trainLoc.plane_id;
    if (el.lblFloorId) el.lblFloorId.textContent = trainLoc.floor_id;
    if (el.lblCoordinates) el.lblCoordinates.textContent = `X: ${trainLoc.x}, Y: ${trainLoc.y}, Z: ${trainLoc.z}`;
    showToast(t('toastTeleportedTrain') || 'วาร์ปกลับสู่ Astral Express Parlor Car เรียบร้อยแล้ว', 'success');
  } catch (err) {
    showError(err);
  }
}

// 5. Quick Clear Lineup Slots
async function quickClearLineup({ englishOnly = false } = {}) {
  try {
    state.statusData = state.statusData || {};
    let currentLineup = state.statusData.lineups || defaultLineup();
    if (Array.isArray(currentLineup)) {
      const mapped = {};
      currentLineup.forEach((id, idx) => { mapped[idx] = id; });
      currentLineup = mapped;
    }

    const cleared = {};
    Object.keys(currentLineup).forEach(k => {
      cleared[k] = 0;
    });
    if (!state.creativeMode) {
      cleared[0] = 0; cleared[1] = 0; cleared[2] = 0; cleared[3] = 0;
    }

    state.statusData.lineups = cleared;
    if (state.fullFreesrData) {
      state.fullFreesrData.lineups = cleared;
      if (state.fullFreesrData.battle_config) {
        state.fullFreesrData.battle_config.custom_battle_lineup = cleared;
      }
    }

    await saveLineupToServer(cleared);

    renderLineup(cleared);
    showToast(englishOnly ? 'Active lineup cleared.' : (t('toastLineupCleared') || 'ล้างตัวละครในทีมเรียบร้อยแล้ว'), 'info');
  } catch (err) {
    showToast(englishOnly ? `Could not clear the active lineup: ${err.message}` : err.message, 'error');
  }
}

// Every character to Lv.80, E6, S5 and max traces
async function maxAllAvatars({ englishOnly = false } = {}) {
  if (!confirm(englishOnly ? 'Set all characters to Level 80, E6, S5, and max Traces?' : t('confirmMaxAll'))) return;
  if (!state.fullFreesrData) state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
  const data = state.fullFreesrData;
  data.avatars = data.avatars || {};
  data.lightcones = data.lightcones || [];
  data.relics = data.relics || [];
  const geared = new Set(data.relics.map(r => r.equip_avatar));
  let nextUid = data.lightcones.reduce((max, lc) => Math.max(max, lc.internal_uid ?? 0, lc.unique_id ?? 0), 999) + 1;

  for (const aid of Object.keys(AVATAR_METADATA).map(Number)) {
    const av = data.avatars[aid] = data.avatars[aid]
      || { owner_uid: 0, avatar_id: aid, techniques: techniqueBuffIds(aid), sp_max: 140, sp_value: 70 };
    av.level = 80;
    av.promotion = 6;
    av.data = av.data || { skills: {}, skills_by_anchor_type: {} };
    av.data.rank = 6;
    maxAvatarSkills(av.data, aid, avatarPath(aid));

    // Chosen gear stays: a worn Light Cone only goes up to S5, and only empty
    // hands get the signature cone and the recommended relics.
    let lc = data.lightcones.find(l => l.equip_avatar === aid);
    if (!lc) {
      lc = { unique_id: nextUid, internal_uid: nextUid, item_id: SIGNATURE_LIGHTCONES[aid] || 21001, equip_avatar: aid };
      nextUid += 1;
      data.lightcones.push(lc);
    }
    Object.assign(lc, { level: 80, promotion: 6, rank: 5 });
    if (!geared.has(aid)) setRecommendedRelicsLocal(aid);
  }

  initAvatarsList();
  state.avatarsList.forEach(a => {
    a.level = 80;
    a.promotion = 6;
    a.rank = 6;
  });
  loadEquipment();
  renderAvatarsGrid();

  if (canPushFreesr()) {
    try {
      if (state.serverMode === 'gac') {
        // Unlocks what the server lacks; it does not touch Light Cones or relics.
        await apiCall('/api/avatar/max_all', 'POST', {}).catch(() => {});
      }
      await saveFreesrChangesToServer();
      showToast(englishOnly ? 'All characters updated.' : t('maxAllSuccess'), 'success');
      refreshStatus();
    } catch (err) {
      showToast(englishOnly ? `Updated locally, but could not reach the server: ${err.message}` : t('maxAllLocalOnly', { message: err.message }), 'warning');
    }
  } else {
    await saveFreesrCache(state.fullFreesrData);
    showToast(englishOnly ? 'All characters set to Level 80, E6 and S5 (offline mode).' : t('maxAllSuccess'), 'success');
  }
}

// Turns every saved character's technique on, so battles start with it.
async function enableAllTechniques() {
  const avatars = Object.entries(state.fullFreesrData?.avatars || {})
    .filter(([aid]) => techniqueBuffIds(aid).length);
  if (!avatars.length || !confirm(t('confirmAllTechniques', { count: avatars.length }))) return;
  for (const [aid, av] of avatars) av.techniques = techniquesFor(av, aid, true);
  if (canPushFreesr()) {
    try {
      await saveFreesrChangesToServer();
      showToast(t('toastAllTechniques'), 'success');
    } catch (err) {
      showToast(t('maxAllLocalOnly', { message: err.message }), 'warning');
    }
  } else {
    await saveFreesrCache(state.fullFreesrData);
    showToast(t('toastAllTechniques'), 'success');
  }
}

// Push the local FreeSR snapshot to FireflyGo (POST /sync).
async function pushFireflySync({ silent = false } = {}) {
  const payload = {
    username: '',
    password: ''
  };
  if (state.fullFreesrData) {
    payload.data = buildSyncPayload(withTeamBuffs(outgoingFreesr().freesr));
  }

  // Creative Mode *is* FireflyGo's theory_craft.mode, so the flag is always
  // taken from the app state instead of whatever the form last held.
  const extra = normalizeExtraData(state.fireflyExtraData) || normalizeExtraData(FIREFLY_EXTRA_FALLBACK);
  extra.theory_craft = { ...(extra.theory_craft || {}), mode: state.creativeMode === true };
  payload.extra_data = buildSyncExtraData(extra, { creativeMode: state.creativeMode === true });

  let result;
  try {
    result = await fireflyRequest(payload);
  } catch (err) {
    // A rejected push must not leave the header saying "connected".
    setFireflyConnected(false);
    throw err;
  }
  setFireflyConnected(true);

  state.fireflyExtraData = extra;
  persistFireflyExtra(extra);

  const warnings = Array.isArray(result?.warnings)
    ? result.warnings.filter(w => typeof w === 'string' && w.trim())
    : [];
  if (!silent) {
    if (warnings.length) showToast(warnings.join(' • '), 'warning');
    else showToast(t('fireflySyncSuccess'), 'success');
  }
  return result;
}

// Whether an edit should be pushed to the server. Push-only servers are always
// tried: the indicator can be stale (the page may have loaded before the server)
// and a failed push is reported by the transport layer anyway.
function canPushFreesr() {
  // With Auto-Sync off, edits wait in the browser for the Send now button.
  if (!state.autoSync) {
    setSyncStatus('local');
    return false;
  }
  return state.isConnected || modeSupports('pushOnly', state.serverMode);
}

function setSyncStatus(next, { error = '', retry = null } = {}) {
  syncStatus.state = next;
  syncStatus.error = error;
  syncStatus.retry = retry;
  if (next === 'saved') {
    syncStatus.at = new Date();
    try { localStorage.setItem(lastReceivedKey(), syncStatus.at.toISOString()); } catch {}
  }
  renderSyncStatus();
  // Entries the server has not received keep their pending mark in step.
  refreshPendingMarks();
}

// The stamp stays on the page at rest: it shows when this server last received
// a push (remembered per server mode in this browser), or that nothing was sent.
function lastReceivedKey() {
  return `gacy.lastReceived.${state.serverMode}`;
}

function readLastReceived() {
  try {
    const stored = localStorage.getItem(lastReceivedKey());
    const date = stored ? new Date(stored) : null;
    return date && !Number.isNaN(date.getTime()) ? date : null;
  } catch {
    return null;
  }
}

function formatStampTime(date) {
  const sameDay = date.toDateString() === new Date().toDateString();
  const options = sameDay
    ? { hour: '2-digit', minute: '2-digit' }
    : { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' };
  return new Intl.DateTimeFormat(getCurrentLanguage(), options).format(date);
}

function renderSyncStatus() {
  if (!el.syncStatus) return;
  const { error } = syncStatus;
  let current = syncStatus.state;
  let at = syncStatus.at;
  if (current === 'idle') {
    at = readLastReceived();
    current = at ? 'saved' : 'none';
  }
  el.syncStatus.hidden = false;
  el.syncStatus.dataset.state = current;
  const time = at ? formatStampTime(at) : '';
  const labels = {
    pending: t('syncStatusPending'),
    saved: t('syncStatusSaved', { time }),
    failed: t('syncStatusFailed'),
    local: t('syncStatusLocal'),
    none: t('syncStatusNone')
  };
  el.syncStatusText.textContent = labels[current] || '';
  el.syncStatus.title = current === 'failed' ? error : '';
  const waits = current === 'local' && !state.autoSync;
  el.btnSyncRetry.hidden = !waits && (current !== 'failed' || !syncStatus.retry);
  setI18nText(el.btnSyncRetry, waits ? 'syncSendNow' : 'syncRetry');
}

// Run one push and record its outcome. `retry` is what the Retry button runs;
// it defaults to the push itself.
async function trackedPush(push, retry = push) {
  setSyncStatus('pending');
  try {
    const result = await push();
    setSyncStatus('saved');
    failedPushes = 0;
    document.getElementById('auto-sync-notice').hidden = true;
    return result;
  } catch (err) {
    setSyncStatus('failed', { error: err.message, retry });
    throw err;
  }
}

// Every gear edit ends here, and character edits do the same. A push caches the data itself; with no server to
// push to, cache it alone so the edit survives a reload.
async function pushOrCacheFreesr() {
  if (canPushFreesr()) await saveFreesrChangesToServer();
  else await saveFreesrCache(state.fullFreesrData);
}

// The same for callers that carry on after a failed push: false means it failed.
async function tryPushOrCacheFreesr() {
  if (canPushFreesr()) return trySaveFreesr();
  await saveFreesrCache(state.fullFreesrData);
  return true;
}

// For callers that must not stop on a failed push but still need to know
// whether the server got it (so they never toast success for a lost change).
async function trySaveFreesr() {
  try {
    await saveFreesrChangesToServer();
    return true;
  } catch {
    return false;
  }
}

// Decide what a failed GaCy GO push tells the player. Runs once per failure,
// after the header chip has already switched to "Push failed".
let failedPushes = 0;
let keepsAutoSync = false; // the visitor answered the question below with "keep"

// Someone who only edits builds has no server to reach: say once that nothing is
// lost, then ask whether to stop trying instead of repeating it on every save.
function reportPushFailure(err) {
  err.reported = true;
  const server = MODE_LABELS[state.serverMode];
  if (!(err instanceof PsError)) {
    showToast(t('syncPushFailed', { server, message: err.message }), 'error');
    return;
  }
  failedPushes += 1;
  if (state.autoSync && failedPushes > 1) {
    document.getElementById('auto-sync-notice').hidden = keepsAutoSync;
  } else {
    showToast(t('syncNotReached', { server }), 'warning');
  }
}

function setAutoSync(on) {
  state.autoSync = on;
  localStorage.setItem('gac_srtool_auto_sync', on);
  if (el.settingAutoSync) el.settingAutoSync.checked = on;
  failedPushes = 0;
  document.getElementById('auto-sync-notice').hidden = true;
  showConnectNotice();
  if (!on) setSyncStatus('local');
  setConnectionStatus(state.isConnected);
}

const sendBuildsNow = () => saveFreesrChangesToServer().catch(() => {});

// Push local freesr changes to server and save to local browser cache
// A save that is fetched while another one is being sent is older than the edit:
// using it would undo the edit, and send the old values as if they were new.
let freesrSaves = 0;
let freesrSaving = 0;
/** Call before fetching the save; the result tells whether the answer is still the newest. */
function freesrFetch() {
  const started = freesrSaving ? -1 : freesrSaves;
  return () => started === freesrSaves;
}

async function saveFreesrChangesToServer() {
  if (!state.fullFreesrData) return;
  freesrSaves += 1;
  freesrSaving += 1;
  try {
    await sendFreesr();
  } finally {
    freesrSaving -= 1;
  }
}

async function sendFreesr() {
  state.fullFreesrData = withRealEnergy(repairTechniques(state.fullFreesrData), maxEnergyOf);
  await saveFreesrCache(state.fullFreesrData);
  const retry = sendBuildsNow;

  // FireflyGo only understands POST /sync; there is no freesr/persistent API.
  // Both push-only modes report a failed push here: most callers swallow the
  // rejection, which used to leave an unsaved change looking saved.
  if (state.serverMode === 'firefly') {
    try {
      await trackedPush(() => pushFireflySync(), retry);
      markBuildsReceived();
    } catch (err) {
      reportPushFailure(err);
      throw err;
    }
    return;
  }

  // RobinSR only understands POST /srtools with { data } and no custom headers.
  if (state.serverMode === 'robin') {
    try {
      await trackedPush(() => pushRobinSync({ silent: true }), retry);
      markBuildsReceived();
    } catch (err) {
      reportPushFailure(err);
      throw err;
    }
    return;
  }

  // March7thHoney: POST /sr-tools with the account login and the snapshot.
  if (state.serverMode === 'march7th') {
    try {
      await trackedPush(() => pushMarch7thSync({ silent: true }), retry);
      markBuildsReceived();
    } catch (err) {
      reportPushFailure(err);
      throw err;
    }
    return;
  }

  // GaCy GO: try /api/freesr first, then the srtools-compatible endpoint.
  if (fixItemNumbers(state.fullFreesrData)) await saveFreesrCache(state.fullFreesrData);
  const payloadDirect = withTeamBuffs(state.fullFreesrData);
  const payloadWrapped = { data: payloadDirect };
  try {
    await trackedPush(async () => {
      try {
        await apiCall('/api/freesr', 'POST', payloadDirect);
      } catch {
        await apiCall('/srtools', 'POST', payloadWrapped);
      }
    }, retry);
    state.isConnected = true;
    markBuildsReceived();
  } catch (err) {
    reportPushFailure(err);
    throw err;
  }
}

// Equipment Sub-tab & Filter Helpers (Matching srtools neonteam)
const ROMAN_RANKS = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' };
const RELIC_SLOT_NAMES = {
  1: "slotHeadShort",
  2: "slotHandsShort",
  3: "slotBodyShort",
  4: "slotFeetShort",
  5: "slotSphereShort",
  6: "slotRopeShort"
};

// Load Equipment (Lightcones & Relics)
async function loadEquipment() {
  try {
    let lcs = [];
    let relics = [];

    if (state.fullFreesrData) {
      lcs = state.fullFreesrData.lightcones || [];
      relics = state.fullFreesrData.relics || [];
    } else if (state.isConnected && !isRobinLikeMode()) {
      // RobinSR and March7thHoney have no read endpoint; they fall through to the browser cache.
      const res = await apiCall('/api/freesr').catch(async () => {
        return await apiCall('/srtools');
      }).catch(() => null);
      if (res && res.data) {
        state.fullFreesrData = res.data;
        resetReceivedBuilds();
        await saveFreesrCache(res.data);
        lcs = res.data.lightcones || [];
        relics = res.data.relics || [];
      }
    } else {
      let cached = await idbGet('gac_srtool_freesr_cache');
      if (!cached) {
        const raw = localStorage.getItem('gac_srtool_freesr_cache');
        if (raw) {
          try { cached = JSON.parse(raw); } catch (e) {}
        }
      }
      if (cached) {
        state.fullFreesrData = cached;
        lcs = cached.lightcones || [];
        relics = cached.relics || [];
      }
    }

    if (el.badgeTotalLc) el.badgeTotalLc.textContent = lcs.length;
    if (el.badgeTotalRelics) el.badgeTotalRelics.textContent = relics.length;

    renderEquipment();
  } catch (err) {
    console.warn('Equipment loading error:', err);
  }
}

// Render active equipment subtab
function renderEquipment() {
  if (state.eqActiveSubtab === 'relic') {
    renderRelicsGrid();
  } else {
    renderLightconesGrid();
  }
}

// Render Light Cones Grid
// Who wears an item, by portrait and name; or that it is in the inventory.
function equipWearerHtml(avatarId) {
  if (!avatarId) return `<span class="eq-item-wearer is-free">${t('filterInInventory')}</span>`;
  const name = getAvatarInfo(avatarId).name;
  return `<span class="eq-item-wearer">
      <img src="${getAvatarIconSrc(avatarId)}" onerror="handleAvatarImgError(this, ${avatarId})" alt="">
      <span>${name}</span>
    </span>`;
}

function renderLightconesGrid() {
  if (!el.lightconesGrid) return;
  const lcs = state.fullFreesrData?.lightcones || [];
  const search = el.eqSearch?.value.trim().toLowerCase() || '';
  const rarity = el.eqFilterRarity?.value || 'all';
  const equipped = el.eqFilterEquipped?.value || 'all';
  const pathFilter = el.eqFilterExtra?.value || 'all';

  const filtered = lcs.filter(lc => {
    const meta = getLightconeInfo(lc.item_id);
    const matchesSearch = !search || meta.name.toLowerCase().includes(search) || String(lc.item_id).includes(search);
    const matchesRarity = rarity === 'all' || String(meta.rarity) === rarity;
    const matchesEquipped = equipped === 'all' || 
      (equipped === 'equipped' && lc.equip_avatar) || 
      (equipped === 'unequipped' && !lc.equip_avatar);
    const matchesPath = pathFilter === 'all' || normalizePath(meta.path) === normalizePath(pathFilter);
    return matchesSearch && matchesRarity && matchesEquipped && matchesPath;
  });

  el.lightconesGrid.innerHTML = '';
  if (filtered.length === 0) {
    el.lightconesGrid.innerHTML = `<div style="color: var(--text-muted); text-align: center; padding: 2.5rem; grid-column: 1/-1;">${t('noLcData')}</div>`;
    return;
  }

  filtered.forEach(lc => {
    const meta = getLightconeInfo(lc.item_id);
    const roman = ROMAN_RANKS[lc.rank] || `S${lc.rank || 1}`;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `eq-tile-card eq-item rarity-${meta.rarity || 4}`;
    card.setAttribute('data-uid', lc.internal_uid);
    card.title = `${meta.name} (${meta.rarity}★ ${meta.path || ''})`;

    const primaryImg = getLightconeIconSrc(lc.item_id);

    card.innerHTML = `
      <span class="eq-item-art">
        <img class="eq-tile-img" src="${primaryImg}" onerror="handleLcImgError(this, ${lc.item_id})" alt="">
      </span>
      <span class="eq-item-body">
        <span class="eq-item-name">${meta.name}</span>
        <span class="eq-item-stats"><span class="eq-item-rarity" data-rarity="${meta.rarity || 4}"><svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M6 .8l1.6 3.3 3.6.5-2.6 2.5.6 3.6L6 9l-3.2 1.7.6-3.6L.8 4.6l3.6-.5z" fill="currentColor"/></svg>${meta.rarity || 4}</span> LV ${lc.level || 80} · S${lc.rank || 1}</span>
        ${equipWearerHtml(lc.equip_avatar)}
      </span>
    `;

    card.addEventListener('click', () => {
      document.querySelectorAll('#lightcones-grid .eq-tile-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      showLcInspector(lc);
    });

    el.lightconesGrid.appendChild(card);
  });
}

// Render Relics Grid
function renderRelicsGrid() {
  if (!el.relicsGrid) return;
  const relics = state.fullFreesrData?.relics || [];
  const search = el.eqSearch?.value.trim().toLowerCase() || '';
  const rarity = el.eqFilterRarity?.value || 'all';
  const equipped = el.eqFilterEquipped?.value || 'all';
  const slotFilter = el.eqFilterExtra?.value || 'all';

  const filtered = relics.filter(r => {
    const slotNum = (r.relic_id % 10) || 1;
    const setId = Math.floor((r.relic_id % 10000) / 10);
    const rInfo = getRelicSetInfo(setId);
    const matchesSearch = !search || rInfo.name.toLowerCase().includes(search) || String(r.relic_id).includes(search);
    const matchesRarity = rarity === 'all' || (rarity === '5');
    const matchesEquipped = equipped === 'all' || 
      (equipped === 'equipped' && r.equip_avatar) || 
      (equipped === 'unequipped' && !r.equip_avatar);
    const matchesSlot = slotFilter === 'all' || String(slotNum) === slotFilter;
    return matchesSearch && matchesRarity && matchesEquipped && matchesSlot;
  });

  el.relicsGrid.innerHTML = '';
  if (filtered.length === 0) {
    el.relicsGrid.innerHTML = `<div style="color: var(--text-muted); text-align: center; padding: 2.5rem; grid-column: 1/-1;">${t('noRelicData')}</div>`;
    return;
  }

  filtered.forEach(r => {
    const slotNum = (r.relic_id % 10) || 1;
    const setId = Math.floor((r.relic_id % 10000) / 10);
    const rInfo = getRelicSetInfo(setId);
    const slotName = RELIC_SLOT_NAMES[slotNum] ? t(RELIC_SLOT_NAMES[slotNum]) : `${t('slot')} ${slotNum}`;

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'eq-tile-card eq-item eq-item--relic rarity-5';
    card.setAttribute('data-uid', r.internal_uid);
    card.title = `${rInfo.name} (${slotName})`;
    const mainStat = getRelicMainAffixName(slotNum, r.main_affix_id);

    const primaryImg = getRelicImage(setId, slotNum);
    const fallbackImg = './assets/logo.png';

    card.innerHTML = `
      <span class="eq-item-art">
        <img class="eq-tile-img" src="${primaryImg}" onerror="if(this.src!=='${fallbackImg}')this.src='${fallbackImg}';else this.src='./assets/logo.png';" alt="">
        <span class="eq-item-slot">${slotName}</span>
      </span>
      <span class="eq-item-body">
        <span class="eq-item-name">${rInfo.name}</span>
        <span class="eq-item-main">${mainStat}</span>
        <span class="eq-item-stats">+${r.level || 15}</span>
        ${equipWearerHtml(r.equip_avatar)}
      </span>
    `;

    card.addEventListener('click', () => {
      document.querySelectorAll('#relics-grid .eq-tile-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      showRelicInspector(r);
    });

    el.relicsGrid.appendChild(card);
  });
}

// Show Light Cone Details Inspector
function showLcInspector(lc) {
  if (!el.eqInspectorCard) return;
  const lcInfo = getLightconeInfo(lc.item_id);
  const lcMeta = LIGHTCONE_METADATA[lc.item_id] || {};
  const roman = ROMAN_RANKS[lc.rank] || `S${lc.rank || 1}`;

  let avatarOpts = `<option value="0">${t('unassigned')}</option>`;
  const sortedAvatars = [...state.avatarsList].sort((a, b) => b.avatar_id - a.avatar_id);
  sortedAvatars.forEach(av => {
    const info = getAvatarInfo(av.avatar_id);
    const sel = (lc.equip_avatar === av.avatar_id) ? 'selected' : '';
    avatarOpts += `<option value="${av.avatar_id}" ${sel}>${info.name} (ID: ${av.avatar_id})</option>`;
  });

  const hp = lcMeta.hp || (lcMeta.rarity === 5 ? 1164 : (lcMeta.rarity === 4 ? 953 : 846));
  const atk = lcMeta.atk || (lcMeta.rarity === 5 ? 582 : (lcMeta.rarity === 4 ? 423 : 317));
  const def = lcMeta.def || (lcMeta.rarity === 5 ? 529 : (lcMeta.rarity === 4 ? 396 : 264));

  const primaryThumb = getLightconeArtSrc(lc.item_id);

  el.eqInspectorCard.style.display = 'flex';
  el.eqInspectorCard.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
      <div class="eq-inspector-hero">
        <img class="eq-inspector-thumb" src="${primaryThumb}" onerror="handleLcImgError(this, ${lc.item_id})" alt="${lcInfo.name}">
        <div class="eq-inspector-info">
          <div class="eq-inspector-title">${lcInfo.name}</div>
          <div class="eq-inspector-stars eq-item-rarity" data-rarity="${lcInfo.rarity || 5}"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 .8l1.6 3.3 3.6.5-2.6 2.5.6 3.6L6 9l-3.2 1.7.6-3.6L.8 4.6l3.6-.5z" fill="currentColor"/></svg>${lcInfo.rarity || 5}</div>
          <div style="font-size: 0.8rem; color: var(--accent-cyan); font-weight: 700; margin-top: 0.25rem;">
            ${getPathIconHtml(lcInfo.path, 16)} ${lcInfo.path || 'All'} • Lv. ${lc.level || 80}/80
          </div>
          <div style="font-size: 0.75rem; color: var(--accent-gold); font-weight: 800; margin-top: 0.2rem;">
            Superimposition ${roman}
          </div>
        </div>
      </div>
      <button type="button" class="btn btn-sm btn-secondary eq-inspector-close" id="btn-close-eq-inspector" aria-label="${t('itemCatalogClose')}" title="${t('itemCatalogClose')}"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
    </div>

    <!-- Stats Box -->
    <div class="eq-inspector-stats">
      <div class="eq-inspector-stat-row">
        <span style="color: var(--text-muted);">${getStatIconHtml('IconMaxHP', 18, '')} HP</span>
        <strong style="color: #fff; font-family: var(--font-label);">+${hp}</strong>
      </div>
      <div class="eq-inspector-stat-row">
        <span style="color: var(--text-muted);">${getStatIconHtml('IconAttack', 18, '')} ATK</span>
        <strong style="color: #fff; font-family: var(--font-label);">+${atk}</strong>
      </div>
      <div class="eq-inspector-stat-row">
        <span style="color: var(--text-muted);">${getStatIconHtml('IconDefence', 18, '')} DEF</span>
        <strong style="color: #fff; font-family: var(--font-label);">+${def}</strong>
      </div>
    </div>

    <!-- Passive Skill -->
    <div class="eq-inspector-ability">
      <div style="font-weight: 800; color: var(--accent-cyan); margin-bottom: 0.25rem;">${lcMeta.skill_name || t('eqSkillFallbackTitle')}</div>
      <div>${lcMeta.passive ? getLightconePassiveDesc(lc.item_id, lc.rank || 1) : (lcMeta.desc || t('eqSkillFallbackDesc'))}</div>
    </div>

    <!-- Wearer Form & Actions -->
    <div style="display: flex; flex-direction: column; gap: 0.5rem; margin-top: 0.25rem;">
      <label class="form-label" style="margin-bottom: 0.2rem; font-size: 0.8rem;">${t('eqEquippedByLabel')}</label>
      <select id="sel-inspector-wearer" class="form-select">
        ${avatarOpts}
      </select>

      <div style="display: flex; gap: 0.5rem; margin-top: 0.4rem;">
        <button type="button" class="btn btn-primary" id="btn-inspector-save-wearer" style="flex: 1;">${t('eqSaveWearer')}</button>
        <button type="button" class="btn btn-danger" id="btn-inspector-delete" title="${t('eqDeleteTitle')}">${t('eqDelete')}</button>
      </div>
    </div>
  `;

  document.getElementById('btn-close-eq-inspector')?.addEventListener('click', () => {
    el.eqInspectorCard.style.display = 'none';
    document.querySelectorAll('.eq-tile-card.active').forEach(c => c.classList.remove('active'));
  });

  document.getElementById('btn-inspector-save-wearer')?.addEventListener('click', async () => {
    const newAvatarId = parseInt(document.getElementById('sel-inspector-wearer').value, 10);
    if (newAvatarId !== 0 && state.fullFreesrData?.lightcones) {
      state.fullFreesrData.lightcones.forEach(otherLc => {
        if (otherLc.equip_avatar === newAvatarId && otherLc !== lc) {
          otherLc.equip_avatar = 0;
        }
      });
    }
    lc.equip_avatar = newAvatarId;
    await pushOrCacheFreesr();
    showToast(t('toastInventoryLightConeUpdated', { lightcone: lcInfo.name }), 'success');
    renderEquipment();
    showLcInspector(lc);
  });

  document.getElementById('btn-inspector-delete')?.addEventListener('click', async () => {
    if (!confirm(t('confirmDeleteLightCone', { name: lcInfo.name }))) return;
    if (state.fullFreesrData?.lightcones) {
      removeItem(state.fullFreesrData.lightcones, lc);
      await pushOrCacheFreesr();
      el.eqInspectorCard.style.display = 'none';
      showToast(t('toastItemDeleted'), 'info');
      renderEquipment();
    }
  });
}

// Show Relic Details Inspector
function showRelicInspector(relic) {
  if (!el.eqInspectorCard) return;
  const slotNum = (relic.relic_id % 10) || 1;
  const setId = Math.floor((relic.relic_id % 10000) / 10);
  const rInfo = getRelicSetInfo(setId);
  const slotName = RELIC_SLOT_NAMES[slotNum] ? t(RELIC_SLOT_NAMES[slotNum]) : t('eqSlotN', { n: slotNum });

  let avatarOpts = `<option value="0">${t('unassigned')}</option>`;
  const sortedAvatars = [...state.avatarsList].sort((a, b) => b.avatar_id - a.avatar_id);
  sortedAvatars.forEach(av => {
    const info = getAvatarInfo(av.avatar_id);
    const sel = (relic.equip_avatar === av.avatar_id) ? 'selected' : '';
    avatarOpts += `<option value="${av.avatar_id}" ${sel}>${info.name} (ID: ${av.avatar_id})</option>`;
  });

  const mainAffixName = getRelicMainAffixName(slotNum, relic.main_affix_id);

  el.eqInspectorCard.style.display = 'flex';
  el.eqInspectorCard.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
      <div class="eq-inspector-hero">
        <img class="eq-inspector-thumb" src="${getRelicImage(setId, slotNum)}" onerror="this.src='./assets/logo.png'" alt="${rInfo.name}">
        <div class="eq-inspector-info">
          <div class="eq-inspector-title">${rInfo.name}</div>
          <div class="eq-inspector-stars eq-item-rarity" data-rarity="5"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 .8l1.6 3.3 3.6.5-2.6 2.5.6 3.6L6 9l-3.2 1.7.6-3.6L.8 4.6l3.6-.5z" fill="currentColor"/></svg>5</div>
          <div style="font-size: 0.8rem; color: var(--accent-cyan); font-weight: 700; margin-top: 0.25rem;">
            ${slotName} • +${relic.level || 15}
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.2rem;">
            ID: ${relic.relic_id || setId}
          </div>
        </div>
      </div>
      <button type="button" class="btn btn-sm btn-secondary eq-inspector-close" id="btn-close-eq-inspector" aria-label="${t('itemCatalogClose')}" title="${t('itemCatalogClose')}"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
    </div>

    <!-- Real Stats Box -->
    <div class="eq-inspector-stats">
      <div class="eq-inspector-stat-row" style="border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.35rem; margin-bottom: 0.35rem;">
        <span style="color: var(--text-highlight); font-weight: 700;">${t('eqMainStatLabel')}</span>
        <strong style="color: var(--accent-cyan); font-family: var(--font-label);">${mainAffixName}</strong>
      </div>
      <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700; margin-bottom: 0.25rem;">
        ${t('eqSubstatsLabel')}
      </div>
      ${(relic.sub_affixes && relic.sub_affixes.length > 0) ? relic.sub_affixes.map(s => {
        const sName = getRelicSubAffixName(s.sub_affix_id);
        const rolls = s.count || s.cnt || 1;
        const val = formatRelicSubstatValue(s.sub_affix_id, rolls, s.step);
        return `
          <div class="eq-inspector-stat-row">
            <span>• ${sName}</span>
            <strong style="color: var(--accent-gold); font-family: var(--font-label);">
              +${val} <span style="font-size: 0.65rem; background: rgba(234,179,8,0.2); color: #fbbf24; border-radius: 3px; padding: 1px 4px; font-weight: 800;">+${rolls}</span>
            </strong>
          </div>
        `;
      }).join('') : `<div style="color: var(--text-muted); font-size: 0.75rem;">${t('eqNoSubstats')}</div>`}
    </div>

    <!-- Edit Substats Action Button -->
    <button type="button" class="btn btn-warning" id="btn-inspector-edit-subs" style="margin-top: 0.35rem; font-weight: 800; font-size: 0.825rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
      ${t('eqEditSubstats')}
    </button>

    <!-- Set Description -->
    <div class="eq-inspector-ability" style="margin-top: 0.4rem;">
      <div style="font-weight: 800; color: var(--accent-cyan); margin-bottom: 0.25rem;">${t('eqSetBonusTitle', { name: rInfo.name })}</div>
      <div>2-Piece: ${rInfo.desc2 || t('eqSet2Fallback')}<br>4-Piece: ${rInfo.desc4 || t('eqSet4Fallback')}</div>
    </div>

    <!-- Wearer Form & Actions -->
    <div style="display: flex; flex-direction: column; gap: 0.5rem; margin-top: 0.25rem;">
      <label class="form-label" style="margin-bottom: 0.2rem; font-size: 0.8rem;">${t('eqEquippedByLabel')}</label>
      <select id="sel-inspector-wearer" class="form-select">
        ${avatarOpts}
      </select>

      <div style="display: flex; gap: 0.5rem; margin-top: 0.4rem;">
        <button type="button" class="btn btn-primary" id="btn-inspector-save-wearer" style="flex: 1;">${t('eqSaveWearer')}</button>
        <button type="button" class="btn btn-danger" id="btn-inspector-delete" title="${t('eqDeleteTitle')}">${t('eqDelete')}</button>
      </div>
    </div>
  `;

  document.getElementById('btn-inspector-edit-subs')?.addEventListener('click', () => {
    openSlotPickerForRelic(relic);
  });

  document.getElementById('btn-close-eq-inspector')?.addEventListener('click', () => {
    el.eqInspectorCard.style.display = 'none';
    document.querySelectorAll('.eq-tile-card.active').forEach(c => c.classList.remove('active'));
  });

  document.getElementById('btn-inspector-save-wearer')?.addEventListener('click', async () => {
    const newAvatarId = parseInt(document.getElementById('sel-inspector-wearer').value, 10);
    if (newAvatarId !== 0 && state.fullFreesrData?.relics) {
      state.fullFreesrData.relics.forEach(otherR => {
        const otherSlot = (otherR.relic_id % 10) || 1;
        if (otherR.equip_avatar === newAvatarId && otherSlot === slotNum && otherR !== relic) {
          otherR.equip_avatar = 0;
        }
      });
    }
    relic.equip_avatar = newAvatarId;
    await pushOrCacheFreesr();
    showToast(t('toastRelicEquipped', { name: rInfo.name }), 'success');
    renderEquipment();
    showRelicInspector(relic);
  });

  document.getElementById('btn-inspector-delete')?.addEventListener('click', async () => {
    if (!confirm(t('confirmDeleteRelic', { name: rInfo.name }))) return;
    if (state.fullFreesrData?.relics) {
      removeItem(state.fullFreesrData.relics, relic);
      await pushOrCacheFreesr();
      el.eqInspectorCard.style.display = 'none';
      showToast(t('toastItemDeleted'), 'info');
      renderEquipment();
    }
  });
}

// Open Add Light Cone Modal
function openAddLcModal() {
  if (!el.modalAddLc) return;

  // Reset filters
  const searchInput = document.getElementById('add-lc-search');
  if (searchInput) searchInput.value = '';
  const filterPath = document.getElementById('add-lc-filter-path');
  if (filterPath) filterPath.value = 'all';
  const filterRarity = document.getElementById('add-lc-filter-rarity');
  if (filterRarity) filterRarity.value = 'all';

  // Equip target starts empty ("keep in inventory")
  resetAvatarAssignForForm('lc');

  if (el.addLcLevel) el.addLcLevel.value = 80;
  if (el.addLcPromotion) el.addLcPromotion.value = 6;
  if (el.addLcRank) el.addLcRank.value = 5;

  // Newest limited 5-star light cone (ids 23xxx), so a new version needs no edit here.
  const defaultId = Math.max(23001, ...Object.keys(LIGHTCONE_METADATA).map(Number).filter((id) => id >= 23000 && id < 24000));
  updateAddLcPreview(defaultId);
  renderAddLcVisualGrid();

  el.modalAddLc.classList.add('active');
}

// Update Add LC Selected Preview Banner
function updateAddLcPreview(lcId) {
  const id = parseInt(lcId, 10);
  const info = getLightconeInfo(id);
  const meta = LIGHTCONE_METADATA[id] || { path: 'Unknown', rarity: 5 };

  const hiddenId = document.getElementById('add-lc-selected-id');
  if (hiddenId) hiddenId.value = id;

  const legacySelect = document.getElementById('add-lc-select');
  if (legacySelect) legacySelect.value = id;

  const previewThumb = document.getElementById('add-lc-preview-thumb');
  if (previewThumb) {
    previewThumb.src = getLightconeArtSrc(id);
    previewThumb.onerror = function() { handleLcImgError(this, id); };
  }

  const previewName = document.getElementById('add-lc-preview-name');
  if (previewName) {
    previewName.textContent = info.name || `Light Cone ${id}`;
  }

  const previewMeta = document.getElementById('add-lc-preview-meta');
  if (previewMeta) {
    previewMeta.innerHTML = `
      <span style="color: var(--accent-gold); font-weight: 800;">${'★'.repeat(info.rarity || 5)}</span>
      <span style="color: var(--accent-cyan); display: inline-flex; align-items: center; gap: 0.25rem;">
        ${getPathIconHtml(meta.path, 13)} ${info.path}
      </span>
      <span style="font-family: monospace; opacity: 0.8;">ID: ${id}</span>
    `;
  }
}

// Render Add LC Visual Grid with Live Search & Filtering
function renderAddLcVisualGrid() {
  const grid = document.getElementById('add-lc-visual-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const search = (document.getElementById('add-lc-search')?.value || '').trim().toLowerCase();
  const pathFilter = document.getElementById('add-lc-filter-path')?.value || 'all';
  const rarityFilter = document.getElementById('add-lc-filter-rarity')?.value || 'all';

  const selectedIdInput = document.getElementById('add-lc-selected-id');
  const selectedId = parseInt(selectedIdInput?.value || '23001', 10);

  const allIds = Object.keys(LIGHTCONE_METADATA)
    .map(id => parseInt(id, 10))
    .sort((a, b) => {
      const metaA = LIGHTCONE_METADATA[a];
      const metaB = LIGHTCONE_METADATA[b];
      if (metaB.rarity !== metaA.rarity) return metaB.rarity - metaA.rarity;
      return b - a;
    });

  const filtered = allIds.filter(id => {
    const meta = LIGHTCONE_METADATA[id];
    const info = getLightconeInfo(id);

    // Path filter
    if (pathFilter !== 'all' && meta.path !== pathFilter) return false;

    // Rarity filter
    if (rarityFilter !== 'all' && String(meta.rarity) !== String(rarityFilter)) return false;

    // Search filter
    if (search) {
      const matchName = (info.name || '').toLowerCase().includes(search);
      const matchId = String(id).includes(search);
      const matchPath = (info.path || '').toLowerCase().includes(search);
      if (!matchName && !matchId && !matchPath) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 2rem;">${t('lcNoResults')}</div>`;
    return;
  }

  filtered.forEach(id => {
    const meta = LIGHTCONE_METADATA[id];
    const info = getLightconeInfo(id);
    const isSelected = id === selectedId;

    const card = document.createElement('div');
    card.className = `add-lc-card rarity-${info.rarity || 5} ${isSelected ? 'selected' : ''}`;
    card.dataset.lcId = id;

    card.innerHTML = `
      <img class="add-lc-card-thumb" src="${getLightconeArtSrc(id)}" onerror="handleLcImgError(this, ${id})" alt="${info.name}" loading="lazy">
      <div class="add-lc-card-body">
        <div class="add-lc-card-name" title="${info.name}">${info.name}</div>
        <div class="add-lc-card-stars">${'★'.repeat(info.rarity || 5)}</div>
        <div class="add-lc-card-sub">
          <span class="add-lc-card-path">${getPathIconHtml(meta.path, 13)} ${info.path}</span>
          <span class="add-lc-card-id">#${id}</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => {
      grid.querySelectorAll('.add-lc-card.selected').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      updateAddLcPreview(id);
    });

    grid.appendChild(card);
  });
}

function renderAddRelicSetGrid() {
  const grid = document.getElementById('add-relic-set-grid');
  const query = document.getElementById('add-relic-search')?.value.trim().toLowerCase() || '';
  // The ID of one piece (61011) names its set (101) too.
  const pieceSet = /^\d{5}$/.test(query) ? Math.floor((Number(query) % 10000) / 10) : 0;
  if (!grid) return;
  grid.replaceChildren();
  for (const option of el.addRelicSet.options) {
    const id = Number(option.value);
    const info = getRelicSetInfo(id);
    if (query && id !== pieceSet && !`${info.name} ${id}`.toLowerCase().includes(query)) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'add-relic-set-card' + (el.addRelicSet.value === option.value ? ' selected' : '');
    button.disabled = option.disabled;
    button.setAttribute('aria-pressed', String(el.addRelicSet.value === option.value));
    button.title = option.disabled ? 'Requires matching server relic and main affix data' : info.name;
    const image = document.createElement('img');
    image.src = getRelicImage(id, id >= 300 ? 5 : 1);
    image.alt = '';
    image.onerror = () => { image.onerror = null; image.src = './assets/logo.png'; };
    const label = document.createElement('span');
    label.textContent = info.name;
    const tag = document.createElement('small');
    tag.textContent = option.disabled ? 'Requires server data' : `#${id}`;
    button.append(image, label, tag);
    button.addEventListener('click', () => {
      el.addRelicSet.value = option.value;
      syncAddRelicSlot();
      renderAddRelicSetGrid();
    });
    grid.appendChild(button);
  }
}

function syncAddRelicSlot() {
  const isPlanar = Number(el.addRelicSet.value) >= 300;
  for (const option of el.addRelicSlot.options) {
    option.disabled = isPlanar ? Number(option.value) < 5 : Number(option.value) >= 5;
  }
  if (el.addRelicSlot.selectedOptions[0]?.disabled) el.addRelicSlot.value = isPlanar ? '5' : '1';
  updateRelicMainAffixes(el.addRelicSlot.value);
}

// Open Add Relic Modal
async function openAddRelicModal() {
  await relicCaptureReady;
  if (!el.modalAddRelic) return;
  el.addRelicSet.innerHTML = '';
  const setIds = Object.keys(RELIC_SET_METADATA).sort((a, b) => parseInt(b, 10) - parseInt(a, 10));
  setIds.forEach(setId => {
    const meta = getRelicSetInfo(setId);
    const opt = document.createElement('option');
    opt.value = setId;
    opt.disabled = !canCreateRelicSet(setId);
    opt.textContent = `${meta.name} (Set ID: ${setId})${opt.disabled ? ' — requires server data' : ''}`;
    el.addRelicSet.appendChild(opt);
  });

  // Equip target starts empty ("keep in inventory")
  resetAvatarAssignForForm('relic');

  const firstAvailable = Array.from(el.addRelicSet.options).find(option => !option.disabled);
  if (firstAvailable) el.addRelicSet.value = firstAvailable.value;
  el.addRelicSlot.value = "1";
  el.addRelicLevel.value = 15;
  const search = document.getElementById('add-relic-search');
  if (search) search.value = '';
  syncAddRelicSlot();
  renderAddRelicSetGrid();

  el.modalAddRelic.classList.add('active');
}

function updateRelicMainAffixes(slot) {
  if (!el.addRelicMainAffix) return;
  el.addRelicMainAffix.innerHTML = '';

  const affixesBySlot = {
    "1": [{ id: 1, name: "HP (Flat)" }],
    "2": [{ id: 1, name: "ATK (Flat)" }],
    "3": [
      { id: 1, name: "HP%" }, { id: 2, name: "ATK%" }, { id: 3, name: "DEF%" },
      { id: 4, name: "CRIT Rate%" }, { id: 5, name: "CRIT DMG%" },
      { id: 6, name: "Outgoing Healing Boost%" }, { id: 7, name: "Effect Hit Rate%" }
    ],
    "4": [
      { id: 1, name: "HP%" }, { id: 2, name: "ATK%" }, { id: 3, name: "DEF%" },
      { id: 4, name: "SPD" }
    ],
    "5": [
      { id: 1, name: "HP%" }, { id: 2, name: "ATK%" }, { id: 3, name: "DEF%" },
      { id: 4, name: "Physical DMG Boost%" }, { id: 5, name: "Fire DMG Boost%" },
      { id: 6, name: "Ice DMG Boost%" }, { id: 7, name: "Lightning DMG Boost%" },
      { id: 8, name: "Wind DMG Boost%" }, { id: 9, name: "Quantum DMG Boost%" },
      { id: 10, name: "Imaginary DMG Boost%" }
    ],
    "6": [
      { id: 1, name: "Break Effect%" }, { id: 2, name: "Energy Regeneration Rate%" },
      { id: 3, name: "HP%" }, { id: 4, name: "ATK%" }, { id: 5, name: "DEF%" }
    ]
  };

  const list = affixesBySlot[slot] || [{ id: 1, name: "Main Stat" }];
  list.forEach(a => {
    const opt = document.createElement('option');
    opt.value = a.id;
    opt.textContent = a.name;
    el.addRelicMainAffix.appendChild(opt);
  });
}

async function handleAddLcSubmit(e) {
  e.preventDefault();
  const selectedIdInput = document.getElementById('add-lc-selected-id');
  const itemId = parseInt(selectedIdInput?.value || el.addLcSelect?.value || '23001', 10);
  const level = parseInt(el.addLcLevel?.value || '80', 10) || 80;
  const promotion = parseInt(el.addLcPromotion?.value || '6', 10) || 6;
  const rank = parseInt(el.addLcRank?.value || '5', 10) || 5;
  const equipAvatar = parseInt(el.addLcAvatar?.value || '0', 10) || 0;

  if (!state.fullFreesrData) {
    state.fullFreesrData = { lightcones: [], relics: [], avatars: {} };
  }
  if (!state.fullFreesrData.lightcones) {
    state.fullFreesrData.lightcones = [];
  }

  if (equipAvatar !== 0) {
    state.fullFreesrData.lightcones.forEach(lc => {
      if (lc.equip_avatar === equipAvatar) lc.equip_avatar = 0;
    });
  }

  let maxUniqueId = 1000;
  state.fullFreesrData.lightcones.forEach(l => {
    if ((l.unique_id || 0) >= maxUniqueId) maxUniqueId = (l.unique_id || 0) + 1;
  });
  const maxInternalUid = state.fullFreesrData.lightcones.reduce((m, lc) => Math.max(m, lc.internal_uid || 0), 0);
  const newLc = {
    unique_id: maxUniqueId,
    internal_uid: maxInternalUid + 1,
    item_id: itemId,
    level,
    promotion,
    rank,
    equip_avatar: equipAvatar
  };

  state.fullFreesrData.lightcones.unshift(newLc);
  await pushOrCacheFreesr();
  loadEquipment();
  el.modalAddLc.classList.remove('active');
  showToast(t('toastLcAdded') || 'เพิ่มกรวยแสงลง FreeSR เรียบร้อยแล้ว', 'success');
}

async function handleAddRelicSubmit(e) {
  e.preventDefault();
  const setId = parseInt(el.addRelicSet.value, 10);
  const slot = parseInt(el.addRelicSlot.value, 10) || 1;
  const level = parseInt(el.addRelicLevel.value, 10) || 15;
  const mainAffixId = parseInt(el.addRelicMainAffix.value, 10) || 1;
  const equipAvatar = parseInt(el.addRelicAvatar.value, 10) || 0;

  if (!canCreateRelicSet(setId) || !isCapturedMainAffixValid(setId, slot, mainAffixId)) {
    showToast('Relic main affix data is unavailable for this set.', 'warning');
    return;
  }
  const relicId = 60000 + (setId * 10) + slot;

  if (!state.fullFreesrData) {
    state.fullFreesrData = { lightcones: [], relics: [], avatars: {} };
  }
  if (!state.fullFreesrData.relics) {
    state.fullFreesrData.relics = [];
  }

  const maxUid = state.fullFreesrData.relics.reduce((m, r) => Math.max(m, r.internal_uid || 0), 0);
  const newRelic = {
    level,
    relic_id: relicId,
    main_affix_id: mainAffixId,
    // Exclude the main property's sub-affix from the same slot group.
    sub_affixes: RELIC_SUBSTATS_CONFIG.filter(stat => stat.id !== getConflictingSubstat(slot, mainAffixId))
      .slice(0, 4).map(stat => ({ sub_affix_id: stat.id, cnt: 1, count: 1, step: 0 })),
    internal_uid: maxUid + 1,
    equip_avatar: equipAvatar
  };

  if (!areCapturedSubAffixesValid(setId, slot, mainAffixId, newRelic.sub_affixes)) {
    showToast('Relic sub-affix data is invalid for this set.', 'warning');
    return;
  }
  if (equipAvatar !== 0) {
    state.fullFreesrData.relics.forEach(r => {
      if (r.equip_avatar === equipAvatar && (r.relic_id % 10 === slot)) {
        r.equip_avatar = 0;
      }
    });
  }

  state.fullFreesrData.relics.unshift(newRelic);
  await pushOrCacheFreesr();
  loadEquipment();
  el.modalAddRelic.classList.remove('active');
  showToast(t('toastRelicAdded'), 'success');
}

function setAhaHelpStatus(stateName, message, vars) {
  const status = document.getElementById('aha-help-status');
  const text = document.getElementById('aha-help-status-text');
  if (status) status.dataset.state = stateName;
  if (text) text.textContent = t(message, vars);
}

/** One card to choose: { value, title, detail, type }. */
function makeAhaOption({ value, title, detail, type }, selected = false) {
  const button = monsterElement('button', `aha-help-option${selected ? ' is-selected' : ''}`);
  button.type = 'button';
  button.dataset.value = value;
  button.dataset.kind = type;
  button.setAttribute('aria-pressed', String(selected));
  const mark = monsterElement('span', 'aha-help-option-check');
  mark.setAttribute('aria-hidden', 'true');
  button.append(monsterElement('span', 'aha-help-option-title', title), monsterElement('span', 'aha-help-option-detail', detail), mark);
  return button;
}

// Set while the server has the two modes: { saved, draft, voracityLevels, helpLevels }.
let voracityEditor = null;

function renderVoracity() {
  const root = document.getElementById('voracity-settings');
  root.hidden = !voracityEditor;
  document.getElementById('aha-help-options').hidden = Boolean(voracityEditor);
  setI18nText(document.getElementById('aha-help-title'), voracityEditor ? 'voracityTitle' : 'ahaHelpTitle');
  setI18nText(document.getElementById('aha-help-description'), voracityEditor ? 'voracityDescription' : 'ahaHelpDescription');
  root.replaceChildren();
  if (!voracityEditor) return;
  const { saved, draft, voracityLevels, helpLevels } = voracityEditor;
  const group = (title, field, choices, disabled = false) => {
    const box = monsterElement('div', 'aha-help-options');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', title);
    for (const choice of choices) {
      const button = makeAhaOption(choice, choice.value === draft[field]);
      button.disabled = disabled;
      button.addEventListener('click', () => {
        draft[field] = choice.value;
        renderVoracity();
        root.querySelector(`[data-field="${field}"] .is-selected`)?.focus();
      });
      box.append(button);
    }
    box.dataset.field = field;
    return box;
  };
  root.append(group(t('voracityMode'), 'mode', [
    { value: 'game', title: t('voracityGame'), detail: t('voracityGameDetail'), type: 'mode' },
    { value: 'custom', title: t('voracityCustom'), detail: t('voracityCustomDetail'), type: 'mode' }
  ]));
  if (draft.mode === 'custom') {
    root.append(monsterElement('h4', 'voracity-heading', t('voracityLevel')), group(t('voracityLevel'), 'voracity', [
      { value: 0, title: t('voracityNone'), detail: t('voracityNoneDetail'), type: 'off' },
      ...voracityLevels.map(({ Level }) => ({ value: Level, title: `LV ${Level}`, detail: '', type: 'level' }))
    ]));
    // Aha only helps against the Corrosion.
    const off = draft.voracity === 0;
    root.append(monsterElement('h4', 'voracity-heading', t('ahaHelpTitle')), group(t('ahaHelpTitle'), 'help', [
      { value: 0, title: t('ahaHelpOffTitle'), detail: t('ahaHelpOffDescription'), type: 'off' },
      ...helpLevels.map(({ BuffLevel }) => ({ value: BuffLevel, title: `LV ${BuffLevel}`, detail: '', type: 'level' }))
    ], off));
    if (off) root.append(monsterElement('p', 'card-subtitle', t('voracityHelpNeeds')));
  }
  const same = sameVoracity(saved, draft);
  document.getElementById('btn-save-aha-help').disabled = same;
  if (!draft.mode) setAhaHelpStatus('unsaved', 'voracityChoose');
  else setAhaHelpStatus(same ? 'saved' : 'unsaved', same ? 'ahaHelpStatusSaved' : 'ahaHelpStatusUnsaved');
}

async function saveVoracity() {
  const button = document.getElementById('btn-save-aha-help');
  const editor = voracityEditor;
  const sent = { ...editor.draft };
  button.disabled = true;
  try {
    await apiCall('/api/aha-help', 'POST', voracityRequest(sent));
    editor.saved = sent;
    showToast(t('voracitySaved'), 'success');
    if (editor === voracityEditor) renderVoracity();
  } catch (err) {
    button.disabled = false;
    setAhaHelpStatus('error', 'ahaHelpStatusSaveError', { error: err.message });
    showError(err);
  }
}

async function loadAhaHelpSettings() {
  const select = document.getElementById('aha-help-level');
  const save = document.getElementById('btn-save-aha-help');
  if (!select || !save) return;
  const options = document.getElementById('aha-help-options');
  const canRenderOptions = typeof options?.replaceChildren === 'function';
  const setStatus = setAhaHelpStatus;
  const renderOptions = (levels, legacyEnabled) => {
    if (!canRenderOptions) return;
    const choices = [
      {
        value: '',
        title: t('ahaHelpLegacyTitle'),
        detail: t('ahaHelpLegacyDescription', { status: t(legacyEnabled ? 'enabled' : 'disabled') }),
        type: 'legacy'
      },
      {
        value: '0',
        title: t('ahaHelpOffTitle'),
        detail: t('ahaHelpOffDescription'),
        type: 'off'
      },
      ...levels.map(row => ({
        value: String(row.BuffLevel),
        title: `LV ${row.BuffLevel}`,
        detail: t('ahaHelpProgress', { percent: Math.round(Number(row.ProgressPercent) * 100) }),
        type: 'level'
      }))
    ];
    options.replaceChildren();
    for (const choice of choices) {
      options.append(makeAhaOption(choice));
    }
    const syncSelection = () => {
      for (const button of options.querySelectorAll('.aha-help-option')) {
        const selected = button.dataset.value === select.value;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      }
    };
    options.setAttribute('aria-label', t('ahaHelpTitle'));
    syncSelection();
    options.onclick = event => {
      const button = event.target.closest('.aha-help-option');
      if (!button || select.disabled) return;
      select.value = button.dataset.value;
      syncSelection();
      if (select.value === select.dataset.savedValue) setStatus('saved', 'ahaHelpStatusSaved');
      else setStatus('unsaved', 'ahaHelpStatusUnsaved');
    };
  };
  select.disabled = true;
  save.disabled = true;
  if (canRenderOptions) options.replaceChildren();
  voracityEditor = null;
  renderVoracity();
  if (state.serverMode !== 'gac' || !state.isConnected) {
    select.replaceChildren(new Option(t('ahaHelpConnect'), ''));
    setStatus('unavailable', 'ahaHelpConnect');
    return;
  }
  select.replaceChildren(new Option(t('ahaHelpLoading'), ''));
  setStatus('loading', 'ahaHelpLoading');
  try {
    const result = await apiCall('/api/aha-help');
    if (!Array.isArray(result.levels) || result.levels.length === 0) throw new Error(t('ahaHelpNoLevels'));
    const voracity = readVoracity(result);
    if (voracity) {
      voracityEditor = { saved: voracity, draft: { ...voracity }, voracityLevels: result.voracity_levels || [], helpLevels: result.levels };
      renderVoracity();
      return;
    }
    const legacyLabel = t('ahaHelpLegacyTitle');
    select.replaceChildren(new Option(legacyLabel, ''), new Option(t('ahaHelpOffTitle'), '0'));
    for (const row of result.levels) select.add(new Option(`LV ${row.BuffLevel}`, String(row.BuffLevel)));
    select.value = result.level == null ? '' : String(result.level);
    select.dataset.savedValue = select.value;
    select.disabled = false;
    save.disabled = false;
    renderOptions(result.levels, result.legacy_enabled === true);
    setStatus('saved', 'ahaHelpStatusSaved');
  } catch (err) {
    select.replaceChildren(new Option(t('ahaHelpLoadError', { error: err.message }), ''));
    setStatus('error', 'ahaHelpLoadError', { error: err.message });
    console.warn('Aha help loading error:', err);
  }
}

function setMonsterSettingsStatus(key, status = 'info', vars) {
  const node = document.getElementById('monster-settings-status');
  if (!node) return;
  node.dataset.state = status;
  state.monsterSettings.statusKey = key;
  state.monsterSettings.statusVars = vars;
  state.monsterSettings.statusState = status;
  node.textContent = t(key, vars);
}

function monsterElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function monsterLocalizedText(names) {
  if (!names || typeof names !== 'object') return '';
  const current = String(getCurrentLanguage() || 'en');
  const locale = current.startsWith('zh') ? 'zh' : ['en', 'ja', 'ko'].includes(current) ? current : 'en';
  return String(names[current] || names[locale] || names.en || names.zh || names.ja || names.ko || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// The endgame rooms bundled with the web, in the shape the Monster Setting
// page uses. Empty (no `version`) when the file cannot be read; tried again on
// the next visit.
let webChallengeCatalog = null;
async function ensureWebChallengeCatalog() {
  if (webChallengeCatalog) return webChallengeCatalog;
  let source = state.fireflyEndgame.catalog || state.endgameSync.local?.catalog;
  if (!source?.monsters) {
    try {
      const res = await fetch(`${FIREFLY_ENDGAME_CATALOG_URL}?v=${assetVersion('firefly-endgame.json')}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      source = await res.json();
    } catch (error) {
      console.warn('Bundled endgame rooms unavailable:', error);
      return challengeCatalogFromEndgame(null);
    }
  }
  webChallengeCatalog = { ...challengeCatalogFromEndgame(source), version: source.version || '-', schedule: source.schedule || {} };
  return webChallengeCatalog;
}

function monsterName(monsterId, catalog = state.monsterSettings.catalog) {
  const metadata = catalog?.monsters?.[String(monsterId)];
  return monsterLocalizedText(metadata?.names)
    || `Monster ${monsterId}`;
}

function makeMonsterIdentity(monsterId, variant = '', catalog = state.monsterSettings.catalog) {
  const metadata = catalog?.monsters?.[String(monsterId)];
  const item = monsterElement('span', `monster-settings-monster${variant ? ` ${variant}` : ''}`);
  const portrait = monsterElement('span', 'monster-settings-monster-portrait', '');
  const iconUrl = metadata?.icon_url;
  if (iconUrl) {
    const image = document.createElement('img');
    image.src = localImage(iconUrl);
    image.alt = '';
    image.loading = 'lazy';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('error', () => image.remove(), { once: true });
    portrait.append(image);
  }
  const copy = monsterElement('span', 'monster-settings-monster-copy');
  copy.append(monsterElement('strong', '', monsterName(monsterId, catalog)));
  copy.append(monsterElement('code', '', String(monsterId)));
  item.append(portrait, copy);
  return item;
}

const monsterModeLabels = () => [
  ['moc', t('monsterModeMoc')], ['pf', t('monsterModePf')], ['as', t('monsterModeAs')], ['aa', t('monsterModeAa')], ['story', t('stageStory')]
];

const openMonsterPicker = (catalog, currentId) => pickMonster({
  catalog, currentId, t,
  nameOf: entry => monsterLocalizedText(entry.names) || `Monster ${entry.ids[0]}`
});

// The stage_id of a hand-built battle: a button that opens the list of rooms.
// `onPick` gets the number, 0 for the default.
function makeStageChoice(catalog, stageId, defaultLabel, onPick) {
  const wrapper = monsterElement('div', 'stage-choice');
  const roomName = (stage) => monsterLocalizedText(stage.names) || `#${stage.stageId}`;
  const show = (id) => {
    const stage = id > 0 && listStages(catalog).find((entry) => entry.stageId === id);
    const button = monsterElement('button', 'monster-choice-button');
    button.type = 'button';
    button.append(monsterElement('span', '', stage ? `${roomName(stage)} · ${id}` : (id > 0 ? String(id) : defaultLabel)),
      monsterElement('span', 'monster-choice-change', t(id > 0 ? 'monsterPickerChange' : 'monsterPickerOpen')));
    button.addEventListener('click', async () => {
      const picked = await pickStage({
        catalog, currentId: id, t, defaultLabel, modes: monsterModeLabels(), nameOf: roomName,
        monsterName: (monsterId) => monsterName(monsterId, catalog)
      });
      if (picked === null) return;
      onPick(picked);
      show(picked);
      wrapper.querySelector('button').focus();
    });
    wrapper.replaceChildren(button);
    if (stage?.mode === 'story') wrapper.append(monsterElement('p', 'stage-choice-warning', t('stageStoryNote')));
    if (bringsOwnMonsters(stage)) wrapper.append(monsterElement('p', 'stage-choice-warning', t('stageOwnMonsters')));
    if (id > 0 && !stage && !isOdysseyStage(id)) wrapper.append(monsterElement('p', 'stage-choice-warning', t('stagePickerUnknown')));
  };
  show(Number(stageId) || 0);
  return wrapper;
}

// The monster of one Custom Enemy row: its picture opens the picker, and the
// other IDs of the same monster are one select away. `fieldData` marks the
// select so each editor's own input listener stores the choice.
function makeMonsterChoice(monsterId, catalog, pickData, fieldData, disabled = false) {
  const wrapper = monsterElement('div', 'monster-choice');
  const button = monsterElement('button', 'monster-choice-button');
  button.type = 'button';
  button.disabled = disabled;
  Object.assign(button.dataset, pickData);
  const id = Number(monsterId);
  if (id > 0) button.append(makeMonsterIdentity(id, 'compact', catalog));
  else button.append(monsterElement('span', 'monster-choice-empty', t('monsterPickerTitle')));
  button.append(monsterElement('span', 'monster-choice-change', t(id > 0 ? 'monsterPickerChange' : 'monsterPickerOpen')));
  wrapper.append(button);

  const nameKey = catalog?.monsters?.[String(id)]?.names?.en;
  const versions = nameKey ? (catalog.monster_ids || []).filter(other => catalog.monsters[String(other)]?.names?.en === nameKey) : [];
  if (versions.length > 1) {
    const usage = monsterUsage(catalog);
    const labels = Object.fromEntries(monsterModeLabels());
    const field = monsterElement('label', 'monster-custom-field');
    field.append(monsterElement('span', '', t('monsterPickerVersion')));
    const select = monsterElement('select', 'form-select');
    select.disabled = disabled;
    Object.assign(select.dataset, fieldData);
    for (const version of [...versions].sort((a, b) => a - b)) {
      const seen = usage.get(Number(version))?.[0];
      const place = seen ? [labels[seen.mode], monsterLocalizedText(seen.group.names)].filter(Boolean).join(' · ') : '';
      const option = monsterElement('option', '', place ? `${version} · ${place}` : String(version));
      option.value = String(version);
      select.append(option);
    }
    select.value = String(id);
    select.addEventListener('input', () => button.firstChild.replaceWith(makeMonsterIdentity(select.value, 'compact', catalog)));
    field.append(select);
    wrapper.append(field);
  }
  if (id > 0 && hangsGame(catalog, id)) wrapper.append(monsterElement('p', 'stage-choice-warning', t('monsterHangs')));
  else if (id === 4034020) wrapper.append(monsterElement('p', 'stage-choice-warning', t('monsterNoAttack')));
  return wrapper;
}

function appendMonsterIdentity(container, monsterId, variant = '') {
  container.append(makeMonsterIdentity(monsterId, variant));
}

function monsterStagePreviewNames(stage) {
  return (stage?.monster_ids || []).map((id) => monsterName(id)).filter(Boolean);
}

function renderAARoundSelection(groups) {
  const editor = state.monsterSettings;
  const section = monsterElement('section', 'monster-aa-round-control');
  const header = monsterElement('div', 'monster-aa-round-header');
  const copy = monsterElement('div', 'monster-aa-round-copy');
  copy.append(monsterElement('h3', '', t('monsterAaRoundTitle')));
  copy.append(monsterElement('p', '', t('monsterAaRoundDescription')));
  header.append(copy);

  const selection = editor.aaRoundSelection;
  if (editor.aaRoundSelectionError) {
    const status = monsterElement('div', 'monster-aa-round-status is-error', t(editor.aaRoundSelectionErrorKey || 'monsterAaRoundLoadError', { error: editor.aaRoundSelectionError }));
    status.setAttribute('role', 'status');
    header.append(status);
  } else if (editor.aaRoundSelectionBusy) {
    const status = monsterElement('div', 'monster-aa-round-status', t('monsterAaRoundUpdating'));
    status.setAttribute('role', 'status');
    header.append(status);
  } else if (!editor.aaRoundSelectionLoaded && state.isConnected && state.serverMode === 'gac') {
    header.append(monsterElement('div', 'monster-aa-round-status', t('monsterAaRoundLoading')));
  } else if (!state.isConnected || state.serverMode !== 'gac') {
    header.append(monsterElement('div', 'monster-aa-round-status', t('monsterAaRoundConnect')));
  } else if (selection) {
    const selectedGroup = groups.find(group => Number(group.id) === Number(selection.peak_group_id));
    const selectedName = monsterLocalizedText(selectedGroup?.names) || t('monsterSettingsGroupOption', { id: selection.peak_group_id, count: selectedGroup?.stages?.length || 0 });
    const status = monsterElement('div', 'monster-aa-round-status is-pending', t('monsterAaRoundPending', { round: selectedName, id: selection.peak_group_id }));
    status.setAttribute('role', 'status');
    header.append(status);
  } else {
    header.append(monsterElement('div', 'monster-aa-round-status', t('monsterAaRoundDefault')));
  }

  const picker = monsterElement('div', 'monster-aa-round-picker-wrap');
  const label = monsterElement('label', 'monster-aa-round-picker-label', t('monsterAaRoundSelectLabel'));
  label.htmlFor = 'monster-aa-round-picker';
  const select = monsterElement('select', 'form-select monster-aa-round-picker');
  select.id = 'monster-aa-round-picker';
  select.dataset.aaRoundPicker = 'true';
  select.setAttribute('aria-label', t('monsterAaRoundSelectLabel'));
  select.disabled = editor.aaRoundSelectionBusy || !state.isConnected || state.serverMode !== 'gac';
  const defaultOption = document.createElement('option');
  defaultOption.value = '';
  defaultOption.textContent = t('monsterAaRoundDefaultOption');
  select.append(defaultOption);
  for (const group of groups) {
    const option = document.createElement('option');
    option.value = String(group.id);
    const roundName = monsterLocalizedText(group.names) || t('monsterSettingsGroupOption', { id: group.id, count: group.stages.length });
    option.textContent = `${roundName} · ${t('monsterAaRoundGroupId', { id: group.id })}`;
    select.append(option);
  }
  select.value = selection ? String(selection.peak_group_id) : '';
  picker.append(label, select);
  section.append(header, picker);
  return section;
}

// ---- Opening a season in game -------------------------------------------
// The game picks its MoC, PF and AS seasons by the server's date, so choosing
// one here means setting that date. It then runs on like a normal clock.
let gameClock = null; // { offset, locked } once the server has answered

async function gameClockCommand(argument) {
  const result = await apiCall('/api/command', 'POST', { command: `/faketime ${argument}` });
  if (result?.success === false || !Number.isFinite(result?.unix_seconds)) throw new Error(result?.output || 'faketime');
  gameClock = { offset: result.unix_seconds * 1000 - Date.now(), locked: Boolean(result.window_end_ms) };
}

async function loadGameClock() {
  gameClock = null;
  // Servers without the command simply do not get the buttons.
  await gameClockCommand('status').catch(() => {});
}

function seasonSummary(schedule, time) {
  const open = openSeasons(schedule, time);
  const names = state.monsterSettings.catalog?.modes || {};
  const labels = { moc: 'monsterModeMoc', pf: 'monsterModePf', as: 'monsterModeAs' };
  const list = monsterElement('dl', 'season-clock-list');
  for (const mode of SCHEDULED_MODES) {
    const seasons = open[mode].map(id => `${monsterLocalizedText(names[mode]?.find(group => Number(group.id) === id)?.names) || ''} #${id}`.trim());
    list.append(monsterElement('dt', '', t(labels[mode])), monsterElement('dd', seasons.length ? '' : 'is-closed', seasons.join(', ') || t('seasonClockNone')));
  }
  return list;
}

function renderSeasonClock(mode, group) {
  const section = monsterElement('section', 'season-clock');
  if (!gameClock) {
    section.append(monsterElement('p', 'season-clock-note', t(state.isConnected ? 'seasonClockUnsupported' : 'seasonClockConnect')));
    return section;
  }
  const schedule = webChallengeCatalog?.schedule;
  const now = Date.now() + gameClock.offset;
  const target = timeForSeason(schedule, mode, group.id);
  const day = (time) => new Date(time).toLocaleDateString(getCurrentLanguage(), { dateStyle: 'medium', timeZone: 'Asia/Shanghai' });
  const column = (title, time) => {
    const box = monsterElement('div', '');
    box.append(monsterElement('h4', '', title), seasonSummary(schedule, time));
    return box;
  };
  const columns = monsterElement('div', 'season-clock-columns');
  columns.append(column(t('seasonClockNow', { date: day(now) }), now));
  if (target !== null) columns.append(column(t('seasonClockAfter', { date: day(target) }), target));

  const button = (key, className, argument) => {
    const node = monsterElement('button', `btn ${className}`, t(key));
    node.type = 'button';
    node.dataset.gameClock = argument;
    return node;
  };
  const actions = monsterElement('div', 'season-clock-actions');
  if (target !== null) actions.append(button('seasonClockOpen', 'btn-primary', new Date(target).toISOString().replace(/\.\d+Z$/, 'Z')));
  actions.append(button('seasonClockReal', 'btn-secondary', 'off'));
  section.append(columns);
  if (gameClock.locked) section.append(monsterElement('p', 'season-clock-note is-warning', t('seasonClockLocked')));
  if (target === null) section.append(monsterElement('p', 'season-clock-note', t('seasonClockNoDates')));
  section.append(actions);
  return section;
}

async function setGameClock(argument, button) {
  button.disabled = true;
  try {
    await gameClockCommand(argument);
    showToast(t('seasonClockDone'), 'success');
  } catch (error) {
    showToast(t('toastErrorMessage', { message: error.message }), 'error');
  }
  renderMonsterSettings();
}

function renderMonsterChallengeMode(mode) {
  const root = document.getElementById('monster-settings-view');
  const catalog = state.monsterSettings.catalog;
  const groups = catalog?.modes?.[mode] || [];
  root.replaceChildren();
  if (!groups.length) {
    root.append(monsterElement('div', 'monster-settings-empty', t(catalog ? 'monsterSettingsNoStages' : 'monsterSettingsReadOnly')));
    return;
  }

  const preferredGroupId = mode === 'aa'
    ? (state.monsterSettings.aaRoundSelection?.peak_group_id ?? groups[0].id)
    : state.monsterSettings.groupId;
  const selectedGroup = groups.find(group => String(group.id) === String(preferredGroupId)) || groups[0];
  state.monsterSettings.groupId = String(selectedGroup.id);
  const selectedStage = selectedGroup.stages.find(stage => String(stage.id) === String(state.monsterSettings.stageId)) || selectedGroup.stages[0];
  state.monsterSettings.stageId = String(selectedStage.id);

  if (mode === 'aa') {
    root.append(renderAARoundSelection(groups));
  } else {
    const groupPicker = monsterElement('section', 'monster-settings-picker-section');
    groupPicker.append(monsterElement('h3', 'monster-settings-picker-title', t('monsterSettingsGroup')));
    const groupGrid = monsterElement('div', 'monster-settings-group-grid');
    for (const group of groups) {
      const button = monsterElement('button', `monster-settings-group-card${group.id === selectedGroup.id ? ' active' : ''}`);
      button.type = 'button';
      button.dataset.monsterGroup = String(group.id);
      button.setAttribute('aria-pressed', String(group.id === selectedGroup.id));
      const copy = monsterElement('span', 'monster-settings-group-copy');
      copy.append(monsterElement('strong', 'monster-settings-group-name', monsterLocalizedText(group.names) || t('monsterSettingsGroupOption', { id: group.id, count: group.stages.length })));
      copy.append(monsterElement('span', 'monster-settings-group-meta', t('monsterSettingsGroupOption', { id: group.id, count: group.stages.length })));
      button.append(copy);
      const bossStage = group.stages.find(stage => stage.is_boss);
      const bossId = bossStage?.monster_ids?.[0];
      if (bossId) appendMonsterIdentity(button, bossId, 'group-feature');
      groupGrid.append(button);
    }
    groupPicker.append(groupGrid);
    root.append(renderSeasonClock(mode, selectedGroup), groupPicker);
  }

  const stagePicker = monsterElement('section', 'monster-settings-picker-section');
  stagePicker.append(monsterElement('h3', 'monster-settings-picker-title', t(mode === 'aa' ? 'monsterSettingsAARoomPreview' : 'monsterSettingsChallenge')));
  const stageGrid = monsterElement('div', 'monster-settings-stage-grid');
  for (const stage of selectedGroup.stages) {
    const button = monsterElement('button', `monster-settings-stage-card${stage.id === selectedStage.id ? ' active' : ''}${stage.is_boss ? ' is-boss' : ''}`);
    button.type = 'button';
    button.dataset.monsterStage = String(stage.id);
    button.setAttribute('aria-pressed', String(stage.id === selectedStage.id));
    const monsterId = stage.monster_ids?.[0] || stage.battles?.[0]?.waves?.[0]?.[0];
    if (monsterId) button.append(makeMonsterIdentity(monsterId, 'stage-feature'));
    const copy = monsterElement('span', 'monster-settings-stage-copy');
    const stageNames = monsterStagePreviewNames(stage);
    copy.append(monsterElement('strong', '', stageNames.length ? stageNames.slice(0, 2).join(' / ') : t('monsterSettingsStageTitle', { id: stage.id })));
    copy.append(monsterElement('span', 'monster-settings-stage-meta', t('monsterSettingsStageOption', { id: stage.id, boss: stage.is_boss ? ' · ' + t('monsterSettingsBoss') : '' })));
    const battleCount = (stage.battles || []).reduce((count, battle) => count + (battle.waves || []).length, 0);
    if (battleCount) copy.append(monsterElement('span', 'monster-settings-stage-meta', t('monsterSettingsWaveCount', { count: battleCount })));
    button.append(copy);
    stageGrid.append(button);
  }
  stagePicker.append(stageGrid);
  root.append(stagePicker);

  const stageHeader = monsterElement('div', 'monster-settings-stage-heading');
  const stageNames = monsterStagePreviewNames(selectedStage);
  stageHeader.append(monsterElement('h3', '', stageNames.length ? stageNames.slice(0, 2).join(' / ') : t('monsterSettingsStageTitle', { id: selectedStage.id })));
  if (stageNames.length) stageHeader.append(monsterElement('span', 'monster-settings-badge', t('monsterSettingsStageTitle', { id: selectedStage.id })));
  if (selectedStage.is_boss) stageHeader.append(monsterElement('span', 'monster-settings-badge', t('monsterSettingsBoss')));
  if (selectedStage.default_buff_id) stageHeader.append(monsterElement('span', 'monster-settings-badge', t('monsterSettingsDefaultBuff', { id: selectedStage.default_buff_id })));
  root.append(stageHeader);

  for (const battle of selectedStage.battles || []) {
    const card = monsterElement('article', 'monster-settings-battle');
    const firstWaveIds = battle.waves?.[0] || [];
    const featuredMonsterIds = selectedStage.monster_ids?.length ? selectedStage.monster_ids : firstWaveIds;
    const encounterNames = featuredMonsterIds.slice(0, 2).map((id) => monsterName(id));
    const heading = monsterElement('div', 'monster-settings-encounter-heading');
    heading.append(monsterElement('h4', '', encounterNames.length ? encounterNames.join(' / ') : t('monsterSettingsEncounterTitle', { id: battle.stage_id })));
    if (encounterNames.length) heading.append(monsterElement('span', 'monster-settings-id-badge', t('monsterSettingsEncounterTitle', { id: battle.stage_id })));
    card.append(heading);
    const meta = monsterElement('div', 'monster-settings-meta');
    meta.append(monsterElement('span', '', t('monsterSettingsLevel', { level: battle.level })));
    meta.append(monsterElement('span', '', t('monsterSettingsWaveCount', { count: (battle.waves || []).length })));
    card.append(meta);
    (battle.waves || []).forEach((wave, index) => {
      const waveRow = monsterElement('div', 'monster-settings-wave');
      waveRow.append(monsterElement('strong', '', t('monsterSettingsWave', { number: index + 1 })));
      const monsters = monsterElement('div', 'monster-settings-monsters');
      for (const monsterId of wave) appendMonsterIdentity(monsters, monsterId);
      waveRow.append(monsters);
      card.append(waveRow);
    });
    root.append(card);
  }
}

function setMonsterEditorStatus(key, status = 'saved', vars) {
  const node = document.getElementById('monster-custom-status');
  if (!node) return;
  node.dataset.state = status;
  node.textContent = t(key, vars);
}

function readMonsterWaves(waves) {
  if (!Array.isArray(waves)) return [];
  return waves.map(wave => Array.isArray(wave) ? wave.map(monster => ({
    monster_id: monster?.monster_id == null ? '' : String(monster.monster_id),
    level: monster?.level == null ? '' : String(monster.level),
    max_hp: !monster?.max_hp ? '' : String(monster.max_hp)
  })) : []);
}

function monsterWavesFingerprint() {
  const { waves, customStage, customScene, customBlessings } = state.monsterSettings;
  return JSON.stringify([waves, customStage, customScene, customBlessings]);
}

function updateMonsterEditorControls() {
  const editor = state.monsterSettings;
  const enabled = editor.canEdit && editor.ready;
  const save = document.getElementById('monster-custom-save');
  const add = document.getElementById('monster-custom-add-wave');
  const reset = document.getElementById('monster-custom-reset');
  if (save) save.disabled = !enabled || monsterWavesFingerprint() === editor.savedFingerprint;
  if (add) add.disabled = !enabled;
  if (reset) reset.disabled = !enabled || editor.waves.length === 0;
}

function renderMonsterCustomWaves() {
  const editor = state.monsterSettings;
  const list = document.getElementById('monster-custom-wave-list');
  if (!list) return;
  list.replaceChildren();
  if (editor.waves.length === 0) list.append(monsterElement('div', 'monster-settings-empty', t('monsterCustomEmpty')));

  const disabled = !editor.canEdit || !editor.ready;
  const makeInput = (waveIndex, monsterIndex, field, label, value, options = {}) => {
    const wrapper = monsterElement('label', 'monster-custom-field');
    wrapper.append(monsterElement('span', '', label));
    const input = monsterElement('input', 'form-input');
    input.type = 'number';
    input.min = '1';
    input.max = '4294967295';
    input.step = '1';
    input.value = value;
    input.disabled = disabled;
    input.dataset.customField = field;
    input.dataset.waveIndex = String(waveIndex);
    input.dataset.monsterIndex = String(monsterIndex);
    if (options.placeholder) input.placeholder = t(options.placeholder);
    wrapper.append(input);
    return wrapper;
  };

  editor.waves.forEach((wave, waveIndex) => {
    const section = monsterElement('section', 'monster-custom-wave');
    const heading = monsterElement('div', 'monster-custom-wave-heading');
    heading.append(monsterElement('strong', '', t('monsterSettingsWave', { number: waveIndex + 1 })));
    const removeWave = monsterElement('button', 'btn btn-sm btn-secondary');
    removeWave.type = 'button';
    removeWave.textContent = '× ' + t('monsterCustomRemoveWave');
    removeWave.dataset.customAction = 'remove-wave';
    removeWave.dataset.waveIndex = String(waveIndex);
    removeWave.disabled = !editor.canEdit || !editor.ready;
    heading.append(removeWave);
    section.append(heading);

    const rows = monsterElement('div', 'monster-custom-rows');
    wave.forEach((monster, monsterIndex) => {
      const row = monsterElement('div', 'monster-custom-row');
      row.append(
        makeMonsterChoice(monster.monster_id, editor.catalog,
          { customAction: 'pick-monster', waveIndex, monsterIndex },
          { customField: 'monster_id', waveIndex, monsterIndex }, disabled),
        makeInput(waveIndex, monsterIndex, 'level', t('monsterCustomLevel'), monster.level),
        limitMaxHp(makeInput(waveIndex, monsterIndex, 'max_hp', maxHpLabel(), monster.max_hp, { placeholder: 'monsterCustomNaturalHP' }))
      );
      const remove = monsterElement('button', 'btn btn-sm btn-secondary monster-custom-remove', '');
      remove.innerHTML = '<svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      remove.type = 'button';
      remove.dataset.customAction = 'remove-monster';
      remove.dataset.waveIndex = String(waveIndex);
      remove.dataset.monsterIndex = String(monsterIndex);
      remove.disabled = !editor.canEdit || !editor.ready;
      remove.setAttribute('aria-label', t('monsterCustomRemoveEnemy'));
      row.append(remove);
      rows.append(row);
    });
    section.append(rows);
    const addEnemy = monsterElement('button', 'btn btn-sm btn-secondary monster-custom-add-enemy', '' + t('monsterCustomAddEnemy'));
    addEnemy.type = 'button';
    addEnemy.dataset.customAction = 'add-monster';
    addEnemy.dataset.waveIndex = String(waveIndex);
    addEnemy.disabled = !editor.canEdit || !editor.ready;
    section.append(addEnemy);
    list.append(section);
  });
  updateMonsterEditorControls();
}

function showMonsterCustomChange() {
  const saved = monsterWavesFingerprint() === state.monsterSettings.savedFingerprint;
  setMonsterEditorStatus(saved ? 'monsterCustomSaved' : 'monsterCustomUnsaved', saved ? 'saved' : 'unsaved');
  updateMonsterEditorControls();
}

// The background of the custom battle, which GaCy GO reads from the save.
function makeGacSceneChoice() {
  const editor = state.monsterSettings;
  const scene = sceneById(editor.customScene);
  const button = monsterElement('button', 'monster-choice-button');
  button.type = 'button';
  button.disabled = !editor.canEdit || !editor.ready;
  button.append(monsterElement('span', '', scene ? sceneName(scene, getCurrentLanguage(), t) : t('sceneGacDefault')),
    monsterElement('span', 'monster-choice-change', t(scene ? 'monsterPickerChange' : 'monsterPickerOpen')));
  button.addEventListener('click', async () => {
    const picked = await pickScene({ currentId: editor.customScene, language: getCurrentLanguage(), t, gac: true });
    if (picked === null) return;
    editor.customScene = picked;
    const next = makeGacSceneChoice();
    button.replaceWith(next);
    next.focus();
    showMonsterCustomChange();
  });
  return button;
}

// The parts of the save's battle_config the Custom page edits beside the enemies.
// An empty stage is stored as an ordinary Calyx stage: servers before the one that
// reads 0 as "the Calyx's own" would start a battle without a stage.
function readCustomBattleSettings(config) {
  const editor = state.monsterSettings;
  const stage = Number(config?.stage_id) || 0;
  editor.customStage = stage && stage !== ROBIN_DEFAULT_STAGE_ID ? String(stage) : '';
  editor.customScene = isGacScene(config?.battle_scene_id) ? Number(config.battle_scene_id) : 0;
  editor.customBlessings = (Array.isArray(config?.blessings) ? config.blessings : []).filter((item) => Number(item?.id) > 0);
}

function renderMonsterCustomEditor() {
  const root = document.getElementById('monster-settings-view');
  const editor = state.monsterSettings;
  root.replaceChildren();
  const card = monsterElement('div', 'card monster-custom-card');
  card.append(monsterElement('h3', '', t('monsterCustomTitle')));
  card.append(monsterElement('p', 'card-subtitle', t('monsterCustomDescription')));
  card.append(monsterElement('div', 'monster-settings-rule', t('monsterCustomCalyxOnly')));
  card.append(monsterElement('div', 'monster-settings-source', t(state.isConnected ? 'monsterCustomConnected' : 'monsterCustomConnect')));
  if (state.isConnected) card.append(makeCustomSessionStatus());
  const list = monsterElement('div', 'monster-custom-wave-list');
  list.id = 'monster-custom-wave-list';
  card.append(list);
  const sceneField = monsterElement('div', 'monster-custom-field');
  sceneField.append(monsterElement('span', '', t('sceneTitle')), makeGacSceneChoice());
  card.append(sceneField, monsterElement('p', 'card-subtitle', t('sceneGacHint')));
  const blessings = monsterElement('section', 'du-chosen');
  blessings.id = 'du-chosen';
  card.append(blessings);
  // The custom battle reports this StageID; none is an ordinary Calyx stage.
  const stageRow = monsterElement('details', 'monster-custom-advanced');
  stageRow.append(monsterElement('summary', '', t('monsterCustomAdvanced')));
  const stageField = monsterElement('div', 'monster-custom-field');
  stageField.append(monsterElement('span', '', t('monsterCustomStage')),
    makeStageChoice(editor.catalog, editor.customStage, t('monsterCustomStageCalyx'), (id) => { editor.customStage = id ? String(id) : ''; showMonsterCustomChange(); }));
  stageRow.append(stageField, monsterElement('p', 'card-subtitle', t('monsterCustomStageHint')));
  card.append(stageRow);

  const toolbar = monsterElement('div', 'monster-custom-toolbar');
  const actions = monsterElement('div', 'monster-custom-actions');
  const add = monsterElement('button', 'btn btn-secondary', '' + t('monsterCustomAddWave'));
  add.type = 'button'; add.id = 'monster-custom-add-wave';
  const reset = monsterElement('button', 'btn btn-secondary', '↺ ' + t('monsterCustomUseClient'));
  reset.type = 'button'; reset.id = 'monster-custom-reset';
  actions.append(add, reset);
  const saveActions = monsterElement('div', 'monster-custom-save-actions');
  const status = monsterElement('div', 'monster-settings-status');
  const dirty = monsterWavesFingerprint() !== editor.savedFingerprint;
  status.id = 'monster-custom-status'; status.dataset.state = dirty ? 'unsaved' : editor.canEdit ? 'saved' : 'unavailable';
  status.textContent = t(dirty ? 'monsterCustomUnsaved' : editor.canEdit ? 'monsterCustomSaved' : 'monsterCustomConnect');
  const save = monsterElement('button', 'btn btn-success', '' + t('monsterCustomSave'));
  save.type = 'button'; save.id = 'monster-custom-save';
  saveActions.append(status, save);
  toolbar.append(actions, saveActions);
  card.append(toolbar);
  root.append(card);
  renderMonsterCustomWaves();
  renderChosenBlessings();
}

// --- Divergent Universe (js/divergent-universe.js) ---
let duData = null;
let duLoading = null;
const duBrowse = { kind: 'blessings', path: '', query: '' };

function loadDivergentUniverse() {
  duLoading ||= fetch(`assets/divergent-universe.json?v=${assetVersion('divergent-universe.json')}`).then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }).then((data) => { duData = data; return data; }).catch((error) => { duLoading = null; throw error; });
  return duLoading;
}

// The table calls one Path by its longer name.
const duPath = (path) => translatePath(path === 'The Hunt' ? 'Hunt' : path);

// The lists with a search. With `onPick`, every entry has a button for each
// level and `chosen()` gives the blessings the battle has now.
function duBrowser({ kinds, chosen = null, onPick = null }) {
  if (!kinds.includes(duBrowse.kind)) [duBrowse.kind] = kinds;
  const root = monsterElement('div', 'du-browser');
  const tabs = monsterElement('div', 'monster-picker-modes');
  const tools = monsterElement('div', 'du-tools');
  const search = monsterElement('input', 'form-input');
  search.type = 'search';
  search.value = duBrowse.query;
  search.placeholder = t('duSearch');
  search.setAttribute('aria-label', t('duSearch'));
  const path = monsterElement('select', 'form-select');
  path.setAttribute('aria-label', t('duPath'));
  path.append(new Option(t('duAllPaths'), ''), ...[...new Set(duData.blessings.map((entry) => entry.path))].map((name) => new Option(duPath(name), name)));
  path.value = duBrowse.path;
  const count = monsterElement('p', 'monster-picker-count');
  count.setAttribute('role', 'status');
  const list = monsterElement('div', 'du-list');

  const rowOf = (entry) => {
    const { kind } = duBrowse;
    const id = battleId(kind, entry);
    const facts = [`ID ${entry.id}`, kind === 'equations' && t('duBuffId', { id }), entry.rarity && t(`duRarity_${entry.rarity}`), entry.path && duPath(entry.path),
      entry.needs?.map((need) => `${duPath(need.path)} ${need.count}`).join(' + '),
      entry.cards && t('duCards', { count: entry.cards }),
      entry.masks && (entry.masks.length ? entry.masks.map((mask) => duData.masks.find((item) => item.id === mask)?.name || `#${mask}`).join(', ') : t('duAnyMask'))].filter(Boolean);
    const texts = [entry.text].flat().filter(Boolean);
    const level = onPick ? Number(chosen().find((item) => Number(item.id) === id)?.level) || 0 : 0;
    const buttons = onPick ? Array.from({ length: maxLevel(kind, entry) }, (_, index) => `<button type="button" class="btn btn-sm ${level === index + 1 ? 'btn-primary' : 'btn-secondary'}" data-du-id="${id}" data-du-level="${index + 1}" aria-pressed="${level === index + 1}">${kind === 'equations' ? escapeHtml(t(level ? 'duRemove' : 'duAdd')) : `LV ${index + 1}`}</button>`).join('') : '';
    return `<article class="du-row"><div><strong>${escapeHtml(entry.name)}</strong><small>${escapeHtml(facts.join(' · '))}</small>
      ${texts.map((text, index) => `<p>${texts.length > 1 ? `<b>LV ${index + 1}</b> ` : ''}${escapeHtml(text)}</p>`).join('')}</div>${buttons && `<div class="du-row-buttons">${buttons}</div>`}</article>`;
  };
  const draw = () => {
    const { kind } = duBrowse;
    // Only blessings and Equations belong to a Path.
    path.hidden = !DU_USABLE.includes(kind);
    const found = findEntries(duData, kind, duBrowse.query, path.hidden ? '' : duBrowse.path);
    for (const tab of tabs.children) tab.setAttribute('aria-pressed', String(tab.dataset.kind === kind));
    count.textContent = [t('duCount', { count: found.length }), !DU_USABLE.includes(kind) && t('duListOnly')].filter(Boolean).join(' · ');
    list.innerHTML = found.map(rowOf).join('') || `<p>${escapeHtml(t('duNone'))}</p>`;
  };
  for (const kind of kinds) {
    const tab = monsterElement('button', 'monster-picker-mode', t(`duKind_${kind}`));
    tab.type = 'button';
    tab.dataset.kind = kind;
    tab.addEventListener('click', () => { duBrowse.kind = kind; draw(); list.scrollTop = 0; });
    tabs.append(tab);
  }
  search.addEventListener('input', () => { duBrowse.query = search.value; draw(); });
  path.addEventListener('change', () => { duBrowse.path = path.value; draw(); });
  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-du-id]');
    if (!button) return;
    const level = Number(button.dataset.duLevel);
    onPick(Number(button.dataset.duId), button.getAttribute('aria-pressed') === 'true' ? 0 : level);
    draw();
    list.querySelector(`[data-du-id="${button.dataset.duId}"][data-du-level="${level}"]`)?.focus();
  });
  tools.append(search, path);
  root.append(tabs, tools, count, list);
  draw();
  return root;
}

async function renderDivergentUniverse(root) {
  if (!duData) {
    root.replaceChildren(monsterElement('div', 'monster-settings-empty', t('duLoading')));
    try {
      await loadDivergentUniverse();
    } catch (error) {
      if (state.monsterSettings.activeMode === 'du') root.replaceChildren(monsterElement('div', 'monster-settings-empty', t('duFailed', { message: error.message })));
      return;
    }
    if (state.monsterSettings.activeMode !== 'du') return;
  }
  const card = monsterElement('div', 'card monster-custom-card');
  card.append(monsterElement('h3', '', t('duTitle')), monsterElement('p', 'card-subtitle', t('duDescription', { version: duData.version })),
    duBrowser({ kinds: DU_KINDS }));
  root.replaceChildren(card);
}

// Name and text of every other buff a save can carry, such as those of an endgame room.
let battleBuffs = null;
let battleBuffsLoading = null;

function loadBattleBuffs() {
  battleBuffsLoading ||= fetch(`assets/battle-buffs.json?v=${assetVersion('battle-buffs.json')}`).then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }).then((data) => { battleBuffs = data.buffs; }).catch((error) => { battleBuffsLoading = null; throw error; });
  return battleBuffsLoading;
}

// { name, text, levels } of a saved buff, or null when the game data has no name for it.
function describeBattleBuff(id, level) {
  const blessing = duData && describeBlessing(duData, id);
  if (blessing) {
    const { kind, entry } = blessing;
    return { name: entry.name, text: [entry.text].flat()[level - 1] || '', levels: maxLevel(kind, entry) };
  }
  const buff = battleBuffs?.[id];
  if (!buff) return null;
  const thai = getCurrentLanguage() === 'th';
  return { name: (thai && buff.th) || buff.en, text: (thai && buff.textTh?.[level]) || buff.text?.[level] || '', levels: Object.keys(buff.text || {}).length };
}

function chosenBuffRow({ id, level }, disabled) {
  const at = Number(level) || 1;
  const buff = describeBattleBuff(id, at);
  const facts = [`ID ${id}`, buff?.levels > 1 && `LV ${at}`].filter(Boolean).join(' · ');
  const name = buff?.name || t(battleBuffs ? 'duUnknownBuff' : 'duLoading');
  return `<article class="du-row"><div><strong>${escapeHtml(name)}</strong><small>${escapeHtml(facts)}</small>${buff?.text ? `<p>${escapeHtml(buff.text)}</p>` : ''}</div>
    <div class="du-row-buttons"><button type="button" class="btn btn-sm btn-secondary" data-du-remove="${Number(id)}" aria-label="${escapeHtml(`${t('duRemove')}: ${name}`)}"${disabled ? ' disabled' : ''}>${escapeHtml(t('duRemove'))}</button></div></article>`;
}

// The buffs of the custom battle, also those the save had before.
function renderChosenBlessings() {
  const box = document.getElementById('du-chosen');
  if (!box) return;
  const editor = state.monsterSettings;
  const disabled = !editor.canEdit || !editor.ready;
  if (!duData) loadDivergentUniverse().then(renderChosenBlessings).catch((error) => console.warn('Divergent Universe list unavailable:', error));
  if (!battleBuffs) loadBattleBuffs().then(renderChosenBlessings).catch((error) => console.warn('Buff names unavailable:', error));
  const items = editor.customBlessings;
  box.innerHTML = `<span class="form-label">${escapeHtml(t('duChosenTitle'))}</span>
    ${items.length ? `<div class="du-chosen-list">${items.map((item) => chosenBuffRow(item, disabled)).join('')}</div>` : ''}
    <button type="button" class="btn btn-secondary" id="btn-du-choose"${disabled || !duData ? ' disabled' : ''}>${escapeHtml(t('duChoose'))}</button>
    <p class="card-subtitle">${escapeHtml(t('duChosenHint'))}</p>
    ${items.length && !editor.waves.length ? `<p class="du-warning" role="note">${escapeHtml(t('duNeedsWaves'))}</p>` : ''}`;
  const change = (id, level) => {
    editor.customBlessings = withBlessing(editor.customBlessings, id, level);
    renderChosenBlessings();
    showMonsterCustomChange();
  };
  box.querySelectorAll('[data-du-remove]').forEach((button) => button.addEventListener('click', () => change(Number(button.dataset.duRemove), 0)));
  box.querySelector('#btn-du-choose').addEventListener('click', () => openBlessingPicker(change));
}

function openBlessingPicker(change) {
  const dialog = monsterElement('dialog', 'monster-picker');
  dialog.setAttribute('aria-label', t('duChoose'));
  const head = monsterElement('header', 'monster-picker-head');
  const close = monsterElement('button', 'btn btn-sm btn-primary', t('duDone'));
  close.type = 'button';
  close.addEventListener('click', () => dialog.close());
  head.append(monsterElement('h3', '', t('duChoose')), close);
  dialog.append(head, duBrowser({ kinds: DU_USABLE, chosen: () => state.monsterSettings.customBlessings, onPick: change }));
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    dialog.remove();
    document.getElementById('btn-du-choose')?.focus();
  }, { once: true });
  document.body.append(dialog);
  dialog.showModal();
}

function renderMonsterSettings() {
  if (usesEndgamePicker()) {
    renderFireflyEndgame();
    return;
  }
  const root = document.getElementById('monster-settings-view');
  const help = document.getElementById('monster-settings-aha-help');
  const status = document.getElementById('monster-settings-status');
  if (!root) return;
  const mode = state.monsterSettings.activeMode;
  document.querySelector('.monster-settings-tabs')?.setAttribute('aria-label', t('monsterSettingsTitle'));
  document.querySelectorAll('[data-monster-mode]').forEach(button => {
    const selected = button.dataset.monsterMode === mode;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  if (help) help.hidden = mode !== 'aha';
  root.hidden = mode === 'aha';
  if (status) status.hidden = mode === 'aha';
  if (mode === 'aha') {
    if (!state.monsterSettings.ahaLoaded) {
      state.monsterSettings.ahaLoaded = true;
      loadAhaHelpSettings();
    }
  } else if (mode === 'custom') renderMonsterCustomEditor();
  else if (mode === 'su') {
    root.replaceChildren(monsterElement('div', 'monster-settings-empty', t('monsterSettingsSuReadOnly')));
  } else if (mode === 'horiz') renderGacOdyssey();
  else if (mode === 'du') renderDivergentUniverse(root);
  else renderMonsterChallengeMode(mode);
  renderEndgameSyncPanel();
  if (state.monsterSettings.statusKey) setMonsterSettingsStatus(state.monsterSettings.statusKey, state.monsterSettings.statusState, state.monsterSettings.statusVars);
}

async function loadMonsterSettings() {
  // FireflyGo has no /api/monster-settings; its picker is built from the
  // bundled endgame catalog plus the local FreeSR save. RobinSR-style servers
  // read the same battle_config, so they share the picker.
  if (usesEndgamePicker()) {
    await loadFireflyEndgame();
    return;
  }
  const editor = state.monsterSettings;
  if (!document.getElementById('monster-settings-view')) return;
  editor.ready = false;
  editor.canEdit = false;
  editor.aaRoundSelection = null;
  editor.aaRoundSelectionLoaded = false;
  editor.aaRoundSelectionError = '';
  editor.aaRoundSelectionErrorKey = '';
  setMonsterSettingsStatus('monsterSettingsLoading', 'loading');

  // The web's own rooms are shown at once; the server only adds to them.
  const [web, everyMonster] = await Promise.all([ensureWebChallengeCatalog(), loadMonsterList()]);
  editor.catalog = withAllMonsters(web, everyMonster, { story: true });
  if (web.version) {
    renderMonsterSettings();
    setMonsterSettingsStatus('monsterSettingsWebLoaded', 'info', { version: web.version });
  }

  let catalogError = null;
  gameClock = null;
  if (state.isConnected && state.serverMode === 'gac') {
    await loadGameClock();
    try {
      editor.catalog = withAllMonsters(mergeChallengeCatalogs(web, await apiCall('/api/monster-settings/catalog')), everyMonster, { story: true });
    } catch (error) { catalogError = error; }
    try {
      const result = await apiCall('/api/monster-settings/aa-round');
      editor.aaRoundSelection = result?.selection || null;
      editor.aaRoundSelectionLoaded = true;
      if (editor.aaRoundSelection) {
        const selected = editor.catalog?.modes?.aa?.find(group => Number(group.id) === Number(editor.aaRoundSelection.peak_group_id));
        if (selected) {
          editor.groupId = String(selected.id);
          if (!selected.stages.some(stage => String(stage.id) === String(editor.stageId))) editor.stageId = String(selected.stages[0]?.id || '');
        }
      } else {
        const defaultGroup = editor.catalog?.modes?.aa?.[0];
        if (defaultGroup) {
          editor.groupId = String(defaultGroup.id);
          if (!defaultGroup.stages.some(stage => String(stage.id) === String(editor.stageId))) editor.stageId = String(defaultGroup.stages[0]?.id || '');
        }
      }
    } catch (error) {
      editor.aaRoundSelectionError = error.message;
      editor.aaRoundSelectionErrorKey = 'monsterAaRoundLoadError';
    }
  }

  let data = null;
  let loadedFromServer = false;
  if (state.isConnected && state.serverMode === 'gac') {
    try {
      const result = await apiCall('/api/freesr');
      if (!result?.data || typeof result.data !== 'object') throw new Error(t('monsterSettingsDataUnavailable'));
      data = result.data;
      state.fullFreesrData = data;
      await saveFreesrCache(data);
      loadedFromServer = true;
    } catch (error) {
      console.warn('Monster settings data loading error:', error);
    }
  }
  if (!data && state.fullFreesrData) data = state.fullFreesrData;
  if (!data) {
    try {
      data = await idbGet('gac_srtool_freesr_cache') || null;
      if (!data) {
        const cached = localStorage.getItem('gac_srtool_freesr_cache');
        if (cached) data = JSON.parse(cached);
      }
    } catch (_) { /* Keep the view read-only when no cache exists. */ }
  }
  editor.waves = readMonsterWaves(data?.battle_config?.monsters);
  readCustomBattleSettings(data?.battle_config);
  editor.savedFingerprint = monsterWavesFingerprint();
  editor.canEdit = loadedFromServer && state.serverMode === 'gac' && state.isConnected;
  editor.ready = Boolean(data);

  if (editor.activeMode === 'aha' && editor.ahaLoaded) loadAhaHelpSettings();
  renderMonsterSettings();
  if (!web.version) {
    setMonsterSettingsStatus('monsterSettingsWebError', 'error');
  } else if (catalogError) {
    setMonsterSettingsStatus('monsterSettingsWebServerError', 'info', { version: web.version, error: catalogError.message });
  } else {
    setMonsterSettingsStatus(editor.canEdit ? 'monsterSettingsWebAndServer' : 'monsterSettingsWebLoaded',
      editor.canEdit ? 'saved' : 'info', { version: web.version });
  }
}

// ── Endgame catalog sync (GaCy GO) ─────────────────────────────────────────
// The web owns the endgame data and pushes it with PUT /api/endgame/catalog;
// the server answers which groups and stages it can actually play.
const ENDGAME_GET_TIMEOUT_MS = 8000;
const ENDGAME_PUT_TIMEOUT_MS = 30000;
const ENDGAME_SYNC_MODE_FOR_TAB = { moc: 'moc', pf: 'pf', as: 'as', aa: 'peak' };
const ENDGAME_SYNC_MODE_LABEL = { moc: 'monsterModeMoc', pf: 'monsterModePf', as: 'monsterModeAs', peak: 'monsterModeAa' };
let endgameSyncGeneration = 0;

function endgameApiBase() {
  return String(state.apiUrl || '').replace(/\/+$/, '');
}

function resetEndgameSync() {
  const es = state.endgameSync;
  endgameSyncGeneration += 1;
  es.inFlight = null;
  es.phase = 'idle';
  es.status = null;
  es.errors = [];
  es.error = '';
  renderEndgameSyncPanel();
}

// Returns { network:false, status, ok, body, text } or { network:true, timeout, message }.
async function endgameCatalogRequest(method, body, timeoutMs) {
  try {
    const res = await psRequest(`${endgameApiBase()}${ENDGAME_CATALOG_PATH}`, {
      method,
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'X-GaC-Srtool': '1' },
      body: body ? JSON.stringify(body) : undefined
    }, { timeoutMs });
    const { text } = res;
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch (_) { json = null; }
    return { network: false, status: res.status, ok: res.ok, body: json, text };
  } catch (error) {
    const timeout = error?.code === 'timeout';
    return { network: true, timeout, message: timeout ? t('endgameSyncTimeout') : String(error?.message || error) };
  }
}

// A server that lacks the route can answer the CORS preflight with no CORS
// headers, so the browser reports a network error instead of a 404. If a known
// endpoint still answers, the server is up and simply lacks the catalog route.
async function classifyEndgameNetworkFailure(reply) {
  if (reply.timeout) return { phase: 'offline', error: reply.message };
  try {
    const res = await psRequest(`${endgameApiBase()}/api/monster-settings/aa-round`, {
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'X-GaC-Srtool': '1' }
    }, { timeoutMs: 4000 });
    if (res.ok) return { phase: 'unsupported', error: '' };
  } catch (_) { /* Unreachable: offline. */ }
  return { phase: 'offline', error: reply.message };
}

// Turns a reply into a status document, or records why there is none.
async function readEndgameReply(reply, { put = false } = {}) {
  const es = state.endgameSync;
  if (reply.network) {
    const failure = await classifyEndgameNetworkFailure(reply);
    es.phase = failure.phase;
    es.error = failure.error;
    return null;
  }
  if (reply.status === 404 || reply.status === 405 || reply.status === 501) {
    es.phase = 'unsupported';
    return null;
  }
  if (put && reply.status === 400) {
    es.phase = 'rejected';
    es.errors = endgameCatalogErrors(reply.body);
    if (!es.errors.length) es.errors = [String(reply.text || 'HTTP 400').slice(0, 300)];
    return null;
  }
  if (!reply.ok) {
    es.phase = 'error';
    const detail = reply.body?.error || reply.body?.message || String(reply.text || '').slice(0, 160);
    es.error = `HTTP ${reply.status}${detail ? `: ${detail}` : ''}`;
    return null;
  }
  const status = parseEndgameStatus(reply.body);
  // {"retcode":0} comes from an older server's catch-all route.
  if (!status) es.phase = 'unsupported';
  return status;
}

async function loadEndgameSyncLocal() {
  const es = state.endgameSync;
  if (es.local) return es.local;
  const catalogPromise = state.fireflyEndgame.catalog
    ? Promise.resolve(state.fireflyEndgame.catalog)
    : fetch(`${FIREFLY_ENDGAME_CATALOG_URL}?v=${assetVersion('firefly-endgame.json')}`).then(res => {
      if (!res.ok) throw new Error(`firefly-endgame.json: HTTP ${res.status}`);
      return res.json();
    });
  const placementsPromise = fetch(ENDGAME_PLACEMENTS_URL, { cache: 'no-cache' }).then(res => {
    if (!res.ok) throw new Error(`endgame-placements.json: HTTP ${res.status}`);
    return res.json();
  });
  const [catalog, placements] = await Promise.all([catalogPromise, placementsPromise]);
  const built = await buildEndgameCatalogPayload(catalog, placements);
  if (built.droppedPlacements.length) console.warn('Endgame placements not sent:', built.droppedPlacements);
  if (built.goEscaped.length) console.warn('Endgame catalog contains characters Go escapes differently:', built.goEscaped);
  es.local = { ...built, catalog };
  return es.local;
}

// Re-reads only the server's room catalog and AA round so new seasons show in
// the pickers; unsaved Custom Enemy waves are left alone.
async function refreshMonsterCatalogAfterSync() {
  const editor = state.monsterSettings;
  if (state.serverMode !== 'gac' || !state.isConnected || !(editor.catalog || editor.ready)) return;
  try {
    const web = await ensureWebChallengeCatalog();
    editor.catalog = withAllMonsters(mergeChallengeCatalogs(web, await apiCall('/api/monster-settings/catalog')), await loadMonsterList(), { story: true });
  } catch (error) {
    console.warn('Monster settings catalog refresh failed:', error);
    return;
  }
  try {
    const result = await apiCall('/api/monster-settings/aa-round');
    editor.aaRoundSelection = result?.selection || null;
    editor.aaRoundSelectionLoaded = true;
  } catch (_) { /* Keep the last known AA round. */ }
  if (state.activeTab === 'tab-monster-settings' && !usesEndgamePicker()) renderMonsterSettings();
}

/**
 * GET the server's catalog status and PUT ours when the server has none or a
 * different sha256. `force` (the Sync button) always PUTs.
 */
function syncEndgameCatalog({ force = false, auto = false } = {}) {
  const es = state.endgameSync;
  if (es.inFlight) return es.inFlight;
  if (state.serverMode !== 'gac' || !state.isConnected) {
    renderEndgameSyncPanel();
    return Promise.resolve();
  }
  const generation = endgameSyncGeneration;
  const base = endgameApiBase();
  const stale = () => generation !== endgameSyncGeneration || base !== endgameApiBase() || state.serverMode !== 'gac' || !state.isConnected;

  const run = (async () => {
    es.phase = 'checking';
    es.errors = [];
    es.error = '';
    renderEndgameSyncPanel();
    try {
      let local;
      try {
        local = await loadEndgameSyncLocal();
      } catch (error) {
        es.phase = 'error';
        es.error = t('endgameSyncLocalError', { error: error.message });
        return;
      }
      if (stale()) return;

      const status = await readEndgameReply(await endgameCatalogRequest('GET', null, ENDGAME_GET_TIMEOUT_MS));
      if (stale() || !status) return;
      es.status = status;
      if (!force && !endgamePushReason(status, local.sha256)) {
        es.phase = 'synced';
        return;
      }

      es.phase = 'pushing';
      renderEndgameSyncPanel();
      const pushed = await readEndgameReply(await endgameCatalogRequest('PUT', local.payload, ENDGAME_PUT_TIMEOUT_MS), { put: true });
      if (stale()) return;
      if (!pushed) {
        if (es.phase === 'rejected') showToast(escapeHtml(t('endgameSyncRejected', { count: es.errors.length })), 'error');
        else if (!auto) showToast(escapeHtml(t('endgameSyncPushFailed')), 'error');
        return;
      }
      es.status = pushed;
      es.phase = 'synced';
      es.pushedAt = Date.now();
      showToast(escapeHtml(t('endgameSyncPushedToast', { version: local.version })), 'success');
      await refreshMonsterCatalogAfterSync();
    } catch (error) {
      if (!stale()) {
        es.phase = 'error';
        es.error = String(error?.message || error);
      }
    } finally {
      if (generation === endgameSyncGeneration) {
        es.inFlight = null;
        if (stale() && (es.phase === 'checking' || es.phase === 'pushing')) es.phase = 'idle';
      }
      renderEndgameSyncPanel();
    }
  })();
  es.inFlight = run;
  return run;
}

function endgameLocalText(names) {
  if (!names || typeof names !== 'object') return '';
  const lang = String(getCurrentLanguage() || 'en');
  return String((lang.startsWith('th') ? names.th : '') || names.en || names.th || '').trim();
}

function endgameLocalGroup(mode, groupId) {
  const groups = state.endgameSync.local?.catalog?.modes?.[mode]?.groups || [];
  return groups.find(group => Number(group.id) === Number(groupId)) || null;
}

// The server reports a floor/level id or a battle stage id; name whichever matches.
function endgameLocalStageName(group, stageId) {
  const id = Number(stageId);
  for (const level of group?.levels || []) {
    if (Number(level.id) === id) return endgameLocalText(level.name);
    const side = (level.sides || []).find(entry => Number(entry.stageId) === id);
    if (side) return [endgameLocalText(level.name), endgameLocalText(side.name)].filter(Boolean).join(' · ');
  }
  const stage = (group?.stages || []).find(entry => Number(entry.id) === id || Number(entry.stageId) === id);
  return stage ? endgameLocalText(stage.name) : '';
}

function endgameStatusBadge(status) {
  const known = status === 'playable' || status === 'rejected';
  return monsterElement('span', `endgame-sync-badge${known ? ` is-${status}` : ''}`,
    status === 'playable' ? t('endgameSyncPlayable') : status === 'rejected' ? t('endgameSyncRejectedBadge') : (status || '—'));
}

function formatEndgameReceivedAt(value) {
  if (value == null || value === '') return '';
  const numeric = Number(value);
  const date = Number.isFinite(numeric) ? new Date(numeric < 1e12 ? numeric * 1000 : numeric) : new Date(String(value));
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString(getCurrentLanguage() || undefined);
}

function renderEndgameSyncPanel() {
  const panel = document.getElementById('endgame-sync-panel');
  if (!panel) return;
  const es = state.endgameSync;
  const online = state.serverMode === 'gac' && state.isConnected;
  panel.hidden = state.serverMode !== 'gac';
  const summary = document.getElementById('endgame-sync-summary');
  const button = document.getElementById('btn-endgame-sync');
  const errorsNode = document.getElementById('endgame-sync-errors');
  const meta = document.getElementById('endgame-sync-meta');
  const list = document.getElementById('endgame-sync-status-list');
  panel.dataset.state = es.phase;
  if (list) list.hidden = state.serverMode !== 'gac';
  if (button) {
    button.disabled = !online || Boolean(es.inFlight);
    button.setAttribute('aria-busy', String(Boolean(es.inFlight)));
  }

  const phaseKey = {
    idle: online ? 'endgameSyncIdle' : 'endgameSyncConnect',
    checking: 'endgameSyncChecking',
    pushing: 'endgameSyncPushing',
    synced: 'endgameSyncSynced',
    unsupported: 'endgameSyncUnsupported',
    offline: 'endgameSyncOffline',
    rejected: 'endgameSyncRejected',
    error: 'endgameSyncError'
  }[es.phase] || 'endgameSyncIdle';
  if (summary) {
    summary.textContent = t(phaseKey, {
      version: es.status?.source?.version || '—',
      error: es.error || '—',
      count: es.errors.length
    });
  }

  if (errorsNode) {
    errorsNode.replaceChildren(...(es.phase === 'rejected' ? es.errors : []).map(text => monsterElement('li', '', text)));
    errorsNode.hidden = es.phase !== 'rejected' || !es.errors.length;
  }

  if (meta) {
    meta.replaceChildren();
    if (es.status) {
      const source = es.status.source || {};
      const facts = monsterElement('p', 'endgame-sync-facts');
      const parts = [];
      if (es.status.stored) {
        parts.push(t('endgameSyncServerVersion', { version: source.version || '—', sha: String(source.sha256 || '').slice(0, 12) || '—' }));
        const received = formatEndgameReceivedAt(es.status.received_at);
        if (received) parts.push(t('endgameSyncReceivedAt', { time: received }));
      } else {
        parts.push(t('endgameSyncNotStored'));
      }
      if (es.local) {
        parts.push(t(endgamePushReason(es.status, es.local.sha256) ? 'endgameSyncLocalDiffers' : 'endgameSyncLocalMatches', { version: es.local.version || '—' }));
      }
      facts.textContent = parts.join(' · ');
      meta.append(facts);
      const chips = monsterElement('div', 'endgame-sync-chips');
      const counts = summarizeEndgameStatus(es.status);
      for (const mode of ['moc', 'pf', 'as', 'peak']) {
        const count = counts[mode];
        if (!count) continue;
        chips.append(monsterElement('span', `endgame-sync-chip${count.playableStages < count.stages ? ' has-rejected' : ''}`,
          t('endgameSyncModeCount', { mode: t(ENDGAME_SYNC_MODE_LABEL[mode]), groups: count.playableGroups, groupTotal: count.groups, stages: count.playableStages, stageTotal: count.stages })));
      }
      if (chips.childElementCount) meta.append(chips);
    }
  }

  if (!list) return;
  list.replaceChildren();
  const mode = ENDGAME_SYNC_MODE_FOR_TAB[state.monsterSettings.activeMode];
  if (!es.status) return;
  if (!mode) {
    list.append(monsterElement('p', 'endgame-sync-hint', t('endgameSyncPickMode')));
    return;
  }
  const groups = (es.status.modes?.[mode]?.groups || []).slice().sort((a, b) => b.id - a.id);
  list.append(monsterElement('h4', 'endgame-sync-list-title', t('endgameSyncListTitle', { mode: t(ENDGAME_SYNC_MODE_LABEL[mode]), count: groups.length })));
  if (!groups.length) {
    list.append(monsterElement('p', 'endgame-sync-hint', t('endgameSyncNoGroups')));
    return;
  }
  for (const group of groups) {
    const key = `${mode}:${group.id}`;
    const local = endgameLocalGroup(mode, group.id);
    const details = monsterElement('details', `endgame-sync-group is-${group.status || 'unknown'}`);
    details.dataset.endgameGroup = key;
    details.open = es.openGroups.has(key);
    const head = monsterElement('summary', 'endgame-sync-group-head');
    const playable = group.stages.filter(stage => stage.status === 'playable').length;
    const title = monsterElement('span', 'endgame-sync-group-title');
    title.append(monsterElement('strong', '', endgameLocalText(local?.name) || t('endgameSyncGroupFallback', { id: group.id })));
    title.append(monsterElement('span', 'endgame-sync-group-meta', t('endgameSyncGroupMeta', { id: group.id, playable, total: group.stages.length })));
    head.append(title, endgameStatusBadge(group.status));
    details.append(head);
    if (group.reason) details.append(monsterElement('p', 'endgame-sync-reason', group.reason));
    const stages = monsterElement('ul', 'endgame-sync-stages');
    for (const stage of group.stages) {
      const row = monsterElement('li', `endgame-sync-stage is-${stage.status || 'unknown'}`);
      const copy = monsterElement('span', 'endgame-sync-stage-copy');
      copy.append(monsterElement('code', '', String(stage.id)));
      const name = endgameLocalStageName(local, stage.id);
      if (name) copy.append(monsterElement('span', 'endgame-sync-stage-name', name));
      row.append(copy, endgameStatusBadge(stage.status));
      if (stage.reason || stage.status === 'rejected') {
        row.append(monsterElement('p', 'endgame-sync-reason', stage.reason || t('endgameSyncNoReason')));
      }
      stages.append(row);
    }
    details.append(stages);
    list.append(details);
  }
}

function setupMonsterSettingsEvents() {
  document.getElementById('btn-endgame-sync')?.addEventListener('click', () => syncEndgameCatalog({ force: true }));
  document.getElementById('endgame-sync-status-list')?.addEventListener('toggle', event => {
    const details = event.target.closest?.('[data-endgame-group]');
    if (!details) return;
    if (details.open) state.endgameSync.openGroups.add(details.dataset.endgameGroup);
    else state.endgameSync.openGroups.delete(details.dataset.endgameGroup);
  }, true);
  document.querySelectorAll('[data-monster-mode]').forEach(button => {
    button.addEventListener('click', () => {
      state.monsterSettings.activeMode = button.dataset.monsterMode;
      renderMonsterSettings();
    });
  });
  const root = document.getElementById('monster-settings-view');
  root?.addEventListener('change', async event => {
    const picker = event.target.closest('[data-aa-round-picker]');
    if (!picker || picker.disabled) return;
    const editor = state.monsterSettings;
    if (editor.aaRoundSelectionBusy) return;
    const peakGroupId = picker.value ? Number(picker.value) : 0;
    if (peakGroupId) {
      const selected = editor.catalog?.modes?.aa?.find(group => Number(group.id) === peakGroupId);
      if (!selected) return;
      editor.groupId = String(selected.id);
      editor.stageId = String(selected.stages[0]?.id || '');
    } else {
      const defaultGroup = editor.catalog?.modes?.aa?.[0];
      if (defaultGroup) {
        editor.groupId = String(defaultGroup.id);
        editor.stageId = String(defaultGroup.stages[0]?.id || '');
      }
    }
    const previousSelection = editor.aaRoundSelection;
    editor.aaRoundSelectionBusy = true;
    editor.aaRoundSelectionError = '';
    editor.aaRoundSelectionErrorKey = '';
    editor.aaRoundSelection = peakGroupId ? { peak_group_id: peakGroupId } : null;
    renderMonsterSettings();
    try {
      const payload = peakGroupId ? { peak_group_id: peakGroupId } : { action: 'clear' };
      const result = await apiCall('/api/monster-settings/aa-round', 'POST', payload);
      editor.aaRoundSelection = result?.selection || null;
      editor.aaRoundSelectionLoaded = true;
      showToast(t(editor.aaRoundSelection ? 'monsterAaRoundSavedToast' : 'monsterAaRoundClearedToast'), 'success');
    } catch (error) {
      editor.aaRoundSelection = previousSelection;
      editor.aaRoundSelectionError = error.message;
      editor.aaRoundSelectionErrorKey = 'monsterAaRoundSaveError';
      showToast(t('monsterAaRoundSaveError', { error: error.message }), 'error');
    } finally {
      editor.aaRoundSelectionBusy = false;
      renderMonsterSettings();
    }
  });
  root?.addEventListener('click', event => {
    const clock = event.target.closest('[data-game-clock]');
    if (clock) {
      setGameClock(clock.dataset.gameClock, clock);
      return;
    }
    const groupCard = event.target.closest('[data-monster-group]');
    if (groupCard) {
      state.monsterSettings.groupId = groupCard.dataset.monsterGroup;
      state.monsterSettings.stageId = '';
      renderMonsterSettings();
      return;
    }
    const stageCard = event.target.closest('[data-monster-stage]');
    if (stageCard) {
      state.monsterSettings.stageId = stageCard.dataset.monsterStage;
      renderMonsterSettings();
    }
  });
  root?.addEventListener('input', event => {
    const input = event.target.closest('[data-custom-field]');
    if (!input) return;
    const monster = state.monsterSettings.waves[Number(input.dataset.waveIndex)]?.[Number(input.dataset.monsterIndex)];
    if (!monster) return;
    monster[input.dataset.customField] = input.value;
    setMonsterEditorStatus(monsterWavesFingerprint() === state.monsterSettings.savedFingerprint ? 'monsterCustomSaved' : 'monsterCustomUnsaved',
      monsterWavesFingerprint() === state.monsterSettings.savedFingerprint ? 'saved' : 'unsaved');
    updateMonsterEditorControls();
  });
  // A new enemy starts at the level of the last one.
  const newCustomEnemy = async () => {
    const editor = state.monsterSettings;
    const id = await openMonsterPicker(editor.catalog, 0);
    const level = editor.waves.flat().at(-1)?.level || '95';
    return id && { monster_id: String(id), level, max_hp: '' };
  };
  root?.addEventListener('click', async event => {
    const button = event.target.closest('[data-custom-action]');
    if (!button || button.disabled) return;
    const editor = state.monsterSettings;
    const waveIndex = Number(button.dataset.waveIndex);
    if (button.dataset.customAction === 'remove-wave') editor.waves.splice(waveIndex, 1);
    if (button.dataset.customAction === 'add-monster' && editor.waves[waveIndex]) {
      const enemy = await newCustomEnemy();
      if (!enemy) return;
      editor.waves[waveIndex].push(enemy);
    }
    if (button.dataset.customAction === 'pick-monster') {
      const monster = editor.waves[waveIndex]?.[Number(button.dataset.monsterIndex)];
      const id = monster && await openMonsterPicker(editor.catalog, monster.monster_id);
      if (!id) return;
      monster.monster_id = String(id);
    }
    if (button.dataset.customAction === 'remove-monster' && editor.waves[waveIndex]) editor.waves[waveIndex].splice(Number(button.dataset.monsterIndex), 1);
    renderMonsterCustomEditor();
    setMonsterEditorStatus(monsterWavesFingerprint() === editor.savedFingerprint ? 'monsterCustomSaved' : 'monsterCustomUnsaved',
      monsterWavesFingerprint() === editor.savedFingerprint ? 'saved' : 'unsaved');
  });
  root?.addEventListener('click', async event => {
    const button = event.target.closest('#monster-custom-add-wave, #monster-custom-reset, #monster-custom-save');
    if (!button || button.disabled) return;
    const editor = state.monsterSettings;
    if (button.id === 'monster-custom-add-wave') {
      const enemy = await newCustomEnemy();
      if (!enemy) return;
      editor.waves.push([enemy]);
      renderMonsterCustomEditor();
      setMonsterEditorStatus('monsterCustomUnsaved', 'unsaved');
      return;
    }
    if (button.id === 'monster-custom-reset') {
      editor.waves = [];
      renderMonsterCustomEditor();
      setMonsterEditorStatus('monsterCustomUnsaved', 'unsaved');
      return;
    }
    if (!state.fullFreesrData) return;
    const normalized = [];
    for (let waveIndex = 0; waveIndex < editor.waves.length; waveIndex++) {
      const wave = editor.waves[waveIndex];
      if (!wave.length) { setMonsterEditorStatus('monsterCustomEmptyWave', 'error', { number: waveIndex + 1 }); return; }
      const monsters = [];
      for (const monster of wave) {
        const monsterId = Number(monster.monster_id);
        const level = Number(monster.level);
        const maxHP = monster.max_hp === '' ? 0 : Number(monster.max_hp);
        if (!Number.isInteger(monsterId) || monsterId <= 0 || monsterId > 4294967295
          || !Number.isInteger(level) || level <= 0 || level > 4294967295
          || !Number.isInteger(maxHP) || maxHP < 0 || maxHP > MAX_MONSTER_HP) {
          setMonsterEditorStatus('monsterCustomInvalidEntry', 'error'); return;
        }
        monsters.push({ monster_id: monsterId, level, max_hp: maxHP });
      }
      normalized.push(monsters);
    }
    const config = state.fullFreesrData.battle_config || (state.fullFreesrData.battle_config = {});
    const previous = config.monsters;
    const previousStageId = config.stage_id;
    const previousScene = config.battle_scene_id;
    const previousBlessings = config.blessings;
    config.monsters = normalized;
    config.stage_id = Number(editor.customStage) || ROBIN_DEFAULT_STAGE_ID;
    if (editor.customScene) config.battle_scene_id = editor.customScene;
    else delete config.battle_scene_id;
    config.blessings = editor.customBlessings;
    button.disabled = true;
    try {
      await saveFreesrChangesToServer();
      toolSession.renew();
      editor.waves = readMonsterWaves(normalized);
      editor.savedFingerprint = monsterWavesFingerprint();
      renderMonsterCustomEditor();
      setMonsterEditorStatus('monsterCustomSaved', 'saved');
      showToast(t('monsterCustomSaveSuccess'), 'success');
    } catch (error) {
      if (previous === undefined) delete config.monsters;
      else config.monsters = previous;
      if (previousStageId === undefined) delete config.stage_id;
      else config.stage_id = previousStageId;
      if (previousScene === undefined) delete config.battle_scene_id;
      else config.battle_scene_id = previousScene;
      if (previousBlessings === undefined) delete config.blessings;
      else config.blessings = previousBlessings;
      await saveFreesrCache(state.fullFreesrData).catch(() => {});
      setMonsterEditorStatus('monsterCustomSaveError', 'error', { error: error.message });
      showToast(t('toastErrorMessage', { message: error.message }), 'error');
    } finally { updateMonsterEditorControls(); }
  });
}

/* ------------------------------------------------------------------ *
 * FireflyGo endgame room picker (Monster Setting)
 *
 * FireflyGO reads the room from battle_config (battle_type, stage_id,
 * blessings, cycle_count, monsters) and, for Anomaly Arbitration, from
 * extra_data.challenge.challenge_peak_group_id. The catalog is a compact
 * extract of the Firefly SrTools client tables (journey/endgame.json), so
 * this picker works offline and never calls the FireflyGo server.
 * ------------------------------------------------------------------ */

const FIREFLY_BATTLE_MODES = { MOC: 'moc', PF: 'pf', AS: 'as', PEAK: 'peak', HORIZ: 'horiz', CE: 'custom' };
const FIREFLY_SIDE_LABEL_KEYS = {
  firstNode: 'ffEndgameSideFirst',
  secondNode: 'ffEndgameSideSecond',
  thirdNode: 'ffEndgameSideThird'
};
const FIREFLY_PEAK_KIND_KEYS = {
  pre: 'ffEndgameStageKindPre',
  boss: 'ffEndgameStageKindBoss',
  hard: 'ffEndgameStageKindHard'
};

function fireflyModeFromBattleType(type) {
  return FIREFLY_BATTLE_MODES[String(type || '').toUpperCase()] || null;
}

function fireflyLocalizedText(names) {
  if (!names || typeof names !== 'object') return '';
  const lang = String(getCurrentLanguage() || 'en');
  return String(names[lang] || names.en || '').trim();
}

function defaultFireflyCustomSelection() {
  return {
    mode: 'custom',
    customWaves: [[{ monster_id: '', level: '80', amount: '1' }]],
    customCycle: 0,
    customStageId: 0
  };
}

function fireflyEndgameSelection(mode = state.fireflyEndgame.activeMode) {
  const editor = state.fireflyEndgame;
  if (!editor.selections[mode]) {
    editor.selections[mode] = mode === 'custom'
      ? defaultFireflyCustomSelection()
      : defaultEndgameSelection(editor.catalog, mode);
  }
  return editor.selections[mode];
}

function setFireflyEndgameStatus(key, statusState = 'info', vars = null) {
  const editor = state.fireflyEndgame;
  editor.statusKey = key || '';
  editor.statusState = statusState;
  editor.statusVars = vars;
  applyFireflyEndgameStatus();
}

// Re-renders the status line from the stored key. applyTranslations() resets
// [data-i18n] nodes to their static text, so every re-render has to restore the
// current status instead of leaving the "loading" fallback in place.
function applyFireflyEndgameStatus() {
  const editor = state.fireflyEndgame;
  const node = document.getElementById('ff-endgame-status');
  if (!node) return;
  node.dataset.state = editor.statusState || 'info';
  node.textContent = editor.statusKey ? t(editor.statusKey, editor.statusVars || undefined) : '';
}

function fireflyEndgameGroupLabel(group) {
  return [fireflyLocalizedText(group?.name), `#${group?.id ?? ''}`].filter(Boolean).join(' · ');
}

function fireflyEndgameLevelLabel(level) {
  if (level?.map) return [level.name, level.type].map(fireflyLocalizedText).filter(Boolean).join(' · ');
  return [
    level?.floor ? t('ffEndgameFloorValue', { floor: level.floor }) : '',
    `#${level?.id ?? ''}`
  ].filter(Boolean).join(' · ');
}

function makeFireflyMonsterChip(catalog, monsterId) {
  const info = monsterInfo(catalog, monsterId);
  const item = monsterElement('span', 'monster-settings-monster compact');
  const portrait = monsterElement('span', 'monster-settings-monster-portrait', '');
  if (info?.icon) {
    const image = document.createElement('img');
    image.src = localImage(info.icon);
    image.alt = '';
    image.loading = 'lazy';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('error', () => image.remove(), { once: true });
    portrait.append(image);
  }
  const copy = monsterElement('span', 'monster-settings-monster-copy');
  copy.append(monsterElement('strong', '', fireflyLocalizedText(info?.name) || `Monster ${monsterId}`));
  copy.append(monsterElement('code', '', String(monsterId)));
  item.append(portrait, copy);
  return item;
}

// Fetches assets/firefly-endgame.json once and seeds every mode with its
// newest season default.
async function ensureFireflyEndgameCatalog({ force = false } = {}) {
  const editor = state.fireflyEndgame;
  if (!force && editor.catalog) return editor.catalog;
  if (!force && editor.catalogPromise) return editor.catalogPromise;

  editor.catalogState = 'loading';
  editor.catalogError = '';
  setFireflyEndgameStatus('ffEndgameLoading', 'loading');
  renderFireflyEndgame();

  editor.catalogPromise = (async () => {
    try {
      // The content hash in the URL lets the browser cache this file
      // indefinitely and still pick up a new season the day it is synced.
      const res = await fetch(`${FIREFLY_ENDGAME_CATALOG_URL}?v=${assetVersion('firefly-endgame.json')}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const catalog = await res.json();
      editor.everyMonster = await loadMonsterList();
      editor.catalog = catalog;
      editor.catalogState = 'ready';
      for (const mode of ENDGAME_MODES) {
        if (mode === 'custom') continue;
        if (!editor.selections[mode]) editor.selections[mode] = defaultEndgameSelection(catalog, mode);
      }
      return catalog;
    } catch (error) {
      editor.catalog = null;
      editor.catalogState = 'error';
      editor.catalogError = error.message;
      return null;
    } finally {
      editor.catalogPromise = null;
    }
  })();

  const catalog = await editor.catalogPromise;
  if (catalog) {
    syncFireflyEndgameSelectionFromSave();
    setFireflyEndgameStatus('ffEndgameReady', 'saved');
  } else {
    setFireflyEndgameStatus('ffEndgameCatalogError', 'error', { error: editor.catalogError });
  }
  renderFireflyEndgame();
  return catalog;
}

// Opens the picker on the room already stored in battle_config so applying
// again does not silently move the player to another stage.
function syncFireflyEndgameSelectionFromSave() {
  const editor = state.fireflyEndgame;
  const catalog = editor.catalog;
  const config = state.fullFreesrData?.battle_config;
  if (!catalog || !config || typeof config !== 'object') return;

  // Servers without the mode keep a room of Isee's Odyssey as an ordinary battle.
  const mode = fireflyModeFromBattleType(config.battle_type)
    || (findSelectionByStageId(catalog, 'horiz', config.stage_id) && 'horiz');
  if (!mode) return;
  editor.activeMode = mode;

  if (mode === 'custom') {
    const waves = (Array.isArray(config.monsters) ? config.monsters : [])
      .map((wave) => (Array.isArray(wave) ? wave : [])
        .map((entry) => ({
          monster_id: String(entry?.monster_id ?? entry ?? ''),
          level: String(entry?.level ?? 80),
          amount: String(entry?.amount ?? 1),
          max_hp: Number(entry?.max_hp) > 0 ? String(entry.max_hp) : ''
        })))
      .filter((wave) => wave.length > 0);
    editor.selections.custom = {
      mode: 'custom',
      customWaves: waves.length ? waves : defaultFireflyCustomSelection().customWaves,
      customCycle: Number(config.cycle_count) || 0,
      customStageId: Number(config.stage_id) || 0
    };
    return;
  }

  const peakGroupId = mode === 'peak'
    ? Number(state.fireflyExtraData?.challenge?.challenge_peak_group_id) || 0
    : 0;
  const selection = findSelectionByStageId(catalog, mode, config.stage_id, peakGroupId);
  if (!selection) return;
  // Keep the saved file's buff pick; no matching blessing means none was picked.
  const options = resolveEndgameSelection(catalog, selection)?.stage?.buffOptions;
  if (options?.length) {
    const saved = (config.blessings || []).map((buff) => Number(buff?.id));
    selection.buffId = options.find((buff) => saved.includes(buff.id))?.id || 0;
  }
  editor.selections[mode] = selection;
}

async function loadFireflyEndgame() {
  // FireflyGo is push-only, so the picker reads the local snapshot instead of
  // asking the server. Fall back to the browser cache when nothing is loaded.
  if (!state.fullFreesrData) {
    try {
      let cached = await idbGet('gac_srtool_freesr_cache');
      if (!cached) {
        const raw = localStorage.getItem('gac_srtool_freesr_cache');
        if (raw) cached = JSON.parse(raw);
      }
      if (cached) state.fullFreesrData = cached;
    } catch (_) { /* Apply stays disabled without a snapshot. */ }
  }
  await ensureFireflyEndgameCatalog();
  renderFireflyEndgame();
}

function updateFireflyEndgameControls() {
  const editor = state.fireflyEndgame;
  const config = editor.catalog ? buildFireflyBattleConfig(editor.catalog, fireflyEndgameSelection()) : null;
  const canApply = Boolean(config && state.fullFreesrData);
  for (const id of ['ff-endgame-apply', 'ff-endgame-apply-sync']) {
    const button = document.getElementById(id);
    if (button) button.disabled = !canApply;
  }
  const reset = document.getElementById('ff-endgame-reset');
  if (reset) reset.disabled = !editor.catalog;
}

function renderFireflyEndgame() {
  const editor = state.fireflyEndgame;
  const root = document.getElementById('ff-endgame-view');
  const tabs = document.getElementById('ff-endgame-tabs');
  if (!root) return;
  if (!usesEndgamePicker()) {
    renderGacOdyssey();
    return;
  }

  const mode = ENDGAME_MODES.includes(editor.activeMode) ? editor.activeMode : 'moc';
  editor.activeMode = mode;

  if (tabs) {
    tabs.querySelectorAll('[data-ff-endgame-mode]').forEach((button) => {
      const selected = button.dataset.ffEndgameMode === mode;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-selected', String(selected));
    });
  }

  root.replaceChildren();
  if (!editor.catalog) {
    root.append(monsterElement('div', 'monster-settings-empty',
      editor.catalogState === 'error'
        ? t('ffEndgameCatalogError', { error: editor.catalogError || '' })
        : t('ffEndgameLoading')));
    updateFireflyEndgameControls();
    applyFireflyEndgameStatus();
    return;
  }

  if (mode === 'custom') renderFireflyCustomEditor(root);
  else renderFireflyRoomEditor(root, mode);
  if (state.serverMode === 'robin') root.append(renderSceneChoice());
  updateFireflyEndgameControls();
  applyFireflyEndgameStatus();
}

// GaCy GO's own page borrows this one room editor: its Calyx battles read
// battle_config, so the room works there as a custom encounter.
function renderGacOdyssey() {
  const root = document.getElementById('monster-settings-view');
  if (state.monsterSettings.activeMode !== 'horiz' || !root) return;
  const editor = state.fireflyEndgame;
  root.replaceChildren();
  if (!editor.catalog) {
    root.append(monsterElement('div', 'monster-settings-empty', t(editor.catalogState === 'error' ? 'ffEndgameCatalogError' : 'ffEndgameLoading', { error: editor.catalogError || '' })));
    // Loading draws this page again, so it must start only once.
    if (!['loading', 'error'].includes(editor.catalogState)) ensureFireflyEndgameCatalog();
    return;
  }
  editor.activeMode = 'horiz';
  root.append(monsterElement('p', 'form-hint', t('odysseyGacHint')));
  renderFireflyRoomEditor(root, 'horiz');
  const apply = monsterElement('button', 'btn btn-primary', t('odysseyUseRoom'));
  apply.type = 'button';
  apply.disabled = !state.fullFreesrData;
  apply.addEventListener('click', () => applyFireflyEndgame({ sync: canPushFreesr() }));
  root.append(apply);
}

function renderFireflyRoomEditor(root, mode) {
  const editor = state.fireflyEndgame;
  const catalog = editor.catalog;
  const selection = fireflyEndgameSelection(mode);
  const groups = groupList(catalog, mode).slice().sort((a, b) => Number(b.id) - Number(a.id));
  const resolved = resolveEndgameSelection(catalog, selection);
  const group = groups.find((entry) => Number(entry.id) === Number(selection.groupId)) || groups[0];
  if (group && Number(selection.groupId) !== Number(group.id)) selection.groupId = Number(group.id);

  const picker = monsterElement('section', 'ff-endgame-picker');

  const seasonField = monsterElement('label', 'ff-field');
  seasonField.append(monsterElement('span', 'form-label', t('ffEndgameSeason')));
  const season = monsterElement('select', 'form-input ff-endgame-select');
  season.id = 'ff-endgame-group';
  season.dataset.ffEndgameGroup = 'true';
  season.setAttribute('aria-label', t('ffEndgameSeason'));
  for (const entry of groups) {
    const option = document.createElement('option');
    option.value = String(entry.id);
    option.textContent = fireflyEndgameGroupLabel(entry);
    season.append(option);
  }
  season.value = selection.groupId == null ? '' : String(selection.groupId);
  seasonField.append(season);
  if (mode !== 'horiz') picker.append(seasonField);

  if (mode === 'peak') {
    const stages = Array.isArray(group?.stages) ? group.stages : [];
    selection.stageIndex = Math.min(Math.max(Number(selection.stageIndex) || 0, 0), Math.max(stages.length - 1, 0));
    // Stages take the full row under the season picker.
    const stageField = monsterElement('div', 'ff-field ff-endgame-stage-field');
    stageField.append(monsterElement('span', 'form-label', t('ffEndgameStage')));
    const stageGrid = monsterElement('div', 'monster-settings-stage-grid ff-endgame-stage-grid');
    stages.forEach((stage, index) => {
      const active = index === selection.stageIndex;
      const isBoss = stage.kind === 'boss' || stage.kind === 'hard';
      const card = monsterElement('button', `monster-settings-stage-card${active ? ' active' : ''}${isBoss ? ' is-boss' : ''}`);
      card.type = 'button';
      card.dataset.ffEndgameStage = String(index);
      card.setAttribute('aria-pressed', String(active));
      // Stage name first with the full width, the enemy it is named after under it.
      const copy = monsterElement('span', 'monster-settings-stage-copy');
      copy.append(monsterElement('strong', '', fireflyLocalizedText(stage.name) || t('ffEndgameStageValue', { id: stage.stageId })));
      copy.append(monsterElement('span', 'monster-settings-stage-meta',
        `${t(FIREFLY_PEAK_KIND_KEYS[stage.kind] || 'ffEndgameStageKindPre')} · ${t('monsterSettingsWaveCount', { count: stage.waves?.length || 0 })}`));
      card.append(copy);
      const boss = mainMonsterId(catalog, stage);
      if (boss) card.append(makeFireflyMonsterChip(catalog, boss));
      stageGrid.append(card);
    });
    stageField.append(stageGrid);
    picker.append(stageField);
  } else {
    const levels = (Array.isArray(group?.levels) ? group.levels : []).slice().sort((a, b) => Number(b.floor || b.id) - Number(a.floor || a.id));
    const levelField = monsterElement('label', 'ff-field');
    levelField.append(monsterElement('span', 'form-label', t('ffEndgameFloor')));
    const levelSelect = monsterElement('select', 'form-input ff-endgame-select');
    levelSelect.id = 'ff-endgame-level';
    levelSelect.dataset.ffEndgameLevel = 'true';
    levelSelect.setAttribute('aria-label', t('ffEndgameFloor'));
    for (const level of levels) {
      const option = document.createElement('option');
      option.value = String(level.id);
      option.textContent = fireflyEndgameLevelLabel(level);
      levelSelect.append(option);
    }
    let level = levels.find((entry) => Number(entry.id) === Number(selection.levelId));
    if (!level) level = levels[0] || null;
    selection.levelId = level ? Number(level.id) : null;
    levelSelect.value = selection.levelId == null ? '' : String(selection.levelId);
    levelField.append(levelSelect);
    // Isee's Odyssey picks its stage on the map instead.
    if (mode !== 'horiz') picker.append(levelField);

    const sides = Array.isArray(level?.sides) ? level.sides : [];
    if (!sides.some((side) => side.side === selection.side)) {
      selection.side = sides.find((side) => side.side === 'firstNode')?.side || sides[0]?.side || 'firstNode';
    }
    const sideField = monsterElement('div', 'ff-field ff-endgame-stage-field');
    // A stage of Isee's Odyssey has one side: nothing to choose.
    sideField.hidden = sides.length < 2;
    sideField.append(monsterElement('span', 'form-label', t('ffEndgameSide')));
    const sideRow = monsterElement('div', 'ff-endgame-sides');
    for (const side of sides) {
      const active = side.side === selection.side;
      const button = monsterElement('button', `ff-endgame-side${active ? ' active' : ''}`);
      button.type = 'button';
      button.dataset.ffEndgameSide = side.side;
      button.setAttribute('aria-pressed', String(active));
      button.append(monsterElement('span', 'ff-endgame-side-label', t(FIREFLY_SIDE_LABEL_KEYS[side.side] || 'ffEndgameSideFirst')));
      const boss = mainMonsterId(catalog, side);
      if (boss) button.append(makeFireflyMonsterChip(catalog, boss));
      sideRow.append(button);
    }
    sideField.append(sideRow);
    picker.append(sideField);
  }

  if (mode === 'horiz' && resolved.level) {
    const voyage = renderVoyage({
      levels: group.levels, current: resolved.level, text: fireflyLocalizedText, t, season: seasonField,
      rules: renderOdysseySeason(group, resolved.level), stage: renderOdysseyStage(group, resolved.level), crest: localImage(group.icon || ''),
      label: (level) => [fireflyEndgameLevelLabel(level), fireflyLocalizedText(monsterInfo(catalog, mainMonsterId(catalog, level.sides[0]))?.name)].filter(Boolean).join(' · '),
      face: (level) => localImage(monsterInfo(catalog, mainMonsterId(catalog, level.sides[0]))?.icon || ''),
      pick(id, focus) {
        selection.levelId = id;
        editor.voyageFocus = focus;
        renderFireflyEndgame();
      }
    });
    root.append(voyage);
    // The panel is measured once it is on the page.
    requestAnimationFrame(() => {
      showStop(voyage, editor.voyageFocus);
      editor.voyageFocus = '';
    });
  } else root.append(picker);

  const toggles = monsterElement('div', 'ff-endgame-toggles');
  if (selection.mode === 'peak' && resolved.stage?.buffOptions?.length) {
    const field = monsterElement('div', 'ff-field ff-endgame-stage-field');
    field.append(monsterElement('span', 'form-label', t('ffEndgameBuffChoice')));
    const row = monsterElement('div', 'ff-endgame-sides');
    const picked = selectedBuffId(resolved.stage, selection);
    for (const buff of [...resolved.stage.buffOptions, { id: 0 }]) {
      const button = monsterElement('button', `ff-endgame-side${buff.id === picked ? ' active' : ''}`);
      button.type = 'button';
      button.dataset.ffEndgameBuff = String(buff.id);
      button.setAttribute('aria-pressed', String(buff.id === picked));
      button.append(monsterElement('span', 'ff-endgame-side-label', buff.id ? fireflyLocalizedText(buff.name) : t('ffEndgameBuffNone')));
      if (buff.id) button.append(monsterElement('span', 'ff-endgame-side-sub', fireflyLocalizedText(buff.desc)));
      row.append(button);
    }
    field.append(row);
    picker.append(field);
  }

  if (mode === 'horiz' && group) {
    root.append(renderOdysseyTeam(group, resolved.level));
  }

  // RobinSR and ppSR leave the cycles of an Odyssey stage to the game (js/robin.js).
  const cyclesByGame = mode === 'horiz' && state.serverMode === 'robin';
  // Back on another server the visitor's own choice counts again.
  if (cyclesByGame !== Boolean(selection.cyclesByGame)) Object.assign(selection, { cyclesByGame, useCycle: !cyclesByGame });
  if (!cyclesByGame) toggles.append(makeFireflyToggle('cycle', t('ffEndgameUseCycle'), selection.useCycle !== false));
  toggles.append(makeFireflyToggle('buff', t('ffEndgameUseBuff'), selection.useBuff !== false));
  root.append(toggles);
  if (mode === 'horiz' && !cyclesByGame) root.append(monsterElement('p', 'form-hint', t('odysseyCycleNote')));

  root.append(renderFireflyEndgamePreview(resolved, selection));
}

/** Who the season keeps out, who may come in spite of it, who has a Fortune, and how a run starts. */
function renderOdysseySeason(group, level) {
  const list = monsterElement('dl', 'voyage-rules');
  const row = (label, hint, content) => {
    const cell = monsterElement('dd');
    cell.append(...content);
    const term = monsterElement('dt', '', label);
    if (hint) term.append(monsterElement('small', '', hint));
    list.append(term, cell);
  };
  const faces = (ids, note = () => '') => ids.map((id) => {
    const { name } = getAvatarInfo(Number(id));
    const face = monsterElement('span', 'voyage-face');
    face.title = [name, note(id)].filter(Boolean).join(' · ');
    face.setAttribute('role', 'img');
    face.setAttribute('aria-label', face.title);
    face.innerHTML = characterFace(Number(id));
    if (note(id)) face.append(monsterElement('small', '', String(group.lucky[id])));
    return face;
  });
  const ban = (name, icon) => {
    const chip = monsterElement('span', 'voyage-ban');
    chip.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M4.5 4.5l11 11"/></svg>${icon}<b>${escapeHtml(name)}</b>`;
    return chip;
  };
  const banned = [
    ...group.elements.map((name) => ban(translateElement(name), getElementIconHtml(name, 20))),
    ...group.paths.map((name) => ban(translatePath(name), getPathIconHtml(name, 20)))
  ];
  if (banned.length) row(t('odysseyRulesTitle'), t('odysseyBanned'), banned);
  if (group.guests.length) row(t('odysseySpecial'), t('odysseyExempt'), faces(group.guests));
  const lucky = Object.keys(group.lucky || {}).sort((a, b) => group.lucky[a] - group.lucky[b]);
  if (lucky.length) row(t('odysseyFortuneFaces'), t('odysseyFortuneHint'), faces(lucky, (id) => t('skillLevelShort', { level: group.lucky[id] })));
  const notes = monsterElement('ul', 'voyage-notes');
  notes.append(...[t('odysseyDeploy', { min: level.party[0] }), t('odysseyTwice'), t('odysseySupport')].map((line) => monsterElement('li', '', line)));
  row(t('odysseyPrecautions'), '', [notes]);
  return list;
}

const ODYSSEY_LABEL_KEYS = { AoE: 'odysseyLabelAoe', Break: 'odysseyLabelBreak', ContraBreak: 'odysseyLabelContraBreak', DoT: 'odysseyLabelDot', BasicAtk: 'odysseyLabelBasic' };

/** The panel of the open stage: what it recommends, its enemies by wave, its goals. */
function renderOdysseyStage(group, level) {
  const { catalog } = state.fireflyEndgame;
  const side = level.sides[0];
  const { kind } = odysseyRoute(group.levels.filter((other) => Math.floor(other.floor / 100) === Math.floor(level.floor / 100))).find((stop) => stop.level.id === level.id);
  const panel = monsterElement('aside', `voyage-stage is-${kind}`);
  panel.setAttribute('aria-label', fireflyLocalizedText(level.name));

  const head = monsterElement('header', 'voyage-stage-head');
  const title = monsterElement('div');
  title.append(monsterElement('h3', '', fireflyLocalizedText(level.name)), monsterElement('small', '', fireflyLocalizedText(level.type)));
  head.append(stageEmblem(kind), title);
  const labels = monsterElement('div', 'voyage-labels');
  for (const label of stageLabels(level)) {
    const name = ODYSSEY_LABEL_KEYS[label] ? t(ODYSSEY_LABEL_KEYS[label]) : labelIcon(label) ? translatePath(label) : translateElement(label);
    const tag = monsterElement('span', 'voyage-label');
    tag.innerHTML = labelIcon(label) ? `<img src="${localImage(labelIcon(label))}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : getElementIconHtml(label, 18);
    tag.append(name);
    labels.append(tag);
  }
  panel.append(head);

  const portrait = (id, className) => {
    const info = monsterInfo(catalog, id);
    const face = monsterElement('span', className);
    face.title = `${fireflyLocalizedText(info?.name) || id} · ${id}`;
    if (info?.icon) {
      const image = document.createElement('img');
      Object.assign(image, { src: localImage(info.icon), alt: '', loading: 'lazy', referrerPolicy: 'no-referrer' });
      image.addEventListener('error', () => image.remove(), { once: true });
      face.append(image);
    }
    return face;
  };
  const weakIcons = (elements) => {
    const icons = monsterElement('span', 'voyage-weak');
    icons.innerHTML = elements.map((element) => getElementIconHtml(element, 20)).join('');
    return icons;
  };
  if (level.weak.length) {
    const weak = weakIcons(level.weak);
    weak.prepend(monsterElement('small', '', t('odysseyWeakTitle')));
    labels.append(weak);
  }
  if (labels.childElementCount) panel.append(labels);

  const boss = mainMonsterId(catalog, side);
  const bossInfo = monsterInfo(catalog, boss);
  const card = monsterElement('div', 'voyage-enemy');
  const copy = monsterElement('div');
  copy.append(monsterElement('strong', '', fireflyLocalizedText(bossInfo?.name) || String(boss)), monsterElement('small', '', t('monsterSettingsLevel', { level: side.level })));
  if (bossInfo?.weak?.length) copy.append(weakIcons(bossInfo.weak));
  card.append(portrait(boss, 'voyage-enemy-face'), copy);
  panel.append(card);

  const block = (name, ...content) => {
    const section = monsterElement('section', 'voyage-block');
    section.append(monsterElement('h4', '', name), ...content);
    panel.append(section);
  };
  block(t('odysseyEnemies'), ...side.waves.map((wave, index) => {
    const row = monsterElement('div', 'voyage-wave');
    row.append(monsterElement('span', '', t('monsterSettingsWave', { number: index + 1 })), ...wave.map((id) => {
      const face = portrait(id, 'voyage-foe');
      face.setAttribute('role', 'img');
      face.setAttribute('aria-label', face.title);
      return face;
    }));
    return row;
  }));
  const goals = monsterElement('ul', 'voyage-goals');
  goals.append(...level.goals.map((goal) => {
    const item = monsterElement('li');
    item.append(stageStar(), fireflyLocalizedText(goal));
    return item;
  }));
  if (level.goals.length) block(t('odysseyGoals'), goals);
  if (level.buffs.length) block(t('odysseyEffects'), monsterElement('p', '', level.buffs.map((buff) => fireflyLocalizedText(buff.name)).join(', ')));
  return panel;
}

// --- Isee's Odyssey: a team whose members carry their own enhancement ---
const ODYSSEY_KEY = 'gac_srtool_odyssey';
const ODYSSEY_ROLE_KEYS = { DPS: 'journeyRoleDps', Assist: 'journeyRoleAssist', Healer: 'journeyRoleHealer' };

function savedOdyssey() {
  try {
    return JSON.parse(localStorage.getItem(ODYSSEY_KEY)) || null;
  } catch {
    return null;
  }
}

// The save as a server should get it, with the enhancements of the team.
const withTeamBuffs = (freesr) => withOdyssey(freesr, savedOdyssey(), state.serverMode === 'gac' ? GAC_FIXED : []);

function saveOdysseyTeam(group, team, free) {
  const pack = packOdyssey(group, team, free);
  localStorage.setItem(ODYSSEY_KEY, JSON.stringify(pack));
  renderFireflyEndgame();
  // The room is in use: the server should have the new levels as well.
  if (pack.stages.includes(Number(state.fullFreesrData?.battle_config?.stage_id))) tryPushOrCacheFreesr();
}

function renderOdysseyTeam(group, stage) {
  const { team = [], free = false } = savedOdyssey() || {};
  const used = team.reduce((sum, member) => sum + member.level, 0);
  const limit = enhancementLimit(group, stage);
  const save = (members, freely = free) => saveOdysseyTeam(group, members, freely);
  const change = (id, values) => save(team.map((member) => (member.id === id ? { ...member, ...values } : member)));
  const text = (tier) => (tier ? fireflyLocalizedText(tier.desc) : t('odysseyNone'));
  const pick = (label, options, value, onPick) => {
    const field = monsterElement('label', 'ff-field');
    const select = monsterElement('select', 'form-input');
    select.append(...options.map(([key, name]) => new Option(name, key)));
    select.value = String(value);
    select.addEventListener('change', () => onPick(select.value));
    field.append(monsterElement('span', 'form-label', label), select);
    return field;
  };

  const section = monsterElement('section', 'ff-journey');
  const head = monsterElement('div', 'odyssey-head');
  head.append(monsterElement('h3', 'monster-settings-picker-title', t('odysseyTeam')),
    monsterElement('strong', !free && used > limit ? 'odyssey-over' : '', t(free ? 'odysseyLevelsFree' : 'odysseyLevelsUsed', { count: used, limit })));
  const modes = monsterElement('div', 'odyssey-modes');
  modes.setAttribute('role', 'group');
  for (const [value, key] of [[false, 'odysseyModeGame'], [true, 'odysseyModeFree']]) {
    const button = monsterElement('button', 'btn btn-sm btn-secondary', t(key));
    button.type = 'button';
    button.setAttribute('aria-pressed', String(free === value));
    button.addEventListener('click', () => save(team, value));
    modes.append(button);
  }
  section.append(head, modes, monsterElement('p', 'form-hint', t(free ? 'odysseyFreeHint' : 'odysseyGameHint', { limit })));
  if (!free && used > limit) section.append(monsterElement('p', 'odyssey-over', t('odysseyOver', { count: used - limit })));

  const grid = monsterElement('div', 'odyssey-team');
  for (const member of team) {
    const info = getAvatarInfo(member.id);
    const { enhancement, fortune } = memberTiers(group, member);
    const card = monsterElement('article', 'odyssey-member');
    const title = monsterElement('header', 'odyssey-member-head');
    title.innerHTML = `${characterFace(member.id)}<span><strong>${escapeHtml(info.name)}</strong><small>${escapeHtml(`${info.element} · ${info.path}`)}</small></span>`;
    const remove = monsterElement('button', 'btn btn-sm btn-secondary', '✕');
    remove.type = 'button';
    remove.setAttribute('aria-label', t('odysseyRemove', { name: info.name }));
    remove.addEventListener('click', () => save(team.filter((entry) => entry !== member)));
    title.append(remove);
    const fields = monsterElement('div', 'odyssey-fields');
    fields.append(
      pick(t('odysseyRole'), [...(member.role ? [] : [['', t('odysseyRolePick')]]), ...ODYSSEY_ROLES.map((role) => [role, t(ODYSSEY_ROLE_KEYS[role])])], member.role, (role) => change(member.id, { role })),
      pick(t('odysseyEnhancement'), Array.from({ length: (free ? 15 : Math.min(15, Math.max(member.level, member.level + limit - used))) + 1 }, (_, level) => [String(level), level ? t('skillLevelShort', { level }) : t('journeyOff')]), member.level, (level) => change(member.id, { level: Number(level) }))
    );
    card.append(title, fields, monsterElement('p', 'odyssey-effect', text(enhancement)));
    if (state.serverMode === 'gac' && GAC_FIXED.includes(member.id)) card.append(monsterElement('p', 'odyssey-effect odyssey-over', t('odysseyGacFixed')));
    if (fortune) card.append(monsterElement('p', 'odyssey-effect', `${t('odysseyFortune', { level: fortune.level })}: ${text(fortune)}`));
    grid.append(card);
  }
  if (team.length < 4) {
    const add = monsterElement('button', 'odyssey-add', `+ ${t('odysseyAdd')}`);
    add.type = 'button';
    add.addEventListener('click', async () => {
      const id = await pickCharacter({ title: t('odysseyAdd'), ids: Object.keys(AVATAR_METADATA).map(Number).filter((key) => !team.some((member) => member.id === key)) });
      if (id) save([...team, { id, role: roleOf(id), level: 0 }]);
    });
    grid.append(add);
  }
  section.append(grid);

  const working = state.serverMode === 'gac' ? team.filter((member) => !GAC_FIXED.includes(member.id)) : team;
  const received = team.map((member) => [member, effectsOn(group, working, member.id)]).filter(([, effects]) => effects.length);
  if (received.length) {
    section.append(monsterElement('h3', 'monster-settings-picker-title', t('odysseyReceived')));
    const list = monsterElement('dl', 'odyssey-received');
    for (const [member, effects] of received) {
      list.append(monsterElement('dt', '', getAvatarInfo(member.id).name));
      const cell = monsterElement('dd');
      cell.append(...effects.map(({ from, tier }) => monsterElement('p', '',
        `${text(tier)}${from === member.id ? '' : ` (${getAvatarInfo(from).name})`}`)));
      list.append(cell);
    }
    section.append(list);
  }

  const lucky = monsterElement('details', 'odyssey-lucky');
  lucky.append(monsterElement('summary', '', t('odysseyFortuneList')));
  const faces = monsterElement('div', 'odyssey-faces');
  faces.innerHTML = Object.entries(group.lucky || {}).sort((a, b) => b[1] - a[1])
    .map(([id, level]) => `<span>${characterFace(Number(id))}${escapeHtml(getAvatarInfo(Number(id)).name)} <small>${escapeHtml(t('skillLevelShort', { level }))}</small></span>`).join('');
  lucky.append(faces);
  section.append(lucky);
  return section;
}

function makeFireflyToggle(kind, label, checked) {
  const wrapper = monsterElement('label', 'ff-toggle');
  wrapper.append(monsterElement('span', '', label));
  const switchWrap = monsterElement('span', 'switch');
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.checked = checked;
  input.dataset.ffEndgameToggle = kind;
  input.setAttribute('aria-label', label);
  switchWrap.append(input, monsterElement('span', 'slider'));
  wrapper.append(switchWrap);
  return wrapper;
}

function renderFireflyEndgamePreview(resolved, selection) {
  const catalog = state.fireflyEndgame.catalog;
  const config = buildFireflyBattleConfig(catalog, selection);
  const section = monsterElement('section', 'ff-endgame-preview');
  section.append(monsterElement('h3', 'monster-settings-picker-title', t('ffEndgamePreview')));
  if (!config) {
    section.append(monsterElement('div', 'monster-settings-empty', t('ffEndgameNoStages')));
    return section;
  }

  const summary = summarizeEndgameSelection(catalog, selection);
  const meta = monsterElement('div', 'monster-settings-meta');
  meta.append(monsterElement('span', 'monster-settings-badge', config.battle_type));
  meta.append(monsterElement('span', '', t('ffEndgameStageId', { id: config.stage_id })));
  if (summary?.stageLevel) meta.append(monsterElement('span', '', t('monsterSettingsLevel', { level: summary.stageLevel })));
  meta.append(monsterElement('span', '', t('monsterSettingsWaveCount', { count: config.monsters.length })));
  meta.append(monsterElement('span', '', t('ffEndgameCycles', { count: config.cycle_count })));
  meta.append(monsterElement('span', '', t('ffEndgameBlessings', { count: config.blessings.length })));
  section.append(meta);

  config.monsters.forEach((wave, index) => {
    const row = monsterElement('div', 'monster-settings-wave');
    row.append(monsterElement('strong', '', t('monsterSettingsWave', { number: index + 1 })));
    const list = monsterElement('div', 'monster-settings-monsters');
    for (const monster of wave) list.append(makeFireflyMonsterChip(catalog, monster.monster_id));
    row.append(list);
    section.append(row);
  });
  return section;
}

// Says the highest HP in the name of the field, and brings a higher number down to it.
const maxHpLabel = () => `${t('monsterCustomMaxHP')} · ${t('monsterMaxHpLimit', { max: MAX_MONSTER_HP.toLocaleString('en-US') })}`;

function limitMaxHp(field) {
  const input = field.querySelector('input');
  Object.assign(input, { min: '0', max: String(MAX_MONSTER_HP) });
  input.addEventListener('change', () => {
    if (Number(input.value) <= MAX_MONSTER_HP) return;
    input.value = String(MAX_MONSTER_HP);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  return field;
}

function makeFireflyCustomInput(field, waveIndex, monsterIndex, value, label, type = 'text') {
  const wrapper = monsterElement('label', 'ff-field');
  wrapper.append(monsterElement('span', 'form-label', label));
  const input = document.createElement('input');
  input.type = type;
  input.className = 'form-input';
  if (type === 'number') {
    input.min = '1';
    input.step = '1';
  }
  input.value = value == null ? '' : String(value);
  input.dataset.ffCustomField = field;
  input.dataset.waveIndex = String(waveIndex);
  input.dataset.monsterIndex = String(monsterIndex);
  input.setAttribute('aria-label', label);
  wrapper.append(input);
  return wrapper;
}

function refreshFireflyCustomSummary() {
  const node = document.getElementById('ff-endgame-custom-summary');
  if (!node) return;
  const summary = summarizeEndgameSelection(state.fireflyEndgame.catalog, fireflyEndgameSelection('custom'));
  if (!summary) {
    node.textContent = t('ffEndgameNoStages');
    return;
  }
  node.textContent = [
    t('monsterSettingsWaveCount', { count: summary.waveCount }),
    t('ffEndgameMonsterCount', { count: summary.monsterCount }),
    t('ffEndgameCycles', { count: summary.cycleCount })
  ].join(' · ');
}

function renderFireflyCustomEditor(root) {
  const editor = state.fireflyEndgame;
  const catalog = editor.catalog;
  const selection = fireflyEndgameSelection('custom');
  if (!Array.isArray(selection.customWaves) || selection.customWaves.length === 0) {
    selection.customWaves = defaultFireflyCustomSelection().customWaves;
  }

  root.append(monsterElement('p', 'card-subtitle', t(endgameTextKey('CustomDescription'))));

  const pickerCatalog = withAllMonsters(challengeCatalogFromEndgame(catalog), editor.everyMonster);
  const list = monsterElement('div', 'ff-endgame-custom-waves');
  selection.customWaves.forEach((wave, waveIndex) => {
    const card = monsterElement('article', 'monster-settings-battle');
    const heading = monsterElement('div', 'monster-settings-encounter-heading');
    heading.append(monsterElement('h4', '', t('monsterSettingsWave', { number: waveIndex + 1 })));
    const removeWave = monsterElement('button', 'btn btn-secondary btn-sm', t('ffEndgameRemoveWave'));
    removeWave.type = 'button';
    removeWave.dataset.ffCustomAction = 'remove-wave';
    removeWave.dataset.waveIndex = String(waveIndex);
    heading.append(removeWave);
    card.append(heading);

    wave.forEach((monster, monsterIndex) => {
      const row = monsterElement('div', 'ff-endgame-custom-row');
      row.append(makeMonsterChoice(monster.monster_id, pickerCatalog,
        { ffCustomAction: 'pick-monster', waveIndex, monsterIndex },
        { ffCustomField: 'monster_id', waveIndex, monsterIndex }));
      row.append(makeFireflyCustomInput('level', waveIndex, monsterIndex, monster.level, t('ffEndgameMonsterLevel'), 'number'));
      row.append(makeFireflyCustomInput('amount', waveIndex, monsterIndex, monster.amount, t('ffEndgameMonsterAmount'), 'number'));
      const maxHp = makeFireflyCustomInput('max_hp', waveIndex, monsterIndex, monster.max_hp, maxHpLabel(), 'number');
      maxHp.querySelector('input').placeholder = t('monsterCustomNaturalHP');
      row.append(limitMaxHp(maxHp));
      const remove = monsterElement('button', 'btn btn-secondary btn-sm ff-endgame-remove', '');
      remove.innerHTML = '<svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      remove.type = 'button';
      remove.title = t('ffEndgameRemoveMonster');
      remove.setAttribute('aria-label', t('ffEndgameRemoveMonster'));
      remove.dataset.ffCustomAction = 'remove-monster';
      remove.dataset.waveIndex = String(waveIndex);
      remove.dataset.monsterIndex = String(monsterIndex);
      row.append(remove);
      card.append(row);
    });

    const addMonster = monsterElement('button', 'btn btn-secondary btn-sm', `${t('ffEndgameAddMonster')}`);
    addMonster.type = 'button';
    addMonster.dataset.ffCustomAction = 'add-monster';
    addMonster.dataset.waveIndex = String(waveIndex);
    card.append(addMonster);
    list.append(card);
  });
  root.append(list);

  const actions = monsterElement('div', 'ff-endgame-custom-actions');
  const addWave = monsterElement('button', 'btn btn-secondary', `${t('ffEndgameAddWave')}`);
  addWave.type = 'button';
  addWave.dataset.ffCustomAction = 'add-wave';
  actions.append(addWave);

  const cycleField = monsterElement('label', 'ff-field');
  cycleField.append(monsterElement('span', 'form-label', t('ffEndgameCycleCount')));
  const cycleInput = document.createElement('input');
  cycleInput.type = 'number';
  cycleInput.min = '0';
  cycleInput.step = '1';
  cycleInput.className = 'form-input';
  cycleInput.value = String(selection.customCycle ?? 0);
  cycleInput.dataset.ffCustomCycle = 'true';
  cycleInput.setAttribute('aria-label', t('ffEndgameCycleCount'));
  cycleField.append(cycleInput);
  actions.append(cycleField);

  // The stage id decides the rules of the battle, not its scene. None leaves the
  // choice to the server (RobinSR-style servers get their default stage).
  const stageField = monsterElement('div', 'ff-field stage-field');
  stageField.append(monsterElement('span', 'form-label', t('ffEndgameCustomStage')),
    makeStageChoice(challengeCatalogFromEndgame(catalog), selection.customStageId, t('ffEndgameCustomStagePlaceholder'), (id) => {
      selection.customStageId = id;
      updateFireflyEndgameControls();
    }));
  actions.append(stageField);
  root.append(actions);
  root.append(monsterElement('p', 'card-subtitle', t('ffEndgameCustomStageHint')));

  const summary = monsterElement('div', 'ff-endgame-summary');
  summary.id = 'ff-endgame-custom-summary';
  root.append(summary);
  refreshFireflyCustomSummary();
}

async function handleFireflyCustomAction(button) {
  const selection = fireflyEndgameSelection('custom');
  const waveIndex = Number(button.dataset.waveIndex);
  const monsterIndex = Number(button.dataset.monsterIndex);
  const action = button.dataset.ffCustomAction;
  const wave = selection.customWaves[waveIndex];
  const current = action === 'pick-monster' ? wave?.[monsterIndex] : null;
  let picked = null;
  if (['add-wave', 'add-monster', 'pick-monster'].includes(action)) {
    picked = await openMonsterPicker(withAllMonsters(challengeCatalogFromEndgame(state.fireflyEndgame.catalog), state.fireflyEndgame.everyMonster), current?.monster_id);
    if (!picked) return;
  }
  const enemy = { monster_id: String(picked), level: selection.customWaves.flat().at(-1)?.level || '80', amount: '1' };
  if (action === 'add-wave') selection.customWaves.push([enemy]);
  if (current) current.monster_id = String(picked);
  if (action === 'remove-wave') selection.customWaves.splice(waveIndex, 1);
  if (action === 'add-monster' && wave) wave.push(enemy);
  if (action === 'remove-monster' && selection.customWaves[waveIndex]) {
    selection.customWaves[waveIndex].splice(monsterIndex, 1);
  }
  if (!selection.customWaves.length) selection.customWaves = defaultFireflyCustomSelection().customWaves;
  renderFireflyEndgame();
}

async function applyFireflyEndgame({ sync = false } = {}) {
  const editor = state.fireflyEndgame;
  const selection = fireflyEndgameSelection();
  const config = buildFireflyBattleConfig(editor.catalog, selection);
  if (!config) {
    setFireflyEndgameStatus('ffEndgameApplyError', 'error');
    showToast(t('ffEndgameApplyError'), 'error');
    return;
  }
  if (!state.fullFreesrData) {
    state.fullFreesrData = { avatars: {}, lightcones: [], relics: [] };
  }

  config.battle_type = selection.mode === 'horiz' ? battleTypeForServer('horiz', state.serverMode) : config.battle_type;
  state.fullFreesrData.battle_config = config;
  // extra_data.challenge only exists on FireflyGo.
  if (selection.mode === 'peak' && modeSupports('extraData', state.serverMode)) {
    const extra = normalizeExtraData(state.fireflyExtraData) || normalizeExtraData(FIREFLY_EXTRA_FALLBACK);
    if (extra) {
      extra.challenge = buildFireflyChallenge(selection, extra.challenge);
      state.fireflyExtraData = extra;
      persistFireflyExtra(extra);
      renderFireflyExtras({ force: true });
    }
  }

  setFireflyEndgameStatus('ffEndgameSaving', 'loading');
  try {
    if (sync) await saveFreesrChangesToServer();
    else await saveFreesrCache(state.fullFreesrData);
    const doneKey = sync ? endgameTextKey('Synced') : 'ffEndgameSaved';
    setFireflyEndgameStatus(doneKey, 'saved');
    showToast(t(doneKey), 'success');
  } catch (error) {
    setFireflyEndgameStatus('ffEndgameSyncError', 'error', { error: error.message });
    showToast(t('ffEndgameSyncError', { error: error.message }), 'error');
  }
  renderFireflyEndgame();
}

function resetFireflyEndgame() {
  const editor = state.fireflyEndgame;
  const mode = editor.activeMode;
  editor.selections[mode] = mode === 'custom'
    ? defaultFireflyCustomSelection()
    : defaultEndgameSelection(editor.catalog, mode);
  setFireflyEndgameStatus('ffEndgameResetDone', 'info');
  renderFireflyEndgame();
}

function setupFireflyEndgameEvents() {
  for (const id of ['monster-settings-firefly', 'monster-settings-view']) {
    const section = document.getElementById(id);
    if (section) bindFireflyEndgameEvents(section);
  }
}

function bindFireflyEndgameEvents(section) {
  section.addEventListener('click', (event) => {
    const modeButton = event.target.closest('[data-ff-endgame-mode]');
    if (modeButton) {
      state.fireflyEndgame.activeMode = modeButton.dataset.ffEndgameMode;
      renderFireflyEndgame();
      return;
    }

    const stageButton = event.target.closest('[data-ff-endgame-stage]');
    if (stageButton) {
      fireflyEndgameSelection('peak').stageIndex = Number(stageButton.dataset.ffEndgameStage) || 0;
      renderFireflyEndgame();
      return;
    }

    const buffButton = event.target.closest('[data-ff-endgame-buff]');
    if (buffButton) {
      fireflyEndgameSelection().buffId = Number(buffButton.dataset.ffEndgameBuff);
      renderFireflyEndgame();
      return;
    }

    const sideButton = event.target.closest('[data-ff-endgame-side]');
    if (sideButton) {
      fireflyEndgameSelection().side = sideButton.dataset.ffEndgameSide;
      renderFireflyEndgame();
      return;
    }

    const customAction = event.target.closest('[data-ff-custom-action]');
    if (customAction) {
      handleFireflyCustomAction(customAction);
      return;
    }

    if (event.target.closest('#ff-endgame-reset')) {
      resetFireflyEndgame();
      return;
    }
    if (event.target.closest('#ff-endgame-apply')) {
      applyFireflyEndgame({ sync: false });
      return;
    }
    if (event.target.closest('#ff-endgame-apply-sync')) {
      applyFireflyEndgame({ sync: true });
    }
  });

  section.addEventListener('change', (event) => {
    const groupSelect = event.target.closest('[data-ff-endgame-group]');
    if (groupSelect) {
      const selection = fireflyEndgameSelection();
      const groupId = Number(groupSelect.value) || null;
      const group = groupList(state.fireflyEndgame.catalog, selection.mode)
        .find((entry) => Number(entry.id) === Number(groupId));
      selection.groupId = group ? Number(group.id) : groupId;
      selection.stageIndex = 0;
      if (selection.mode !== 'peak') {
        const levels = (Array.isArray(group?.levels) ? group.levels : [])
          .slice().sort((a, b) => Number(b.floor || b.id) - Number(a.floor || a.id));
        const level = levels[0] || null;
        selection.levelId = level ? Number(level.id) : null;
        const sides = Array.isArray(level?.sides) ? level.sides : [];
        selection.side = sides.find((side) => side.side === 'firstNode')?.side || sides[0]?.side || 'firstNode';
      }
      renderFireflyEndgame();
      return;
    }

    const levelSelect = event.target.closest('[data-ff-endgame-level]');
    if (levelSelect) {
      const selection = fireflyEndgameSelection();
      const levelId = Number(levelSelect.value) || null;
      const group = groupList(state.fireflyEndgame.catalog, selection.mode)
        .find((entry) => Number(entry.id) === Number(selection.groupId));
      const level = (group?.levels || []).find((entry) => Number(entry.id) === Number(levelId)) || null;
      selection.levelId = level ? Number(level.id) : null;
      const sides = Array.isArray(level?.sides) ? level.sides : [];
      selection.side = sides.find((side) => side.side === selection.side)?.side || sides[0]?.side || 'firstNode';
      renderFireflyEndgame();
      return;
    }

    const toggle = event.target.closest('[data-ff-endgame-toggle]');
    if (toggle) {
      const selection = fireflyEndgameSelection();
      if (toggle.dataset.ffEndgameToggle === 'cycle') selection.useCycle = toggle.checked;
      if (toggle.dataset.ffEndgameToggle === 'buff') selection.useBuff = toggle.checked;
      renderFireflyEndgame();
    }
  });

  section.addEventListener('input', (event) => {
    const cycleInput = event.target.closest('[data-ff-custom-cycle]');
    if (cycleInput) {
      fireflyEndgameSelection('custom').customCycle = Number(cycleInput.value) || 0;
      updateFireflyEndgameControls();
      refreshFireflyCustomSummary();
      return;
    }

    const input = event.target.closest('[data-ff-custom-field]');
    if (!input) return;
    const selection = fireflyEndgameSelection('custom');
    const wave = selection.customWaves[Number(input.dataset.waveIndex)];
    const monster = wave?.[Number(input.dataset.monsterIndex)];
    if (!monster) return;
    monster[input.dataset.ffCustomField] = input.value;
    updateFireflyEndgameControls();
    refreshFireflyCustomSummary();
  });
}

// Load Persistent / Character Path Settings (GaC persistent vs Firefly data-in-game)
async function loadPersistentSettings() {
  if (isRobinLikeMode()) return;

  if (state.serverMode === 'firefly') {
    // Firefly uses data-in-game.json char_path { main, march_7 }
    let dg = state.dataGameData;
    if (!dg) {
      dg = await idbGet('gac_srtool_datagame_cache') || JSON.parse(localStorage.getItem('gac_srtool_datagame_cache') || 'null');
      if (dg) state.dataGameData = dg;
    }
    if (dg?.char_path) {
      const mcKey = FIREFLY_MC_REVERSE_MAP[dg.char_path.main];
      if (mcKey && el.persistentMcSelect) el.persistentMcSelect.value = mcKey;
      const marchKey = FIREFLY_MARCH_REVERSE_MAP[dg.char_path.march_7];
      if (marchKey && el.persistentMarchSelect) el.persistentMarchSelect.value = marchKey;
    }
    return;
  }

  // GaC mode
  try {
    let data = state.persistentData;
    if (state.isConnected) {
      const res = await apiCall('/api/persistent');
      if (res && (res.persistent || res.data)) {
        data = res.persistent || res.data;
        state.persistentData = data;
        savePersistentCache(data);
      }
    } else if (!data) {
      const cached = localStorage.getItem('gac_srtool_persistent_cache');
      if (cached) {
        try {
          data = JSON.parse(cached);
          state.persistentData = data;
        } catch (e) {}
      }
    }
    if (!data) return;

    applyCameraSettings(data.camera_settings);
    applyTimeSettings(data.time_mod_settings);

    if (data.main_character && el.persistentMcSelect) {
      el.persistentMcSelect.value = data.main_character;
    }
    if (data.march_type && el.persistentMarchSelect) {
      el.persistentMarchSelect.value = data.march_type;
    }

    if (el.toggleSwGlobal) el.toggleSwGlobal.checked = data.enable_sw_global !== false;
    if (el.toggleCastoriceGlobal) el.toggleCastoriceGlobal.checked = data.enable_castorice_global !== false;
    if (el.toggleAhaGlobal) el.toggleAhaGlobal.checked = data.enable_aha_global !== false;
  } catch (err) {
    console.warn('Persistent settings loading error:', err);
  }
}

/**
 * Freecam / FaceCam settings panel.
 * The native <select> and range input stay in the DOM as the single source of
 * truth for the save payload, while the visible controls are custom cards.
 */
const cameraSettingsCache = { busy: false, dirty: false, error: false };

function getCameraModeSelect() {
  return document.getElementById('camera-mode');
}

function getCameraDistanceInput() {
  return document.getElementById('camera-distance');
}

function clampCameraDistance(value) {
  const numeric = Number(value);
  const safe = Number.isFinite(numeric) ? numeric : 2;
  return Math.min(5, Math.max(0.5, Math.round(safe * 10) / 10));
}

function renderCameraModeOptions() {
  const container = document.getElementById('camera-mode-options');
  const select = getCameraModeSelect();
  if (!container || !select) return;

  const choices = [
    { value: 'freecam', icon: '', title: t('cameraModeFreecam'), detail: t('cameraModeFreecamDesc') },
    { value: 'facecam', icon: '', title: t('cameraModeFacecam'), detail: t('cameraModeFacecamDesc') }
  ];

  container.replaceChildren();
  for (const choice of choices) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'camera-mode-option';
    button.dataset.value = choice.value;
    button.setAttribute('aria-pressed', 'false');

    const text = document.createElement('span');
    text.className = 'camera-mode-text';
    const title = document.createElement('span');
    title.className = 'camera-mode-title';
    title.textContent = choice.title;
    const detail = document.createElement('span');
    detail.className = 'camera-mode-detail';
    detail.textContent = choice.detail;
    text.append(title, detail);

    const check = document.createElement('span');
    check.className = 'camera-mode-check';
    check.setAttribute('aria-hidden', 'true');

    button.append(text, check);
    container.append(button);
  }

  container.setAttribute('aria-label', t('cameraMode'));
  container.onclick = event => {
    const button = event.target.closest('.camera-mode-option');
    if (!button) return;
    select.value = button.dataset.value;
    syncCameraUi({ dirty: true });
  };

  syncCameraModeSelection();
}

function syncCameraModeSelection() {
  const container = document.getElementById('camera-mode-options');
  const select = getCameraModeSelect();
  if (!container || !select) return;
  for (const button of container.querySelectorAll('.camera-mode-option')) {
    const selected = button.dataset.value === select.value;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  }
}

function readCameraForm() {
  const select = getCameraModeSelect();
  const input = getCameraDistanceInput();
  return {
    mode: select?.value === 'facecam' ? 'facecam' : 'freecam',
    distance: clampCameraDistance(input?.value)
  };
}

function setCameraSaveStatus(stateName, messageKey) {
  const wrapper = document.getElementById('camera-save-state');
  const text = document.getElementById('camera-save-state-text');
  if (wrapper) wrapper.dataset.state = stateName;
  if (text) text.textContent = t(messageKey);
}

function updateCameraSaveStatus() {
  const button = document.getElementById('btn-save-camera');
  const online = state.isConnected && state.serverMode === 'gac';

  if (cameraSettingsCache.busy) {
    setCameraSaveStatus('saving', 'cameraStatusSaving');
    if (button) button.disabled = true;
    return;
  }
  if (!online) {
    setCameraSaveStatus('offline', 'cameraStatusOffline');
    if (button) button.disabled = true;
    return;
  }
  if (cameraSettingsCache.error) setCameraSaveStatus('error', 'cameraStatusError');
  else if (cameraSettingsCache.dirty) setCameraSaveStatus('unsaved', 'cameraStatusUnsaved');
  else if (state.persistentData?.camera_settings) setCameraSaveStatus('saved', 'cameraStatusSaved');
  else setCameraSaveStatus('idle', 'cameraStatusIdle');
  if (button) button.disabled = false;
}

function cameraFormDiffersFromSaved() {
  const saved = state.persistentData?.camera_settings;
  if (!saved) return true;
  const current = readCameraForm();
  const savedMode = saved.mode === 'facecam' ? 'facecam' : 'freecam';
  return current.mode !== savedMode
    || Math.abs(current.distance - clampCameraDistance(saved.distance)) > 0.001;
}

function syncCameraUi({ dirty = false } = {}) {
  const distanceInput = getCameraDistanceInput();
  const distanceValue = document.getElementById('camera-distance-value');
  const distanceBlock = document.getElementById('camera-distance-block');
  const distanceNote = document.getElementById('camera-distance-note');
  if (!distanceInput) return;

  const settings = readCameraForm();
  if (dirty) {
    cameraSettingsCache.dirty = cameraFormDiffersFromSaved();
    cameraSettingsCache.error = false;
  }

  if (distanceValue) distanceValue.textContent = t('cameraDistanceValue', { value: settings.distance.toFixed(1) });
  if (distanceBlock) distanceBlock.classList.toggle('is-inactive', settings.mode !== 'facecam');
  if (distanceNote) {
    distanceNote.textContent = t(settings.mode === 'facecam' ? 'cameraDistanceHint' : 'cameraDistanceHintFreecam');
  }

  syncCameraModeSelection();
  updateCameraSaveStatus();
}

function applyCameraSettings(settings) {
  const select = getCameraModeSelect();
  const distanceInput = getCameraDistanceInput();
  if (select) select.value = settings?.mode === 'facecam' ? 'facecam' : 'freecam';
  if (distanceInput) distanceInput.value = String(clampCameraDistance(settings?.distance ?? 2));
  cameraSettingsCache.dirty = false;
  cameraSettingsCache.error = false;
  syncCameraUi();
}

function initCameraSettings() {
  if (!getCameraModeSelect()) return;
  renderCameraModeOptions();
  getCameraDistanceInput()?.addEventListener('input', () => syncCameraUi({ dirty: true }));
  syncCameraUi();
}

/**
 * Time Scale settings panel (the single X hotkey in game; the scale value is
 * configured here). Reuses the camera panel markup classes and save-state flow.
 */
const timeSettingsCache = { busy: false, dirty: false, error: false };

function getTimeScaleInput() {
  return document.getElementById('time-scale');
}

function clampTimeScale(value) {
  const numeric = Number(value);
  const safe = Number.isFinite(numeric) ? numeric : 0.5;
  return Math.min(5, Math.max(0, Math.round(safe * 100) / 100));
}

function readTimeForm() {
  return { scale: clampTimeScale(getTimeScaleInput()?.value) };
}

function setTimeSaveStatus(stateName, messageKey) {
  const wrapper = document.getElementById('time-save-state');
  const text = document.getElementById('time-save-state-text');
  if (wrapper) wrapper.dataset.state = stateName;
  if (text) text.textContent = t(messageKey);
}

function updateTimeSaveStatus() {
  const button = document.getElementById('btn-save-time');
  const online = state.isConnected && state.serverMode === 'gac';

  if (timeSettingsCache.busy) {
    setTimeSaveStatus('saving', 'timeStatusSaving');
    if (button) button.disabled = true;
    return;
  }
  if (!online) {
    setTimeSaveStatus('offline', 'timeStatusOffline');
    if (button) button.disabled = true;
    return;
  }
  if (timeSettingsCache.error) setTimeSaveStatus('error', 'timeStatusError');
  else if (timeSettingsCache.dirty) setTimeSaveStatus('unsaved', 'timeStatusUnsaved');
  else if (state.persistentData?.time_mod_settings) setTimeSaveStatus('saved', 'timeStatusSaved');
  else setTimeSaveStatus('idle', 'timeStatusIdle');
  if (button) button.disabled = false;
}

function timeFormDiffersFromSaved() {
  const saved = state.persistentData?.time_mod_settings;
  if (!saved) return true;
  return Math.abs(readTimeForm().scale - clampTimeScale(saved.scale)) > 0.001;
}

function syncTimeUi({ dirty = false } = {}) {
  const input = getTimeScaleInput();
  const value = document.getElementById('time-scale-value');
  if (!input) return;

  if (dirty) {
    timeSettingsCache.dirty = timeFormDiffersFromSaved();
    timeSettingsCache.error = false;
  }

  if (value) value.textContent = t('timeScaleValue', { value: readTimeForm().scale.toFixed(2) });
  updateTimeSaveStatus();
}

function applyTimeSettings(settings) {
  const input = getTimeScaleInput();
  if (input) input.value = String(clampTimeScale(settings?.scale ?? 0.5));
  timeSettingsCache.dirty = false;
  timeSettingsCache.error = false;
  syncTimeUi();
}

function initTimeSettings() {
  if (!getTimeScaleInput()) return;
  getTimeScaleInput()?.addEventListener('input', () => syncTimeUi({ dirty: true }));
  syncTimeUi();
}

// Whether a character's Ex-Rank (Affinitive Eidolon) is currently enabled.
function isExRankUnlocked(avatarId) {
  const aid = Number(avatarId);
  if (state.serverMode === 'gac') {
    return !!state.statusData?.ex_ranks?.some(ex => Number(ex.avatar_id) === aid && ex.unlocked);
  }
  return !!state.fullFreesrData?.avatars?.[aid]?.data?.ex_rank_id_list?.includes(exRankId(aid));
}

function formatExRankStatSummary(bonuses) {
  const labels = {
    hp: t('statMaxHp'), atk: t('statAtk'), def: t('statDef'), spd: t('statSpd'), spdBase: t('statSpd'),
    critRate: t('statCritRate'), critDmg: t('statCritDmg'), breakEffect: t('statBreakEffect'),
    ehr: t('statEhr'), res: t('statRes'), energy: t('statEnergyRegen'), heal: t('statHealBoost')
  };
  return bonuses.map(([stat, value]) => {
    const label = labels[stat] || translateElement(stat);
    const sign = value >= 0 ? '+' : '';
    const unit = stat === 'spdBase' ? '' : '%';
    return `${label} ${sign}${value}${unit}`;
  }).join(', ');
}

// Loads localized Ex-Rank details. Uses the bundled 13-language catalog
// immediately and only fetches Firefly/Nanoka for unknown future Ex-Rank IDs.
async function loadExRankDetail(avatarId, exId = exRankId(avatarId), language = getCurrentLanguage() || 'th') {
  const bundled = getExRankCatalogEntry(exId, language);
  if (bundled && bundled.hasLang) {
    return { ...bundled, panelBonuses: exRankPanelBonuses(bundled.enDesc, bundled.params) };
  }
  const matchEx = (list) => (list || []).find(item => Number(item.id) === Number(exId)) || list?.[0] || null;
  const firefly = matchEx((await loadFireflySkillTexts(avatarId, language, false)).exRanks);
  if (firefly?.desc) {
    const enDesc = bundled?.enDesc || (language === 'en' ? firefly.desc : '');
    return { ...firefly, enDesc, panelBonuses: exRankPanelBonuses(enDesc, firefly.params) };
  }
  const nanoka = matchEx((await loadNanokaSkillTexts(avatarId, language, false)).exRanks);
  if (nanoka?.desc) {
    const enDesc = bundled?.enDesc || (nanokaTextLang(language) === 'en' ? nanoka.desc : '');
    return { ...nanoka, enDesc, panelBonuses: exRankPanelBonuses(enDesc, nanoka.params) };
  }
  return bundled ? { ...bundled, panelBonuses: exRankPanelBonuses(bundled.enDesc, bundled.params) } : null;
}

function fillExRankDetailNode(host, detail) {
  if (!detail?.desc) {
    host.innerHTML = `<p class="exrank-desc">${escapeHtml(t('exRankDescMissing'))}</p>`;
    return;
  }
  const bonuses = detail.panelBonuses ?? exRankPanelBonuses(detail.enDesc || detail.desc, detail.params);
  const statsText = bonuses.length
    ? t('exRankPanelStats', { stats: formatExRankStatSummary(bonuses) })
    : t('exRankCombatOnly');
  host.innerHTML = `
    <div class="exrank-skill-head">
      ${detail.icon ? `<img class="exrank-skill-icon" src="${localImage(detail.icon)}" alt="" onerror="this.remove()">` : ''}
      <strong class="exrank-skill-name">${escapeHtml(detail.name || '')}</strong>
      ${detail.tag ? `<span class="exrank-tag">${escapeHtml(detail.tag)}</span>` : ''}
    </div>
    <p class="exrank-desc">${formatSkillDesc(detail.desc, detail.params, 1)}</p>
    <div class="exrank-stats-note${bonuses.length ? ' has-stats' : ''}">${escapeHtml(statsText)}</div>
  `;
}

// Ex Eidolon box inside the character editor's Eidolon section.
async function renderModalExRank(avatarId) {
  const box = document.getElementById('modal-exrank-box');
  if (!box) return;
  const aid = Number(avatarId);
  if (!AVATAR_METADATA[aid]?.hasExRank) {
    box.hidden = true;
    box.textContent = '';
    return;
  }
  const lang = getCurrentLanguage() || 'th';
  const exId = exRankId(aid);
  const unlocked = isExRankUnlocked(aid);
  const requestKey = `${aid}:${exId}:${lang}`;
  box.dataset.request = requestKey;
  box.hidden = false;
  box.classList.toggle('is-on', unlocked);

  const renderContent = (detail) => {
    const canToggle = modeSupports('exranks', state.serverMode);
    const info = getAvatarInfo(aid);
    box.innerHTML = `
      <div class="modal-exrank-head">
        <div class="modal-exrank-title">
          <span class="modal-exrank-badge">${escapeHtml(t('exRankBadge'))}</span>
          <span class="entry-stats">${escapeHtml(t('exRankIdLabel', { id: exId }))}</span>
        </div>
        <div class="modal-exrank-control">
          <span class="exrank-state">${escapeHtml(t(unlocked ? 'exRankEnabled' : 'exRankDisabled'))}</span>
          ${canToggle ? `<label class="switch">
            <input type="checkbox" class="exrank-toggle" data-avatar="${aid}" ${unlocked ? 'checked' : ''}
                   aria-label="${escapeHtml(t('exRankToggleLabel', { name: info.name }))}">
            <span class="slider"></span>
          </label>` : ''}
        </div>
      </div>
      <div class="modal-exrank-detail"></div>
    `;
    fillExRankDetailNode(box.querySelector('.modal-exrank-detail'), detail);
    const input = box.querySelector('.exrank-toggle');
    if (input) {
      input.addEventListener('change', async () => {
        const next = input.checked;
        input.disabled = true;
        const ok = await toggleSingleExRank(aid, next);
        if (!ok) input.checked = !next;
        input.disabled = false;
      });
    }
  };

  const bundled = getExRankCatalogEntry(exId, lang);
  if (bundled) renderContent({ ...bundled, panelBonuses: exRankPanelBonuses(bundled.enDesc, bundled.params) });
  if (!bundled || !bundled.hasLang) {
    const detail = await loadExRankDetail(aid, exId, lang);
    if (box.dataset.request !== requestKey) return;
    renderContent(detail);
  }
}

function refreshOpenExRankViews(targetAvatarId = null) {
  const modal = document.getElementById('modal-avatar-detail');
  const openAid = state.selectedAvatarDetail?.avatar_id;
  if (!modal?.classList.contains('active') || !openAid) return;
  if (targetAvatarId !== null && Number(targetAvatarId) !== Number(openAid)) return;
  renderModalExRank(openAid);
  renderModalOverviewTab(openAid);
  renderShowcaseCard(openAid);
}

let activeEnhanceTab = 'exrank';
let lastExRankSummaryText = '';
let lastNovaFlareSummaryText = '';
let exRankRenderSeq = 0;
let novaFlareRenderSeq = 0;

function updateEnhanceSummary() {
  const summary = document.getElementById('exrank-summary');
  if (!summary) return;
  summary.textContent = activeEnhanceTab === 'novaflare' ? lastNovaFlareSummaryText : lastExRankSummaryText;
}

function switchEnhanceSubtab(tab) {
  activeEnhanceTab = tab === 'novaflare' ? 'novaflare' : 'exrank';
  const isNf = activeEnhanceTab === 'novaflare';
  const btnEx = document.getElementById('btn-enhance-tab-exrank');
  const btnNf = document.getElementById('btn-enhance-tab-novaflare');
  const panelEx = document.getElementById('enhance-panel-exrank');
  const panelNf = document.getElementById('enhance-panel-novaflare');
  if (btnEx) {
    btnEx.classList.toggle('active', !isNf);
    btnEx.classList.toggle('btn-primary', !isNf);
    btnEx.classList.toggle('btn-secondary', isNf);
    btnEx.setAttribute('aria-selected', String(!isNf));
  }
  if (btnNf) {
    btnNf.classList.toggle('active', isNf);
    btnNf.classList.toggle('btn-primary', isNf);
    btnNf.classList.toggle('btn-secondary', !isNf);
    btnNf.setAttribute('aria-selected', String(isNf));
  }
  if (panelEx) panelEx.hidden = isNf;
  if (panelNf) panelNf.hidden = !isNf;
  if (isNf) renderNovaFlares();
  updateEnhanceSummary();
}

// Render Ex-Rank entries: one planner entry per character, a switch each, with full skill details.
function renderExRanks(exList) {
  if (!el.exrankList) return;
  const seq = ++exRankRenderSeq;
  const lang = getCurrentLanguage() || 'th';
  const local = state.serverMode !== 'gac';
  const offlineFallback = !local && !state.connected && (!exList || exList.length === 0);
  if (local || offlineFallback) exList = localExRanks(AVATAR_METADATA, state.fullFreesrData);
  const localHint = document.getElementById('exrank-local-hint');
  if (localHint) localHint.hidden = !local;
  const countEl = document.getElementById('enhance-count-exrank');
  el.exrankList.innerHTML = '';
  if (!exList || exList.length === 0) {
    lastExRankSummaryText = '';
    if (countEl) countEl.textContent = '';
    updateEnhanceSummary();
    el.exrankList.innerHTML = `<div class="planner-empty">${t('exRankNoData')}</div>`;
    return;
  }
  const onCount = exList.filter(ex => ex.unlocked).length;
  lastExRankSummaryText = t('exRankSummary', { on: onCount, total: exList.length });
  if (countEl) countEl.textContent = `${onCount}/${exList.length}`;
  updateEnhanceSummary();

  exList.forEach(ex => {
    const info = getAvatarInfo(ex.avatar_id);
    const element = normalizeElement(info.rawElement || info.element).toLowerCase();
    const item = document.createElement('div');
    item.className = 'exrank-entry' + (ex.unlocked ? ' is-on' : '');
    item.style.setProperty('--entry-hl', `var(--hl-${element}, var(--hl-physical))`);
    item.innerHTML = `
      <div class="exrank-head">
        <span class="exrank-portrait">
          <img src="${getAvatarIconSrc(ex.avatar_id)}" onerror="handleAvatarImgError(this, ${ex.avatar_id})" alt="">
        </span>
        <span class="exrank-body">
          <span class="exrank-name">${escapeHtml(info.name)}</span>
          <span class="entry-hl" aria-hidden="true"></span>
          <span class="exrank-meta">
            ${getElementIconHtml(info.element, 18)}
            ${getPathIconHtml(info.path, 18)}
            <span class="entry-stats">${t('exRankIdLabel', { id: ex.ex_rank_id })}</span>
          </span>
        </span>
        <span class="exrank-control">
          <span class="exrank-state">${t(ex.unlocked ? 'exRankEnabled' : 'exRankDisabled')}</span>
          <label class="switch">
            <input type="checkbox" class="exrank-toggle" data-avatar="${ex.avatar_id}" ${ex.unlocked ? 'checked' : ''}
                   aria-label="${escapeHtml(t('exRankToggleLabel', { name: info.name }))}">
            <span class="slider"></span>
          </label>
        </span>
      </div>
      <div class="exrank-detail"></div>
    `;

    const detailHost = item.querySelector('.exrank-detail');
    const bundled = getExRankCatalogEntry(ex.ex_rank_id, lang);
    if (bundled) {
      fillExRankDetailNode(detailHost, { ...bundled, panelBonuses: exRankPanelBonuses(bundled.enDesc, bundled.params) });
    } else {
      detailHost.innerHTML = `<p class="exrank-desc">${escapeHtml(t('skillTextLoading'))}</p>`;
    }
    if (!bundled || !bundled.hasLang) {
      loadExRankDetail(ex.avatar_id, ex.ex_rank_id, lang).then(detail => {
        if (seq !== exRankRenderSeq) return;
        fillExRankDetailNode(detailHost, detail);
      });
    }

    const input = item.querySelector('.exrank-toggle');
    input.addEventListener('change', async () => {
      const unlock = input.checked;
      input.disabled = true;
      const ok = await toggleSingleExRank(ex.avatar_id, unlock);
      // A failed request leaves the server as it was, so the switch goes back.
      if (!ok) input.checked = !unlock;
      input.disabled = false;
    });

    el.exrankList.appendChild(item);
  });
}

// Render NovaFlare enhanced form entries with summaries and trace-stat diff notes.
function renderNovaFlares() {
  if (!el.novaflareList) return;
  const seq = ++novaFlareRenderSeq;
  const lang = getCurrentLanguage() || 'th';
  const nfList = localNovaFlares(AVATAR_METADATA, state.fullFreesrData, (id, av) => isNovaFlareOn(id, av));
  const countEl = document.getElementById('enhance-count-novaflare');
  el.novaflareList.innerHTML = '';
  if (!nfList.length) {
    lastNovaFlareSummaryText = '';
    if (countEl) countEl.textContent = '';
    updateEnhanceSummary();
    el.novaflareList.innerHTML = `<div class="planner-empty">${t('exRankNoData')}</div>`;
    return;
  }
  const onCount = nfList.filter(nf => nf.unlocked).length;
  lastNovaFlareSummaryText = t('novaflareSummary', { on: onCount, total: nfList.length });
  if (countEl) countEl.textContent = `${onCount}/${nfList.length}`;
  updateEnhanceSummary();

  nfList.forEach(nf => {
    const info = getAvatarInfo(nf.avatar_id);
    const meta = AVATAR_METADATA[nf.avatar_id];
    const element = normalizeElement(info.rawElement || info.element).toLowerCase();
    const diff = novaFlareTraceDiff(meta?.stats?.traces, meta?.enhanced?.traces);
    const hasDiff = diff.removed.length > 0 || diff.added.length > 0;
    const diffEntries = [
      ...diff.removed.map(([stat, val]) => [stat, -val]),
      ...diff.added
    ];
    const statsNoteHtml = hasDiff
      ? `<div class="exrank-stats-note">${escapeHtml(t('novaflareTraceDiff', { stats: formatExRankStatSummary(diffEntries) }))}</div>`
      : '';

    const item = document.createElement('div');
    item.className = 'exrank-entry' + (nf.unlocked ? ' is-on' : '');
    item.style.setProperty('--entry-hl', `var(--hl-${element}, var(--hl-physical))`);
    item.innerHTML = `
      <div class="exrank-head">
        <span class="exrank-portrait">
          <img src="${getAvatarIconSrc(nf.avatar_id)}" onerror="handleAvatarImgError(this, ${nf.avatar_id})" alt="">
        </span>
        <span class="exrank-body">
          <span class="exrank-name">${escapeHtml(info.name)}</span>
          <span class="entry-hl" aria-hidden="true"></span>
          <span class="exrank-meta">
            ${getElementIconHtml(info.element, 18)}
            ${getPathIconHtml(info.path, 18)}
            <span class="novaflare-tag">${escapeHtml(t('enhanceTabNovaflare'))}</span>
          </span>
        </span>
        <span class="exrank-control">
          <span class="exrank-state">${t(nf.unlocked ? 'exRankEnabled' : 'exRankDisabled')}</span>
          <label class="switch">
            <input type="checkbox" class="novaflare-toggle" data-avatar="${nf.avatar_id}" ${nf.unlocked ? 'checked' : ''}
                   aria-label="${escapeHtml(t('novaflareToggleLabel', { name: info.name }))}">
            <span class="slider"></span>
          </label>
        </span>
      </div>
      <div class="exrank-detail">
        <div class="novaflare-summary-host">
          <p class="exrank-desc">${escapeHtml(t('skillTextLoading'))}</p>
        </div>
        ${statsNoteHtml}
      </div>
    `;

    const summaryHost = item.querySelector('.novaflare-summary-host');
    const paintSummary = (lines, isTranslated) => {
      if (!lines.length) {
        summaryHost.innerHTML = `<p class="exrank-desc">${escapeHtml(t('novaflareSummaryMissing'))}</p>`;
        return;
      }
      const list = document.createElement('ul');
      list.className = 'novaflare-summary-list';
      for (const line of lines) {
        const li = document.createElement('li');
        li.textContent = line;
        list.appendChild(li);
      }
      summaryHost.replaceChildren(list);
      if (!isTranslated && lang !== 'en') {
        const note = document.createElement('small');
        note.className = 'novaflare-lang-note';
        note.textContent = t('skillTextOtherLanguage');
        summaryHost.appendChild(note);
      }
    };
    const bundledNf = getNovaFlareSummary(nf.avatar_id, lang);
    if (bundledNf?.lines?.length && bundledNf.translated) {
      paintSummary(bundledNf.lines, true);
    } else {
      loadNanokaSkillTexts(nf.avatar_id, lang, true).then(({ summary = [] }) => {
        if (seq !== novaFlareRenderSeq) return;
        paintSummary(summary.length ? summary : (bundledNf?.lines || []), summary.length > 0 && (lang === 'en' || nanokaTextLang(lang) !== 'en'));
      }).catch(() => {
        if (seq !== novaFlareRenderSeq) return;
        paintSummary(bundledNf?.lines || [], false);
      });
    }

    const input = item.querySelector('.novaflare-toggle');
    input.addEventListener('change', async () => {
      const enable = input.checked;
      input.disabled = true;
      await toggleSingleNovaFlare(nf.avatar_id, enable);
      input.disabled = false;
    });

    el.novaflareList.appendChild(item);
  });
}

async function saveNovaFlareForms(avatarIds, enabled) {
  state.fullFreesrData ??= { avatars: {}, lightcones: [], relics: [] };
  const avatars = state.fullFreesrData.avatars ??= {};
  for (const id of avatarIds) {
    if (!avatars[id]) {
      if (!enabled) continue;
      avatars[id] = unbuiltAvatar(id, avatarPath(id));
    }
    setEnhancedForm(avatars[id], id, enabled);
  }
  await saveFreesrCache(state.fullFreesrData);
  const sent = await tryPushOrCacheFreesr();
  renderNovaFlares();
  if (state.avatarsList.length > 0) renderAvatarsGrid();
  const openAid = state.selectedAvatarDetail?.avatar_id;
  if (openAid && avatarIds.some(id => Number(id) === Number(openAid))) {
    state.selectedAvatarDetail.enhanced = enabled;
    renderNovaFlareToggle();
    renderModalOverviewTab(openAid);
    renderModalSkillsTab(openAid);
    renderShowcaseCard(openAid);
  }
  return sent;
}

async function toggleSingleNovaFlare(avatarId, enabled) {
  const sent = await saveNovaFlareForms([avatarId], enabled);
  const status = t(enabled ? 'enabled' : 'disabled');
  showToast(t(sent ? 'novaflareToggleSuccess' : 'exRankSavedNotSent', { name: getAvatarInfo(avatarId).name, status }), sent ? 'success' : 'warning');
  return true;
}

async function toggleAllNovaFlares(enabled) {
  const ids = localNovaFlares(AVATAR_METADATA, state.fullFreesrData).map(nf => nf.avatar_id);
  const sent = await saveNovaFlareForms(ids, enabled);
  const status = t(enabled ? 'enabled' : 'disabled');
  showToast(t(sent ? 'novaflareAllSuccess' : 'exRankSavedNotSent', { status }), sent ? 'success' : 'warning');
}

// Push-only servers have no Ex-Rank API: write the save, then sync it.
// Resolves false when the push failed; the change stays in the save.
async function saveLocalExRanks(avatarIds, unlocked) {
  state.fullFreesrData ??= { avatars: {}, lightcones: [], relics: [] };
  const avatars = state.fullFreesrData.avatars ??= {};
  for (const id of avatarIds) {
    if (!avatars[id]) {
      if (!unlocked) continue;
      avatars[id] = unbuiltAvatar(id, avatarPath(id));
    }
    setExRank(avatars[id], id, unlocked);
  }
  await saveFreesrCache(state.fullFreesrData);
  const sent = await tryPushOrCacheFreesr();
  renderExRanks();
  return sent;
}

async function toggleAllExRanks(unlocked) {
  const status = t(unlocked ? 'enabled' : 'disabled');
  if (state.serverMode !== 'gac') {
    const ids = localExRanks(AVATAR_METADATA, state.fullFreesrData).map(ex => ex.avatar_id);
    const sent = await saveLocalExRanks(ids, unlocked);
    refreshOpenExRankViews();
    showToast(t(sent ? 'exrankAllSuccess' : 'exRankSavedNotSent', { status }), sent ? 'success' : 'warning');
    return;
  }
  try {
    await apiCall('/api/exrank/toggle', 'POST', { all: true, unlocked });
    showToast(t('exrankAllSuccess', { status }), 'success');
    await refreshStatus();
    refreshOpenExRankViews();
  } catch (err) {
    showError(err);
  }
}

async function toggleSingleExRank(avatarId, unlock) {
  if (state.serverMode !== 'gac') {
    const sent = await saveLocalExRanks([avatarId], unlock);
    refreshOpenExRankViews(avatarId);
    const status = t(unlock ? 'enabled' : 'disabled');
    showToast(t(sent ? 'exrankToggleSuccess' : 'exRankSavedNotSent', { name: getAvatarInfo(avatarId).name, status }), sent ? 'success' : 'warning');
    return true;
  }
  try {
    await apiCall('/api/exrank/toggle', 'POST', { avatar_id: avatarId, unlocked: unlock });
    showToast(t('exrankToggleSuccess', {
      name: getAvatarInfo(avatarId).name,
      status: t(unlock ? 'enabled' : 'disabled')
    }), 'success');
    await refreshStatus();
    refreshOpenExRankViews(avatarId);
    return true;
  } catch (err) {
    showError(err);
    return false;
  }
}

// Load and Switch JSON Tab Data
let jsonLoadGeneration = 0;
let jsonLoadPending = false;
// The file opens read only; `#btn-json-unlock` lets it be edited until another one loads.
let jsonUnlocked = false;
async function loadJsonData(mode) {
  const generation = ++jsonLoadGeneration;
  jsonLoadPending = true;
  jsonUnlocked = false;
  state.currentJsonMode = mode;
  // Never leave the previous file visible under the newly selected filename.
  el.jsonEditor.value = '';
  el.jsonEditor.readOnly = true;
  if (el.btnJsonSave) el.btnJsonSave.disabled = true;
  try {
  if (mode === 'freesr') {
    el.btnSelectFreesr.className = 'btn btn-sm btn-primary active';
    if (el.btnSelectPersistent) el.btnSelectPersistent.className = 'btn btn-sm btn-secondary';
    if (el.btnSelectDatagame) el.btnSelectDatagame.className = 'btn btn-sm btn-secondary';
    el.jsonStatusInfo.textContent = t('jsonStatusLoading', { file: 'freesr-data.json' });
    try {
      if (state.fullFreesrData && (!state.isConnected || state.serverMode === 'firefly' || state.serverMode === 'robin' || state.serverMode === 'march7th')) {
        el.jsonEditor.value = JSON.stringify(state.fullFreesrData, null, 2);
        el.jsonStatusInfo.textContent = t('jsonStatusMemory', { file: 'freesr-data.json' });
      } else if (state.isConnected && state.serverMode !== 'robin' && state.serverMode !== 'march7th') {
        const res = await apiCall('/api/freesr');
        if (generation !== jsonLoadGeneration) return;
        if (!res.data || typeof res.data !== 'object' || Array.isArray(res.data)) throw new Error('invalid freesr response');
        state.fullFreesrData = res.data;
        resetReceivedBuilds();
        saveFreesrCache(res.data);
        el.jsonEditor.value = JSON.stringify(res.data, null, 2);
        el.jsonStatusInfo.textContent = t('jsonStatusServer', { file: 'freesr-data.json' });
      } else {
        const cached = localStorage.getItem('gac_srtool_freesr_cache');
        if (cached) {
          const parsed = JSON.parse(cached);
          state.fullFreesrData = parsed;
          el.jsonEditor.value = JSON.stringify(parsed, null, 2);
          el.jsonStatusInfo.textContent = t('jsonStatusBrowserCache', { file: 'freesr-data.json' });
        } else {
          el.jsonStatusInfo.textContent = t('jsonDataUnavailable', { file: 'freesr-data.json' });
        }
      }
    } catch (err) {
      if (generation !== jsonLoadGeneration) return;
      const cached = localStorage.getItem('gac_srtool_freesr_cache');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          state.fullFreesrData = parsed;
          el.jsonEditor.value = JSON.stringify(parsed, null, 2);
          el.jsonStatusInfo.textContent = t('jsonStatusBrowserCache', { file: 'freesr-data.json' });
        } catch (e) {}
      } else {
        el.jsonStatusInfo.textContent = t('jsonDataUnavailable', { file: 'freesr-data.json' });
      }
    }
  } else if (mode === 'datagame') {
    el.btnSelectFreesr.className = 'btn btn-sm btn-secondary';
    if (el.btnSelectPersistent) el.btnSelectPersistent.className = 'btn btn-sm btn-secondary';
    if (el.btnSelectDatagame) el.btnSelectDatagame.className = 'btn btn-sm btn-primary active';
    el.jsonStatusInfo.textContent = t('jsonStatusLoading', { file: 'data-in-game.json' });
    try {
      if (state.dataGameData && !state.isConnected) {
        el.jsonEditor.value = JSON.stringify(state.dataGameData, null, 2);
        el.jsonStatusInfo.textContent = t('jsonStatusMemory', { file: 'data-in-game.json' });
      } else if (state.isConnected) {
        const res = await apiCall('/api/data-in-game').catch(() => null);
        if (generation !== jsonLoadGeneration) return;
        if (res && (res.data || res.lineups)) {
          const val = res.data || res;
          state.dataGameData = val;
          saveDataGameCache(val);
          el.jsonEditor.value = JSON.stringify(val, null, 2);
          el.jsonStatusInfo.textContent = t('jsonStatusServer', { file: 'data-in-game.json' });
        } else {
          throw new Error('Not available');
        }
      } else {
        const cached = localStorage.getItem('gac_srtool_datagame_cache');
        if (cached) {
          const parsed = JSON.parse(cached);
          state.dataGameData = parsed;
          el.jsonEditor.value = JSON.stringify(parsed, null, 2);
          el.jsonStatusInfo.textContent = t('jsonStatusCache', { file: 'data-in-game.json' });
        } else {
          state.dataGameData = { ...DEFAULT_DATA_GAME };
          el.jsonEditor.value = JSON.stringify(DEFAULT_DATA_GAME, null, 2);
          el.jsonStatusInfo.textContent = t('jsonStatusDump', { file: 'data-in-game.json' });
        }
      }
    } catch (err) {
      if (generation !== jsonLoadGeneration) return;
      const cached = localStorage.getItem('gac_srtool_datagame_cache');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          state.dataGameData = parsed;
          el.jsonEditor.value = JSON.stringify(parsed, null, 2);
          el.jsonStatusInfo.textContent = t('jsonStatusCache', { file: 'data-in-game.json' });
        } catch (e) {}
      } else {
        state.dataGameData = { ...DEFAULT_DATA_GAME };
        el.jsonEditor.value = JSON.stringify(DEFAULT_DATA_GAME, null, 2);
        el.jsonStatusInfo.textContent = t('jsonStatusDump', { file: 'data-in-game.json' });
      }
    }
  } else {
    el.btnSelectFreesr.className = 'btn btn-sm btn-secondary';
    if (el.btnSelectPersistent) el.btnSelectPersistent.className = 'btn btn-sm btn-primary active';
    if (el.btnSelectDatagame) el.btnSelectDatagame.className = 'btn btn-sm btn-secondary';
    el.jsonStatusInfo.textContent = t('jsonStatusLoading', { file: 'persistent' });
    try {
      if (state.persistentData && !state.isConnected) {
        el.jsonEditor.value = JSON.stringify(state.persistentData, null, 2);
        el.jsonStatusInfo.textContent = t('jsonStatusMemory', { file: 'persistent' });
      } else if (state.isConnected) {
        const res = await apiCall('/api/persistent');
        if (generation !== jsonLoadGeneration) return;
        const persistent = res.persistent ?? res.data;
        if (!persistent || typeof persistent !== 'object' || Array.isArray(persistent)) throw new Error('invalid persistent response');
        state.persistentData = persistent;
        savePersistentCache(persistent);
        el.jsonEditor.value = JSON.stringify(persistent, null, 2);
        el.jsonStatusInfo.textContent = t('jsonStatusServer', { file: 'persistent' });
      } else {
        const cached = localStorage.getItem('gac_srtool_persistent_cache');
        if (cached) {
          const parsed = JSON.parse(cached);
          state.persistentData = parsed;
          el.jsonEditor.value = JSON.stringify(parsed, null, 2);
          el.jsonStatusInfo.textContent = t('jsonStatusBrowserCache', { file: 'persistent' });
        } else {
          el.jsonStatusInfo.textContent = t('jsonDataUnavailable', { file: 'persistent' });
        }
      }
    } catch (err) {
      if (generation !== jsonLoadGeneration) return;
      const cached = localStorage.getItem('gac_srtool_persistent_cache');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          state.persistentData = parsed;
          el.jsonEditor.value = JSON.stringify(parsed, null, 2);
          el.jsonStatusInfo.textContent = t('jsonStatusBrowserCache', { file: 'persistent' });
        } catch (e) {}
      } else {
        el.jsonStatusInfo.textContent = t('jsonDataUnavailable', { file: 'persistent' });
      }
    }
  }
  } finally {
    if (generation === jsonLoadGeneration) {
      jsonLoadPending = false;
      el.jsonEditor.readOnly = !jsonUnlocked;
      if (el.btnJsonSave) el.btnJsonSave.disabled = !el.jsonEditor.value.trim();
    }
  }
}

// Save JSON Tab Data
// --- Guards of the JSON page: ask first, and keep the file as it was ---
const JSON_BACKUP_KEY = 'gac_srtool_json_backup';
const JSON_FILES = { freesr: 'freesr-data.json', persistent: 'persistent', datagame: 'data-in-game.json' };
let jsonBackups = {};
const jsonInMemory = (mode) => ({ freesr: state.fullFreesrData, persistent: state.persistentData, datagame: state.dataGameData }[mode]);

async function keepJsonBackup(mode) {
  const data = jsonInMemory(mode);
  if (!data) return;
  jsonBackups = { ...jsonBackups, [mode]: structuredClone(data) };
  await idbSet(JSON_BACKUP_KEY, jsonBackups);
  renderJsonUndo();
}

function renderJsonUndo() {
  document.getElementById('btn-json-undo').disabled = !jsonBackups[state.currentJsonMode];
}

// Whether `next` may take the place of the file. A file without the parts the
// game needs is refused; anything else is asked with what it would change.
function allowJsonChange(mode, next) {
  const isObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  const whole = isObject(next) && (mode !== 'freesr'
    || (isObject(next.avatars) && Array.isArray(next.lightcones) && Array.isArray(next.relics)));
  if (!whole) {
    showToast(t('jsonShapeBad', { file: JSON_FILES[mode] }), 'error');
    return false;
  }
  const current = jsonInMemory(mode);
  const lines = [t('jsonSaveAsk', { file: JSON_FILES[mode] })];
  if (mode === 'freesr') {
    const [before, after] = [countFreeSRContent(current), countFreeSRContent(next)];
    lines.push(...[['avatars', 'jsonCountAvatars'], ['lightcones', 'jsonCountCones'], ['relics', 'jsonCountRelics']]
      .map(([key, label]) => `${t(label)}: ${before[key]} → ${after[key]}`));
  }
  const gone = Object.keys(current || {}).filter(key => !(key in next));
  if (gone.length) lines.push(t('jsonKeysGone', { keys: gone.slice(0, 12).join(', ') }));
  return window.confirm(lines.join('\n'));
}

function unlockJson() {
  if (jsonLoadPending || jsonUnlocked || !window.confirm(t('jsonUnlockAsk', { file: JSON_FILES[state.currentJsonMode] }))) return;
  jsonUnlocked = true;
  el.jsonEditor.readOnly = false;
  el.jsonEditor.focus();
}

async function undoJsonChange() {
  const mode = state.currentJsonMode;
  const kept = jsonBackups[mode];
  if (!kept || !window.confirm(t('jsonUndoAsk', { file: JSON_FILES[mode] }))) return;
  el.jsonEditor.value = JSON.stringify(kept, null, 2);
  // Saving keeps the file of this moment, so a second press goes forward again.
  await saveJsonData({ ask: false });
  if (mode === 'freesr') renderAvatarsGrid();
}

// --- The check of a file before it leaves the site ---
function checkLines(found) {
  const name = (key, id) => {
    if (key === 'unknownCones') return getLightconeInfo(id).name;
    if (key === 'unknownSets') return getRelicSetInfo(id).name;
    return id ? getAvatarInfo(id).name : '-';
  };
  return found.map(({ key, error, ids }) => ({
    error, text: t(`check_${key}`, { count: ids.length, names: `${ids.slice(0, 5).map(id => name(key, id)).join(', ')}${ids.length > 5 ? ' …' : ''}` })
  }));
}

function checkOutgoing(freesr) {
  const { freesr: file, added } = outgoingFreesr(freesr);
  const kept = gameTarget ? exportSave(freesr, { avatars: AVATAR_METADATA, pathOf: avatarPath }).freesr : null;
  const leftOut = kept ? Object.keys(kept.avatars).length - Object.keys(file.avatars).length : 0;
  // Gear left out on purpose is not lost, so only a full file is compared.
  return { file, added, leftOut, found: checkSave(file, { avatars: AVATAR_METADATA, target: gameTarget, source: gameTarget ? null : freesr }) };
}

function showJsonCheck({ found, leftOut }) {
  const lines = checkLines(found);
  const errors = lines.filter(({ error }) => error).length;
  document.getElementById('json-check-result').innerHTML = `
    <strong class="${errors ? '' : 'check-ok'}">${escapeHtml(t(errors ? 'checkBad' : 'checkGood', { count: errors }))}</strong>
    <ul class="check-list">${gameTarget ? `<li>${escapeHtml(t('checkLeftOut', { version: gameTarget.version, count: leftOut }))}</li>` : ''}
    ${lines.map(({ error, text }) => `<li class="${error ? 'is-error' : ''}">${escapeHtml(text)}</li>`).join('')}</ul>`;
  return lines.filter(({ error }) => error).map(({ text }) => text);
}

async function renderGameVersions() {
  const select = document.getElementById('json-game-version');
  const fill = (versions) => {
    select.replaceChildren(new Option(t('gameVersionAll'), ''), ...versions.map(version => new Option(version, version)));
    select.value = gameTarget?.version || '';
  };
  fill(gameTarget ? [gameTarget.version] : []);
  try {
    const { available } = await gameVersions();
    fill([...new Set([...available].reverse().concat(gameTarget?.version || []))]);
  } catch (err) {
    console.warn('Game versions unavailable:', err);
  }
}

async function chooseGameVersion(version) {
  try {
    gameTarget = version ? await targetFor(version) : null;
  } catch (err) {
    showToast(t('gameVersionFailed'), 'error');
    return renderGameVersions();
  }
  if (gameTarget) localStorage.setItem(GAME_TARGET_KEY, JSON.stringify(gameTarget));
  else localStorage.removeItem(GAME_TARGET_KEY);
  if (state.fullFreesrData) showJsonCheck(checkOutgoing(state.fullFreesrData));
}

function setupJsonGuards() {
  const on = (id, type, run) => document.getElementById(id).addEventListener(type, run);
  on('btn-json-unlock', 'click', unlockJson);
  // Typing into the locked file asks as well; keys that only move or copy do not.
  el.jsonEditor.addEventListener('keydown', event => {
    if (jsonUnlocked || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key.length === 1 || ['Backspace', 'Delete', 'Enter'].includes(event.key)) { event.preventDefault(); unlockJson(); }
  });
  on('btn-json-undo', 'click', undoJsonChange);
  on('json-game-version', 'change', event => chooseGameVersion(event.target.value));
  on('btn-json-check', 'click', () => {
    if (state.fullFreesrData) showJsonCheck(checkOutgoing(state.fullFreesrData));
    else showToast(t('jsonDataUnavailable', { file: 'freesr-data.json' }), 'warning');
  });
  setupPresets();
}

// --- Presets: every character's build as one set (js/profiles.js) ---
const PRESETS_KEY = 'gac_srtool_presets';
let buildPresets = null;
const openPresets = () => buildPresets || { active: 0, list: [{ name: t('presetNumbered', { number: 1 }), build: null }] };
const presetContent = (save) => structuredClone({ avatars: save?.avatars || {}, lightcones: save?.lightcones || [], relics: save?.relics || [] });

function renderPresets() {
  const { active, list } = openPresets();
  const select = document.getElementById('preset-select');
  select.replaceChildren(...list.map(({ name }, index) => new Option(name, String(index))));
  select.value = String(active);
  document.getElementById('btn-preset-remove').disabled = list.length < 2;
}

async function keepPresets(entry) {
  if (!await idbSet(PRESETS_KEY, entry)) throw new Error(t('presetNotKept'));
  buildPresets = entry;
  renderPresets();
}

// `change` gets the presets and the current builds, like changeProfiles.
async function changePresets(change) {
  try {
    const { entry, build } = change(openPresets(), presetContent(state.fullFreesrData));
    await keepPresets(entry);
    if (!build) return;
    const { error } = await putSave({ ...state.fullFreesrData, ...structuredClone(build) });
    showToast(error ? t('enkaSyncFailed', { message: error.message }) : t('presetInUse', { name: entry.list[entry.active].name }), error ? 'warning' : 'success');
  } catch (err) {
    showError(err);
    renderPresets();
  }
}

const nextPresetName = () => t('presetNumbered', { number: openPresets().list.length + 1 });

function setupPresets() {
  const on = (id, type, run) => document.getElementById(id).addEventListener(type, run);
  const askName = (current) => window.prompt(t('presetNameAsk'), current)?.trim().slice(0, 40);
  on('preset-select', 'change', event => {
    const index = Number(event.target.value);
    changePresets((entry, build) => chooseProfile(entry, build, index));
  });
  on('btn-preset-add', 'click', () => {
    const name = askName(nextPresetName());
    if (name) changePresets((entry, build) => ({ entry: addProfile(entry, build, name) }));
  });
  on('btn-preset-rename', 'click', () => {
    const { active, list } = openPresets();
    const name = askName(list[active].name);
    if (name) changePresets(entry => ({ entry: renameProfile(entry, name) }));
  });
  on('btn-preset-remove', 'click', () => {
    const { active, list } = openPresets();
    if (window.confirm(t('presetRemoveAsk', { name: list[active].name }))) changePresets(removeProfile);
  });
}
async function saveJsonData({ ask = true } = {}) {
  try {
    let parsed;
    try {
      parsed = JSON.parse(el.jsonEditor.value);
    } catch {
      showToast(t('jsonInvalid'), 'error');
      return;
    }
    if (ask !== false && !allowJsonChange(state.currentJsonMode, parsed)) return;
    await keepJsonBackup(state.currentJsonMode);
    if (state.currentJsonMode === 'freesr') {
      state.fullFreesrData = parsed;
      await saveFreesrCache(parsed);
      loadEquipment();

      let serverSaved = false;
      let serverError = null;
      try {
        await saveFreesrChangesToServer();
        serverSaved = true;
      } catch (err) {
        serverError = err.message;
      }

      // Sync loaded characters to local list
      if (parsed.avatars) {
        for (const aid in parsed.avatars) {
          const av = parsed.avatars[aid];
          const found = state.avatarsList.find(a => a.avatar_id === parseInt(aid, 10));
          if (found) {
            found.level = av.level || 80;
            found.promotion = av.promotion || 6;
            found.rank = av.data?.rank ?? 6;
          }
        }
        renderAvatarsGrid();
      }

      if (serverSaved) {
    showToast(t('toastDataSavedServer', { file: 'freesr-data.json' }), 'success');
      } else if (serverError) {
    showToast(t('toastDataCacheOnlyFailure', { file: 'freesr-data.json', error: serverError }), 'warning');
      } else {
    showToast(t('toastDataSavedOffline', { file: 'freesr-data.json' }), 'info');
      }
    } else if (state.currentJsonMode === 'datagame') {
      state.dataGameData = parsed;
      await saveDataGameCache(parsed);
      if (parsed.lineups) {
        state.statusData = state.statusData || {};
        state.statusData.lineups = parsed.lineups;
        renderLineup(parsed.lineups);
      }
      let serverSaved = false;
      let serverError = null;
      if (state.isConnected) {
        try {
          await apiCall('/api/data-in-game', 'POST', parsed);
          serverSaved = true;
        } catch (err) {
          serverError = err.message;
        }
      }
      if (serverSaved) {
    showToast(t('toastDataSavedServer', { file: 'data-in-game.json' }), 'success');
      } else if (serverError) {
    showToast(t('toastDataCacheOnlyFailure', { file: 'data-in-game.json', error: serverError }), 'warning');
      } else {
    showToast(t('toastDataSavedOffline', { file: 'data-in-game.json' }), 'info');
      }
    } else {
      state.persistentData = parsed;
      await savePersistentCache(parsed);
      let serverSaved = false;
      let serverError = null;
      try {
        if (state.serverMode === 'gac') {
          await apiCall('/api/persistent', 'POST', parsed);
        } else {
          await saveFreesrChangesToServer();
        }
        serverSaved = true;
      } catch (err) {
        serverError = err.message;
      }
      if (parsed.lineups) {
        state.statusData = state.statusData || {};
        state.statusData.lineups = parsed.lineups;
        renderLineup(parsed.lineups);
      }
      if (serverSaved) {
    showToast(t('toastDataSavedServer', { file: 'persistent.json' }), 'success');
      } else if (serverError) {
    showToast(t('toastDataCacheOnlyFailure', { file: 'persistent.json', error: serverError }), 'warning');
      } else {
    showToast(t('toastDataSavedOffline', { file: 'persistent.json' }), 'info');
      }
    }
    updateCacheUsageDisplay();
    refreshStatus();
  } catch (err) {
    showError(err);
  }
}

// Cache Usage Status for Diagnostics
function updateCacheUsageDisplay() {
  if (!el.lblCacheUsage) return;
  try {
    let totalBytes = 0;
    for (let key in localStorage) {
      if (Object.prototype.hasOwnProperty.call(localStorage, key)) {
        totalBytes += (localStorage[key].length + key.length) * 2;
      }
    }
    let freesrBytes = 0;
    if (state.fullFreesrData) {
      try {
        freesrBytes = JSON.stringify(state.fullFreesrData).length;
      } catch (e) {}
    }
    const displayBytes = Math.max(totalBytes, freesrBytes);
    const kb = (displayBytes / 1024).toFixed(1);
    el.lblCacheUsage.textContent = `${kb} KB (IndexedDB + Storage)`;
  } catch (err) {
    el.lblCacheUsage.textContent = t('jsonCacheUnavailable');
  }
}

// Tab Switching
function setupTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      leaveAvatarDetail();
      tabs.forEach(tBtn => tBtn.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tab');
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.add('active');
        state.activeTab = targetId;
        updateDocumentTitle(targetId);

        // On-demand tab refresh
        if (targetId === 'tab-avatars') {
          renderAvatarsGrid();
        } else if (targetId === 'tab-equipment') {
          loadEquipment();
        } else if (targetId === 'tab-inventory') {
          loadMaterialsInventory();
        } else if (targetId === 'tab-monster-settings') {
          loadMonsterSettings();
        } else if (targetId === 'tab-persistent') {
          loadPersistentSettings();
        } else if (targetId === 'tab-json') {
          loadJsonData(state.currentJsonMode).then(renderJsonUndo);
          renderGameVersions();
          if (!localStorage.getItem(JSON_GUIDE_SEEN)) startJsonGuide();
        } else if (targetId === 'tab-version-diff') {
          openVersionDiff();
        } else if (targetId === 'tab-settings') {
          updateCacheUsageDisplay();
        }
      }
    });
  });
}

const INVENTORY_PAGE_SIZE = 100;

function inventoryFilteredIds() {
  const query = (el.inventorySearch?.value || '').trim();
  if (!query) return state.inventoryItems;
  return state.inventoryItems.filter(id => String(id).includes(query));
}

function inventoryDirtyIds() {
  return state.inventoryItems.filter(id => {
    const key = String(id);
    if (!Object.prototype.hasOwnProperty.call(state.inventoryDraft, key)) return false;
    const hasSaved = Object.prototype.hasOwnProperty.call(state.inventorySaved, key);
    const draft = state.inventoryDraft[key];
    return draft === null ? hasSaved : (!hasSaved || draft !== state.inventorySaved[key]);
  });
}

function renderMaterialsInventory() {
  if (!el.inventoryBody) return;
  const ids = inventoryFilteredIds();
  const dirty = inventoryDirtyIds();
  const pageCount = Math.max(1, Math.ceil(ids.length / INVENTORY_PAGE_SIZE));
  state.inventoryPage = Math.min(state.inventoryPage, pageCount - 1);
  const start = state.inventoryPage * INVENTORY_PAGE_SIZE;
  const pageIds = ids.slice(start, start + INVENTORY_PAGE_SIZE);

  el.inventoryCount.textContent = t('inventoryItemTotal', { count: state.inventoryItems.length });
  el.inventoryDirtyCount.textContent = t('inventoryPending', { count: dirty.length });
  el.inventoryDirtyCount.style.display = dirty.length ? '' : 'none';
  el.btnInventorySave.disabled = dirty.length === 0;
  el.btnInventoryDiscard.disabled = dirty.length === 0;
  el.btnInventoryPrev.disabled = state.inventoryPage === 0;
  el.btnInventoryNext.disabled = state.inventoryPage >= pageCount - 1;
  el.inventoryPageLabel.textContent = t('inventoryPage', { page: state.inventoryPage + 1, pages: pageCount, count: ids.length });

  if (!pageIds.length) {
    el.inventoryBody.innerHTML = `<tr><td colspan="2" class="inventory-empty">${t('inventoryNoMatch')}</td></tr>`;
    return;
  }
  el.inventoryBody.innerHTML = pageIds.map(id => {
    const key = String(id);
    const hasSaved = Object.prototype.hasOwnProperty.call(state.inventorySaved, key);
    const value = Object.prototype.hasOwnProperty.call(state.inventoryDraft, key)
      ? state.inventoryDraft[key]
      : (hasSaved ? state.inventorySaved[key] : '');
    const changed = Object.prototype.hasOwnProperty.call(state.inventoryDraft, key)
      && (value === null ? hasSaved : (!hasSaved || value !== state.inventorySaved[key]));
    const displayValue = value === null ? '' : value;
    return `<tr class="${changed ? 'is-pending' : ''}">
      <td class="inventory-id">${id}${changed ? `<span class="inventory-row-pending">${t('entryPendingLabel')}</span>` : ''}</td>
      <td><input type="number" class="form-input inventory-count-input" data-item-id="${id}" min="0" max="4294967295" step="1" value="${displayValue}" placeholder="${t('inventoryDefaultPlaceholder')}" aria-label="${t('inventoryCountFor', { id })}"></td>
    </tr>`;
  }).join('');
}

async function loadMaterialsInventory() {
  if (!el.inventoryStatus) return;
  if (state.serverMode !== 'gac') {
    el.inventoryStatus.textContent = t('inventoryGaCOnly');
    return;
  }
  el.inventoryStatus.textContent = t('inventoryLoadHint');
  try {
    const result = await apiCall('/api/inventory/materials');
    if (!Array.isArray(result.item_ids)) throw new Error('Server returned an invalid item catalog');
    state.inventoryItems = [...new Set([...result.item_ids, 1, 2])].filter(Number.isInteger).sort((a, b) => a - b);
    state.inventorySaved = result.materials && typeof result.materials === 'object' ? result.materials : {};
    state.inventoryDraft = {};
    state.inventoryPage = 0;
    el.inventoryStatus.textContent = t('inventoryLoadSuccess', { count: state.inventoryItems.length });
    renderMaterialsInventory();
  } catch (error) {
    el.inventoryStatus.textContent = `${t('inventoryLoadFailed')}: ${error.message}`;
    el.inventoryBody.innerHTML = `<tr><td colspan="2" class="inventory-empty">${t('inventoryLoadFailed')}</td></tr>`;
  }
}

async function saveMaterialsInventory() {
  const updates = inventoryDirtyIds().map(id => {
    const count = state.inventoryDraft[String(id)];
    return count === null ? { item_id: id, reset: true } : { item_id: id, count };
  });
  if (!updates.length) return;
  el.btnInventorySave.disabled = true;
  el.inventoryStatus.textContent = t('inventorySaving', { count: updates.length });
  try {
    const result = await apiCall('/api/inventory/materials', 'POST', { updates });
    state.inventorySaved = result.materials || state.inventorySaved;
    state.inventoryDraft = {};
    if (state.fullFreesrData) {
      state.fullFreesrData.materials = { ...state.inventorySaved };
      await saveFreesrCache(state.fullFreesrData);
    }
    el.inventoryStatus.textContent = t('inventorySaveSuccess', { count: updates.length });
    renderMaterialsInventory();
  } catch (error) {
    el.inventoryStatus.textContent = `${t('inventorySaveFailed')}: ${error.message}`;
    renderMaterialsInventory();
  }
}

function setupInventoryEvents() {
  el.inventorySearch?.addEventListener('input', () => { state.inventoryPage = 0; renderMaterialsInventory(); });
  el.inventoryBody?.addEventListener('change', event => {
    const input = event.target.closest('.inventory-count-input');
    if (!input) return;
    const raw = input.value.trim();
    if (raw === '') {
      state.inventoryDraft[input.dataset.itemId] = null;
    } else {
      const value = Number(raw);
      if (!Number.isSafeInteger(value) || value < 0 || value > 4294967295) return;
      state.inventoryDraft[input.dataset.itemId] = value;
    }
    renderMaterialsInventory();
  });
  el.btnInventorySave?.addEventListener('click', saveMaterialsInventory);
  el.btnInventoryDiscard?.addEventListener('click', () => { state.inventoryDraft = {}; renderMaterialsInventory(); });
  el.btnInventoryPrev?.addEventListener('click', () => { state.inventoryPage = Math.max(0, state.inventoryPage - 1); renderMaterialsInventory(); });
  el.btnInventoryNext?.addEventListener('click', () => { state.inventoryPage++; renderMaterialsInventory(); });
}

/* ------------------------------------------------------------------ *
 * FireflyGo extra_data controls
 * ------------------------------------------------------------------ */

let fireflyExtrasDirty = false;

function readStoredFireflyExtra() {
  try {
    const raw = localStorage.getItem('gac_srtool_firefly_extra');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function persistFireflyExtra(extra) {
  try {
    localStorage.setItem('gac_srtool_firefly_extra', JSON.stringify(extra));
  } catch (e) {
    console.warn('Could not persist Firefly extra_data:', e);
  }
}

// Creative Mode and FireflyGo's `theory_craft.mode` are the same switch: both
// unlock a custom lineup (duplicates / more than four slots). Keep a single
// state so the header toggle and the extra_data card can never disagree.
function setCreativeMode(value, { silent = false } = {}) {
  const enabled = value === true;
  state.creativeMode = enabled;
  localStorage.setItem('gac_srtool_creative_mode', String(enabled));

  if (el.toggleCreativeMode) {
    el.toggleCreativeMode.disabled = false;
    el.toggleCreativeMode.checked = enabled;
  }
  if (el.badgeCreativeMode) {
    el.badgeCreativeMode.style.display = enabled ? 'inline-flex' : 'none';
  }

  // Mirror the same switch inside the FireflyGo controls card.
  const theoryToggle = document.getElementById('ff-theory-mode');
  if (theoryToggle && theoryToggle.checked !== enabled) theoryToggle.checked = enabled;

  renderLineup(state.statusData?.lineups);

  if (!silent) {
    showToast(t('toastCreativeModeToggled', {
      title: t('lblCreativeMode'),
      status: t(enabled ? 'enabled' : 'disabled')
    }), 'info');
  }
}

function setFireflyExtraStatus(messageKey, vars = {}, tone = 'info') {
  const node = document.getElementById('firefly-extra-status');
  if (!node) return;
  if (!messageKey) {
    node.textContent = '';
    delete node.dataset.tone;
    return;
  }
  node.textContent = t(messageKey, vars);
  node.dataset.tone = tone;
}

// Fills the extra_data form from the last known server/local values.
function renderFireflyExtras({ force = false } = {}) {
  const card = el.cardFireflyExtras;
  if (!card) return;
  if (fireflyExtrasDirty && !force) return;

  const extra = normalizeExtraData(state.fireflyExtraData) || FIREFLY_EXTRA_FALLBACK;
  const multiPath = extra.multi_path || {};
  const setting = extra.setting || {};
  const challenge = extra.challenge || {};
  const theory = extra.theory_craft || {};

  const setVal = (id, value) => {
    const node = document.getElementById(id);
    if (node) node.value = value ?? '';
  };
  const setChk = (id, value) => {
    const node = document.getElementById(id);
    if (node) node.checked = value === true;
  };
  const listText = (value) => (Array.isArray(value) ? value.join(', ') : '');

  setVal('ff-multi-path-main', multiPath.main ?? 0);
  setVal('ff-multi-path-march7', multiPath.march_7 ?? 0);
  setVal('ff-multi-path-main-list', listText(multiPath.multi_path_main));
  setVal('ff-multi-path-march7-list', listText(multiPath.multi_path_march_7));

  setChk('ff-setting-censorship', setting.censorship);
  setChk('ff-setting-hide-ui', setting.hide_ui);
  setFireflyInvasionPercent(fireflyInvasionToPercent(setting.invasion_percent));

  setVal('ff-challenge-skip-node', challenge.skip_node ?? 0);
  setVal('ff-challenge-peak-group', challenge.challenge_peak_group_id ?? 0);
  setVal('ff-challenge-peak-list', listText(challenge.challenge_peak_group_id_list));

  setChk('ff-theory-mode', state.creativeMode);
  setVal('ff-theory-cycle-count', theory.cycle_count ?? 0);
  setVal('ff-theory-stage-id', theory.stage_id ?? 0);
  setVal('ff-theory-lineup', listText(theory.custom_lineup));
  const hp = theory.hp;
  setVal('ff-theory-hp', hp && Object.keys(hp).length > 0 ? JSON.stringify(hp) : '');
  // With no script on record the switch goes off, but whatever is typed in
  // the editor stays, so turning Lua off and saving does not lose it.
  const hasLua = typeof extra.lua === 'string' && extra.lua.trim() !== '';
  if (hasLua) setVal('ff-lua', extra.lua);
  setChk('ff-lua-enabled', hasLua);
  syncFireflyLuaEditor();

  fireflyExtrasDirty = false;
  setFireflyExtraStatus('');
}

// Reads the form back into the FireflyGo ExtraData shape.
function readFireflyExtrasForm() {
  const val = (id) => document.getElementById(id)?.value ?? '';
  const chk = (id) => document.getElementById(id)?.checked === true;
  const nums = (id) => val(id)
    .split(/[\s,;]+/)
    .map(entry => entry.trim())
    .filter(Boolean)
    .map(entry => Number(entry))
    .filter(Number.isFinite);

  let hp = {};
  const hpRaw = val('ff-theory-hp').trim();
  if (hpRaw) {
    let parsed;
    try {
      parsed = JSON.parse(hpRaw);
    } catch (e) {
      throw new Error(t('fireflyHpInvalid'));
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error(t('fireflyHpInvalid'));
    }
    hp = parsed;
  }

  const luaRaw = val('ff-lua');
  // FireflyGo keeps cm and first_person in its settings but the game has no
  // such options, so the form leaves them as the server last had them.
  const knownSetting = normalizeExtraData(state.fireflyExtraData)?.setting || {};
  return normalizeExtraData({
    multi_path: {
      main: Number(val('ff-multi-path-main')) || 0,
      march_7: Number(val('ff-multi-path-march7')) || 0,
      multi_path_main: nums('ff-multi-path-main-list'),
      multi_path_march_7: nums('ff-multi-path-march7-list')
    },
    setting: {
      censorship: chk('ff-setting-censorship'),
      cm: knownSetting.cm === true,
      first_person: knownSetting.first_person === true,
      hide_ui: chk('ff-setting-hide-ui'),
      // The slider shows 0-100 but FireflyGo stores a 0-1 fraction.
      invasion_percent: Number(((Number(val('ff-setting-invasion-percent')) || 0) / 100).toFixed(2))
    },
    challenge: {
      skip_node: Number(val('ff-challenge-skip-node')) || 0,
      challenge_peak_group_id: Number(val('ff-challenge-peak-group')) || 0,
      challenge_peak_group_id_list: nums('ff-challenge-peak-list')
    },
    theory_craft: {
      hp,
      cycle_count: Number(val('ff-theory-cycle-count')) || 0,
      mode: chk('ff-theory-mode'),
      stage_id: Number(val('ff-theory-stage-id')) || 0,
      custom_lineup: nums('ff-theory-lineup')
    },
    // Switching Lua off stops sending it; the text stays in the editor.
    lua: chk('ff-lua-enabled') && luaRaw.trim() ? luaRaw : null
  });
}

// FireflyGo stores invasion_percent as 0-1. Older saves from this page held
// whole numbers (40 for 40%), so anything above 1 is read as a percent.
function fireflyInvasionToPercent(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.min(100, Math.round(n <= 1 ? n * 100 : n));
}

function setFireflyInvasionPercent(percent) {
  const range = document.getElementById('ff-setting-invasion-percent');
  if (range) range.value = String(percent);
  const output = document.getElementById('ff-setting-invasion-value');
  if (output) output.textContent = `${percent}%`;
  document.querySelectorAll('[data-invasion-preset]').forEach(button => {
    const active = Number(button.dataset.invasionPreset) === percent;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function syncFireflyLuaEditor() {
  const editor = document.getElementById('ff-lua-editor');
  if (editor) editor.hidden = document.getElementById('ff-lua-enabled')?.checked !== true;
}

function saveFireflyExtrasFromForm() {
  const extra = readFireflyExtrasForm();
  state.fireflyExtraData = extra;
  persistFireflyExtra(extra);
  fireflyExtrasDirty = false;
  return extra;
}

function setupFireflyExtrasEvents() {
  const card = el.cardFireflyExtras;
  if (!card) return;

  const markDirty = () => { fireflyExtrasDirty = true; };
  card.addEventListener('input', markDirty);
  card.addEventListener('change', markDirty);

  const invasionRange = document.getElementById('ff-setting-invasion-percent');
  invasionRange?.addEventListener('input', () => setFireflyInvasionPercent(Number(invasionRange.value) || 0));
  card.querySelectorAll('[data-invasion-preset]').forEach(button => {
    button.addEventListener('click', () => {
      if (!invasionRange) return;
      setFireflyInvasionPercent(Number(button.dataset.invasionPreset) || 0);
      // Same path as dragging, so the form is marked changed and Auto-Sync runs.
      invasionRange.dispatchEvent(new Event('input', { bubbles: true }));
      invasionRange.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });
  document.getElementById('ff-lua-enabled')?.addEventListener('change', () => {
    syncFireflyLuaEditor();
    if (document.getElementById('ff-lua-enabled')?.checked) document.getElementById('ff-lua')?.focus();
  });

  // With Auto-Sync on, a changed setting is sent by itself. `change` fires when
  // a toggle flips or a text field is left, so typing is not sent key by key;
  // a short delay folds several quick changes into one request.
  let autoSyncTimer = null;
  card.addEventListener('change', () => {
    if (!state.autoSync || state.serverMode !== 'firefly') return;
    clearTimeout(autoSyncTimer);
    autoSyncTimer = setTimeout(async () => {
      try {
        saveFireflyExtrasFromForm();
      } catch (err) {
        // Invalid input (for example the HP JSON) stays in the form for fixing.
        setFireflyExtraStatus('fireflyRequestFailedDetail', { message: err.message }, 'error');
        return;
      }
      setFireflyExtraStatus('fireflySyncing', {}, 'info');
      try {
        await pushFireflySync({ silent: true });
        setFireflyExtraStatus('fireflyAutoSynced', {}, 'success');
      } catch (err) {
        setFireflyExtraStatus('fireflyRequestFailedDetail', { message: err.message }, 'error');
        showToast(t('syncPushFailed', { server: MODE_LABELS.firefly, message: err.message }), 'error');
      }
    }, 600);
  });

  // Theory Craft is the FireflyGo name for Creative Mode.
  const theoryToggle = document.getElementById('ff-theory-mode');
  if (theoryToggle) {
    theoryToggle.addEventListener('change', (e) => {
      setCreativeMode(e.target.checked);
    });
  }

  const btnProbe = document.getElementById('btn-firefly-probe');
  if (btnProbe) {
    btnProbe.addEventListener('click', async () => {
      setFireflyExtraStatus('fireflyProbing', {}, 'info');
      btnProbe.disabled = true;
      try {
        await probeFirefly();
        setFireflyExtraStatus('fireflyProbeSuccess', {}, 'success');
      } catch (err) {
        setFireflyExtraStatus('fireflyRequestFailedDetail', { message: err.message }, 'error');
      } finally {
        btnProbe.disabled = false;
      }
    });
  }

  const btnSave = document.getElementById('btn-firefly-save-extra');
  if (btnSave) {
    btnSave.addEventListener('click', () => {
      try {
        saveFireflyExtrasFromForm();
        renderFireflyExtras({ force: true });
        setFireflyExtraStatus('fireflyExtraSaved', {}, 'success');
        showToast(t('fireflyExtraSaved'), 'success');
      } catch (err) {
        setFireflyExtraStatus('fireflyRequestFailedDetail', { message: err.message }, 'error');
      }
    });
  }

  const btnSync = document.getElementById('btn-firefly-sync');
  if (btnSync) {
    btnSync.addEventListener('click', async () => {
      btnSync.disabled = true;
      try {
        saveFireflyExtrasFromForm();
        setFireflyExtraStatus('fireflySyncing', {}, 'info');
        await pushFireflySync({ silent: true });
        setFireflyExtraStatus('fireflySyncSuccess', {}, 'success');
        showToast(t('fireflySyncSuccess'), 'success');
        refreshStatus();
      } catch (err) {
        setFireflyExtraStatus('fireflyRequestFailedDetail', { message: err.message }, 'error');
      } finally {
        btnSync.disabled = false;
      }
    });
  }
}

/* ------------------------------------------------------------------ *
 * Enka.network import (leftover characters -> freesr-data.json)
 * ------------------------------------------------------------------ */

const setEnkaStatus = (...args) => setImportStatus('enka-import-status', ...args);

function setImportStatus(nodeId, messageKey, vars = {}, tone = 'info') {
  const node = document.getElementById(nodeId);
  if (!node) return;
  if (!messageKey) {
    node.textContent = '';
    delete node.dataset.tone;
    return;
  }
  node.textContent = t(messageKey, vars);
  node.dataset.tone = tone;
}

// enka.network does not send CORS headers, so the browser goes through the
// /api/enka/:uid rewrite defined in vercel.json.
async function fetchEnkaProfile(uid) {
  let res;
  try {
    res = await fetch(`/api/enka/${encodeURIComponent(uid)}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(20000)
    });
  } catch (err) {
    throw new Error(t('enkaProxyUnavailable'));
  }
  if (res.status === 404) throw new Error(t('enkaUidNotFound'));
  if (res.status === 429) throw new Error(t('enkaRateLimited'));
  if (!res.ok) throw new Error(t('enkaFetchFailed', { status: res.status }));
  return await res.json();
}

async function applyEnkaImport(body, { uid = 0 } = {}) {
  let incoming;
  try {
    incoming = enkaToFreeSR(body, { ownerUid: uid });
  } catch (err) {
    throw new Error(err.message === 'ENKA_NO_AVATARS' ? t('enkaNoAvatars') : err.message);
  }

  const mode = document.getElementById('enka-import-mode').value;
  const { counts, error } = await applyImportedBuilds(incoming, mode);
  if (error) setEnkaStatus('enkaSyncFailed', { message: error.message }, 'warning');
  else setEnkaStatus('enkaImportDone', counts, 'success');
  return counts;
}

// The editor of the JSON page follows a change made elsewhere on that page.
function showFreesrInEditor() {
  if (state.currentJsonMode !== 'freesr' || !el.jsonEditor) return;
  el.jsonEditor.value = JSON.stringify(state.fullFreesrData, null, 2);
  if (el.jsonStatusInfo) el.jsonStatusInfo.textContent = t('jsonStatusMemory', { file: 'freesr-data.json' });
}

// ==========================================
// What changed between two game versions (js/version-diff.js)
// ==========================================
let diffRun = 0;
let diffShown = null;

async function openVersionDiff() {
  const [from, to] = ['diff-from', 'diff-to'].map(id => document.getElementById(id));
  try {
    const versions = await gameVersions();
    if (!from.options.length) {
      for (const select of [from, to]) select.replaceChildren(...versions.available.map(version => new Option(version, version)));
      from.value = versions.live;
      to.value = versions.latest;
      // Right after a release both are the same version.
      if (from.value === to.value) from.selectedIndex = Math.max(0, to.selectedIndex - 1);
    }
    await compareVersions();
  } catch (err) {
    document.getElementById('diff-status').textContent = t('diffFailed', { message: err.message });
  }
}

const diffName = (kind, id, entry) => {
  const own = { character: getAvatarInfo, lightcone: getLightconeInfo, relicset: getRelicSetInfo }[kind];
  const known = { character: AVATAR_METADATA, lightcone: LIGHTCONE_METADATA, relicset: RELIC_SET_METADATA }[kind]?.[id];
  return known ? own(id).name : entry?.[sourceLanguage(getCurrentLanguage())] || entry?.en || String(id);
};
const diffIcon = (kind, id) => {
  if (kind === 'character' && AVATAR_METADATA[id]) return getAvatarIconSrc(id);
  if (kind === 'lightcone' && LIGHTCONE_METADATA[id]) return getLightconeIconSrc(id);
  if (kind === 'relicset' && RELIC_SET_METADATA[id]) return getRelicImage(id);
  return '';
};

// Records are only read for what the source marks as touched, or all of them on
// request: a full comparison is several hundred files.
async function compareVersions({ all = false } = {}) {
  const run = ++diffRun;
  const status = document.getElementById('diff-status');
  const [from, to] = ['diff-from', 'diff-to'].map(id => document.getElementById(id).value);
  const language = sourceLanguage(getCurrentLanguage());
  diffShown = null;
  renderVersionDiff();
  if (from === to) { status.textContent = t('diffSame'); return; }
  status.textContent = t('diffLoading');
  try {
    const { new: marked = {} } = await gameVersions();
    const shown = { all, failed: 0, kinds: {} };
    const work = [];
    for (const kind of LISTS) {
      const [before, after] = await Promise.all([getList(from, kind), getList(to, kind)]);
      const { added, removed } = compareLists(before, after);
      shown.kinds[kind] = { before, after, added, removed, changed: [] };
      if (kind === 'monster') continue;
      const touched = new Set((marked[kind] || []).map(String));
      for (const id of Object.keys(after)) {
        if (before[id] && (all || touched.has(id) || JSON.stringify(before[id]) !== JSON.stringify(after[id]))) work.push([kind, id]);
      }
    }
    let done = 0;
    await inTurns(work, 6, async ([kind, id]) => {
      if (run !== diffRun) return;
      try {
        const [before, after] = await Promise.all([from, to].map(version => getDetail(version, kind, id, language)));
        const entries = compareRecords(readRecord(kind, before), readRecord(kind, after));
        if (entries.length) shown.kinds[kind].changed.push({ id, entries });
      } catch { shown.failed += 1; }
      done += 1;
      if (run === diffRun) status.textContent = t('diffProgress', { done, total: work.length });
    });
    if (run !== diffRun) return;
    diffShown = shown;
    const parts = [t(all ? 'diffDoneAll' : 'diffDoneSome', { from, to, total: work.length })];
    if (shown.failed) parts.push(t('diffSkipped', { count: shown.failed }));
    status.textContent = parts.join(' ');
    renderVersionDiff();
  } catch (err) {
    if (run === diffRun) status.textContent = t('diffFailed', { message: err.message });
  }
}

function renderVersionDiff() {
  const box = document.getElementById('diff-result');
  if (!diffShown) { box.innerHTML = ''; return; }
  const search = document.getElementById('diff-search').value.trim().toLowerCase();
  box.innerHTML = LISTS.map(kind => {
    const { before, after, added, removed, changed } = diffShown.kinds[kind];
    const label = id => diffName(kind, id, after[id] || before[id]);
    const wanted = id => !search || String(id).includes(search) || label(id).toLowerCase().includes(search);
    const chips = (ids, mark) => ids.filter(wanted).map(id => `<li class="${mark}">${diffIcon(kind, id) ? `<img src="${diffIcon(kind, id)}" alt="" loading="lazy" onerror="this.remove()">` : ''}${escapeHtml(label(id))} <small>${id}</small></li>`).join('');
    const news = chips(added, 'is-new');
    const gone = chips(removed, 'is-gone');
    const items = changed.filter(({ id }) => wanted(id)).sort((a, b) => b.id - a.id).map(({ id, entries }) => `
      <details class="diff-item">
        <summary>${escapeHtml(label(id))} <small>${id} · ${escapeHtml(t('diffCount', { count: entries.length }))}</small></summary>
        <dl>${entries.map(entry => `<dt>${escapeHtml(entry.name || t('diffStats'))}${entry.enhanced ? ` <small>${escapeHtml(t('diffEnhanced'))}</small>` : ''}</dt><dd>${compareWords(entry.before, entry.after).map(({ kind: part, text }) => {
          const tag = { old: 'del', new: 'ins' }[part];
          return tag ? `<${tag}>${escapeHtml(text)}</${tag}>` : escapeHtml(text);
        }).join('')}</dd>`).join('')}</dl>
      </details>`).join('');
    if (!news && !gone && !items) return '';
    return `<section class="card"><h2 class="enka-title">${escapeHtml(t(`diffKind_${kind}`))}</h2>
      ${news ? `<h3 class="form-label">${escapeHtml(t('diffNew'))}</h3><ul class="diff-ids">${news}</ul>` : ''}
      ${gone ? `<h3 class="form-label">${escapeHtml(t('diffGone'))}</h3><ul class="diff-ids">${gone}</ul>` : ''}
      ${items ? `<h3 class="form-label">${escapeHtml(t('diffChanged'))}</h3>${items}` : ''}</section>`;
  }).join('') || `<p class="card">${escapeHtml(t('diffNothing'))}</p>`;
}

function setupVersionDiff() {
  const on = (id, type, run) => document.getElementById(id).addEventListener(type, run);
  on('diff-from', 'change', () => compareVersions());
  on('diff-to', 'change', () => compareVersions());
  on('diff-search', 'input', renderVersionDiff);
  on('btn-diff-all', 'click', () => compareVersions({ all: true }));
}

// Merge imported characters into the save, redraw, and sync when that is on.
// `error` is a failed sync; the import itself is kept in the browser.
async function applyImportedBuilds(incoming, mode) {
  const base = state.fullFreesrData && typeof state.fullFreesrData === 'object' ? state.fullFreesrData : null;
  await keepJsonBackup('freesr');
  // A new preset holds only what was imported; the current builds stay in theirs.
  if (mode === 'new') await keepPresets(addProfile(openPresets(), presetContent(base), nextPresetName()));
  return putSave(mergeFreeSR(base, incoming, mode === 'merge' ? 'merge' : 'replace'));
}

// Puts another save in place of the current one, redraws, and syncs.
async function putSave(merged) {
  state.fullFreesrData = merged;
  await saveFreesrCache(merged);

  const counts = countFreeSRContent(merged);
  loadAvatars();
  loadEquipment();
  renderAvatarsGrid();
  updateCacheUsageDisplay();

  showFreesrInEditor();

  if (state.autoSync) {
    try {
      await saveFreesrChangesToServer();
      await refreshStatus();
    } catch (error) {
      return { counts, error };
    }
  } else {
    el.statAvatars.textContent = counts.avatars;
    el.statLightcones.textContent = counts.lightcones;
    el.statRelics.textContent = counts.relics;
  }

  return { counts };
}

// One JSON import: `source` names its card and texts, `convert` reads the file.
async function runBuildImport(source, convert, content) {
  const setStatus = (...args) => setImportStatus(`${source}-import-status`, ...args);
  let body;
  try {
    body = JSON.parse(content);
  } catch {
    setStatus(`${source}Invalid`, {}, 'error');
    return;
  }

  try {
    const { freesr, report } = convert(body, {
      base: state.fullFreesrData, avatars: AVATAR_METADATA, lightcones: LIGHTCONE_METADATA, relicSets: RELIC_SET_METADATA
    });
    const mode = document.getElementById(`${source}-import-mode`).value;
    const { error } = await applyImportedBuilds(freesr, mode);
    const notes = Object.entries(report).filter(([, count]) => count)
      .map(([key, count]) => t(`fribbelsNote_${key}`, { count }));
    const result = error ? t('enkaSyncFailed', { message: error.message }) : t('enkaImportDone', countFreeSRContent(freesr));
    const warn = error || report.unknownAvatars || report.unknownCones || report.badRelics || report.adjusted;
    setStatus('fribbelsResult', { result: [result, ...notes].join(' • ') }, warn ? 'warning' : 'success');
  } catch (err) {
    const key = { FRIBBELS_INVALID: 'fribbelsInvalid', FRIBBELS_NO_BUILDS: 'fribbelsNoBuilds', HOYOLAB_INVALID: 'hoyolabInvalid' }[err.message];
    setStatus(key || 'enkaFetchFailedDetail', { message: err.message }, 'error');
  }
}

async function runEnkaFetch() {
  const uid = normalizeEnkaUid(document.getElementById('enka-uid-input')?.value);
  if (!uid) {
    setEnkaStatus('enkaUidInvalid', {}, 'error');
    return;
  }

  const btn = document.getElementById('btn-enka-fetch');
  if (btn) btn.disabled = true;
  setEnkaStatus('enkaFetching', { uid }, 'info');
  try {
    const body = await fetchEnkaProfile(uid);
    await applyEnkaImport(body, { uid: Number(uid) });
  } catch (err) {
    setEnkaStatus('enkaFetchFailedDetail', { message: err.message }, 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function runEnkaPaste() {
  const raw = document.getElementById('enka-paste-input')?.value?.trim();
  if (!raw) {
    setEnkaStatus('enkaPasteEmpty', {}, 'warning');
    return;
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch (e) {
    setEnkaStatus('enkaPasteInvalid', {}, 'error');
    return;
  }

  const uid = normalizeEnkaUid(document.getElementById('enka-uid-input')?.value);
  setEnkaStatus('enkaFetching', { uid: uid || '—' }, 'info');
  try {
    await applyEnkaImport(body, { uid: Number(uid) || 0 });
  } catch (err) {
    setEnkaStatus('enkaFetchFailedDetail', { message: err.message }, 'error');
  }
}

function showImportPanel(tab) {
  document.querySelectorAll('[data-import-panel]').forEach(button => {
    const open = button === tab;
    button.classList.toggle('active', open);
    button.setAttribute('aria-selected', String(open));
    button.tabIndex = open ? 0 : -1;
    document.getElementById(button.dataset.importPanel).hidden = !open;
  });
}

function setupEnkaImportEvents() {
  const importTabs = [...document.querySelectorAll('[data-import-panel]')];
  importTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => showImportPanel(tab));
    tab.addEventListener('keydown', event => {
      const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!move) return;
      const next = importTabs[(index + move + importTabs.length) % importTabs.length];
      showImportPanel(next);
      next.focus();
    });
  });
  showImportPanel(importTabs[0]);
  document.getElementById('btn-json-guide').addEventListener('click', startJsonGuide);
  setupBuildPicker();
  setupJsonGuards();
  setupVersionDiff();
  document.getElementById('btn-hoyolab-paste').addEventListener('click', () => {
    runBuildImport('hoyolab', hoyolabToFreeSR, document.getElementById('hoyolab-paste-input').value);
  });
  const fribbelsFile = document.getElementById('fribbels-file-input');
  document.getElementById('btn-fribbels-file')?.addEventListener('click', () => fribbelsFile.click());
  fribbelsFile?.addEventListener('change', async () => {
    const [file] = fribbelsFile.files;
    if (file) await runBuildImport('fribbels', fribbelsToFreeSR, await file.text());
    fribbelsFile.value = ''; // so the same file can be picked again
  });
  document.getElementById('btn-enka-fetch')?.addEventListener('click', () => {
    runEnkaFetch();
  });
  document.getElementById('btn-enka-paste')?.addEventListener('click', () => {
    runEnkaPaste();
  });
  document.getElementById('enka-uid-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runEnkaFetch();
    }
  });
}

// Setup Event Listeners
// The theme itself is set in the head of index.html, before the first paint.
function setupTheme() {
  const options = [...document.querySelectorAll('[data-theme-option]')];
  const show = () => options.forEach((option) => option.setAttribute('aria-pressed', String(option.dataset.themeOption === document.documentElement.dataset.theme)));
  options.forEach((option) => option.addEventListener('click', () => {
    document.documentElement.dataset.theme = option.dataset.themeOption;
    localStorage.setItem('gac_srtool_theme', option.dataset.themeOption);
    show();
  }));
  show();
}

function setupEvents() {
  setupTheme();
  startWhatsNew();
  setupProfileEvents();
  document.getElementById('btn-tour-replay').addEventListener('click', () => startTour());
  document.getElementById('btn-notice-connect').addEventListener('click', connectNow);
  document.getElementById('btn-notice-guide').addEventListener('click', () => {
    document.getElementById('connect-notice').hidden = true;
    startTour(2);
  });
  document.getElementById('btn-auto-sync-off').addEventListener('click', () => {
    setAutoSync(false);
    showToast(t('autoSyncOff'), 'success');
  });
  document.getElementById('btn-auto-sync-keep').addEventListener('click', () => {
    keepsAutoSync = true;
    document.getElementById('auto-sync-notice').hidden = true;
  });
  document.getElementById('btn-notice-later').addEventListener('click', () => {
    connectNoticePutOff = true;
    showConnectNotice();
  });

  // Quick Ping & Refresh
  el.btnQuickPing.addEventListener('click', () => {
    showToast(t('checking'), 'info');
    resetPushServerState();
    refreshStatus({ ask: true });
  });

  // Settings Modal
  el.btnOpenSettings.addEventListener('click', () => {
    el.modalApiUrl.value = state.apiUrl;
    el.modalSettings.classList.add('active');
  });

  el.btnCloseModal.addEventListener('click', () => el.modalSettings.classList.remove('active'));
  el.btnModalCancel.addEventListener('click', () => el.modalSettings.classList.remove('active'));
  
  el.btnModalSave.addEventListener('click', () => {
    const newUrl = el.modalApiUrl.value.trim();
    if (newUrl) {
      state.apiUrl = newUrl;
      localStorage.setItem('gac_srtool_api_url', newUrl);
      el.modalSettings.classList.remove('active');
      showToast(t('settingsSaved'), 'success');
      resetPushServerState();
      refreshStatus({ ask: true });
    }
  });

  // Character Detail Modal Controls
  el.btnCloseAvatarModal.addEventListener('click', closeAvatarDetailModal);
  document.getElementById('btn-modal-cancel-avatar')?.addEventListener('click', closeAvatarDetailModal);
  el.btnModalSaveAvatar.addEventListener('click', () => saveAvatarDetails(true));
  el.modalCharSwitcher.addEventListener('click', (e) => {
    const item = e.target.closest('[data-avatar-id]');
    if (item) switchAvatarDetail(Number(item.dataset.avatarId));
  });
  el.modalCharSwitcher.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: 'previousElementSibling', ArrowRight: 'nextElementSibling' }[e.key];
    if (!step) return;
    e.preventDefault();
    document.activeElement[step]?.focus();
  });
  el.btnModalMaxSkills.addEventListener('click', maxSkillsForAvatar);
  el.rangeCharEnergy.addEventListener('input', () => setCharEnergy(el.rangeCharEnergy.value));
  el.btnModalEnergy50.addEventListener('click', () => setCharEnergyRatio(0.5));
  el.btnModalEnergy100.addEventListener('click', () => setCharEnergyRatio(1));
    document.getElementById('btn-modal-nova-flare')?.addEventListener('click', toggleNovaFlare);

  // E6S5 and E0S1 Preset Buttons
  el.btnModalE6S5?.addEventListener('click', applyE6S5Build);
  el.btnModalE0S1?.addEventListener('click', applyE0S1Build);

  setupSkillLevels();

  document.getElementById('btn-overview-lc')?.addEventListener('click', () => {
    if (state.selectedAvatarDetail) openLightconePicker(state.selectedAvatarDetail.avatar_id);
  });
  document.getElementById('btn-overview-relics')?.addEventListener('click', () => switchModalSubtab('modaltab-relics'));

  // Lightcone Picker Modal Controls
  document.getElementById('btn-close-lc-picker')?.addEventListener('click', () => {
    document.getElementById('modal-select-lightcone')?.classList.remove('active');
  });
  document.getElementById('btn-lc-picker-close')?.addEventListener('click', () => {
    document.getElementById('modal-select-lightcone')?.classList.remove('active');
  });
  document.getElementById('lc-picker-search')?.addEventListener('input', () => {
    renderLightconePickerGrid();
  });
  document.getElementById('lc-picker-filter-path')?.addEventListener('change', () => {
    renderLightconePickerGrid();
  });
  document.getElementById('lc-picker-rank')?.addEventListener('change', () => {
    renderLightconePickerGrid();
  });
  document.getElementById('btn-lc-picker-unequip')?.addEventListener('click', async () => {
    if (state.lcPickerAvatarId) {
      await unequipLightconeFromAvatar(state.lcPickerAvatarId);
    }
    document.getElementById('modal-select-lightcone')?.classList.remove('active');
  });

  // Top Bar Characters Tab Quick Actions
  document.getElementById('btn-all-avatars-e0s1')?.addEventListener('click', quickSetAllAvatarsE0S1);
  document.getElementById('btn-four-stars-e6').addEventListener('click', quickSetFourStarsE6);

  // Relic Tab Controls in Modal
  el.btnModalRelicsAuto?.addEventListener('click', async () => {
    if (!state.selectedAvatarDetail) return;
    const aid = state.selectedAvatarDetail.avatar_id;
    await autoEquipRecommendedRelics(aid, true);
    renderModalRelicsTab(aid);
    renderModalOverviewTab(aid);
    renderShowcaseCard(aid);
  });

  el.btnModalRelicsClear?.addEventListener('click', async () => {
    if (!state.selectedAvatarDetail) return;
    const aid = state.selectedAvatarDetail.avatar_id;
    const msg = t('confirmClearRelics') || 'คุณแน่ใจหรือไม่ว่าต้องการถอดรีลิกส์ทั้งหมดของตัวละครนี้?';
    if (!confirm(msg)) return;
    const relics = state.fullFreesrData?.relics || [];
    let unequippedCount = 0;
    relics.forEach(r => {
      if (r.equip_avatar === aid) {
        r.equip_avatar = 0;
        unequippedCount++;
      }
    });
    if (unequippedCount > 0) {
      await pushOrCacheFreesr();
      showToast(t('toastRelicsCleared', { count: unequippedCount }) || `ถอดรีลิกส์เรียบร้อย (${unequippedCount} ชิ้น)`, 'info');
      renderModalRelicsTab(aid);
      renderModalOverviewTab(aid);
      renderShowcaseCard(aid);
      loadEquipment();
    } else {
  showToast(t('toastNoEquippedRelics'), 'warning');
    }
  });

  // Relic Slot Picker Modal Controls
  el.btnCloseSlotPicker?.addEventListener('click', () => {
    el.modalSelectRelicSlot?.classList.remove('active');
  });

  el.btnSlotPickerQuickGen?.addEventListener('click', async () => {
    if (state.slotPickerAvatarId && state.slotPickerSlot) {
      await quickGenSlotRelic(state.slotPickerAvatarId, state.slotPickerSlot);
    }
  });

  // Lightcone Controls in Modal
  document.querySelectorAll('.lc-super-pip').forEach(btn => {
    btn.addEventListener('click', () => {
      const r = parseInt(btn.getAttribute('data-rank'), 10);
      updateLcRankPips(r);
      const curLcId = parseInt(el.modalLcId?.value, 10);
      const curLvl = parseInt(el.modalLcLevel?.value, 10) || 80;
      if (curLcId) updateModalLcFullView(curLcId, r, curLvl);
      if (state.selectedAvatarDetail) renderShowcaseCard(state.selectedAvatarDetail.avatar_id);
    });
  });

  document.getElementById('btn-modal-pick-lc')?.addEventListener('click', () => {
    if (state.selectedAvatarDetail) openLightconePicker(state.selectedAvatarDetail.avatar_id);
  });

  // Lightcone Level Slider & Input sync
  el.rangeLcLevel?.addEventListener('input', () => {
    const lvl = parseInt(el.rangeLcLevel.value, 10);
    if (el.modalLcLevel) el.modalLcLevel.value = lvl;
    if (el.modalLcLvlVal) el.modalLcLvlVal.textContent = `${lvl} / 80`;
    if (el.modalLcRankBadge) el.modalLcRankBadge.textContent = `S${selectedLcRank} • Lv.${lvl}`;
  });

  el.modalLcLevel?.addEventListener('input', () => {
    const lvl = parseInt(el.modalLcLevel.value, 10) || 1;
    if (el.rangeLcLevel) el.rangeLcLevel.value = lvl;
    if (el.modalLcLvlVal) el.modalLcLvlVal.textContent = `${lvl} / 80`;
    if (el.modalLcRankBadge) el.modalLcRankBadge.textContent = `S${selectedLcRank} • Lv.${lvl}`;
  });

  // Apply change Light Cone button
  el.btnModalApplyChangeLc?.addEventListener('click', () => {
    if (!el.selectModalChangeLc || !state.selectedAvatarDetail) return;
    const newLcId = parseInt(el.selectModalChangeLc.value, 10);
    const aid = state.selectedAvatarDetail.avatar_id;
    const curLvl = parseInt(el.modalLcLevel?.value, 10) || 80;

    updateModalLcFullView(newLcId, selectedLcRank, curLvl);
    const lcInfo = getLightconeInfo(newLcId);
    showToast(t('toastLightConeChanged', { name: lcInfo.name }), 'info');
    renderShowcaseCard(aid);
  });

  // Showcase Toolbar Controls
  el.btnShowcaseCopyText?.addEventListener('click', () => {
    if (state.selectedAvatarDetail) copyShowcaseText(state.selectedAvatarDetail.avatar_id);
  });

  document.getElementById('showcase-style-switch')?.addEventListener('click', (event) => {
    const style = event.target.closest('[data-card-style]')?.dataset.cardStyle;
    if (!style) return;
    localStorage.setItem('gac_srtool_showcase_style', style);
    if (state.selectedAvatarDetail) renderShowcaseCard(state.selectedAvatarDetail.avatar_id);
  });

  el.btnShowcaseExportImg?.addEventListener('click', () => {
    if (state.selectedAvatarDetail) exportShowcaseImage(state.selectedAvatarDetail.avatar_id);
  });

  el.btnShowcaseAutoRelics?.addEventListener('click', () => {
    if (state.selectedAvatarDetail) autoEquipRecommendedRelics(state.selectedAvatarDetail.avatar_id, true);
  });

  // Quick Preset Buttons for Character Modal
  document.querySelectorAll('.btn-lvl-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      const lvl = parseInt(btn.getAttribute('data-lvl'), 10);
      el.modalCharLevel.value = lvl;
      if (lvl > 70) el.modalCharPromotion.value = 6;
      else if (lvl > 60) el.modalCharPromotion.value = 5;
      else if (lvl > 50) el.modalCharPromotion.value = 4;
      else if (lvl > 40) el.modalCharPromotion.value = 3;
      else if (lvl > 20) el.modalCharPromotion.value = 1;
      else el.modalCharPromotion.value = 0;
    });
  });

  document.querySelectorAll('.btn-prom-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      el.modalCharPromotion.value = btn.getAttribute('data-prom');
    });
  });

  el.btnModalQuickE0?.addEventListener('click', () => {
    if (state.selectedAvatarDetail) state.selectedAvatarDetail.rank = 0;
    renderModalEidolonPips(0);
  });

  el.btnModalQuickE6?.addEventListener('click', () => {
    if (state.selectedAvatarDetail) state.selectedAvatarDetail.rank = 6;
    renderModalEidolonPips(6);
  });

  // Lineup Picker Modal Controls
  el.btnClosePickerModal.addEventListener('click', () => el.modalLineupPicker.classList.remove('active'));
  el.pickerSearch.addEventListener('input', renderPickerGrid);

  // Avatar assignment picker (Add Relic / Add Light Cone)
  el.addRelicAvatarBtn?.addEventListener('click', () => openAvatarAssignPicker('relic'));
  el.addLcAvatarBtn?.addEventListener('click', () => openAvatarAssignPicker('lc'));
  el.assignPickerSearch?.addEventListener('input', renderAvatarAssignGrid);
  el.btnCloseAssignPicker?.addEventListener('click', closeAvatarAssignPicker);
  el.btnCancelAssignPicker?.addEventListener('click', closeAvatarAssignPicker);
  el.btnConfirmAssignPicker?.addEventListener('click', confirmAvatarAssign);
  el.modalAvatarAssign?.addEventListener('click', (e) => {
    if (e.target === el.modalAvatarAssign) closeAvatarAssignPicker();
  });
  // Esc closes only the picker, keeping the parent Add Relic / Add LC form open.
  el.modalAvatarAssign?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      closeAvatarAssignPicker();
    }
  });

  // Creative Mode Toggle (= FireflyGo theory_craft.mode)
  if (el.toggleCreativeMode) {
    el.toggleCreativeMode.checked = state.creativeMode;
    el.toggleCreativeMode.disabled = false;
    el.toggleCreativeMode.addEventListener('change', (e) => {
      setCreativeMode(e.target.checked);
    });
  }

  // Quick Action Buttons on Dashboard
  el.btnQuickLineupE0S1?.addEventListener('click', quickSetLineupE0S1);
  el.btnQuickLineupRelics?.addEventListener('click', quickEquipLineupRelics);
  el.btnQuickUnlockAllAvatars?.addEventListener('click', quickUnlockAllAvatars);
  el.btnQuickAddAllLcs?.addEventListener('click', quickAddAll5StarLightcones);
  el.btnQuickTeleportTrain?.addEventListener('click', quickTeleportAstralExpress);
  el.btnQuickClearLineup?.addEventListener('click', quickClearLineup);
  document.getElementById('btn-lineup-use-game')?.addEventListener('click', () => quickClearLineup());
  document.getElementById('btn-lineup-m7-apply')?.addEventListener('click', applyMarch7thTeam);
  document.getElementById('btn-lineup-m7-game')?.addEventListener('click', resetMarch7thTeam);
  el.btnMaxAllAvatars?.addEventListener('click', maxAllAvatars);
  document.getElementById('btn-all-techniques')?.addEventListener('click', enableAllTechniques);

  // Persistent / Character Path Form Submit
  el.formPersistentChars.addEventListener('submit', async (e) => {
    e.preventDefault();
    const mc = el.persistentMcSelect.value;
    const march = el.persistentMarchSelect.value;

    if (state.serverMode === 'firefly') {
      state.dataGameData = state.dataGameData || { ...DEFAULT_DATA_GAME };
      state.dataGameData.char_path = state.dataGameData.char_path || {};
      state.dataGameData.char_path.main = FIREFLY_MC_MAP[mc] || 8010;
      state.dataGameData.char_path.march_7 = FIREFLY_MARCH_MAP[march] || 1224;
      await saveDataGameCache(state.dataGameData);

      let serverUpdated = false;
      if (state.isConnected) {
        try {
          await apiCall('/api/data-in-game', 'POST', state.dataGameData);
          serverUpdated = true;
        } catch (e) {
          serverUpdated = await trySaveFreesr();
        }
      }
      // Offline edits are saved locally (the header chip says so); a failed
      // push while connected has already reported itself.
      if (serverUpdated || !state.isConnected) showToast(t('toastCharacterSettingsSaved'), 'success');
      refreshStatus();
      return;
    }

    try {
      await apiCall('/api/persistent', 'POST', {
        main_character: mc,
        march_type: march
      });
      showToast(t('toastCharacterSettingsSaved'), 'success');
      refreshStatus();
    } catch (err) {
      showError(err);
    }
  });

  // Persistent Toggles
  document.getElementById('btn-save-camera')?.addEventListener('click', async () => {
    const button = document.getElementById('btn-save-camera');
    const select = getCameraModeSelect();
    const distanceInput = getCameraDistanceInput();
    if (!button || !select || !distanceInput || cameraSettingsCache.busy) return;

    const mode = select.value === 'facecam' ? 'facecam' : 'freecam';
    const distance = Number(distanceInput.value);
    if (!Number.isFinite(distance) || distance < 0.5 || distance > 5) {
      showToast(t('cameraDistanceError'), 'error');
      return;
    }
    if (!state.isConnected || state.serverMode !== 'gac') {
      showToast(t('cameraSaveOfflineError'), 'error');
      updateCameraSaveStatus();
      return;
    }

    cameraSettingsCache.busy = true;
    updateCameraSaveStatus();
    button.textContent = t('cameraSaving');
    try {
      const saved = await apiCall('/api/camera', 'POST', { mode, distance });
      const payload = saved?.camera_settings || saved || {};
      const settings = {
        mode: payload.mode === 'facecam' ? 'facecam' : (payload.mode === 'freecam' ? 'freecam' : mode),
        distance: clampCameraDistance(payload.distance ?? distance)
      };
      state.persistentData = state.persistentData || {};
      state.persistentData.camera_settings = settings;
      savePersistentCache(state.persistentData);
      applyCameraSettings(settings);
      showToast(t('cameraSaved'), 'success');
    } catch (err) {
      cameraSettingsCache.dirty = true;
      cameraSettingsCache.error = true;
      showError(err);
    } finally {
      cameraSettingsCache.busy = false;
      button.textContent = t('cameraSave');
      updateCameraSaveStatus();
    }
  });

  // Time Scale settings save (the /api/time-mod counterpart of the camera card)
  document.getElementById('btn-save-time')?.addEventListener('click', async () => {
    const button = document.getElementById('btn-save-time');
    const scaleInput = getTimeScaleInput();
    if (!button || !scaleInput || timeSettingsCache.busy) return;

    const scale = Number(scaleInput.value);
    if (!Number.isFinite(scale) || scale < 0 || scale > 5) {
      showToast(t('timeScaleError'), 'error');
      return;
    }
    if (!state.isConnected || state.serverMode !== 'gac') {
      showToast(t('timeSaveOfflineError'), 'error');
      updateTimeSaveStatus();
      return;
    }

    timeSettingsCache.busy = true;
    updateTimeSaveStatus();
    button.textContent = t('timeSaving');
    try {
      const saved = await apiCall('/api/time-mod', 'POST', { scale });
      const payload = saved?.time_mod_settings || saved || {};
      const settings = { scale: clampTimeScale(payload.scale ?? scale) };
      state.persistentData = state.persistentData || {};
      state.persistentData.time_mod_settings = settings;
      savePersistentCache(state.persistentData);
      applyTimeSettings(settings);
      showToast(t('timeSaved'), 'success');
    } catch (err) {
      timeSettingsCache.dirty = true;
      timeSettingsCache.error = true;
      showError(err);
    } finally {
      timeSettingsCache.busy = false;
      button.textContent = t('timeSave');
      updateTimeSaveStatus();
    }
  });
  document.getElementById('btn-save-aha-help')?.addEventListener('click', async () => {
    if (voracityEditor) { await saveVoracity(); return; }
    const select = document.getElementById('aha-help-level');
    const button = document.getElementById('btn-save-aha-help');
    if (!select || !button || select.disabled) return;
    button.disabled = true;
    try {
      await apiCall('/api/aha-help', 'POST', { level: select.value === '' ? null : Number(select.value) });
      select.dataset.savedValue = select.value;
      const status = document.getElementById('aha-help-status');
      const statusText = document.getElementById('aha-help-status-text');
      if (status?.dataset) status.dataset.state = 'saved';
      if (statusText) statusText.textContent = t('ahaHelpStatusSaved');
      document.querySelectorAll('#aha-help-options .aha-help-option').forEach(option => {
        const selected = option.dataset.value === select.value;
        option.classList.toggle('is-selected', selected);
        option.setAttribute('aria-pressed', String(selected));
      });
      showToast(t('ahaHelpSavedToast'), 'success');
    } catch (err) {
      const status = document.getElementById('aha-help-status');
      const statusText = document.getElementById('aha-help-status-text');
      if (status?.dataset) status.dataset.state = 'error';
      if (statusText) statusText.textContent = t('ahaHelpStatusSaveError', { error: err.message });
      showError(err);
    } finally { button.disabled = select.disabled; }
  });
  setupMonsterSettingsEvents();
  setupFireflyEndgameEvents();
  el.btnSavePersistentToggles.addEventListener('click', async () => {
    const sw = el.toggleSwGlobal.checked;
    const castorice = el.toggleCastoriceGlobal.checked;
    const aha = el.toggleAhaGlobal ? el.toggleAhaGlobal.checked : true;
    try {
      await apiCall('/api/persistent', 'POST', {
        enable_sw_global: sw,
        enable_castorice_global: castorice,
        enable_aha_global: aha
      });
      showToast(t('toastGlobalSwitchSaved'), 'success');
      refreshStatus();
    } catch (err) {
      showError(err);
    }
  });

  // Equipment Add Modal Controls
  if (el.btnOpenAddLc) {
    el.btnOpenAddLc.addEventListener('click', openAddLcModal);
  }
  if (el.btnCloseAddLcModal) {
    el.btnCloseAddLcModal.addEventListener('click', () => el.modalAddLc.classList.remove('active'));
  }
  if (el.btnCancelAddLc) {
    el.btnCancelAddLc.addEventListener('click', () => el.modalAddLc.classList.remove('active'));
  }
  if (el.formAddLc) {
    el.formAddLc.addEventListener('submit', handleAddLcSubmit);
  }
  document.getElementById('add-lc-search')?.addEventListener('input', () => renderAddLcVisualGrid());
  document.getElementById('add-lc-filter-path')?.addEventListener('change', () => renderAddLcVisualGrid());
  document.getElementById('add-lc-filter-rarity')?.addEventListener('change', () => renderAddLcVisualGrid());

  if (el.btnOpenAddRelic) {
    el.btnOpenAddRelic.addEventListener('click', openAddRelicModal);
  }
  if (el.btnCloseAddRelicModal) {
    el.btnCloseAddRelicModal.addEventListener('click', () => el.modalAddRelic.classList.remove('active'));
  }
  if (el.btnCancelAddRelic) {
    el.btnCancelAddRelic.addEventListener('click', () => el.modalAddRelic.classList.remove('active'));
  }
  document.getElementById('add-relic-search')?.addEventListener('input', renderAddRelicSetGrid);
  if (el.addRelicSlot) {
    el.addRelicSlot.addEventListener('change', (e) => updateRelicMainAffixes(e.target.value));
  }
  if (el.formAddRelic) {
    el.formAddRelic.addEventListener('submit', handleAddRelicSubmit);
  }

  // Equipment Subtab Switching & Filters (Tiles View)
  if (el.btnEqSubtabLc) {
    el.btnEqSubtabLc.addEventListener('click', () => {
      state.eqActiveSubtab = 'lc';
      el.btnEqSubtabLc.classList.add('active', 'btn-primary');
      el.btnEqSubtabLc.classList.remove('btn-secondary');
      el.btnEqSubtabRelic.classList.remove('active', 'btn-primary');
      el.btnEqSubtabRelic.classList.add('btn-secondary');
      if (el.lightconesGrid) el.lightconesGrid.style.display = 'grid';
      if (el.relicsGrid) el.relicsGrid.style.display = 'none';
      if (el.btnOpenAddLc) el.btnOpenAddLc.style.display = '';
      if (el.btnOpenAddRelic) el.btnOpenAddRelic.style.display = 'none';
      if (el.eqInspectorCard) el.eqInspectorCard.style.display = 'none';
      updateEquipmentFilterExtraOptions();
      renderEquipment();
    });
  }

  if (el.btnEqSubtabRelic) {
    el.btnEqSubtabRelic.addEventListener('click', () => {
      state.eqActiveSubtab = 'relic';
      el.btnEqSubtabRelic.classList.add('active', 'btn-primary');
      el.btnEqSubtabRelic.classList.remove('btn-secondary');
      el.btnEqSubtabLc.classList.remove('active', 'btn-primary');
      el.btnEqSubtabLc.classList.add('btn-secondary');
      if (el.relicsGrid) el.relicsGrid.style.display = 'grid';
      if (el.lightconesGrid) el.lightconesGrid.style.display = 'none';
      if (el.btnOpenAddRelic) el.btnOpenAddRelic.style.display = '';
      if (el.btnOpenAddLc) el.btnOpenAddLc.style.display = 'none';
      if (el.eqInspectorCard) el.eqInspectorCard.style.display = 'none';
      updateEquipmentFilterExtraOptions();
      renderEquipment();
    });
  }

  if (el.eqSearch) el.eqSearch.addEventListener('input', renderEquipment);
  if (el.eqFilterRarity) el.eqFilterRarity.addEventListener('change', renderEquipment);
  if (el.eqFilterEquipped) el.eqFilterEquipped.addEventListener('change', renderEquipment);
  if (el.eqFilterExtra) el.eqFilterExtra.addEventListener('change', renderEquipment);

  updateEquipmentFilterExtraOptions();

  // Avatar Search & Filters
  el.avatarSearch.addEventListener('input', renderAvatarsGrid);
  el.avatarFilterRarity.addEventListener('change', renderAvatarsGrid);
  el.avatarFilterElement.addEventListener('change', renderAvatarsGrid);
  document.getElementById('avatar-filter-favorites')?.addEventListener('click', (event) => {
    favoritesOnly = !favoritesOnly;
    event.currentTarget.setAttribute('aria-pressed', String(favoritesOnly));
    renderAvatarsGrid();
  });
  document.getElementById('avatar-element-chips')?.addEventListener('click', (event) => {
    const chip = event.target.closest('.element-chip');
    if (!chip) return;
    el.avatarFilterElement.value = chip.dataset.element;
    document.querySelectorAll('#avatar-element-chips .element-chip').forEach(other => {
      other.setAttribute('aria-pressed', String(other === chip));
    });
    el.avatarFilterElement.dispatchEvent(new Event('change'));
  });
  el.avatarFilterPath?.addEventListener('change', renderAvatarsGrid);
  el.btnReloadAvatars.addEventListener('click', loadAvatars);

  // Enhancements Sub-Tabs & Bulk Controls
  document.getElementById('btn-enhance-tab-exrank')?.addEventListener('click', () => switchEnhanceSubtab('exrank'));
  document.getElementById('btn-enhance-tab-novaflare')?.addEventListener('click', () => switchEnhanceSubtab('novaflare'));
  el.btnExrankEnableAll?.addEventListener('click', () => toggleAllExRanks(true));
  el.btnExrankDisableAll?.addEventListener('click', () => toggleAllExRanks(false));
  el.btnNovaflareEnableAll?.addEventListener('click', () => toggleAllNovaFlares(true));
  el.btnNovaflareDisableAll?.addEventListener('click', () => toggleAllNovaFlares(false));

  // JSON Tab Controls
  el.btnSelectFreesr?.addEventListener('click', () => loadJsonData('freesr').then(renderJsonUndo));
  el.btnSelectPersistent?.addEventListener('click', () => loadJsonData('persistent').then(renderJsonUndo));
  el.btnSelectDatagame?.addEventListener('click', () => loadJsonData('datagame').then(renderJsonUndo));
  
  el.btnJsonBeautify.addEventListener('click', () => {
    try {
      const parsed = JSON.parse(el.jsonEditor.value);
      el.jsonEditor.value = JSON.stringify(parsed, null, 2);
    showToast(t('toastJsonFormatted'), 'info');
    } catch (err) {
      showToast(t('jsonInvalid'), 'error');
    }
  });

  el.btnJsonSave.addEventListener('click', () => saveJsonData());
  el.jsonEditor.addEventListener('input', () => {
    if (!jsonLoadPending) el.btnJsonSave.disabled = !el.jsonEditor.value.trim();
  });

  el.btnJsonDownload.addEventListener('click', async () => {
    let text = el.jsonEditor.value;
    let added = 0;
    if (state.currentJsonMode === 'freesr') {
      try {
        const result = checkOutgoing(JSON.parse(text));
        const problems = showJsonCheck(result);
        if (problems.length && !window.confirm([t('checkDownloadAsk'), ...problems].join('\n'))) return;
        added = result.added;
        // The file is copied straight into the server's folder, so it needs the
        // same complete fields as a sync.
        const file = state.serverMode === 'robin' ? { ...result.file, ...await robinSave(result.file) } : result.file;
        text = JSON.stringify(file, null, 2);
      } catch {
        // Unfinished edits are downloaded as typed.
      }
    }
    const blob = new Blob([text], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    // Name it after the real file and the local time, e.g. freesr-data-2026-11-17-1530.json
    const base = { freesr: 'freesr-data', persistent: 'persistent', datagame: 'data-in-game' }[state.currentJsonMode] || state.currentJsonMode;
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
    a.download = `${base}-${stamp}.json`;
    a.click();
    showToast(t(added ? 'toastFileDownloadedFilled' : 'toastFileDownloaded', { file: a.download, count: added }), 'success');
  });

  el.jsonFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const mode = parsed?.avatars || parsed?.lightcones || parsed?.relics ? 'freesr' : state.currentJsonMode === 'freesr' ? 'freesr' : 'persistent';
        if (!allowJsonChange(mode, parsed)) return;
        await keepJsonBackup(mode);
        el.jsonEditor.value = JSON.stringify(parsed, null, 2);
        if (!jsonLoadPending) el.btnJsonSave.disabled = false;

        let recognized = false;
        let isFreesr = false;
        let isPersistent = false;

        // If freesr-data.json was uploaded (has avatars, lightcones, or relics)
        if (parsed.avatars || parsed.lightcones || parsed.relics) {
          recognized = true;
          isFreesr = true;
          state.fullFreesrData = parsed;
          await saveFreesrCache(parsed);

          if (parsed.avatars) {
            for (const aid in parsed.avatars) {
              const av = parsed.avatars[aid];
              const found = state.avatarsList.find(a => a.avatar_id === parseInt(aid, 10));
              if (found) {
                found.level = av.level || 80;
                found.promotion = av.promotion || 6;
                found.rank = av.data?.rank ?? 6;
              }
            }
            renderAvatarsGrid();
          }

          loadEquipment();

          if (parsed.battle_config?.custom_battle_lineup || parsed.lineups) {
            const lineups = parsed.lineups || parsed.battle_config?.custom_battle_lineup;
            state.statusData = state.statusData || {};
            state.statusData.lineups = lineups;
            renderLineup(lineups);
          }
        }

        // If persistent or has lineups
        if (!isFreesr && (parsed.main_character || parsed.march_type || parsed.lineups)) {
          recognized = true;
          isPersistent = true;
          state.persistentData = parsed;
          await savePersistentCache(parsed);

          if (parsed.lineups) {
            state.statusData = state.statusData || {};
            state.statusData.lineups = parsed.lineups;
            renderLineup(parsed.lineups);
          }
          if (parsed.main_character && el.persistentMcSelect) {
            el.persistentMcSelect.value = parsed.main_character;
          }
          if (parsed.march_type && el.persistentMarchSelect) {
            el.persistentMarchSelect.value = parsed.march_type;
          }
          if (el.toggleSwGlobal && parsed.enable_sw_global !== undefined) {
            el.toggleSwGlobal.checked = parsed.enable_sw_global !== false;
          }
          if (el.toggleCastoriceGlobal && parsed.enable_castorice_global !== undefined) {
            el.toggleCastoriceGlobal.checked = parsed.enable_castorice_global !== false;
          }
          if (el.toggleAhaGlobal && parsed.enable_aha_global !== undefined) {
            el.toggleAhaGlobal.checked = parsed.enable_aha_global !== false;
          }
        }

        if (!recognized) {
          if (state.currentJsonMode === 'freesr') {
            isFreesr = true;
            state.fullFreesrData = parsed;
            await saveFreesrCache(parsed);
            loadEquipment();
          } else {
            isPersistent = true;
            state.persistentData = parsed;
            await savePersistentCache(parsed);
          }
        }

        // Automatically push to server upon file upload
        let serverSaved = false;
        let serverError = null;
        try {
          if (isFreesr) {
            await saveFreesrChangesToServer();
            serverSaved = true;
          } else if (isPersistent) {
            if (state.serverMode === 'gac') {
              await apiCall('/api/persistent', 'POST', parsed);
            } else {
              await saveFreesrChangesToServer();
            }
            serverSaved = true;
          }
        } catch (sErr) {
          serverError = sErr.message;
        }

        updateCacheUsageDisplay();
        refreshStatus();

        if (serverSaved) {
          showToast(t('toastDataSavedServer', { file: file.name }), 'success');
        } else if (serverError) {
          showToast(t('toastDataCacheOnlyFailure', { file: file.name, error: serverError }), 'warning');
        } else {
          showToast(t('toastDataSavedOffline', { file: file.name }), 'info');
        }
      } catch (err) {
        showToast(t('jsonInvalid') || 'ไฟล์ JSON ไม่ถูกต้อง', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // -------------------------------------------------------------
  // Settings Tab Controls & Diagnostics
  // -------------------------------------------------------------
  if (el.settingApiUrl) {
    el.settingApiUrl.value = state.apiUrl;
  }

  // Quick URL Preset Chips
  document.querySelectorAll('.btn-quick-url').forEach(btn => {
    btn.addEventListener('click', () => {
      if (el.settingApiUrl) {
        el.settingApiUrl.value = btn.dataset.url;
        showToast(t('toastEndpointSelected', { url: btn.dataset.url }), 'info');
      }
    });
  });

  document.getElementById('btn-api-check')?.addEventListener('click', () => { runApiCheck(); });

  // March7thHoney login. Typing changes the account, so the last result is stale.
  if (el.settingM7User) el.settingM7User.value = state.march7thUser;
  if (el.settingM7Pass) el.settingM7Pass.value = state.march7thPass;
  const syncMarch7thLogin = () => {
    state.march7thUser = el.settingM7User?.value ?? '';
    state.march7thPass = el.settingM7Pass?.value ?? '';
    state.march7thConnected = false;
    storeMarch7thCredentials();
  };
  el.settingM7User?.addEventListener('input', syncMarch7thLogin);
  el.settingM7Pass?.addEventListener('input', syncMarch7thLogin);

  // Ping Latency Test
  if (el.btnTestConnection) {
    el.btnTestConnection.addEventListener('click', async () => {
      const targetUrl = completeAddress(el.settingApiUrl?.value || state.apiUrl);
      const isFirefly = state.serverMode === 'firefly';
      const isRobin = state.serverMode === 'robin';
      const isMarch7th = state.serverMode === 'march7th';
      if (el.pingLatencyBadge) {
        el.pingLatencyBadge.style.display = 'inline-block';
        el.pingLatencyBadge.textContent = '...';
        el.pingLatencyBadge.style.backgroundColor = 'var(--bg-card)';
        el.pingLatencyBadge.style.color = 'var(--text-muted)';
      }

      // Adopt the URL typed in the field so the probe and later syncs agree.
      const previousUrl = state.apiUrl;
      state.apiUrl = targetUrl || state.apiUrl;

      const t0 = performance.now();
      try {
        if (isFirefly) {
          await probeFirefly({ silent: true });
        } else if (isRobin) {
          await probeRobin({ silent: true });
        } else if (isMarch7th) {
          await probeMarch7th({ silent: true });
        } else {
          const res = await psRequest(`${state.apiUrl}/api/status`, {}, { timeoutMs: 3500, ask: true });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          setConnectionStatus(true);
        }
        const latency = Math.round(performance.now() - t0);
        if (el.pingLatencyBadge) {
          el.pingLatencyBadge.textContent = `${latency} ms`;
          el.pingLatencyBadge.style.backgroundColor = latency < 80 ? 'rgba(34, 197, 94, 0.2)' : 'rgba(234, 179, 8, 0.2)';
          el.pingLatencyBadge.style.color = latency < 80 ? 'var(--accent-green)' : 'var(--accent-gold)';
        }
        showToast(t('toastPingSuccess', { ms: latency }), 'success');
      } catch (err) {
        state.apiUrl = previousUrl;
        if (el.pingLatencyBadge) {
          el.pingLatencyBadge.textContent = 'ERR';
          el.pingLatencyBadge.style.backgroundColor = 'rgba(239, 68, 68, 0.2)';
          el.pingLatencyBadge.style.color = '#ef4444';
        }
        // The line above the button already explains a failed connection.
        if (!(err instanceof PsError)) showError(err);
        if (isFirefly) {
          state.fireflyConnected = false;
          setFireflyExtraStatus('fireflyRequestFailedDetail', { message: err.message }, 'error');
        }
        setConnectionStatus(false);
      }
    });
  }

  // Save Connection Settings
  if (el.formSettings) {
    el.formSettings.addEventListener('submit', (e) => {
      e.preventDefault();
      state.apiUrl = completeAddress(el.settingApiUrl.value) || 'http://localhost:21000';
      el.settingApiUrl.value = state.apiUrl;
      localStorage.setItem('gac_srtool_api_url', state.apiUrl);
      showToast(t('settingsSaved'), 'success');
      resetPushServerState();
      refreshStatus({ ask: true });
    });
  }

  // Battle Starting Energy Presets
  const curEnergy = localStorage.getItem('gac_srtool_default_energy') || '50';
  document.querySelectorAll('.btn-setting-energy').forEach(btn => {
    if (btn.dataset.energy === curEnergy) {
      btn.classList.add('active', 'btn-primary');
      btn.classList.remove('btn-secondary');
    } else {
      btn.classList.remove('active', 'btn-primary');
      btn.classList.add('btn-secondary');
    }
    btn.addEventListener('click', () => {
      document.querySelectorAll('.btn-setting-energy').forEach(b => {
        b.classList.remove('active', 'btn-primary');
        b.classList.add('btn-secondary');
      });
      btn.classList.add('active', 'btn-primary');
      btn.classList.remove('btn-secondary');
      localStorage.setItem('gac_srtool_default_energy', btn.dataset.energy);
      state.defaultEnergy = parseInt(btn.dataset.energy, 10);
      showToast(t('toastDefaultEnergySet', { energy: btn.dataset.energy }), 'info');
    });
  });

  // Auto-Sync Toggle
  if (el.settingAutoSync) {
    el.settingAutoSync.checked = localStorage.getItem('gac_srtool_auto_sync') !== 'false';
    el.settingAutoSync.addEventListener('change', (e) => {
      setAutoSync(e.target.checked);
    });
  }

  // Creative Mode by Default Toggle
  if (el.settingDefaultCreative) {
    el.settingDefaultCreative.checked = localStorage.getItem('gac_srtool_default_creative') === 'true';
    el.settingDefaultCreative.addEventListener('change', (e) => {
      const val = e.target.checked;
      localStorage.setItem('gac_srtool_default_creative', val);
      state.defaultCreative = val;
      if (val && !state.creativeMode) {
        setCreativeMode(true, { silent: true });
      }
    });
  }

  // Showcase Sub-stat Rolls Toggle
  if (el.settingShowcaseRolls) {
    el.settingShowcaseRolls.checked = localStorage.getItem('gac_srtool_showcase_rolls') !== 'false';
    el.settingShowcaseRolls.addEventListener('change', (e) => {
      localStorage.setItem('gac_srtool_showcase_rolls', e.target.checked);
      state.showcaseRolls = e.target.checked;
      if (state.selectedAvatarDetail?.avatar_id) {
        renderShowcaseCard(state.selectedAvatarDetail.avatar_id);
      }
    });
  }

  // Showcase Element Aura Glow Toggle
  if (el.settingShowcaseAura) {
    el.settingShowcaseAura.checked = localStorage.getItem('gac_srtool_showcase_aura') !== 'false';
    el.settingShowcaseAura.addEventListener('change', (e) => {
      localStorage.setItem('gac_srtool_showcase_aura', e.target.checked);
      state.showcaseAura = e.target.checked;
      if (state.selectedAvatarDetail?.avatar_id) {
        renderShowcaseCard(state.selectedAvatarDetail.avatar_id);
      }
    });
  }

  // Clear Browser Cache Button
  if (el.btnClearBrowserCache) {
    el.btnClearBrowserCache.addEventListener('click', async () => {
      if (!window.confirm(t('confirmDeleteBuilds'))) return;
      const keepUrl = localStorage.getItem('gac_srtool_api_url');
      const keepMode = localStorage.getItem('gac_srtool_mode');
      const keepLang = localStorage.getItem('gac_srtool_lang');
      localStorage.clear();
      await idbClear();
      buildProfiles = {};
      buildPresets = null;
      jsonBackups = {};
      gameTarget = null;
      renderPresets();
      renderJsonUndo();
      renderGameVersions();
      if (keepUrl) localStorage.setItem('gac_srtool_api_url', keepUrl);
      if (keepMode) localStorage.setItem('gac_srtool_mode', keepMode);
      if (keepLang) localStorage.setItem('gac_srtool_lang', keepLang);
      state.fullFreesrData = null;
      state.persistentData = null;
      loadAvatars();
      loadEquipment();
      updateCacheUsageDisplay();
      showToast(t('toastCacheCleared') || 'ล้างแคชในเบราว์เซอร์เรียบร้อยแล้ว', 'success');
      refreshStatus();
    });
  }

  // Factory Reset Button
  if (el.btnResetSettings) {
    el.btnResetSettings.addEventListener('click', async () => {
      if (!window.confirm(t('confirmFactoryReset'))) return;
      localStorage.clear();
      await idbClear();
      buildProfiles = {};
      buildPresets = null;
      jsonBackups = {};
      gameTarget = null;
      renderPresets();
      renderJsonUndo();
      renderGameVersions();
      state.fullFreesrData = null;
      state.persistentData = null;
      state.apiUrl = 'http://localhost:21000';
      state.serverMode = 'gac';
      state.fireflyExtraData = null;
      state.march7thUser = '';
      state.march7thPass = '';
      state.march7thConnected = false;
      try { sessionStorage.removeItem('gac_srtool_m7_pass'); } catch (e) { /* storage blocked */ }
      if (el.settingM7User) el.settingM7User.value = '';
      if (el.settingM7Pass) el.settingM7Pass.value = '';
      state.defaultEnergy = 50;
      state.autoSync = true;
      state.showcaseRolls = true;
      state.showcaseAura = true;
      if (el.settingApiUrl) el.settingApiUrl.value = state.apiUrl;
      if (el.settingServerMode) el.settingServerMode.value = 'gac';
      if (el.settingAutoSync) el.settingAutoSync.checked = true;
      if (el.settingDefaultCreative) el.settingDefaultCreative.checked = false;
      if (el.settingShowcaseRolls) el.settingShowcaseRolls.checked = true;
      if (el.settingShowcaseAura) el.settingShowcaseAura.checked = true;
      setCreativeMode(false, { silent: true });
      loadAvatars();
      loadEquipment();
      updateCacheUsageDisplay();
      showToast(t('settingsReset') || 'รีเซ็ตเป็นค่าเริ่มต้นเรียบร้อย', 'info');
      refreshStatus();
    });
  }

  updateCacheUsageDisplay();

  // Modal Backdrop Click to close
  [el.modalAvatarDetail, el.modalLineupPicker, el.modalSettings, el.modalSelectRelicSlot].forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('active');
        }
      });
    }
  });

  // ESC Key to close any active modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(m => {
        if (m === el.modalAvatarDetail) closeAvatarDetailModal();
        else m.classList.remove('active');
      });
    }
  });
}

// ==========================================
// Browser Tab Title
// ==========================================

function updateDocumentTitle(tabId = state.activeTab || 'tab-avatars') {
  const tabNames = {
    'tab-dashboard': `GaCy-Srtool — ${t('appSubtitle')}`,
    'tab-avatars': `${t('tabAvatars')} | GaCy-Srtool`,
    'tab-equipment': `${t('tabEquipment')} | GaCy-Srtool`,
    'tab-inventory': `${t('tabInventory')} | GaCy-Srtool`,
    'tab-monster-settings': `${usesEndgamePicker() ? t(endgameTextKey('Title')) : `${t('tabMonsterSettings')}`} | GaCy-Srtool`,
    'tab-damage-analyst': `${t('tabDamageAnalyst')} | GaCy-Srtool`,
    'tab-persistent': `${t('tabPersistent')} | GaCy-Srtool`,
    'tab-exrank': `${t('tabExrank')} | GaCy-Srtool`,
    'tab-version-diff': `${t('tabVersionDiff')} | GaCy-Srtool`,
    'tab-json': `${t('tabJson')} | GaCy-Srtool`,
    'tab-firefly-extras': `${t('tabFireflyExtras')} | GaCy-Srtool`,
    'tab-settings': `${t('tabSettings')} | GaCy-Srtool`
  };
  const titleBody = tabNames[tabId] || `GaCy-Srtool — ${t('appSubtitle')}`;
  document.title = titleBody;
}


// ==========================================
// In-Game Battle Telemetry & Damage Analyst
// ==========================================

const analystState = {
  currentReport: null,
  isFetching: false,
  lastBattleTimestamp: 0,
  lastReportRevision: 0,
  lastReportFingerprint: '',
  isLive: false,
  autoSyncInterval: null
};

function formatNumber(num) {
  if (num === null || num === undefined || isNaN(num)) return '0';
  return Math.round(num).toLocaleString('en-US');
}

function formatDuration(seconds) {
  if (!seconds || isNaN(seconds)) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

async function fetchLatestBattleReport(silent = false) {
  // Damage Analyst reads /api/battle_report, which only GaCy GO provides.
  if (!modeSupports('damageAnalyst', state.serverMode)) return;
  if (analystState.isFetching) return;
  analystState.isFetching = true;
  try {
    const data = await apiCall('/api/battle_report', 'GET');
    if (data && data.has_report && data.report) {
      const revision = Number(data.revision || data.report.timestamp || 0);
      const isLive = data.is_live === true || data.report.end_status === 'LIVE';
      const fingerprint = JSON.stringify(data.report);
      const isNew = revision !== analystState.lastReportRevision
        || isLive !== analystState.isLive
        || fingerprint !== analystState.lastReportFingerprint;
      analystState.currentReport = data.report;
      analystState.lastBattleTimestamp = data.report.timestamp;
      analystState.lastReportRevision = revision;
      analystState.lastReportFingerprint = fingerprint;
      analystState.isLive = isLive;
      if (isNew) {
        renderDamageAnalyst();
        updateDashboardBattleBanner();
      }
      if (!silent) {
        showToast(t('analystToastFetched'), 'success');
      } else if (isNew && !isLive) {
        showToast(t('analystToastFetched'), 'info');
      }
    } else {
      if (!silent) {
        showToast(data?.message || t('analystNoBattle'), 'info');
      }
      if (!analystState.currentReport) {
        renderEmptyDamageAnalyst();
      }
    }
  } catch (err) {
    if (!silent) {
    showError(err);
    }
  } finally {
    analystState.isFetching = false;
  }
}

// With no battle report loaded, the badge says whether the game can send one.
function renderAnalystIdleBadge() {
  const badge = el.badgeAnalystStatus;
  if (!badge) return;
  badge.dataset.idle = '1';
  setI18nText(badge, state.isConnected ? 'analystStatusReady' : 'analystStatusOffline');
  badge.style.background = state.isConnected ? 'rgba(34, 197, 94, 0.15)' : 'rgba(142, 155, 181, 0.15)';
  badge.style.color = state.isConnected ? '#4ade80' : 'var(--text-muted)';
}

function renderEmptyDamageAnalyst() {
  if (el.analystTeamDamage) el.analystTeamDamage.textContent = '0';
  if (el.analystCycles) el.analystCycles.textContent = t('analystCycleValue', { count: 0 });
  if (el.analystTotalTurns) el.analystTotalTurns.textContent = t('analystTurnValue', { count: 0 });
  if (el.analystAutoTurns) el.analystAutoTurns.textContent = t('analystAutoTurnValue', { count: 0 });
  if (el.analystDuration) el.analystDuration.textContent = '00:00';
  if (el.analystDamageAv) el.analystDamageAv.textContent = '—';
  if (el.analystBattleMeta) el.analystBattleMeta.textContent = t('analystBattleMeta', { stage: '—', battle: '—' });

  renderAnalystIdleBadge();

  if (el.analystTotalShareLabel) el.analystTotalShareLabel.textContent = t('analystShareTotal');
  if (el.analystCharactersContainer) {
    el.analystCharactersContainer.innerHTML = `
      <div class="planner-empty analyst-empty">
        <div class="analyst-empty-title">${t('analystNoBattle')}</div>
        <div class="analyst-empty-actions">
          <button type="button" class="btn btn-primary" id="btn-empty-analyst-fetch">${t('analystFetchBtn')}</button>
          <button type="button" class="btn btn-secondary" id="btn-empty-analyst-demo">${t('miniBtnDemo')}</button>
        </div>
      </div>
    `;
    const btnF = document.getElementById('btn-empty-analyst-fetch');
    if (btnF) btnF.addEventListener('click', () => fetchLatestBattleReport(false));
    const btnD = document.getElementById('btn-empty-analyst-demo');
    if (btnD) btnD.addEventListener('click', () => loadDemoBattleReport());
  }

  if (el.analystEnemiesCard) {
    el.analystEnemiesCard.style.display = 'none';
    document.getElementById('analyst-charts').replaceChildren();
  }
}

function orderBattleReportAvatars(avatars) {
  if (!Array.isArray(avatars) || avatars.length < 2) return avatars || [];
  if ((typeof analystState !== 'undefined' && analystState.currentReport?.is_currency_wars) || avatars.length > 4) return avatars;

  // Battle slots remain stable when the overworld team changes or the native
  // statistics dictionary enumerates characters in a different order.
  const slots = avatars.map(avatar => avatar?.slot);
  if (slots.every(slot => Number.isSafeInteger(slot) && slot >= 0)
      && new Set(slots).size === avatars.length) {
    return [...avatars].sort((left, right) => left.slot - right.slot);
  }

  // A historical report without battle slots must keep its recorded order.
  return avatars;
}

function damageBreakdownForAvatar(avatar) {
  const damage = avatar.attack_type_damage || {};
  const normal = Number(damage.Normal) || 0;
  const skill = Number(damage.BPSkill ?? damage.Skill) || 0;
  const ultimate = Number(damage.Ultra ?? damage.Ultimate) || 0;
  const breakDamage = Number(avatar.total_break_damage || damage.BreakDamage) || 0;
  // Aggregate totals can include damage without an attack-type entry. Keep it
  // visible without counting named subcategories a second time.
  const other = Math.max(0, (Number(avatar.total_damage) || 0) - normal - skill - ultimate - breakDamage);
  return { normal, skill, ultimate, breakDamage, other };
}

function renderDamageAnalyst() {
  const report = analystState.currentReport;
  if (!report) {
    renderEmptyDamageAnalyst();
    return;
  }

  const teamDmg = report.team_total_damage || 0;
  const analystAvatars = orderBattleReportAvatars(report.avatars);
  const hasAvatarDamage = hasAvatarDamageData(analystAvatars);
  const hasAvatarStats = hasAvatarBattleStatsData(analystAvatars);
  if (el.analystTotalShareLabel) {
    el.analystTotalShareLabel.textContent = hasAvatarDamage ? t('analystShareTotal') : t('analystShareUnavailable');
  }
  if (el.analystTeamDamage) el.analystTeamDamage.textContent = formatNumber(teamDmg);
  if (el.analystCycles) {
    el.analystCycles.textContent = t('analystCycleValue', { count: report.round_cnt ?? 0 });
  }
  if (el.analystTotalTurns) el.analystTotalTurns.textContent = t('analystTurnValue', { count: report.total_battle_turns || 0 });
  if (el.analystAutoTurns) el.analystAutoTurns.textContent = report.total_auto_turns === null ? '' : t('analystAutoTurnValue', { count: report.total_auto_turns || 0 });
  if (el.analystDuration) el.analystDuration.textContent = report.cost_time === null ? '—' : formatDuration(report.cost_time);
  if (el.analystDamageAv) {
    const perAv = Number(report.total_av) > 0;
    const perCycle = Number(report.round_cnt) > 0;
    const divisor = perCycle ? Number(report.round_cnt) : Math.max(1, Number(report.total_battle_turns) || 1);
    const averageKey = perCycle ? 'analystAveragePerCycle' : 'analystAveragePerTurn';
    el.analystDamageAv.textContent = perAv
      ? t('analystAveragePerAv', { value: formatNumber(teamDmg / report.total_av), av: report.total_av.toFixed(1) })
      : t(averageKey, { value: formatNumber(teamDmg / divisor) });
  }
  if (el.analystBattleMeta) {
    el.analystBattleMeta.textContent = t('analystBattleMeta', {
      stage: report.stage_id || '—',
      battle: report.battle_id || '—'
    });
  }

  if (el.badgeAnalystStatus) {
    el.badgeAnalystStatus.dataset.idle = '0';
    el.badgeAnalystStatus.removeAttribute('data-i18n');
    if (analystState.isLive || report.end_status === 'LIVE') {
      el.badgeAnalystStatus.textContent = t('analystStatusLive');
      el.badgeAnalystStatus.style.background = 'rgba(34, 197, 94, 0.2)';
      el.badgeAnalystStatus.style.color = '#4ade80';
    } else if (report.end_status === 'IMPORTED') {
      el.badgeAnalystStatus.textContent = t('analystStatusImported');
      el.badgeAnalystStatus.style.background = '';
      el.badgeAnalystStatus.style.color = '';
    } else if (report.end_status === 'WIN') {
      el.badgeAnalystStatus.textContent = t('analystStatusWin');
      el.badgeAnalystStatus.style.background = 'rgba(34, 197, 94, 0.15)';
      el.badgeAnalystStatus.style.color = '#4ade80';
    } else if (report.end_status === 'QUIT') {
      el.badgeAnalystStatus.textContent = t('analystStatusQuit');
      el.badgeAnalystStatus.style.background = 'rgba(245, 158, 11, 0.15)';
      el.badgeAnalystStatus.style.color = '#fbbf24';
    } else {
      el.badgeAnalystStatus.textContent = t('analystStatusLose');
      el.badgeAnalystStatus.style.background = 'rgba(239, 68, 68, 0.15)';
      el.badgeAnalystStatus.style.color = '#f87171';
    }
  }

  if (el.analystCharactersContainer) renderReportTeam(report, analystAvatars, { teamDmg, hasAvatarDamage, hasAvatarStats });
  renderReportEnemies(report);
  renderReportCharts(report, analystAvatars);
}

// Each character wears its element's highlighter, the same colour it has on the roster.
const reportColour = (id) => {
  const info = getAvatarInfo(id);
  return `var(--hl-${normalizeElement(info.rawElement || info.element).toLowerCase()}, var(--hl-physical))`;
};

// One row for each character: what the damage is made of, on one scale for the
// whole team, and the numbers. The rest opens below the row.
function renderReportTeam(report, avatars, { teamDmg, hasAvatarDamage, hasAvatarStats }) {
  const box = el.analystCharactersContainer;
  if (!avatars.length) {
    box.innerHTML = `<div class="planner-empty">${t('analystNoBattle')}</div>`;
    return;
  }
  // A live battle draws this again every few seconds; rows stay open.
  const open = new Set([...box.querySelectorAll('details[open]')].map(row => row.dataset.avatar));
  const widest = Math.max(1, ...avatars.map(avatar => Number(avatar.total_damage) || 0));
  const legend = [...REPORT_TYPES.map(([, key, hl]) => [t(key), `var(${hl})`]), [t('analystDmgOther'), 'var(--ink-3)']]
    .map(([label, fill]) => `<span><i style="background: ${fill};"></i>${escapeHtml(label)}</span>`).join('');
  const fact = (label, value) => `<div><dt>${label}</dt><dd>${value}</dd></div>`;
  const stat = (avatar, key) => (hasAvatarStats && avatar[key] !== undefined ? formatNumber(avatar[key]) : '—');

  const rows = avatars.map((avatar) => {
    const id = avatar.avatar_id;
    const total = Number(avatar.total_damage) || 0;
    const percent = getAvatarDamagePercent(avatar, teamDmg, hasAvatarDamage);
    const parts = reportTypeParts(avatar);
    const most = hasAvatarMaxHitData(avatar) ? Math.max(0, ...Object.values(avatar.attack_type_max_damage || {}).map(Number)) : null;
    const rank = report.is_currency_wars ? `${avatar.rank || 1}★` : `E${avatar.rank === null ? '—' : avatar.rank ?? 0}`;
    const share = (value) => (total ? (value / total) * 100 : 0);
    return `
      <details class="analyst-row" data-avatar="${id}" style="--entry-hl: ${reportColour(id)};"${open.has(String(id)) ? ' open' : ''}>
        <summary>
          ${characterFace(id)}
          <span class="analyst-row-id"><strong>${escapeHtml(getAvatarInfo(id).name)}</strong><span class="analyst-note">LV ${avatar.level === null ? '—' : avatar.level || 80} · ${rank}</span></span>
          <span class="analyst-row-main">
            <span class="analyst-type-bar">${parts.map(({ label, value, fill }) => `<span style="width: ${(value / widest) * 100}%; background: ${fill};" title="${escapeHtml(label)}: ${formatNumber(value)}"></span>`).join('')}</span>
            <span class="analyst-note">${[...parts].sort((x, y) => y.value - x.value).slice(0, 3).map(({ label, value }) => `${escapeHtml(label)} ${share(value).toFixed(0)}%`).join(' · ')}</span>
          </span>
          <span class="analyst-row-damage"><strong>${hasAvatarDamage ? formatNumber(total) : '—'}</strong><span class="analyst-note">${t('analystMaxHit')} ${most === null ? '—' : formatNumber(most)}</span></span>
          <span class="analyst-row-share">${percent === null ? '—' : `${percent.toFixed(1)}%`}</span>
        </summary>
        <dl class="analyst-facts">
          ${parts.map(({ label, value }) => fact(escapeHtml(label), formatNumber(value))).join('')}
          ${Object.entries(avatar.attack_type_damage || {}).filter(([type, value]) => Number(value) > 0 && !REPORT_KNOWN_TYPES.has(type))
            .map(([type, value]) => fact(escapeHtml(reportTypeLabel(type)), formatNumber(Number(value)))).join('')}
          ${Number(avatar.memosprite_damage) > 0 ? `<div class="analyst-facts-wide">${t('analystMemospriteIncluded', { value: formatNumber(avatar.memosprite_damage) })}</div>` : ''}
          ${fact(t('analystTurnsTaken'), hasAvatarStats ? `${avatar.total_turns || 0}${avatar.extra_turns ? ` (+${avatar.extra_turns})` : ''}` : '—')}
          ${fact(t('analystShield'), stat(avatar, 'total_shield'))}
          ${fact(t('analystHealing'), stat(avatar, 'total_heal'))}
          ${fact(t('analystDamageTaken'), stat(avatar, 'total_damage_taken'))}
        </dl>
      </details>`;
  }).join('');
  box.innerHTML = `<div class="analyst-type-legend">${legend}</div>${rows}`;
}

// Names and pictures of the enemies. The tables come once and the list is drawn again.
let reportCatalog = null;
function renderReportEnemies(report) {
  const monsters = report.monsters || [];
  el.analystEnemiesCard.style.display = monsters.length ? 'block' : 'none';
  if (!monsters.length) return;
  if (!reportCatalog) {
    reportCatalog = state.fireflyEndgame.catalog || {};
    if (!reportCatalog.monsters) {
      fetch(FIREFLY_ENDGAME_CATALOG_URL).then((res) => res.json()).then((catalog) => {
        reportCatalog = catalog;
        if (analystState.currentReport) renderReportEnemies(analystState.currentReport);
      }).catch((error) => console.warn('No enemy names:', error));
    }
  }
  // Summons come by the dozen, so the same enemy of one wave is one entry.
  el.analystEnemiesContainer.innerHTML = groupMonsters(monsters).map((enemy) => {
    const id = enemy.monster_id || enemy.entity_id;
    const info = reportMonster(reportCatalog, id);
    const name = `${fireflyLocalizedText(info?.name) || enemy.name || t('analystMonsterName', { id })}${enemy.count > 1 ? ` ×${enemy.count}` : ''}`;
    const left = enemy.max_hp ? Math.max(0, Math.min(100, (enemy.hp / enemy.max_hp) * 100)) : null;
    const facts = [
      enemy.level && `LV ${enemy.level}`,
      t('monsterSettingsWave', { number: enemy.wave || 1 }),
      enemy.total_turns && t('analystTurnValue', { count: enemy.total_turns })
    ].filter(Boolean).join(' · ');
    return `
      <article class="analyst-enemy" data-weight="${enemy.weight}">
        <span class="analyst-enemy-face">${info?.icon ? `<img src="${escapeHtml(localImage(info.icon))}" alt="" loading="lazy" crossorigin="anonymous" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</span>
        <div>
          <strong class="analyst-enemy-name">${escapeHtml(name)}</strong>
          <div class="analyst-note">${escapeHtml(facts)}</div>
          ${left === null ? '' : `<div class="analyst-hp" role="img" aria-label="HP ${left.toFixed(0)}%"><span style="width: ${left}%;"></span></div>
          <div class="analyst-note">HP ${formatNumber(enemy.hp)} / ${formatNumber(enemy.max_hp)}</div>`}
          ${enemy.total_damage_taken === undefined ? '' : `<div class="analyst-note">${t('analystEnemyDmgTaken')}: <strong>${formatNumber(enemy.total_damage_taken)}</strong></div>`}
          ${enemy.total_damage ? `<div class="analyst-note">${t('analystDamageDealt')}: ${formatNumber(enemy.total_damage)}</div>` : ''}
        </div>
      </article>`;
  }).join('');
}

// Attack types in the order of the bars, with the highlighter each one wears.
const REPORT_TYPES = [
  ['Normal', 'analystDmgNormal', '--hl-physical'], ['BPSkill', 'analystDmgSkill', '--hl-ice'], ['Ultra', 'analystDmgUlt', '--hl-imaginary'],
  ['BreakDamage', 'analystDmgBreak', '--hl-fire'], ['Insert', 'analystDmgFollowup', '--hl-wind'], ['DOT', 'analystDmgDot', '--hl-lightning']
];
const reportTypeLabel = (type) => {
  const known = REPORT_TYPES.find(([name]) => name === type || (name === 'Insert' && type === 'Pursued'));
  return known ? t(known[1]) : type === 'Other' ? t('analystDmgOther') : type.replace(/([a-z])([A-Z])/g, '$1 $2');
};

const REPORT_KNOWN_TYPES = new Set([...REPORT_TYPES.map(([type]) => type), 'Skill', 'Ultimate', 'Pursued']);

// The damage of a character by attack type, in the order of the legend.
function reportTypeParts(avatar) {
  const total = Number(avatar.total_damage) || 0;
  const other = { label: t('analystDmgOther'), fill: 'var(--ink-3)' };
  if (!hasAvatarDamageBreakdownData(avatar)) return total ? [{ ...other, value: total }] : [];
  const types = avatar.attack_type_damage || {};
  const named = damageBreakdownForAvatar(avatar);
  const values = {
    Normal: named.normal, BPSkill: named.skill, Ultra: named.ultimate, BreakDamage: named.breakDamage,
    Insert: (Number(types.Insert) || 0) + (Number(types.Pursued) || 0), DOT: Number(types.DOT) || 0
  };
  const rest = total - Object.values(values).reduce((sum, value) => sum + value, 0);
  return [...REPORT_TYPES.map(([type, key, hl]) => ({ label: t(key), fill: `var(${hl})`, value: values[type] })), { ...other, value: rest }]
    .filter(({ value }) => value > 0);
}

function renderReportCharts(report, avatars) {
  const box = document.getElementById('analyst-charts');
  const history = report.history || [];
  const panel = (title, body) => `<section class="card dash-panel"><h2 class="card-title">${escapeHtml(title)}</h2>${body}</section>`;
  const panels = [];

  if (history.length) {
    const lines = damageOverTime(history);
    const lastAv = Math.max(1, ...history.map((action) => action.av));
    const top = Math.max(1, ...Object.values(lines).map((line) => line.at(-1)[1]));
    const x = (av) => 8 + (av / lastAv) * 584;
    const y = (damage) => 232 - (damage / top) * 216;
    // Two characters of one element share a colour, so the dashes tell them apart.
    const dashes = ['', '8 4', '2 4', '12 4 2 4'];
    panels.push(panel(t('analystChartTime'), `
      <svg class="analyst-lines" viewBox="0 0 600 240" role="img" aria-label="${escapeHtml(t('analystChartTime'))}">
        ${[0, 0.5, 1].map((part) => `<line x1="8" x2="592" y1="${y(top * part)}" y2="${y(top * part)}"/>`).join('')}
        ${Object.entries(lines).map(([id, line], index) => `<polyline points="${line.map(([av, damage]) => `${x(av).toFixed(1)},${y(damage).toFixed(1)}`).join(' ')}" style="stroke: ${reportColour(id)};" stroke-dasharray="${dashes[index % 4]}"><title>${escapeHtml(getAvatarInfo(Number(id)).name)}: ${formatNumber(line.at(-1)[1])}</title></polyline>`).join('')}
      </svg>
      <div class="analyst-axis"><span>0 AV</span><span>${escapeHtml(t('analystChartTop', { value: formatNumber(top) }))}</span><span>${lastAv.toFixed(0)} AV</span></div>
      <div class="analyst-type-legend">${Object.keys(lines).map((id, index) => `<span><svg width="26" height="6" aria-hidden="true"><line x1="0" x2="26" y1="3" y2="3" style="stroke: ${reportColour(id)};" stroke-width="3" stroke-dasharray="${dashes[index % 4]}"/></svg>${escapeHtml(getAvatarInfo(Number(id)).name)}</span>`).join('')}</div>`));

    const waves = damageByWave(history);
    const most = Math.max(1, ...waves.map(([, damage]) => damage));
    panels.push(panel(t('analystChartWaves'), waves.map(([wave, damage]) => `
      <div class="analyst-wave"><span>${escapeHtml(t('monsterSettingsWave', { number: wave }))}</span><div class="analyst-type-bar"><span style="width: ${(damage / most) * 100}%; background: var(--ink-2);"></span></div><strong>${formatNumber(damage)}</strong></div>`).join('')));

    panels.push(panel(t('analystActions'), `<ol class="analyst-actions" tabindex="0">${history.map((action) => `
      <li>${characterFace(action.avatar_id)}<div><strong>${escapeHtml(getAvatarInfo(action.avatar_id).name)}</strong><span class="analyst-note">${escapeHtml(reportTypeLabel(action.type))} · ${action.av.toFixed(1)} AV · ${escapeHtml(t('monsterSettingsWave', { number: action.wave }))}</span></div><b>${formatNumber(action.damage)}</b></li>`).join('')}</ol>`));
  } else if (avatars.length) panels.push(`<p class="analyst-note analyst-no-history">${escapeHtml(t('analystNoHistory'))}</p>`);
  box.innerHTML = panels.join('');
}

function updateDashboardBattleBanner() {
  renderMiniBattleSummary();
}

function exportBattleReportJson() {
  if (!analystState.currentReport) {
    showToast(t('analystExportEmpty'), 'error');
    return;
  }
  const text = JSON.stringify(analystState.currentReport, null, 2);
  const blob = new Blob([text], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `battle-report-${analystState.currentReport.battle_id || Date.now()}.json`;
  a.click();
  showToast(t('analystExportSuccess', { file: a.download }), 'success');
}

const SHEET_ENEMIES = 6;

// The report as one picture: a heading with the result, then the same sections
// as the page. Buttons and the live toggle stay out of it.
function battleReportSheet(report) {
  const sheet = document.createElement('div');
  sheet.className = 'analyst-sheet';
  const stamp = Number(report.timestamp) || Date.now();
  const time = new Date(stamp < 1e12 ? stamp * 1000 : stamp)
    .toLocaleString(getCurrentLanguage(), { dateStyle: 'medium', timeStyle: 'short' });
  sheet.innerHTML = `
    <header class="analyst-sheet-head">
      <div>
        <h1>${t('analystReportTitle')}</h1>
        <p>${escapeHtml(el.analystBattleMeta?.textContent || '')} · ${escapeHtml(time)}</p>
      </div>
      <strong>${escapeHtml(el.badgeAnalystStatus?.textContent || '')}</strong>
    </header>`;
  document.querySelectorAll('#tab-damage-analyst > :is(.analyst-metrics, .analyst-team, .analyst-enemies-card, .analyst-charts)').forEach(section => {
    if (section.style.display !== 'none') sheet.append(section.cloneNode(true));
  });
  sheet.querySelector('#analyst-battle-meta')?.remove();
  // A list that scrolls on the page would be cut off in a picture.
  sheet.querySelector('.analyst-actions')?.closest('section').remove();
  sheet.querySelector('.analyst-no-history')?.remove();
  // A picture cannot be opened or scrolled: rows without their details, and only
  // the enemies with the most HP.
  sheet.querySelectorAll('.analyst-row').forEach(row => {
    const flat = document.createElement('div');
    flat.className = 'analyst-row';
    flat.append(...row.querySelector('summary').childNodes);
    row.replaceWith(flat);
  });
  const enemies = [...sheet.querySelectorAll('.analyst-enemy')].sort((a, b) => b.dataset.weight - a.dataset.weight).slice(SHEET_ENEMIES);
  enemies.forEach(enemy => enemy.remove());
  if (enemies.length) {
    sheet.querySelector('.analyst-enemies').insertAdjacentHTML('afterend', `<p class="analyst-note">${escapeHtml(t('analystMoreEnemies', { count: enemies.length }))}</p>`);
  }
  sheet.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
  return sheet;
}

async function exportBattleReportImage() {
  const report = analystState.currentReport;
  if (!report) {
    showToast(t('analystExportEmpty'), 'error');
    return;
  }
  const button = document.getElementById('btn-analyst-export-image');
  button.disabled = true;
  showToast(t('analystImageExporting'), 'info');
  try {
    if (typeof html2canvas === 'undefined') throw new Error('html2canvas');
    const canvas = await paintElement(battleReportSheet(report), {
      width: 1200, backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()
    });
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('toBlob');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `battle-report-${report.battle_id || Date.now()}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    showToast(t('analystExportSuccess', { file: a.download }), 'success');
  } catch (err) {
    console.warn('Battle report image failed:', err);
    showToast(t('analystImageFailed'), 'error');
  } finally {
    button.disabled = false;
  }
}

async function clearBattleReport() {
  analystState.currentReport = null;
  analystState.lastBattleTimestamp = 0;
  analystState.lastReportRevision = 0;
  analystState.lastReportFingerprint = '';
  analystState.isLive = false;
  try {
    await apiCall('/api/battle_report/reset', 'POST');
  } catch (_) {}
  renderEmptyDamageAnalyst();
  updateDashboardBattleBanner();
  showToast(t('analystToastCleared'), 'info');
}

function loadDemoBattleReport() {
  const demoReport = {
    timestamp: Date.now(),
    battle_id: 88421,
    stage_id: 3001,
    end_status: "WIN",
    total_battle_turns: 11,
    total_auto_turns: 0,
    round_cnt: 0,
    cost_time: 46.8,
    challenge_score: 4000,
    team_total_damage: 2840000,
    team_total_heal: 8400,
    team_total_shield: 0,
    avatars: [
      {
        avatar_id: 1310,
        level: 80,
        rank: 2,
        total_damage: 2150000,
        damage_percent: 75.7,
        total_damage_taken: 3200,
        total_heal: 0,
        total_shield: 0,
        total_break_damage: 1890000,
        total_turns: 5,
        extra_turns: 2,
        attack_type_damage: {
          Normal: 45000,
          BPSkill: 215000,
          BreakDamage: 1890000
        },
        attack_type_max_damage: {
          BreakDamage: 620000
        },
        skill_times: [
          { skill_id: 131001, skill_type: "Normal", skill_use_count: 1 },
          { skill_id: 131002, skill_type: "BPSkill", skill_use_count: 4 }
        ]
      },
      {
        avatar_id: 8005,
        level: 80,
        rank: 6,
        total_damage: 410000,
        damage_percent: 14.4,
        total_damage_taken: 1800,
        total_heal: 0,
        total_shield: 0,
        total_break_damage: 380000,
        total_turns: 3,
        extra_turns: 0,
        attack_type_damage: {
          BPSkill: 120000,
          BreakDamage: 290000
        },
        attack_type_max_damage: {
          BreakDamage: 195000
        }
      },
      {
        avatar_id: 1303,
        level: 80,
        rank: 1,
        total_damage: 160000,
        damage_percent: 5.6,
        total_damage_taken: 1400,
        total_heal: 0,
        total_shield: 0,
        total_break_damage: 160000,
        total_turns: 2,
        extra_turns: 0,
        attack_type_damage: {
          Normal: 20000,
          BreakDamage: 140000
        },
        attack_type_max_damage: {
          BreakDamage: 95000
        }
      },
      {
        avatar_id: 1301,
        level: 80,
        rank: 6,
        total_damage: 120000,
        damage_percent: 4.3,
        total_damage_taken: 2100,
        total_heal: 8400,
        total_shield: 0,
        total_break_damage: 95000,
        total_turns: 3,
        extra_turns: 1,
        attack_type_damage: {
          Normal: 25000,
          Ultra: 35000,
          BreakDamage: 60000
        },
        attack_type_max_damage: {
          BreakDamage: 60000
        }
      }
    ],
    monsters: [
      {
        entity_id: 101,
        monster_id: 3024010,
        total_turns: 4,
        total_damage: 8500,
        total_damage_taken: 2840000,
        wave: 1
      }
    ]
  };

  analystState.currentReport = demoReport;
  analystState.lastBattleTimestamp = demoReport.timestamp;
  analystState.lastReportFingerprint = JSON.stringify(demoReport);
  analystState.isLive = false;
  renderDamageAnalyst();
  updateDashboardBattleBanner();
  showToast(t('analystDemoLoaded'), 'success');
}

function setupDamageAnalystEvents() {
  if (el.btnAnalystFetch) {
    el.btnAnalystFetch.addEventListener('click', () => fetchLatestBattleReport(false));
  }

  if (el.btnAnalystClear) {
    el.btnAnalystClear.addEventListener('click', clearBattleReport);
  }

  if (el.btnAnalystExport) {
    el.btnAnalystExport.addEventListener('click', exportBattleReportJson);
  }

  document.getElementById('btn-analyst-export-image')?.addEventListener('click', exportBattleReportImage);

  if (el.btnAnalystImport && el.inputAnalystFile) {
    el.btnAnalystImport.addEventListener('click', () => {
      el.inputAnalystFile.click();
    });

    el.inputAnalystFile.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          let report = null;
          if (parsed.avatars || parsed.team_total_damage !== undefined) {
            report = parsed;
          } else {
            report = parseFireflyReport(parsed);
          }

          if (report && (report.avatars || report.team_total_damage !== undefined)) {
            analystState.currentReport = report;
            analystState.lastBattleTimestamp = report.timestamp || Date.now();
            analystState.lastReportRevision = Date.now();
            analystState.lastReportFingerprint = JSON.stringify(report);
            analystState.isLive = false;
            renderDamageAnalyst();
            updateDashboardBattleBanner();
            showToast(t('analystToastImported'), 'success');

            try {
              await apiCall('/api/battle_report', 'POST', report);
            } catch (_) {}
          } else {
            showToast(t('analystImportInvalid'), 'error');
          }
        } catch (err) {
          showToast(t('analystImportFailed', { message: err.message }), 'error');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
  }

  if (el.btnMiniViewFullAnalyst) {
    el.btnMiniViewFullAnalyst.addEventListener('click', () => {
      const btn = document.querySelector('.tab-btn[data-tab="tab-damage-analyst"]');
      if (btn) btn.click();
    });
  }

  const syncLatestWhenVisible = () => {
    if (el.chkAnalystAutosync?.checked && state.isConnected && !document.hidden && modeSupports('damageAnalyst', state.serverMode)) {
      fetchLatestBattleReport(true);
    }
  };
  if (el.chkAnalystAutosync) {
    el.chkAnalystAutosync.addEventListener('change', syncLatestWhenVisible);
  }
  document.addEventListener('visibilitychange', syncLatestWhenVisible);
  window.addEventListener('focus', syncLatestWhenVisible);
  if (!analystState.autoSyncInterval) {
    analystState.autoSyncInterval = setInterval(syncLatestWhenVisible, 750);
  }
}

window.renderMiniBattleSummary = renderMiniBattleSummary;
window.fetchLatestBattleReport = fetchLatestBattleReport;
window.loadDemoBattleReport = loadDemoBattleReport;
window.exportBattleReportJson = exportBattleReportJson;
window.clearBattleReport = clearBattleReport;

// Background Ping Loop
function startPingLoop() {
  setInterval(() => {
    refreshStatus();
  }, state.pingIntervalSec * 1000);
}

// Initialize Application
async function init() {
  updateDocumentTitle();
  initAvatarsList();
  await loadCachedStorageData();
  setupServerModes();
  setupLanguageSelector();
  initializeItemCatalog();
  initializeUnstuck({ apiCall, isConnected: () => state.isConnected, showToast });
  setupTabs();
  setupModalSubtabs();
  setupEvents();
  setupFireflyExtrasEvents();
  setupEnkaImportEvents();
  initCameraSettings();
  initTimeSettings();
  setupInventoryEvents();
  setupDamageAnalystEvents();
  setupGMConsoleEvents();
  applyTranslations();
  initMotionSetting();
  initAppVersion();
  renderLineup(state.statusData?.lineups || defaultLineup());
  renderAvatarsGrid();
  loadEquipment();
  renderEmptyDamageAnalyst();
  refreshStatus();
  fetchLatestBattleReport(true);
  startPingLoop();
  updateCacheUsageDisplay();
  if (!localStorage.getItem(TOUR_SEEN)) startTour();
}

// Run on DOM load
// The data modules are loaded with top-level await, so this module can finish
// evaluating after DOMContentLoaded has already fired.
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
