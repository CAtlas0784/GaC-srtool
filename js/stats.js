// Character stats the way the in-game details page counts them. No DOM.
//
// Counted: base stats at the saved level, unlocked minor Traces, the Light
// Cone, relics, and the parts of Light Cone and set effects that are always
// on. Effects with a condition ("when", "after", "if") only exist in battle.

// Substat value of one lowest roll, and what each quality step adds. A roll
// has 0, 1 or 2 steps; the save keeps the sum of steps of a substat.
const SUBSTATS = {
  1: ['hpFlat', 33.87004, 4.233755], 2: ['atkFlat', 16.93502, 2.116878], 3: ['defFlat', 16.93502, 2.116878],
  4: ['hp', 3.456, 0.432], 5: ['atk', 3.456, 0.432], 6: ['def', 4.32, 0.54], 7: ['spdFlat', 2, 0.3],
  8: ['critRate', 2.592, 0.324], 9: ['critDmg', 5.184, 0.648], 10: ['ehr', 3.456, 0.432],
  11: ['res', 3.456, 0.432], 12: ['breakEffect', 5.184, 0.648]
};
// Main stat values at +15.
const MAIN_VALUES = {
  hpFlat: 705.6, atkFlat: 352.8, hp: 43.2, atk: 43.2, def: 54, critRate: 32.4, critDmg: 64.8, heal: 34.5606,
  ehr: 43.2, spdFlat: 25.032, breakEffect: 64.8, energy: 19.4394, dmg: 38.8803
};
const MAIN_BY_SLOT = {
  1: ['hpFlat'], 2: ['atkFlat'],
  3: ['hp', 'atk', 'def', 'critRate', 'critDmg', 'heal', 'ehr'],
  4: ['hp', 'atk', 'def', 'spdFlat'],
  5: ['hp', 'atk', 'def'],
  6: ['breakEffect', 'energy', 'hp', 'atk', 'def']
};
const ELEMENTS = ['Physical', 'Fire', 'Ice', 'Lightning', 'Wind', 'Quantum', 'Imaginary'];

const PROPERTIES = {
  HPAddedRatio: 'hp', AttackAddedRatio: 'atk', DefenceAddedRatio: 'def', SpeedDelta: 'spdFlat',
  CriticalChanceBase: 'critRate', CriticalDamageBase: 'critDmg', BreakDamageAddedRatioBase: 'breakEffect',
  StatusProbabilityBase: 'ehr', StatusResistanceBase: 'res', SPRatioBase: 'energy', HealRatioBase: 'heal',
  ThunderAddedRatio: 'Lightning', ...Object.fromEntries(ELEMENTS.map((name) => [`${name}AddedRatio`, name]))
};

const TEXT_STATS = {
  'max hp': 'hp', atk: 'atk', def: 'def', spd: 'spd', 'base spd': 'spdBase', 'crit rate': 'critRate', 'crit dmg': 'critDmg',
  'break effect': 'breakEffect', 'effect hit rate': 'ehr', 'effect res': 'res',
  'energy regeneration rate': 'energy', 'outgoing healing': 'heal', 'outgoing healing boost': 'heal',
  ...Object.fromEntries(ELEMENTS.flatMap((name) => [[`${name.toLowerCase()} dmg`, name], [`${name.toLowerCase()} dmg boost`, name]]))
};

/** Value of one substat line: `rolls` rolls with `steps` quality steps in all. */
export function substatValue(affixId, rolls, steps) {
  const row = SUBSTATS[affixId];
  return row ? row[1] * rolls + row[2] * steps : 0;
}

/** [stat, value] of a relic's main stat; stat is an element for DMG spheres. */
export function mainStat(slot, affixId, level) {
  const element = slot === 5 ? ELEMENTS[affixId - 4] : null;
  const stat = element || MAIN_BY_SLOT[slot]?.[affixId - 1];
  if (!stat) return null;
  // A +0 piece starts at 1/6.25 of its +15 value.
  return [stat, MAIN_VALUES[element ? 'dmg' : stat] * (1 + 0.35 * level) / 6.25];
}

/** The game cuts decimals off instead of rounding them. */
export const cut = (value, digits = 0) => Math.floor(value * 10 ** digits + 1e-6) / 10 ** digits;

