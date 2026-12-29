// The battle backgrounds of client 4.8.51: those with a file of their own
// (BattleAreaUnifiedConfig, one per look) and those that belong to a map
// (BattleArea, and three the helper numbered itself, absent from that table).
// The save and the battle have no field for a background and the game picks it by
// itself, so the choice travels as battle_config.battle_area_id for a helper
// beside the game to apply. A server alone does nothing with it.
import { node, openPicker } from './monster-picker.js?v=7';

// [ID, world, English name, Thai name, "boss" / "day" / "night" / "fog" / number]
const SCENES = [
  [1000001, "Astral Express", "Parlor Car", "ตู้ชมวิว", ""],
  [2000101, "Herta Space Station", "Base Zone", "Base Zone", "day"],
  [2000402, "Herta Space Station", "Seclusion Zone", "Seclusion Zone", "boss day"],
  [2000401, "Herta Space Station", "Seclusion Zone", "Seclusion Zone", "day"],
  [2000201, "Herta Space Station", "Storage Zone", "Storage Zone", "day"],
  [2000302, "Herta Space Station", "Supply Zone", "Supply Zone", "boss day"],
  [2000301, "Herta Space Station", "Supply Zone", "Supply Zone", "day"],
  [1010100199, "Jarilo-VI", "Administrative District", "Administrative District", "day"],
  [2011101, "Jarilo-VI", "Backwater Pass", "Backwater Pass", "day"],
  [2013201, "Jarilo-VI", "Corridor of Fading Echoes", "Corridor of Fading Echoes", "fog"],
  [2013401, "Jarilo-VI", "Everwinter Hill", "Everwinter Hill", "fog 1"],
  [2013400199, "Jarilo-VI", "Everwinter Hill", "Everwinter Hill", "fog 2"],
  [2012101, "Jarilo-VI", "Great Mine", "Great Mine", "night"],
  [2013601, "Jarilo-VI", "Old Weapon Testing Ground", "Old Weapon Testing Ground", "night 1"],
  [2013602, "Jarilo-VI", "Old Weapon Testing Ground", "Old Weapon Testing Ground", "night 2"],
  [2010101, "Jarilo-VI", "Outlying Snow Plains", "Outlying Snow Plains", "fog"],
  [2010000199, "Jarilo-VI", "Path Space", "ห้วงแห่ง Path", "fog"],
  [2012201, "Jarilo-VI", "Rivet Town", "Rivet Town", "night"],
  [2012301, "Jarilo-VI", "Robot Settlement", "Robot Settlement", "night 1"],
  [2012302, "Jarilo-VI", "Robot Settlement", "Robot Settlement", "night 2"],
  [2013101, "Jarilo-VI", "Silvermane Guard Restricted Zone", "Silvermane Guard Restricted Zone", "fog"],
  [2023101, "The Xianzhou Luofu", "Alchemy Commission", "Alchemy Commission", "day"],
  [2022202, "The Xianzhou Luofu", "Artisanship Commission", "Artisanship Commission", "boss night"],
  [2022201, "The Xianzhou Luofu", "Artisanship Commission", "Artisanship Commission", "night"],
  [2021101, "The Xianzhou Luofu", "Cloudford", "Cloudford", "day"],
  [2022101, "The Xianzhou Luofu", "Divination Commission", "Divination Commission", "night"],
  [1020204, "The Xianzhou Luofu", "Exalting Sanctum", "Exalting Sanctum", "night"],
  [2022301, "The Xianzhou Luofu", "Fyxestroll Garden", "Fyxestroll Garden", "night"],
  [2024301, "The Xianzhou Luofu", "Inner Beast's Battlefield", "สมรภูมิแห่งจิตอสูร", "day"],
  [2023201, "The Xianzhou Luofu", "Scalegorge Waterscape", "Scalegorge Waterscape", "day 1"],
  [2023202, "The Xianzhou Luofu", "Scalegorge Waterscape", "Scalegorge Waterscape", "day 2"],
  [2024201, "The Xianzhou Luofu", "Skysplitter", "เรือประชันคมดาบ", "day 1"],
  [2024202, "The Xianzhou Luofu", "Skysplitter", "เรือประชันคมดาบ", "day 2"],
  [2021201, "The Xianzhou Luofu", "Stargazer Navalia", "Stargazer Navalia", "day"],
  [2024101, "The Xianzhou Luofu", "The Shackling Prison", "Shackling Prison", "day"],
  [2031201, "Penacony", "A Child's Dream", "ห้วงฝันของหนูน้อย", "night"],
  [2032102, "Penacony", "Clock Studios Theme Park", "สวนสนุก Clock Studios", "boss night"],
  [2032101, "Penacony", "Clock Studios Theme Park", "สวนสนุก Clock Studios", "night"],
  [2032201, "Penacony", "Dewlight Pavilion", "คฤหาสน์หยาดน้ำค้าง", "night 1"],
  [2032202, "Penacony", "Dewlight Pavilion", "คฤหาสน์หยาดน้ำค้าง", "night 2"],
  [1030701, "Penacony", "Dream of Gnawing Oak", "ความฝันไม้โอ๊กที่ถูกกัดแทะ", "boss night"],
  [2031301, "Penacony", "Dream's Edge", "พรมแดนสร้างฝัน", "night"],
  [1030401, "Penacony", "Dreamflux Reef", "แนวฝันร่วงโรย", "night"],
  [1030101, "Penacony", "Golden Hour", "ช่วงเวลาประกายทอง", "night"],
  [2033201, "Penacony", "Penacony Grand Theater", "โรงละคร Penacony", "boss night"],
  [2033202, "Penacony", "Penacony Grand Theater", "โรงละคร Penacony", "night 1"],
  [2033203, "Penacony", "Penacony Grand Theater", "โรงละคร Penacony", "night 2"],
  [1030601, "Penacony", "Penacony Paperfold University College", "มหาวิทยาลัย Paperfold แห่ง Penacony", "night"],
  [1034101, "Penacony", "Penacony map 10341", "Penacony map 10341", "night"],
  [2033101, "Penacony", "SoulGlad™ Scorchsand Audition Venue", "สถานที่ออดิชันผืนทรายระอุ SoulGlad™", "night"],
  [2031102, "Penacony", "The Reverie (Dreamscape)", "โรงแรม Reverie - แดนฝัน", "boss night"],
  [2031101, "Penacony", "The Reverie (Dreamscape)", "โรงแรม Reverie - แดนฝัน", "night"],
  [2043202, "Amphoreus", "\"Cloudedge Bastion Ruins\" Eye of Twilight", "เนตรทิวาราตรี \"ซากปราการเมฆา\"", "boss night"],
  [2043201, "Amphoreus", "\"Cloudedge Bastion Ruins\" Eye of Twilight", "เนตรทิวาราตรี \"ซากปราการเมฆา\"", "day"],
  [2042303, "Amphoreus", "\"Dragonbone City\" Styxia", "Styxia \"เมืองกระดูกมังกร\"", "boss night"],
  [1040101, "Amphoreus", "\"Eternal Holy City\" Okhema", "Okhema \"เมืองศักดิ์สิทธิ์นิรันดร\"", "day 1"],
  [1040102, "Amphoreus", "\"Eternal Holy City\" Okhema", "Okhema \"เมืองศักดิ์สิทธิ์นิรันดร\"", "day 2"],
  [1040401, "Amphoreus", "\"Fallen Twilight City\" Okhema", "Okhema \"เมืองลาลับอัสดง\"", "day"],
  [2043101, "Amphoreus", "\"Fortress of Dome\" Eye of Twilight", "เนตรทิวาราตรี \"ปราการชั้นฟ้า\"", "boss day 1"],
  [2043102, "Amphoreus", "\"Fortress of Dome\" Eye of Twilight", "เนตรทิวาราตรี \"ปราการชั้นฟ้า\"", "boss day 2"],
  [2043103, "Amphoreus", "\"Fortress of Dome\" Eye of Twilight", "เนตรทิวาราตรี \"ปราการชั้นฟ้า\"", "night"],
  [2048104, "Amphoreus", "\"Memortis Shore\" Ruins of Time", "ซากสูญกาลเวลา \"ฟากฝั่งฝังความทรงจำ\"", "boss night 1"],
  [2048105, "Amphoreus", "\"Memortis Shore\" Ruins of Time", "ซากสูญกาลเวลา \"ฟากฝั่งฝังความทรงจำ\"", "boss night 2"],
  [2048101, "Amphoreus", "\"Memortis Shore\" Ruins of Time", "ซากสูญกาลเวลา \"ฟากฝั่งฝังความทรงจำ\"", "day"],
  [2048102, "Amphoreus", "\"Memortis Shore\" Ruins of Time", "ซากสูญกาลเวลา \"ฟากฝั่งฝังความทรงจำ\"", "night 1"],
  [2048103, "Amphoreus", "\"Memortis Shore\" Ruins of Time", "ซากสูญกาลเวลา \"ฟากฝั่งฝังความทรงจำ\"", "night 2"],
  [2042102, "Amphoreus", "\"Murmuring Woods\" Grove of Epiphany", "ลานพฤกษ์ปราชญา \"ป่าแห่งวจนะ\"", "boss night"],
  [2042101, "Amphoreus", "\"Murmuring Woods\" Grove of Epiphany", "ลานพฤกษ์ปราชญา \"ป่าแห่งวจนะ\"", "night"],
  [2046101, "Amphoreus", "\"Radiant Scarwood\" Grove of Epiphany", "ลานพฤกษ์ปราชญา \"รอยแสงแห่งพงไพร\"", "boss day"],
  [2041103, "Amphoreus", "\"Strife Ruins\" Castrum Kremnos", "เมืองปราการ Kremnos \"ซากปรักปฏิปักษ์\"", "boss night"],
  [2041102, "Amphoreus", "\"Strife Ruins\" Castrum Kremnos", "เมืองปราการ Kremnos \"ซากปรักปฏิปักษ์\"", "day"],
  [2041101, "Amphoreus", "\"Strife Ruins\" Castrum Kremnos", "เมืองปราการ Kremnos \"ซากปรักปฏิปักษ์\"", "night"],
  [2046201, "Amphoreus", "\"Universal Matrix\" Great Tomb of the Nameless Titan", "มหาสุสานไททันนิรนาม \"เมทริกซ์โลกหล้า\"", "boss day"],
  [2042401, "Amphoreus", "The Sea of Flowers in Memory", "ทุ่งดอกไม้ในความทรงจำ", "boss night"],
  [1040201, "Amphoreus", "Vortex of Genesis", "วังวนนิรมิต", "night"],
  [2054103, "Planarcadia", "Desolate Maw's Demonhold", "เมืองปีศาจงานดับสูญ", ""],
  [2054102, "Planarcadia", "Desolate Maw's Demonhold", "เมืองปีศาจงานดับสูญ", "boss night"],
  [2054101, "Planarcadia", "Desolate Maw's Demonhold", "เมืองปีศาจงานดับสูญ", "night"],
  [2050301, "Planarcadia", "Dovebrook District", "เขตธารพิราบ", "night"],
  [1050101, "Planarcadia", "Duomension City", "เมืองทวิมิติ", "day"],
  [2050101, "Planarcadia", "Graphia Academy", "โรงเรียน Graphia", "day"],
  [2053102, "Planarcadia", "Inkford Hermitage", "ธาราเร้นสู่ภาพ", "day"],
  [2053101, "Planarcadia", "Inkford Hermitage", "ธาราเร้นสู่ภาพ", "night"],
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
  [1060101, "Terra Innominata", "Jarilo System: Trailhead Harbor", "Jarilo System: Trailhead Harbor", "day"],
  [2060101, "Terra Innominata", "Hub Star Sector: Cosmic Terminal", "Hub Star Sector: Cosmic Terminal", "night"],
  [2060102, "Terra Innominata", "Hub Star Sector: Cosmic Terminal", "Hub Star Sector: Cosmic Terminal", "boss night"],
  [2060201, "Terra Innominata", "Interstellar Drift: Mingdi Fleet", "Interstellar Drift: Mingdi Fleet", "boss night"],
  [1002, "Special", "Phainon's Ultimate arena", "Phainon's Ultimate arena", ""]
].map(([id, world, en, th, kind]) => ({ id, world, names: { en, th }, kind }));

