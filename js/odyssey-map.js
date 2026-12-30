import { localImage } from './local-images.js?v=3';
import { node } from './monster-picker.js?v=8';
import { SAILING, difficultyIcon, odysseyRoute } from './odyssey.js?v=4';
import { drawScene } from './odyssey-scene.js?v=2';

// The two screens of Isee's Odyssey in the game (client 4.8.51) on one panel:
// the choice of a difficulty with what the season says, and under it the map of
// that difficulty with the open stage beside it. A ring is a stage, a diamond a
// hard one, a red triangle a Final Trial. Each holds the face of its main enemy.
const COLUMN = 200;
// A route of three stages stands closer together, so that its Final Trial is in view.
const COLUMN_SHORT = 148;
const EDGE = 96;
const HEIGHT = 590;
// How high the road runs at each step, as on the game's map.
const ROAD = [0.5, 0.65, 0.52, 0.37, 0.55];
const TRIALS = { 1: [[0, 0.5]], 2: [[0, 0.3], [0, 0.72]], 3: [[0.5, 0.31], [0, 0.66], [1, 0.66]] };
const EMBLEMS = {
  stage: '<path d="M2 25L11 10L17 18L24 26L31 18L37 10L46 25L35 23L24 35L13 23Z"/><path d="M15 15L24 6L33 15V21L24 13L15 21Z"/>',
  hard: '<path d="M1 7L13 14L17 24L24 31L31 24L35 14L47 7L41 23L32 27L24 41L16 27L7 23Z"/><path d="M15 15L24 6L33 15V21L24 13L15 21Z"/><path d="M9 28L16 32L19 39ZM39 28L32 32L29 39Z"/>',
  trial: '<path d="M1 4L14 12L18 21L24 26L30 21L34 12L47 4L42 22L33 30L24 44L15 30L6 22Z"/><path d="M24 10L29 17L24 24L19 17Z"/>'
};
const STAR = '<path d="M12 0L13.6 8L18 6L16 10.4L24 12L16 13.6L18 18L13.6 16L12 24L10.4 16L6 18L8 13.6L0 12L8 10.4L6 6L10.4 8Z"/>';
const DIE = '<path d="M20 4l14 8v16l-14 8-14-8V12z"/><path d="M20 11l9 15H11zM20 4v7M34 12l-5 14M34 28l-5-2M20 36l-9-10M20 36l9-10M6 28l5-2M6 12l5 14" class="edge"/>';
const PERSON = '<path d="M6 0a3 3 0 1 1 0 6a3 3 0 0 1 0-6ZM2 7H10V13H8.5V20H3.5V13H2Z"/>';

const drawing = (className, box, markup) => {
  const holder = node('span', className);
  holder.innerHTML = `<svg viewBox="0 0 ${box}" aria-hidden="true">${markup}</svg>`;
  return holder;
};
export const stageEmblem = (kind) => drawing('voyage-emblem', '48 46', EMBLEMS[kind]);
export const stageStar = () => drawing('voyage-star', '24 24', STAR);

/** "Journey 07-1" -> "7-1", "Final Trial II" -> "II": what the game writes on the map. */
export const stageMark = (level) => (level.name?.en || '').split(' ').at(-1).replace(/^0+(?=\d)/, '');

/**
 * Where every stage of a difficulty goes: { width, stops: [{ level, x, y, kind, from }] }.
 * In a view of `room` pixels a route that is shorter spreads out to fill it.
 */