/**
 * The always-on bonuses at the start of an English effect text, as
 * [stat, percent] ("spdBase" is a plain number). Stops at the first part that
 * is anything else.
 */
export function plainBonuses(text) {
  const out = [];
  for (const sentence of String(text || '').split(/\.(?:\s+|$)/)) {
    const lead = /^(in|de)creases (?:the )?(?:wearer's )?|^the wearer's /i.exec(sentence);
    if (!lead) break;
    const sign = lead[1]?.toLowerCase() === 'de' ? -1 : 1;
    let waiting = [];
    for (const part of sentence.slice(lead[0].length).split(/,\s*(?:and\s+)?|\s+and\s+/i)) {
      const [, name, value] = /^(?:(?:increases )?(?:the )?(?:wearer's |their )?)(.+?)(?:\s+(?:increases\s+)?by\s+([\d.]+)%?)?$/i.exec(part.trim()) || [];
      const stat = TEXT_STATS[name?.toLowerCase()];
      if (!stat) return out;
      waiting.push(stat);
      if (value) {
        waiting.forEach((key) => out.push([key, sign * Number(value)]));
        waiting = [];
      }
    }
    if (waiting.length) break;
  }
  return out;
}

const PROMOTION_SPAN = 7.35; // Lv.80 value over the Lv.1 value
const characterScale = (level, promotion) => (1 + 0.4 * promotion + 0.05 * (level - 1)) / PROMOTION_SPAN;
const coneScale = (level, promotion) => (1 + (promotion ? 1.2 + 1.6 * (promotion - 1) : 0) + 0.15 * (level - 1)) / 22.05;

/**
 * character/cone: `stats` from the game data. skills: the save's point levels
 * (none means everything is unlocked). effects: English texts of the Light
 * Cone passive and the active set bonuses.
 */
export function panelStats({ character, element, level = 80, promotion = 6, skills, cone, coneLevel = 80, conePromotion = 6, relics = [], effects = [] }) {
  const bonus = {};
  const add = (stat, value) => { bonus[stat] = (bonus[stat] || 0) + value; };
  const saved = Object.keys(skills || {});
  for (const [suffix, [property, value]] of Object.entries(character.traces || {})) {
    const stat = PROPERTIES[property];
    const unlocked = !saved.length || saved.some((id) => id.endsWith(suffix) && skills[id] > 0);
    if (stat && unlocked) add(stat, stat === 'spdFlat' ? value : value * 100);
  }
  for (const relic of relics) {
    const main = mainStat(relic.relic_id % 10, relic.main_affix_id, relic.level ?? 15);
    if (main) add(...main);
    for (const sub of relic.sub_affixes || []) {
      const row = SUBSTATS[sub.sub_affix_id];
      if (row) add(row[0], substatValue(sub.sub_affix_id, sub.count || sub.cnt || 1, sub.step || 0));
    }
  }
  effects.flatMap(plainBonuses).forEach(([stat, value]) => add(stat, value));

  const own = characterScale(level, promotion);
  const lent = cone ? coneScale(coneLevel, conePromotion) : 0;
  const split = (stat, index) => {
    const base = character[stat] * own + (cone?.[index] || 0) * lent;
    const total = base * (1 + (bonus[stat] || 0) / 100) + (bonus[`${stat}Flat`] || 0);
    return { base: cut(base), total: cut(total), extra: cut(total) - cut(base) };
  };
  const baseSpd = character.spd + (bonus.spdBase || 0);
  const spd = baseSpd * (1 + (bonus.spd || 0) / 100) + (bonus.spdFlat || 0);
  return {
    hp: split('hp', 0), atk: split('atk', 1), def: split('def', 2),
    spd: { base: baseSpd, total: cut(spd, 1), extra: cut(spd - baseSpd, 1) },
    critRate: 5 + (bonus.critRate || 0), critDmg: 50 + (bonus.critDmg || 0), breakEffect: bonus.breakEffect || 0,
    heal: bonus.heal || 0, energy: 100 + (bonus.energy || 0), ehr: bonus.ehr || 0, res: bonus.res || 0,
    elementDmg: bonus[element] || 0, maxEnergy: character.energy || 0
  };
}
