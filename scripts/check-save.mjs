#!/usr/bin/env node
// Checks a freesr-data.json the way the site does before a download.
//
//   npm run check-save -- file.json              # the file as it is
//   npm run check-save -- file.json --game 4.8   # for a server on that version
//   npm run check-save -- file.json --export     # what the site would make of it
//
// Exits with 1 when something in the file breaks in the game.
import { readFile } from 'node:fs/promises';
import { checkSave, exportSave } from '../js/export-save.js';
import { targetFor } from '../js/version-diff.js';

const args = process.argv.slice(2);
const at = args.indexOf('--game');
const game = at >= 0 ? args[at + 1] : '';
const file = args.find((arg, index) => !arg.startsWith('--') && (at < 0 || index !== at + 1));
if (!file) {
  console.error('Usage: npm run check-save -- file.json [--game 4.8] [--export]');
  process.exit(2);
}
const avatars = JSON.parse(await readFile(new URL('../assets/data/avatars.json', import.meta.url), 'utf8'));
const target = game ? await targetFor(game) : null;
const source = JSON.parse(await readFile(file, 'utf8'));
const save = args.includes('--export') ? exportSave(source, { avatars, pathOf: (id) => avatars[id]?.path, target }).freesr : source;
const found = checkSave(save, { avatars, target });
console.log(`${Object.keys(save.avatars || {}).length} characters, ${(save.lightcones || []).length} light cones, ${(save.relics || []).length} relics`);
for (const { key, error, ids } of found) console.log(`${error ? 'ERROR' : 'note '} ${key} (${ids.length}): ${ids.slice(0, 20).join(', ')}${ids.length > 20 ? ' …' : ''}`);
const errors = found.filter(({ error }) => error).length;
console.log(errors ? `${errors} problem(s) found` : 'No problems found');
process.exitCode = errors ? 1 : 0;
