// Skill and trace texts for characters that StarRailRes does not carry yet,
// read from the nanoka character record. Pure helpers: no network, no DOM.

// App language -> nanoka language. nanoka has no other text, so the rest is English.
const NANOKA_TEXT_LANGS = { en: 'en', 'zh-CN': 'zh', 'zh-TW': 'zh', ja: 'ja', ko: 'ko' };
export const nanokaTextLang = (language) => NANOKA_TEXT_LANGS[language] || 'en';

const ICONS = 'https://static.nanoka.cc/assets/hsr/skillicons';

// The texts end up in innerHTML, so every tag is dropped, not only the game's own.
const plainText = (value) => String(value ?? '')
  .replace(/<[^>]*>/g, '')
  .replace(/[<>]/g, '')
  .replace(/\\n/g, '\n')
  .trim();

function iconUrl(name) {
  const base = /^([A-Za-z0-9_]+)\.png$/.exec(String(name ?? ''))?.[1];
  return base ? `${ICONS}/${base}.webp` : '';
}

const textOf = (skill, icon) => ({
  name: plainText(skill.name),
  desc: plainText(skill.desc),
  params: Object.values(skill.level || {}).map((level) => level.param_list || []),
  icon: iconUrl(icon)
});

/**
 * Returns { Basic, Skill, Ultra, Talent, Technique, A2, A4, A6 }, each
 * { name, desc, params, icon } or missing, and `eidolons`, the same for E1 to E6.
 * `points` has the texts of every point with skills by the last three digits of
 * its ID, and `innate` those of the Innate Trace, which has no point. `params` has one list per level.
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
  const linked = new Set();
  out.points = {};
  for (const [suffix, point] of Object.entries(points)) {
    const ids = point.level_up_skill_id || [];
    ids.forEach((id) => linked.add(String(id)));
    const skills = ids.map((id) => record.skills?.[id] || record.memosprite?.skills?.[id]).filter(Boolean);
    if (skills.length) out.points[suffix] = skills.map((skill) => textOf(skill, point.icon));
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
      desc: plainText(point.point_desc),
      params: [point.param_list || []],
      icon: iconUrl(point.icon)
    };
  }
  out.eidolons = Object.values(record?.ranks || {}).map((rank) => ({
    name: plainText(rank?.name),
    desc: plainText(rank?.desc),
    params: [rank?.param_list || []],
    icon: iconUrl(rank?.icon)
  }));
  return out;
}