export function layoutRoute(levels, room = 0) {
  const route = odysseyRoute(levels);
  const last = Math.max(...route.map((stop) => stop.step));
  const column = last <= 3 ? COLUMN_SHORT : COLUMN;
  const trials = route.filter((stop) => stop.kind === 'trial').length;
  const natural = EDGE + last * column + 270 + (trials > 2 ? 150 : 0);
  const spread = Math.max(1, room / natural);
  const stops = route.map((stop) => {
    const beside = route.filter((other) => other.step === stop.step);
    const index = beside.indexOf(stop);
    let x = EDGE + stop.step * column;
    let y = ROAD[stop.step % ROAD.length];
    if (stop.kind === 'trial') {
      const [right, height] = TRIALS[beside.length]?.[index] || [0, (index + 1) / (beside.length + 1)];
      x += 170 + right * 150;
      y = height;
    } else if (beside.length > 1) y = 0.26 + (0.5 * index) / (beside.length - 1);
    return { ...stop, x: Math.round(x * spread), y: Math.round(y * HEIGHT) };
  });
  const ends = stops.filter((stop) => stop.kind === 'trial').map((stop) => stop.x);
  return {
    stops,
    trialsAt: Math.round((EDGE + last * column + 44) * spread),
    // The heart of the abyss is behind the Final Trials.
    heart: ends.length ? (Math.min(...ends) + Math.max(...ends)) / 2 : natural * spread,
    width: Math.round(natural * spread)
  };
}

/** The floors a run may have cleared before it stands at `floor`. */
export function passedFloors(stops, floor) {
  const passed = new Set();
  const visit = (at) => stops.find((stop) => stop.level.floor === at)?.from.forEach((before) => {
    if (passed.has(before)) return;
    passed.add(before);
    visit(before);
  });
  visit(floor);
  return passed;
}

/** The face of a stage's main enemy; without its picture `onFail` runs. */
function enemyFace(address, className, onFail) {
  const image = node('img', className);
  image.alt = '';
  image.referrerPolicy = 'no-referrer';
  image.addEventListener('error', () => { image.remove(); onFail?.(); }, { once: true });
  image.src = address;
  return image;
}

function renderDifficulties({ levels, chosen, text, t, pick, crest }) {
  const modes = node('div', 'voyage-modes');
  modes.setAttribute('role', 'group');
  modes.setAttribute('aria-label', t('odysseyDifficulty'));
  const arc = node('div', 'voyage-arc');
  arc.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="moon" d="M0 0H66Q112 50 66 100H0Z"/><path class="night" d="M0 9Q34 50 0 91Z"/><path class="rim" d="M66 0Q112 50 66 100"/><path class="rail" d="M3 9Q36 50 3 91"/></svg>';
  const title = node('div', 'voyage-title');
  if (crest) title.append(enemyFace(crest, 'voyage-crest'));
  title.append(node('strong', '', t('odysseyDifficultyTitle')));
  modes.append(arc, title);
  for (const number of [...new Set(levels.map((level) => Math.floor(level.floor / 100)))].sort((a, b) => a - b)) {
    const first = levels.filter((level) => Math.floor(level.floor / 100) === number).sort((a, b) => a.floor - b.floor)[0];
    const button = node('button', 'voyage-mode');
    button.type = 'button';
    button.dataset.voyage = `mode-${number}`;
    button.dataset.hardest = String(number === SAILING.hardest);
    button.setAttribute('aria-pressed', String(number === chosen));
    const die = drawing('voyage-die', '40 40', DIE);
    die.append(enemyFace(localImage(difficultyIcon(number)), 'voyage-die-picture', () => die.classList.remove('has-picture')));
    die.classList.add('has-picture');
    const size = node('small', '');
    size.append(drawing('voyage-person', '12 20', PERSON), t('odysseyModeParty', { min: first.party[0], max: first.party[1] }));
    const copy = node('span', 'voyage-mode-copy');
    copy.append(node('strong', '', text(first.map)), size);
    button.append(die, copy);
    // Another difficulty starts at its first stage.
    button.addEventListener('click', () => { if (number !== chosen) pick(first.id, button.dataset.voyage); });
    modes.append(button);
  }
  return modes;
}

/** The whole way in one line. The map below has the same stages as real buttons. */
function renderRoute({ stops, current, face, label, t, pick }) {
  const route = node('div', 'voyage-route');
  route.append(node('span', 'voyage-route-title', t('odysseyRoute')));
  const line = node('div', 'voyage-route-line');
  line.setAttribute('aria-hidden', 'true');
  for (const step of [...new Set(stops.map((stop) => stop.step))]) {
    const here = stops.filter((stop) => stop.step === step);
    const column = node('span', `voyage-route-step is-${here[0].kind}`);
    column.dataset.count = String(here.length);
    for (const { level, kind } of here) {
      const mark = node('span', `voyage-dot is-${kind}`);
      mark.title = label(level);
      mark.dataset.open = String(level.id === current.id);
      if (kind !== 'stage' && face(level)) mark.append(enemyFace(face(level), ''));
      mark.addEventListener('click', () => pick(level.id, `stop-${level.id}`));
      column.append(mark);
    }
    line.append(column);
  }
  route.append(line);
  return route;
}

