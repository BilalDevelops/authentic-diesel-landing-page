/**
 * ============================================================================
 *  AUTHENTIC DIESEL SERVICES: ALL PAGE CONTENT LIVES HERE
 * ============================================================================
 *  Edit this one file to change business details, services, FAQs, reviews and
 *  links. Everything on the page, the structured data (JSON-LD), llms.txt,
 *  robots.txt and sitemap.xml is generated from it.
 *
 *  RULE: never invent facts. Anything marked TODO stays empty until the owner
 *  confirms it. Empty values are hidden on the page automatically.
 * ============================================================================
 */

/* -------------------------------------------------------------------------- */
/*  Links and tracking                                                        */
/* -------------------------------------------------------------------------- */

/** Every "Book Now" button opens the phone dialer. */
export const BOOK_NOW_URL = "tel:+18509729646";

/**
 * Public URL of this landing page, used for the canonical tag, Open Graph,
 * sitemap and JSON-LD. Set NEXT_PUBLIC_SITE_URL in production.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/**
 * TODO(owner): replace with the Google Business Profile reviews link
 * (Google Business Profile → "Ask for reviews" / "Read reviews").
 * The default is the Google search the client's current site links to.
 */
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=Authentic+Diesel+Services+Pensacola+FL";

/* -------------------------------------------------------------------------- */
/*  Business facts                                                            */
/* -------------------------------------------------------------------------- */

export const business = {
  name: "Authentic Diesel Services",
  shortName: "Authentic Diesel",
  phone: "850-972-9646",
  phoneHref: "tel:+18509729646",
  phoneE164: "+1-850-972-9646",
  address: {
    street: "7799 Pine Forest Road",
    streetShort: "7799 Pine Forest Rd",
    city: "Pensacola",
    region: "FL",
    postalCode: "32526",
    country: "US",
  },
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=7799+Pine+Forest+Road+Pensacola+FL+32526",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=7799+Pine+Forest+Road,+Pensacola,+FL+32526&z=14&output=embed",
  serviceAreaLabel: "Pensacola and surrounding areas in Northwest Florida",
  yearsExperience: "20+",
  slogans: {
    moving: "Keep your truck moving. Keep your business moving.",
    noJob: "No job too big. No job too small.",
    values: "Professional. Dependable. Hard-working. Authentic.",
  },
  promise:
    "Accurate diagnostics, honest communication, and the recommended repair explained before any work starts. No surprises.",

  /* ---- Unknown: owner must fill these in. Empty = hidden everywhere. ---- */
  /** TODO(owner): e.g. "Mon–Fri 7:00 AM – 5:00 PM". Shown in Key facts when set. */
  hoursText: "",
  /**
   * TODO(owner): structured hours for JSON-LD. Only output when non-empty.
   * Example: [{ days: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "07:00", closes: "17:00" }]
   */
  openingHours: [] as { days: string[]; opens: string; closes: string }[],
  /** TODO(owner): public email address. */
  email: "",
  /** TODO(owner): exact shop coordinates, e.g. { lat: 30.5, lng: -87.3 }. */
  geo: null as { lat: number; lng: number } | null,
  /**
   * TODO(owner): only fill with REAL numbers from the Google Business Profile.
   * aggregateRating schema is only output when both values are set.
   */
  rating: null as { value: number; count: number } | null,
  /** TODO(owner): certifications, e.g. ["ASE Certified"]. Hidden when empty. */
  certifications: [] as string[],
  /** TODO(owner): warranty terms. Hidden when empty. */
  warranty: "",
};

/**
 * TODO(owner): social profile URLs. An icon only shows in the footer (and in
 * JSON-LD sameAs) when its URL is filled in.
 */
export const socials: { facebook: string; instagram: string; tiktok: string; youtube: string } = {
  facebook: "",
  instagram: "",
  tiktok: "",
  youtube: "",
};

/**
 * Nearby communities shown as chips in the "Service Area" section.
 * OWNER TO CONFIRM: these are nearby communities, not a confirmed list.
 * Add, remove or reorder freely.
 */
export const serviceAreas = [
  "Pensacola",
  "Cantonment",
  "Ensley",
  "Beulah",
  "Gulf Breeze",
  "Pace",
  "Milton",
  "Navarre",
  "Perdido Key",
  "Molino",
];

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

