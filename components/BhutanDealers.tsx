import { bhutanDealers, site, telHref } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

// Authorised Luminex dealers in Bhutan, as cards plus LocalBusiness JSON-LD (so AI answers can name them).
export default function BhutanDealers({ cities, heading }: { cities?: string[]; heading?: string }) {
  const list = bhutanDealers.filter((d) => !cities || cities.includes(d.city));
  if (!list.length) return null;
  const title = heading ?? (list.length === 1 ? `Luminex dealer in ${list[0].city}` : "Authorised Luminex dealers in Bhutan");
  return (
    <div className="dealers">
      <h2>{title}</h2>
      <p className="dealers-intro">Visit or call a Luminex dealer in Bhutan for quotes and orders.</p>
      <div className="dealers-grid">
        {list.map((d) => (
          <div className="dealer-card" key={d.name}>
            <span className="dealer-city">{d.city}</span>
            <h3>{d.name}</h3>
            <address>
              <p>{d.address}</p>
              <p>Contact: {d.contact}, <a href={telHref(d.phone)}>{d.phone}</a></p>
              {d.email && <p><a href={`mailto:${d.email}`}>{d.email}</a></p>}
            </address>
          </div>
        ))}
      </div>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: `Authorised ${site.name} dealers in Bhutan`,
        itemListElement: list.map((d, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "HomeAndConstructionBusiness",
            name: d.name,
            description: `Authorised ${site.name} dealer in ${d.city}, Bhutan, for uPVC and system aluminium windows and doors.`,
            address: { "@type": "PostalAddress", streetAddress: d.address.replace(/, Bhutan$/, ""), addressLocality: d.city, addressCountry: "BT" },
            telephone: d.phone.replace(/\s/g, ""),
            ...(d.email ? { email: d.email } : {}),
            brand: { "@id": `${site.url}/#organization` },
          },
        })),
      }} />
    </div>
  );
}
