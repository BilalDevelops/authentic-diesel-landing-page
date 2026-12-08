/**
 * Generates the placeholder artwork in /public/images and the app icons in
 * /src/app from /public/logo.png.
 *
 *   bun scripts/generate-assets.mjs            # icons + any missing placeholder
 *   bun scripts/generate-assets.mjs --force    # also overwrite placeholders
 *
 * The placeholders are blueprint-style illustrations, so the page looks finished
 * before real photos arrive. Replace them with real photos of the shop using the
 * SAME file names. See README.md, section "Images".
 */
import sharp from "sharp";
import { existsSync } from "node:fs";
import { writeFile } from "node:fs/promises";

const force = process.argv.includes("--force");
const NAVY = "#0A1F44";
const LINE = "#7DD3FC";

/* ---------- drawing helpers ---------- */

const grid = (w, h, step = 48) => {
  let s = "";
  for (let x = 0; x <= w; x += step)
    s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${LINE}" stroke-opacity="${x % (step * 4) === 0 ? 0.09 : 0.04}"/>`;
  for (let y = 0; y <= h; y += step)
    s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${LINE}" stroke-opacity="${y % (step * 4) === 0 ? 0.09 : 0.04}"/>`;
  return s;
};

const base = (w, h, inner, { from = NAVY, to = "#163a7a" } = {}) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="lamp" cx="0.5" cy="0" r="1">
      <stop offset="0" stop-color="#E0F2FE" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#E0F2FE" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#38BDF8" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  ${grid(w, h)}
  ${inner}
</svg>`;

const wheel = (cx, cy, r) => `
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${NAVY}" stroke="${LINE}" stroke-width="4"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="none" stroke="${LINE}" stroke-width="3" stroke-opacity="0.8"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.14}" fill="${LINE}"/>`;

/** Conventional semi truck + trailer, facing left. Local box ~1000 x 340. */
const semi = (x, y, s, { trailer = true } = {}) => `
<g transform="translate(${x} ${y}) scale(${s})" fill="rgba(125,211,252,0.06)" stroke="${LINE}" stroke-width="4" stroke-linejoin="round">
  ${trailer ? `<rect x="345" y="40" width="640" height="236" rx="6"/>
  <line x1="345" y1="250" x2="985" y2="250" stroke-opacity="0.5"/>
  ${Array.from({ length: 9 }, (_, i) => `<line x1="${410 + i * 64}" y1="40" x2="${410 + i * 64}" y2="250" stroke-opacity="0.18"/>`).join("")}
  <rect x="380" y="276" width="70" height="26" stroke-opacity="0.6"/>` : ""}
  <path d="M30 296 L30 196 Q36 176 62 172 L172 160 L172 296 Z"/>
  <path d="M172 296 L172 84 Q174 64 198 62 L318 62 Q334 64 336 84 L336 296 Z"/>
  <path d="M192 96 L296 96 L296 158 L192 158 Z" fill="rgba(125,211,252,0.18)"/>
  <rect x="30" y="200" width="16" height="84" fill="rgba(125,211,252,0.25)"/>
  <rect x="306" y="0" width="12" height="64" fill="rgba(125,211,252,0.2)"/>
  <line x1="200" y1="190" x2="320" y2="190" stroke-opacity="0.5"/>
  <line x1="20" y1="296" x2="${trailer ? 985 : 360}" y2="296"/>
  ${wheel(100, 300, 40)}${wheel(250, 300, 40)}${wheel(338, 300, 40)}
  ${trailer ? wheel(820, 300, 40) + wheel(910, 300, 40) : ""}
