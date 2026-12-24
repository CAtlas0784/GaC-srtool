// The drawings for the Finality entrance (js/card-wipe.js). Everything is drawn
// about 0,0 in a 1000-unit square; angles are in degrees, clockwise from twelve.

const point = (radius, degrees) => {
  const angle = degrees * Math.PI / 180;
  return `${(radius * Math.sin(angle)).toFixed(1)} ${(-radius * Math.cos(angle)).toFixed(1)}`;
};
const arc = (radius, from, to) => `M${point(radius, from)}A${radius} ${radius} 0 ${to - from > 180 ? 1 : 0} 1 ${point(radius, to)}`;
const turned = (degrees, markup) => `<g transform="rotate(${degrees})">${markup}</g>`;
const times = (count, draw) => Array.from({ length: count }, (_, index) => draw(index)).join('');
const svg = (body, box = '-500 -500 1000 1000', extra = '') => `<svg viewBox="${box}" ${extra}>${body}</svg>`;

/** Radius of the opening in the frame, where the art is seen. */
export const WINDOW = 266;

// A finial with a collar, a neck and an onion tip.
const SPIRE = 'M-15-386L-10-420L-18-427L-10-436L-7-458C-15-468-5-484 0-499C5-484 15-468 7-458L10-436L18-427L10-420L15-386Z';
const SPIKE = 'M-13-420L0-470L13-420Z';

export const FRAME = svg(`
  <defs>
    <linearGradient id="fin-steel" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#4b4c5e"/><stop offset=".32" stop-color="#8d8fa2"/><stop offset=".5" stop-color="#fbfbff"/><stop offset=".62" stop-color="#7d7f93"/><stop offset="1" stop-color="#c9cbe0"/></linearGradient>
    <linearGradient id="fin-pale" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5f66a8"/><stop offset=".4" stop-color="#9aa2ea"/><stop offset=".72" stop-color="#f4f3ff"/><stop offset="1" stop-color="#bcb8ff"/></linearGradient>
  </defs>
  ${/* the outer rail and what stands on it */''}
  <path d="${arc(452, 3, 116)}" fill="none" stroke="#15122b" stroke-width="11"/>
  <path d="${arc(457, 3, 116)}" fill="none" stroke="#a9a4ff" stroke-width="2.5"/>
  ${[1, 2, 3].map(hour => turned(hour * 30, `<path d="${SPIRE}" fill="#14112a" stroke="#c6c2ff" stroke-width="3.5"/>`)).join('')}
  ${[6, 7, 8, 9].map(hour => turned(hour * 30, `<path d="${SPIRE}" fill="url(#fin-steel)" stroke="#3a3b52" stroke-width="2.5"/>`)).join('')}
  ${[118, 133, 148, 163].map(angle => turned(angle, `<path d="${SPIKE}" fill="#14112a" stroke="#8f8af0" stroke-width="2.5"/>`)).join('')}
  ${/* the dark band with its lit slots, and the steel arc that closes it */''}
  <circle r="402" fill="none" stroke="#0b0918" stroke-width="40"/>
  <path d="${arc(402, 6, 266)}" fill="none" stroke="#4a3fd0" stroke-width="19" stroke-dasharray="10 9"/>
  <path d="${arc(410, 6, 266)}" fill="none" stroke="#9c93ff" stroke-width="3" stroke-dasharray="10 9"/>
  ${[30, 60, 90, 120, 150, 180, 210, 240].map(angle => turned(angle, '<path d="M-16-383V-421H16V-383L8-392H-8Z" fill="#0b0918" stroke="#6f6aa8" stroke-width="2"/>')).join('')}
  <path d="${arc(402, 274, 356)}" fill="none" stroke="url(#fin-steel)" stroke-width="36"/>
  <circle r="423" fill="none" stroke="#b4b6cf" stroke-width="5"/>
  <circle r="381" fill="none" stroke="#565873" stroke-width="4"/>
  ${/* the pale ring */''}
  <circle r="352" fill="none" stroke="url(#fin-pale)" stroke-width="54"/>
  <circle r="366" fill="none" stroke="#7f86dc" stroke-width="3"/>
  <circle r="357" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5"/>
  <path d="${arc(379, 62, 183)}L${point(352, 183)}" fill="none" stroke="#fff" stroke-width="5"/>
  ${/* petals, and a cut stone at every hour */''}
  <circle r="312" fill="none" stroke="#5a62c4" stroke-width="30"/>
  ${times(24, index => turned(index * 15, `<path d="M${point(327, -7.5)}A40 40 0 0 0 ${point(327, 7.5)}L${point(303, 7.5)}C${point(318, 5)} ${point(318, -5)} ${point(303, -7.5)}Z" fill="#f3f2ff"/>`))}
  ${times(12, hour => turned(hour * 30 + 15, '<path d="M0-329L7-308L21-303L7-298L0-277L-7-298L-21-303L-7-308Z" fill="#1c1a33"/><path d="M0-329L0-303L-21-303L-7-308ZM0-277L0-303L21-303L7-298Z" fill="#5d5b7e"/>'))}
  <circle r="282" fill="none" stroke="#232a57" stroke-width="22"/>
  <circle r="282" fill="none" stroke="#6f78c9" stroke-opacity=".55" stroke-width="16" stroke-dasharray="2 5"/>
  <circle r="${WINDOW + 3}" fill="none" stroke="#c9ccea" stroke-width="7"/>
  ${/* folded brackets at twelve and nine, and the tall finial over twelve */''}
  ${turned(0, `<path d="${SPIRE}" fill="#1a1634" stroke="#e6e3ff" stroke-width="4"/>`)}
  ${[0, 270].map(angle => turned(angle, '<path d="M-30-392H30V-338L0-352L-30-338Z" fill="#b9b8f4"/><path d="M0-392H30V-338L0-352Z" fill="#7f83d8"/><path d="M-36-332C-20-338-8-350 0-372C8-350 20-338 36-332L30-314C16-320 6-330 0-342C-6-330-16-320-30-314Z" fill="#fff"/>')).join('')}
`);

const NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

// What the hand uncovers where it has erased the art.
export const DIAL = svg(`
  <defs><radialGradient id="fin-pit"><stop offset=".3" stop-color="#2a2550"/><stop offset=".75" stop-color="#0d0a20"/><stop offset="1" stop-color="#05040d"/></radialGradient>
  <linearGradient id="fin-plate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1effa"/><stop offset=".5" stop-color="#a9a6c6"/><stop offset="1" stop-color="#5b587c"/></linearGradient></defs>
  <circle r="${WINDOW}" fill="url(#fin-pit)"/>
  ${times(12, hour => turned(hour * 30, '<path d="M-46-262C-40-190-22-150 0-122C22-150 40-190 46-262" fill="none" stroke="#4c4778" stroke-width="3"/>'))}
  ${times(60, minute => turned(minute * 6, `<path d="M0-258V${minute % 5 ? -250 : -240}" stroke="#a7a2d8" stroke-width="${minute % 5 ? 2 : 4}"/>`))}
  ${NUMERALS.map((numeral, hour) => turned(hour * 30, `<text y="-186" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="50" fill="#f3ead9">${numeral}</text>`)).join('')}
  <circle r="116" fill="url(#fin-plate)"/>
  <circle r="116" fill="none" stroke="#e9e6ff" stroke-width="5"/><circle r="101" fill="none" stroke="#7c86d8" stroke-width="6"/><circle r="88" fill="none" stroke="#6a678c" stroke-width="2"/>
`);

const STAR = 'M0-26C3-9 9-3 26 0C9 3 3 9 0 26C-3 9-9 3-26 0C-9-3-3-9 0-26Z';

