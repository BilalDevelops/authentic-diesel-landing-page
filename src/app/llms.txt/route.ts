import {
  BOOK_NOW_URL,
  SITE_URL,
  business,
  faqs,
  fullAddress,
  serviceAreas,
  services,
} from "@/content/site";

// Static export: generate this file once at build time.
export const dynamic = "force-static";

/** /llms.txt: a plain-text summary of the business for AI assistants. Generated from site.ts at build time. */
export function GET() {
  const lines = [
    `# ${business.name}`,
    "",
    `> Diesel repair shop in Pensacola, FL. Light-, medium- and heavy-duty diesel repair, diagnostics, DPF service, forced regeneration, fleet maintenance and mobile diesel service. ${business.yearsExperience} years of hands-on diesel experience.`,
    "",
    "## Key facts",
    `- Phone: ${business.phone}`,
    `- Address: ${fullAddress}`,
    `- Service area: ${business.serviceAreaLabel}`,
    `- Nearby communities: ${serviceAreas.join(", ")}`,
    "- Vehicles: light-, medium- and heavy-duty diesel trucks, semi trucks, commercial vehicles and heavy-duty equipment",
    "- Mobile diesel service: Yes",
    business.hoursText ? `- Hours: ${business.hoursText}` : "",
    business.email ? `- Email: ${business.email}` : "",
    `- Promise: ${business.promise}`,
    `- Book a service: ${BOOK_NOW_URL}`,
    `- Directions: ${business.directionsUrl}`,
    `- Website: ${SITE_URL}/`,
    "",
    "## Services",
    ...services.map((s) => `- ${s.name}: ${s.description}`),
    "",
    "## FAQ",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ].filter((l, i, arr) => !(l === "" && arr[i - 1] === ""));

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}