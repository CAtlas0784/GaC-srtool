#!/usr/bin/env node
// Downloads the pictures the site shows into assets/images, as WebP, and
// writes assets/images/index.json. Pictures already there are not fetched
// again, so after a game update this only adds the new ones:
//
//   npm run sync-data && npm run sync-images
//
// Until then the site loads the new pictures from the servers they come from.
// Needs Python with Pillow (pip install pillow) for the WebP conversion.
import { spawnSync } from 'node:child_process';
import { brotliDecompressSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { imageKey } from '../js/local-images.js';
import { KNOWN_GACHABASE_ASSETS } from '../js/gachabase.js';
import { ODYSSEY_PICTURES } from '../js/odyssey.js';
import { skillTextsFromNanoka } from '../js/skill-source.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(root, 'assets/images');
const NANOKA = 'https://static.nanoka.cc';
const STARRAIL = 'https://cdn.jsdelivr.net/gh/Mar-7th/StarRailRes@master';
const STARRAIL_RAW = 'https://raw.githubusercontent.com/Mar-7th/StarRailRes/master';
const PUNKLORDE = 'https://cdn.punklorde.org/asbres';
const FIREFLY = 'https://git.kain.io.vn/Firefly-Shelter/Firefly_Srtools/raw/branch/master/data/avatar_detail';
const MONSTERS = 'https://srtools.punklorde.org/api/data/monster';

async function get(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': 'srtool-data-sync/1.0' }, signal: AbortSignal.timeout(60000) });
      if (response.ok) return response;
      if (response.status === 404 || attempt === 3) throw Object.assign(new Error(`HTTP ${response.status}`), { status: response.status });
    } catch (error) {
      if (error.status === 404 || attempt === 3) throw error;
    }
    await new Promise((done) => setTimeout(done, 1000 * attempt));
  }
}

/** Icons of enhanced forms (SkillIcon_11005_BP) are only on the second server. */
async function getPicture(url) {
  try {
    return await get(url);
  } catch (error) {
    const [, name, id] = /\/skillicons\/(SkillIcon_(\d+)_\w+)\.webp$/.exec(url) || [];
    if (error.status !== 404 || !name) throw error;
    return get(`${PUNKLORDE}/spriteoutput/skillicons/avatar/${id}/${name.toLowerCase()}.webp`);
  }
}

async function eachOf(items, limit, work) {
  const queue = [...items];
  await Promise.all(Array.from({ length: limit }, async () => {
    while (queue.length) await work(queue.shift());
  }));
}

const readLocal = async (name) => JSON.parse(await readFile(join(root, 'assets', name), 'utf8'));

/** Every picture address inside a value. */
function* addresses(value) {
  if (typeof value === 'string') {
    if (imageKey(value)) yield value;
  } else if (value && typeof value === 'object') {
    for (const child of Object.values(value)) yield* addresses(child);
  }
}

// ---- What the site shows (the same choices as the resolvers in js/app.js) --
const wanted = new Map();
const add = (url) => {
  const key = imageKey(url);
  if (key && !wanted.has(key)) wanted.set(key, url);
};
/** A source that is down only costs its own pictures; run again later. */
async function source(label, work) {
  try {
    await work();
  } catch (error) {
    console.warn(`! ${label} skipped: ${error.message}`);
    process.exitCode = 1;
  }
}

const [avatars, lightcones, relicSets, catalog, endgame, manifest] = await Promise.all([
  'data/avatars.json', 'data/lightcones.json', 'data/relic-sets.json', 'item-catalog.json', 'firefly-endgame.json', 'data/manifest.json'
].map(readLocal));

