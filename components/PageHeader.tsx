import Image from "@/components/Img";
import Link from "next/link";
import JsonLd from "./JsonLd";
import { site } from "@/lib/site";

// Each menu page has its own header photo (client, 16 Nov: the same chairs photo was on almost every page).
// `path` is this page's own URL path: the last breadcrumb item needs it (Search Console "Missing field item").
// `imageAlt` describes a header photo that shows real content; without it the photo is decorative.
type Crumb = { label: string; href?: string };
export default function PageHeader({ title, crumbs, path, image = "/images/page-header-bg.jpg", imageAlt }: { title: string; crumbs: Crumb[]; path?: string; image?: string; imageAlt?: string }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  // Schema: every item needs a URL. A middle crumb with no page of its own (e.g. "Siliguri") is folded into the last item's name.
  const schemaItems: { name: string; item: string }[] = [];
  let carry: string[] = [];
  all.forEach((c, i) => {
    const last = i === all.length - 1;
    if (last) schemaItems.push({ name: [...carry, c.label].join(" "), item: site.url + (path ?? c.href ?? "") });
    else if (c.href) schemaItems.push({ name: c.label, item: site.url + c.href });
    else carry.push(c.label);
  });
  return (
    <section className="page-header">
      {imageAlt
        ? <Image src={image} alt={imageAlt} fill priority sizes="100vw" />
        : <Image src={image} alt="" aria-hidden="true" fill priority sizes="100vw" />}
      <div className="container">
        <h1>{title}</h1>
        <ol className="breadcrumb">
          {all.map((c, i) => <li key={i}>{c.href && i < all.length - 1 ? <Link href={c.href}>{c.label}</Link> : c.label}</li>)}
        </ol>
      </div>
      {path !== undefined && <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: schemaItems.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
      }} />}
    </section>
  );
}
