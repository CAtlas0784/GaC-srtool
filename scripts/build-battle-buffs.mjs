#!/usr/bin/env node
// Writes assets/battle-buffs.json: the name and text of every buff a battle can
// carry (MazeBuff), so a saved buff is shown as more than its ID.
//
//   node scripts/build-battle-buffs.mjs --version 4.8.52 --dump <client files> [--thai <TextMapTH.json of a public version>]
//
// A Thai text that is not in that file is left out and shown in English; Thai
// names of the newest buffs come from assets/firefly-endgame.json.
// Run `npm run sync-data` afterwards: it writes the new hash to the manifest.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

const { values: args } = parseArgs({ options: { version: { type: 'string' }, dump: { type: 'string' }, thai: { type: 'string' } } });
if (!args.version || !args.dump) throw new Error('--version and --dump are required');
// The hashes are larger than a number can hold.
const read = (file) => JSON.parse(readFileSync(file, 'utf8').replace(/("Hash64": ?)(\d+)/g, '$1"$2"'));
const asset = (name) => new URL(`../assets/${name}`, import.meta.url);
const texts = { en: read(join(args.dump, 'TextMap/TextMapEN.json')), th: args.thai ? read(args.thai) : {} };

const number = (value, format) => String(Number(value.toFixed(format === 'i' ? 0 : Number(format.slice(1)) || 1)));
// {C1#…} is a bonus the client shows only while it applies.
const fill = (text, params = []) => text
  .replace(/\{C\d+#[^}]*\}/g, '')
  .replace(/<[^>]*>/g, '').replace(/\{RUBY_[BE]#[^}]*\}/g, '').replace(/\\n/g, '\n')
  .replace(/#(\d+)(?:\[(i|f\d)\])?(%?)/g, (whole, index, format = 'i', percent) => {
    const value = params[index - 1]?.Value;
    return typeof value === 'number' ? number(percent ? value * 100 : value, format) + percent : whole;
  }).trim();
const textOf = (row, field, language) => {
  const text = texts[language][row[field]?.Hash64]?.replaceAll('{NICKNAME}', { en: 'Trailblazer', th: 'ผู้บุกเบิก' }[language]);
  return text && text.trim() !== '...' ? fill(text, row.ParamList) : '';
};

// Thai names the site already has, by ID and English name: small IDs mean other things there.
const thaiNames = new Map();
(function walk(value) {
  if (!value || typeof value !== 'object') return;
  if (value.id && value.name?.en && value.name.th) thaiNames.set(`${value.id} ${value.name.en}`, { name: value.name.th, text: value.desc?.th });
  Object.values(value).forEach(walk);
}(read(asset('firefly-endgame.json')).modes));

const buffs = {};
for (const row of read(join(args.dump, 'ExcelOutputGameCore/MazeBuff.json')).sort((a, b) => a.ID - b.ID || a.Lv - b.Lv)) {
  const en = textOf(row, 'BuffName', 'en');
  if (!en) continue;
  const known = thaiNames.get(`${row.ID} ${en}`);
  const buff = (buffs[row.ID] ||= { en, th: textOf(row, 'BuffName', 'th') || known?.name, text: {}, textTh: {} });
  buff.text[row.Lv] = textOf(row, 'BuffDesc', 'en') || undefined;
  buff.textTh[row.Lv] = textOf(row, 'BuffDesc', 'th') || known?.text;
}
// These have no name of their own; the client keeps their text by level.
for (const row of read(join(args.dump, 'ExcelOutputGameCore/StageInvasionBuff.json'))) {
  buffs[row.MazeBuffID] ||= { en: `Voracity Corrosion LV ${row.InvasionID}`, text: { 1: textOf(row, 'InvasionDesc', 'en') }, textTh: { 1: textOf(row, 'InvasionDesc', 'th') || undefined } };
}
const lines = Object.entries(buffs).map(([id, buff]) => `"${id}":${JSON.stringify(buff).replace(/,"text(Th)?":\{\}/g, '')}`);
writeFileSync(asset('battle-buffs.json'), `{"version":${JSON.stringify(args.version)},"buffs":{\n${lines.join(',\n')}\n}}\n`);
const all = Object.values(buffs);
console.log(`${all.length} buffs, ${all.filter((buff) => buff.th).length} with a Thai name`);
