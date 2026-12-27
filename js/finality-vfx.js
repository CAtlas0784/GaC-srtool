// 3D Finality Hourglass, Finality MC, and Firefly • Afterflare volumetric VFX.
// Pure DOM-free module on import so Node tests can validate SVGs and simulations;
// createVfxSprites() lazily allocates offscreen canvases on first runtime call.

import { flightPath } from './afterflare-scene.js?v=2';

const svg = (body, box = '-500 -500 1000 1000', extra = '') => `<svg viewBox="${box}" ${extra}>${body}</svg>`;
const f = value => value.toFixed(1);
const turned = (degrees, markup) => `<g transform="rotate(${degrees})">${markup}</g>`;
const times = (count, draw) => Array.from({ length: count }, (_, index) => draw(index)).join('');
const seeded = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const clamp = (v, lo = 0, hi = 1) => v < lo ? lo : v > hi ? hi : v;
const smooth = (edge0, edge1, x) => { const t = clamp((x - edge0) / (edge1 - edge0)); return t * t * (3 - 2 * t); };
const easeOutCubic = t => 1 - (1 - t) ** 3;
const easeInCubic = t => t * t * t;
const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
const NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
// =====================================================================
// Finality Hourglass V5 — 4K-Reference 3D Canvas Engine (c_01..c_09)
// =====================================================================
export const FINALITY_OUTER_CLOCK = svg(`
  <defs>
    <radialGradient id="hg-ring-bg">
      <stop offset=".38" stop-color="#22185c" stop-opacity=".22"/>
      <stop offset=".7" stop-color="#140e3d" stop-opacity=".66"/>
      <stop offset=".9" stop-color="#0b0724" stop-opacity=".86"/>
      <stop offset="1" stop-color="#050312" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hg-ring-energy" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffe6a8"/>
      <stop offset=".42" stop-color="#c494ff"/>
      <stop offset=".78" stop-color="#76d8ff"/>
      <stop offset="1" stop-color="#ffffff"/>
    </linearGradient>
  </defs>
  <circle r="575" fill="url(#hg-ring-bg)"/>
  ${times(12, hour => turned(hour * 30, `<line x1="0" y1="-225" x2="0" y2="-548" stroke="#9e92ff" stroke-opacity="${hour % 3 === 0 ? '.55' : '.28'}" stroke-width="${hour % 3 === 0 ? '4' : '2'}"/>`))}
  ${times(12, hour => turned(hour * 30, `<path d="M-24-510H24V-554L12-564H-12L-24-554Z" fill="#18123c" stroke="#c8beff" stroke-width="3"/>`))}
  <circle r="528" fill="none" stroke="#0c0920" stroke-width="34"/>
  <circle r="545" fill="none" stroke="#dcd4ff" stroke-opacity=".86" stroke-width="4"/>
  <circle r="511" fill="none" stroke="#8e84de" stroke-opacity=".75" stroke-width="3"/>
  <circle r="528" fill="none" stroke="#5a4be0" stroke-opacity=".6" stroke-width="14" stroke-dasharray="14 10"/>
  ${NUMERALS.map((numeral, hour) => turned(hour * 30, `<text y="-460" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="38" fill="#dfd7ff" fill-opacity=".58">${numeral}</text>`)).join('')}
  <circle r="415" fill="none" stroke="#a69eff" stroke-opacity=".55" stroke-width="4"/>
  ${times(60, m => turned(m * 6, `<line x1="0" y1="-415" x2="0" y2="${m % 5 ? '-402' : '-388'}" stroke="${m % 5 ? '#b4aaff' : '#ffe8b4'}" stroke-opacity="${m % 5 ? '.52' : '.85'}" stroke-width="${m % 5 ? '2' : '4'}"/>`))}
  <circle r="296" fill="none" stroke="#6f62d8" stroke-opacity=".42" stroke-width="3" stroke-dasharray="8 8"/>
  <circle r="252" fill="none" stroke="url(#hg-ring-energy)" stroke-width="9" stroke-opacity=".88"/>
  <circle r="236" fill="none" stroke="#ffffff" stroke-opacity=".58" stroke-width="2.5"/>
`, '-600 -600 1200 1200');

// =====================================================================
// V2 Finality MC: Painted Abyssal Clock Horizon Backdrop (all IDs mc-)
// =====================================================================
function mcAbyssBackdropMarkup() {
  const rand = seeded(8011);
  const stars = Array.from({ length: 84 }, () => {
    const cx = f(rand() * 1600);
    const cy = f(rand() * 760);
    const r = f(0.7 + rand() * 2.1);
    const col = ['#ebe0ff', '#8ef4ff', '#ffa6f7', '#ffffff'][Math.floor(rand() * 4)];
    const op = (0.28 + rand() * 0.65).toFixed(2);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" fill-opacity="${op}"/>`;
  }).join('');
  const horizonTicks = Array.from({ length: 24 }, (_, i) => {
    const deg = -66 + i * (132 / 23);
    const rad = deg * Math.PI / 180;
    const r1 = 825, r2 = i % 3 === 0 ? 790 : 808;
    return `<line x1="${f(Math.sin(rad) * r1)}" y1="${f(-Math.cos(rad) * r1)}" x2="${f(Math.sin(rad) * r2)}" y2="${f(-Math.cos(rad) * r2)}" stroke="${i % 3 === 0 ? '#f0d8a0' : '#9c8fff'}" stroke-opacity="${i % 3 === 0 ? '.68' : '.36'}" stroke-width="${i % 3 === 0 ? '4' : '2'}"/>`;
  }).join('');
  return svg(`
    <defs>
      <radialGradient id="mc-abyss-bg" cx="50%" cy="42%" r="74%">
        <stop offset="0" stop-color="#351878"/>
        <stop offset=".3" stop-color="#1b0d4c"/>
        <stop offset=".66" stop-color="#0b0622"/>
        <stop offset="1" stop-color="#03020a"/>
      </radialGradient>
      <radialGradient id="mc-nebula-l" cx="22%" cy="38%" r="44%">
        <stop offset="0" stop-color="#7c32ff" stop-opacity=".38"/>
        <stop offset=".55" stop-color="#361482" stop-opacity=".16"/>
        <stop offset="1" stop-color="#080416" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="mc-nebula-r" cx="80%" cy="34%" r="40%">
        <stop offset="0" stop-color="#3888ff" stop-opacity=".32"/>
        <stop offset=".5" stop-color="#6e28cf" stop-opacity=".16"/>
        <stop offset="1" stop-color="#080416" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="mc-horizon-fill" cx="50%" cy="15%" r="85%">
        <stop offset="0" stop-color="#292350"/>
        <stop offset=".38" stop-color="#15122f"/>
        <stop offset="1" stop-color="#060410"/>
      </radialGradient>
      <linearGradient id="mc-horizon-rim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#6b5fa8" stop-opacity=".1"/>
        <stop offset=".28" stop-color="#d8be88" stop-opacity=".65"/>
        <stop offset=".5" stop-color="#fff0c4" stop-opacity=".95"/>
        <stop offset=".72" stop-color="#d8be88" stop-opacity=".65"/>
        <stop offset="1" stop-color="#6b5fa8" stop-opacity=".1"/>
      </linearGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#mc-abyss-bg)"/>
    <rect width="1600" height="900" fill="url(#mc-nebula-l)"/>
    <rect width="1600" height="900" fill="url(#mc-nebula-r)"/>
    ${stars}
    <g transform="translate(800 1520)">
      <circle r="860" fill="url(#mc-horizon-fill)"/>
      <circle r="860" fill="none" stroke="url(#mc-horizon-rim)" stroke-width="6"/>
      <circle r="832" fill="none" stroke="#6c5ec4" stroke-opacity=".32" stroke-width="3" stroke-dasharray="18 14"/>
      <circle r="760" fill="none" stroke="#c8b0ff" stroke-opacity=".18" stroke-width="2"/>
      ${horizonTicks}
    </g>
  `, '0 0 1600 900', 'preserveAspectRatio="xMidYMid slice"');
}
export const MC_ABYSS_BACKDROP = mcAbyssBackdropMarkup();

// =====================================================================
// V5 3D-Projected Finality Hourglass Renderer (faithful to 4K c_01..c_09)
// =====================================================================
export function buildHgSimulation(seed = 6370) {
  const r = seeded(seed);
  const sparks = Array.from({ length: 48 }, (_, i) => ({
    angle: (i / 48) * Math.PI * 2 + (r() - 0.5) * 0.25,
    dist: 0.24 + r() * 0.55,
    speed: 0.75 + r() * 1.15,
    len: 10 + r() * 24,
    kind: i % 5 === 0 ? 'gold' : i % 3 === 0 ? 'cyan' : 'violet',
    phase: r() * Math.PI * 2
  }));
  const wisps = Array.from({ length: 12 }, (_, i) => ({
    angle: (i / 12) * Math.PI * 2 + (r() - 0.5) * 0.35,
    dist: 0.12 + r() * 0.36,
    size: 0.42 + r() * 0.34,
    spin: r() * Math.PI * 2,
    speed: 0.8 + r() * 0.7
  }));
  return { sparks, wisps };
}

function lerpHex(hexA, hexB, t) {
  const k = clamp(t, 0, 1);
  const a = parseInt(hexA.slice(1), 16), b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) * (1 - k) + ((b >> 16) & 255) * k);
  const g = Math.round(((a >> 8) & 255) * (1 - k) + ((b >> 8) & 255) * k);
  const bl = Math.round((a & 255) * (1 - k) + (b & 255) * k);
  return `rgb(${r},${g},${bl})`;
}

function proj3D(x, y, z, cx, cy, S, pitch, roll) {
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const y1 = y * cp - z * sp;
  const z1 = y * sp + z * cp;
  const cr = Math.cos(roll), sr = Math.sin(roll);
  const xr = x * cr - y1 * sr;
  const yr = x * sr + y1 * cr;
  const p = 1 / Math.max(0.45, 1 - z1 * 0.28);
  return { x: cx + xr * S * p, y: cy + yr * S * p, z: z1, p };
}