</g>`;

/** Service pickup with utility body, facing left. Local box ~900 x 320. */
const serviceTruck = (x, y, s) => `
<g transform="translate(${x} ${y}) scale(${s})" fill="rgba(125,211,252,0.06)" stroke="${LINE}" stroke-width="4" stroke-linejoin="round">
  <path d="M30 250 L30 180 Q35 160 60 155 L200 145 L250 90 Q258 80 272 80 L380 80 L392 250 Z"/>
  <path d="M262 100 L370 100 L372 150 L228 150 Z" fill="rgba(125,211,252,0.18)"/>
  <rect x="290" y="66" width="72" height="12" rx="3" fill="rgba(125,211,252,0.35)"/>
  <rect x="396" y="110" width="470" height="140" rx="4"/>
  ${[0, 1, 2, 3].map((i) => `<rect x="${406 + i * 115}" y="122" width="103" height="116" rx="3" stroke-opacity="0.45"/><line x1="${440 + i * 115}" y1="180" x2="${474 + i * 115}" y2="180" stroke-opacity="0.8"/>`).join("")}
  <line x1="396" y1="92" x2="866" y2="92"/>
  ${[410, 630, 850].map((px) => `<line x1="${px}" y1="92" x2="${px}" y2="110"/>`).join("")}
  <line x1="20" y1="250" x2="880" y2="250"/>
  ${wheel(150, 258, 44)}${wheel(730, 258, 44)}
