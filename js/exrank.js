// Ex-Rank on servers without an Ex-Rank API: the choice is kept in the save as
// data.ex_rank_id_list and reaches the server with the next sync.
import { plainBonuses } from './stats.js?v=1';
import { EX_RANK_CATALOG, NOVA_FLARE_SUMMARIES } from './enhancements-data.js?v=1';

export { EX_RANK_CATALOG, NOVA_FLARE_SUMMARIES };

// Each character has one Ex-Rank so far, numbered from its avatar id.
export const exRankId = (avatarId) => Number(avatarId) * 100 + 1;

/** Localized bundled catalog entry for an Ex-Rank id, or null if unknown. */
export function getExRankCatalogEntry(id, lang = 'en') {
  const entry = EX_RANK_CATALOG[Number(id)];
  if (!entry) return null;
  return {
    id: String(entry.id),
    name: entry.name[lang] || entry.name.en,
    tag: entry.tag[lang] || entry.tag.en,
    desc: entry.desc[lang] || entry.desc.en,
    enDesc: entry.desc.en,
    params: entry.params,
    icon: entry.icon,
    hasLang: Boolean(entry.desc[lang])
  };
}

/** Localized bundled NovaFlare summary lines for an avatar id, or null if unknown. */
export function getNovaFlareSummary(avatarId, lang = 'en') {
  const entry = NOVA_FLARE_SUMMARIES[Number(avatarId)];
  if (!entry) return null;
  const translated = Array.isArray(entry[lang]) && entry[lang].length > 0;
  return {
    lines: translated ? entry[lang] : (entry.en || []),
    translated
  };
}

/** Resolves `#N[...]` placeholders in plain text with the first param row. */
export function resolveExRankText(desc, params) {
  const row = params?.[0] || [];
  return String(desc || '')
    .replace(/<[^>]*>/g, '')
    .replace(/#(\d+)\[[a-z0-9]+\](%?)/gi, (match, number, percent) => {
      const value = row[Number(number) - 1];
      if (value === undefined) return match;
      return percent ? `${Math.round(value * 1000) / 10}%` : `${Math.round(value * 1e4) / 1e4}`;
    })
    .trim();
}

/** Always-on out-of-combat panel stat bonuses parsed from an English Ex-Rank text. */
export function exRankPanelBonuses(enDesc, params) {
  return plainBonuses(resolveExRankText(enDesc, params));
}

const TRACE_STAT_KEYS = {
  HPAddedRatio: 'hp', AttackAddedRatio: 'atk', DefenceAddedRatio: 'def', SpeedDelta: 'spdFlat',
  CriticalChanceBase: 'critRate', CriticalDamageBase: 'critDmg', BreakDamageAddedRatioBase: 'breakEffect',
  StatusProbabilityBase: 'ehr', StatusResistanceBase: 'res', SPRatioBase: 'energy', HealRatioBase: 'heal',
  ThunderAddedRatio: 'Lightning', PhysicalAddedRatio: 'Physical', FireAddedRatio: 'Fire',
  IceAddedRatio: 'Ice', WindAddedRatio: 'Wind', QuantumAddedRatio: 'Quantum', ImaginaryAddedRatio: 'Imaginary'
};

/** Net minor-trace stat changes between base and NovaFlare enhanced traces. */
export function novaFlareTraceDiff(baseTraces, enhancedTraces) {
  if (!baseTraces || !enhancedTraces) return { removed: [], added: [] };
  const sum = (traces) => {
    const out = {};
    for (const [property, raw] of Object.values(traces)) {
      const stat = TRACE_STAT_KEYS[property];
      if (!stat) continue;
      const val = stat === 'spdFlat' ? Number(raw) : Number(raw) * 100;
      out[stat] = (out[stat] || 0) + val;
    }
    return out;
  };
  const before = sum(baseTraces);
  const after = sum(enhancedTraces);
  const removed = [];
  const added = [];
  for (const stat of new Set([...Object.keys(before), ...Object.keys(after)])) {
    const delta = Math.round(((after[stat] || 0) - (before[stat] || 0)) * 10) / 10;
    if (delta > 0) added.push([stat, delta]);
    else if (delta < 0) removed.push([stat, -delta]);
  }
  return { removed, added };
}

/** Characters that have a NovaFlare enhanced form, sorted by avatar id. */
export const localNovaFlares = (catalog, freesr, isOnFn) => Object.keys(catalog || {})
  .filter((id) => catalog[id]?.enhanced)
  .map(Number)
  .sort((a, b) => a - b)
  .map((id) => ({
    avatar_id: id,
    unlocked: isOnFn ? !!isOnFn(id, freesr?.avatars?.[id]) : false,
    hasTraceDiff: !!catalog[id]?.enhanced?.traces
  }));

/** The same entries GaCy GO reports, read from the character data and the save. */
export const localExRanks = (catalog, freesr) => Object.keys(catalog)
  .filter((id) => catalog[id].hasExRank)
  .map((id) => ({
    avatar_id: Number(id),
    ex_rank_id: exRankId(id),
    unlocked: !!freesr?.avatars?.[id]?.data?.ex_rank_id_list?.includes(exRankId(id))
  }));

/** Turns a saved character's Ex-Rank on or off, keeping any other id in the list. */
export function setExRank(avatar, avatarId, unlocked) {
  const id = exRankId(avatarId);
  avatar.data ??= {};
  const others = (avatar.data.ex_rank_id_list || []).filter((other) => other !== id);
  avatar.data.ex_rank_id_list = unlocked ? [...others, id] : others;
  return avatar;
}
