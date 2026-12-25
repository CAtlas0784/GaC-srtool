import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { nextSnapshotDue, snapshotVersions } from './lib/build-snapshots.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = async (path) => JSON.parse(await readFile(resolve(repoRoot, path), 'utf8'));
const avatarMetadata = await readJson('assets/data/avatars.json');
// Prydwen slugs that cannot be derived from the English name.
const slugOverrides = (await readJson('scripts/data/overrides.json')).prydwenSlugs || {};

const headers = { 'User-Agent': 'GaC-Srtool build guide data sync' };
const treeResponse = await fetch('https://huggingface.co/api/datasets/LvlUrArti/MocDataProcessed/tree/main?recursive=true', { headers });
if (!treeResponse.ok) throw new Error(`Dataset file listing failed: HTTP ${treeResponse.status}`);
const files = await treeResponse.json();
const DATASET = 'https://huggingface.co/datasets/LvlUrArti/MocDataProcessed/resolve/main';
const configResponse = await fetch(`${DATASET}/config.json`, { headers });
if (!configResponse.ok) throw new Error(`Could not download the snapshot dates: HTTP ${configResponse.status}`);
const config = await configResponse.json();

// The files of a snapshot are uploaded one by one, so the newest may not be
// complete yet. Then the one before it is used until the next run.
let version;
let sourceBuilds;
for (const candidate of snapshotVersions(files.filter(file => file.type === 'directory').map(file => file.path), config)) {
  const response = await fetch(`${DATASET}/${candidate}/builds.json`, { headers });
  if (!response.ok && response.status !== 404) throw new Error(`Could not download snapshot ${candidate}: HTTP ${response.status}`);
  const rows = response.ok ? await response.json() : null;
  if (Array.isArray(rows) && rows.length) {
    version = candidate;
    sourceBuilds = rows;
    break;
  }
  console.log(`Snapshot ${candidate} has no build rows yet.`);
}
if (!version) throw new Error('No complete build snapshot was found in the dataset');
const snapshot = config[version];

function slugify(name = '') {
  return name.toLowerCase()
    .replace(/•/g, ' ')
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function rankedValues(row, namePrefix, usagePrefix, count = 4) {
  const values = [];
  for (let index = 1; index <= count; index += 1) {
    const name = String(row[`${namePrefix}${index}`] || '').trim();
    const usage = Number(row[`${usagePrefix}${index}_app`] ?? row[`${namePrefix}${index}_app`] ?? 0);
    if (name && usage > 0) values.push({ name, usage: Math.round(usage * 100) / 100 });
  }
  return values.sort((left, right) => right.usage - left.usage);
}

function rankedStats(row, statPrefix) {
  const stats = [];
  for (let index = 1; index <= 3; index += 1) {
    const name = String(row[`${statPrefix}_stats_${index}`] || '').trim();
    const usage = Number(row[`${statPrefix}_stats_${index}_app`] || 0);
    if (name && usage > 0) stats.push({ name, usage: Math.round(usage * 100) / 100 });
  }
  return stats.sort((left, right) => right.usage - left.usage);
}

const endgameModes = [
  ['moc', 'Memory of Chaos'],
  ['pf', 'Pure Fiction'],
  ['as', 'Apocalyptic Shadow'],
  ['aa', 'Anomaly Arbitration']
];
const getLargestSample = row => endgameModes.reduce((best, [key, label]) => {
  const count = Number(row[`sample_size_players_${key}`] || 0);
  return count > best.count ? { count, mode: label } : best;
}, { count: 0, mode: '' });

// The source file includes current and comparison rows with duplicate slugs; keep
// the row with the largest current endgame sample instead of letting the last
// comparison row silently replace it.
const sourceBySlug = new Map();
for (const row of sourceBuilds) {
  const previous = sourceBySlug.get(row.char);
  if (!previous || getLargestSample(row).count > getLargestSample(previous).count) {
    sourceBySlug.set(row.char, row);
  }
}
const profiles = {};
const missingSlugs = new Set();

for (const [avatarId, metadata] of Object.entries(avatarMetadata)) {
  const slug = slugOverrides[avatarId] || slugify(metadata.names?.en);
  const row = sourceBySlug.get(slug);
  if (!row) {
    missingSlugs.add(slug);
    continue;
  }

  profiles[avatarId] = {
    slug,
    ...getLargestSample(row),
    lightCones: rankedValues(row, 'weapons_', 'weapons_', 5),
    relicSets: rankedValues(row, 'artifacts_', 'artifacts_', 5),
    planarSets: rankedValues(row, 'planars_', 'planars_', 5),
    mainStats: {
      body: rankedStats(row, 'body'),
      feet: rankedStats(row, 'feet'),
      sphere: rankedStats(row, 'sphere'),
      rope: rankedStats(row, 'rope')
    }
  };
}

const output = {
  source: {
    dataset: 'LvlUrArti/MocDataProcessed',
    license: 'MIT',
    credit: 'LvlUrArti',
    version,
    collectedAt: snapshot.collect_date,
    note: 'Prydwen endgame build usage sample; not a curated or official ranking.'
  },
  profiles
};
const outputPath = resolve(repoRoot, 'js/build-guides-data.js');
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `// Generated by scripts/sync-build-guides.mjs; see README for source and attribution.\nexport const PRYDWEN_BUILD_GUIDES = ${JSON.stringify(output, null, 2)};\n`, 'utf8');
console.log(`Wrote ${Object.keys(profiles).length} avatar profiles from snapshot ${version} (${snapshot.collect_date}).`);
if (missingSlugs.size) console.log(`No dataset row for: ${[...missingSlugs].sort().join(', ')}`);

// Shown as a warning on the GitHub run; the site keeps the newest there is.
const due = nextSnapshotDue(snapshot);
if (due) {
  const day = due.toISOString().slice(0, 10);
  if (Date.now() > due.getTime() + 7 * 86400000) console.log(`::warning::The snapshot due on ${day} is not in the dataset yet; still using ${version}.`);
  else console.log(`Next snapshot is due on ${day}.`);
}