// The hand that erases the art: one glassy blade with a chipped edge.
export const ERASER = svg(`
  <path d="M0-262L17-190L14-172L27-150L22-118L40-92C36-66 54-48 74-38C46-34 30-14 0 4C-30-14-46-34-74-38C-54-48-36-66-40-92L-27-112L-32-140L-15-186Z" fill="#4640c4" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
  <path d="M0-250L10-188L4-120L22-88C20-66 28-50 40-42C24-36 12-22 0-10Z" fill="#8f8bff"/>
  <path d="M0-250L-8-180L-3-118L-24-88C-22-68-28-50-40-42C-24-36-12-22 0-10Z" fill="#2f2a96"/>
  <g transform="translate(0 -50)"><path d="M0-34L34 0L0 34L-34 0Z" fill="#fff"/><path d="${STAR}" fill="#5a54d8"/></g>
`);

// The one that stays at twelve and only glows.
export const KEEPER = svg(`
  <path d="M0-184C6-140 16-108 34-74L20-52L34-24L14-12L0 14L-14-12L-34-24L-20-52L-34-74C-16-108-6-140 0-184Z" fill="#fff"/>
  <path transform="translate(0 -84)" d="${STAR}" fill="#8a7dff"/>
  <path d="M-20-44L0-28L20-44L14-30L0-16L-14-30Z" fill="#8a7dff"/>
`);

// Golden hand: two faces meet in a ridge, one in the light and one turned away
// from it; the curls of the guard are not a mirror image.
export const GOLDEN = svg(`
  <defs>
    <linearGradient id="fin-lit" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd56b"/><stop offset=".35" stop-color="#ffe9a6"/><stop offset="1" stop-color="#fffbe8"/></linearGradient>
    <linearGradient id="fin-shade" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c47a1c"/><stop offset=".4" stop-color="#eda531"/><stop offset="1" stop-color="#ffdc85"/></linearGradient>
  </defs>
  <path fill="url(#fin-lit)" d="M0-1000C-5-820-10-670-15-550C-17-528-30-516-52-522C-40-506-28-502-17-494C-13-476-26-456-64-466C-52-438-34-432-20-418C-34-394-36-350 0-282Z"/>
  <path fill="url(#fin-shade)" d="M0-1000C5-830 9-690 14-570C18-544 36-534 48-552C52-522 34-510 19-502C16-484 40-462 72-484C66-448 44-430 21-428C35-396 34-350 0-282Z"/>
  <path fill="none" stroke="#fff6d2" stroke-width="2" stroke-linejoin="round" d="M0-1000V-470L-8-408L0-346L8-408L0-470"/>
`, '-80 -1000 160 1000', 'preserveAspectRatio="none"');

// Pieces of the broken scenery, thrown outwards. Fixed, so every run is alike.
const SHARDS = [[18, 330, 58, 20], [47, 400, 84, -35], [71, 300, 40, 60], [98, 420, 70, 12], [126, 350, 52, -50], [158, 410, 78, 33],
  [193, 320, 46, -14], [221, 430, 88, 48], [249, 340, 54, -62], [284, 400, 66, 25], [311, 310, 44, -28], [338, 420, 76, 55]];
export const SHATTER = svg(SHARDS.map(([angle, radius, size, tilt], index) =>
  `<g transform="translate(${point(radius, angle).replace(' ', ',')}) rotate(${tilt}) scale(${size / 100})"><path d="M-50-18L8-62L56-6L14 58L-34 30Z" fill="${['#4a1f9e', '#2b2fb4', '#6b2bb8'][index % 3]}" fill-opacity=".82"/><path d="M-50-18L8-62L-2-4Z" fill="#b79bff" fill-opacity=".8"/><path d="M-50-18L8-62L56-6L14 58L-34 30Z" fill="none" stroke="#d9ccff" stroke-width="3"/></g>`).join(''));