// The ones with a file of their own: all GaCy GO can set (its BattleScenes.json).
// It does so by itself, with battle_config.battle_scene_id.
const GAC_SCENES = new Set([
  1002, 1030701, 1040101, 1040102, 1040201, 1040401, 1050101, 2031301, 2033201, 2033202, 2033203, 2041101, 2041102, 2041103,
  2042101, 2042102, 2042303, 2042401, 2043101, 2043102, 2043103, 2043201, 2043202, 2046101, 2046201, 2048101, 2048102, 2048103,
  2048104, 2048105, 2050101, 2050301, 2051101, 2051102, 2051301, 2052101, 2052102, 2053101, 2053102, 2054101, 2054102, 2054103,
  2055101, 2056101, 2057101, 2057102, 2057201, 2058101
]);
export const isGacScene = (id) => GAC_SCENES.has(Number(id));

// Seen to change the background in the game, with the helper.
const TESTED = new Set([1002, 1040201]);
// The same, set by GaCy GO.
const GAC_TESTED = new Set([2048104, 2048105]);
// Whose story battle is fought there, with its monster and stage, which find the
// background too (StoryBosses.json of GaCy GO). Only fights known for certain.
const FIGHTS = { 2048103: { name: 'Khaslana', monsterId: 4034020, stageId: 204810706 } };

