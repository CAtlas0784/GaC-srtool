#!/usr/bin/env node
// Adds the items of a newer client to assets/item-catalog.json. What is already
// there stays as it is, except for `supported`, which follows the server's list.
//
//   node scripts/update-item-catalog.mjs --version 4.8.51 --dump <client files>
//     --inventory <server>/resources/InventoryItemConfig.json [--texts <folder>]
//
// --dump   folder with ExcelOutput* and TextMap/TextMapEN.json of that version
// --texts  <language>.json files, { text hash: text }, of a public version; a
//          text that is in neither is shown in English
//
// Run scripts/sync-images.mjs afterwards to keep the new pictures.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { values: args } = parseArgs({ options: { version: { type: 'string' }, dump: { type: 'string' }, inventory: { type: 'string' }, texts: { type: 'string' } } });
if (!args.version || !args.dump || !args.inventory) throw new Error('--version, --dump and --inventory are required');
// The hashes are larger than a number can hold.
const read = (file) => JSON.parse(readFileSync(file, 'utf8').replace(/("Hash64": ?)(\d+)/g, '$1"$2"'));
const asset = (name) => join(root, 'assets', name);

const catalog = read(asset('item-catalog.json'));
const languages = catalog.source.languages;
const known = new Map(catalog.items.map((item) => [item.id, item]));

// ---- Rows of the new version ------------------------------------------------
const rows = new Map();
for (const folder of ['ExcelOutput', 'ExcelOutputGameCore']) {
  if (!existsSync(join(args.dump, folder))) continue;
  for (const name of readdirSync(join(args.dump, folder)).filter((file) => /ItemConfig.*\.json$/.test(file))) {
    const table = read(join(args.dump, folder, name));
    for (const row of Array.isArray(table) ? table : []) {
      if (!(Number.isInteger(row.ID) && row.ID > 0 && typeof row.ItemMainType === 'string') || known.has(row.ID)) continue;
      if (!rows.has(row.ID)) rows.set(row.ID, []);
      rows.get(row.ID).push({ table: `ExcelOutput/${name}`, row });
    }
  }
}

// ---- Texts --------------------------------------------------------------------
const english = read(join(args.dump, 'TextMap/TextMapEN.json'));
const texts = Object.fromEntries(languages.map((language) => {
  const file = args.texts && join(args.texts, `${language}.json`);
  return [language, file && existsSync(file) ? read(file) : {}];
}));
// The game writes "..." where a text is not ready.
const real = (text) => (typeof text === 'string' && text.trim() && text.trim() !== '...' ? text : '');
const textOf = (entries, field, language) => {
  for (const { row } of entries) {
    const hash = row[field]?.Hash64;
    const text = real(texts[language][hash]) || (language === 'en' ? real(english[hash]) : '');
    if (text) return text;
  }
  return '';
};
const [avatars, lightcones, relicSets] = ['avatars', 'lightcones', 'relic-sets'].map((name) => read(asset(`data/${name}.json`)));

