const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const { schedule, modes } = JSON.parse(readFileSync(join(__dirname, '../assets/firefly-endgame.json'), 'utf8'));
const at = (text) => Date.parse(text);

test('the bundled schedule covers every current season', () => {
  for (const mode of ['moc', 'pf', 'as']) {
    for (const { id } of modes[mode].groups.slice(-4)) assert.equal(schedule[mode][id]?.length, 2, `${mode} ${id}`);
  }
});

test('open seasons follow the date, as seen in the client', async () => {
  const { openSeasons } = await import('../js/season-clock.js');
  const fixed = {
    moc: { 1036: ['2026-08-24 04:00:00', '2026-10-27 04:00:00'], 1037: ['2026-09-27 04:00:00', '2026-12-18 04:00:00'] },
    as: { 3021: ['2026-08-24 04:00:02', '2026-10-27 04:00:00'], 3022: ['2026-09-27 04:00:02', '2026-12-18 04:00:00'] }
  };
  assert.deepEqual(openSeasons(fixed, at('2026-10-02T00:00:00Z')), { moc: [1037, 1036], pf: [], as: [3022, 3021] });
  // 04:00 in UTC+8 is 20:00 UTC the day before.
  assert.deepEqual(openSeasons(fixed, at('2026-10-26T19:59:59Z')).as, [3022, 3021]);
  assert.deepEqual(openSeasons(fixed, at('2026-10-26T20:00:00Z')).as, [3022]);
});

test('opening a season keeps the other modes open when a day allows it', async () => {
  const { openSeasons, timeForSeason } = await import('../js/season-clock.js');
  const plan = {
    moc: { 1: ['2026-01-01 04:00:00', '2026-03-01 04:00:00'] },
    pf: { 10: ['2025-12-01 04:00:00', '2026-01-10 04:00:00'], 11: ['2026-02-01 04:00:00', '2026-02-20 04:00:00'] },
    as: { 20: ['2026-01-15 04:00:00', '2026-03-01 04:00:00'], 21: ['2026-02-25 04:00:00', '2026-03-01 04:00:00'], 22: ['', ''] }
  };
  assert.deepEqual(openSeasons(plan, timeForSeason(plan, 'moc', 1)), { moc: [1], pf: [11], as: [20] });
  assert.deepEqual(openSeasons(plan, timeForSeason(plan, 'as', 21)), { moc: [1], pf: [], as: [21, 20] });
  assert.equal(timeForSeason(plan, 'as', 22), null);
  assert.equal(timeForSeason(plan, 'as', 99), null);
});

test('every dated season can be opened', async () => {
  const { openSeasons, timeForSeason } = await import('../js/season-clock.js');
  for (const mode of ['moc', 'pf', 'as']) {
    for (const id of Object.keys(schedule[mode])) {
      const time = timeForSeason(schedule, mode, id);
      if (time !== null) assert.ok(openSeasons(schedule, time)[mode].includes(Number(id)), `${mode} ${id}`);
    }
  }
});
