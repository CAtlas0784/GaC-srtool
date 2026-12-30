// Pictures the site keeps itself, in assets/images. A picture is named after
// the place it came from, so the address on the other server tells where our
// copy is. index.json lists what we have: anything newer still loads from the
// other server, without a failed request first.
// `npm run sync-images` downloads what is missing (scripts/sync-images.mjs).
import { assetVersion, loadGameData } from './game-data.js?v=1';

const RULES = [
  // StarRailRes, on either of its two hosts and at any revision.
  [/^https:\/\/(?:cdn\.jsdelivr\.net\/gh\/Mar-7th\/StarRailRes@|raw\.githubusercontent\.com\/Mar-7th\/StarRailRes\/)[^/]+\/((?:icon|image)\/[\w./-]+)\.png$/, 'starrail/$1'],
  // The same monster in several sizes; the small icon does for all of them.
  [/^https:\/\/(?:static\.nanoka\.cc\/assets\/hsr|cdn\.punklorde\.org\/asbres\/spriteoutput)\/(?:monsterfigure|monstermiddleicon|mostericon)\/(monster_\w+)\.webp$/i, 'monsters/$1'],
  // Both servers use the game's own names for skill icons.
  [/^https:\/\/cdn\.punklorde\.org\/asbres\/spriteoutput\/skillicons\/(?:\w+\/)*(\w+)\.webp$/, 'nanoka/skillicons/$1'],
  [/^https:\/\/cdn\.punklorde\.org\/asbres\/spriteoutput\/ui\/avatar\/icon\/(\w+)\.webp$/, 'starrail/icon/property/$1'],
  [/^https:\/\/cdn\.punklorde\.org\/asbres\/spriteoutput\/((?:itemicon|itemfigures|challengehoriz|recommendlabelicon)\/[\w/-]+)\.webp$/, 'punklorde/$1'],
  [/^https:\/\/static\.nanoka\.cc\/assets\/hsr\/([\w/-]+)\.webp$/, 'nanoka/$1'],
  [/^https:\/\/cdn\.gachabase\.net\/hsr\/assets\/(\w+)\.png$/, 'gachabase/$1']
];

/** 'nanoka/skillicons/skillicon_1001_bp' for a picture we can keep, or ''. */
export function imageKey(url) {
  for (const [pattern, name] of RULES) {
    const match = pattern.exec(url);
    if (match && !match[1].includes('..')) return name.replace('$1', match[1]).toLowerCase();
  }
  return '';
}

/** Reads index.json ({ folder: "name name ..." }) into a set of keys. */
export const readImageIndex = (index) => new Set(Object.entries(index || {})
  .flatMap(([folder, names]) => names.split(' ').map((name) => `${folder}/${name}`)));

const kept = readImageIndex(await loadGameData(`../images/index.json?v=${assetVersion('images/index.json')}`));

/** Our copy of a picture, or the same address when we have none. */
export function localImage(url) {
  const key = imageKey(url);
  return key && kept.has(key) ? `./assets/images/${key}.webp` : url;
}