// ---- Pictures -------------------------------------------------------------------
const get = async (url, options) => {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': 'srtool-data-sync/1.0' }, signal: AbortSignal.timeout(30000), ...options });
      if (response.ok || response.status === 404 || attempt === 3) return response;
    } catch (error) {
      if (attempt === 3) throw error;
    }
    await new Promise((done) => setTimeout(done, 1500 * attempt));
  }
};
const tree = await (await get('https://api.github.com/repos/Mar-7th/StarRailRes/git/trees/master?recursive=1')).json();
if (!Array.isArray(tree.tree) || tree.truncated) throw new Error('The list of StarRailRes pictures is incomplete');
const starRail = new Set(tree.tree.map(({ path }) => path));
const NANOKA = 'https://static.nanoka.cc/assets/hsr';
const PUNKLORDE = 'https://cdn.punklorde.org/asbres/spriteoutput';
const probed = new Map();
const exists = (url) => {
  if (!probed.has(url)) probed.set(url, get(url, { method: 'HEAD' }).then((response) => response.ok));
  return probed.get(url);
};
/** A StarRailRes path, or the address of the same picture on another server. */
async function pictureOf(paths) {
  const own = [];
  const others = [];
  for (const path of paths) {
    const sprite = path.replace(/^SpriteOutput\//, '');
    const name = sprite.split('/').pop().replace(/\.png$/, '');
    if (/testmaterial/i.test(name)) continue; // the game's own stand-in
    own.push(sprite.replace(/^ItemIcon\/LightConeIcons\//, 'icon/light_cone/')
      .replace(/^ItemIcon\/RelicIcons\/IconRelic_(\d+)_(\d)/, (_, set, slot) => `icon/relic/${set}_${slot > 4 ? slot - 5 : slot - 1}`)
      .replace(/^ItemIcon\//, 'icon/item/').replace(/^Avatar(?:Round|Shop)?Icon\/Avatar\//, 'icon/avatar/'));
    if (/^Item(Icon|Figures)\//.test(sprite)) others.push(`${PUNKLORDE}/${sprite.toLowerCase().replace(/png$/, 'webp')}`);
    if (/^ItemFigures\/[^/]+$/.test(sprite)) others.push(`${NANOKA}/itemfigures/${name}.webp`);
    if (/RelicIcons|RelicFigures/.test(sprite)) others.push(`${NANOKA}/relicfigures/${name}.webp`);
    if (/^Avatar(Round|Shop)?Icon\/Avatar\//.test(sprite)) others.push(`${NANOKA}/avatarroundicon/${name}.webp`);
  }
  const found = own.find((path) => starRail.has(path));
  if (found) return found;
  for (const url of others) if (await exists(url)) return url;
  return null;
}

// ---- New entries ------------------------------------------------------------------
const inventory = read(args.inventory);
const supported = new Set([...inventory.item_ids, ...(inventory.lightcones || []).map(({ id }) => id), ...(inventory.relics || []).map(({ relic_id: id }) => id)].map(Number));
const RARITY = { SuperRare: 5, VeryRare: 4, Rare: 3, NotNormal: 2, Normal: 1 };
const relicSlots = Object.fromEntries(catalog.items.filter(({ slot }) => slot).map(({ id, slot }) => [id % 10, slot]));
const added = [];
const queue = [...rows];
await Promise.all(Array.from({ length: 12 }, async () => {
  while (queue.length) {
    const [id, entries] = queue.shift();
    entries.sort((a, b) => (b.table === 'ExcelOutput/ItemConfig.json') - (a.table === 'ExcelOutput/ItemConfig.json'));
    const [{ row }] = entries;
    const paths = [...new Set(entries.flatMap(({ row: entry }) => ['ItemIconPath', 'ItemCurrencyIconPath', 'ItemAvatarIconPath', 'ItemFigureIconPath'].map((field) => entry[field])))]
      .filter((path) => typeof path === 'string' && path.length > 1);
    const relicSet = row.ItemSubType === 'Relic' ? Math.floor(id / 10) % 1000 : 0;
    const names = {};
    const other = lightcones[id]?.names || avatars[id]?.names || relicSets[relicSet]?.names || {};
    const nameEn = textOf(entries, 'ItemName', 'en') || other.en || `Item ${id}`;
    for (const language of languages) names[language] = textOf(entries, 'ItemName', language) || other[language] || nameEn;
    const texts13 = (field) => Object.fromEntries(languages.map((language) => [language, textOf(entries, field, language)]).filter(([, text]) => text));
    const item = {
      id,
      category: { Equipment: 'lightcone', Relic: 'relic' }[row.ItemSubType] || 'item',
      type: row.ItemMainType, subType: row.ItemSubType || '', rarity: RARITY[row.Rarity] ?? null,
      names, descriptions: texts13('ItemDesc'), backgroundDescriptions: texts13('ItemBGDesc'),
      icon: await pictureOf(paths), gameIconPaths: paths,
      sourceTables: [...new Set(entries.map(({ table }) => table))].sort(),
      supported: supported.has(id)
    };
    const pile = entries.map(({ row: entry }) => entry.PileLimit).find(Number.isInteger);
    if (pile) item.pileLimit = pile;
    if (item.category === 'lightcone') item.path = lightcones[id]?.path ?? null;
    if (item.category === 'relic') Object.assign(item, { setId: relicSet, slot: relicSlots[id % 10] ?? null });
    added.push(item);
  }
}));

// ---- Output -------------------------------------------------------------------------
let changed = 0;
for (const item of catalog.items) {
  if (item.supported !== supported.has(item.id)) changed += 1;
  item.supported = supported.has(item.id);
}
catalog.items = [...catalog.items, ...added].sort((a, b) => a.id - b.id);
const { items, counts } = catalog;
Object.assign(counts, {
  total: items.length, uniqueIds: items.length, supported: items.filter((item) => item.supported).length,
  withImages: items.filter(({ icon }) => icon).length, withoutConfiguredImage: items.filter(({ icon }) => !icon).length,
  withDescriptions: items.filter((item) => Object.keys({ ...item.descriptions, ...item.backgroundDescriptions }).length).length
});
if (added.length) (catalog.source.additions ||= []).push({ version: args.version, items: added.length });
const text = `${JSON.stringify(catalog)}\n`;
writeFileSync(asset('item-catalog.json'), text);
const sha = (value) => createHash('sha256').update(value).digest('hex').slice(0, 12);
const manifest = read(asset('data/manifest.json'));
manifest.assets['item-catalog.json'] = sha(text);
manifest.version = sha([...Object.values(manifest.files), ...Object.values(manifest.assets)].join(''));
writeFileSync(asset('data/manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

const list = (items2) => items2.map(({ id }) => id).sort((a, b) => a - b).join(' ');
console.log(`Added ${added.length} items; ${items.length} in all. Supported flag changed on ${changed} older ones.`);
console.log(`No name in the game files: ${list(added.filter(({ id, names }) => names.en === `Item ${id}`)) || '-'}`);
console.log(`No picture: ${list(added.filter(({ icon }) => !icon)) || '-'}`);