function renderStop({ level, x, y, kind }, { current, passed, face, label, pick }) {
  const button = node('button', `voyage-stop is-${kind}`);
  button.type = 'button';
  button.dataset.voyage = `stop-${level.id}`;
  button.dataset.passed = String(passed.has(level.floor));
  button.style.left = `${x}px`;
  button.style.top = `${y}px`;
  button.title = label(level);
  button.setAttribute('aria-label', label(level));
  button.setAttribute('aria-pressed', String(level.id === current.id));
  const shape = node('span', 'voyage-shape');
  if (kind !== 'trial') shape.append(drawing('voyage-orbit', '104 104', '<circle cx="52" cy="52" r="49"/><path d="M52 0l3 3l-3 3l-3-3ZM52 98l3 3l-3 3l-3-3ZM0 52l3-3l3 3l-3 3ZM98 52l3-3l3 3l-3 3Z"/>'));
  const plate = node('span', 'voyage-plate');
  shape.append(plate, stageEmblem(kind));
  const picture = face(level);
  if (picture) {
    shape.classList.add('has-boss');
    plate.append(enemyFace(picture, 'voyage-boss', () => shape.classList.remove('has-boss')));
  }
  const mark = node('span', 'voyage-mark');
  mark.append(stageStar(), node('b', '', stageMark(level)));
  button.append(shape, mark);
  if (level.id === current.id) button.append(drawing('voyage-pin', '20 32', '<path d="M10 0L20 11L10 32L0 11Z"/><path class="hole" d="M10 6L14 11L10 17L6 11Z"/>'));
  button.addEventListener('click', () => pick(level.id, button.dataset.voyage));
  return button;
}

function renderRoads(stops, passed, current, { width, trialsAt, t }) {
  const roads = stops.filter((stop) => stop.kind !== 'trial').flatMap((stop) => stop.from.map((floor) => {
    const start = stops.find((other) => other.level.floor === floor);
    const middle = (start.x + stop.x) / 2 + 26;
    const walked = passed.has(floor) && (passed.has(stop.level.floor) || stop.level.id === current.id);
    return `<path class="${walked ? 'walked' : ''}" d="M${start.x + 60} ${start.y}H${middle - 14}L${middle + 14} ${stop.y}H${stop.x}"/>`;
  }));
  const gate = stops.find((stop) => stop.kind === 'trial');
  const start = gate && stops.find((other) => other.level.floor === gate.from[0]);
  const lines = node('div', 'voyage-roads');
  if (start) roads.push(`<path class="gate" d="M${start.x + 60} ${start.y}H${trialsAt + 26}"/><path class="gate-end" d="M${trialsAt + 26} ${start.y - 5}l5 5l-5 5l-5-5Z"/>`);
  lines.innerHTML = `<svg width="${width}" height="${HEIGHT}" aria-hidden="true">${roads.join('')}</svg>`;
  if (start) {
    const name = node('span', 'voyage-gate', t('odysseyFinalTrial'));
    name.style.left = `${trialsAt + 20}px`;
    name.style.top = `${start.y - 12}px`;
    lines.append(name);
  }
  return lines;
}