/** The 12 individual services (from the client's site). Used in JSON-LD, footer and llms.txt. */
export const services = [
  { name: "Light-Duty Diesel Repair", description: "Diagnostics and repair for light-duty diesel pickups and vehicles." },
  { name: "Medium-Duty Diesel Repair", description: "Repair for medium-duty work and commercial trucks." },
  { name: "Heavy-Duty Diesel Repair", description: "Repair for heavy-duty trucks, semi trucks and large commercial vehicles." },
  { name: "Diesel Diagnostics", description: "Professional computer diagnostics to find the real problem." },
  { name: "Electrical Diagnostics & Repair", description: "Electrical diagnostics and repair for diesel vehicles and heavy-duty equipment." },
  { name: "DPF System Services", description: "DPF diagnostics, cleaning and service to keep your emissions system working properly." },
  { name: "Forced Regeneration", description: "Professional forced regen service to clear your DPF and get your truck back on the road." },
  { name: "Transmission Services", description: "Transmission diagnostics, service and repair." },
  { name: "Preventive Maintenance", description: "Scheduled maintenance to help avoid costly breakdowns." },
  { name: "Oil & Filter Services", description: "Diesel oil changes and filter service." },
  { name: "Fleet Maintenance", description: "Maintenance programs for whole fleets." },
  { name: "Breakdown & Emergency Service", description: "Help when a truck goes down unexpectedly." },
];

export type IconName =
  | "truck" | "cpu" | "gauge" | "cog" | "wrench" | "siren" | "shield" | "search"
  | "message" | "clock" | "users" | "fuel" | "briefcase" | "hardhat" | "leaf"
  | "package" | "container" | "store" | "user" | "route" | "phone" | "mapPin";

export type ServiceItem = {
  /** Shown as the row heading (an <h3>) in the Services section. */
  name: string;
  /** One plain-English line under the name. Facts only: no brands, prices or claims. */
  description: string;
};

/**
 * The 6 category cards in the Services section. Each card leads with its specific
 * services (`items`). The category is just a small label above them.
 * These items also feed the "We handle" marquee and the OfferCatalog in JSON-LD.
 */
export const serviceCategories: {
  icon: IconName;
  /** Full category name (JSON-LD, aria labels). */
  title: string;
  /** Short eyebrow label shown on the card. */
  label: string;
  /** One short, friendly intro line. */
  intro: string;
  items: ServiceItem[];
}[] = [
  {
    icon: "truck",
    title: "Diesel Truck Repair",
    label: "Truck repair",
    intro: "Every duty class, from pickups to semis.",
    items: [
      { name: "Light-Duty Diesel Repair", description: "Diesel pickups and everyday work trucks" },
      { name: "Medium-Duty Diesel Repair", description: "Work and commercial trucks" },
      { name: "Heavy-Duty & Semi Truck Repair", description: "Semis and large commercial vehicles" },
    ],
  },
  {
    icon: "cpu",
    title: "Diagnostics & Electrical",
    label: "Diagnostics & electrical",
    intro: "We find the real problem first, so you fix the right thing.",
    items: [
      { name: "Diesel Computer Diagnostics", description: "Find the real problem before you pay for parts" },
      { name: "Electrical Diagnostics & Repair", description: "Troubleshooting for trucks and heavy equipment" },
      { name: "Sensor Diagnostics", description: "Tracking down faulty sensors behind warning lights" },
    ],
  },
  {
    icon: "gauge",
    title: "DPF & Emissions Service",
    label: "DPF & emissions",
    intro: "DPF service and forced regen to keep you on the road.",
    items: [
      { name: "DPF Diagnostics & Cleaning", description: "Keep your emissions system working properly" },
      { name: "Forced Regeneration", description: "Clear a clogged DPF and get back on the road" },
      { name: "Emissions-System Diagnostics", description: "An honest look at what your system needs" },
    ],
  },
  {
    icon: "cog",
    title: "Transmission & Drivetrain",
    label: "Transmission",
    intro: "Transmission work for diesel trucks and work vehicles.",
    items: [
      { name: "Transmission Diagnostics, Service & Repair", description: "Shifting problems checked and fixed right" },
    ],
  },
  {
    icon: "wrench",
    title: "Maintenance",
    label: "Maintenance",
    intro: "Scheduled service that keeps your trucks earning.",
    items: [
      { name: "Preventive Maintenance", description: "Scheduled service that prevents costly breakdowns" },
      { name: "Oil & Filter Service", description: "Quality products for longer engine life" },
      { name: "Fleet Maintenance Programs", description: "Keep your whole operation moving" },
    ],
  },
  {
    icon: "siren",
    title: "Breakdown & Mobile Service",
    label: "Breakdown & mobile",
    intro: "Truck down unexpectedly? We come to you.",
    items: [
      { name: "Breakdown & Emergency Service", description: "Truck went down? Call us first" },
      { name: "Mobile Diesel Service", description: "Help where your truck is" },
    ],
  },
];

