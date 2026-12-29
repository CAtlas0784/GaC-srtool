import { node } from './monster-picker.js?v=7';
import { SAILING, odysseyRoute } from './odyssey.js?v=4';

// The two screens of Isee's Odyssey in the game on one panel: the difficulties
// down the left, the route of the chosen one beside them. The game's own look
// (client 4.8.51) in shapes drawn here: a ring for a stage, a diamond for a hard
// one, a red triangle for a Final Trial. Each holds the face of its main enemy.
const COLUMN = 148;
const EDGE = 84;
const HEIGHT = 340;
// How high the road runs at each step, as on the game's map.
const ROAD = [0.47, 0.64, 0.5, 0.36, 0.53];
const TRIALS = { 1: [[0, 0.5]], 2: [[0, 0.3], [0, 0.72]], 3: [[0.5, 0.28], [0, 0.72], [1, 0.72]] };
const EMBLEM = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 9l6 7-6-3-6 3zM6 17l9 3 5 7 5-7 9-3-6 9-5 1-3 5-3-5-5-1z"/></svg>';
const DIE = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l14 8v16l-14 8-14-8V12z"/><path d="M20 11l9 15H11zM20 4v7M34 12l-5 14M34 28l-5-2M20 36l-9-10M20 36l9-10M6 28l5-2M6 12l5 14" class="edge"/></svg>';

const svg = (markup) => {
  const holder = node('span', 'voyage-emblem');
  holder.innerHTML = markup;
  return holder;
};

/** "Journey 07-1" -> "7-1", "Final Trial II" -> "II": what the game writes on the map. */
export const stageMark = (level) => (level.name?.en || '').split(' ').at(-1).replace(/^0+(?=\d)/, '');

/** Where every stage of a difficulty goes: { width, stops: [{ level, x, y, kind, from }] }. */
export function layoutRoute(levels) {
  const route = odysseyRoute(levels);
  const last = Math.max(...route.map((stop) => stop.step));
  const stops = route.map((stop) => {
    const beside = route.filter((other) => other.step === stop.step);
    const index = beside.indexOf(stop);
    let x = EDGE + stop.step * COLUMN;
    let y = ROAD[stop.step % ROAD.length];
    if (stop.kind === 'trial') {
      const [right, height] = TRIALS[beside.length]?.[index] || [0, (index + 1) / (beside.length + 1)];
      x += 40 + right * 130;
      y = height;
    } else if (beside.length > 1) y = 0.24 + (0.52 * index) / (beside.length - 1);
    return { ...stop, x, y: Math.round(y * HEIGHT) };
  });
  const trials = route.filter((stop) => stop.kind === 'trial').length;
  return { stops, trialsAt: EDGE + last * COLUMN - COLUMN / 2 + 10, width: EDGE + last * COLUMN + 124 + (trials > 2 ? 130 : 0) };
}

/**
 * `label(level)` names a stage in full, `face(level)` is the address of its enemy's picture, `pick(id)` opens it, `season` is the
 * control for the season and `rules` what the season says about the party.
 */
export function renderVoyage({ levels, current, label, face, text, t, pick, season, rules }) {
  const root = node('section', 'voyage');
  const difficulty = (level) => Math.floor(level.floor / 100);
  const chosen = difficulty(current);
  root.dataset.difficulty = String(chosen);

  const modes = node('div', 'voyage-modes');
  modes.setAttribute('role', 'group');
  modes.setAttribute('aria-label', t('odysseyDifficulty'));
  for (const number of [...new Set(levels.map(difficulty))].sort((a, b) => a - b)) {
    const first = levels.filter((level) => difficulty(level) === number).sort((a, b) => a.floor - b.floor)[0];
    const button = node('button', 'voyage-mode');
    button.type = 'button';
    button.dataset.voyage = `mode-${number}`;
    button.dataset.hardest = String(number === SAILING.hardest);
    button.setAttribute('aria-pressed', String(number === chosen));
    const copy = node('span', 'voyage-mode-copy');
    copy.append(node('strong', '', text(first.map)), node('small', '', t('odysseyModeParty', { min: first.party[0], max: first.party[1] })));
    button.append(svg(DIE), copy);
    // Another difficulty starts at its first stage.
    button.addEventListener('click', () => { if (number !== chosen) pick(first.id, button.dataset.voyage); });
    modes.append(button);
  }

  const { stops, width, trialsAt } = layoutRoute(levels.filter((level) => difficulty(level) === chosen));
  const main = node('div', 'voyage-main');
  const scroller = node('div', 'voyage-scroll');
  const map = node('div', 'voyage-map');
  map.setAttribute('role', 'group');
  map.setAttribute('aria-label', t('odysseyMap'));
  map.style.width = `${width}px`;
  map.style.height = `${HEIGHT}px`;
  const abyss = node('div', 'voyage-abyss');
  abyss.style.left = `${trialsAt}px`;
  const roads = stops.filter((stop) => stop.kind !== 'trial').flatMap((stop) => stop.from.map((floor) => {
    const start = stops.find((other) => other.level.floor === floor);
    const middle = (start.x + stop.x) / 2 + 18;
    return `<path d="M${start.x} ${start.y}H${middle - 24}L${middle + 12} ${stop.y}H${stop.x}"/>`;
  }));
  const gate = stops.filter((stop) => stop.kind === 'trial')[0];
  if (gate) {
    const start = stops.find((other) => other.level.floor === gate.from[0]);
    if (start) roads.push(`<path class="gate" d="M${start.x} ${start.y}H${trialsAt + 26}"/>`);
  }
  const lines = node('div', 'voyage-roads');
  lines.innerHTML = `<svg width="${width}" height="${HEIGHT}" aria-hidden="true">${roads.join('')}</svg>`;
  map.append(abyss, lines);
  for (const { level, x, y, kind } of stops) {
    const active = level.id === current.id;
    const button = node('button', `voyage-stop is-${kind}`);
    button.type = 'button';
    button.dataset.voyage = `stop-${level.id}`;
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
    button.title = label(level);
    button.setAttribute('aria-label', label(level));
    button.setAttribute('aria-pressed', String(active));
    const shape = svg(EMBLEM);
    shape.classList.add('voyage-shape');
    const picture = face(level);
    if (picture) {
      const image = node('img', 'voyage-boss');
      image.alt = '';
      image.referrerPolicy = 'no-referrer';
      // Without its picture a stage shows the emblem.
      image.addEventListener('error', () => { image.remove(); shape.classList.remove('has-boss'); }, { once: true });
      image.src = picture;
      shape.classList.add('has-boss');
      shape.append(image);
    }
    button.append(shape, node('span', 'voyage-mark', stageMark(level)));
    button.addEventListener('click', () => pick(level.id, button.dataset.voyage));
    map.append(button);
  }
  scroller.append(map);
  const head = node('div', 'voyage-head');
  head.append(season);
  main.append(head, scroller, rules);
  root.append(modes, main);
  return root;
}

/** Brings the open stage into view after the panel is on the page. */
export function showStop(root, focus) {
  const scroller = root.querySelector('.voyage-scroll');
  const stop = root.querySelector('.voyage-stop[aria-pressed="true"]');
  if (scroller && stop) scroller.scrollLeft = stop.offsetLeft - scroller.clientWidth / 2;
  if (focus) root.querySelector(`[data-voyage="${focus}"]`)?.focus({ preventScroll: true });
}
