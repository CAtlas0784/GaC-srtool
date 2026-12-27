// The number each relic and Light Cone has on GaCy GO. The server gives the game
// relics as 1, 2, 3... and Light Cones from 3000 up, so a relic with number 3000
// or more is mistaken for a Light Cone and goes missing from its character.

const RELIC_MAX = 2999;
// For relics that do not fit: far above every Light Cone.
const SPARE = 1000000;

/** `fits` says which numbers the server can use, `max` is the highest of them. */
function renumber(items, fits, max = Infinity) {
  const owner = new Map();
  const moved = [];
  const place = (item, number) => {
    owner.set(number, item);
    item.internal_uid = number;
  };
  // Worn items come first: they keep a number that a loose one has too.
  const worn = items.filter((item) => item.equip_avatar);
  const loose = items.filter((item) => !item.equip_avatar);
  for (const item of [...worn, ...loose]) {
    const number = Number(item.internal_uid);
    if (Number.isInteger(number) && fits(number) && !owner.has(number)) owner.set(number, item);
    else moved.push(item);
  }
  let changed = moved.length;
  let next = 1;
  let spare = SPARE;
  for (let item = moved.shift(); item; item = moved.shift()) {
    while (next <= max && owner.has(next)) next += 1;
    if (next <= max) {
      place(item, next);
      continue;
    }
    // Everything is taken. A worn item takes the place of a loose one.
    const other = item.equip_avatar && loose.find((entry) => entry.internal_uid <= max && owner.get(entry.internal_uid) === entry);
    if (other) {
      place(item, other.internal_uid);
      other.internal_uid = undefined;
      moved.push(other);
      changed += 1;
      continue;
    }
    while (owner.has(spare)) spare += 1;
    place(item, spare);
  }
  return changed;
}

/**
 * Gives every item of a save a number of its own that the server can use. The
 * save itself is changed, and only where a number is missing, taken or out of
 * range. Returns how many items got a new one.
 */
export function fixItemNumbers(freesr) {
  return renumber(freesr?.relics || [], (number) => (number >= 1 && number <= RELIC_MAX) || number >= SPARE, RELIC_MAX)
    + renumber(freesr?.lightcones || [], (number) => number >= 0);
}
