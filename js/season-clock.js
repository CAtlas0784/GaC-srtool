// Which endgame seasons the game opens at a given time. No DOM.
//
// The client decides that by itself: it compares its own schedule with the
// time the server reports. So the way to open a season is to give the server
// a date inside it. `schedule` is { moc|pf|as: { id: [begin, end] } } from
// firefly-endgame.json: the test-server dates, in the game's UTC+8.

const HOUR = 3600000;
export const SCHEDULED_MODES = ['moc', 'pf', 'as'];

const toMs = (text) => Date.parse(`${String(text).replace(' ', 'T')}+08:00`);

function windowOf(schedule, mode, id) {
  const [begin, end] = (schedule?.[mode]?.[id] || []).map(toMs);
  return begin < end ? [begin, end] : null;
}

/** { moc: [ids], pf: [ids], as: [ids] } open at `time`, newest first. */
export function openSeasons(schedule, time) {
  return Object.fromEntries(SCHEDULED_MODES.map((mode) => [mode, Object.keys(schedule?.[mode] || {}).map(Number)
    .filter((id) => { const range = windowOf(schedule, mode, id); return range && range[0] <= time && time < range[1]; })
    .sort((a, b) => b - a)]));
}

/**
 * A time at which the season is open, or null when it has no dates. Seasons
 * of the other modes overlap only in part, so among the season's days this
 * takes the one with the most modes open, then the newest seasons.
 */
export function timeForSeason(schedule, mode, id) {
  const range = windowOf(schedule, mode, id);
  if (!range) return null;
  const starts = SCHEDULED_MODES.flatMap((name) => Object.keys(schedule[name] || {}).map((key) => windowOf(schedule, name, key)?.[0]));
  let best = null;
  for (const start of new Set([range[0], ...starts])) {
    const time = start + HOUR;
    if (!(start >= range[0] && time < range[1])) continue;
    const newest = Object.values(openSeasons(schedule, time)).map((ids) => ids[0] || 0);
    const score = [newest.filter(Boolean).length, newest.reduce((sum, value) => sum + value, 0), time];
    const difference = best ? score.map((value, i) => value - best.score[i]).find(Boolean) : 1;
    if (difference > 0) best = { time, score };
  }
  return best?.time ?? null;
}
