# Authentic Diesel Services: Google Ads landing page

A single, fast, SEO-optimized landing page for **Authentic Diesel Services**
(diesel repair, 7799 Pine Forest Road, Pensacola, FL · 850-972-9646). It is the
destination for Google Ads, and every section pushes the visitor to **Call Now**
(`tel:+18509729646`) or **Book Now** (the service request form on the main site).

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4, built as a **fully static
  export**: plain HTML/CSS/JS in `out/`, no Node.js server needed
- No forms, no carousels, no animation libraries, no tracking scripts. Client JS is only
  the header menu, the stat counter, the map click-to-load and the floating call button.
- Lighthouse, measured on the static `out/` folder served with gzip:
  - mobile: Performance 94–95, Accessibility 100, Best Practices 100, SEO 100
  - desktop: 100 in all four categories

## Quick start

This project uses [Bun](https://bun.sh) (npm/pnpm work too).

```bash
bun install
bun dev          # http://localhost:3000 (development)
bun run build    # static export -> out/  (also type-checks)
bun start        # preview out/ locally with `serve`
bun run lint
```

## Build and upload

```bash
bun run build
```

This writes the complete site to the **`out/` folder**. **`out/` is what you upload to
hosting.** Upload its *contents* (not the folder itself) to your host's web root. Nothing
else from the project is needed on the server.

- Set `NEXT_PUBLIC_SITE_URL` **before** building (see below). It is baked into the HTML,
  canonical tag, sitemap, robots.txt and JSON-LD at build time; changing it later means
  rebuilding and re-uploading.
- Make sure your host serves files with **gzip or Brotli compression**. Netlify,
  Cloudflare Pages, Vercel, GitHub Pages and most cPanel hosts do this by default. Without
  it the page downloads ~3× more data and mobile speed drops sharply (Lighthouse mobile
  ~72 instead of ~95).
- URLs use a trailing slash (`trailingSlash: true`), so every page is a folder with an
  `index.html`, which every static host serves without extra rules.

## Edit the content: `src/content/site.ts`

**Everything** lives in one file: business facts, services, FAQs, reviews, service
areas, nav links, SEO title/description and image paths. The page, the JSON-LD
structured data, `/llms.txt`, `robots.txt` and `sitemap.xml` are all generated from it.

The owner still needs to fill in these items. They're marked `TODO(owner)` in that file
and stay hidden until set:

| Field | Where it shows up when filled in |
| --- | --- |
| `business.hoursText` / `business.openingHours` | "Key facts" table / `openingHoursSpecification` in JSON-LD |
| `business.email` | Key facts, JSON-LD, llms.txt |
| `business.geo` (lat/lng) | JSON-LD `geo` |
| `business.rating` (real Google numbers only) | JSON-LD `aggregateRating` |
| `business.certifications`, `business.warranty` | Key facts table |
| `socials.*` | Footer icons + JSON-LD `sameAs` |
| `GOOGLE_REVIEWS_URL` | "See what our customers say on Google" button |
| `reviews` | Review cards (otherwise a single Google card is shown) |
| `serviceAreas` | The "Areas we serve" chips. **Owner to confirm** the town list. |

> **Never add sample or made-up reviews, ratings, hours or certifications.**
> Copy real Google reviews (with permission) into `reviews`, using the fields name, city,
> service, date, rating and quote.

## Environment variables

Copy `.env.example` to `.env.local` before running `bun run build` (or set them in your
build service's dashboard). They are read **at build time** only:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Required for the live build.** The landing page's public URL (canonical, OG, sitemap, JSON-LD). Falls back to the Vercel production URL, then `http://localhost:3000`. |
| `NEXT_PUBLIC_BOOK_NOW_URL` | Book Now target. Default `https://www.authenticdiesel.com/#contact` |

Call buttons are plain `tel:+18509729646` links and Book buttons are plain links to the
Book Now URL. To add one, use `<CallButton>` / `<BookButton>` from `src/components/ui.tsx`.

## Images

A static export has **no image optimizer**: the browser downloads exactly the file the
page points to. So the page uses pre-compressed **WebP** files, built from the source
images by `scripts/optimize-images.mjs`.

**To swap a photo:** replace the *source* file (same name), then run

```bash
bun run images   # rebuilds the .webp versions
bun run build
```

| Source file | Becomes | Real photo to provide | Used in | Min size |
| --- | --- | --- | --- | --- |
| `public/images/hero-diesel-truck.jpg` | `hero-diesel-truck.webp` (1920w), `-1280.webp`, `-768.webp` | A diesel truck (ideally a semi or work truck) **in your shop bay**, with the truck on the right half of the frame | Hero background | 1920×1080 |
| `public/repair_guy.png` | `images/repair-guy.webp` | Already a real photo (a technician working on a truck) | "Under one roof" section | 1170×780 |
| `public/images/shop-exterior.jpg` | `shop-exterior.webp` | The **shop exterior** on Pine Forest Road, with signage and bay doors visible | Map preview (service area) | 1200×800 |
| `public/images/mobile-service-truck.jpg` | `mobile-service-truck.webp` | Your **mobile service truck** on a job | Faint background of the mid-page CTA banner | 1600×900 |
| `public/logo.png` | `logo.webp` (200w) | Your logo (transparent PNG) | Header and footer | 1200 wide |

Everything in `public/images/` except `repair_guy.png` is still a **placeholder**
(blueprint-style illustrations made by `scripts/generate-assets.mjs`).
`technician-diagnostics.jpg` is an unused leftover placeholder and can be deleted.

If a new photo has a different aspect ratio, update `width`/`height` for it in the
`images` object in `src/content/site.ts` (keeps the layout shift-free) and the sizes in
`scripts/optimize-images.mjs`. Update the `alt` text there too if the new photo shows
something different. The full-size `logo.png` and `hero-diesel-truck.jpg` are kept
because the JSON-LD (`logo`, `image`) and the share image use them.

### Logo and icons

- The logo source is `public/logo.png` (the header/footer show `logo.webp` made from it;
  the share image and JSON-LD use the PNG). Replace it with the same name, then
  `bun run images`.
- Favicon, `icon.png` and `apple-icon.png` in `src/app/` are generated from the logo:

```bash
bun scripts/generate-assets.mjs           # regenerates icons (keeps existing photos)
bun scripts/generate-assets.mjs --force   # also overwrites public/images with placeholders
```

## SEO built in

- Title and meta description from `seo` in `site.ts`; canonical, Open Graph + Twitter card
- 1200×630 OG/Twitter image drawn with `next/og` at build time (`src/lib/og.tsx`) and
  written as `out/og-image.png` (route `src/app/og-image.png/route.ts`). It's a `.png`
  route instead of the `opengraph-image.tsx` convention because the convention exports a
  file with no extension, which plain static hosts don't serve as an image.
- `robots.txt`, `sitemap.xml`, `/llms.txt`, favicon + app icons, `theme-color` `#1D4ED8`.
  All are generated as static files (`export const dynamic = "force-static"`).
- JSON-LD: `AutoRepair` (with an `OfferCatalog` of every service, grouped by category), `FAQPage` (same data as the
  visible FAQ), `WebSite`, `BreadcrumbList`. Hours, geo, rating and sameAs are added
  only when filled in.
- One H1, sectioned with `aria-labelledby`, skip link, NAP as visible text

## Deploying

The site is a static export (`output: "export"` in `next.config.ts`). Build it, then
upload the **contents of `out/`** anywhere that serves static files:

- **Manual upload** (cPanel, FTP, S3, any web server): run `bun run build` with
  `NEXT_PUBLIC_SITE_URL` set, then upload everything inside `out/` to the web root.
- **Netlify / Cloudflare Pages / Vercel / GitHub Pages** (build on the host): build
  command `bun run build` (or `npm run build`), output/publish directory `out`, and set
  `NEXT_PUBLIC_SITE_URL` in the host's environment settings.

Things a static export can't do, by design: no image optimizer (images are pre-built
WebP), no `headers()`/`redirects()`/`rewrites()`, no API routes or middleware. The page
uses none of these. Cache Components and Partial Prefetching are turned off because
Next.js doesn't support them with static export. The footer's © year is the year of the
last build.

## Project structure

```
src/
  app/                     layout, page, static routes (og-image.png, robots, sitemap, llms.txt, icons)
  content/site.ts          ← ALL editable content
  components/
    ui.tsx                 CallButton, BookButton, SectionHeading, icons
    site-header.tsx        sticky header + mobile menu (client)
    stats-counter.tsx      count-up stats (client)
    map-facade.tsx         click-to-load Google Map (client)
    FloatingBookButton.tsx floating "Book Now" call pill, desktop only, shown after the hero (client; styles = `.fab` in globals.css)
    sections/              the page sections, in page order
  lib/                     JSON-LD, OG renderer
scripts/generate-assets.mjs  placeholder art + icons
scripts/optimize-images.mjs  source images -> compressed WebP (run: bun run images)
out/                         ← build output: upload this folder's contents to hosting
```