for (const url of addresses([avatars, lightcones, relicSets, endgame, KNOWN_GACHABASE_ASSETS, ODYSSEY_PICTURES])) add(url);
for (const [id, { images }] of Object.entries(avatars)) {
  if (!images?.splash) add(`${STARRAIL}/image/character_portrait/${id}.png`);
}
for (const [id, { images }] of Object.entries(lightcones)) {
  if (images?.thumbnail) continue;
  add(`${NANOKA}/assets/hsr/lightconemediumicon/${id}.webp`);
  add(`${NANOKA}/assets/hsr/lightconemaxfigures/${id}.webp`);
}
for (const [id, { setIcon, images }] of Object.entries(relicSets)) {
  if (!setIcon && !images) add(`${STARRAIL}/icon/relic/${id}.png`);
}
for (const file of await readdir(join(root, 'js'))) {
  const code = await readFile(join(root, 'js', file), 'utf8');
  for (const [, name] of code.matchAll(/['"](Icon[A-Z]\w+)['"]/g)) add(`${STARRAIL}/icon/property/${name}.png`);
}
for (const { icon } of catalog.items) if (icon) add(icon.startsWith('https:') ? icon : `${STARRAIL}/${icon}`);

await source('StarRailRes skill icons', async () => {
  for (const name of ['character_skills', 'character_skill_trees', 'character_ranks']) {
    const rows = await (await get(`${STARRAIL_RAW}/index_min/en/${name}.json`)).json();
    for (const { icon } of Object.values(rows)) if (icon) add(`${STARRAIL}/${icon}`);
  }
});
await source('nanoka skill icons', async () => {
  const version = (await (await get(`${NANOKA}/manifest.json`)).json()).hsr.latest;
  await eachOf(Object.keys(avatars), 8, (id) => source(`nanoka character ${id}`, async () => {
    const record = await (await get(`${NANOKA}/hsr/${version}/en/character/${id}.json`)).json();
    for (const form of [record, record.enhanced?.['1']]) {
      if (form) for (const url of addresses(skillTextsFromNanoka(form))) add(url);
    }
  }));
});
// Read last: the few icons that only these records name (see api/skill-texts.js).
await eachOf(Object.keys(avatars), 8, (id) => source(`Firefly character ${id}`, async () => {
  const file = Buffer.from(await (await get(`${FIREFLY}/${id}.json.br`)).arrayBuffer());
  const paths = brotliDecompressSync(file).toString('utf8').match(/spriteoutput\/(?:skillicons|ui\/avatar\/icon)\/[\w/]+\.webp/g) || [];
  for (const path of paths) add(`${PUNKLORDE}/${path}`);
}));
await source('monster icons', async () => {
  for (const { Image } of Object.values(await (await get(MONSTERS)).json())) {
    if (Image?.IconPath) add(`${PUNKLORDE}/${Image.IconPath}`);
  }
});

// ---- Download and convert -------------------------------------------------
const missing = [...wanted].filter(([key]) => !existsSync(join(target, `${key}.webp`)));
console.log(`${wanted.size} pictures, ${missing.length} to download`);
const temp = await mkdtemp(join(tmpdir(), 'srtool-images-'));
const absent = [];
const failed = [];
const jobs = [];
await eachOf(missing, 24, async ([key, url]) => {
  try {
    const file = join(temp, `${jobs.length}-${key.replaceAll('/', '_')}`);
    const job = [file, join(target, `${key}.webp`)];
    jobs.push(job);
    await writeFile(file, Buffer.from(await (await getPicture(url)).arrayBuffer()));
    job.ready = true;
    const done = jobs.filter((entry) => entry.ready).length;
    if (done % 500 === 0) console.log(`  ${done} downloaded`);
  } catch (error) {
    (error.status === 404 ? absent : failed).push(url);
  }
});
const list = join(temp, 'jobs.json');
await writeFile(list, JSON.stringify(jobs.filter((job) => job.ready)));
const python = spawnSync(process.platform === 'win32' ? 'python' : 'python3', [join(root, 'scripts/lib/to-webp.py'), list], { stdio: 'inherit' });
await rm(temp, { recursive: true, force: true });
if (python.status !== 0) {
  console.error('Conversion failed; the index was not changed.');
  process.exit(1);
}

// ---- Index ----------------------------------------------------------------
const folders = {};
await mkdir(target, { recursive: true });
for (const entry of await readdir(target, { recursive: true })) {
  if (!entry.endsWith('.webp')) continue;
  const path = relative(target, join(target, entry)).replaceAll('\\', '/').slice(0, -5);
  const slash = path.lastIndexOf('/');
  (folders[path.slice(0, slash)] ||= []).push(path.slice(slash + 1));
}
const index = `${JSON.stringify(Object.fromEntries(Object.keys(folders).sort().map((name) => [name, folders[name].sort().join(' ')])), null, 1)}\n`;
await writeFile(join(target, 'index.json'), index);

// Browsers cache the index by its hash, which the manifest carries.
const sha = (text) => createHash('sha256').update(text).digest('hex').slice(0, 12);
manifest.assets['images/index.json'] = sha(index);
manifest.version = sha([...Object.values(manifest.files), ...Object.values(manifest.assets)].join(''));
await writeFile(join(root, 'assets/data/manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

if (absent.length) console.log(`${absent.length} do not exist at their source:\n  ${absent.slice(0, 40).join('\n  ')}`);
if (failed.length) {
  console.warn(`${failed.length} could not be downloaded; run again:\n  ${failed.slice(0, 40).join('\n  ')}`);
  process.exitCode = 1;
}
console.log(`Kept: ${Object.values(folders).flat().length} pictures.`);
