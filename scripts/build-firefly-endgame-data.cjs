// Builds the compact endgame catalog used by the FireflyGo monster settings.
//
// Firefly SrTools serves the raw client tables from
// https://srtools.punklorde.org/api/data/<name> (moc, pf, as, peak, monster).
// Those files are 2-14 MB each, so this script reduces them to the small subset
// the UI needs (season -> floor -> side -> waves + monster names/icons) and
// writes assets/firefly-endgame.json. Seasons it does not have yet come from
// static.nanoka.cc, which also corrects the newest seasons when a beta changes
// them (see lib/nanoka-endgame.cjs). Thai texts neither source has can be written
// in data/endgame-th.json; "npm run untranslated" lists what is missing.
//
// Usage: node scripts/build-firefly-endgame-data.cjs [cacheDir]
const fs = require('node:fs');
const path = require('node:path');
const { addNanokaSeasons, describe, elementNames, fillPeakBuffOptions, PATH_NAMES, refreshSeasons, tierText } = require('./lib/nanoka-endgame.cjs');
const { addThai, readThai } = require('./lib/endgame-thai.cjs');

const root = path.resolve(__dirname, '..');
const cacheDir = process.argv[2] || path.join(require('node:os').tmpdir(), 'ff-endgame-cache');
const ORIGIN = 'https://srtools.punklorde.org/api/data';
const LOCALES = ['en', 'th'];
const CACHE_MS = 60 * 60 * 1000;

