// Skill and trace texts read from a Firefly SRTools or nanoka character record.
// Pure helpers: no network, no DOM.

// App language -> nanoka language. nanoka has no other text, so the rest is English.
const NANOKA_TEXT_LANGS = { en: 'en', 'zh-CN': 'zh', 'zh-TW': 'zh', ja: 'ja', ko: 'ko' };
export const nanokaTextLang = (language) => NANOKA_TEXT_LANGS[language] || 'en';

const ICONS = 'https://static.nanoka.cc/assets/hsr/skillicons';
const FIREFLY_ICONS = 'https://cdn.punklorde.org/asbres';

// The texts end up in innerHTML, so every tag is dropped, not only the game's own.
const plainText = (value) => String(value ?? '')
  .replace(/\{RUBY_B#[^}]*\}/g, '')
  .replace(/\{RUBY_E#\}/g, '')
  .replace(/<[^>]*>/g, '')
  .replace(/[<>]/g, '')
  .replace(/\\n/g, '\n')
  .trim();

// Safe HTML that keeps the game's text colors and underlines. Every other tag
// is dropped, and only a hex color ever reaches the style attribute.
export function richText(value) {
  const open = [];
  const html = String(value ?? '')
    .replace(/\{RUBY_B#[^}]*\}/g, '')
    .replace(/\{RUBY_E#\}/g, '')
    .replace(/\{C\d+#\([^)]*\)\}/g, '')
    .replace(/\\n/g, '\n')
    .split(/(<[^>]*>)/)
    .map((part, index) => {
      if (index % 2 === 0) return part.replace(/[<>]/g, '');
      const color = /^<color=(#[0-9a-f]{6}(?:[0-9a-f]{2})?)>$/i.exec(part)?.[1];
      if (color) {
        open.push('span');
        return `<span class="game-color" style="--game-color:${color}">`;
      }
      if (part === '<u>') {
        open.push('u');
        return '<u>';
      }
      const tag = { '</color>': 'span', '</u>': 'u' }[part];
      if (!tag || open.at(-1) !== tag) return '';
      open.pop();
      return `</${tag}>`;
    }).join('').trim();
  return html + open.reverse().map((tag) => `</${tag}>`).join('');
}

function iconUrl(name) {
  // Firefly SRTools names the whole path, in lower case, on its own server.
  if (/^spriteoutput(?:\/[a-z0-9_]+)+\.webp$/.test(name)) return `${FIREFLY_ICONS}/${name}`;
  const base = /^([A-Za-z0-9_]+)\.png$/.exec(String(name ?? ''))?.[1];
  return base ? `${ICONS}/${base}.webp` : '';
}

const textOf = (skill, icon) => ({
  id: String(skill.id ?? ''),
  name: plainText(skill.name),
  desc: richText(skill.desc),
  params: Object.values(skill.level || {}).map((level) => level.param_list || []),
  icon: iconUrl(icon),
  tag: plainText(skill.tag),
  energy: Number(skill.sp_base) || 0,
  toughness: Number(skill.toughness) || 0,
  // What one use does to the team's Skill Points; the game writes "none" as -1.
  points: Math.max(0, Number(skill.bp_add) || 0) - Math.max(0, Number(skill.bp_need) || 0),
  // The game's explanations of the underlined words.
  terms: Object.values(skill.extra || {}).map((term) => ({
    name: plainText(term.name), desc: richText(term.desc), params: [term.param || []]
  })).filter((term) => term.name && term.desc)
});

/**
 * Returns { Basic, Skill, Ultra, Talent, Technique, A2, A4, A6 }, each
 * { name, desc, params, icon } or missing, and `eidolons`, the same for E1 to E6.
 * `points` has the texts of every point with skills by the last three digits of
 * its ID, and `innate` those of the Innate Trace, which has no point. `params` has one list per level.
 * `levelUps` lists the Eidolons that raise skills: { rank, skills: { id: levels } }.
 */
export function skillTextsFromNanoka(record) {
  const points = {};
  for (const levels of Object.values(record?.skill_trees || {})) {
    const point = Object.values(levels || {})[0];
    if (point?.point_id) points[String(point.point_id).slice(-3)] = point;
  }
  const out = {};
  // What an enhanced form changes, one line each. The original form has none.
  out.summary = (record?.descs || []).map(plainText).filter(Boolean);
  const skillPoints = { Basic: '001', Skill: '002', Ultra: '003', Talent: '004', Technique: '007' };
  for (const [key, suffix] of Object.entries(skillPoints)) {
    const point = points[suffix];
    // The first skill of a point is the plain one; the others are enhanced forms.
    const skill = record?.skills?.[point?.level_up_skill_id?.[0]];
    if (!skill) continue;
    out[key] = textOf(skill, point.icon);
  }
  out.icons = Object.fromEntries(Object.entries(points).map(([suffix, point]) => [suffix, iconUrl(point.icon)]));
  const linked = new Set();
  out.points = {};
  for (const [suffix, point] of Object.entries(points)) {
    const ids = point.level_up_skill_id || [];
    ids.forEach((id) => linked.add(String(id)));
    const skills = ids.map((id) => record.skills?.[id] || record.memosprite?.skills?.[id]).filter(Boolean);
    if (skills.length) out.points[suffix] = skills.map((skill) => textOf(skill, point.icon));
    // A point can describe itself instead ("Unfinished Epilogue").
    else if (/^[56]/.test(suffix) && point.point_name) {
      out.points[suffix] = [{ name: plainText(point.point_name), desc: richText(point.point_desc), params: [point.param_list || []], icon: iconUrl(point.icon) }];
    }
  }
  // Skills of the other kinds without a point (an attack on the map, "Cancel") have a type.
  out.innate = Object.entries(record?.skills || {})
    .filter(([id, skill]) => skill.type === null && !linked.has(id))
    .map(([, skill]) => textOf(skill, skill.icon));
  for (const [key, suffix] of Object.entries({ A2: '101', A4: '102', A6: '103' })) {
    const point = points[suffix];
    if (!point?.point_name) continue;
    out[key] = {
      name: plainText(point.point_name),
      desc: richText(point.point_desc),
      params: [point.param_list || []],
      icon: iconUrl(point.icon)
    };
  }
  out.eidolons = Object.values(record?.ranks || {}).map((rank) => ({
    name: plainText(rank?.name),
    desc: richText(rank?.desc),
    params: [rank?.param_list || []],
    icon: iconUrl(rank?.icon)
  }));
  out.levelUps = Object.entries(record?.ranks || {})
    .map(([rank, { skill_levels: skills } = {}]) => ({ rank: Number(rank), skills: skills || {} }))
    .filter(({ skills }) => Object.keys(skills).length);
  out.exRanks = Object.entries(record?.ex_ranks || {}).map(([key, ex]) => ({
    id: String(ex?.id ?? key),
    name: plainText(ex?.name),
    desc: richText(ex?.desc),
    tag: plainText(ex?.tag),
    params: [ex?.param_list || []],
    icon: iconUrl(ex?.icon)
  }));
  return out;
}

const mapValues = (object, change) =>
  Object.fromEntries(Object.entries(object || {}).map(([key, value]) => [key, change(value)]));

/**
 * The same as skillTextsFromNanoka, from a Firefly SRTools record that
 * api/skill-texts.js already reduced to one language.
 */
export function skillTextsFromFirefly(detail, enhanced = false) {
  const form = enhanced ? detail?.Enhanced?.['1'] : detail;
  if (!form) return {};
  const skill = (s) => ({
    id: s.ID, name: s.Name, desc: s.Desc, icon: s.Icon, tag: s.Tag,
    // An Innate Trace has no type in nanoka's records.
    type: String(s.SkillCategory).startsWith('Series') ? null : String(s.AttackType),
    level: mapValues(s.Level, (level) => ({ param_list: level.Param })),
    sp_base: s.SPBase, bp_add: s.BPAdd, bp_need: s.BPNeed, toughness: s.StanceDamageDisplay,
    extra: mapValues(Object.keys(s.Extra || {}).length ? s.Extra : s.SimpleExtra,
      (term) => ({ name: term.Name, desc: term.Desc, param: term.Param }))
  });
  return skillTextsFromNanoka({
    skills: mapValues(form.Skills, skill),
    memosprite: { skills: mapValues(detail.Memosprite?.Skills, skill) },
    skill_trees: mapValues(form.SkillTrees, (levels) => mapValues(levels, (point) => ({
      point_id: point.PointID, icon: point.Icon, level_up_skill_id: point.LevelUpSkillID,
      point_name: point.PointName, point_desc: point.PointDesc, param_list: point.Param
    }))),
    ranks: Object.fromEntries(Object.values(form.Ranks || {}).map((rank) => [rank.Rank, {
      name: rank.Name, desc: rank.Desc, icon: rank.Icon, param_list: rank.Param,
      skill_levels: rank.SkillAddLevelList
    }])),
    ex_ranks: Object.fromEntries(Object.entries(detail?.ExRanks || {}).map(([id, ex]) => [id, {
      id, name: ex.Name, desc: ex.Desc, tag: ex.Tag, icon: ex.Icon, param_list: ex.Param
    }]))
  });
}

/** Levels the Eidolons up to `rank` add to a skill, and every Eidolon that adds some. */
export function eidolonLevels(texts, skillId, rank) {
  const sources = (texts?.levelUps || [])
    .filter(({ skills }) => skills[skillId])
    .map(({ rank: at, skills }) => ({ rank: at, levels: skills[skillId], active: at <= rank }));
  return { sources, bonus: sources.reduce((sum, { levels, active }) => sum + (active ? levels : 0), 0) };
}