export const sceneById = (id) => SCENES.find((scene) => scene.id === Number(id));

/** The name with what tells it apart from the others of the same map. */
export function sceneName(scene, language, t) {
  const words = scene.kind.split(' ').filter(Boolean)
    .map((word) => ({ boss: t('sceneBoss'), day: t('sceneDay'), night: t('sceneNight'), fog: t('sceneFog') })[word] || word);
  const fight = FIGHTS[scene.id] ? t('sceneFight', { name: FIGHTS[scene.id].name }) : '';
  return [scene.names[language] || scene.names.en, words.join(' '), fight].filter(Boolean).join(' · ');
}

export function filterScenes(query = '', world = '') {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return SCENES.filter((scene) => {
    const text = [scene.id, scene.world, scene.names.en, scene.names.th, scene.kind, ...Object.values(FIGHTS[scene.id] || {})].join(' ').toLowerCase();
    return (!world || scene.world === world) && words.every((word) => text.includes(word));
  });
}

/** Resolves with a scene ID, 0 for the map's own, or null when closed. `gac` lists what GaCy GO can set. */
export function pickScene({ currentId = 0, language, t, gac = false }) {
  const offered = (list) => (gac ? list.filter(({ id }) => isGacScene(id)) : list);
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
    modes: [...new Set(offered(SCENES).map(({ world }) => world))].map((world) => [world, worldName(world)]),
    fill(query, world, choose) {
      const found = offered(filterScenes(query, world));
      const tiles = found.map((scene) => tile(scene.id, sceneName(scene, language, t), [worldName(scene.world), scene.id, (gac ? GAC_TESTED : TESTED).has(scene.id) ? '' : t('sceneUntested')].filter(Boolean).join(' · '), choose));
      if (!query.trim() && !world) tiles.unshift(tile(0, t('sceneDefault'), '', choose));
      if (!found.length) tiles.push(node('p', 'monster-picker-empty', t('sceneEmpty')));
      return { count: t('sceneCount', { count: found.length }), tiles };
    }
  });
}