/** Drags the map with the mouse; a drag that moved does not open a stage. */
function letDrag(scroller) {
  let from = null;
  let moved = false;
  scroller.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button) return;
    from = { x: event.clientX, left: scroller.scrollLeft };
    moved = false;
  });
  scroller.addEventListener('pointermove', (event) => {
    if (!from || !(event.buttons & 1)) { from = null; return; }
    if (Math.abs(event.clientX - from.x) > 5) moved = true;
    if (moved) scroller.scrollLeft = from.left - (event.clientX - from.x);
  });
  scroller.addEventListener('click', (event) => {
    if (!moved) return;
    moved = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  scroller.addEventListener('dragstart', (event) => event.preventDefault());
}

// Lays a map out for the width it has on the page, by its panel.
const fitters = new WeakMap();

/**
 * `label(level)` names a stage in full, `face(level)` is the address of its enemy's
 * picture, `pick(id)` opens it. `season` is the control for the season, `rules` what
 * the season says about the party, `stage` the panel of the open stage.
 */
export function renderVoyage({ levels, current, label, face, text, t, pick, season, rules, stage, crest }) {
  const root = node('section', 'voyage');
  const chosen = Math.floor(current.floor / 100);
  root.dataset.hardest = String(chosen === SAILING.hardest);
  const route = levels.filter((level) => Math.floor(level.floor / 100) === chosen);
  const { stops } = layoutRoute(route);
  const passed = passedFloors(stops, current.floor);

  const top = node('div', 'voyage-top');
  const brief = node('div', 'voyage-brief');
  const head = node('div', 'voyage-head');
  head.append(season);
  brief.append(head, renderRoute({ stops, current, face, label, t, pick }), rules);
  if (chosen === SAILING.hardest) brief.append(node('p', 'voyage-warning', t('odysseyHardWarning')));
  top.append(renderDifficulties({ levels, chosen, text, t, pick, crest }), brief);

  const chart = node('div', 'voyage-chart');
  const scroller = node('div', 'voyage-scroll');
  const map = node('div', 'voyage-map');
  map.setAttribute('role', 'group');
  map.setAttribute('aria-label', t('odysseyMap'));
  map.style.height = `${HEIGHT}px`;
  const scene = node('div', 'voyage-scene');
  const buttons = stops.map((stop) => renderStop(stop, { current, passed, face, label, pick }));
  let roads = node('div', 'voyage-roads');
  map.append(scene, roads, ...buttons);
  let drawn = 0;
  fitters.set(root, (room) => {
    const laid = layoutRoute(route, room);
    if (laid.width === drawn) return;
    drawn = laid.width;
    map.style.width = `${laid.width}px`;
    scene.innerHTML = drawScene(laid.width, HEIGHT, laid.trialsAt, laid.heart);
    const fresh = renderRoads(laid.stops, passed, current, { ...laid, t });
    roads.replaceWith(fresh);
    roads = fresh;
    buttons.forEach((button, index) => { button.style.left = `${laid.stops[index].x}px`; });
  });
  scroller.append(map);
  letDrag(scroller);
  const bar = node('input', 'voyage-bar');
  Object.assign(bar, { type: 'range', min: '0', max: '1000', value: '0' });
  bar.setAttribute('aria-label', t('odysseyScroll'));
  bar.addEventListener('input', () => { scroller.scrollLeft = (Number(bar.value) / 1000) * (scroller.scrollWidth - scroller.clientWidth); });
  scroller.addEventListener('scroll', () => { bar.value = String(Math.round((scroller.scrollLeft / Math.max(1, scroller.scrollWidth - scroller.clientWidth)) * 1000)); }, { passive: true });
  chart.append(scroller, bar);

  const bottom = node('div', 'voyage-bottom');
  bottom.append(chart, stage);
  root.append(top, bottom);
  return root;
}

/** Brings the open stage into view after the panel is on the page. */
export function showStop(root, focus) {
  const scroller = root.querySelector('.voyage-scroll');
  const stop = root.querySelector('.voyage-stop[aria-pressed="true"]');
  const bar = root.querySelector('.voyage-bar');
  if (scroller && stop) {
    const fit = () => {
      fitters.get(root)?.(scroller.clientWidth);
      bar.hidden = scroller.scrollWidth <= scroller.clientWidth + 1;
      bar.style.setProperty('--shown', String(Math.min(1, scroller.clientWidth / scroller.scrollWidth)));
    };
    fit();
    new ResizeObserver(fit).observe(scroller);
    scroller.scrollLeft = stop.offsetLeft - scroller.clientWidth / 2;
  }
  if (focus) root.querySelector(`[data-voyage="${focus}"]`)?.focus({ preventScroll: true });
}
