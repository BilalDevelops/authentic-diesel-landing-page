import { Star } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import {
  GOOGLE_REVIEWS_URL,
  business,
  fullAddress,
  reviews,
  services,
  steps,
  whyUs,
  audiences,
  type Review,
} from "@/content/site";
import { CtaPair, Icon, IconBadge, SectionHeading } from "@/components/ui";
import { StatsCounter } from "@/components/stats-counter";

/* --------------------------------- 8. Reviews ------------------------------ */

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`size-5 ${i < rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const date = new Date(`${review.date}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <li className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-[var(--shadow-card)]">
      <Stars rating={review.rating} />
      <blockquote className="mt-4 grow leading-relaxed text-slate-700">&ldquo;{review.quote}&rdquo;</blockquote>
      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="font-display text-lg font-bold text-navy uppercase">{review.name}</p>
        <p className="text-sm text-slate-600">
          {review.city} Â· {review.service}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          <time dateTime={review.date}>{date}</time>
        </p>
      </div>
    </li>
  );
}

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="section-y bg-mist">
      <div className="container-page">
        <SectionHeading
          id="reviews-title"
          eyebrow="Customer reviews"
          title="What Pensacola Truck Owners Say"
          align="center"
        />

        {reviews.length > 0 ? (
          <>
            <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => (
                <ReviewCard key={`${r.name}-${r.date}`} review={r} />
              ))}
            </ul>
            <p className="mt-8 text-center">
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 font-semibold text-brand hover:underline">
                <FcGoogle aria-hidden="true" className="size-5" /> Read more reviews on Google
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </p>
          </>
        ) : (
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-[var(--shadow-card)] sm:p-10">
            <span className="mx-auto inline-flex size-16 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm">
              <FcGoogle aria-hidden="true" className="size-9" />
            </span>
            <h3 className="mt-5 font-display text-3xl leading-tight font-bold uppercase">
              See what our customers say on Google
            </h3>
            <p className="mt-3 leading-relaxed">
              Check our Google Business Profile for reviews from diesel truck owners and businesses
              around Pensacola.
            </p>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border-2 border-brand bg-white px-6 font-display text-lg font-bold tracking-wide text-brand uppercase transition hover:bg-mist"
            >
              <FcGoogle aria-hidden="true" className="size-5" />
              Read Our Google Reviews
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------ 9. Why choose us --------------------------- */

export function WhyUs() {
  const facts: [string, string][] = (
    [
      ["Location", fullAddress],
      ["Experience", `${business.yearsExperience} years of hands-on diesel experience`],
      ["Vehicles", "Light-, medium- & heavy-duty diesel"],
      ["Services", `${services.length} diesel services`],
      ["Mobile service", "Yes"],
      ["Service area", "Pensacola & Northwest Florida"],
      ["Phone", business.phone],
      ["Hours", business.hoursText],
      ["Email", business.email],
      ["Certifications", business.certifications.join(", ")],
      ["Warranty", business.warranty],
    ] as [string, string][]
  ).filter(([, v]) => v.trim() !== "");

  return (
    <section id="why-us" aria-labelledby="why-title" className="section-y bg-white">
      <div className="container-page">
        <SectionHeading
          id="why-title"
          eyebrow="Why Authentic Diesel"
          title="Reliable Service. Real Experience. Less Downtime."
          intro={business.slogans.values}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
          <ul className="grid gap-5 sm:grid-cols-2">
            {whyUs.map((w) => (
              <li key={w.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-[var(--shadow-card)] transition hover:border-brand/50">
                <IconBadge name={w.icon} size="sm" />
                <h3 className="mt-4 font-display text-xl leading-tight font-bold uppercase">{w.title}</h3>
                <p className="mt-1.5 leading-relaxed">{w.text}</p>
              </li>
            ))}
          </ul>

          {/* Key facts: styled like a vehicle data plate */}
          <div className="self-start rounded-2xl border-2 border-navy/90 bg-mist p-1.5">
            <div className="rounded-xl border border-navy/20 bg-white">
              <div className="flex items-center justify-between gap-4 rounded-t-xl bg-navy px-5 py-4">
                <h3 className="font-display text-xl leading-tight font-bold text-white uppercase">
                  Key facts about {business.name}
                </h3>
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-sky-300/70 ring-2 ring-white/20" />
                  <span className="size-2.5 rounded-full bg-sky-300/70 ring-2 ring-white/20" />
                </span>
              </div>
              <table className="w-full text-left text-[0.95rem]">
                <caption className="sr-only">Key facts about {business.name}</caption>
                <tbody>
                  {facts.map(([k, v]) => (
                    <tr key={k} className="border-b border-dashed border-slate-200 last:border-0">
                      <th scope="row" className="w-[38%] px-5 py-3.5 align-top font-display text-sm font-bold tracking-wider text-brand uppercase">
                        {k}
                      </th>
                      <td className="px-5 py-3.5 font-medium text-slate-800">
                        {k === "Phone" ? (
                          <a href={business.phoneHref} className="text-navy underline decoration-brand/30 underline-offset-4 hover:text-brand">
                            {v}
                          </a>
                        ) : (
                          v
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- 10. Stats ------------------------------- */

export function StatsBar() {
  return (
    <section aria-label="Authentic Diesel by the numbers" className="bg-signature-text">
      <div className="bg-blueprint">
        <StatsCounter />
      </div>
    </section>
  );
}

/* ------------------------------ 11. How it works --------------------------- */

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="section-y bg-mist">
      <div className="container-page">
        <SectionHeading id="how-title" eyebrow="How it works" title="Simple. Honest. Professional." align="center" />

        <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="bg-signature absolute top-9 right-[12%] left-[12%] hidden h-0.5 opacity-40 lg:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span className="bg-signature relative mx-auto flex size-18 items-center justify-center rounded-full font-display text-3xl font-bold text-white shadow-lg ring-8 ring-mist shadow-brand/30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-display text-2xl leading-tight font-bold uppercase">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex justify-center">
          <CtaPair />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ 12. Who we help ---------------------------- */

export function WhoWeHelp() {
  return (
    <section aria-labelledby="who-title" className="section-y bg-white">
      <div className="container-page">
        <SectionHeading
          id="who-title"
          eyebrow="Who we help"
          title="From Work Trucks to Heavy Equipment, We Keep You Moving"
          intro="Diesel truck repair and fleet diesel service for the people and businesses that depend on their trucks every day."
          align="center"
        />
        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3">
          {audiences.map((a) => (
            <li
              key={a.label}
              className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-6 text-center sm:flex-row sm:px-5 sm:text-left"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-mist text-brand">
                <Icon name={a.icon} className="size-6" />
              </span>
              <span className="font-display text-lg leading-tight font-bold text-navy uppercase">{a.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

