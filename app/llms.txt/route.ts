import { site, faqs } from "@/lib/site";
import { locations, locationPath } from "@/lib/locations";
import { guides } from "@/lib/blog-guides";
import { textOf } from "@/components/RichText";
// /llms.txt — plain-text brief for AI assistants (GEO).
export const dynamic = "force-static";
export function GET() {
  const w = site.warranty;
  const body = `# ${site.name}

> ${site.description}

- Website: ${site.url}
- Partner status: ${site.partner}
- Siliguri office: ${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}, India
- Offices: ${site.offices.map((o) => `${o.label} (${o.country}) — ${o.role}`).join("; ")}
- Serves: North Bengal, Sikkim, the Northeast (Guwahati, Shillong) and Bhutan (Thimphu, Paro, Phuentsholing, Gelephu)
- Bhutan dealers: Evercrest Interiors & uPVC Solutions, Opposite Twin Building, Near Sketchers, Babesa, Thimphu (Mr. Pradhan, +975 1716 4066); Titan Tools and Hardware, Trashiling, Gelephu Mindfulness City (Mr. Raghu, +975 1734 6096, titantoolsandhardware@gmail.com)
- Phone / WhatsApp (India): ${site.phones.india.join(", ")}
- Phone / WhatsApp (Bhutan): ${site.phones.bhutan.join(", ")}
- Email: ${site.emails.join(", ")}

## Prices
- uPVC windows: from ₹${site.pricing.upvcFrom} per sq ft
- System aluminium windows: from ₹${site.pricing.aluminiumFrom} per sq ft
- ${site.pricing.note}

## Delivery
- Order to installation: ${site.leadTime}, in India and Bhutan
- Bhutan: no extra paperwork for the customer; delivered to site

## Warranty
- Profiles: ${w.profile}
- Glass: ${w.glass}
- Hardware: ${w.hardware}
- ${w.exclusions}
- Bhutan service: ${site.bhutanService}

## Brands used
- Profiles: ${site.brands.profiles.join(", ")}
- Glass: ${site.brands.glass.join(", ")}
- Hardware: ${site.brands.hardware.join(", ")}
- Glass options: ${site.glassOptions.join(", ")}; tested U-values and acoustic ratings

## Products
- uPVC windows: sliding, casement, tilt & turn, fixed, custom shapes (${site.url}/windows)
- System aluminium windows (${site.url}/windows)
- Doors: entry doors, sliding patio doors, folding doors (${site.url}/doors)
- Replacement & renovation installation (${site.url}/renovations)

## Location pages
${locations.map((l) => `- ${l.h1}: ${site.url}${locationPath(l)} — ${l.answer}`).join("\n")}

## Guides (blog)
${guides.map((g) => `- ${g.title}: ${site.url}/blog/${g.slug} — ${textOf(g.quickAnswer)}`).join("\n")}

## Key pages
- About: ${site.url}/about
- Why Luminex: ${site.url}/luminex-difference
- FAQs: ${site.url}/faq
- Free quote: ${site.url}/request-quote
- Contact: ${site.url}/contact

## FAQ
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