function clean(value) {
  return String(value ?? '')
    .replace(/\{RUBY_B#[^}]*\}/g, '')
    .replace(/\{RUBY_E#\}/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickName(name) {
  if (!name || typeof name !== 'object') return {};
  const out = {};
  for (const locale of LOCALES) {
    const text = clean(name[locale]);
    if (text) out[locale] = text;
  }
  if (!out.en) {
    const fallback = clean(name.cn || name.cht || '');
    if (fallback) out.en = fallback;
  }
  return out;
}

/**
 * The name of a season. The game leaves the English one of the older seasons
 * empty and writes it on their stages only: "Imagined Words (I)". Where the
 * stages have none either, the season stays without an English name.
 */
function seasonName(name, levels = []) {
  const out = pickName(name);
  if (clean(name?.en)) return out;
  delete out.en;
  const names = new Set(levels.map((level) => (level.name.en || '').replace(/\s*\([IVX]+\)$/, '')));
  const [en] = names;
  if (names.size === 1 && en && !/\p{Script=Han}/u.test(en)) out.en = en;
  return out;
}

function buffList(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map((buff) => {
      const id = Number(buff?.ID);
      if (!Number.isFinite(id) || id <= 0) return null;
      return { id, name: pickName(buff?.Name) };
    })
    .filter(Boolean);
}

// The buffs the player picks one of on the final Anomaly Arbitration stage.
function buffOptions(list) {
  return buffList(list).map((buff) => {
    const source = list.find((entry) => Number(entry.ID) === buff.id);
    const desc = pickName(source.Desc);
    for (const lang of Object.keys(desc)) desc[lang] = describe(desc[lang], source.Param);
    return { ...buff, desc };
  });
}

function wavesOf(stage) {
  if (!Array.isArray(stage?.MonsterList)) return [];
  return stage.MonsterList
    .map((wave) => (Array.isArray(wave) ? wave : Object.values(wave || {}))
      .map((id) => Number(id))
      .filter((id) => Number.isFinite(id) && id > 0))
    .filter((wave) => wave.length > 0);
}

function sideOf(side, stage) {
  if (!stage) return null;
  return {
    side,
    stageId: Number(stage.ID) || 0,
    level: Number(stage.Level) || 0,
    name: pickName(stage.Name),
    waves: wavesOf(stage),
    ...(stage.Invasion?.MazeBuff?.ID
      ? { invasionBuffId: Number(stage.Invasion.MazeBuff.ID) }
      : {})
  };
}

// MOC / PF / AS all expose EventList1 (upper) + EventList2 (lower); MOC also has
// a third node on the Tierce (hard) config.
function sidesOf(level, tierce) {
  return [
    sideOf('firstNode', level?.EventList1?.[0]),
    sideOf('secondNode', level?.EventList2?.[0]),
    sideOf('thirdNode', tierce?.EventList?.[0])
  ].filter(Boolean);
}

function levelEntry(level, tierce) {
  const sides = sidesOf(level, tierce);
  if (!sides.length) return null;
  return {
    id: Number(level.ID) || 0,
    floor: Number(level.Floor) || 0,
    name: pickName(level.Name),
    turnLimit: Number(level.TurnLimit) || 0,
    buffs: buffList(level.MazeBuff),
    sides
  };
}

function groupEntry(id, group, mode) {
  const levels = (Array.isArray(group.Level) ? group.Level : [])
    .map((level) => levelEntry(level, group.Tierce))
    .filter(Boolean);
  if (!levels.length) return null;
  return {
    id: Number(id) || 0,
    name: seasonName(group.Name, levels),
    begin: group.BeginTime || '',
    end: group.EndTime || '',
    levels
  };
}

function buildMocLike(data, mode) {
  return Object.entries(data)
    .map(([id, group]) => groupEntry(id, group, mode))
    .filter(Boolean)
    .sort((a, b) => a.id - b.id);
}

function peakStage(level, extra = {}) {
  const stage = level?.EventList?.[0];
  if (!stage) return null;
  return {
    id: Number(level.ID) || 0,
    stageId: Number(stage.ID) || 0,
    level: Number(stage.Level) || 0,
    name: pickName(stage.Name),
    turnLimit: Number(level.TurnLimit) || 0,
    buffs: buffList(level.MazeBuff),
    waves: wavesOf(stage),
    ...(stage.Invasion?.MazeBuff?.ID ? { invasionBuffId: Number(stage.Invasion.MazeBuff.ID) } : {}),
    ...extra
  };
}

function buildPeak(data) {
  return Object.entries(data)
    .map(([id, group]) => {
      const stages = [];
      for (const level of group.PreLevel || []) {
        const entry = peakStage(level, { kind: 'pre' });
        if (entry) stages.push(entry);
      }
      // The source lists the choices with the hard fight; both boss fights offer them.
      const choices = buffOptions(group.BossConfig?.BuffList || []);
      const extra = choices.length ? { buffOptions: choices } : {};
      const boss = peakStage(group.BossLevel, { kind: 'boss', ...extra });
      if (boss) stages.push(boss);
      const hard = peakStage(group.BossConfig, { kind: 'hard', ...extra });
      if (hard) stages.push(hard);
      if (!stages.length) return null;
      return {
        id: Number(id) || 0,
        name: seasonName(group.Name),
        stages
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.id - b.id);
}

// Isee's Odyssey: every node of every difficulty is a level with one side. The
// cycle limit is not in the table; these are the numbers Firefly SrTools sends.
const JOURNEY_CYCLES = { Points: 4, Waves: 5, Cycles: 5, Berserk: 0 };

function journeyGoals(targets) {
  return (targets || []).map((target) => {
    const goal = pickName(target.Name);
    for (const lang of Object.keys(goal)) goal[lang] = describe(goal[lang], target.Param);
    return goal;
  });
}

// Party buffs by role, one entry for each step up.
function journeyTiers(table) {
  return Object.fromEntries(Object.entries(table || {}).map(([role, tiers]) => [role,
    tiers.slice().sort((a, b) => a.Level - b.Level).filter((tier) => tier.MazeBuff?.ID).map((tier) => {
      const desc = pickName(tier.MazeBuff.Desc);
      for (const lang of Object.keys(desc)) {
        desc[lang] = tierText(desc[lang], tier.MazeBuff.Param);
      }
      return { level: tier.Level, id: Number(tier.MazeBuff.ID), desc };
    })]));
}

function buildJourney(data) {
  return Object.values(data).map((group) => ({
    id: Number(group.ID) || 0,
    name: pickName(group.Name),
    begin: group.BeginTime || '',
    end: group.EndTime || '',
    roleBuffs: journeyTiers(group.BuffData),
    luckyBuffs: journeyTiers(group.EnhanceData),
    lucky: group.LuckyCompanionMap || {},
    // Who may join the party this season, and who may join in spite of it.
    paths: (group.RecommendBaseType || []).map((name) => PATH_NAMES[name] || name),
    elements: elementNames(group.DamageTypeList),
    guests: group.RecommendAvatarIDList || [],
    levels: (group.Maps || []).flatMap((map, mapIndex) => (map.Challenges || []).map((challenge, index) => ({
      id: Number(challenge.ID) || 0,
      floor: (mapIndex + 1) * 100 + index + 1,
      map: pickName(map.HardGroup?.Name),
      party: [Number(map.HardGroup?.MinAvatarCount) || 0, Number(map.HardGroup?.MaxAvatarCount) || 0],
      weak: elementNames(challenge.DamageType),
      goals: journeyGoals(challenge.BattleTarget),
      name: pickName(challenge.Name),
      type: pickName(challenge.StageTypeInfo?.Name),
      turnLimit: JOURNEY_CYCLES[challenge.StageType] ?? 0,
      buffs: buffList([...(challenge.BuffList || []), ...(challenge.DebuffList || [])]),
      sides: [sideOf('firstNode', challenge.EventList?.[0])].filter(Boolean)
    }))).filter((level) => level.sides.length)
  })).filter((group) => group.levels.length).sort((a, b) => a.id - b.id);
}

function collectMonsterIds(catalog) {
  const ids = new Set();
  const add = (waves) => waves.forEach((wave) => wave.forEach((id) => ids.add(id)));
  for (const group of catalog) {
    if (group.levels) {
      for (const level of group.levels) {
        for (const side of level.sides) add(side.waves);
      }
    }
    if (group.stages) {
      for (const stage of group.stages) add(stage.waves);
    }
  }
  return ids;
}

async function loadTable(name) {
  fs.mkdirSync(cacheDir, { recursive: true });
  const file = path.join(cacheDir, `${name}.json`);
  // Downloads are only reused for a rerun right after; older ones may be stale.
  if (fs.existsSync(file) && Date.now() - fs.statSync(file).mtimeMs < CACHE_MS) {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  }
  // The source turns away bursts of requests (seen as HTTP 403 on one table
  // at a time from CI), so a refused table is retried after a pause.
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const res = await fetch(`${ORIGIN}/${name}`, {
        headers: { 'User-Agent': 'srtool-data-sync/1.0', Accept: 'application/json' }
      });
      if (res.ok) {
        const text = await res.text();
        fs.writeFileSync(file, text);
        return JSON.parse(text);
      }
      lastError = new Error(`${name}: HTTP ${res.status}`);
    } catch (error) {
      lastError = error;
    }
    if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 5000 * attempt));
  }
  throw lastError;
}

async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'srtool-data-sync/1.0', Accept: 'application/json' } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

async function main() {
  // One table at a time: five large downloads at once is the burst the
  // source refuses.
  const moc = await loadTable('moc');
  const pf = await loadTable('pf');
  const as = await loadTable('as');
  const peak = await loadTable('peak');
  const monsters = await loadTable('monster');

  const modes = {
    moc: { groups: buildMocLike(moc, 'moc') },
    pf: { groups: buildMocLike(pf, 'pf') },
    as: { groups: buildMocLike(as, 'as') },
    peak: { groups: buildPeak(peak) }
  };

  // Optional: without it the catalog is still complete up to the main source.
  let extra = { added: [], monster: () => null };
  try {
    extra = await addNanokaSeasons(modes, (id) => {
      const entry = monsters[String(id)];
      return entry ? { name: pickName(entry.Name) } : null;
    }, getJson);
    if (extra.added.length) console.log(`Added from nanoka: ${extra.added.join('; ')}`);
  } catch (error) {
    console.warn(`::warning::Newest endgame seasons not checked: ${error.message}`);
  }

  // Only FireflyGo has this mode, so a missing table must not hold the others back.
  try {
    modes.horiz = { groups: buildJourney(await loadTable('horiz')) };
  } catch (error) {
    console.warn(`::warning::Isee's Odyssey not refreshed: ${error.message}`);
    try {
      const { horiz } = JSON.parse(fs.readFileSync(path.join(root, 'assets', 'firefly-endgame.json'), 'utf8')).modes;
      if (horiz) modes.horiz = horiz;
    } catch (_) {}
  }

  let refreshed = { monster: () => null };
  try {
    refreshed = await refreshSeasons(modes, (id) => {
      const entry = monsters[String(id)];
      return entry ? { name: pickName(entry.Name) } : null;
    }, getJson);
    console.log(`Compared with ${refreshed.version}: ${refreshed.changed.length} changes`);
    for (const line of refreshed.changed) console.log(`  ${line}`);
  } catch (error) {
    console.warn(`::warning::Seasons not compared with the beta: ${error.message}`);
  }
  addThai(modes, readThai());

  const monsterIds = new Set();
  for (const mode of Object.values(modes)) {
    for (const id of collectMonsterIds(mode.groups)) monsterIds.add(id);
  }

  const monsterIndex = {};
  const missing = [];
  for (const id of [...monsterIds].sort((a, b) => a - b)) {
    const entry = monsters[String(id)];
    if (!entry) {
      const found = extra.monster(id) || refreshed.monster(id);
      if (found) {
        const { tier, ...entryFromNanoka } = found;
        monsterIndex[id] = entryFromNanoka;
      }
      else missing.push(id);
      continue;
    }
    monsterIndex[id] = {
      name: pickName(entry.Name),
      rank: Number(entry.Rank) || 0,
      stance: Number(entry.StanceCount) || 0,
      weak: Array.isArray(entry.StanceWeakList) ? entry.StanceWeakList : [],
      icon: entry.Image?.IconPath ? `https://cdn.punklorde.org/asbres/${entry.Image.IconPath}` : ''
    };
  }

  const target = path.join(root, 'assets', 'firefly-endgame.json');
  // The date only moves when the content does, so a run without new seasons
  // leaves the file byte-identical and produces no commit.
  let version = new Date().toISOString().slice(0, 10);
  let { schedule } = extra;
  try {
    const previous = JSON.parse(fs.readFileSync(target, 'utf8'));
    schedule = schedule || previous.schedule;
    if (JSON.stringify(previous.modes) === JSON.stringify(modes)
      && JSON.stringify(previous.schedule) === JSON.stringify(schedule)
      && JSON.stringify(previous.monsters) === JSON.stringify(monsterIndex)) version = previous.version;
  } catch (_) {}

  const output = {
    version,
    source: ORIGIN,
    schedule,
    modes,
    monsters: monsterIndex
  };

  fs.writeFileSync(target, JSON.stringify(output));
  const bytes = fs.statSync(target).size;
  console.log(`Wrote ${target} (${(bytes / 1024).toFixed(1)} KB)`);
  console.log(`MOC ${modes.moc.groups.length} groups, PF ${modes.pf.groups.length}, AS ${modes.as.groups.length}, PEAK ${modes.peak.groups.length}`);
  console.log(`Monsters ${Object.keys(monsterIndex).length} (missing ${missing.length}${missing.length ? ': ' + missing.slice(0, 20).join(',') : ''})`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