/** The 2×2 "What we fix" tiles in the hero call card. */
export const heroFixes: { icon: IconName; label: string }[] = [
  { icon: "truck", label: "Light, Medium & Heavy-Duty Repair" },
  { icon: "mapPin", label: "Mobile Diesel Service" },
  { icon: "gauge", label: "DPF Cleaning & Forced Regen" },
  { icon: "cpu", label: "Diagnostics & Electrical" },
];

/* -------------------------------------------------------------------------- */
/*  Trust, why us, process, audiences                                         */
/* -------------------------------------------------------------------------- */

export const trustPoints: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "20+ Years of Diesel Experience", text: "Hands-on experience across every duty class." },
  { icon: "search", title: "Accurate Diagnostics First", text: "Professional computer diagnostics, not guesswork." },
  { icon: "message", title: "Honest Communication", text: "We walk you through the repair before work begins." },
  { icon: "truck", title: "Mobile Service Available", text: "Help where your truck is, across Northwest Florida." },
];

export const whyUs: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Professional Service", text: "Quality work done right the first time, so your truck stays on the road." },
  { icon: "clock", title: "Fast Diagnostics", text: "Professional computer diagnostics pinpoint the problem quickly and cut downtime." },
  { icon: "message", title: "Customer Focused", text: "Honest communication. We explain what we found and what we recommend." },
  { icon: "fuel", title: "Built for Diesel", text: "100% diesel focused, from light-duty pickups to heavy-duty semis." },
  { icon: "users", title: "Fleet-Ready", text: "Fleet maintenance programs that keep your whole operation moving." },
  { icon: "siren", title: "Mobile & Emergency Help", text: "Mobile diesel service and breakdown help when a truck goes down." },
];

export const steps = [
  { title: "Contact Us", text: "Call or book and tell us what's going on with your truck or equipment." },
  { title: "Diagnose", text: "Professional diagnostics to find exactly what needs attention." },
  { title: "Repair", text: "We walk you through the recommended service first. No surprises." },
  { title: "Get Back to Work", text: "Quality repairs that last, and your truck back in service fast." },
];

export const audiences: { icon: IconName; label: string }[] = [
  { icon: "user", label: "Diesel Truck Owners" },
  { icon: "hardhat", label: "Contractors" },
  { icon: "store", label: "Small Businesses" },
  { icon: "route", label: "Commercial Fleets" },
  { icon: "briefcase", label: "Construction Companies" },
  { icon: "leaf", label: "Landscaping Companies" },
  { icon: "package", label: "Delivery & Transportation" },
  { icon: "truck", label: "Work Trucks" },
  { icon: "container", label: "Heavy-Duty Equipment" },
];

export const stats = [
  { value: 20, suffix: "+", label: "Years Experience" },
  { value: 3, suffix: "", label: "Duty Classes Served" },
  { value: services.length, suffix: "", label: "Services Offered" },
  { value: 100, suffix: "%", label: "Diesel Focused" },
];

export const dpfServices = [
  "DPF Diagnostics",
  "Forced Regeneration",
  "DPF System Service",
  "Emissions-System Diagnostics",
  "Related Sensor Diagnostics",
];

/* -------------------------------------------------------------------------- */
/*  Reviews                                                                   */
/* -------------------------------------------------------------------------- */

export type Review = {
  name: string;
  /** Reviewer line as Google shows it, e.g. "Local Guide · 22 reviews". Optional. */
  meta?: string;
  /** ISO date. Google only shows relative dates ("a month ago"), so this is the approximate month. */
  date: string;
  /** 1–5 */
  rating: number;
  /** Copied word-for-word from Google. */
  quote: string;
};

/**
 * REAL customer reviews only, copied word-for-word from the Google Business
 * Profile. When empty, the page shows a "See our reviews on Google" card
 * instead. Never add sample or made-up testimonials.
 */
export const reviews: Review[] = [
  {
    name: "Lion Hearted K",
    meta: "Local Guide · 22 reviews",
    date: "2026-11-01",
    rating: 5,
    quote:
      "Ken amazing! 2 years ago we dropped off our one way Uhaual and trailer he helped us be sure we securely dropped off everything and gave recommendations. 2 years later we picked up U-Haul and trailer for transport and he made sure we had everything we needed even though online the U-Haul booked our car transport at wrong location. He has been a huge help, he works hard and provides great services! 1000% recommend this place for truck services!",
  },
  {
    name: "Connor Bales",
    date: "2026-08-01",
    rating: 5,
    quote:
      "Brandon took very good care of my truck. Ken was an excellent customer service specialist. As a man who loves his truck I would bring it back again. They saved me a lot of hassle as I was on vacation at time of service.",
  },
];

