// The painted wall and the red abyss behind the map of Isee's Odyssey. Drawn
// here after the game's own (client 4.8.51), whose picture no server has.
// Everything is a shape with a formula, so it fits a map of any length.
const point = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** A ribbon along `at(t)`, thick in the middle, with a thorn every so often. */
function ribbon(at, { width, thorns = 0, steps = 44, taper = 0.7 }) {
  const left = [];
  const right = [];
  for (let step = 0; step <= steps; step += 1) {
    const t = step / steps;
    const [x, y] = at(t);
    const [nextX, nextY] = at(t + 0.004);
    const length = Math.hypot(nextX - x, nextY - y) || 1;
    const [alongX, alongY] = [(nextX - x) / length, (nextY - y) / length];
    const half = (width / 2) * Math.sin(Math.PI * Math.min(1, t * 0.94 + 0.03)) ** taper;
    left.push(point(x - alongY * half, y + alongX * half));
    right.unshift(point(x + alongY * half, y - alongX * half));
    // Thorns lean the way the ribbon runs, one side after the other.
    if (thorns && step % thorns === 2 && step < steps - 3) {
      const side = (step / thorns) % 2 < 1 ? 1 : -1;
      const tip = half + width * 0.55;
      const base = `${point(x + alongX * width * 0.75 - side * alongY * tip, y + alongY * width * 0.75 + side * alongX * tip)}`;
      if (side > 0) left.push(base); else right.unshift(base);
    }
  }
  return `M${[...left, ...right].join('L')}Z`;
}

const curve = (a, b, c, d) => (t) => [0, 1].map((axis) => (1 - t) ** 3 * a[axis] + 3 * (1 - t) ** 2 * t * b[axis] + 3 * (1 - t) * t ** 2 * c[axis] + t ** 3 * d[axis]);
const spiral = (x, y, from, to, angle, turn) => (t) => {
  const radius = from + (to - from) * t;
  return [x + Math.cos(angle + turn * t) * radius * 1.12, y + Math.sin(angle + turn * t) * radius];
};
const spark = (x, y, size, fill) => `<path fill="${fill}" d="M${point(x, y - size)}Q${point(x, y)} ${point(x + size, y)}Q${point(x, y)} ${point(x, y + size)}Q${point(x, y)} ${point(x - size, y)}Q${point(x, y)} ${point(x, y - size)}Z"/>`;

function rose(x, y, size) {
  let petals = '';
  for (const [count, reach, wide] of [[7, 0.72, 0.5], [6, 0.46, 0.4], [4, 0.2, 0.28]]) {
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * 360 + count * 11;
      petals += `<path transform="rotate(${angle.toFixed(0)}) translate(0 ${(-reach * size).toFixed(1)})" d="M${-wide * size} ${wide * size * 0.5}L${-wide * size * 0.9} ${-wide * size * 0.4}L0 ${-wide * size * 0.75}L${wide * size} ${-wide * size * 0.3}L${wide * size * 0.7} ${wide * size * 0.6}Z"/>`;
    }
  }
  return `<g transform="translate(${x} ${y})" fill="#fbfaff" stroke="#c9c5dc" stroke-width="1.4" stroke-linejoin="round">${petals}</g>`;
}

const arch = (x, y, wide, high) => `<g transform="translate(${x} ${y})"><path fill="url(#pane)" stroke="#fff" stroke-width="5" d="M0 ${high}V${wide / 2}A${wide / 2} ${wide / 2} 0 0 1 ${wide} ${wide / 2}V${high}Z"/><path stroke="#fff" stroke-width="4" fill="none" d="M${wide / 2} 0V${high}M0 ${high * 0.42}H${wide}M0 ${high * 0.72}H${wide}"/></g>`;

const banner = (x, y) => `<g transform="translate(${x} ${y})"><path fill="#dcd9e8" stroke="#b9a75e" stroke-width="3" d="M0 0Q55 14 112 0Q104 62 110 116Q78 128 56 160Q32 128 2 116Q9 60 0 0Z"/><path fill="#8b7cf4" d="M24 50Q58 70 90 34Q84 74 90 100Q68 108 56 130Q44 106 26 98Q32 74 24 50Z"/><circle cx="57" cy="64" r="25" fill="#efedf9"/><path fill="#b8b0ec" d="M34 74A25 25 0 0 0 81 58Q60 78 34 74Z"/></g>`;

