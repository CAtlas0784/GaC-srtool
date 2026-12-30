import { localImage } from './local-images.js?v=3';

// Choosing a monster by picture and name. The game has several IDs for one
// monster (one per room it appears in), so they are listed once per name.

// The server's pictures are full figures of 100 KB and more. The web's own icons
// of the same monsters are a quarter of that, so a page of tiles loads at once.
const ICON_BASE = 'https://cdn.punklorde.org/asbres/spriteoutput/mostericon/monster_';
export const tileIcons = url => {
  const id = /monsterfigure\/Monster_(\d+)\.webp$/.exec(url)?.[1];
  return id ? [`${ICON_BASE}${id}.webp`, url] : [url].filter(Boolean);
};

/** Where each monster ID is fought: id -> [{ mode, group }], newest first. */
export function monsterUsage(catalog) {
  const usage = new Map();
  for (const [mode, groups] of Object.entries(catalog?.modes || {})) {
    for (const group of groups || []) {
      const ids = (group.stages || []).flatMap(stage => (stage.battles || []).flatMap(battle => (battle.waves || []).flat()));
      for (const id of new Set(ids.map(Number))) {
        if (!usage.has(id)) usage.set(id, []);
        usage.get(id).push({ mode, group });
      }
    }
  }
  return usage;
}

/** One entry per monster name: { names, icon, ids, rank, since, search }. */
export function groupMonsters(catalog) {
  const groups = new Map();
  for (const id of catalog?.monster_ids || []) {
    const monster = catalog.monsters?.[String(id)] || {};
    const names = monster.names || {};
    const key = names.en || names.zh || `#${id}`;
    if (!groups.has(key)) groups.set(key, { names: {}, icon: '', ids: [], rank: 0, since: '' });
    const entry = groups.get(key);
    entry.ids.push(Number(id));
    entry.names = { ...names, ...entry.names };
    entry.icon ||= monster.icon_url || '';
    entry.rank = Math.max(entry.rank, monster.rank || 0);
    entry.since ||= monster.since || '';
  }
  for (const entry of groups.values()) {
    // The lowest ID is the plain monster; the longer ones are room versions.
    entry.ids.sort((a, b) => a - b);
    entry.search = [...Object.values(entry.names), ...entry.ids].join(' ').toLowerCase();
  }
  return [...groups.values()];
}

export function filterMonsters(groups, query = '') {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return groups.filter(entry => words.every(word => entry.search.includes(word)));
}

/**
 * The newest version first and bosses first within it. A monster whose version is
 * not known comes after those, and one without a name, only useful to someone who
 * knows the ID, last.
 */
export function sortNewest(groups) {
  const plain = entry => (entry.name || entry.names.en || '').replace(/["“”]/g, '');
  return groups.sort((a, b) => !a.names.en - !b.names.en || b.since.localeCompare(a.since, 'en', { numeric: true })
    || b.rank - a.rank || plain(a).localeCompare(plain(b)));
}

export const node = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text != null) element.textContent = text;
  if (tag === 'button') element.type = 'button';
  return element;
};

/** Uses the number typed in the search box as it is. */
export function useIdButton(typed, choose, t) {
  const use = node('button', 'btn btn-primary', t('monsterPickerUseId', { id: typed }));
  use.addEventListener('click', () => choose(Number(typed)));
  return use;
}

/**
 * A dialog with a search box, one button per mode (if any) and a grid of tiles. It
 * resolves with what a tile chose, or null when closed. `fill(query, mode,
 * choose)` returns { count, tiles }; `modes` is [[key, label], ...].
 */
export function openPicker({ t, title, searchLabel, modes = [], fill, gridClass = '' }) {
  return new Promise(resolve => {
    const dialog = node('dialog', 'monster-picker');
    dialog.setAttribute('aria-label', title);
    const head = node('header', 'monster-picker-head');
    head.append(node('h3', '', title));
    const close = node('button', 'btn btn-sm btn-secondary', t('modalBtnClose'));
    close.addEventListener('click', () => choose(null));
    head.append(close);

    const search = node('input', 'form-input');
    search.type = 'search';
    search.placeholder = searchLabel;
    search.setAttribute('aria-label', searchLabel);
    const chips = node('div', 'monster-picker-modes');
    const count = node('p', 'monster-picker-count');
    count.setAttribute('role', 'status');
    const grid = node('div', `monster-picker-grid ${gridClass}`.trim());

    let mode = '';
    const choose = value => {
      dialog.close();
      dialog.remove();
      resolve(value);
    };
    const render = () => {
      const found = fill(search.value, mode, choose);
      count.textContent = found.count;
      grid.replaceChildren(...found.tiles);
    };

    // Nothing to choose from: no row of buttons.
    for (const [key, label] of modes.length ? [['', t('monsterPickerAll')], ...modes] : []) {
      const chip = node('button', 'monster-picker-mode', label);
      chip.setAttribute('aria-pressed', String(key === mode));
      chip.addEventListener('click', () => {
        mode = key;
        for (const other of chips.children) other.setAttribute('aria-pressed', String(other === chip));
        render();
        grid.scrollTop = 0;
      });
      chips.append(chip);
    }

    search.addEventListener('input', render);
    dialog.addEventListener('click', event => { if (event.target === dialog) choose(null); });
    // Escape closes the dialog by itself.
    dialog.addEventListener('close', () => choose(null), { once: true });
    dialog.append(head, search, ...(modes.length ? [chips] : []), count, grid);
    document.body.append(dialog);
    render();
    dialog.showModal();
    search.focus();
  });
}

/**
 * Resolves with the chosen monster ID, or null when closed. `nameOf(entry)`
 * gives the name to show.
 */
export function pickMonster({ catalog, currentId = 0, nameOf, t }) {
  const groups = groupMonsters(catalog).map(entry => ({ ...entry, name: nameOf(entry) }));
  sortNewest(groups);

  const tileOf = (entry, typed, choose) => {
    const tile = node('button', 'monster-picker-tile');
    if (entry.ids.includes(Number(currentId))) tile.setAttribute('aria-current', 'true');
    const art = node('span', 'monster-picker-art');
    const icons = tileIcons(entry.icon);
    if (icons.length) {
      const image = node('img');
      image.alt = '';
      image.loading = 'lazy';
      image.referrerPolicy = 'no-referrer';
      image.addEventListener('error', () => {
        if (icons.length) image.src = localImage(icons.shift());
        else image.remove();
      });
      image.src = localImage(icons.shift());
      art.append(image);
    }
    tile.append(art, node('span', 'monster-picker-name', entry.name));
    if (entry.since) tile.append(node('span', 'monster-picker-since', entry.since));
    // A search for one exact version picks that version.
    const exact = entry.ids.find(id => String(id) === typed);
    tile.addEventListener('click', () => choose(exact || entry.ids[0]));
    return tile;
  };
  return openPicker({
    t, title: t('monsterPickerTitle'), searchLabel: t('monsterPickerSearch'),
    fill(query, _mode, choose) {
      const typed = query.trim();
      const found = filterMonsters(groups, query);
      const tiles = found.map(entry => tileOf(entry, typed, choose));
      if (!found.length) {
        if (/^\d{1,10}$/.test(typed) && Number(typed) > 0) {
          tiles.push(useIdButton(typed, choose, t), node('p', 'monster-picker-note', t(catalog.listed ? 'monsterHangs' : 'monsterPickerEmpty')));
        } else tiles.push(node('p', 'monster-picker-empty', t('monsterPickerEmpty')));
      }
      return { count: t('monsterPickerCount', { count: found.length }), tiles };
    }
  });
}
