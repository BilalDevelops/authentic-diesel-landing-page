import { ArrowRight, MapPin, Phone } from "lucide-react";
import { business, heroFixes, images, serviceCategories, trustPoints } from "@/content/site";
import { BookButton, CallButton, CheckItem, Icon, IconBadge } from "@/components/ui";

/* ------------------------------ 0. Top utility bar ------------------------- */

export function TopBar() {
  return (
    <div className="bg-navy text-sm text-sky-100">
      <div className="container-page flex min-h-10 items-center justify-center gap-6 md:justify-between">
        <p className="hidden items-center gap-2 md:flex">
          <MapPin aria-hidden="true" className="size-4 text-sky-300" />
          {business.address.streetShort}, {business.address.city}, {business.address.region}
        </p>
        <a
          href={business.phoneHref}
          className="flex min-h-10 items-center gap-2 font-medium text-white hover:text-sky-200"
        >
          <Phone aria-hidden="true" className="size-4 text-sky-300" />
          Call Us Today: <span className="font-semibold tracking-wide">{business.phone}</span>
        </a>
      </div>
    </div>
  );
}

/* ---------------------------------- 2. Hero -------------------------------- */

/**
 * Hero background with art direction: 1280/1920px WebP on desktop, where the
 * photo shows through the overlay; a 768px WebP on mobile, where the navy
 * overlay hides most of it. This keeps mobile LCP fast. The files are
 * pre-built by scripts/optimize-images.mjs (static export has no optimizer).
 */
function HeroBackground() {
  return (
    <picture>
      <source
        media="(min-width: 1024px)"
        srcSet={`${images.hero.srcLaptop} 1280w, ${images.hero.src} 1920w`}
        sizes="100vw"
      />
      <img
        src={images.hero.srcMobile}
        alt={images.hero.alt}
        width={images.hero.width}
        height={images.hero.height}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
      />
    </picture>
  );
}

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy">
      <HeroBackground />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_31_68/0.92),rgb(10_31_68/0.86))] lg:bg-[linear-gradient(90deg,rgb(10_31_68/0.96)_0%,rgb(10_31_68/0.88)_42%,rgb(10_31_68/0.45)_100%)]"
      />

      <div className="container-page grid items-center gap-10 py-10 sm:py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14 lg:py-16">
        {/* LEFT */}
        <div>
          <p className="font-display text-sm font-bold tracking-[0.2em] text-sky-300 uppercase">
            Authentic Diesel Services · Pensacola, FL
          </p>

          <h1 id="hero-title" className="mt-3 font-display font-bold text-white uppercase">
            <span className="block text-5xl leading-[0.95] sm:text-6xl xl:text-7xl">
              Diesel Repair in Pensacola, FL<span className="sr-only">:</span>
            </span>
            <span className="mt-3 block text-2xl leading-tight font-semibold text-sky-200 sm:text-3xl">
              Light, Medium &amp; Heavy-Duty Truck Service
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">
            Fast, accurate diesel diagnostics and dependable repairs that get your truck, fleet or
            equipment back to work. <strong className="font-semibold text-white">{business.slogans.moving}</strong>
          </p>

          <p className="mt-4 flex items-start gap-2 text-sm text-sky-100">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sky-300" />
            Serving Pensacola and Northwest Florida from {business.address.street}
          </p>

          <div className="mt-8">
            <CallButton size="xl" pulse className="w-full ring-1 ring-cta-light/40 sm:w-auto">
              Call Now
            </CallButton>
          </div>

          <ul className="mt-6 grid gap-2 text-[0.95rem] text-slate-100 sm:grid-cols-2 sm:gap-4">
            <CheckItem tone="dark">Honest diagnosis before any repair</CheckItem>
            <CheckItem tone="dark">No surprises: we explain the work first</CheckItem>
          </ul>
        </div>

        {/* RIGHT: call card (replaces a quote form; there is no form on this page) */}
        <aside aria-labelledby="call-card-title" className="relative">
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)]">
            <div aria-hidden="true" className="bg-cta h-2" />
            <div className="p-6 sm:p-8">
              <h2 id="call-card-title" className="font-display text-3xl leading-none font-bold text-navy uppercase">
                Truck Down? Talk to a Diesel Tech Now
              </h2>
              <p className="mt-2 text-slate-600">
                Tell us what&apos;s going on and we&apos;ll help you figure out the next step.
              </p>

              <a
                href={business.phoneHref}
                className="mt-4 block font-display text-5xl font-bold tracking-wide text-navy tabular-nums hover:text-brand"
              >
                {business.phone}
              </a>

              <BookButton size="xl" className="mt-4 w-full" />

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="font-display text-sm font-bold tracking-[0.16em] text-brand uppercase">What we fix:</p>
                <ul className="mt-3 grid grid-cols-2 gap-2.5">
                  {heroFixes.map((fix) => (
                    <li
                      key={fix.label}
                      className="flex flex-col gap-2 rounded-xl border border-brand/15 bg-mist-2 p-3 sm:flex-row sm:items-center sm:gap-3"
                    >
                      <IconBadge name={fix.icon} size="sm" />
                      <span className="text-[0.95rem] leading-snug font-semibold text-slate-900 sm:text-base">
                        {fix.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={business.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-12 items-center gap-1.5 font-semibold text-brand hover:underline"
              >
                Get Directions <ArrowRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ----------------------- 3b. "We handle" quick-scan marquee ---------------- */

/**
 * Every service as a chip, scrolling sideways. It's server-rendered text, so Google reads it.
 * The list is rendered twice (the copy is aria-hidden) so the CSS loop is seamless. It pauses
 * on hover, and becomes a static wrapped list under prefers-reduced-motion
 * (`.marquee*` in globals.css).
 */
export function ServiceMarquee() {
  const chips = serviceCategories.flatMap((c) => c.items.map((i) => ({ name: i.name, icon: c.icon })));
  const list = (copy: boolean) => (
    <ul className="marquee-list" aria-hidden={copy || undefined}>
      {chips.map((chip) => (
        <li key={chip.name} className="marquee-chip">
          <Icon name={chip.icon} className="size-4 shrink-0 text-brand" />
          {chip.name}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Diesel services we handle" className="border-b border-slate-200 bg-white">
      <div className="container-page flex flex-col gap-3 py-4 md:flex-row md:items-center md:gap-6">
        <p className="shrink-0 font-display text-base font-bold tracking-[0.16em] text-navy uppercase">We handle:</p>
        <div className="marquee min-w-0 flex-1">
          <div className="marquee-track">
            {list(false)}
            {list(true)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- 3. Trust strip ---------------------------- */

export function TrustStrip() {
  return (
    <section aria-label="Why drivers trust us" className="relative border-b border-slate-200 bg-white">
      {/* Zero-height marker: the floating Book Now button appears once this enters the viewport */}
      <div id="trust-sentinel" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-0" />
      <ul className="container-page grid gap-px py-2 sm:grid-cols-2 lg:grid-cols-4">
        {trustPoints.map((t, i) => (
          <li
            key={t.title}
            className={`flex items-start gap-4 px-1 py-6 sm:px-5 ${i > 0 ? "border-t border-slate-200 sm:border-t-0" : ""} ${
              i % 2 === 1 ? "sm:border-l" : ""
            } ${i > 1 ? "sm:border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""} border-slate-200`}
          >
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-mist text-brand">
              <Icon name={t.icon} className="size-6" />
            </span>
            <div>
              <h3 className="font-display text-xl leading-tight font-bold uppercase">{t.title}</h3>
              <p className="mt-1 text-[0.95rem] leading-snug">{t.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
