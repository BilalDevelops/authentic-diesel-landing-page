/**
 * Converts the site's source images into compressed WebP files.
 *
 * The site is a static export (`output: "export"`), so Next.js does NOT resize or
 * convert images at request time. The browser downloads exactly the file the page
 * points to, which is why we pre-build right-sized WebP versions here.
 *
 * Run after replacing any source photo:   bun scripts/optimize-images.mjs
 * (works with `node scripts/optimize-images.mjs` too). Then rebuild.
 *
 * Sources stay where they are; outputs are written next to them in public/.
 * If a new photo has a different aspect ratio, update width/height in the
 * `images` object in src/content/site.ts.
 */
import sharp from "sharp";
import { stat } from "node:fs/promises";

const QUALITY = 75;

/** [source, output, width] — height follows the source's aspect ratio. */
const JOBS = [
  // Hero background: desktop, laptop and mobile sizes (see HeroBackground)
  ["public/images/hero-diesel-truck.jpg", "public/images/hero-diesel-truck.webp", 1920],
  ["public/images/hero-diesel-truck.jpg", "public/images/hero-diesel-truck-1280.webp", 1280],
  ["public/images/hero-diesel-truck.jpg", "public/images/hero-diesel-truck-768.webp", 768],
  // "Under one roof" photo
  ["public/repair_guy.png", "public/images/repair-guy.webp", 1170],
  // Map preview and CTA banner background
  ["public/images/shop-exterior.jpg", "public/images/shop-exterior.webp", 1200],
  ["public/images/mobile-service-truck.jpg", "public/images/mobile-service-truck.webp", 1600],
  // Logo: shown at most ~73px wide, so 200px covers high-density screens
  ["public/logo.png", "public/logo.webp", 200],
];

const kb = async (file) => `${Math.round((await stat(file)).size / 1024)} KB`;

for (const [src, out, width] of JOBS) {
  const info = await sharp(src)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6, alphaQuality: 90 })
    .toFile(out);
  console.log(`${src} (${await kb(src)}) -> ${out}  ${info.width}x${info.height}, ${await kb(out)}`);
}
