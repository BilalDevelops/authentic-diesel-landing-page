"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { useState } from "react";
import { business, fullAddress, images } from "@/content/site";

/**
 * Click-to-load Google Map. The iframe (and Google's ~1 MB of map scripts)
 * only loads after the visitor asks for it, so it never hurts page speed.
 */
export function MapFacade() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-navy shadow-[var(--shadow-lift)]">
      {loaded ? (
        <iframe
          src={business.mapEmbedUrl}
          title={`Map of ${business.name}, ${fullAddress}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
          allowFullScreen
        />
      ) : (
        <>
          <Image
            src={images.shop.src}
            alt={images.shop.alt}
            width={images.shop.width}
            height={images.shop.height}
            sizes="(min-width: 1024px) 36rem, 100vw"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
            <p className="flex items-start gap-2 text-white">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sky-300" />
              <span>
                <span className="block font-display text-xl font-bold uppercase">{business.name}</span>
                <span className="text-sm text-sky-100">{fullAddress}</span>
              </span>
            </p>
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-white px-5 font-display text-lg font-bold tracking-wide text-navy uppercase shadow-lg transition hover:bg-mist"
            >
              <MapPin aria-hidden="true" className="size-5" /> Show map
            </button>
          </div>
        </>
      )}
    </div>
  );
}
