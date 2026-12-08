import { renderOgImage } from "@/lib/og";

/**
 * /og-image.png: the 1200×630 social card (Open Graph + Twitter/X), drawn with
 * next/og at build time. It's a route named *.png (instead of the
 * opengraph-image.tsx convention) so the static export writes a file WITH a
 * .png extension, which every static host serves as image/png. Referenced from
 * `metadata.openGraph.images` / `metadata.twitter.images` in layout.tsx.
 */
export const dynamic = "force-static";

export function GET() {
  return renderOgImage();
}
