// Choosing the stage_id of a hand-built battle from the endgame rooms, by room,
// enemy or number. The number stands for a battle's rules. It does not choose
// the scene: the game's stage table names none, and takes it from the map.
import { localImage } from './local-images.js?v=2';
import { node, openPicker, tileIcons, useIdButton } from './monster-picker.js?v=7';

// Story battles, for the monsters only they can start (StageConfig of 4.8.51).
// Of the stages that differ in level alone, the highest.
const STORY_STAGES = [{ stageId: 204810706, level: 88, monsterId: 4034020 }];

/**
 * Every room of the catalog, in its order and without repeats, then the story
 * battles of the monsters it offers:
 * { stageId, mode, names, level, monsterId, search }.
 */
export function listStages(catalog) {
  const rooms = new Map();
  for (const [mode, groups] of Object.entries(catalog?.modes || {})) {
    for (const group of groups || []) {
      for (const stage of group.stages || []) {
        for (const battle of stage.battles || []) {
          const stageId = Number(battle.stage_id);
          if (!(stageId > 0) || rooms.has(stageId)) continue;
          const waves = (battle.waves || []).map((wave) => wave.map(Number));
          const ids = [...new Set(waves.flat())];
          // The enemy the room is known for, or the first of its last wave.
          const monsterId = (stage.monster_ids || []).map(Number).find((id) => ids.includes(id)) || waves.at(-1)?.[0] || 0;
          const enemies = ids.flatMap((id) => Object.values(catalog.monsters?.[String(id)]?.names || {}));
          rooms.set(stageId, {
            stageId, mode, names: group.names || {}, level: Number(battle.level) || 0, monsterId,
            search: [stageId, ...Object.values(group.names || {}), ...enemies].join(' ').toLowerCase()
          });
        }
      }
    }
  }
  for (const story of STORY_STAGES) {
    if (rooms.has(story.stageId) || !catalog?.monster_ids?.includes(story.monsterId)) continue;
    const names = catalog.monsters?.[String(story.monsterId)]?.names || {};
    rooms.set(story.stageId, { ...story, mode: 'story', names, search: [story.stageId, ...Object.values(names)].join(' ').toLowerCase() });
  }
  return [...rooms.values()];
}

/**
 * Whether the game fills this room with monsters of its own, whatever a custom
 * battle asks for: Pure Fiction and Anomaly Arbitration (StageInfiniteGroup).
 */
export const bringsOwnMonsters = (stage) => stage?.mode === 'pf' || stage?.mode === 'aa';

export function filterStages(stages, query = '', mode = '') {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return stages.filter((stage) => (!mode || stage.mode === mode) && words.every((word) => stage.search.includes(word)));
}

/** Resolves with a stage_id, 0 for the default, or null when closed. */
export function pickStage({ catalog, currentId = 0, modes, defaultLabel, nameOf, monsterName, t }) {
  const rooms = listStages(catalog);
  const stages = rooms.filter((stage) => !bringsOwnMonsters(stage));
  const tile = (icon, lines, id, choose) => {
    const button = node('button', 'stage-picker-tile');
    if (id === Number(currentId)) button.setAttribute('aria-current', 'true');
    const art = node('span', 'stage-picker-art');
    if (icon) {
      const image = node('img');
      image.alt = '';
      image.loading = 'lazy';
      image.addEventListener('error', () => image.remove(), { once: true });
      image.src = localImage(icon);
      art.append(image);
    }
    const copy = node('span', 'stage-picker-copy');
    copy.append(node('strong', '', lines[0]), ...lines.slice(1).filter(Boolean).map((line) => node('span', '', line)));
    button.append(art, copy);
    button.addEventListener('click', () => choose(id));
    return button;
  };
  const modeLabel = Object.fromEntries(modes);
  return openPicker({
    t, title: t('stagePickerTitle'), searchLabel: t('stagePickerSearch'), gridClass: 'stage-picker-grid',
    modes: modes.filter(([key]) => stages.some((stage) => stage.mode === key)),
    fill(query, mode, choose) {
      const found = filterStages(stages, query, mode);
      const tiles = found.map((stage) => tile(
        tileIcons(catalog.monsters?.[String(stage.monsterId)]?.icon_url)[0],
        [nameOf(stage), stage.monsterId ? monsterName(stage.monsterId) : '', `${modeLabel[stage.mode] || stage.mode} · Lv.${stage.level} · ${stage.stageId}`],
        stage.stageId, choose
      ));
      if (!query.trim() && !mode) tiles.unshift(tile('', [defaultLabel], 0, choose));
      const typed = query.trim();
      const isNumber = /^\d{1,10}$/.test(typed) && Number(typed) > 0 && Number(typed) <= 0xFFFFFFFF;
      if (isNumber && !stages.some(({ stageId }) => stageId === Number(typed))) {
        const own = rooms.some(({ stageId }) => stageId === Number(typed));
        tiles.unshift(useIdButton(typed, choose, t), node('p', 'monster-picker-note', t(own ? 'stageOwnMonsters' : 'stagePickerUnknown')));
      } else if (!found.length) tiles.push(node('p', 'monster-picker-empty', t('stagePickerEmpty')));
      return { count: t('stagePickerCount', { count: found.length }), tiles };
    }
  });
}
