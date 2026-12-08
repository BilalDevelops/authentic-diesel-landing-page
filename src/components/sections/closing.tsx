import Image from "next/image";
import { ChevronDown, MapPin, Navigation, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { business, faqs, fullAddress, images, navLinks, serviceAreas, services, socials } from "@/content/site";
import { BookButton, CallButton, CheckItem, SectionHeading } from "@/components/ui";

/* ------------------------------- 13. Service area -------------------------- */

export function ServiceArea() {
  return (
    <section id="location" aria-labelledby="area-title" className="section-y bg-mist">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading id="area-title" eyebrow="Service area" title="Proudly Serving Pensacola & Northwest Florida" />
          <p className="mt-6 text-lg leading-relaxed">
            Our diesel repair shop is at <strong className="font-semibold text-slate-800">{fullAddress}</strong>.
            From here we serve diesel truck owners, contractors and commercial fleets across Pensacola and
            surrounding areas in Northwest Florida, with mobile diesel repair available when your truck
            can&apos;t come to us.
          </p>

          <h3 className="mt-8 font-display text-lg font-bold tracking-wide uppercase">Areas we serve</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <li
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-navy"
              >
                <MapPin aria-hidden="true" className="size-3.5 text-brand" />
                {area}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={business.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border-2 border-brand bg-white px-5 font-display text-base font-bold tracking-wide text-brand uppercase transition hover:bg-mist"
            >
              <Navigation aria-hidden="true" className="size-[1.15em]" /> Get Directions
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
            <CallButton />
          </div>
        </div>

        <Image
          src="/Pensacola%20Gulf%20Coast%20Service%20Map.png"
          alt="Diesel repair service area map of Pensacola, FL and Northwest Florida"
          width={1448}
          height={1086}
          loading="lazy"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-auto w-full rounded-2xl border border-slate-200 shadow-[var(--shadow-lift)]"
        />
      </div>
    </section>
  );
}

/* ----------------------------------- 14. FAQ ------------------------------- */

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            title="Diesel Repair FAQs, Pensacola, FL"
            intro="Don't see your question? Call us and talk to a diesel tech."
          />
          <CallButton className="mt-6">Call {business.phone}</CallButton>
        </div>

        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group px-5 sm:px-6">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 rounded-md">
                <h3 className="text-lg leading-snug font-semibold text-slate-900">{f.q}</h3>
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-mist text-brand group-open:bg-brand group-open:text-white">
                  <ChevronDown aria-hidden="true" className="faq-chevron size-5 transition-transform duration-200" />
                </span>
              </summary>
              <p className="pb-5 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- 15. Final CTA ---------------------------- */

export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="bg-white pb-16 lg:pb-24">
      <div className="container-page">
        <div className="bg-signature-text relative isolate overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 lg:py-16">
          <div aria-hidden="true" className="bg-blueprint absolute inset-0 -z-10" />
          <h2 id="final-title" className="mx-auto max-w-3xl font-display text-4xl leading-[1.02] font-bold text-white uppercase sm:text-5xl lg:text-6xl">
            Need Diesel Service? Let&apos;s Get You Back on the Road.
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <CallButton variant="white" size="lg">
              Call {business.phone}
            </CallButton>
            <BookButton variant="outline-white" size="lg" />
          </div>
          <ul className="mx-auto mt-8 flex max-w-3xl flex-col items-start gap-3 text-left text-white sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-8">
            <CheckItem tone="dark">{business.yearsExperience} years of diesel experience</CheckItem>
            <CheckItem tone="dark">Light, medium &amp; heavy-duty</CheckItem>
            <CheckItem tone="dark">We explain the repair before we start</CheckItem>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- 16. Footer ----------------------------- */

/** Year of the last build. The static export is rebuilt on every deploy, which keeps this current. */
function CopyrightYear() {
  return <>{new Date().getFullYear()}</>;
}

const SOCIAL_ICONS = {
  facebook: { icon: FaFacebookF, label: "Facebook" },
  instagram: { icon: FaInstagram, label: "Instagram" },
  tiktok: { icon: FaTiktok, label: "TikTok" },
  youtube: { icon: FaYoutube, label: "YouTube" },
} as const;

export function SiteFooter() {
  const socialLinks = (Object.keys(SOCIAL_ICONS) as (keyof typeof SOCIAL_ICONS)[]).filter((k) => socials[k]);

  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-page grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.7fr] lg:py-16">
        <div>
          <div className="flex items-center gap-3">
            <Image src={images.logo.src} alt="" width={images.logo.width} height={images.logo.height} sizes="72px" className="h-16 w-auto" />
            <p className="font-display leading-none text-white uppercase">
              <span className="block text-2xl font-bold tracking-wide">Authentic Diesel</span>
              <span className="block text-sm font-semibold tracking-[0.32em] text-sky-300">Services</span>
            </p>
          </div>
          <p className="mt-5 font-display text-xl font-semibold tracking-wide text-white uppercase">
            {business.slogans.noJob.replace(/\b\w/g, (c) => c.toUpperCase())}
          </p>

          <address className="mt-5 space-y-2 not-italic">
            <p className="font-semibold text-white">{business.name}</p>
            <p className="flex items-start gap-2">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sky-300" />
              <span>
                {business.address.street}
                <br />
                {business.address.city}, {business.address.region} {business.address.postalCode}
              </span>
            </p>
            <p>
              <a href={business.phoneHref} className="inline-flex min-h-10 items-center gap-2 font-semibold text-white hover:text-sky-200">
                <Phone aria-hidden="true" className="size-4 text-sky-300" />
                {business.phone}
              </a>
            </p>
          </address>
          <a
            href={business.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-10 items-center gap-2 font-semibold text-sky-300 hover:text-white"
          >
            <Navigation aria-hidden="true" className="size-4" /> Get Directions
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>

          {socialLinks.length > 0 ? (
            <ul className="mt-6 flex gap-3">
              {socialLinks.map((k) => {
                const { icon: SocialIcon, label } = SOCIAL_ICONS[k];
                return (
                  <li key={k}>
                    <a
                      href={socials[k]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                    >
                      <SocialIcon aria-hidden="true" className="size-4" />
                      <span className="sr-only">{business.name} on {label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        <nav aria-label="Footer">
          <p className="font-display text-lg font-bold tracking-wider text-white uppercase">Quick links</p>
          <ul className="mt-4 grid gap-1">
            {[{ href: "#top", label: "Home" }, ...navLinks].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-10 items-center hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={business.phoneHref} className="inline-flex min-h-10 items-center hover:text-white">
                Call Now
              </a>
            </li>
          </ul>
        </nav>

        <div className="sm:col-span-2 lg:col-span-1">
          <p className="font-display text-lg font-bold tracking-wider text-white uppercase">Diesel services</p>
          <ul className="mt-4 gap-x-6 sm:columns-2">
            {services.map((s) => (
              <li key={s.name} className="break-inside-avoid">
                <a href="#services" className="inline-flex min-h-10 items-center hover:text-white">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        {/* Extra bottom padding keeps this last line (with the phone number) clear of the floating Book Now button */}
        <div className="container-page flex flex-col gap-2 pt-6 pb-6 text-sm sm:flex-row sm:items-center sm:justify-between md:pb-28">
          <p>
            © <CopyrightYear /> {business.name}. All rights reserved.
          </p>
          <p className="text-slate-300">Diesel Repair · Pensacola, FL · {business.phone}</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------- Sticky mobile CTA bar ------------------------ */

export function MobileCtaBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgb(10_31_68/0.3)] backdrop-blur md:hidden"
      role="region"
      aria-label="Call or book"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <CallButton size="md" className="w-full" />
        <BookButton size="md" variant="outline" className="w-full" />
      </div>
    </div>
  );
}
