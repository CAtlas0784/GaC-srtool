// The way from a character card into the editor and back.
//
// Most characters: a turning ring opens around the card and takes the others
// away, while the portrait comes to the middle, turns into the full art and goes
// to its place in the editor.
//
// Characters of the Finality get the entrance the game gives them. Night opens
// around the card and the portrait becomes the art inside a clock. One hand
// erases the art against the clock, numeral by numeral; then the golden hand
// runs a full turn, clears the night off the editor, and strikes twelve.
//
// Firefly • Afterflare's goes on: twin bone hands close the clock into a 3D
// Finality hourglass, then a misty grove and flower of butterfly wings open
// around her before the editor appears. Trailblazer (Finality) shares the same
// hourglass transition into a volumetric dark-abyss vortex.
//
// Only transforms, opacity and clip paths change; every drawing is made once.
//
// Phones get a light clock. The full one holds a dozen large pictures at once and
// cuts them anew on every frame; a phone drops some of them, and that flickers.
// The light one has six, no larger than they are seen, and only moves and fades.

import { DIAL, ERASER, FRAME, GOLDEN, KEEPER, SHATTER, WINDOW } from './finality-clock.js?v=1';
import { BONE_HAND, GROVE, PETALS } from './afterflare-scene.js?v=2';
import {
  FINALITY_OUTER_CLOCK, MC_ABYSS_BACKDROP,
  createVfxSprites, buildHgSimulation, renderHourglass3D,
  buildMcSimulation, renderMcFrame, buildAfSimulation, renderAfFrame
} from './finality-vfx.js?v=1';

const RING_MS = 440;
const STAGE_MS = 700; // the ring, with the art shown large on the way
const FINALITY_MS = 1500;
const HG_BASE_MS = 1620;
const HG_OFFSET = 320;
const AFTERFLARE_MS = 3520;
const FINALITY_MC_MS = 3370;
const CLOSE_MS = 340;
const EASE = 'cubic-bezier(0.45, 0, 0.15, 1)';
const STEPS = 48; // keyframes of a sweep; the hand and its cut share them
const CORNERS = 16; // points along the rim of a cut
const DRAWN = 1000; // the size round pictures are drawn at

/** Whether to play the light clock: a touch screen, or a page as narrow as one. */
export const isLight = (coarse, width) => coarse || width < 700;

/** Radius of the circle around (x, y) that covers a box from its top left. */
export const coverRadius = (x, y, width, height) =>
  Math.hypot(Math.max(x, width - x), Math.max(y, height - y));

/** The transform that puts box `to` where box `from` is, scaled about its centre. */
export function boxTransform(from, to) {
  const x = from.left + from.width / 2 - (to.left + to.width / 2);
  const y = from.top + from.height / 2 - (to.top + to.height / 2);
  return `translate(${x}px, ${y}px) scale(${from.width / to.width})`;
}

/** A slice of a circle between two turns (0 to 1), counted against the clock. */
export function slice(x, y, radius, from, to) {
  // The rim is made of straight pieces: push it out so none cuts a corner.
  const rim = radius / Math.cos(Math.PI / CORNERS);
  const points = Array.from({ length: CORNERS + 1 }, (_, index) => {
    const angle = -2 * Math.PI * (from + (to - from) * (index / CORNERS));
    return `${(x + rim * Math.sin(angle)).toFixed(1)}px ${(y - rim * Math.cos(angle)).toFixed(1)}px`;
  });
  return `polygon(${x}px ${y}px, ${points.join(', ')})`;
}

/** How far round the golden hand is: a rush, held back halfway, then into twelve. */
export const handTurn = t => 0.5 * t + 0.5 * (4 * (t - 0.5) ** 3 + 0.5);

/** The erasing hand: it drops to nine, catches there, and goes on to six. */
export function eraseTurn(t) {
  const ease = u => 1 - (1 - u) ** 3;
  return t < 0.5 ? 0.27 * ease(t / 0.5) : 0.27 + 0.23 * ((t - 0.5) / 0.5) ** 2;
}

const each = draw => Array.from({ length: STEPS + 1 }, (_, index) => ({ offset: index / STEPS, ...draw(index / STEPS) }));

function part(name, markup = '') {
  const node = document.createElement('div');
  node.className = `card-wipe-${name}`;
  node.innerHTML = markup;
  return node;
}

function picture(source, from) {
  const image = from ? from.cloneNode() : new Image();
  image.removeAttribute('onerror');
  image.style.cssText = '';
  if (source) image.src = source;
  // Drawn in the first frame, not a moment later.
  image.decoding = 'sync';
  return image;
}

const onScreen = box => box.width > 0 && box.bottom > 0 && box.right > 0
  && box.top < window.innerHeight && box.left < window.innerWidth;

