#!/usr/bin/env node
// Turns the server's list of Divergent Universe into assets/divergent-universe.json.
// Names and texts are the game's own English ones; nothing is added here.
//
//   node scripts/build-divergent-universe.mjs <server>/docs/updates/4.8.52-divergent-universe.json 4.8.52
//
// Run `npm run sync-data` afterwards: it writes the new hash to the manifest.
import { readFile, writeFile } from 'node:fs/promises';

const [source, version] = process.argv.slice(2);
if (!source || !version) throw new Error('Usage: build-divergent-universe.mjs <file> <version>');
const data = JSON.parse(await readFile(source, 'utf8'));

const blessings = new Map();
for (const { id, level, path, rarity, name, text } of data.blessings) {
  if (!blessings.has(id)) blessings.set(id, { id, path, rarity, name, text: [] });
  blessings.get(id).text[level - 1] = text;
}
const out = {
  version,
  blessings: [...blessings.values()],
  equations: data.equations.map(({ id, buff_id: buff, rarity, needs, name, text }) => ({ id, buff, rarity, needs, name, text })),
  curios: data.curios.map(({ id, name }) => ({ id, name })),
  boons: data.boons.map(({ id, name, rarity, masks }) => ({ id, name, rarity, masks })),
  masks: data.masks.filter((mask) => mask.selectable && mask.cards).map(({ id, name, cards }) => ({ id, name, cards }))
};
const lines = Object.entries(out).map(([key, value]) => `${JSON.stringify(key)}:${Array.isArray(value) ? `[\n${value.map((row) => JSON.stringify(row)).join(',\n')}\n]` : JSON.stringify(value)}`);
await writeFile(new URL('../assets/divergent-universe.json', import.meta.url), `{${lines.join(',\n')}}\n`);
console.log(Object.entries(out).map(([key, value]) => `${key} ${value.length}`).join(', '));