/* -------------------------------------------------------------------------- */
/*  FAQ (renders on the page AND as FAQPage JSON-LD)                          */
/* -------------------------------------------------------------------------- */

export const faqs: { q: string; a: string }[] = [
  {
    q: "What types of diesel vehicles do you work on?",
    a: "We work on light-, medium- and heavy-duty diesel vehicles: diesel pickups, work and commercial trucks, semi trucks, large commercial vehicles and heavy-duty equipment.",
  },
  {
    q: "Do you offer mobile diesel repair?",
    a: "Yes. We offer mobile diesel service in Pensacola and surrounding areas in Northwest Florida. Call 850-972-9646 and tell us where your truck is and what's going on.",
  },
  {
    q: "My DPF warning light is on. What should I do?",
    a: "Don't ignore it. A DPF warning light means your diesel particulate filter needs attention, and ignoring it can lead to reduced performance, higher fuel use and more expensive repairs. Common causes include incomplete regeneration cycles, excessive idling, sensor issues and filter blockages. The right diagnosis is the first step. Call us or book a diagnostic.",
  },
  {
    q: "What is a forced regeneration?",
    a: "A forced regeneration (forced regen) is a professional service that burns off the soot built up in your diesel particulate filter to clear the DPF. We diagnose first to find out why the filter loaded up, so the root cause gets addressed too.",
  },
  {
    q: "Do you service commercial fleets?",
    a: "Yes. We offer fleet maintenance programs and repair for commercial fleets, construction companies, landscaping companies, delivery and transportation businesses, and work trucks.",
  },
  {
    q: "My truck broke down. Can you help?",
    a: "Yes. We offer breakdown and emergency service, and mobile diesel service is available. Call 850-972-9646 so we can help you figure out the next step.",
  },
  {
    q: "Will you explain the repair before you start?",
    a: "Yes. We diagnose the problem first, then walk you through the recommended repair before any work starts. No surprises.",
  },
  {
    q: "Where are you located and what areas do you serve?",
    a: "Our shop is at 7799 Pine Forest Road, Pensacola, FL 32526. We serve Pensacola and surrounding areas in Northwest Florida.",
  },
  {
    q: "How do I book a diesel repair appointment?",
    a: "Call us at 850-972-9646, or use the Book Now button to send a service request. Tell us about your vehicle and what's going on, and we'll get back to you.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Navigation and SEO copy                                                   */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
  { href: "#location", label: "Location" },
];

export const seo = {
  title: "Diesel Repair Pensacola, FL | Authentic Diesel | 850-972-9646",
  description:
    "Light, medium & heavy-duty diesel repair in Pensacola, FL. Diesel diagnostics, DPF service, forced regen & mobile diesel service. Call 850-972-9646.",
  ogAlt: "Authentic Diesel Services: diesel repair in Pensacola, FL. Call 850-972-9646.",
};

/* -------------------------------------------------------------------------- */
/*  Images                                                                    */
/*  Static export = no image optimizer, so the page uses pre-compressed WebP  */
/*  files. To swap a photo: replace the SOURCE file (same name), then run     */
/*  `bun scripts/optimize-images.mjs` to rebuild the WebP versions.           */
/* -------------------------------------------------------------------------- */

export const images = {
  logo: {
    src: "/logo.webp", // from /logo.png
    width: 200,
    height: 175,
    alt: "Authentic Diesel Services logo",
    schemaSrc: "/logo.png", // full-size PNG for JSON-LD and the OG image
  },
  hero: {
    src: "/images/hero-diesel-truck.webp", // from hero-diesel-truck.jpg (1920w)
    srcLaptop: "/images/hero-diesel-truck-1280.webp",
    srcMobile: "/images/hero-diesel-truck-768.webp",
    width: 1920,
    height: 1080,
    alt: "Diesel semi truck in a repair bay at Authentic Diesel Services in Pensacola, FL",
    schemaSrc: "/images/hero-diesel-truck.jpg", // JSON-LD image
  },
  technician: {
    src: "/images/repair-guy.webp", // from /repair_guy.png
    width: 1170,
    height: 780,
    alt: "Diesel mechanic repairing a truck at Authentic Diesel Services in Pensacola, FL",
  },
  shop: {
    src: "/images/shop-exterior.webp", // from shop-exterior.jpg
    width: 1200,
    height: 800,
    alt: "Authentic Diesel Services shop on Pine Forest Road in Pensacola, FL",
  },
  mobile: {
    src: "/images/mobile-service-truck.webp", // from mobile-service-truck.jpg
    width: 1600,
    height: 900,
    alt: "Mobile diesel repair service truck serving Pensacola and Northwest Florida",
  },
};

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`;