const rings = (x, y, sizes) => sizes.map((size, index) => `<circle cx="${x}" cy="${y}" r="${size}" fill="none" stroke="#a99ff0" stroke-opacity="${(0.55 - index * 0.09).toFixed(2)}" stroke-width="${index % 2 ? 1.2 : 5}"/>`).join('');
const moon = (x, y, size) => `<circle cx="${x}" cy="${y}" r="${size}" fill="#f8f7fd" stroke="#cfcbe2" stroke-width="2"/><circle cx="${x + size * 0.36}" cy="${y - size * 0.1}" r="${size * 0.26}" fill="#a497f5"/>`;
const shard = (x, y, turn, size) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"><path fill="#4a3cc4" d="M0 -78L22 -40L18 60L0 84L-20 52L-22 -38Z"/><path fill="#7f74f5" d="M0 -78L22 -40L4 -26L-22 -38Z"/><path fill="#2f2788" d="M4 -26L22 -40L18 60L0 84Z"/></g>`;

let drawings = 0;

/** The picture as SVG, `width` wide; the abyss begins at `edge` and turns around `middle`. */
export function drawScene(width, height, edge, middle = edge + 176) {
  const mark = `voyage${drawings += 1}-`;
  const floor = (x) => height * (0.98 - 0.2 * (x / Math.max(edge, 900)));
  const parts = [`<rect width="${width}" height="${height}" fill="#eeedf4"/>`];
  // The wall: one stretch of it after another until the abyss.
  for (let x = 0, turn = 0; x < edge; x += 760, turn += 1) {
    parts.push(
      `<path fill="#e4e2ef" d="M${x + 250} 0H${x + 620}V${height}H${x + 180}Z"/>`,
      arch(x + 400, 34, 58, 196), arch(x + 472, 34, 58, 196),
      rings(x + 800, height * 0.36, [170, 196, 224, 262, 300]),
      `<path fill="${turn ? '#c4bdf6' : 'url(#dusk)'}" d="M${x - 60} 0H${x + 96}L${x + 214} ${height * 0.46}L${x + 120} ${height}H${x - 60}Z"/>`,
      `<path fill="#e9e6fb" fill-opacity="0.55" d="${ribbon(spiral(x + 40, height * 0.66, 12, 96, 0.4, 7.4), { width: 17, thorns: 7 })}"/>`,
      `<path fill="#e9e6fb" fill-opacity="0.4" d="${ribbon(spiral(x + 78, height * 0.2, 8, 62, 2.2, -6.6), { width: 12, thorns: 7 })}"/>`,
      banner(x + 196, 26),
      `<path fill="#bcbac8" d="${ribbon(curve([x + 270, height * 0.94], [x + 520, height * 0.98], [x + 300, height * 0.4], [x + 560, height * 0.42]), { width: 26, thorns: 6 })}"/>`,
      `<path fill="#aaa8b8" d="${ribbon(curve([x + 470, height * 0.5], [x + 700, height * 0.42], [x + 690, -30], [x + 540, 24]), { width: 17, thorns: 6 })}"/>`,
      `<path fill="#c9c7d4" d="${ribbon(spiral(x + 372, height * 0.68, 10, 66, 1, 6.8), { width: 13, thorns: 8 })}"/>`,
      rose(x + 600, height * 0.3, 40), rose(x + 548, height * 0.41, 30), rose(x + 640, height * 0.43, 25),
      moon(x + 880, height * 0.24, 34), moon(x + 850, height * 0.8, 26)
    );
  }
  parts.push(
    `<path fill="url(#ground)" d="M0 ${floor(0)}L${width} ${floor(width)}V${height}H0Z"/>`,
    `<path stroke="#fff" stroke-opacity="0.8" stroke-width="1.5" d="M0 ${floor(0)}L${width} ${floor(width)}"/>`
  );
  for (let x = 640; x < edge; x += 760) {
    parts.push(`<path fill="#9d90f3" d="${ribbon(curve([x + 330, height * 0.6], [x - 160, height * 0.64], [x + 330, height * 0.8], [x - 130, height * 0.92]), { width: 30, taper: 0.4 })}"/>`);
  }
  for (const [x, y, size] of [[318, 0.9, 13], [514, 0.71, 8], [700, 0.2, 5], [1060, 0.86, 10], [1330, 0.15, 7], [1500, 0.82, 12]]) {
    if (x < edge) parts.push(`<circle cx="${x}" cy="${y * height}" r="${size}" fill="#8778f5"/>`);
  }
  // Red thorns reach in from the corners.
  for (let x = 0; x < edge; x += 1040) {
    parts.push(
      `<path fill="#8e1836" d="${ribbon(curve([x + 40, -14], [x + 150, 74], [x + 250, 24], [x + 440, 14]), { width: 24, thorns: 6 })}"/>`,
      `<path fill="#7a1430" d="${ribbon(curve([x - 40, 96], [x + 30, 150], [x + 70, 130], [x + 120, 66]), { width: 18, thorns: 6 })}"/>`,
      `<path fill="#8e1836" d="${ribbon(curve([x - 20, height + 8], [x + 70, height * 0.86], [x + 160, height * 0.97], [x + 270, height * 0.9]), { width: 19, thorns: 6 })}"/>`
    );
  }
  const swirl = [[30, 330, 0.3, 3.6, 62, '#8f1026'], [60, 420, 2.3, 3.2, 74, '#6d0c1f'], [44, 360, 4.3, 3.4, 58, '#b3152d'], [90, 470, 5.5, 2.6, 46, '#3b1030'], [70, 380, 1.4, 3, 26, '#d4233c']];
  parts.push(
    shard(edge - 10, 66, 62, 0.85), shard(edge - 34, height * 0.8, -28, 1.05), shard(edge + 26, height * 0.93, 20, 0.8),
    `<g clip-path="url(#mouth)"><rect x="${edge - 80}" width="${width}" height="${height}" fill="#16060f"/><rect x="${edge - 80}" width="${width}" height="${height}" fill="url(#core)"/>`,
    ...swirl.map(([from, to, angle, turn, wide, fill]) => `<path fill="${fill}" fill-opacity="0.8" d="${ribbon(spiral(middle, height * 0.52, from, to, angle, turn), { width: wide, thorns: 0 })}"/>`),
    `<circle cx="${middle}" cy="${height * 0.52}" r="150" fill="url(#heart)"/>`,
    ...[[-120, 0.13, 26], [196, 0.75, 24], [142, 0.1, 13], [330, 0.3, 34], [-96, 0.86, 12]].map(([x, y, size]) => `<circle cx="${middle + x}" cy="${y * height}" r="${size}" fill="#14060d" stroke="#d92a41" stroke-width="${size / 7}"/>`),
    ...[[-60, 0.1, 15, '#c9324a'], [176, 0.36, 12, '#c9324a'], [-140, 0.62, 14, '#5a57d8'], [120, 0.92, 15, '#4a48c8'], [250, 0.55, 17, '#c9324a'], [20, 0.94, 9, '#ff6b7c'], [420, 0.7, 14, '#5a57d8']].map(([x, y, size, fill]) => spark(middle + x, y * height, size, fill)),
    ...[[-30, 0.24], [84, 0.2], [-104, 0.44], [150, 0.6], [30, 0.66], [-20, 0.9], [230, 0.2], [300, 0.86]].map(([x, y]) => `<circle cx="${middle + x}" cy="${y * height}" r="2" fill="#ffd9de"/>`),
    '</g>',
    `<path fill="none" stroke="#d92a41" stroke-width="3" d="M${edge + 34} 0Q${edge - 42} ${height * 0.5} ${edge + 20} ${height}"/>`,
    `<path fill="#7a1024" d="${ribbon(curve([edge + 60, -20], [edge - 70, height * 0.2], [edge - 60, height * 0.36], [edge - 150, height * 0.3]), { width: 40, thorns: 7 })}"/>`
  );
  const shades = `<defs>
    <linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#7f70f0"/><stop offset="1" stop-color="#b7aefa"/></linearGradient>
    <linearGradient id="pane" x2="0" y2="1"><stop stop-color="#a096f3"/><stop offset="1" stop-color="#eceafb"/></linearGradient>
    <linearGradient id="ground"><stop stop-color="#7a5ee6"/><stop offset="0.35" stop-color="#b98af0"/><stop offset="0.6" stop-color="#8f80f0"/><stop offset="1" stop-color="#5f50d8"/></linearGradient>
    <radialGradient id="core" gradientUnits="userSpaceOnUse" cx="${middle}" cy="${height * 0.52}" r="330"><stop stop-color="#a5101f"/><stop offset="0.45" stop-color="#4c0a18"/><stop offset="1" stop-color="#16060f"/></radialGradient>
    <radialGradient id="heart"><stop stop-color="#e01e2c" stop-opacity="0.85"/><stop offset="1" stop-color="#7a0c1a" stop-opacity="0"/></radialGradient>
    <clipPath id="mouth"><path d="M${edge + 34} 0Q${edge - 42} ${height * 0.5} ${edge + 20} ${height}H${width}V0Z"/></clipPath>
  </defs>`;
  // Two maps on one page must not share the names of their shades.
  const drawing = (shades + parts.join('')).replaceAll('id="', `id="${mark}`).replaceAll('url(#', `url(#${mark}`);
  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-hidden="true">${drawing}</svg>`;
}
