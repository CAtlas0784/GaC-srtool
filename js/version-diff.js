// What changed between two versions of the game, read straight from nanoka. The
// source keeps the files of several versions and lets any site read them, so a
// new version shows up here by itself.
const SOURCE = 'https://static.nanoka.cc';
const cache = new Map();

function getJson(path) {
  if (!cache.has(path)) {
    cache.set(path, fetch(`${SOURCE}/${path}`).then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    }).catch((error) => { cache.delete(path); throw error; }));
  }
  return cache.get(path);
}

/** { live, latest, available, new }: the versions the source has now. */
export const gameVersions = async () => (await getJson('manifest.json')).hsr;
export const LISTS = ['character', 'lightcone', 'relicset', 'monster'];
export const getList = (version, kind) => getJson(`hsr/${encodeURIComponent(version)}/${kind}.json`);
export const getDetail = (version, kind, id, language) => getJson(`hsr/${encodeURIComponent(version)}/${language}/${kind}/${id}.json`);

/** The language of the source for a language of the site. */
export const sourceLanguage = (language) => ({ 'zh-CN': 'zh', 'zh-TW': 'zh', ja: 'ja', ko: 'ko' }[language] || 'en');

/** The IDs one version has, for a server that runs it. */
export async function targetFor(version) {
  const [avatars, lightcones, relicSets] = await Promise.all(LISTS.slice(0, 3).map(async (kind) => Object.keys(await getList(version, kind)).map(Number)));
  return { version, avatars, lightcones, relicSets };
}

/** IDs only in the new list, and only in the old one. */
export function compareLists(before, after) {
  return { added: Object.keys(after).filter((id) => !before[id]), removed: Object.keys(before).filter((id) => !after[id]) };
}

/** A text of the game without its markup, with the numbers filled in. */
export function fillText(text, params = []) {
  return String(text ?? '').replace(/\{RUBY_[BE]#[^}]*\}/g, '').replace(/<\/?[a-z][^<>]*>/gi, '').replace(/\\n/g, ' ')
    .replace(/#(\d+)\[(i|f(\d))\](%?)/g, (_, slot, _kind, digits, percent) => {
      const value = params?.[slot - 1];
      if (value == null) return '?';
      const shown = percent ? value * 100 : value;
      return `${Number(shown.toFixed(Number(digits) || (Number.isInteger(Number(shown.toFixed(4))) ? 0 : 2)))}${percent}`;
    }).replace(/\s+/g, ' ').trim();
}

const at80 = (base, step) => Number((base + step * 79).toFixed(2));

/** Everything of a record that can change, as Map(key -> { name, text }). */
export function readRecord(kind, detail) {
  const out = new Map();
  const put = (key, name, text, enhanced = false) => { if (text) out.set(key, { name: fillText(name), text, enhanced }); };
  if (kind === 'lightcone') {
    const top = detail.stats?.at?.(-1);
    if (top) put('stats', '', ['hp', 'attack', 'defence'].map((stat) => `${stat.toUpperCase()} ${at80(top[`base_${stat}`], top[`base_${stat}_add`])}`).join(' · '));
    for (const rank of ['1', '5']) put(`S${rank}`, `${detail.refinements?.name} S${rank}`, fillText(detail.refinements?.desc, detail.refinements?.level?.[rank]?.param_list));
    return out;
  }
  if (kind === 'relicset') {
    for (const [count, set] of Object.entries(detail.require_num || {})) put(count, `×${count}`, fillText(set.desc, set.param_list));
    return out;
  }
  const top = detail.stats?.['6'];
  if (top) {
    put('stats', '', [...['hp', 'attack', 'defence'].map((stat) => `${stat.toUpperCase()} ${at80(top[`${stat}_base`], top[`${stat}_add`])}`),
      `SPD ${top.speed_base}`, `ENERGY ${detail.sp_need ?? 0}`].join(' · '));
  }
  const block = (part, prefix) => {
    for (const [id, skill] of Object.entries(part?.skills || {})) {
      const level = [skill.type === 'Normal' ? '6' : '10', '1'].find((key) => skill.level?.[key]);
      put(`${prefix}skill${id}`, `${skill.type_name || ''} ${skill.name || ''}`, fillText(skill.desc, skill.level?.[level]?.param_list), prefix === 'enhanced-');
    }
    for (const levels of Object.values(part?.skill_trees || {})) {
      const point = Object.values(levels || {})[0];
      const bonus = point?.status_add_list?.[0];
      if (point) put(`${prefix}point${point.point_id}`, point.point_name, fillText(point.point_desc, point.param_list) || (bonus && `${bonus.property_type} ${Number(bonus.value.toFixed(4))}`), prefix === 'enhanced-');
    }
    for (const [group, mark] of [['ranks', 'E'], ['ex_ranks', 'EX']]) {
      for (const [number, rank] of Object.entries(part?.[group] || {})) put(`${prefix}${mark}${number}`, `${mark}${number} ${rank.name}`, fillText(rank.desc, rank.param_list), prefix === 'enhanced-');
    }
  };
  block(detail, '');
  block(detail.memosprite, 'memo-');
  block(detail.enhanced?.['1'], 'enhanced-');
  return out;
}

/** The entries of two records that differ: [{ name, before, after }]. */
export function compareRecords(before, after) {
  return [...new Set([...before.keys(), ...after.keys()])]
    .map((key) => ({ name: (after.get(key) || before.get(key)).name, enhanced: (after.get(key) || before.get(key)).enhanced, before: before.get(key)?.text || '', after: after.get(key)?.text || '' }))
    .filter((entry) => entry.before !== entry.after);
}

/** The words that stay, go and come: [{ kind: 'same' | 'old' | 'new', text }]. */
export function compareWords(before, after) {
  const split = (text) => text.match(/[\u3040-\u30ff\u4e00-\u9fff]|[^\s\u3040-\u30ff\u4e00-\u9fff]+\s*|\s+/g) || [];
  const [a, b] = [split(before), split(after)];
  const same = (i, j) => a[i].trim() === b[j].trim();
  const longest = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) longest[i][j] = same(i, j) ? longest[i + 1][j + 1] + 1 : Math.max(longest[i + 1][j], longest[i][j + 1]);
  }
  const out = [];
  const push = (kind, text) => { if (out.at(-1)?.kind === kind) out.at(-1).text += text; else out.push({ kind, text }); };
  let [i, j] = [0, 0];
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && same(i, j)) { push('same', b[j]); i += 1; j += 1; }
    else if (i < a.length && (j === b.length || longest[i + 1][j] >= longest[i][j + 1])) { push('old', a[i]); i += 1; }
    else { push('new', b[j]); j += 1; }
  }
  return out;
}

/** Runs `work` on every item, a few at a time. */
export async function inTurns(items, limit, work) {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) { next += 1; await work(items[next - 1]); }
  }));
}
