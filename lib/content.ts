import { guides, PUBLISHED } from "./blog-guides";
import type { RichNode } from "@/components/RichText";
import { rewritePosts } from "./blog-posts-rewrites";
// Page content for product pages and the blog.
// Copy here is original; the live doors page contained text referencing another
// manufacturer ("Lux", "Alberta"), which has been replaced.

export type Product = { title: string; image: string; text: string };
export type ProductGroup = { id: string; title: string; intro: string; items: Product[] };

export const doorGroups: ProductGroup[] = [
  {
    id: "entry-doors",
    title: "Front Entry & Exterior Doors",
    intro:
      "Choose an aluminium-clad, fibreglass or pivot entrance door that matches your taste, budget and security needs. Every Luminex entry door is made to your exact opening, sealed against rain and dust, and fitted with multi-point locking hardware.",
    items: [
      { title: "Aluminum Clad", image: "/images/hero-bg.jpg", text: "A slim aluminium skin over an insulated core — strong, weatherproof and available in powder-coated colours." },
      { title: "Fiberglass", image: "/images/page-header-bg.jpg", text: "Warp-free, dent-resistant and low maintenance, with the look of painted timber." },
      { title: "Pivot Doors", image: "/images/cta-bg.jpg", text: "Oversized statement entrances that swing on a central pivot for a modern façade." },
    ],
  },
  {
    id: "sliding-patio-doors",
    title: "Sliding Patio Doors",
    intro:
      "Bring in daylight and open up balconies, terraces and gardens with an aluminium-clad, hybrid or uPVC sliding door. Smooth-rolling tracks, secure locks and weather seals are built for Indian monsoons and summers alike.",
    items: [
      { title: "Aluminum Clad Patio", image: "/images/luminex-banner.jpg", text: "Slim sightlines and large glass panels for maximum view." },
      { title: "Hybrid", image: "/images/mission-vision-bg.jpg", text: "uPVC insulation inside, aluminium durability outside." },
      { title: "PVC", image: "/images/our-testimonial-bg.jpg", text: "Excellent value with strong thermal and acoustic insulation." },
    ],
  },
  {
    id: "folding-doors",
    title: "Folding Door Systems",
    intro:
      "Open an entire wall to the outdoors. Folding (bi-fold) door panels glide and stack neatly to one side, turning living rooms, lounges and restaurants into seamless indoor–outdoor spaces.",
    items: [
      { title: "Bi-Fold Door System", image: "/images/our-service-bg.jpg", text: "Multi-panel folding doors with low thresholds and concealed hardware." },
    ],
  },
];

export const windowGroups: ProductGroup[] = [
  {
    id: "upvc-windows",
    title: "uPVC Window Systems",
    intro:
      "Luminex uPVC windows use multi-chamber profiles, airtight gaskets and quality hardware to deliver thermal insulation, soundproofing, dust protection and rainwater resistance — engineered for Indian weather. They never warp, rust or swell, and need almost no maintenance. uPVC windows start at ₹495 per sq ft for standard sizes and are delivered and installed in 30–60 days.",
    items: [
      { title: "Sliding Windows", image: "/images/luminex-whywork1.jpg", text: "Space-saving sashes that glide horizontally — ideal for balconies and wide openings." },
      { title: "Casement Windows", image: "/images/luminex-about.jpg", text: "Side-hinged sashes that open fully for ventilation and seal tightly when closed." },
      { title: "Tilt & Turn Windows", image: "/images/luminex-whywork2.jpg", text: "Tilt in for secure ventilation, or turn fully open for easy cleaning." },
    ],
  },
  {
    id: "aluminium-windows",
    title: "System Aluminium Windows",
    intro:
      // Client copy, 4 Nov (no price here).
      "Luminex® System Aluminium brings together architectural elegance, precision engineering and superior performance. Featuring advanced systems from globally renowned brands like Schüco, we offer sleek profiles, expansive glass views, exceptional structural strength and enhanced thermal and acoustic insulation, redefining modern spaces through design and innovation.",
    items: [
      { title: "Slim Sliding Systems", image: "/images/mission-image.jpg", text: "Minimal frames for floor-to-ceiling glass." },
      { title: "Fixed & Combination Windows", image: "/images/vision-image.jpg", text: "Fixed lights combined with opening sashes for custom elevations." },
      { title: "Custom Shapes", image: "/images/value-image.jpg", text: "Arched, bay and specialty windows made to your drawing." },
    ],
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  image: string; // 1200×630 photo (shows in Google Images and social previews)
  date: string;
  updated?: string; // shown as "Last updated" and used as dateModified
  author?: string; // key in lib/authors.ts; without it the post is credited to Luminex Windows
  body: { h?: string; p: string }[];
  // Set on the Digipuush guides (lib/blog-guides.ts):
  seoTitle?: string;
  description?: string;
  quickAnswer?: RichNode[]; // first paragraph under the H1, in a highlighted box
  rich?: RichNode[]; // article body from the document
  words?: number;
  faqs?: { q: string; a: RichNode[] }[]; // shown on the page and output as FAQPage JSON-LD
  imageAlt?: string;
};

const guidePosts: Post[] = guides.map((g) => ({
  slug: g.slug,
  title: g.title,
  excerpt: g.description,
  image: g.image,
  imageAlt: g.imageAlt,
  date: PUBLISHED,
  body: [],
  seoTitle: g.seoTitle,
  description: g.description,
  quickAnswer: g.quickAnswer,
  rich: g.body,
  words: g.words,
  faqs: g.faqs,
}));

// The three general posts from the first build, rewritten by Digipuush (fix list, 24 Dec 2026):
// same URLs, title tags and descriptions; new H1, body and FAQs from lib/blog-posts-rewrites.ts.
const REWRITTEN = "2026-12-25";
const general: { slug: string; image: string; date: string; excerpt: string }[] = [
  { slug: "energy-efficient-door-design", image: "/images/blog/cover-energy.jpg", date: "2026-01-15",
    excerpt: "How insulated frames, double or low-E glass, gaskets and multi-point locks keep heat and cold out, and how uPVC and aluminium doors compare." },
  { slug: "window-aesthetics-trends", image: "/images/blog/cover-trends.jpg", date: "2026-02-10",
    excerpt: "Bigger glass, slimmer frames, wood-finish and dark frame colours, tilt-and-turn windows and clear performance glass: the trends and how to choose." },
  { slug: "durable-window-frame-materials", image: "/images/blog/cover-materials.jpg", date: "2026-03-05",
    excerpt: "uPVC vs system aluminium vs wood window frames, compared on durability, insulation, maintenance and cost." },
];
const rewritten: Post[] = general.map((g) => {
  const r = rewritePosts.find((x) => x.slug === g.slug)!;
  return {
    slug: g.slug, title: r.title, excerpt: g.excerpt, image: g.image, date: g.date, updated: REWRITTEN, body: [],
    seoTitle: r.seoTitle, description: r.description, quickAnswer: r.quickAnswer, rich: r.body, words: r.words, faqs: r.faqs,
  };
});

// The client's 14 guides first, then the three general posts.
export const posts: Post[] = [...guidePosts, ...rewritten];
