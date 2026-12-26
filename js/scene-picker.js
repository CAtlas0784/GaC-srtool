// The battle backgrounds that belong to no map, from the game's own tables
// (BattleAreaUnifiedConfig and the names of their maps, 4.8). The save and the
// battle have no field for a background and the game picks it by itself, so the
// choice travels as battle_config.battle_area_id for a helper beside the game to
// apply. A server alone does nothing with it.
import { node, openPicker } from './monster-picker.js?v=3';

// [ID, world, English name, Thai name, "boss" / "day" / "night" / number]
const SCENES = [
  [1030701, "Penacony", "Dream of Gnawing Oak", "ความฝันไม้โอ๊กที่ถูกกัดแทะ", "boss night"],
  [2031301, "Penacony", "Dream's Edge", "พรมแดนสร้างฝัน", "night"],
  [2033201, "Penacony", "Penacony Grand Theater", "โรงละคร Penacony", "boss night"],
  [2033202, "Penacony", "Penacony Grand Theater", "โรงละคร Penacony", "night 1"],
  [2033203, "Penacony", "Penacony Grand Theater", "โรงละคร Penacony", "night 2"],
  [2043201, "Amphoreus", "\"Cloudedge Bastion Ruins\" Eye of Twilight", "เนตรทิวาราตรี \"ซากปราการเมฆา\"", "day"],
  [2043202, "Amphoreus", "\"Cloudedge Bastion Ruins\" Eye of Twilight", "เนตรทิวาราตรี \"ซากปราการเมฆา\"", "boss night"],
  [2042303, "Amphoreus", "\"Dragonbone City\" Styxia", "Styxia \"เมืองกระดูกมังกร\"", "boss night"],
  [1040101, "Amphoreus", "\"Eternal Holy City\" Okhema", "Okhema \"เมืองศักดิ์สิทธิ์นิรันดร\"", "day 1"],
  [1040102, "Amphoreus", "\"Eternal Holy City\" Okhema", "Okhema \"เมืองศักดิ์สิทธิ์นิรันดร\"", "day 2"],
  [1040401, "Amphoreus", "\"Fallen Twilight City\" Okhema", "Okhema \"เมืองลาลับอัสดง\"", "day"],
  [2043101, "Amphoreus", "\"Fortress of Dome\" Eye of Twilight", "เนตรทิวาราตรี \"ปราการชั้นฟ้า\"", "boss day 1"],
  [2043102, "Amphoreus", "\"Fortress of Dome\" Eye of Twilight", "เนตรทิวาราตรี \"ปราการชั้นฟ้า\"", "boss day 2"],
  [2043103, "Amphoreus", "\"Fortress of Dome\" Eye of Twilight", "เนตรทิวาราตรี \"ปราการชั้นฟ้า\"", "night"],
  [2048101, "Amphoreus", "\"Memortis Shore\" Ruins of Time", "ซากสูญกาลเวลา \"ฟากฝั่งฝังความทรงจำ\"", "day"],
  [2048102, "Amphoreus", "\"Memortis Shore\" Ruins of Time", "ซากสูญกาลเวลา \"ฟากฝั่งฝังความทรงจำ\"", "night 1"],
  [2048103, "Amphoreus", "\"Memortis Shore\" Ruins of Time", "ซากสูญกาลเวลา \"ฟากฝั่งฝังความทรงจำ\"", "night 2"],
  [2048104, "Amphoreus", "\"Memortis Shore\" Ruins of Time", "ซากสูญกาลเวลา \"ฟากฝั่งฝังความทรงจำ\"", "boss night 1"],
  [2048105, "Amphoreus", "\"Memortis Shore\" Ruins of Time", "ซากสูญกาลเวลา \"ฟากฝั่งฝังความทรงจำ\"", "boss night 2"],
  [2042101, "Amphoreus", "\"Murmuring Woods\" Grove of Epiphany", "ลานพฤกษ์ปราชญา \"ป่าแห่งวจนะ\"", "night"],
  [2042102, "Amphoreus", "\"Murmuring Woods\" Grove of Epiphany", "ลานพฤกษ์ปราชญา \"ป่าแห่งวจนะ\"", "boss night"],
  [2046101, "Amphoreus", "\"Radiant Scarwood\" Grove of Epiphany", "ลานพฤกษ์ปราชญา \"รอยแสงแห่งพงไพร\"", "boss day"],
  [2041101, "Amphoreus", "\"Strife Ruins\" Castrum Kremnos", "เมืองปราการ Kremnos \"ซากปรักปฏิปักษ์\"", "night"],
  [2041102, "Amphoreus", "\"Strife Ruins\" Castrum Kremnos", "เมืองปราการ Kremnos \"ซากปรักปฏิปักษ์\"", "day"],
  [2041103, "Amphoreus", "\"Strife Ruins\" Castrum Kremnos", "เมืองปราการ Kremnos \"ซากปรักปฏิปักษ์\"", "boss night"],
  [2046201, "Amphoreus", "\"Universal Matrix\" Great Tomb of the Nameless Titan", "มหาสุสานไททันนิรนาม \"เมทริกซ์โลกหล้า\"", "boss day"],
  [2042401, "Amphoreus", "The Sea of Flowers in Memory", "ทุ่งดอกไม้ในความทรงจำ", "boss night"],
  [1040201, "Amphoreus", "Vortex of Genesis", "วังวนนิรมิต", "night"],
  [2054101, "Planarcadia", "Desolate Maw's Demonhold", "เมืองปีศาจงานดับสูญ", "night"],
  [2054102, "Planarcadia", "Desolate Maw's Demonhold", "เมืองปีศาจงานดับสูญ", "boss night"],
  [2054103, "Planarcadia", "Desolate Maw's Demonhold", "เมืองปีศาจงานดับสูญ", ""],
  [2050301, "Planarcadia", "Dovebrook District", "เขตธารพิราบ", "night"],
  [1050101, "Planarcadia", "Duomension City", "เมืองทวิมิติ", "day"],
  [2050101, "Planarcadia", "Graphia Academy", "โรงเรียน Graphia", "day"],
  [2053101, "Planarcadia", "Inkford Hermitage", "ธาราเร้นสู่ภาพ", "night"],
  [2053102, "Planarcadia", "Inkford Hermitage", "ธาราเร้นสู่ภาพ", "day"],
  [2051101, "Planarcadia", "Lookout Cloud Station", "สถานีเกาะเมฆาทัศนา", "day 1"],
  [2051102, "Planarcadia", "Lookout Cloud Station", "สถานีเกาะเมฆาทัศนา", "day 2"],
  [2057201, "Planarcadia", "Moment of Joy", "ปิติสุขชั่วขณะ", "night"],
  [2051301, "Planarcadia", "Pearluxe Tower", "เพิร์ลลักซ์ทาวเวอร์", "day"],
  [2052101, "Planarcadia", "Seafeld TV Tower", "หอโทรทัศน์ห้วงสมุทร", "day 1"],
  [2052102, "Planarcadia", "Seafeld TV Tower", "หอโทรทัศน์ห้วงสมุทร", "day 2"],
  [2057101, "Planarcadia", "Starfroster", "เรือสตาร์ฟรอสเตอร์", "night 1"],
  [2057102, "Planarcadia", "Starfroster", "เรือสตาร์ฟรอสเตอร์", "night 2"],
  [2058101, "Astropolis", "ASC Center", "สถานกักกัน", "day"],
  [2056101, "Astropolis", "Life Sciences Institute", "สถาบันวิจัยชีวภาพ", "day"],
  [2055101, "Astropolis", "Lodestar Tower", "หอเข็มนาฬิกา", "day"],
  [1002, "Special", "Phainon's Ultimate arena", "Phainon's Ultimate arena", ""]
].map(([id, world, en, th, kind]) => ({ id, world, names: { en, th }, kind }));