// The part of a node's height that shows above the editor's action bar.
const ACTION_BAR = 72;
function seenShare(node, area) {
  const box = node?.getBoundingClientRect();
  if (!box || !onScreen(box)) return 0;
  return Math.max(0, Math.min(box.bottom, area.bottom - ACTION_BAR) - Math.max(box.top, area.top)) / box.height;
}

// --- The ring -------------------------------------------------------------

function ring({ card, page, art, icon, full, start, area, layer, closing }) {
  const x = start.left + start.width / 2 - area.left;
  const y = start.top + start.height / 2 - area.top;
  const small = start.width / 2;
  const large = coverRadius(x, y, area.width, area.height);
  const timing = { duration: closing ? CLOSE_MS : RING_MS, easing: EASE, fill: 'both', direction: closing ? 'reverse' : 'normal' };
  const edge = part('ring');
  layer.append(edge);
  const at = (turn, radius) => ({ transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${radius * 2 / DRAWN})` });
  const animations = [
    page.animate([{ clipPath: `circle(${small}px at ${x}px ${y}px)` }, { clipPath: `circle(${large}px at ${x}px ${y}px)` }], timing),
    edge.animate([at(0, small), at(140, large)], timing)
  ];

  const landsOnArt = seenShare(art, area) > 0.7;
  const target = landsOnArt ? art : seenShare(icon, area) > 0 ? icon : null;
  if (!target) return { animations };
  const end = target.getBoundingClientRect();
  const ready = full.complete && full.naturalWidth > 0;
  const side = Math.min(area.height * 0.82, area.width * (area.width < 700 ? 1 : 0.6));
  const middle = { left: area.left + (area.width - side) / 2, top: area.top + (area.height - side) / 2, width: side, height: side };
  const show = !landsOnArt && ready && !closing;
  const box = show ? middle : end;
  const flight = part('art');
  Object.assign(flight.style, { left: `${box.left - area.left}px`, top: `${box.top - area.top}px`, width: `${box.width}px`, height: `${box.height}px` });
  const portrait = picture('', card);
  flight.append(portrait, full);
  layer.append(flight);

  if (show) {
    const long = { duration: STAGE_MS, fill: 'both' };
    animations.push(
      // The editor's contents wait until the art moves out of their way.
      page.firstElementChild.animate([{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1, offset: 0.88 }, { opacity: 1 }], long),
      flight.animate([
        { transform: boxTransform(start, box), easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
        { transform: 'none', offset: 0.5 },
        { transform: 'scale(1.02)', offset: 0.64, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
        { transform: boxTransform(end, box) }
      ], long),
      portrait.animate([{ opacity: 1 }, { opacity: 0, offset: 0.28 }, { opacity: 0, offset: 0.76 }, { opacity: 1, offset: 0.92 }, { opacity: 1 }], long),
      full.animate([{ opacity: 0 }, { opacity: 1, offset: 0.28 }, { opacity: 1, offset: 0.76 }, { opacity: 0, offset: 0.95 }, { opacity: 0 }], long)
    );
    return { animations, target, length: STAGE_MS };
  }
  const swap = landsOnArt && ready ? 1 : 0;
  animations.push(
    flight.animate([{ transform: boxTransform(start, box) }, { transform: 'none' }], timing),
    portrait.animate([{ opacity: 1 }, { opacity: 1 - swap, offset: 0.6 }, { opacity: 1 - swap }], timing),
    full.animate([{ opacity: 0 }, { opacity: swap, offset: 0.6 }, { opacity: swap }], timing)
  );
  return { animations, target };
}

// --- The Finality ---------------------------------------------------------

// The golden hand with its fan of light and embers, sweeping the whole area.
function goldenHand({ layer, before, x, y, reach, timing, closing, light }) {
  const [fan, sparks, hand] = [part('fan'), part('sparks'), part('hand', GOLDEN)];
  Object.assign(hand.style, { width: `${reach * 0.24}px`, height: `${reach * 1.02}px`, left: `${x - reach * 0.12}px`, top: `${y - reach * 1.02}px` });
  for (const node of light ? [hand] : [fan, sparks, hand]) layer.insertBefore(node, before);
  // The light always trails: when the hand winds back, on its other side.
  const mirrored = closing ? ' scaleX(-1)' : '';
  const spin = late => each(t => ({ transform: `translate(${x}px, ${y}px) scale(${reach * 2 / DRAWN}) rotate(${-360 * handTurn(Math.max(0, t - late))}deg)${mirrored}` }));
  const shine = (held, delay = 0) => [{ opacity: 0 }, { opacity: 1, offset: 0.08 + delay }, { opacity: 1, offset: held }, { opacity: 0 }];
  const swing = [
    hand.animate(each(t => ({ transform: `rotate(${-360 * handTurn(t)}deg)` })), timing),
    hand.animate(shine(0.985), timing)
  ];
  return light ? swing : [
    ...swing,
    fan.animate(spin(0), timing),
    sparks.animate(spin(0.05), timing),
    fan.animate(shine(0.86), timing),
    sparks.animate(shine(0.9, 0.05), timing)
  ];
}

// Shared Hourglass transition: open bone hands close onto the shrunken clock,
// snap into the 3D Finality Hourglass, then ignite into the Twelve Strike wave.
function hourglassTransition({ layer, before, x, y, reach, area, tone = 'mc' }) {
  const span = (begin, finish, easing = 'linear') => ({ delay: begin, duration: finish - begin, easing, fill: 'both' });
  const at = (px, py, scale, turn = 0, squash = 1) => `translate(${px}px, ${py}px) rotate(${turn}deg) scale(${scale}, ${scale * squash})`;
  const soft = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
  const animations = [];

  [[-1, 1, 0], [1, -1, 180]].forEach(([sideX, sideY, turn], index) => {
    const hand = part('bone', BONE_HAND);
    layer.insertBefore(hand, before);
    const place = (far, bend) => at(x + sideX * reach * far * 0.82, y + sideY * reach * far * 0.52, reach / 880, turn + bend);
    animations.push(hand.animate([
      { opacity: 0, transform: place(1.25, -24), easing: soft },
      { opacity: 1, transform: place(0.62, 0), offset: 0.45, easing: 'ease-in-out' },
      { opacity: 1, transform: place(0.22, 18), offset: 0.82, easing: 'cubic-bezier(0.55, 0, 0.85, 0.35)' },
      { opacity: 0, transform: place(0.12, 24) }
    ], span(310 + index * 20, 730 + index * 18)));
  });

  const ringScale = Math.min(area.width, area.height) / 1180;
  const outerRing = part('hg-ring', FINALITY_OUTER_CLOCK);
  layer.append(outerRing);
  animations.push(outerRing.animate([
    { opacity: 0, transform: at(x, y, ringScale * 1.58, -14), easing: 'cubic-bezier(0.2, 0.85, 0.3, 1)' },
    { opacity: 0.96, transform: at(x, y, ringScale * 1.0, 0), offset: 0.24 },
    { opacity: 1, transform: at(x, y, ringScale * 1.06, 16), offset: 0.8, easing: 'ease-in' },
    { opacity: 0, transform: at(x, y, ringScale * 1.48, 28) }
  ], span(780, 1760)));

  const staticHand = part('hand is-static', GOLDEN);
  Object.assign(staticHand.style, { width: `${reach * 0.24}px`, height: `${reach * 1.02}px`, left: `${x - reach * 0.12}px`, top: `${y - reach * 1.02}px` });
  layer.append(staticHand);
  animations.push(staticHand.animate([
    { opacity: 0, transform: 'rotate(0deg)' },
    { opacity: 0.92, transform: 'rotate(0deg)', offset: 0.18 },
    { opacity: 0.96, transform: 'rotate(0deg)', offset: 0.86 },
    { opacity: 0, transform: 'rotate(0deg)' }
  ], span(840, 1660)));

  const hgSparks = part('hg-sparks');
  layer.append(hgSparks);
  animations.push(hgSparks.animate([
    { opacity: 0, transform: at(x, y, 0.55, 0) },
    { opacity: 0.9, transform: at(x, y, 1.12, -120), offset: 0.55 },
    { opacity: 1, transform: at(x, y, 1.24, -175), offset: 0.82 },
    { opacity: 0, transform: at(x, y, 1.75, -220) }
  ], span(940, 1640)));

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(area.width));
  const H = Math.max(1, Math.round(area.height));
  const hgCanvas = document.createElement('canvas');
  hgCanvas.className = 'card-wipe-hg-canvas';
  hgCanvas.width = Math.round(W * dpr);
  hgCanvas.height = Math.round(H * dpr);
  const hgCtx = hgCanvas.getContext('2d');
  hgCtx.scale(dpr, dpr);
  layer.append(hgCanvas);

  const sprites = createVfxSprites();
  const hgSim = buildHgSimulation(6370);
  let rafId = 0;
  let stopped = false;
  const startTime = performance.now();
  const tick = (now) => {
    if (stopped) return;
    const tMs = now - startTime;
    renderHourglass3D(hgCtx, W, H, tMs, hgSim, sprites);
    if (tMs < 1860) rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
  const cleanup = () => {
    stopped = true;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const wave = part('wave');
  const streak = part('streak');
  layer.append(wave, streak);
  animations.push(
    wave.animate([
      { opacity: 0, transform: at(x, y, 0.1, -16, 0.42) },
      { opacity: 1, transform: at(x, y, reach * 0.72 / DRAWN, -15, 0.46), offset: 0.25 },
      { opacity: 0, transform: at(x, y, reach * 3.4 / DRAWN, -12, 0.62) }
    ], span(1510, 2020, 'cubic-bezier(0.2, 0.6, 0.4, 1)')),
    streak.animate([
      { opacity: 0, transform: at(x, y, reach * 0.4 / DRAWN) },
      { opacity: 1, transform: at(x, y, reach * 2.25 / DRAWN), offset: 0.3 },
      { opacity: 0, transform: at(x, y, reach * 3.05 / DRAWN, 0, 0.3) }
    ], span(1510, 1980))
  );

  const wash = part(`hg-wash is-${tone}`);
  layer.append(wash);
  animations.push(wash.animate([
    { opacity: 0, transform: 'scale(0.35)' },
    { opacity: 0.92, transform: 'scale(1.18)', offset: 0.26, easing: 'ease-out' },
    { opacity: 0.42, transform: 'scale(1.45)', offset: 0.58 },
    { opacity: 0, transform: 'scale(1.85)' }
  ], span(1490, 1980)));

  return { animations, cleanup };
}

function finality({ card, page, icon, full, start, area, layer, isAfterflare, isFinalityMc, light }) {
  const x = area.width / 2;
  const y = area.height / 2;
  const reach = coverRadius(x, y, area.width, area.height);
  const from = { x: start.left + start.width / 2 - area.left, y: start.top + start.height / 2 - area.top };
  const open = coverRadius(from.x, from.y, area.width, area.height);
  const big = Math.min(area.height * 1.04, area.width * 1.2) / DRAWN;
  // The part of DRAWN the pictures really take: on a phone, what is seen of them.
  const drawn = light ? Math.min(1, big) : 1;
  layer.style.setProperty('--drawn', drawn);
  layer.classList.toggle('is-light', light);
  const target = seenShare(icon, area) > 0 ? icon : null;
  const end = target?.getBoundingClientRect();
  const home = end
    ? { x: end.left + end.width / 2 - area.left, y: end.top + end.height / 2 - area.top, scale: end.width / (WINDOW * 2) }
    : { x, y, scale: big };

  const hasHourglass = (isAfterflare || isFinalityMc) && !light;
  const baseMs = hasHourglass ? HG_BASE_MS : FINALITY_MS;
  // Moments, as parts of the whole.
  const T = hasHourglass
    ? { night: 0.18, erase: 0.17, golden: 0.53, strike: 0.96 }
    : { night: 0.2, erase: 0.19, golden: 0.47, strike: 0.84 };
  const hasExtended = isAfterflare || isFinalityMc;
  const whole = { duration: baseMs, fill: 'both' };
  const during = (begin, finish) => ({ delay: baseMs * begin, duration: baseMs * (finish - begin), fill: 'both' });
  const golden = during(T.golden, T.strike);

  const night = part('night');
  const sky = part('sky');
  // The picture is a layer of its own inside the cut, so a new cut does not redraw it.
  sky.append(part('stars'));
  night.append(sky);
  const vortex = part('vortex');
  const [smoke, frame, view, dial, eraser, keeper, shatter, glow] = [part('smoke'), part('round', FRAME), part('view'), part('round', DIAL),
    part('round is-eraser', ERASER), part('round is-keeper', KEEPER), part('round', SHATTER), part('glow')];
  const portrait = picture('', card);
  view.append(portrait, full);
  view.style.setProperty('--size', `${WINDOW * 2 * drawn}px`);
  if (light) layer.append(night, glow, frame, view, dial, eraser, keeper);
  else layer.append(night, vortex, shatter, smoke, glow, frame, view, dial, eraser, keeper);

  const at = (px, py, scale, turn = 0) => `translate(${px}px, ${py}px) scale(${scale / drawn}) rotate(${turn}deg)`;
  // The clock grows out of the card, stands, and draws back from the golden hand.
  const small = start.width / (WINDOW * 2);
  const stand = (turn = 0) => hasHourglass ? [
    { transform: at(from.x, from.y, small, turn), easing: 'cubic-bezier(0.16, 0.8, 0.24, 1)' },
    { transform: at(x, y, big), offset: 0.22 },
    { transform: at(x, y, big * 1.02), offset: 0.36, easing: 'cubic-bezier(0.55, 0, 0.85, 0.35)' },
    { transform: at(x, y, big * 0.18), offset: 0.44 },
    { transform: at(x, y, big * 0.14), offset: 0.50 }
  ] : [
    { transform: at(from.x, from.y, small, turn), easing: 'cubic-bezier(0.16, 0.8, 0.24, 1)' },
    { transform: at(x, y, big), offset: 0.24 },
    { transform: at(x, y, big * 1.05), offset: T.golden - 0.03, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' },
    { transform: at(x, y, big * 0.62), offset: T.golden + 0.12 },
    { transform: at(x, y, big * 0.58), offset: T.strike }
  ];
  const burst = { transform: at(x, y, big * 1.05) };
  const clock = (turn, first = 1) => hasHourglass
    ? [...stand(turn).map((frameAt, index) => ({ ...frameAt, opacity: index === 0 ? first : index >= 3 ? 0 : 1 })), { transform: at(x, y, big * 0.18), opacity: 0 }]
    : [...stand(turn).map((frameAt, index) => ({ ...frameAt, opacity: index ? 1 : first })), { ...burst, opacity: 0, offset: T.strike + 0.09 }, { ...burst, opacity: 0 }];

  // On top of the clock's own movement, each hand turns.
  const turning = (node, draw, timing) => node.firstElementChild.animate(each(draw), timing);
  const erase = during(T.erase, T.golden);
  const cut = turn => slice(DRAWN / 2, DRAWN / 2, WINDOW + 4, 0, turn);

  // Night comes, the numerals appear and night leaves: by fading on a phone, and
  // otherwise by a cut that follows the ring and the hands.
  const changes = light ? [
    page.animate([{ opacity: 0 }, { opacity: 0 }], { ...during(0, T.night), fill: 'backwards' }),
    night.animate([{ opacity: 0 }, { opacity: 1 }], during(0, T.night - 0.04)),
    sky.animate([{ opacity: 1 }, { opacity: 0 }], { ...golden, fill: 'forwards' }),
    dial.firstElementChild.animate([{ opacity: 0 }, { opacity: 1 }], erase)
  ] : [
    page.animate([{ clipPath: `circle(${start.width / 2}px at ${from.x}px ${from.y}px)` }, { clipPath: `circle(${open}px at ${from.x}px ${from.y}px)` }], { ...during(0, T.night), easing: EASE, fill: 'backwards' }),
    night.animate([{ clipPath: `circle(${start.width / 2}px at ${from.x}px ${from.y}px)` }, { clipPath: `circle(${open}px at ${from.x}px ${from.y}px)` }], { ...during(0, T.night), easing: EASE }),
    vortex.animate([
      { opacity: 1, transform: at(from.x, from.y, start.width / DRAWN) },
      { opacity: 1, transform: at(from.x, from.y, open * 2 / DRAWN, -150), offset: 0.92 },
      { opacity: 0, transform: at(from.x, from.y, open * 2.2 / DRAWN, -165) }
    ], { ...during(0, T.night + 0.02), easing: EASE }),
    // The golden hand takes the night off the editor; with the hourglass it fades smoothly into the mist.
    hasHourglass
      ? sky.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 1540, duration: 320, easing: 'ease-in-out', fill: 'forwards' })
      : sky.animate(each(t => ({ clipPath: slice(x, y, reach, handTurn(t), 1) })), { ...golden, fill: 'forwards' }),
    smoke.animate(clock(40, 0), whole),
    // Slow and even: bright patches racing round the clock looked like flicker.
    turning(smoke.appendChild(part('fumes')).parentNode, t => ({ transform: `rotate(${-50 * t}deg)` }), whole),
    dial.firstElementChild.animate(each(t => ({ clipPath: cut(eraseTurn(t)) })), erase),
    shatter.animate([
      { opacity: 0, transform: at(x, y, reach * 0.9 / DRAWN, 20) },
      { opacity: 1, transform: at(x, y, reach * 1.7 / DRAWN, 4), offset: 0.3 },
      { opacity: 1, transform: at(x, y, reach * 2 / DRAWN, -4), offset: 0.75 },
      { opacity: 0, transform: at(x, y, reach * 2.5 / DRAWN, -10) }
    ], hasHourglass ? { delay: 860, duration: 760, easing: 'ease-out', fill: 'both' } : { ...golden, easing: 'ease-out' })
  ];
  const animations = [
    ...changes,
    frame.animate(clock(70, 0), whole),
    dial.animate(clock(0), whole),
    eraser.animate(clock(0, 0), whole),
    turning(eraser, t => ({ transform: `rotate(${-360 * eraseTurn(t)}deg)` }), erase),
    keeper.animate(clock(0, 0), whole),
    // The round picture goes on to become the round icon.
    view.animate(hasExtended ? clock(0) : [...stand(), { transform: at(x, y, big * 0.66), offset: T.strike + 0.03, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }, { transform: at(home.x, home.y, home.scale) }], whole),
    portrait.animate([{ opacity: 1 }, { opacity: 1, offset: 0.05 }, { opacity: 0, offset: 0.17 }, { opacity: 0, offset: 0.9 }, { opacity: 1, offset: 0.98 }, { opacity: 1 }], whole),
    full.animate([{ opacity: 0 }, { opacity: 0, offset: 0.03 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.9 }, { opacity: 0, offset: 0.99 }, { opacity: 0 }], whole),
    // The burst stays around the clock: a flash over the whole page would hurt.
    glow.animate([
      { opacity: 0, transform: at(x, y, big * 0.6) },
      { opacity: 0, transform: at(x, y, big * 0.7), offset: T.golden },
      { opacity: 0.6, transform: at(x, y, big * 0.85), offset: T.strike - 0.02 },
      { opacity: 1, transform: at(x, y, big * 1.1), offset: Math.min(0.97, T.strike + 0.02), easing: 'ease-out' },
      { opacity: 0, transform: at(x, y, big * 1.7), offset: 0.99 },
      { opacity: 0, transform: at(x, y, big * 1.7) }
    ], whole),
    ...goldenHand({ layer, before: light ? frame : smoke, x, y, reach, timing: golden, light })
  ];

  let hgCleanup = null;
  if (hasHourglass) {
    const hgRes = hourglassTransition({ layer, before: smoke, x, y, reach, area, tone: isAfterflare ? 'af' : 'mc' });
    animations.push(...hgRes.animations);
    hgCleanup = hgRes.cleanup;
  }
  const chainCleanup = other => () => { hgCleanup?.(); other?.(); };

  if (isAfterflare) {
    const res = afterflare({ card, full, night, layer, x, y, home, area, T, baseMs });
    animations.push(...res.animations);
    return { animations, target, length: AFTERFLARE_MS, cleanup: chainCleanup(res.cleanup) };
  }
  if (isFinalityMc) {
    const res = finalityMc({ card, full, night, layer, x, y, home, area, T, baseMs });
    animations.push(...res.animations);
    return { animations, target, length: FINALITY_MC_MS, cleanup: chainCleanup(res.cleanup) };
  }
  return { animations, target, length: baseMs, cleanup: chainCleanup(null) };
}

// Firefly • Afterflare scene after the hourglass: dual-layer volumetric canvas + flower petals.
function afterflare({ card, full, night, layer, x, y, home, area, T, baseMs }) {
  const span = (begin, finish, easing = 'linear') => ({ delay: begin, duration: finish - begin, easing, fill: 'both' });
  const golden = baseMs * T.golden;
  const leave = 2680 + HG_OFFSET;
  const soft = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
  const animations = [];

  const grove = part('grove is-v2', GROVE);
  night.prepend(grove);
  animations.push(
    grove.animate([{ transform: 'scale(1.14)' }, { transform: 'scale(1)' }], span(golden, leave + 340, 'ease-out')),
    night.animate([{ opacity: 1 }, { opacity: 0 }], { ...span(leave, leave + 380, 'ease-in'), fill: 'forwards' })
  );

  const scene = part('scene');
  layer.append(scene);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(area.width));
  const H = Math.max(1, Math.round(area.height));
  const makeLayerCanvas = () => {
    const c = document.createElement('canvas');
    c.className = 'card-wipe-mc-canvas';
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    return { c, ctx };
  };
  const back = makeLayerCanvas();
  const front = makeLayerCanvas();

  const size = Math.min(area.height * 0.78, area.width * 0.74);
  const petalSize = Math.min(area.height * 0.62, area.width * 0.62);
  const root = y + petalSize * 0.36;
  const bloom = 1230 + HG_OFFSET;
  const petalsBack = part('af-petals');
  const petalsFront = part('af-petals');
  PETALS.forEach(([angle, length, width, markup], index) => {
    const leaf = part('petal', markup);
    Object.assign(leaf.style, { width: `${petalSize * 0.5}px`, height: `${petalSize}px`, left: `${x - petalSize * 0.25}px`, top: `${root - petalSize}px` });
    (index < 5 ? petalsBack : petalsFront).append(leaf);
    const bend = (turn, wide, tall) => `rotate(${turn}deg) scale(${width * wide}, ${length * tall})`;
    animations.push(leaf.animate([
      { opacity: 0, transform: bend(angle * 0.12, 0.12, 0.25), easing: 'cubic-bezier(0.18, 1.25, 0.4, 1)' },
      { opacity: 1, transform: bend(angle, 1, 1.02), offset: 0.42, easing: 'ease-in-out' },
      { opacity: 1, transform: bend(angle * 1.05, 1.03, 1.06), offset: 0.84, easing: 'ease-in' },
      { opacity: 0, transform: bend(angle * 1.22, 1.1, 1.3) }
    ], span(bloom + index * 32, leave + 220)));
  });

  const heroine = part('heroine card-wipe-af-heroine');
  const side = size * 1.08;
  const middle = { x, y: y - size * 0.02 };
  Object.assign(heroine.style, { width: `${side}px`, height: `${side}px`, left: `${middle.x - side / 2}px`, top: `${middle.y - side / 2}px` });
  const art = picture(full.src);
  const portrait = picture('', card);
  heroine.append(art, portrait);

  scene.append(back.c, petalsBack, heroine, petalsFront, front.c);

  const goHome = `translate(${home.x - middle.x}px, ${home.y - middle.y}px) scale(${home.scale * WINDOW * 2 / side})`;
  const ready = full.complete && full.naturalWidth > 0 ? 1 : 0;
  animations.push(
    heroine.animate([
      { opacity: 0, transform: 'translateY(4%) scale(0.68)', easing: soft },
      { opacity: 1, transform: 'none', offset: 0.22 },
      { opacity: 1, transform: 'translateY(-1.5%) scale(1.06)', offset: 0.54, easing: 'ease-out' },
      { opacity: 1, transform: 'translateY(-2%) scale(1.04)', offset: 0.72, easing: 'cubic-bezier(0.5, 0, 0.15, 1)' },
      { opacity: 1, transform: goHome }
    ], span(1220 + HG_OFFSET, AFTERFLARE_MS)),
    art.animate([{ opacity: ready }, { opacity: ready, offset: 0.42 }, { opacity: 0, offset: 0.9 }, { opacity: 0 }], span(leave, AFTERFLARE_MS)),
    portrait.animate([{ opacity: 1 - ready }, { opacity: 1 - ready, offset: 0.42 }, { opacity: 1, offset: 0.9 }, { opacity: 1 }], span(leave, AFTERFLARE_MS))
  );

  const sprites = createVfxSprites();
  const sim = buildAfSimulation(1601);

  let rafId = 0;
  let stopped = false;
  const startTime = performance.now();
  const tick = (now) => {
    if (stopped) return;
    const tMs = now - startTime;
    renderAfFrame(back.ctx, front.ctx, W, H, tMs - HG_OFFSET, sim, sprites);
    if (tMs < AFTERFLARE_MS) rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  const cleanup = () => {
    stopped = true;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  };
  return { animations, cleanup };
}

// Trailblazer (Path of Finality) scene after the hourglass.
function finalityMc({ card, full, night, layer, x, y, home, area, T, baseMs }) {
  const span = (begin, finish, easing = 'linear') => ({ delay: begin, duration: finish - begin, easing, fill: 'both' });
  const golden = baseMs * T.golden;
  const leave = 2480 + HG_OFFSET;
  const soft = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
  const animations = [];

  const abyss = part('mc-void', MC_ABYSS_BACKDROP);
  night.prepend(abyss);
  animations.push(
    abyss.animate([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], span(golden, leave + 340, 'ease-out')),
    night.animate([{ opacity: 1 }, { opacity: 0 }], { ...span(leave, leave + 380, 'ease-in'), fill: 'forwards' })
  );

  const scene = part('mc-scene');
  layer.append(scene);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(area.width));
  const H = Math.max(1, Math.round(area.height));
  const makeLayerCanvas = () => {
    const c = document.createElement('canvas');
    c.className = 'card-wipe-mc-canvas';
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    return { c, ctx };
  };
  const back = makeLayerCanvas();
  const front = makeLayerCanvas();

  const size = Math.min(area.height * 0.82, area.width * 0.78);
  const side = size * 1.08;
  const middle = { x, y: y - size * 0.01 };
  const heroine = part('heroine card-wipe-mc-heroine');
  Object.assign(heroine.style, { width: `${side}px`, height: `${side}px`, left: `${middle.x - side / 2}px`, top: `${middle.y - side / 2}px` });
  const art = picture(full.src);
  const portrait = picture('', card);
  heroine.append(art, portrait);

  scene.append(back.c, heroine, front.c);

  const goHome = `translate(${home.x - middle.x}px, ${home.y - middle.y}px) scale(${home.scale * WINDOW * 2 / side})`;
  const ready = full.complete && full.naturalWidth > 0 ? 1 : 0;
  animations.push(
    heroine.animate([
      { opacity: 0, transform: 'translateY(4%) scale(0.68)', easing: soft },
      { opacity: 1, transform: 'none', offset: 0.2 },
      { opacity: 1, transform: 'translateY(-1%) scale(1.06)', offset: 0.48, easing: 'ease-out' },
      { opacity: 1, transform: 'translateY(-2%) scale(1.04)', offset: 0.68, easing: 'cubic-bezier(0.5, 0, 0.15, 1)' },
      { opacity: 1, transform: goHome }
    ], span(1220 + HG_OFFSET, FINALITY_MC_MS)),
    art.animate([{ opacity: ready }, { opacity: ready, offset: 0.42 }, { opacity: 0, offset: 0.9 }, { opacity: 0 }], span(leave, FINALITY_MC_MS)),
    portrait.animate([{ opacity: 1 - ready }, { opacity: 1 - ready, offset: 0.42 }, { opacity: 1, offset: 0.9 }, { opacity: 1 }], span(leave, FINALITY_MC_MS))
  );

  const sprites = createVfxSprites();
  const sim = buildMcSimulation(8011);

  let rafId = 0;
  let stopped = false;
  const startTime = performance.now();
  const tick = (now) => {
    if (stopped) return;
    const tMs = now - startTime;
    renderMcFrame(back.ctx, front.ctx, W, H, tMs - HG_OFFSET, sim, sprites);
    if (tMs < FINALITY_MC_MS) rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  const cleanup = () => {
    stopped = true;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  };
  return { animations, cleanup };
}

// Closing a Finality character: the golden hand winds back and lays the list
// over the editor again.
function finalityBack({ card, page, icon, start, area, layer }) {
  const x = area.width / 2;
  const y = area.height / 2;
  const reach = coverRadius(x, y, area.width, area.height);
  const timing = { duration: CLOSE_MS + 60, fill: 'both', direction: 'reverse' };
  const target = seenShare(icon, area) > 0 ? icon : null;
  const flight = part('art');
  layer.append(flight);
  const animations = [
    page.animate(each(t => ({ clipPath: slice(x, y, reach, 0, handTurn(t)) })), timing),
    ...goldenHand({ layer, before: flight, x, y, reach, timing, closing: true })
  ];
  if (target) {
    const end = target.getBoundingClientRect();
    Object.assign(flight.style, { left: `${end.left - area.left}px`, top: `${end.top - area.top}px`, width: `${end.width}px`, height: `${end.height}px` });
    flight.append(picture('', card));
    animations.push(flight.animate([{ transform: boxTransform(start, end) }, { transform: 'none' }], { ...timing, easing: EASE }));
  }
  return { animations, target, length: CLOSE_MS + 60 };
}

// --- Both -----------------------------------------------------------------

let running = null;

/**
 * Plays the change between `card` (the portrait in the list) and `page` (the
 * editor, already laid out). `art` and `icon` are the pictures in the editor the
 * portrait can land on, `artSrc` the full picture. Resolves when it is over; at
 * once when there is nothing to show. A click ends it early.
 */
export async function playCardWipe({ card, page, art, icon, artSrc, isFinality = false, isAfterflare = false, isFinalityMc = false, closing = false }) {
  running?.();
  if (!card || !onScreen(card.getBoundingClientRect())) return;
  const full = picture(artSrc);
  const layer = part('layer');
  layer.setAttribute('aria-hidden', 'true');
  const start = card.getBoundingClientRect();
  const area = page.getBoundingClientRect();
  Object.assign(layer.style, { left: `${area.left}px`, top: `${area.top}px`, width: `${area.width}px`, height: `${area.height}px` });
  const light = isLight(matchMedia('(pointer: coarse)').matches, area.width);
  // The way back cuts the whole page 48 times, so a phone closes with the ring;
  // the extended hourglass scenes are only for screens that can hold them.
  const play = !isFinality || (light && closing) ? ring : closing ? finalityBack : finality;
  const { animations, target, length = closing ? CLOSE_MS : RING_MS, cleanup } = play({
    card, page, art, icon, full, start, area, layer,
    isAfterflare: isAfterflare && !light,
    isFinalityMc: isFinalityMc && !light,
    closing, light
  });
  if (target) target.style.visibility = 'hidden';
  card.style.visibility = 'hidden';
  document.body.append(layer);

  let end;
  const cut = new Promise(resolve => { end = resolve; });
  const finish = () => {
    if (running !== finish) return;
    running = null;
    cleanup?.();
    animations.forEach(animation => animation.cancel());
    if (target) target.style.visibility = '';
    card.style.visibility = '';
    layer.remove();
    end();
  };
  running = finish;
  layer.addEventListener('pointerdown', finish, { once: true });
  // A tab that is not being drawn never finishes an animation; do not wait on it.
  await Promise.race([cut, Promise.allSettled(animations.map(animation => animation.finished)), new Promise(resolve => setTimeout(resolve, length + 200))]);
  finish();
}