// Draws front (z >= 0) or back (z < 0) half of a 3D extruded notched cogwheel
function drawCogwheelHalf(ctx, cx, cy, S, { teeth, rOut, rIn, toothDepth, thickness, spin, pitch, roll, frontPass, flashRatio }) {
  const steps = teeth * 4;
  const faceColor = lerpHex('#f0e2c8', '#fffce6', flashRatio);
  const sideColor = lerpHex('#9182ad', '#ffd470', flashRatio);
  const rimColor = lerpHex('#241740', '#ffbe3c', flashRatio);
  const hiColor = lerpHex('#fff9eb', '#ffffff', flashRatio);

  const radiusAt = (idx) => {
    const m = ((idx % 4) + 4) % 4;
    return (m === 0 || m === 1) ? (rOut + toothDepth) : rOut;
  };

  const quads = [];
  for (let i = 0; i < steps; i++) {
    const a0 = spin + (i / steps) * Math.PI * 2;
    const a1 = spin + ((i + 1) / steps) * Math.PI * 2;
    const ro0 = radiusAt(i), ro1 = radiusAt(i + 1);

    const topO0 = proj3D(Math.cos(a0) * ro0, -thickness / 2, Math.sin(a0) * ro0, cx, cy, S, pitch, roll);
    const topO1 = proj3D(Math.cos(a1) * ro1, -thickness / 2, Math.sin(a1) * ro1, cx, cy, S, pitch, roll);
    const topI0 = proj3D(Math.cos(a0) * rIn, -thickness / 2, Math.sin(a0) * rIn, cx, cy, S, pitch, roll);
    const topI1 = proj3D(Math.cos(a1) * rIn, -thickness / 2, Math.sin(a1) * rIn, cx, cy, S, pitch, roll);

    const botO0 = proj3D(Math.cos(a0) * ro0, thickness / 2, Math.sin(a0) * ro0, cx, cy, S, pitch, roll);
    const botO1 = proj3D(Math.cos(a1) * ro1, thickness / 2, Math.sin(a1) * ro1, cx, cy, S, pitch, roll);
    const botI0 = proj3D(Math.cos(a0) * rIn, thickness / 2, Math.sin(a0) * rIn, cx, cy, S, pitch, roll);
    const botI1 = proj3D(Math.cos(a1) * rIn, thickness / 2, Math.sin(a1) * rIn, cx, cy, S, pitch, roll);

    const avgZ = (topO0.z + topO1.z + topI0.z + topI1.z) * 0.25;
    if ((avgZ >= 0) !== frontPass) continue;
    quads.push({ avgZ, topO0, topO1, topI0, topI1, botO0, botO1, botI0, botI1, i });
  }

  quads.sort((a, b) => a.avgZ - b.avgZ);
  ctx.save();
  ctx.lineJoin = 'round';
  for (const q of quads) {
    // 1. Extruded outer side bevel
    ctx.fillStyle = sideColor;
    ctx.beginPath();
    ctx.moveTo(q.topO0.x, q.topO0.y);
    ctx.lineTo(q.topO1.x, q.topO1.y);
    ctx.lineTo(q.botO1.x, q.botO1.y);
    ctx.lineTo(q.botO0.x, q.botO0.y);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = Math.max(1, S * 0.004);
    ctx.stroke();

    // 2. Extruded inner side bevel
    ctx.fillStyle = sideColor;
    ctx.beginPath();
    ctx.moveTo(q.topI0.x, q.topI0.y);
    ctx.lineTo(q.topI1.x, q.topI1.y);
    ctx.lineTo(q.botI1.x, q.botI1.y);
    ctx.lineTo(q.botI0.x, q.botI0.y);
    ctx.closePath();
    ctx.fill();

    // 3. Champagne-gold top face
    const showTop = Math.sin(pitch) <= 0.04;
    const f0 = showTop ? [q.topO0, q.topO1, q.topI1, q.topI0] : [q.botO0, q.botO1, q.botI1, q.botI0];
    ctx.fillStyle = faceColor;
    ctx.beginPath();
    ctx.moveTo(f0[0].x, f0[0].y);
    ctx.lineTo(f0[1].x, f0[1].y);
    ctx.lineTo(f0[2].x, f0[2].y);
    ctx.lineTo(f0[3].x, f0[3].y);
    ctx.closePath();
    ctx.fill();

    // Crisp outer & inner ink edge + lit specular edge
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = Math.max(1.2, S * 0.0055);
    ctx.beginPath();
    ctx.moveTo(f0[0].x, f0[0].y); ctx.lineTo(f0[1].x, f0[1].y);
    ctx.moveTo(f0[3].x, f0[3].y); ctx.lineTo(f0[2].x, f0[2].y);
    ctx.stroke();

    if (q.i % 4 === 0) {
      ctx.strokeStyle = hiColor;
      ctx.lineWidth = Math.max(1, S * 0.004);
      ctx.beginPath();
      ctx.moveTo(f0[0].x, f0[0].y); ctx.lineTo(f0[1].x, f0[1].y);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// Slender double-pointed champagne-gold clock spindle piercing the waist gear (c_06.png)
function drawSpindle(ctx, cx, cy, S, roll, pitch, spin, flashRatio) {
  const a = spin * 0.5 + 0.6;
  const pA = proj3D(Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34, cx, cy, S, pitch, roll);
  const pB = proj3D(-Math.cos(a) * 0.34, 0, -Math.sin(a) * 0.34, cx, cy, S, pitch, roll);
  const nx = -(pB.y - pA.y), ny = (pB.x - pA.x);
  const len = Math.hypot(nx, ny) || 1;
  const w = S * 0.018;
  ctx.save();
  ctx.fillStyle = lerpHex('#f7ead2', '#ffffff', flashRatio);
  ctx.strokeStyle = lerpHex('#2b1a4d', '#ffbe3c', flashRatio);
  ctx.lineWidth = Math.max(1.2, S * 0.005);
  ctx.beginPath();
  ctx.moveTo(pA.x, pA.y);
  ctx.lineTo(cx + (nx / len) * w, cy + (ny / len) * w);
  ctx.lineTo(pB.x, pB.y);
  ctx.lineTo(cx - (nx / len) * w, cy - (ny / len) * w);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// Luminous Translucent Pear-Shaped Glass Hourglass Bulbs (c_01..c_07)
function drawGlassHourglass(ctx, cx, cy, S, roll, pitch, u, flashRatio) {
  const squashY = 0.88 + 0.12 * Math.cos(pitch);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(roll);
  ctx.scale(1, squashY);

  // Ambient glowing magenta-violet aura
  const aura = ctx.createRadialGradient(0, -S * 0.04, S * 0.04, 0, 0, S * 0.62);
  aura.addColorStop(0, `rgba(255, 240, 255, ${0.88 + flashRatio * 0.12})`);
  aura.addColorStop(0.28, `rgba(232, 132, 255, ${0.56 * (1 - flashRatio * 0.3)})`);
  aura.addColorStop(0.58, flashRatio > 0.2 ? `rgba(255, 206, 86, ${0.46 * flashRatio})` : 'rgba(130, 56, 232, 0.34)');
  aura.addColorStop(1, 'rgba(64, 24, 150, 0)');
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, S * 0.62, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const makeBulbPath = (sign) => {
    // sign = -1 (upper bulb), +1 (lower bulb)
    const h = sign * S * 0.50;
    const wMax = S * 0.275;
    const wWaist = S * 0.036;
    ctx.beginPath();
    ctx.moveTo(-wWaist, 0);
    ctx.bezierCurveTo(-wWaist * 1.1, h * 0.18, -wMax, h * 0.34, -wMax * 0.94, h * 0.72);
    ctx.bezierCurveTo(-wMax * 0.88, h * 1.0, -wMax * 0.32, h * 1.06, 0, h * 1.06);
    ctx.bezierCurveTo(wMax * 0.32, h * 1.06, wMax * 0.88, h * 1.0, wMax * 0.94, h * 0.72);
    ctx.bezierCurveTo(wMax, h * 0.34, wWaist * 1.1, h * 0.18, wWaist, 0);
    ctx.closePath();
  };

  // Upper Bulb (incandescent white -> pink-lavender -> violet cosmic glow)
  makeBulbPath(-1);
  const ug = ctx.createRadialGradient(-S * 0.02, -S * 0.16, S * 0.02, 0, -S * 0.26, S * 0.42);
  if (flashRatio < 0.7) {
    ug.addColorStop(0, '#ffffff');
    ug.addColorStop(0.28, lerpHex('#ffd8ff', '#fff8cc', flashRatio));
    ug.addColorStop(0.62, lerpHex('#c468ff', '#ffd66b', flashRatio));
    ug.addColorStop(1, lerpHex('#561da8', '#ffad33', flashRatio));
  } else {
    ug.addColorStop(0, '#ffffff');
    ug.addColorStop(0.6, '#fff2b2');
    ug.addColorStop(1, '#ffcf5c');
  }
  ctx.fillStyle = ug;
  ctx.fill();

  // Lower Bulb (translucent deep royal-violet glass catching falling energy)
  makeBulbPath(1);
  const lg = ctx.createRadialGradient(0, S * 0.16, S * 0.02, 0, S * 0.30, S * 0.42);
  if (flashRatio < 0.7) {
    lg.addColorStop(0, lerpHex('#f5ccff', '#fff8cc', flashRatio));
    lg.addColorStop(0.32, lerpHex('#7c38dc', '#ffd872', flashRatio));
    lg.addColorStop(0.72, lerpHex('#2b1064', '#ffae38', flashRatio));
    lg.addColorStop(1, lerpHex('#1a083e', '#ff9422', flashRatio));
  } else {
    lg.addColorStop(0, '#ffffff');
    lg.addColorStop(0.55, '#fff0ad');
    lg.addColorStop(1, '#ffc850');
  }
  ctx.fillStyle = lg;
  ctx.fill();

  // Luminous falling sand/light stream through the pinched waist
  const streamG = ctx.createLinearGradient(0, -S * 0.08, 0, S * 0.42);
  streamG.addColorStop(0, 'rgba(255,255,255,0.98)');
  streamG.addColorStop(0.5, 'rgba(255,214,255,0.82)');
  streamG.addColorStop(1, 'rgba(220,148,255,0)');
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = streamG;
  ctx.lineWidth = S * 0.024;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -S * 0.06);
  ctx.lineTo(0, S * 0.38);
  ctx.stroke();

  // Glowing waist core burst
  const wg = ctx.createRadialGradient(0, 0, 1, 0, 0, S * 0.14);
  wg.addColorStop(0, 'rgba(255,255,255,1)');
  wg.addColorStop(0.4, 'rgba(255,208,255,0.78)');
  wg.addColorStop(1, 'rgba(196,92,255,0)');
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.arc(0, 0, S * 0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Double-pass crisp Fresnel glass rim + specular highlight arcs on BOTH bulbs
  for (const sign of [-1, 1]) {
    makeBulbPath(sign);
    ctx.strokeStyle = flashRatio > 0.5 ? 'rgba(255, 240, 180, 0.9)' : 'rgba(232, 138, 255, 0.8)';
    ctx.lineWidth = S * 0.024;
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1.8, S * 0.008);
    ctx.stroke();

    // Specular glass sheen curve along left side of each bulb
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = Math.max(1.6, S * 0.012);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-S * 0.16, sign * S * 0.18);
    ctx.quadraticCurveTo(-S * 0.23, sign * S * 0.30, -S * 0.18, sign * S * 0.42);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

// Long-fingered articulated skeletal hand cupping one glass bulb (NOT fused, NOT blocky!)
function drawCradlingHand(ctx, cx, cy, S, roll, pitch, side, u, flashRatio, isBackPalm) {
  const squashY = 0.88 + 0.12 * Math.cos(pitch);
  const openOffset = (u > 0.88) ? easeInCubic((u - 0.88) / 0.12) * 0.22 : 0;
  const boneDark = lerpHex('#1e173f', '#ffbe4a', flashRatio);
  const boneMid = lerpHex('#4e4184', '#ffe28a', flashRatio);
  const boneHi = lerpHex('#8c7ed2', '#fff7cc', flashRatio);
  const ink = lerpHex('#110c24', '#ffae30', flashRatio);
  const jointFill = lerpHex('#efe5ce', '#ffffff', flashRatio);
  const jointShade = lerpHex('#8d7c60', '#ffd66b', flashRatio);
  const rimGlow = lerpHex('#eabfff', '#ffffff', flashRatio);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(roll);
  ctx.scale(1, side * squashY);
  ctx.translate(0, -S * openOffset);

  if (isBackPalm) {
    // Cupped dark-purple back palm resting BEHIND the glass bulb
    ctx.fillStyle = boneDark;
    ctx.strokeStyle = rimGlow;
    ctx.lineWidth = Math.max(1.6, S * 0.008);
    ctx.beginPath();
    ctx.moveTo(-S * 0.26, -S * 0.42);
    ctx.bezierCurveTo(-S * 0.24, -S * 0.62, S * 0.24, -S * 0.62, S * 0.26, -S * 0.42);
    ctx.bezierCurveTo(S * 0.18, -S * 0.32, -S * 0.18, -S * 0.32, -S * 0.26, -S * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    return;
  }

  // 4 LONG, SEPARATED, CURVED ARTICULATED FINGERS wrapping around the glass bulb!
  const drawJoint = (jx, jy, jr) => {
    ctx.fillStyle = jointFill;
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.1, S * 0.0045);
    ctx.beginPath();
    ctx.arc(jx, jy, jr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // crescent shade
    ctx.fillStyle = jointShade;
    ctx.beginPath();
    ctx.arc(jx + jr * 0.18, jy + jr * 0.18, jr * 0.62, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawPhalanx = (x0, y0, x1, y1, w0, w1, pointed) => {
    const dx = x1 - x0, dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    ctx.beginPath();
    ctx.moveTo(x0 - nx * w0, y0 - ny * w0);
    if (pointed) {
      ctx.lineTo(x1, y1);
    } else {
      ctx.lineTo(x1 - nx * w1, y1 - ny * w1);
      ctx.lineTo(x1 + nx * w1, y1 + ny * w1);
    }
    ctx.lineTo(x0 + nx * w0, y0 + ny * w0);
    ctx.closePath();
    ctx.fillStyle = boneDark;
    ctx.fill();
    // Highlight facet on inner-right ridge
    ctx.beginPath();
    ctx.moveTo(x0 + nx * w0 * 0.1, y0 + ny * w0 * 0.1);
    ctx.lineTo(pointed ? x1 : x1 + nx * w1 * 0.1, pointed ? y1 : y1 + ny * w1 * 0.1);
    if (!pointed) ctx.lineTo(x1 + nx * w1, y1 + ny * w1);
    ctx.lineTo(x0 + nx * w0, y0 + ny * w0);
    ctx.closePath();
    ctx.fillStyle = boneMid;
    ctx.fill();
    // Edge bevel highlight
    ctx.strokeStyle = boneHi;
    ctx.lineWidth = Math.max(1, S * 0.004);
    ctx.beginPath();
    ctx.moveTo(x0 + nx * w0 * 0.85, y0 + ny * w0 * 0.85);
    ctx.lineTo(pointed ? x1 : x1 + nx * w1 * 0.85, pointed ? y1 : y1 + ny * w1 * 0.85);
    ctx.stroke();
    // Crisp anime ink outline
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.2, S * 0.0055);
    ctx.beginPath();
    ctx.moveTo(x0 - nx * w0, y0 - ny * w0);
    if (pointed) {
      ctx.lineTo(x1, y1);
    } else {
      ctx.lineTo(x1 - nx * w1, y1 - ny * w1);
      ctx.lineTo(x1 + nx * w1, y1 + ny * w1);
    }
    ctx.lineTo(x0 + nx * w0, y0 + ny * w0);
    ctx.closePath();
    ctx.stroke();
  };

  const fingers = [
    // [wristX, wristY, j1X, j1Y, j2X, j2Y, tipX, tipY, wScale]
    [-0.20, -0.52, -0.28, -0.40, -0.27, -0.27, -0.20, -0.17, 0.92],
    [-0.08, -0.56, -0.13, -0.43, -0.12, -0.28, -0.08, -0.16, 1.0],
    [0.06, -0.56, 0.11, -0.43, 0.11, -0.28, 0.07, -0.17, 0.98],
    [0.19, -0.51, 0.27, -0.39, 0.26, -0.26, 0.19, -0.17, 0.88]
  ];

  // Electric lavender outer rim glow pass behind the 4 fingers
  ctx.save();
  ctx.shadowColor = rimGlow;
  ctx.shadowBlur = S * 0.04;
  ctx.strokeStyle = rimGlow;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [wx, wy, x1, y1, x2, y2, tx, ty, ws] of fingers) {
    ctx.lineWidth = S * 0.072 * ws;
    ctx.beginPath();
    ctx.moveTo(wx * S, wy * S);
    ctx.lineTo(x1 * S, y1 * S);
    ctx.lineTo(x2 * S, y2 * S);
    ctx.lineTo(tx * S, ty * S);
    ctx.stroke();
  }
  ctx.restore();

  // Knuckle-arch wrist bridge
  ctx.fillStyle = boneDark;
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(1.4, S * 0.006);
  ctx.beginPath();
  ctx.moveTo(-S * 0.24, -S * 0.49);
  ctx.quadraticCurveTo(0, -S * 0.65, S * 0.24, -S * 0.49);
  ctx.quadraticCurveTo(0, -S * 0.56, -S * 0.24, -S * 0.49);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Actual crisp faceted phalanges + pale ivory spherical joint balls
  for (const [wx, wy, x1, y1, x2, y2, tx, ty, ws] of fingers) {
    const wA = S * 0.032 * ws, wB = S * 0.027 * ws, wC = S * 0.022 * ws;
    drawPhalanx(wx * S, wy * S, x1 * S, y1 * S, wA, wB, false);
    drawPhalanx(x1 * S, y1 * S, x2 * S, y2 * S, wB, wC, false);
    drawPhalanx(x2 * S, y2 * S, tx * S, ty * S, wC, wC * 0.4, true);
    drawJoint(x1 * S, y1 * S, S * 0.022 * ws);
    drawJoint(x2 * S, y2 * S, S * 0.018 * ws);
  }

  ctx.restore();
}

// Beat 1 (6:34–6:35 / c_00.png): Sculpted interlaced skeletal fists + notched foreground gear arc
function drawClaspedHands(ctx, cx, cy, S, progress, alpha) {
  if (alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);

  const sweep = easeOutCubic(progress);
  // Sweeping foreground champagne-gold notched gear arc closing in from the sides
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.18 + sweep * 0.22);
  const arcR = S * (1.28 - 0.16 * sweep);
  for (const [a0, a1] of [[Math.PI * 0.72, Math.PI * 1.28], [-Math.PI * 0.28, Math.PI * 0.28]]) {
    ctx.strokeStyle = 'rgba(226, 204, 168, 0.92)';
    ctx.lineWidth = S * 0.09;
    ctx.beginPath(); ctx.arc(0, 0, arcR, a0, a1); ctx.stroke();
    // Mechanical gear notches along the arc
    for (let t = 0; t < 7; t++) {
      const a = a0 + (t / 6) * (a1 - a0);
      ctx.strokeStyle = 'rgba(244, 228, 198, 0.95)';
      ctx.lineWidth = S * 0.055;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (arcR - S * 0.04), Math.sin(a) * (arcR - S * 0.04));
      ctx.lineTo(Math.cos(a) * (arcR - S * 0.095), Math.sin(a) * (arcR - S * 0.095));
      ctx.stroke();
    }
    ctx.strokeStyle = '#e8b8ff';
    ctx.lineWidth = Math.max(2, S * 0.012);
    ctx.beginPath(); ctx.arc(0, 0, arcR - S * 0.048, a0, a1); ctx.stroke();
  }
  ctx.restore();

  // Sculpted interlaced skeletal fists (matching c_00.png)
  ctx.save();
  ctx.translate(cx, cy);
  const sc = 1.06 - 0.08 * sweep;
  ctx.scale(sc, sc);
  ctx.rotate(-0.26 + sweep * 0.14);

  const drawKnuckleBall = (kx, ky, kr) => {
    ctx.fillStyle = '#efe4cc';
    ctx.strokeStyle = '#140c2c';
    ctx.lineWidth = Math.max(1.2, S * 0.005);
    ctx.beginPath();
    ctx.arc(kx, ky, kr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#998768';
    ctx.beginPath();
    ctx.arc(kx + kr * 0.22, ky + kr * 0.22, kr * 0.56, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawClaspFinger = (x0, y0, x1, y1, w, rightLight) => {
    const dx = x1 - x0, dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    ctx.beginPath();
    ctx.moveTo(x0 - nx * w, y0 - ny * w);
    ctx.lineTo(x1 - nx * w * 0.86, y1 - ny * w * 0.86);
    ctx.lineTo(x1 + nx * w * 0.86, y1 + ny * w * 0.86);
    ctx.lineTo(x0 + nx * w, y0 + ny * w);
    ctx.closePath();
    ctx.fillStyle = '#241b4e';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x1 + nx * w * (rightLight ? 0.86 : -0.86), y1 + ny * w * (rightLight ? 0.86 : -0.86));
    ctx.lineTo(x0 + nx * w * (rightLight ? 1 : -1), y0 + ny * w * (rightLight ? 1 : -1));
    ctx.closePath();
    ctx.fillStyle = '#534690';
    ctx.fill();
    ctx.strokeStyle = '#110a26';
    ctx.lineWidth = Math.max(1.5, S * 0.0065);
    ctx.beginPath();
    ctx.moveTo(x0 - nx * w, y0 - ny * w);
    ctx.lineTo(x1 - nx * w * 0.86, y1 - ny * w * 0.86);
    ctx.lineTo(x1 + nx * w * 0.86, y1 + ny * w * 0.86);
    ctx.lineTo(x0 + nx * w, y0 + ny * w);
    ctx.closePath();
    ctx.stroke();
  };

  // Sculpted palm silhouette with glowing electric-violet rim
  ctx.save();
  ctx.shadowColor = '#d699ff';
  ctx.shadowBlur = S * 0.065;
  ctx.fillStyle = '#191338';
  ctx.strokeStyle = '#f0c8ff';
  ctx.lineWidth = Math.max(2.5, S * 0.012);
  ctx.beginPath();
  ctx.moveTo(-S * 0.30, S * 0.08);
  ctx.bezierCurveTo(-S * 0.34, -S * 0.14, -S * 0.16, -S * 0.25, S * 0.04, -S * 0.21);
  ctx.bezierCurveTo(S * 0.24, -S * 0.18, S * 0.36, -S * 0.04, S * 0.30, S * 0.14);
  ctx.bezierCurveTo(S * 0.22, S * 0.25, -S * 0.12, S * 0.24, -S * 0.30, S * 0.08);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 4 overlapping diagonal armored fingers of top & bottom clasped hands
  const rows = [
    [-0.22, -0.09, -0.01, -0.16, 0.036, true],
    [-0.17, 0.01, 0.09, -0.09, 0.038, true],
    [-0.10, 0.10, 0.18, -0.01, 0.038, true],
    [-0.01, 0.17, 0.24, 0.08, 0.034, true],
    [0.14, -0.12, -0.12, -0.01, 0.030, false],
    [0.20, -0.03, -0.06, 0.09, 0.032, false]
  ];
  for (const [x0, y0, x1, y1, w, rl] of rows) {
    drawClaspFinger(x0 * S, y0 * S, x1 * S, y1 * S, w * S, rl);
    drawKnuckleBall(x0 * S, y0 * S, S * 0.029);
    drawKnuckleBall(x1 * S, y1 * S, S * 0.025);
  }

  ctx.restore();
  ctx.restore();
}

export function renderHourglass3D(ctx, W, H, tMs, sim, sprites) {
  ctx.clearRect(0, 0, W, H);
  if (tMs < 660 || tMs > 1800) return;

  const cx = W / 2;
  const cy = H / 2;
  const minWH = Math.min(W, H);

  // Beat 1: Clasped Hands (680–850ms, matching 6:34–6:35)
  if (tMs <= 870) {
    const p1 = clamp((tMs - 680) / 150);
    const a1 = smooth(680, 735, tMs) * (1 - smooth(805, 865, tMs));
    drawClaspedHands(ctx, cx, cy, minWH * 0.56, p1, a1);
  }
  if (tMs < 795) return;

  // Beat 2: Pull-Apart Emergence (800–960ms, matching 6:36)
  const pull = easeOutCubic(clamp((tMs - 800) / 150));
  // Beat 3: Camera Pull-Back from close-up 0.56 -> compact jewel centerpiece 0.33 (6:37–6:51)
  const pullBack = easeInOut(clamp((tMs - 900) / 250));
  const uSpin = clamp((tMs - 880) / 680);
  // Beat 4: White-Gold Twelve-Strike Ignition (1460–1780ms, matching 6:52–6:54)
  const flashRatio = smooth(1460, 1590, tMs);
  const burstExpand = 1 + 0.38 * easeInCubic(smooth(1480, 1780, tMs));

  const enterAlpha = smooth(795, 855, tMs);
  const exitAlpha = 1 - smooth(1590, 1790, tMs);
  const masterAlpha = enterAlpha * exitAlpha;
  if (masterAlpha <= 0.005) return;

  const S = minWH * (0.56 * (1 - pullBack) + 0.34 * pullBack) * burstExpand;
  const roll = uSpin < 0.01 ? 0 : (-0.64 * smooth(0, 0.24, uSpin) + 3.45 * smooth(0.18, 1, uSpin));
  const pitch = 0.08 * (1 - pullBack) + (0.48 + 0.24 * Math.sin(uSpin * Math.PI * 1.5)) * pullBack;
  const outerSpin = uSpin * Math.PI * 1.45;
  const innerSpin = -uSpin * Math.PI * 4.4;
  const glassStretchY = 0.22 + 0.78 * pull;
  const handPullY = (1 - pull) * 0.24;

  ctx.save();
  ctx.globalAlpha = masterAlpha;

  // 1. Swirling violet-magenta nebula clouds behind the Hourglass
  for (const w of sim.wisps) {
    const a = w.angle + uSpin * 1.4 * w.speed;
    const x = cx + Math.cos(a) * S * w.dist;
    const y = cy + Math.sin(a) * S * w.dist * 0.8;
    drawSprite(ctx, sprites.violetPlasma, x, y, S * w.size * 1.4, w.spin + a, masterAlpha * (0.48 + flashRatio * 0.22), true);
  }

  // 2. Back palm cradles (pulling apart vertically from center)
  ctx.save();
  ctx.translate(0, handPullY * S);
  drawCradlingHand(ctx, cx, cy, S, roll, pitch, -1, uSpin, flashRatio, true);
  ctx.restore();
  ctx.save();
  ctx.translate(0, -handPullY * S);
  drawCradlingHand(ctx, cx, cy, S, roll, pitch, 1, uSpin, flashRatio, true);
  ctx.restore();

  // 3. BACK half (z < 0) of Outer 16-tooth & Inner 12-tooth 3D cogwheels
  drawCogwheelHalf(ctx, cx, cy, S, {
    teeth: 16, rOut: 0.50, rIn: 0.40, toothDepth: 0.055, thickness: 0.045,
    spin: outerSpin, pitch, roll, frontPass: false, flashRatio
  });
  drawCogwheelHalf(ctx, cx, cy, S, {
    teeth: 12, rOut: 0.16, rIn: 0.105, toothDepth: 0.032, thickness: 0.03,
    spin: innerSpin, pitch, roll, frontPass: false, flashRatio
  });

  // 4. Luminous Translucent Glass Hourglass Bulbs stretching open from pinch
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(roll);
  ctx.scale(1, glassStretchY);
  ctx.rotate(-roll);
  drawGlassHourglass(ctx, 0, 0, S, roll, pitch, uSpin, flashRatio);
  ctx.restore();

  // 5. FRONT half (z >= 0) of Outer 16-tooth & Inner 12-tooth 3D cogwheels + Spindle!
  drawCogwheelHalf(ctx, cx, cy, S, {
    teeth: 12, rOut: 0.16, rIn: 0.105, toothDepth: 0.032, thickness: 0.03,
    spin: innerSpin, pitch, roll, frontPass: true, flashRatio
  });
  drawSpindle(ctx, cx, cy, S, roll, pitch, innerSpin, flashRatio);
  drawCogwheelHalf(ctx, cx, cy, S, {
    teeth: 16, rOut: 0.50, rIn: 0.40, toothDepth: 0.055, thickness: 0.045,
    spin: outerSpin, pitch, roll, frontPass: true, flashRatio
  });

  // 6. FRONT long-fingered articulated skeletal hands cupping both glass bulbs!
  ctx.save();
  ctx.translate(0, handPullY * S);
  drawCradlingHand(ctx, cx, cy, S, roll, pitch, -1, uSpin, flashRatio, false);
  ctx.restore();
  ctx.save();
  ctx.translate(0, -handPullY * S);
  drawCradlingHand(ctx, cx, cy, S, roll, pitch, 1, uSpin, flashRatio, false);
  ctx.restore();

  // 7. Flying cyan-white & gold charging shards (1040–1700ms)
  if (tMs >= 1040 && tMs <= 1700) {
    const st = clamp((tMs - 1040) / 660);
    const sa = smooth(0, 0.2, st) * (1 - smooth(0.75, 1, st));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (const sp of sim.sparks) {
      const a = sp.angle + st * 1.15 * sp.speed;
      const d = sp.dist + st * 0.65 * sp.speed;
      const sx = cx + Math.cos(a) * S * d * 1.3;
      const sy = cy + Math.sin(a) * S * d * 1.05;
      const tx = sx + Math.cos(a) * sp.len;
      const ty = sy + Math.sin(a) * sp.len * 0.85;
      ctx.globalAlpha = sa * (0.55 + 0.45 * Math.sin(tMs * 0.02 + sp.phase));
      ctx.strokeStyle = sp.kind === 'gold' ? '#ffe078' : sp.kind === 'cyan' ? '#7ceeff' : '#d89eff';
      ctx.lineWidth = sp.kind === 'gold' ? 3.2 : 2.2;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore();
}

// =====================================================================
// V2 Volumetric Smoke & Plasma Sprite Engine (Dual-Layer 60fps Canvas)
// =====================================================================
let cachedSprites = null;
export function createVfxSprites() {
  if (cachedSprites) return cachedSprites;

  const makeCanvas = (size) => {
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    return c;
  };

  const paintCloud = (size, seed, blobs, palette) => {
    const c = makeCanvas(size);
    const ctx = c.getContext('2d');
    const r = seeded(seed);
    const half = size / 2;
    for (let i = 0; i < blobs; i++) {
      const ang = r() * Math.PI * 2;
      const dist = Math.sqrt(r()) * half * 0.36;
      const bx = half + Math.cos(ang) * dist;
      const by = half + Math.sin(ang) * dist;
      const br = half * (0.34 + r() * 0.28);
      const g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
      for (const [stop, color] of palette) g.addColorStop(stop, color);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
    return c;
  };

  const inkSmoke = paintCloud(192, 1013, 24, [
    [0, 'rgba(5, 2, 14, 0.42)'],
    [0.45, 'rgba(18, 7, 42, 0.28)'],
    [0.78, 'rgba(42, 14, 92, 0.1)'],
    [1, 'rgba(18, 6, 40, 0)']
  ]);

  const violetPlasma = paintCloud(192, 2029, 20, [
    [0, 'rgba(255, 224, 255, 0.34)'],
    [0.32, 'rgba(196, 92, 255, 0.22)'],
    [0.65, 'rgba(92, 28, 212, 0.08)'],
    [1, 'rgba(44, 12, 128, 0)']
  ]);

  const cobaltPlasma = paintCloud(192, 3049, 20, [
    [0, 'rgba(232, 252, 255, 0.36)'],
    [0.32, 'rgba(72, 168, 255, 0.24)'],
    [0.65, 'rgba(28, 64, 224, 0.08)'],
    [1, 'rgba(14, 28, 128, 0)']
  ]);

  const starFlare = makeCanvas(128);
  {
    const ctx = starFlare.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.22, 'rgba(168,238,255,0.85)');
    g.addColorStop(0.55, 'rgba(176,102,255,0.28)');
    g.addColorStop(1, 'rgba(120,60,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(64, 6); ctx.quadraticCurveTo(67, 61, 122, 64);
    ctx.quadraticCurveTo(67, 67, 64, 122); ctx.quadraticCurveTo(61, 67, 6, 64);
    ctx.quadraticCurveTo(61, 61, 64, 6);
    ctx.fill();
  }

  const ember = makeCanvas(64);
  {
    const ctx = ember.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(220,180,255,0.88)');
    g.addColorStop(0.6, 'rgba(110,190,255,0.32)');
    g.addColorStop(1, 'rgba(110,120,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  }

  const emeraldMist = paintCloud(192, 4057, 22, [
    [0, 'rgba(154, 255, 226, 0.34)'],
    [0.34, 'rgba(42, 216, 184, 0.22)'],
    [0.66, 'rgba(12, 118, 124, 0.09)'],
    [1, 'rgba(6, 56, 68, 0)']
  ]);

  const goldMist = paintCloud(192, 5077, 20, [
    [0, 'rgba(255, 250, 214, 0.36)'],
    [0.32, 'rgba(255, 204, 76, 0.24)'],
    [0.65, 'rgba(204, 126, 24, 0.08)'],
    [1, 'rgba(110, 56, 12, 0)']
  ]);

  const tealShadow = paintCloud(192, 6089, 22, [
    [0, 'rgba(4, 24, 36, 0.40)'],
    [0.42, 'rgba(8, 52, 66, 0.24)'],
    [0.74, 'rgba(14, 88, 92, 0.08)'],
    [1, 'rgba(6, 36, 44, 0)']
  ]);

  const fireflyBokeh = makeCanvas(96);
  {
    const ctx = fireflyBokeh.getContext('2d');
    const g = ctx.createRadialGradient(48, 48, 1, 48, 48, 46);
    g.addColorStop(0, 'rgba(255, 254, 228, 1)');
    g.addColorStop(0.28, 'rgba(220, 255, 130, 0.68)');
    g.addColorStop(0.62, 'rgba(110, 255, 190, 0.22)');
    g.addColorStop(1, 'rgba(48, 180, 140, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 96, 96);
  }

  const paintButterfly = (innerColor, midColor, outerColor, rimColor) => {
    const c = makeCanvas(96);
    const ctx = c.getContext('2d');
    const bloom = ctx.createRadialGradient(48, 48, 2, 48, 48, 44);
    bloom.addColorStop(0, innerColor);
    bloom.addColorStop(0.42, midColor);
    bloom.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, 96, 96);

    const drawHalf = (sign) => {
      ctx.save();
      ctx.translate(48, 48);
      ctx.scale(sign, 1);
      const wg = ctx.createLinearGradient(0, 0, 38, -28);
      wg.addColorStop(0, innerColor);
      wg.addColorStop(0.48, outerColor);
      wg.addColorStop(1, midColor);
      ctx.fillStyle = wg;
      ctx.strokeStyle = rimColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(6, -18, 22, -32, 40, -28);
      ctx.bezierCurveTo(36, -14, 30, -4, 16, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.bezierCurveTo(10, 4, 24, 10, 26, 22);
      ctx.bezierCurveTo(18, 28, 8, 22, 0, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };
    drawHalf(1);
    drawHalf(-1);
    return c;
  };

  const goldButterfly = paintButterfly(
    'rgba(255, 255, 240, 0.96)',
    'rgba(255, 214, 92, 0.45)',
    'rgba(255, 232, 134, 0.92)',
    'rgba(255, 246, 200, 0.95)'
  );
  const aquaButterfly = paintButterfly(
    'rgba(240, 255, 255, 0.96)',
    'rgba(86, 236, 220, 0.45)',
    'rgba(126, 248, 255, 0.92)',
    'rgba(220, 255, 252, 0.95)'
  );

  cachedSprites = {
    inkSmoke, violetPlasma, cobaltPlasma, starFlare, ember,
    emeraldMist, goldMist, tealShadow, fireflyBokeh, goldButterfly, aquaButterfly
  };
  return cachedSprites;
}

export function buildMcSimulation(seed = 8011) {
  const r = seeded(seed);
  const maelstrom = Array.from({ length: 65 }, (_, i) => {
    const arm = i % 5;
    const frac = Math.floor(i / 5) / 12;
    const roll = r();
    const kind = roll < 0.45 ? 'ink' : roll < 0.8 ? 'violet' : 'cobalt';
    return {
      arm,
      baseAngle: (arm / 5) * Math.PI * 2 + frac * 3.1 + (r() - 0.5) * 0.45,
      distNorm: 0.14 + frac * 0.72 + (r() - 0.5) * 0.1,
      sizeNorm: (kind === 'ink' ? 0.34 : 0.3) + r() * 0.24,
      kind,
      rotSpeed: (kind === 'ink' ? 1.55 : 2.15) + r() * 0.75,
      spinOffset: r() * Math.PI * 2,
      layer: i % 4 === 0 ? 'front' : 'back',
      phase: r() * Math.PI * 2
    };
  });

  const billboards = Array.from({ length: 28 }, (_, i) => {
    const roll = r();
    return {
      angle: (i / 28) * Math.PI * 2 + (r() - 0.5) * 0.22,
      distNorm: 0.54 + r() * 0.44,
      sizeNorm: 0.44 + r() * 0.26,
      kind: roll < 0.52 ? 'ink' : roll < 0.82 ? 'violet' : 'cobalt',
      spinOffset: r() * Math.PI * 2,
      rotSpeed: 0.8 + r() * 0.6
    };
  });

  const curtain = Array.from({ length: 24 }, (_, i) => {
    const row = i / 23;
    const roll = r();
    return {
      yNorm: 0.04 + row * 0.92 + (r() - 0.5) * 0.08,
      delayNorm: r() * 0.34,
      sizeNorm: 0.48 + r() * 0.34,
      kind: roll < 0.58 ? 'ink' : roll < 0.86 ? 'violet' : 'cobalt',
      spin: r() * Math.PI * 2
    };
  });

  const embers = Array.from({ length: 112 }, (_, i) => ({
    angle: r() * Math.PI * 2,
    distNorm: 0.14 + r() * 0.88,
    speed: 0.85 + r() * 1.45,
    size: 6 + r() * 16,
    front: i % 3 === 0,
    phase: r() * Math.PI * 2,
    tint: r()
  }));

  return { maelstrom, billboards, curtain, embers };
}

function drawLightning(ctx, x1, y1, x2, y2, seed, color, width, alpha) {
  const r = seeded(seed);
  const segs = 20;
  const pts = [[x1, y1]];
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  for (let i = 1; i < segs; i++) {
    const t = i / segs;
    const env = Math.sin(t * Math.PI);
    const disp = ((r() - 0.5) * 0.2 + (r() - 0.5) * 0.08) * len * env;
    pts.push([x1 + dx * t + nx * disp, y1 + dy * t + ny * disp]);
  }
  pts.push([x2, y2]);

  const strokePath = (w, col, a) => {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = a;
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
    ctx.stroke();
    ctx.restore();
  };
  strokePath(width * 3.8, color, alpha * 0.28);
  strokePath(width * 1.4, color, alpha * 0.65);
  strokePath(width * 0.5, '#ffffff', alpha * 0.92);
}

function drawSprite(ctx, img, x, y, size, rot, alpha, additive) {
  if (alpha <= 0.004 || size <= 1) return;
  ctx.save();
  ctx.globalCompositeOperation = additive ? 'lighter' : 'source-over';
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.drawImage(img, -size / 2, -size / 2, size, size);
  ctx.restore();
}

export function renderMcFrame(backCtx, frontCtx, W, H, tMs, sim, sprites) {
  backCtx.clearRect(0, 0, W, H);
  frontCtx.clearRect(0, 0, W, H);
  if (tMs < 1140 || tMs > 3060) return;

  const cx = W / 2;
  const cy = H / 2;
  const reach = Math.hypot(cx, cy);
  const scaleBase = Math.min(W, H);

  // Master envelope (starts early at 1160 local / 1380 global to blend with Hourglass burst)
  const actIn = smooth(1160, 1420, tMs);
  const inhale = tMs >= 1960 && tMs <= 2100 ? easeInCubic((tMs - 1960) / 140) : (tMs > 2100 ? 1 : 0);
  const blast = tMs > 2100 ? easeOutCubic(clamp((tMs - 2100) / 680)) : 0;
  const stormFadeOut = 1 - smooth(2460, 2860, tMs);
  const stormAlpha = actIn * stormFadeOut;

  // 0. Soft radial deep-indigo/violet atmospheric fog base (blends horizon seamlessly)
  {
    const fg = backCtx.createRadialGradient(cx, cy * 0.92, scaleBase * 0.08, cx, cy, reach * 1.05);
    fg.addColorStop(0, `rgba(92, 46, 196, ${stormAlpha * 0.34})`);
    fg.addColorStop(0.55, `rgba(28, 14, 72, ${stormAlpha * 0.42})`);
    fg.addColorStop(1, `rgba(4, 2, 14, ${stormAlpha * 0.62})`);
    backCtx.fillStyle = fg;
    backCtx.fillRect(0, 0, W, H);
  }

  // Initial violet-gold transition smoke bloom expanding directly out of Hourglass burst
  if (tMs >= 1160 && tMs <= 1620) {
    const bt = clamp((tMs - 1160) / 460);
    const ba = smooth(0, 0.2, bt) * (1 - smooth(0.45, 1, bt));
    drawSprite(backCtx, sprites.violetPlasma, cx, cy, scaleBase * (0.9 + bt * 1.15), bt * 0.6, ba * 0.85, true);
  }

  // 1. Breathing Singularity Halo behind Trailblazer
  {
    const haloR = scaleBase * (0.48 + 0.08 * Math.sin(tMs * 0.007) - inhale * 0.16 + blast * 0.85);
    const g = backCtx.createRadialGradient(cx, cy, haloR * 0.04, cx, cy, haloR);
    const coreOp = clamp(stormAlpha * (0.62 + (tMs > 1960 && tMs < 2240 ? 0.35 : 0)));
    g.addColorStop(0, `rgba(255, 240, 255, ${coreOp * 0.72})`);
    g.addColorStop(0.24, `rgba(176, 86, 255, ${coreOp * 0.56})`);
    g.addColorStop(0.55, `rgba(62, 128, 255, ${coreOp * 0.34})`);
    g.addColorStop(1, 'rgba(32, 16, 110, 0)');
    backCtx.save();
    backCtx.globalCompositeOperation = 'lighter';
    backCtx.fillStyle = g;
    backCtx.fillRect(0, 0, W, H);
    backCtx.restore();
  }

  // 2. 65 Maelstrom Volumetric Clouds (ink first -> plasma lights edges!)
  const drawMaelstromPass = (ctx, isFront, isPlasma) => {
    for (const p of sim.maelstrom) {
      if ((p.layer === 'front') !== isFront) continue;
      const pPlasma = p.kind !== 'ink';
      if (pPlasma !== isPlasma) continue;

      const spin = p.baseAngle + ((tMs - 1240) * 0.001) * p.rotSpeed + blast * 1.45;
      let d = p.distNorm * (1 - 0.16 * smooth(1240, 1960, tMs));
      if (tMs <= 2100) d *= (1 - inhale * 0.44);
      else d = (d * 0.56) + blast * (0.58 + p.distNorm * 0.72);
      const rad = d * reach * 0.88;
      const x = cx + Math.cos(spin) * rad;
      const y = cy + Math.sin(spin) * rad * 0.82;
      const sz = scaleBase * p.sizeNorm * (0.9 + blast * 0.82 - (tMs <= 2100 ? inhale * 0.14 : 0));
      const spr = p.kind === 'ink' ? sprites.inkSmoke : p.kind === 'violet' ? sprites.violetPlasma : sprites.cobaltPlasma;
      const alpha = stormAlpha * (p.kind === 'ink' ? (isFront ? 0.42 : 0.78) : (0.56 + blast * 0.3));
      drawSprite(ctx, spr, x, y, sz, p.spinOffset + spin * 0.6, alpha, isPlasma);
    }
  };
  drawMaelstromPass(backCtx, false, false);
  drawMaelstromPass(backCtx, false, true);

  // 3. Tilted 3D Cosmic Ring & 22 Luminous Beaded Nodes (split back/front)
  const ringAlpha = actIn * (1 - smooth(2320, 2660, tMs));
  if (ringAlpha > 0.01) {
    const rx = scaleBase * (0.44 - (tMs <= 2100 ? inhale * 0.18 : 0) + blast * 0.65);
    const ry = rx * 0.33;
    const tilt = -0.26 + blast * 0.18;
    const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
    const beadCount = 22;

    const drawRingHalf = (ctx, isFront) => {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = isFront ? 'rgba(138, 226, 255, 0.85)' : 'rgba(156, 98, 255, 0.68)';
      ctx.lineWidth = isFront ? 4.5 : 3;
      ctx.globalAlpha = ringAlpha * (isFront ? 0.92 : 0.72);
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const depth = Math.sin(a);
        if ((depth >= 0) !== isFront) { started = false; continue; }
        const lx = Math.cos(a) * rx;
        const ly = depth * ry;
        const px = cx + lx * cosT - ly * sinT;
        const py = cy + lx * sinT + ly * cosT + scaleBase * 0.02;
        if (!started) { ctx.moveTo(px, py); started = true; }
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      for (let i = 0; i < beadCount; i++) {
        const a = (i / beadCount) * Math.PI * 2 + (tMs - 1240) * 0.0022;
        const depth = Math.sin(a);
        if ((depth >= 0) !== isFront) continue;
        const lx = Math.cos(a) * rx;
        const ly = depth * ry;
        const px = cx + lx * cosT - ly * sinT;
        const py = cy + lx * sinT + ly * cosT + scaleBase * 0.02;
        const bSize = (18 + (depth + 1) * 18) * (1 + (tMs > 1960 && tMs < 2240 ? 0.45 : 0));
        drawSprite(ctx, sprites.starFlare, px, py, bSize, a * 0.5, ringAlpha * (0.68 + 0.32 * depth), true);
      }
    };
    drawRingHalf(backCtx, false);
    drawRingHalf(frontCtx, true);
  }

  // 4. Foreground Maelstrom + 28 Perimeter Billows framing the Trailblazer
  drawMaelstromPass(frontCtx, true, false);
  drawMaelstromPass(frontCtx, true, true);
  for (const b of sim.billboards) {
    const spin = b.angle + (tMs - 1240) * 0.0007 * b.rotSpeed;
    const d = (b.distNorm * (tMs <= 2100 ? (1 - inhale * 0.24) : 1 + blast * 0.72));
    const x = cx + Math.cos(spin) * reach * d;
    const y = cy + Math.sin(spin) * reach * d * 0.86;
    const sz = scaleBase * b.sizeNorm * (0.95 + blast * 0.7);
    const spr = b.kind === 'ink' ? sprites.inkSmoke : b.kind === 'violet' ? sprites.violetPlasma : sprites.cobaltPlasma;
    drawSprite(frontCtx, spr, x, y, sz, b.spinOffset + spin, stormAlpha * (b.kind === 'ink' ? 0.62 : 0.48), b.kind !== 'ink');
  }

  // 5. 112 Swirling Glowing Embers
  for (const e of sim.embers) {
    const ctx = e.front ? frontCtx : backCtx;
    const a = e.angle + (tMs - 1240) * 0.0014 * e.speed;
    let d = e.distNorm;
    if (tMs <= 2100) d = Math.max(0.06, d * (1 - 0.35 * smooth(1240, 2100, tMs) - inhale * 0.35));
    else d = d * 0.35 + blast * (0.65 + e.distNorm * 0.85);
    const x = cx + Math.cos(a) * reach * d;
    const y = cy + Math.sin(a) * reach * d * 0.82;
    drawSprite(ctx, sprites.ember, x, y, e.size * (1 + blast * 0.8), 0, stormAlpha * (0.62 + 0.38 * Math.sin(tMs * 0.01 + e.phase)), true);
  }

  // 6. Act III Climax: Simultaneous Singularity Flash + Expanding Plasma Shockwave + Lightning
  if (tMs >= 1980 && tMs <= 2640) {
    const charge = tMs < 2100 ? smooth(1980, 2100, tMs) : 0;
    const flashT = tMs >= 2100 ? clamp((tMs - 2100) / 480) : 0;
    const flashAlpha = Math.max(charge * 0.82, (1 - easeOutCubic(flashT)) * 0.96);

    // Anisotropic bloom
    const fg = frontCtx.createRadialGradient(cx, cy, 4, cx, cy, scaleBase * (0.28 + blast * 0.95));
    fg.addColorStop(0, `rgba(255, 255, 255, ${flashAlpha * 0.88})`);
    fg.addColorStop(0.22, `rgba(220, 148, 255, ${flashAlpha * 0.52})`);
    fg.addColorStop(0.5, `rgba(68, 168, 255, ${flashAlpha * 0.28})`);
    fg.addColorStop(1, 'rgba(30, 12, 90, 0)');
    frontCtx.save();
    frontCtx.globalCompositeOperation = 'lighter';
    frontCtx.fillStyle = fg;
    frontCtx.fillRect(0, 0, W, H);

    // Shockwave ring (soft glowing gradient ring instead of hard hoop)
    if (tMs >= 2100) {
      const sr = scaleBase * (0.1 + easeOutCubic(flashT) * 1.12);
      const rw = sr * 0.26;
      const rg = frontCtx.createRadialGradient(cx, cy, Math.max(1, sr - rw), cx, cy, sr + rw * 0.6);
      const ringOp = (1 - flashT) * 0.85;
      rg.addColorStop(0, 'rgba(130, 80, 255, 0)');
      rg.addColorStop(0.55, `rgba(182, 128, 255, ${ringOp * 0.45})`);
      rg.addColorStop(0.75, `rgba(196, 240, 255, ${ringOp * 0.8})`);
      rg.addColorStop(1, 'rgba(80, 170, 255, 0)');
      frontCtx.fillStyle = rg;
      frontCtx.beginPath();
      frontCtx.arc(cx, cy, sr + rw * 0.6, 0, Math.PI * 2);
      frontCtx.fill();
    }
    frontCtx.restore();

    // Organic tapered anime lightning radiating from the center / slash
    if (tMs >= 2080 && tMs <= 2580) {
      const la = smooth(2080, 2130, tMs) * (1 - smooth(2320, 2580, tMs));
      const flicker = Math.floor(tMs / 55);
      const boltDefs = [
        [0, 0, -0.44, 0.14, '#62d4ff', 2.2],
        [0, 0, 0.45, -0.14, '#7ce8ff', 2.2],
        [-0.04, 0.02, -0.34, -0.26, '#d978ff', 1.8],
        [0.04, -0.02, 0.36, 0.24, '#c880ff', 1.8],
        [0.02, -0.04, -0.14, -0.38, '#7ce8ff', 1.6],
        [-0.02, 0.04, 0.18, 0.34, '#f0a6ff', 1.6]
      ];
      boltDefs.forEach(([x1n, y1n, x2n, y2n, col, w], i) => {
        drawLightning(
          frontCtx,
          cx + x1n * W, cy + y1n * H,
          cx + x2n * W, cy + y2n * H,
          9000 + flicker * 71 + i * 37,
          col, w, la * 0.85
        );
      });
    }
  }

  // 7. Diagonal Finality Light Slash (-11 deg) slicing cleanly through the smoke
  if (tMs >= 2110 && tMs <= 2560) {
    const st = clamp((tMs - 2110) / 450);
    const sAlpha = smooth(0, 0.18, st) * (1 - smooth(0.5, 1, st));
    const len = Math.max(W, H) * (0.9 + st * 0.65);
    const thickness = (1 - smooth(0.25, 1, st)) * 96 + 10;
    frontCtx.save();
    frontCtx.globalCompositeOperation = 'lighter';
    frontCtx.translate(cx, cy);
    frontCtx.rotate(-0.19);
    const sg = frontCtx.createLinearGradient(0, -thickness, 0, thickness);
    sg.addColorStop(0, 'rgba(130, 62, 255, 0)');
    sg.addColorStop(0.32, `rgba(196, 82, 255, ${sAlpha * 0.58})`);
    sg.addColorStop(0.47, `rgba(116, 232, 255, ${sAlpha * 0.88})`);
    sg.addColorStop(0.5, `rgba(255, 255, 255, ${sAlpha})`);
    sg.addColorStop(0.53, `rgba(116, 232, 255, ${sAlpha * 0.88})`);
    sg.addColorStop(0.68, `rgba(196, 82, 255, ${sAlpha * 0.58})`);
    sg.addColorStop(1, 'rgba(130, 62, 255, 0)');
    frontCtx.fillStyle = sg;
    frontCtx.fillRect(-len / 2, -thickness, len, thickness * 2);
    frontCtx.restore();
  }

  // 8. Left-to-Right Volumetric Shadow-Smoke Curtain Wipe unveiling the editor (NO Hearthlorn!)
  if (tMs >= 2180 && tMs <= 2880) {
    const wt = clamp((tMs - 2180) / 700);
    for (const c of sim.curtain) {
      const localT = clamp((wt - c.delayNorm * 0.55) / (1 - c.delayNorm * 0.55));
      if (localT <= 0 || localT >= 1) continue;
      const x = -W * 0.25 + easeInOut(localT) * (W * 1.5);
      const y = c.yNorm * H;
      const sz = scaleBase * c.sizeNorm * (0.95 + localT * 0.5);
      const a = Math.sin(localT * Math.PI) * (c.kind === 'ink' ? 0.68 : 0.48);
      const spr = c.kind === 'ink' ? sprites.inkSmoke : c.kind === 'violet' ? sprites.violetPlasma : sprites.cobaltPlasma;
      drawSprite(frontCtx, spr, x, y, sz, c.spin + localT * 1.1, a, c.kind !== 'ink');
    }
  }
}

// =====================================================================
// Firefly • Afterflare V2 Volumetric Simulation & Renderer (6:17–7:55)
// =====================================================================
export function buildAfSimulation(seed = 1601) {
  const r = seeded(seed);
  const mist = Array.from({ length: 56 }, (_, i) => {
    const roll = r();
    const kind = roll < 0.32 ? 'teal' : roll < 0.74 ? 'emerald' : 'gold';
    return {
      angle: (i / 56) * Math.PI * 2 + (r() - 0.5) * 0.4,
      distNorm: 0.16 + r() * 0.74,
      yBias: (r() - 0.35) * 0.55,
      sizeNorm: (kind === 'teal' ? 0.42 : 0.34) + r() * 0.24,
      kind,
      rotSpeed: (kind === 'teal' ? 0.65 : 1.05) + r() * 0.6,
      spinOffset: r() * Math.PI * 2,
      front: i % 4 === 0,
      phase: r() * Math.PI * 2
    };
  });

  const fireflies = Array.from({ length: 88 }, (_, i) => {
    const big = i % 7 === 0;
    return {
      xNorm: r(),
      yNorm: r(),
      driftX: (r() - 0.5) * 0.08,
      driftY: -0.14 - r() * 0.22,
      angle: r() * Math.PI * 2,
      distNorm: 0.18 + r() * 0.85,
      size: big ? (24 + r() * 24) : (6 + r() * 10),
      front: big || i % 3 === 0,
      phase: r() * Math.PI * 2,
      speed: 1.5 + r() * 2.4
    };
  });

  const flock = Array.from({ length: 22 }, (_, i) => ({
    angle: (i / 22) * Math.PI * 2 + (r() - 0.5) * 0.35,
    speed: 0.75 + r() * 0.75,
    size: 20 + r() * 24,
    gold: r() < 0.55,
    front: i % 3 === 0,
    flapSpeed: 12 + r() * 10,
    phase: r() * Math.PI * 2,
    lift: 0.18 + r() * 0.28
  }));

  return { mist, fireflies, flock };
}

function drawGoldVeins(ctx, cx, cy, radius, progress, alpha) {
  if (alpha <= 0.01 || progress <= 0.01) return;
  const baseAngles = [-2.5, -1.9, -1.25, -0.5, 0.25, 1.05, 1.95];
  baseAngles.forEach((ang, idx) => {
    const r = seeded(7250 + idx * 97);
    const segs = 10;
    const pts = [[cx, cy]];
    let curAng = ang;
    let px = cx, py = cy;
    const stepLen = (radius * progress) / segs;
    for (let s = 1; s <= segs; s++) {
      curAng += (r() - 0.5) * 0.45;
      px += Math.cos(curAng) * stepLen;
      py += Math.sin(curAng) * stepLen;
      pts.push([px, py]);
    }
    const stroke = (w, col, a) => {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = a;
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.stroke();
      ctx.restore();
    };
    stroke(7.5, 'rgba(255, 198, 64, 1)', alpha * 0.25);
    stroke(3.2, 'rgba(255, 224, 118, 1)', alpha * 0.65);
    stroke(1.2, '#ffffff', alpha * 0.92);
  });
}

export function renderAfFrame(backCtx, frontCtx, W, H, tMs, sim, sprites) {
  backCtx.clearRect(0, 0, W, H);
  frontCtx.clearRect(0, 0, W, H);
  if (tMs < 1140 || tMs > 3220) return;

  const cx = W / 2;
  const cy = H / 2;
  const reach = Math.hypot(cx, cy);
  const scaleBase = Math.min(W, H);

  const actIn = smooth(1160, 1440, tMs);
  const inhale = tMs >= 2040 && tMs <= 2200 ? easeInCubic((tMs - 2040) / 160) : (tMs > 2200 ? 1 : 0);
  const burst = tMs > 2200 ? easeOutCubic(clamp((tMs - 2200) / 760)) : 0;
  const fadeOut = 1 - smooth(2680, 3080, tMs);
  const masterAlpha = actIn * fadeOut;

  // 0. Dreamy emerald-teal-midnight atmospheric fog layer (no flat cardboard cutouts!)
  {
    const topVig = backCtx.createRadialGradient(cx, cy * 0.95, scaleBase * 0.14, cx, cy, reach * 1.08);
    topVig.addColorStop(0, `rgba(28, 128, 122, ${masterAlpha * 0.28})`);
    topVig.addColorStop(0.58, `rgba(8, 34, 58, ${masterAlpha * 0.44})`);
    topVig.addColorStop(1, `rgba(2, 12, 26, ${masterAlpha * 0.68})`);
    backCtx.fillStyle = topVig;
    backCtx.fillRect(0, 0, W, H);

    const lowFog = backCtx.createLinearGradient(0, H * 0.48, 0, H);
    lowFog.addColorStop(0, 'rgba(18, 118, 116, 0)');
    lowFog.addColorStop(0.6, `rgba(28, 168, 152, ${masterAlpha * 0.28})`);
    lowFog.addColorStop(1, `rgba(8, 72, 78, ${masterAlpha * 0.48})`);
    backCtx.fillStyle = lowFog;
    backCtx.fillRect(0, H * 0.48, W, H * 0.52);
  }

  // Initial warm golden-emerald bloom catching the baton from the Hourglass flash
  if (tMs >= 1160 && tMs <= 1600) {
    const bt = clamp((tMs - 1160) / 440);
    const ba = smooth(0, 0.22, bt) * (1 - smooth(0.45, 1, bt));
    drawSprite(backCtx, sprites.emeraldMist, cx, cy, scaleBase * (0.95 + bt * 1.15), bt * 0.5, ba * 0.85, true);
    drawSprite(backCtx, sprites.goldMist, cx, cy, scaleBase * (0.72 + bt * 0.9), -bt * 0.4, ba * 0.68, true);
  }

  // 1. Soft Emerald-Aqua Glow Pool & Rainbow Moon Halo Arc (backCanvas)
  {
    const poolR = scaleBase * (0.58 + burst * 0.42);
    const pg = backCtx.createRadialGradient(cx, cy + scaleBase * 0.14, poolR * 0.04, cx, cy + scaleBase * 0.14, poolR);
    pg.addColorStop(0, `rgba(148, 255, 224, ${masterAlpha * 0.42})`);
    pg.addColorStop(0.42, `rgba(42, 206, 186, ${masterAlpha * 0.24})`);
    pg.addColorStop(1, 'rgba(10, 62, 68, 0)');
    backCtx.save();
    backCtx.globalCompositeOperation = 'lighter';
    backCtx.fillStyle = pg;
    backCtx.fillRect(0, 0, W, H);

    // Subtle rainbow moon halo arc echoing 1601.webp
    const arcR = scaleBase * (0.48 + burst * 0.28);
    const arcAlpha = masterAlpha * 0.22;
    for (const [dr, col, lw] of [[-12, 'rgba(255, 198, 224, 1)', 14], [0, 'rgba(154, 255, 228, 1)', 18], [14, 'rgba(255, 240, 178, 1)', 12]]) {
      backCtx.strokeStyle = col;
      backCtx.lineWidth = lw;
      backCtx.globalAlpha = arcAlpha;
      backCtx.beginPath();
      backCtx.arc(cx, cy + scaleBase * 0.16, arcR + dr, Math.PI * 1.12, Math.PI * 1.88);
      backCtx.stroke();
    }
    backCtx.restore();
  }

  // 2. Cathedral Moonlight Shaft descending over Firefly (Act III, 7:49–7:53)
  if (tMs >= 2160 && tMs <= 3060) {
    const sa = smooth(2160, 2360, tMs) * (1 - smooth(2720, 3060, tMs));
    backCtx.save();
    backCtx.globalCompositeOperation = 'lighter';
    backCtx.translate(cx, -H * 0.08);
    backCtx.rotate(0.08);
    const bw = scaleBase * 0.72;
    const sg = backCtx.createLinearGradient(0, 0, 0, H * 1.2);
    sg.addColorStop(0, `rgba(255, 248, 210, ${sa * 0.42})`);
    sg.addColorStop(0.45, `rgba(148, 255, 232, ${sa * 0.24})`);
    sg.addColorStop(1, 'rgba(42, 180, 170, 0)');
    backCtx.fillStyle = sg;
    backCtx.beginPath();
    backCtx.moveTo(-bw * 0.28, 0);
    backCtx.lineTo(bw * 0.28, 0);
    backCtx.lineTo(bw * 0.72, H * 1.2);
    backCtx.lineTo(-bw * 0.72, H * 1.2);
    backCtx.closePath();
    backCtx.fill();
    backCtx.restore();
  }

  // 3. 56 Swirling Emerald / Gold / Teal Volumetric Mist Clouds
  const drawMist = (ctx, isFront, isGlow) => {
    for (const m of sim.mist) {
      if (m.front !== isFront) continue;
      const mGlow = m.kind !== 'teal';
      if (mGlow !== isGlow) continue;
      const spin = m.angle + ((tMs - 1240) * 0.00085) * m.rotSpeed + burst * 1.35;
      let d = m.distNorm;
      if (tMs <= 2200) d *= (1 - inhale * 0.34);
      else d = d * 0.66 + burst * (0.62 + m.distNorm * 0.68);
      const x = cx + Math.cos(spin) * reach * d;
      const y = cy + Math.sin(spin) * reach * d * 0.78 + m.yBias * scaleBase * (tMs <= 2200 ? 0.4 : 0.15);
      const sz = scaleBase * m.sizeNorm * (0.94 + burst * 0.75);
      const spr = m.kind === 'teal' ? sprites.tealShadow : m.kind === 'emerald' ? sprites.emeraldMist : sprites.goldMist;
      const a = masterAlpha * (m.kind === 'teal' ? (isFront ? 0.34 : 0.56) : (0.5 + burst * 0.28));
      drawSprite(ctx, spr, x, y, sz, m.spinOffset + spin * 0.5, a, isGlow);
    }
  };
  drawMist(backCtx, false, false);
  drawMist(backCtx, false, true);
  drawMist(frontCtx, true, false);
  drawMist(frontCtx, true, true);

  // 4. 88 Bioluminescent Firefly Bokeh Orbs
  for (const o of sim.fireflies) {
    const ctx = o.front ? frontCtx : backCtx;
    let x, y;
    if (tMs <= 2200) {
      const dt = (tMs - 1240) * 0.001;
      x = ((o.xNorm + o.driftX * dt + Math.sin(dt * 1.6 + o.phase) * 0.02 + 1) % 1) * W;
      y = ((o.yNorm + o.driftY * dt + 1) % 1) * H;
    } else {
      const a = o.angle + burst * 1.1;
      const d = o.distNorm * 0.55 + burst * (0.55 + o.distNorm * 0.85);
      x = cx + Math.cos(a) * reach * d;
      y = cy + Math.sin(a) * reach * d * 0.82;
    }
    const pulse = 0.58 + 0.42 * Math.sin(tMs * 0.006 * o.speed + o.phase);
    drawSprite(ctx, sprites.fireflyBokeh, x, y, o.size * (1 + burst * 0.45), 0, masterAlpha * pulse * (o.size > 20 ? 0.48 : 0.88), true);
  }

  // 5. Hero Golden Butterfly + Silky Volumetric Ribbon Trail (1320–2080ms)
  if (tMs >= 1320 && tMs <= 2120) {
    const bt = clamp((tMs - 1320) / 760);
    const settle = u => 1 - (1 - u) ** 1.7;
    const trailAlpha = smooth(0, 0.1, bt) * (1 - smooth(0.9, 1, bt));
    const samples = 28;
    const trailPts = [];
    for (let i = 0; i <= samples; i++) {
      const u = Math.max(0, bt - (1 - i / samples) * 0.36);
      const [px, py] = flightPath(settle(u));
      trailPts.push([cx + px * reach * 0.78, cy + py * reach * 0.78]);
    }

    for (let i = 1; i <= samples; i++) {
      const fSeg = i / samples;
      const [x0, y0] = trailPts[i - 1];
      const [x1, y1] = trailPts[i];
      frontCtx.save();
      frontCtx.globalCompositeOperation = 'lighter';
      frontCtx.lineCap = 'round';
      // Outer golden ribbon
      frontCtx.globalAlpha = trailAlpha * (0.04 + 0.34 * fSeg * fSeg);
      frontCtx.strokeStyle = 'rgba(255, 208, 82, 1)';
      frontCtx.lineWidth = 2 + 26 * fSeg;
      frontCtx.beginPath(); frontCtx.moveTo(x0, y0); frontCtx.lineTo(x1, y1); frontCtx.stroke();
      // Inner emerald-white silk core
      frontCtx.globalAlpha = trailAlpha * (0.08 + 0.85 * fSeg * fSeg);
      frontCtx.strokeStyle = fSeg > 0.65 ? '#fffbe4' : 'rgba(138, 255, 224, 1)';
      frontCtx.lineWidth = 1 + 6 * fSeg;
      frontCtx.beginPath(); frontCtx.moveTo(x0, y0); frontCtx.lineTo(x1, y1); frontCtx.stroke();
      frontCtx.restore();
    }

    // Stardust motes along the ribbon
    for (let i = 4; i < samples; i += 4) {
      const [sx, sy] = trailPts[i];
      drawSprite(frontCtx, sprites.fireflyBokeh, sx, sy, 14 + (i / samples) * 14, 0, trailAlpha * (i / samples) * 0.7, true);
    }

    const [hx, hy] = trailPts[trailPts.length - 1];
    const bScale = (1.15 - 0.55 * bt) * (scaleBase / 11);
    const flap = 0.35 + 0.65 * Math.abs(Math.sin(tMs * 0.022));
    drawSprite(frontCtx, sprites.starFlare, hx, hy, bScale * 1.45, bt * 0.8, trailAlpha * 0.82, true);
    frontCtx.save();
    frontCtx.globalCompositeOperation = 'lighter';
    frontCtx.globalAlpha = clamp(trailAlpha);
    frontCtx.translate(hx, hy);
    frontCtx.rotate(-0.2 + bt * 0.35);
    frontCtx.scale(flap, 1);
    frontCtx.drawImage(sprites.goldButterfly, -bScale / 2, -bScale / 2, bScale, bScale);
    frontCtx.restore();
  }

  // 6. Heart Ignition & Golden Light Veins (2000–2360ms, matching 7:25–7:29)
  if (tMs >= 2000 && tMs <= 2380) {
    const ht = clamp((tMs - 2000) / 380);
    const ha = smooth(0, 0.28, ht) * (1 - smooth(0.55, 1, ht));
    const heartY = cy + scaleBase * 0.03;
    const hg = frontCtx.createRadialGradient(cx, heartY, 2, cx, heartY, scaleBase * (0.2 + ht * 0.32));
    hg.addColorStop(0, `rgba(255, 255, 232, ${ha * 0.92})`);
    hg.addColorStop(0.32, `rgba(255, 218, 92, ${ha * 0.56})`);
    hg.addColorStop(0.68, `rgba(110, 255, 206, ${ha * 0.28})`);
    hg.addColorStop(1, 'rgba(30, 140, 120, 0)');
    frontCtx.save();
    frontCtx.globalCompositeOperation = 'lighter';
    frontCtx.fillStyle = hg;
    frontCtx.fillRect(0, 0, W, H);
    frontCtx.restore();
    drawGoldVeins(frontCtx, cx, heartY, scaleBase * 0.2, easeOutCubic(Math.min(1, ht * 1.4)), ha * 0.55);
  }

  // 7. Act III Climax: Simultaneous Emerald-Gold Vortex Ring & Radial Light Rays (2200–2820ms, 7:45)
  if (tMs >= 2180 && tMs <= 2840) {
    const vt = clamp((tMs - 2180) / 660);
    const va = smooth(0, 0.14, vt) * (1 - smooth(0.42, 1, vt));
    const sr = scaleBase * (0.12 + easeOutCubic(vt) * 1.16);
    const rw = sr * 0.28;
    frontCtx.save();
    frontCtx.globalCompositeOperation = 'lighter';
    const rg = frontCtx.createRadialGradient(cx, cy, Math.max(1, sr - rw), cx, cy, sr + rw * 0.65);
    rg.addColorStop(0, 'rgba(64, 214, 184, 0)');
    rg.addColorStop(0.5, `rgba(104, 255, 208, ${va * 0.48})`);
    rg.addColorStop(0.76, `rgba(255, 232, 134, ${va * 0.78})`);
    rg.addColorStop(1, 'rgba(255, 198, 72, 0)');
    frontCtx.fillStyle = rg;
    frontCtx.beginPath();
    frontCtx.arc(cx, cy, sr + rw * 0.65, 0, Math.PI * 2);
    frontCtx.fill();

    // Soft golden-mint fan rays
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + vt * 0.55;
      frontCtx.save();
      frontCtx.translate(cx, cy);
      frontCtx.rotate(a);
      const rayG = frontCtx.createLinearGradient(0, 0, scaleBase * 0.85, 0);
      rayG.addColorStop(0, `rgba(255, 244, 192, ${va * 0.34})`);
      rayG.addColorStop(0.5, `rgba(116, 255, 212, ${va * 0.18})`);
      rayG.addColorStop(1, 'rgba(40, 180, 160, 0)');
      frontCtx.fillStyle = rayG;
      frontCtx.beginPath();
      frontCtx.moveTo(0, -10);
      frontCtx.lineTo(scaleBase * 0.85, -52);
      frontCtx.lineTo(scaleBase * 0.85, 52);
      frontCtx.lineTo(0, 10);
      frontCtx.closePath();
      frontCtx.fill();
      frontCtx.restore();
    }
    frontCtx.restore();
  }

  // 8. Ascending Flock of 22 Glowing Golden & Aqua Butterflies (2220–3100ms, 7:49–7:53)
  if (tMs >= 2200 && tMs <= 3120) {
    const ft = clamp((tMs - 2200) / 920);
    const flockAlpha = smooth(0, 0.14, ft) * (1 - smooth(0.68, 1, ft));
    for (const b of sim.flock) {
      const ctx = b.front ? frontCtx : backCtx;
      const a = b.angle + ft * 0.75 * b.speed;
      const d = 0.08 + easeOutCubic(ft) * (0.62 + b.speed * 0.42);
      const bx = cx + Math.cos(a) * reach * d;
      const by = cy + Math.sin(a) * reach * d * 0.72 - ft * scaleBase * b.lift;
      const flap = 0.3 + 0.7 * Math.abs(Math.sin(tMs * 0.001 * b.flapSpeed + b.phase));
      const bSz = b.size * (0.75 + ft * 0.65);
      const img = b.gold ? sprites.goldButterfly : sprites.aquaButterfly;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = clamp(flockAlpha * (b.front ? 0.96 : 0.72));
      ctx.translate(bx, by);
      ctx.rotate(Math.sin(ft * 4 + b.phase) * 0.25);
      ctx.scale(flap, 1);
      ctx.drawImage(img, -bSz / 2, -bSz / 2, bSz, bSz);
      ctx.restore();
    }
  }
}
