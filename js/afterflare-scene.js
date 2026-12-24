// What only Firefly • Afterflare gets after the clock (js/card-wipe.js): bone
// hands around the clock, a night grove behind the night sky, a wave of golden
// light, and a flower of butterfly wings that opens around her.

const svg = (body, box, extra = '') => `<svg viewBox="${box}" ${extra}>${body}</svg>`;
const f = value => value.toFixed(1);
// The same "random" numbers every time: the scene is composed, not rolled.
const seeded = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// --- Bone hands -----------------------------------------------------------

// One finger: a chain of faceted bones, a pale chip at every joint, a claw.
function finger(x, y, angle, bends, lengths, width) {
  let markup = '';
  bends.forEach((bend, index) => {
    angle += bend;
    const last = index === bends.length - 1;
    const length = lengths[index];
    const a = width * (1 - index * 0.13);
    const b = last ? 3 : width * (0.86 - index * 0.13);
    const facet = last
      ? `<path d="M${f(-a)} 0C${f(-a * 1.1)} ${f(-length * 0.4)} ${f(-a * 0.5)} ${f(-length * 0.8)} 0 ${f(-length)}C${f(a * 0.7)} ${f(-length * 0.75)} ${f(a * 1.1)} ${f(-length * 0.35)} ${f(a)} 0Z" fill="#322d78" stroke="#0a0822" stroke-width="4"/>
         <path d="M${f(-a * 0.2)} -4C${f(-a * 0.2)} ${f(-length * 0.5)} ${f(-a * 0.1)} ${f(-length * 0.8)} 0 ${f(-length)}C${f(a * 0.7)} ${f(-length * 0.75)} ${f(a * 1.1)} ${f(-length * 0.35)} ${f(a)} 0Z" fill="#6a62c8"/>`
      : `<path d="M${f(-a)} 6L${f(-a * 0.72)} ${f(-length * 0.28)}L${f(-b * 0.72)} ${f(-length * 0.74)}L${f(-b)} ${f(-length)}L${f(b)} ${f(-length)}L${f(b * 0.72)} ${f(-length * 0.74)}L${f(a * 0.72)} ${f(-length * 0.28)}L${f(a)} 6Z" fill="#322d78" stroke="#0a0822" stroke-width="4" stroke-linejoin="round"/>
         <path d="M${f(a * 0.1)} 2L${f(b * 0.02)} ${f(-length * 0.7)}L${f(b * 0.3)} ${f(-length + 3)}L${f(b * 0.9)} ${f(-length + 3)}L${f(b * 0.62)} ${f(-length * 0.72)}L${f(a * 0.62)} ${f(-length * 0.28)}L${f(a * 0.9)} 2Z" fill="#6a62c8"/>`;
    markup += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(angle)})">${facet}
      <path d="M${f(-a * 0.55)} 7L${f(-a * 0.3)} -9L${f(a * 0.35)} -11L${f(a * 0.6)} 4L${f(a * 0.1)} 11Z" fill="#e6d9bf" stroke="#0a0822" stroke-width="3"/>
      <path d="M${f(a * 0.95)} -2L${f(b * 0.98)} ${f(-length * (last ? 0.5 : 0.96))}" stroke="#c3a6ff" stroke-width="4" stroke-linecap="round"/></g>`;
    x += Math.sin(angle * Math.PI / 180) * length;
    y -= Math.cos(angle * Math.PI / 180) * length;
  });
  return markup;
}

/** A hand reaching to the right and up, open around something it means to close on. */
export const BONE_HAND = svg(`
  <path d="M-40 560L-22 470L-60 380L-74 300L-30 236L48 214L118 232L150 292L132 372L74 452L62 560Z" fill="#25215c" stroke="#0a0822" stroke-width="5" stroke-linejoin="round"/>
  <path d="M-10 460L-28 330L16 250L40 300L26 390L30 470Z" fill="#3d3890"/><path d="M52 440L50 330L74 252L110 296L104 366Z" fill="#4a44a4"/>
  <path d="M-52 372L-66 304L-28 244L-34 330Z" fill="#6a62c8"/><path d="M118 232L150 292L132 372" fill="none" stroke="#c3a6ff" stroke-width="5"/>
  ${finger(-58, 318, -52, [0, 34, 30], [92, 84, 66], 27)}
  ${finger(-24, 244, -16, [0, 26, 34, 26], [104, 84, 66, 60], 26)}
  ${finger(28, 220, 6, [0, 24, 34, 28], [112, 92, 70, 62], 27)}
  ${finger(82, 226, 28, [0, 24, 34, 28], [104, 84, 66, 58], 26)}
  ${finger(128, 262, 54, [0, 22, 32, 26], [84, 70, 56, 50], 23)}
`, '-300 -200 800 760');

// --- The flower -----------------------------------------------------------

// A petal is a butterfly wing: clear and glowing at the root, with a border of
// blue cells between pale veins and a curl at the tip. On the two at the front
// (`dark`) the cells are black, as on the wing of a swallowtail.
function petal(dark) {
  const id = dark ? 'af-dark' : 'af-petal';
  const shape = 'M0 0C-46-58-104-150-104-262C-104-352-66-420-24-476C-10-496 2-520-6-548C-10-562-26-560-26-548C-26-540-18-538-16-544C-22-520-44-512-60-490C-30-500 18-470 48-414C88-338 104-250 88-164C76-98 38-42 0 0Z';
  const clear = 'M0 0C-34-52-66-112-70-184C-74-262-60-338-30-410C-22-424-10-424-2-412C34-364 56-300 58-228C58-150 32-62 0 0Z';
  // Where the border is divided: from the clear part out to the edge.
  const ties = 'M-58-128Q-74-138-88-160M-70-184Q-86-196-103-222M-70-248Q-86-262-104-286M-62-308Q-78-324-97-346M-48-362Q-60-380-78-402M-32-406Q-40-426-50-446M-14-420Q-10-446-6-470M12-392Q24-412 38-430M36-342Q52-352 68-368M52-284Q70-292 90-304M58-222Q76-226 98-232M54-160Q70-160 88-164M42-104Q54-102 68-108';
  // A few long veins that fork, as they grow in a wing.
  const veins = 'M0-8C-10-90-30-160-50-206Q-60-226-68-236M-30-160Q-40-230-48-300Q-50-330-46-358M0-8C-2-120-10-230-16-318Q-18-360-24-400M-10-230Q8-300 10-360Q10-376 6-388M0-8C10-90 26-160 40-220Q46-250 48-282M26-160Q44-180 56-206';
  return svg(`
    <defs>
      <linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#eafff6"/><stop offset=".14" stop-color="#7dffd8"/><stop offset=".4" stop-color="#2fd0bf"/><stop offset=".72" stop-color="#2392c4"/><stop offset="1" stop-color="#2b63bd"/></linearGradient>
      <linearGradient id="${id}-rim" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${dark ? '#35d9bd' : '#4ff0c4'}"/><stop offset=".3" stop-color="${dark ? '#0c4a55' : '#1d8fb4'}"/><stop offset=".5" stop-color="${dark ? '#04121a' : '#184f9f'}"/><stop offset="1" stop-color="${dark ? '#030a10' : '#0f2f78'}"/></linearGradient>
    </defs>
    <path d="${shape}" fill="url(#${id}-rim)" fill-opacity=".94"/>
    <path d="${clear}" fill="url(#${id})" fill-opacity=".92"/>
    <path d="${veins}" fill="none" stroke="#eafff8" stroke-opacity=".6" stroke-width="2.6" stroke-linecap="round"/>
    <path d="${clear}" fill="none" stroke="#e2fff7" stroke-width="3.4"/>
    <path d="${ties}" fill="none" stroke="#e2fff7" stroke-width="3.2" stroke-linecap="round"/>
    <path d="${shape}" fill="none" stroke="#8ff0ff" stroke-width="4" stroke-linejoin="round"/>
    <path d="M0 0C-46-58-104-150-104-262C-104-352-66-420-24-476" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.6"/>
  `, '-140 -580 280 580');
}

/** The petals from back to front: [angle, length, width, markup]. */
export const PETALS = [
  [0, 1, 0.84, petal(false)], [-34, 0.98, 0.92, petal(false)], [35, 0.98, 0.92, petal(false)],
  [-72, 0.94, 0.94, petal(false)], [73, 0.94, 0.94, petal(false)], [-114, 0.7, 1.02, petal(true)], [115, 0.7, 1.02, petal(true)]
];

// --- The butterfly --------------------------------------------------------

/** One side of the butterfly; the other is the same picture mirrored. */
export const WING = svg(`
  <defs><linearGradient id="af-wing" x1="0" y1=".6" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#b9fbff"/><stop offset="1" stop-color="#38bdf0"/></linearGradient></defs>
  <path d="M0 0C20-46 74-104 168-128C158-96 170-78 150-56C160-40 128-10 92-4C60 2 24 4 0 0Z" fill="url(#af-wing)" stroke="#ffb53d" stroke-width="7" stroke-linejoin="round"/>
  <path d="M0 2C34 8 84 14 104 40C92 46 96 62 78 66C70 84 42 70 24 44C12 28 4 14 0 2Z" fill="url(#af-wing)" stroke="#ffb53d" stroke-width="6" stroke-linejoin="round"/>
  <path d="M4-4C50-30 100-70 146-108M8-3C54-16 104-34 140-54M6 6C34 18 62 34 78 54" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
`, '-10 -140 190 230');

// --- The grove ------------------------------------------------------------

function groveMarkup() {
  const random = seeded(4129);
  const trunk = (x, width, lean, tone) => `<path d="M${x - width} 640C${x - width * 0.7} 420 ${x - width * 0.6 + lean} 180 ${x - width * 0.8 + lean * 1.5}-20H${x + width * 0.7 + lean * 1.5}C${x + width * 0.5 + lean} 200 ${x + width * 0.7} 430 ${x + width * 1.2} 640Z" fill="${tone}"/>`;
  const back = [[90, 26, 14], [260, 18, -8], [410, 22, 10], [640, 17, -12], [820, 24, 8], [1010, 19, 12], [1190, 28, -14], [1370, 20, 6], [1530, 25, -10]].map(([x, w, lean]) => trunk(x, w, lean, '#0b2f5c')).join('');
  const front = [[20, 58, 26], [1590, 64, -30], [330, 30, -16], [1290, 34, 18]].map(([x, w, lean]) => trunk(x, w, lean, '#061a38')).join('');
  const blades = (count, bottom, height, tone) => {
    let d = '';
    for (let index = 0; index < count; index += 1) {
      const x = (index + random()) * (1600 / count);
      const tall = height * (0.5 + random() * 0.7);
      const sway = (random() - 0.5) * tall * 0.6;
      d += `M${f(x - 5)} ${bottom}Q${f(x + sway * 0.2)} ${f(bottom - tall * 0.6)} ${f(x + sway)} ${f(bottom - tall)}Q${f(x + sway * 0.4 + 4)} ${f(bottom - tall * 0.5)} ${f(x + 5)} ${bottom}Z`;
    }
    return `<path d="${d}" fill="${tone}"/>`;
  };
  const fern = (x, y, size, turn) => `<g transform="translate(${x} ${y}) scale(${size}) rotate(${turn})" fill="#0c4a55">${[-50, -22, 6, 34, 60].map(angle => `<g transform="rotate(${angle})"><path d="M0 0Q-4-60 6-120" stroke="#0c4a55" stroke-width="4" fill="none"/>${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${-14 - i * 11}q-14-10-${20 - i * 1.6}-4q10 8 ${20 - i * 1.6} 4ZM0 ${-14 - i * 11}q14-10 ${20 - i * 1.6}-4q-10 8-${20 - i * 1.6} 4Z"/>`).join('')}</g>`).join('')}</g>`;
  return svg(`
    <defs>
      <linearGradient id="af-air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081433"/><stop offset=".45" stop-color="#0f3a72"/><stop offset=".62" stop-color="#0d5560"/><stop offset="1" stop-color="#04181f"/></linearGradient>
      <linearGradient id="af-shaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc7ff" stop-opacity=".5"/><stop offset="1" stop-color="#8fc7ff" stop-opacity="0"/></linearGradient>
      <linearGradient id="af-field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d5358"/><stop offset=".45" stop-color="#0a434a"/><stop offset="1" stop-color="#052329"/></linearGradient>
      <radialGradient id="af-pool"><stop offset="0" stop-color="#4effc9" stop-opacity=".6"/><stop offset=".5" stop-color="#1fb3a0" stop-opacity=".28"/><stop offset="1" stop-color="#1fb3a0" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#af-air)"/>
    ${back}<path d="M640-20H980L1100 700H520Z" fill="url(#af-shaft)" style="filter:blur(26px)"/>${front}
    <path d="M0 560Q400 500 800 540T1600 540V900H0Z" fill="url(#af-field)"/>
    ${blades(150, 610, 74, '#0d5358')}${fern(250, 600, 1.1, -8)}${fern(1370, 610, 1.3, 10)}
    ${blades(130, 735, 120, '#0a434a')}<ellipse cx="800" cy="640" rx="620" ry="260" fill="url(#af-pool)"/>${blades(100, 910, 190, '#052329')}
  `, '0 0 1600 900', 'preserveAspectRatio="xMidYMid slice"');
}
export const GROVE = groveMarkup();

/** Points along the butterfly's way in, from the upper right, under her and up to her heart. */
export function flightPath(t) {
  const [a, b, c, d] = [[1.15, -0.62], [0.05, -0.5], [-1.05, 0.62], [0, 0.04]];
  const u = 1 - t;
  const at = index => u ** 3 * a[index] + 3 * u * u * t * b[index] + 3 * u * t * t * c[index] + t ** 3 * d[index];
  return [at(0), at(1)];
}
