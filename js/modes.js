// Server-mode capability matrix.
//
// GaCy GO is the only backend that implements the full tool API
// (/api/status, /api/persistent, /api/inventory, /api/monster-settings,
// /api/battle_report, /api/tool-session ...). FireflyGo is push-only and only
// understands POST /sync, so every feature that needs a read endpoint has to
// disappear from the UI instead of failing at runtime.

export const SERVER_MODES = ['gac', 'firefly', 'robin', 'march7th'];

export const MODE_LABELS = {
  gac: 'GaCy GO',
  firefly: 'FireflyGo',
  robin: 'RobinSR',
  march7th: 'March7thHoney'
};

export const MODE_CAPABILITIES = {
  gac: {
    saveManager: true,
    // GaCy GO's /api/persistent updates the in-game party itself.
    lineup: true,
    // The team is for battles only; the one in the game stays as it is.
    battleTeam: false,
    exranks: true,
    inventory: true,
    monsterSettings: true,
    // FireflyGo ships its own endgame room picker; GaCy GO keeps its own
    // Monster Setting page, filled from the web's rooms plus the server's.
    fireflyEndgame: false,
    damageAnalyst: true,
    sceneCard: true,
    gmConsole: true,
    battleSummary: true,
    toolSession: true,
    // FireflyGo and RobinSR only accept pushes: there is nothing to read back.
    pushOnly: false,
    extraData: false,
    ownedAvatarsOnly: false,
    // data-in-game.json is a FireflyGo artifact, so GaCy keeps only its own
    // freesr/persistent documents visible in the JSON tab.
    jsonModes: ['freesr', 'persistent']
  },
  firefly: {
    saveManager: false,
    lineup: false,
    battleTeam: false,
    exranks: true,
    inventory: false,
    monsterSettings: false,
    fireflyEndgame: true,
    damageAnalyst: false,
    sceneCard: false,
    gmConsole: false,
    battleSummary: false,
    toolSession: false,
    pushOnly: true,
    extraData: true,
    ownedAvatarsOnly: true,
    jsonModes: ['freesr']
  },
  robin: {
    saveManager: false,
    // battle_config.custom_battle_lineup replaces the in-game team in every battle
    // (gameserver/src/net/handlers/battle.rs), with no limit of four.
    lineup: true,
    battleTeam: true,
    exranks: true,
    inventory: false,
    monsterSettings: false,
    fireflyEndgame: true,
    damageAnalyst: false,
    sceneCard: false,
    gmConsole: false,
    battleSummary: false,
    toolSession: false,
    pushOnly: true,
    extraData: false,
    ownedAvatarsOnly: false,
    jsonModes: ['freesr']
  },
  // March7thHoney: push-only over POST /sr-tools with an account login. It takes
  // the FreeSR snapshot (battle_config included) but no extra_data, so it gets the
  // endgame room picker and Custom Enemy like the other push-only servers.
  march7th: {
    saveManager: false,
    // The team goes to the Calyx through /calyx lineup, commands through /console/exec.
    lineup: true,
    battleTeam: true,
    exranks: true,
    inventory: false,
    monsterSettings: false,
    fireflyEndgame: true,
    damageAnalyst: false,
    sceneCard: false,
    gmConsole: true,
    battleSummary: false,
    toolSession: false,
    pushOnly: true,
    extraData: false,
    ownedAvatarsOnly: false,
    needsLogin: true,
    jsonModes: ['freesr']
  }
};

export function normalizeMode(mode) {
  return MODE_CAPABILITIES[mode] ? mode : 'gac';
}

export function modeCapabilities(mode) {
  return MODE_CAPABILITIES[normalizeMode(mode)];
}

export function modeSupports(feature, mode) {
  return modeCapabilities(mode)[feature] === true;
}
