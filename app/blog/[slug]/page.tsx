import type { Metadata } from "next";
import { metaFor } from "@/lib/meta";
import { authors } from "@/lib/authors";
import Image from "@/components/Img";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/JsonLd";
import RichText, { textOf } from "@/components/RichText";
import { ArrowDown } from "@/components/Icons";
import { posts } from "@/lib/content";
import { site } from "@/lib/site";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  const m = metaFor(`/blog/${p.slug}`, {
    title: p.seoTitle ?? `${p.title} | Luminex Windows`,
    description: p.description ?? p.excerpt.replace("…", ""),
    image: p.image,
  });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.updated ?? p.date } };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const author = p.author ? authors[p.author] : undefined;
  const url = `${site.url}/blog/${p.slug}`;

  return (
    <>
      <PageHeader title={p.title} crumbs={[{ label: "Blog", href: "/blog" }, { label: p.title }]} path={`/blog/${p.slug}`} />
      <section className="section">
        <article className="article container">
          {p.quickAnswer && (
            <div className="quick-answer">
              <p><strong>Quick answer:</strong> <RichText nodes={p.quickAnswer} /></p>
            </div>
          )}
          <p className="meta">
            {author ? <>By <strong>{author.name}</strong>, {author.role} · </> : <>By the Luminex Windows team · </>}
            Published <time dateTime={p.date}>{fmt(p.date)}</time>
            {p.updated && <> · Last updated <time dateTime={p.updated}>{fmt(p.updated)}</time></>}
          </p>
          <figure><Image src={p.image} alt={p.imageAlt ?? p.title} width={1200} height={630} sizes="(max-width: 1000px) 100vw, 900px" priority /></figure>
          {p.rich
            ? <div className="post-body"><RichText nodes={p.rich} /></div>
            : p.body.map((b, i) => (<div key={i}>{b.h && <h2>{b.h}</h2>}<p>{b.p}</p></div>))}

          {p.faqs && p.faqs.length > 0 && (
            <section className="post-faqs faq-page" aria-labelledby="faqs">
              <h2 id="faqs">FAQs</h2>
              {p.faqs.map((f, i) => (
                <details className="faq-item" key={f.q} open={i === 0}>
                  <summary><h3>{f.q}</h3><span className="arrow"><ArrowDown /></span></summary>
                  <div className="answer"><RichText nodes={f.a} /></div>
                </details>
              ))}
            </section>
          )}
        </article>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: p.title,
            description: p.description ?? p.excerpt,
            image: { "@type": "ImageObject", url: site.url + p.image, width: 1200, height: 630, caption: p.imageAlt ?? p.title },
            datePublished: p.date,
            dateModified: p.updated ?? p.date,
            inLanguage: "en-IN",
            ...(p.words ? { articleSection: "Guides", wordCount: p.words } : {}),
            author: author
              ? { "@type": "Person", name: author.name, jobTitle: author.role, worksFor: { "@id": `${site.url}/#organization` }, url: `${site.url}/about` }
              : { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
            publisher: { "@id": `${site.url}/#organization` },
            mainEntityOfPage: url,
          },
          ...(p.faqs && p.faqs.length > 0
            ? [{
                "@type": "FAQPage",
                "@id": `${url}#faq`,
                mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: textOf(f.a) } })),
              }]
            : []),
        ],
      }} />
    </>
  );
}