</g>`;

/* ---------- compositions ---------- */

const hero = () => {
  const w = 1920, h = 1080;
  // Shop bay: door opening on the right, roll-up door slats at the top.
  const bay = `
    <rect x="620" y="120" width="1240" height="800" fill="rgba(10,31,68,0.55)" stroke="${LINE}" stroke-opacity="0.35" stroke-width="6"/>
    ${Array.from({ length: 7 }, (_, i) => `<line x1="620" y1="${150 + i * 26}" x2="1860" y2="${150 + i * 26}" stroke="${LINE}" stroke-opacity="${0.28 - i * 0.03}" stroke-width="3"/>`).join("")}
    <rect x="740" y="120" width="300" height="340" fill="url(#lamp)"/>
    <rect x="1340" y="120" width="300" height="340" fill="url(#lamp)"/>
    ${Array.from({ length: 9 }, (_, i) => `<line x1="${1240}" y1="920" x2="${620 + i * 155}" y2="1080" stroke="${LINE}" stroke-opacity="0.08" stroke-width="2"/>`).join("")}
    <line x1="0" y1="920" x2="${w}" y2="920" stroke="${LINE}" stroke-opacity="0.35" stroke-width="3"/>
    <ellipse cx="1250" cy="925" rx="620" ry="34" fill="url(#glow)"/>`;
  return base(w, h, bay + semi(700, 540, 1.12));
};

const technician = () => {
  const w = 1200, h = 900;
  const dial = (cx, cy, r, a) => `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(10,31,68,0.6)" stroke="${LINE}" stroke-width="4"/>
    ${Array.from({ length: 11 }, (_, i) => {
      const t = Math.PI * (0.8 + i * 0.14);
      return `<line x1="${cx + Math.cos(t) * r * 0.78}" y1="${cy + Math.sin(t) * r * 0.78}" x2="${cx + Math.cos(t) * r * 0.92}" y2="${cy + Math.sin(t) * r * 0.92}" stroke="${LINE}" stroke-width="3"/>`;
    }).join("")}
    <line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(a) * r * 0.7}" y2="${cy + Math.sin(a) * r * 0.7}" stroke="#E0F2FE" stroke-width="5" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="8" fill="${LINE}"/>`;
  const wave = Array.from({ length: 60 }, (_, i) => {
    const x = 250 + i * 11.5;
    const y = 470 + Math.sin(i * 0.55) * 38 + Math.sin(i * 1.9) * 12;
    return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  const inner = `
    <ellipse cx="600" cy="420" rx="520" ry="380" fill="url(#glow)"/>
    <rect x="200" y="140" width="800" height="520" rx="28" fill="rgba(10,31,68,0.7)" stroke="${LINE}" stroke-width="6"/>
    <rect x="232" y="172" width="736" height="456" rx="14" fill="rgba(125,211,252,0.05)" stroke="${LINE}" stroke-opacity="0.4" stroke-width="3"/>
    ${dial(360, 300, 92, Math.PI * 1.55)}${dial(600, 300, 92, Math.PI * 1.85)}${dial(840, 300, 92, Math.PI * 1.25)}
    <line x1="250" y1="420" x2="950" y2="420" stroke="${LINE}" stroke-opacity="0.2" stroke-width="2"/>
    <path d="${wave}" fill="none" stroke="#E0F2FE" stroke-width="4" stroke-linejoin="round"/>
    <line x1="250" y1="560" x2="950" y2="560" stroke="${LINE}" stroke-opacity="0.2" stroke-width="2"/>
    <rect x="250" y="580" width="180" height="26" rx="6" fill="rgba(125,211,252,0.35)"/>
    <rect x="450" y="580" width="120" height="26" rx="6" fill="rgba(125,211,252,0.18)"/>
    <path d="M600 660 C 600 760, 860 720, 900 820" fill="none" stroke="${LINE}" stroke-width="10" stroke-linecap="round"/>
    <rect x="860" y="800" width="110" height="70" rx="10" fill="${NAVY}" stroke="${LINE}" stroke-width="5"/>
    ${[0, 1, 2, 3, 4].map((i) => `<circle cx="${880 + i * 17}" cy="835" r="4" fill="${LINE}"/>`).join("")}`;
  return base(w, h, inner);
};

const shopExterior = () => {
  const w = 1200, h = 800;
  const inner = `
    <path d="M90 640 L90 260 L600 150 L1110 260 L1110 640 Z" fill="rgba(10,31,68,0.6)" stroke="${LINE}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="410" y="210" width="380" height="64" rx="6" fill="rgba(125,211,252,0.16)" stroke="${LINE}" stroke-width="3"/>
    ${[160, 640].map((bx) => `
      <rect x="${bx}" y="330" width="400" height="310" fill="rgba(10,31,68,0.8)" stroke="${LINE}" stroke-width="4"/>
      ${Array.from({ length: 6 }, (_, i) => `<line x1="${bx}" y1="${350 + i * 22}" x2="${bx + 400}" y2="${350 + i * 22}" stroke="${LINE}" stroke-opacity="${0.35 - i * 0.04}" stroke-width="3"/>`).join("")}
      <rect x="${bx + 40}" y="330" width="320" height="200" fill="url(#lamp)"/>`).join("")}
    <line x1="0" y1="640" x2="${w}" y2="640" stroke="${LINE}" stroke-opacity="0.5" stroke-width="3"/>
    ${Array.from({ length: 8 }, (_, i) => `<line x1="${60 + i * 150}" y1="700" x2="${130 + i * 150}" y2="700" stroke="${LINE}" stroke-opacity="0.25" stroke-width="6"/>`).join("")}
    ${semi(660, 418, 0.62, { trailer: false })}`;
  return base(w, h, inner);
};

const mobileService = () => {
  const w = 1600, h = 900;
  const inner = `
    <ellipse cx="800" cy="700" rx="760" ry="60" fill="url(#glow)"/>
    <line x1="0" y1="690" x2="${w}" y2="690" stroke="${LINE}" stroke-opacity="0.45" stroke-width="3"/>
    ${Array.from({ length: 10 }, (_, i) => `<line x1="${i * 170}" y1="780" x2="${i * 170 + 90}" y2="780" stroke="${LINE}" stroke-opacity="0.25" stroke-width="8"/>`).join("")}
    ${serviceTruck(300, 330, 1.1)}`;
  return base(w, h, inner);
};

/* ---------- writers ---------- */

const images = [
  ["public/images/hero-diesel-truck.jpg", hero],
  ["public/images/technician-diagnostics.jpg", technician],
  ["public/images/shop-exterior.jpg", shopExterior],
  ["public/images/mobile-service-truck.jpg", mobileService],
];

for (const [file, draw] of images) {
  if (existsSync(file) && !force) {
    console.log(`skip   ${file} (exists; use --force to overwrite)`);
    continue;
  }
  await sharp(Buffer.from(draw())).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  console.log(`wrote  ${file}`);
}

/* ---------- icons from the logo ---------- */

const logo = "public/logo.png";
const square = (size, background) =>
  sharp(logo)
    .resize(size, size, { fit: "contain", background: background ?? { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

await writeFile("src/app/icon.png", await square(512));
console.log("wrote  src/app/icon.png");

// Apple touch icons cannot be transparent: put the logo on white with padding.
const inner = await sharp(logo).resize(150, 150, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#FFFFFF" } })
  .composite([{ input: inner, gravity: "center" }])
  .png()
  .toFile("src/app/apple-icon.png");
console.log("wrote  src/app/apple-icon.png");

// favicon.ico with PNG-encoded 16/32/48 px entries.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => square(s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
await writeFile("src/app/favicon.ico", Buffer.concat([header, ...pngs]));
console.log("wrote  src/app/favicon.ico");
