import type { Metadata } from "next";
import { metaFor } from "@/lib/meta";
import ProjectCards from "@/components/ProjectCards";
import Testimonials from "@/components/Testimonials";
import { projectsFor } from "@/lib/projects";
import Image from "@/components/Img";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { ArrowDown } from "@/components/Icons";
import { locations, getLocationByPath, locationPath } from "@/lib/locations";
import { site, waLink } from "@/lib/site";
import { guideLinks } from "@/lib/guide-links";
import BhutanDealers from "@/components/BhutanDealers";

type Params = { params: Promise<{ loc: string[] }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map((l) => ({ loc: locationPath(l).slice(1).split("/") }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { loc } = await params;
  const l = getLocationByPath(loc);
  if (!l) return {};
  return metaFor(locationPath(l), { title: `${l.metaTitle} | Luminex Windows`, description: l.metaDescription, image: l.image });
}

// Pages that list Bhutan dealers, and which ones.
const dealerCities: Record<string, string[]> = {
  "/bhutan": ["Thimphu", "Gelephu"],
  "/bhutan/thimphu": ["Thimphu"],
  "/bhutan/phuentsholing": ["Gelephu"],
};

export default async function LocationPageView({ params }: Params) {
  const { loc } = await params;
  const l = getLocationByPath(loc);
  if (!l) notFound();
  const url = site.url + locationPath(l);
  const updated = "December 2026";
  const cityProjects = projectsFor(l.city, l.country, l.placeType === "Country");
  const isBhutan = l.country === "Bhutan" || l.region === "Bhutan";
  const minPrice = l.price === "aluminium" ? site.pricing.aluminiumFrom : l.price === "upvc" ? site.pricing.upvcFrom : undefined;
  const place = l.placeType === "Country"
    ? { "@type": "Country", name: l.city }
    : { "@type": "City", name: l.city, containedInPlace: { "@type": l.region === "Bhutan" ? "Country" : "AdministrativeArea", name: l.region } };

  return (
    <>
      <PageHeader title={l.h1} crumbs={l.crumbs ?? [{ label: l.city }, { label: l.product }]} path={locationPath(l)} />

      <section className="section section-bg-lines">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">{l.kind === "guide" ? l.product : `${l.city} · ${l.product}`}</span>
            <p className="answer-block">{l.answer}</p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", margin: "28px 0" }}>
              <a href={waLink(isBhutan ? "bhutan" : "india", `Hi Luminex, I'm enquiring about ${l.product.toLowerCase()} — ${l.city}.`)} target="_blank" rel="noopener noreferrer" className="btn">Get a quote on WhatsApp</a>
              <Link href="/request-quote" className="btn btn-light">Request a quote</Link>
            </div>
            <p className="meta">Prices and details updated {updated}</p>
          </div>
          <div>
            <h2 className="facts-title">{l.kind === "guide" ? "Key facts" : `Key facts — ${l.product} in ${l.city}`}</h2>
            <table className="facts">
              <tbody>
                {l.facts.map(([k, v]) => (<tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container loc-body">
          <article>
            {l.sections.map((s) => (
              <Reveal key={s.h2}>
                <h2>{s.h2}</h2>
                {s.body.map((p, i) => <p key={i}>{p}</p>)}
                {s.bullets && <ul className="check-list">{s.bullets.map((b) => <li key={b} style={{ textTransform: "none" }}>{b}</li>)}</ul>}
              </Reveal>
            ))}
            {dealerCities[locationPath(l)] && <BhutanDealers cities={dealerCities[locationPath(l)]} />}
          </article>
          <aside>
            <div className="shine loc-img"><Image src={l.image} alt={`${l.product} — Luminex, ${l.city}`} width={600} height={700} sizes="(max-width: 991px) 100vw, 35vw" /></div>
            <div className="loc-related">
              <h3>Related</h3>
              <ul>{l.related.map((r) => <li key={r.href}><Link href={r.href}>{r.label} →</Link></li>)}</ul>
            </div>
            {guideLinks[locationPath(l)] && (
              <div className="loc-related">
                <h3>Related guides</h3>
                <ul>{guideLinks[locationPath(l)].map((r) => <li key={r.href}><Link href={r.href}>{r.label} →</Link></li>)}</ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      {cityProjects.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <h2>Luminex projects in {l.city}</h2>
            <ProjectCards items={cityProjects} filter={false} />
          </div>
        </section>
      )}
      <Testimonials city={l.city} title={`What customers in ${l.city} say`} />

      <section className="section faqs">
        <div className="container" style={{ maxWidth: 960 }}>
          <div className="dark">
            <div className="section-title">
              <span className="eyebrow">Frequently asked questions</span>
              <h2>{l.kind === "guide" ? "Your questions answered" : `${l.product} in ${l.city}: your questions answered`}</h2>
            </div>
            {l.faqs.map((f, i) => (
              <details className="faq-item" key={f.q} open={i === 0}>
                <summary><span>{f.q}</span><span className="arrow"><ArrowDown /></span></summary>
                <div className="answer"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          l.kind === "guide"
            ? {
                "@type": "Article",
                "@id": `${url}#article`,
                headline: l.h1,
                description: l.answer,
                url,
                dateModified: "2026-12-23",
                author: { "@id": `${site.url}/#organization` },
                publisher: { "@id": `${site.url}/#organization` },
                about: place,
              }
            : {
                "@type": "Service",
                "@id": `${url}#service`,
                name: `${l.product} in ${l.city}`,
                serviceType: l.product,
                description: l.answer,
                url,
                provider: { "@id": `${site.url}/#organization` },
                areaServed: place,
                brand: site.brands.profiles.map((b) => ({ "@type": "Brand", name: b })),
                ...(minPrice ? { offers: { "@type": "Offer", priceSpecification: { "@type": "UnitPriceSpecification", minPrice, priceCurrency: "INR", unitText: "per sq ft" } } } : {}),
              },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: l.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ],
      }} />
    </>
  );
}
