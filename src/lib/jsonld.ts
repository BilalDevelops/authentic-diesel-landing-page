import { SITE_URL, business, faqs, images, serviceAreas, serviceCategories, socials } from "@/content/site";

/** Builds the page's structured data. Optional facts are only output when filled in. */
export function buildJsonLd() {
  const businessId = `${SITE_URL}/#business`;
  const sameAs = Object.values(socials).filter(Boolean);

  const autoRepair: Record<string, unknown> = {
    "@type": "AutoRepair",
    "@id": businessId,
    name: business.name,
    url: `${SITE_URL}/`,
    telephone: business.phoneE164,
    image: `${SITE_URL}${images.hero.schemaSrc}`,
    logo: `${SITE_URL}${images.logo.schemaSrc}`,
    slogan: business.slogans.moving,
    description: `Light-, medium- and heavy-duty diesel repair, diesel diagnostics, DPF service, forced regeneration and mobile diesel service in Pensacola, FL. ${business.yearsExperience} years of hands-on diesel experience.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    areaServed: [
      ...serviceAreas.map((name) => ({ "@type": "City", name: `${name}, FL` })),
      { "@type": "AdministrativeArea", name: "Northwest Florida" },
    ],
    // Mirrors the Services section: one catalog per category, every service with its description.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Diesel Repair Services",
      itemListElement: serviceCategories.map((cat) => ({
        "@type": "OfferCatalog",
        name: cat.title,
        itemListElement: cat.items.map((item) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: item.name, description: item.description },
        })),
      })),
    },
  };

  if (business.geo) {
    autoRepair.geo = { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng };
  }
  if (business.email) autoRepair.email = business.email;
  if (sameAs.length) autoRepair.sameAs = sameAs;
  if (business.openingHours.length) {
    autoRepair.openingHoursSpecification = business.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    }));
  }
  if (business.rating && business.rating.value > 0 && business.rating.count > 0) {
    autoRepair.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: business.rating.value,
      reviewCount: business.rating.count,
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      autoRepair,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: business.name,
        publisher: { "@id": businessId },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [{ "@type": "ListItem", position: 1, name: "Diesel Repair Pensacola", item: `${SITE_URL}/` }],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/** Safe serialization for a <script type="application/ld+json"> tag. */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
