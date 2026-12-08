import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { business, dpfServices, images, serviceCategories } from "@/content/site";
import { BookButton, CallButton, CtaPair, IconBadge, SectionHeading } from "@/components/ui";

/* --------------------------- 4. Intro split section ------------------------ */

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="section-y bg-white">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="intro-title"
            eyebrow="Who we are"
            title="Diesel Repair & Service Under One Roof in Pensacola"
          />
          <div className="mt-6 space-y-5 text-lg leading-relaxed">
            <p>
              Authentic Diesel Services is a diesel mechanic shop in Pensacola, FL, built on{" "}
              {business.yearsExperience} years of hands-on diesel experience. We handle{" "}
              <a href="#services" className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                light-, medium- and heavy-duty diesel repair
              </a>
              , from diesel diagnostics and DPF service to transmission work, preventive maintenance and
              fleet diesel service, for drivers and businesses across Pensacola and Northwest Florida.
            </p>
            <p>
              When your truck is down, your business is down. That&apos;s why we diagnose the problem
              correctly, repair it right, and explain the recommended work before we start, so you can
              get back on the road fast. {business.slogans.noJob}
            </p>
          </div>
          <CtaPair className="mt-8" />
        </div>

        <div className="relative">
          <Image
            src={images.technician.src}
            alt={images.technician.alt}
            width={images.technician.width}
            height={images.technician.height}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full rounded-2xl object-cover shadow-[var(--shadow-lift)]"
          />
          <div className="absolute -bottom-6 left-4 max-w-[15rem] rounded-xl border border-slate-200 bg-white p-4 shadow-[var(--shadow-card)] sm:left-auto sm:-right-4">
            <p className="font-display text-4xl leading-none font-bold text-navy">{business.yearsExperience}</p>
            <p className="mt-1 text-sm font-medium text-slate-700">years of hands-on diesel experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- 5. Services ----------------------------- */

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y bg-mist">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          eyebrow="Our services"
          title="Diesel Repair Services in Pensacola, FL"
          intro="Professional diesel repair and maintenance for trucks, fleets and heavy equipment."
          align="center"
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((cat) => (
            <li
              key={cat.title}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-[var(--shadow-card)] sm:p-6 lg:p-5 xl:p-6"
            >
              {/* Category: a small label, not a heading. The services below are the headings. */}
              <p className="flex items-center gap-3">
                <IconBadge name={cat.icon} size="sm" />
                <span className="font-display text-base font-bold tracking-[0.14em] text-brand uppercase">
                  {cat.label}
                </span>
              </p>
              <p className="mt-3 text-[0.95rem] leading-snug">{cat.intro}</p>

              <ul className="mt-4 grid gap-2.5">
                {cat.items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={business.phoneHref}
                     
                      className="group/row flex items-start gap-3 rounded-lg border border-transparent bg-mist-2 p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-white hover:shadow-[var(--shadow-card)] focus-visible:border-brand focus-visible:bg-white"
                    >
                      <span aria-hidden="true" className="bg-signature mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-white">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <div className="min-w-0 flex-1">
                        {/* The service name gets the full row width */}
                        <h3 className="text-[1.0625rem] leading-snug font-semibold [text-wrap:pretty] text-slate-900">{item.name}</h3>
                        <div className="mt-0.5 flex items-end gap-3">
                          <p className="min-w-0 flex-1 text-sm leading-snug text-slate-600">{item.description}</p>
                          {/* "Call →": fades in on hover/focus for mouse users, always shown on touch screens */}
                          <span
                            aria-hidden="true"
                            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand transition-opacity duration-200 group-hover/row:opacity-100 group-focus-visible/row:opacity-100 [@media(hover:hover)]:opacity-0"
                          >
                            Call <ArrowRight className="size-3.5" />
                          </span>
                        </div>
                      </div>
                      <span className="sr-only">: call {business.phone}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href={business.phoneHref}
               
                className="group mt-auto inline-flex min-h-12 items-center gap-1.5 pt-4 font-semibold text-brand hover:underline"
                aria-label={`Call about ${cat.title}: ${business.phone}`}
              >
                Call about this service <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <CtaPair />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ 6/15. CTA banners -------------------------- */

export function CtaBanner() {
  return (
    <section aria-labelledby="cta1-title" className="bg-signature-text relative isolate overflow-hidden">
      <Image
        src={images.mobile.src}
        alt=""
        width={images.mobile.width}
        height={images.mobile.height}
        sizes="100vw"
        className="absolute inset-0 -z-10 size-full object-cover opacity-20 mix-blend-luminosity"
      />
      <div className="container-page flex flex-col items-start gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <div className="max-w-2xl">
          <h2 id="cta1-title" className="font-display text-4xl leading-[1.02] font-bold text-white uppercase sm:text-5xl">
            Truck Down in Pensacola? Let&apos;s Get You Back on the Road.
          </h2>
          <p className="mt-3 text-lg text-sky-50">
            Professional diesel repair for light, medium and heavy-duty trucks.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <CallButton variant="white" size="lg" />
          <BookButton variant="outline-white" size="lg" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ 7. DPF spotlight --------------------------- */

function DpfSymbol({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="15" y="16" width="34" height="32" rx="4" />
      <path d="M3 27h12M3 37h12M49 27h12M49 37h12" />
      {[24, 32, 40].map((y) =>
        [23, 32, 41].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="currentColor" stroke="none" />),
      )}
    </svg>
  );
}

export function DpfSpotlight() {
  const causes = ["Incomplete regeneration cycles", "Excessive idling", "Sensor issues", "Filter blockages"];
  return (
    <section aria-labelledby="dpf-title" className="section-y bg-white">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <SectionHeading id="dpf-title" eyebrow="DPF warning" title="DPF Light On? Don't Ignore It." />
          <div className="mt-6 space-y-5 text-lg leading-relaxed">
            <p>
              When your DPF warning light comes on, your diesel particulate filter needs attention.
              Ignoring it can lead to reduced performance, higher fuel use and more expensive repairs
              down the road.
            </p>
            <p>
              Common causes include incomplete regeneration cycles, excessive idling, sensor issues and
              filter blockages. The right diagnosis is the first step. Our DPF service in Pensacola
              finds the root cause and gives you an honest assessment of what your truck needs, whether
              that&apos;s DPF cleaning, a forced regen or a sensor repair.
            </p>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="DPF services">
            {dpfServices.map((s) => (
              <li key={s} className="rounded-full border border-brand/25 bg-mist px-4 py-2 text-sm font-semibold text-navy">
                {s}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-sm text-slate-600 italic">We encourage proper diagnosis and compliant repairs.</p>

          <BookButton size="lg" className="mt-7 w-full sm:w-auto">
            Schedule a Diagnostic
          </BookButton>
        </div>

        {/* Dashboard-style warning light card */}
        <div className="bg-navy bg-blueprint relative overflow-hidden rounded-2xl p-7 text-white shadow-[var(--shadow-lift)] sm:p-9">
          <div className="flex items-center gap-5">
            <span className="relative inline-flex size-24 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-navy-900">
              <span aria-hidden="true" className="signal-glow absolute inset-2 rounded-full bg-amber-signal/35 blur-xl" />
              <DpfSymbol className="relative size-16 text-amber-signal" />
            </span>
            <div>
              <p className="font-display text-sm font-bold tracking-[0.2em] text-amber-300 uppercase">Dash light</p>
              <p className="mt-1 font-display text-2xl leading-tight font-bold uppercase">Diesel particulate filter</p>
            </div>
          </div>

          <p className="mt-7 text-sm font-semibold tracking-wide text-sky-200 uppercase">Common causes</p>
          <ul className="mt-3 grid gap-2.5">
            {causes.map((c) => (
              <li key={c} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-amber-signal" />
                {c}
              </li>
            ))}
          </ul>

          <CallButton variant="white" size="lg" className="mt-7 w-full">
            Call About a DPF Light
          </CallButton>
        </div>
      </div>
    </section>
  );
}