export const sceneById = (id) => SCENES.find((scene) => scene.id === Number(id));

/** The name with what tells it apart from the others of the same map. */
export function sceneName(scene, language, t) {
  const words = scene.kind.split(' ').filter(Boolean)
    .map((word) => ({ boss: t('sceneBoss'), day: t('sceneDay'), night: t('sceneNight') })[word] || word);
  return [scene.names[language] || scene.names.en, words.join(' ')].filter(Boolean).join(' · ');
}

export function filterScenes(query = '', world = '') {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return SCENES.filter((scene) => {
    const text = [scene.id, scene.world, scene.names.en, scene.names.th, scene.kind].join(' ').toLowerCase();
    return (!world || scene.world === world) && words.every((word) => text.includes(word));
  });
}

/** Resolves with a scene ID, 0 for the map's own, or null when closed. */
export function pickScene({ currentId = 0, language, t }) {
  const worldName = (world) => (world === 'Special' ? t('sceneSpecial') : world);
  const tile = (id, title, detail, choose) => {
    const button = node('button', 'stage-picker-tile');
    if (id === Number(currentId)) button.setAttribute('aria-current', 'true');
    const copy = node('span', 'stage-picker-copy');
    copy.append(node('strong', '', title));
    if (detail) copy.append(node('span', '', detail));
    button.append(copy);
    button.addEventListener('click', () => choose(id));
    return button;
  };
  return openPicker({
    t, title: t('sceneTitle'), searchLabel: t('sceneSearch'), gridClass: 'stage-picker-grid',
    modes: [...new Set(SCENES.map(({ world }) => world))].map((world) => [world, worldName(world)]),
    fill(query, world, choose) {
      const found = filterScenes(query, world);
      const tiles = found.map((scene) => tile(scene.id, sceneName(scene, language, t), `${worldName(scene.world)} · ${scene.id}`, choose));
      if (!query.trim() && !world) tiles.unshift(tile(0, t('sceneDefault'), '', choose));
      if (!found.length) tiles.push(node('p', 'monster-picker-empty', t('sceneEmpty')));
      return { count: t('sceneCount', { count: found.length }), tiles };
    }
  });
}
