// The 14 city and Bhutan guides (Digipuush, 23 Dec 2026). Copy lives in lib/blog-posts.ts, generated
// from the document by scripts/import-blog-docx.py. This file adds the cover photo and its alt text.
// The covers are cut from the site's existing photos: swap each for a real Luminex project photo
// (1200×630) when the client sends them, and update the alt text to describe the new photo.
import { guidePosts } from "./blog-posts";

const covers: Record<string, string> = {
  "upvc-windows-siliguri-price-dealers-guide": "Black-framed windows and glazed doors opening onto a garden",
  "aluminium-windows-siliguri-price-dealers-manufacturers": "Commercial building with rows of slim aluminium windows",
  "sliding-window-price-siliguri-replacement-guide": "Installer fitting a large sliding glass door on a balcony",
  "upvc-vs-aluminium-windows-guwahati-price": "Floor-to-ceiling glazing under a timber roof overhang",
  "upvc-windows-thimphu-price-suppliers": "Corner glazing in a living room looking out at mountains",
  "aluminium-windows-thimphu-price-manufacturers": "Wide aluminium sliding glass wall facing a mountain valley",
  "sliding-vs-casement-windows-thimphu-price": "Casement French door opening onto a lake and mountain view",
  "upvc-aluminium-windows-phuentsholing-price": "House with large sliding glass walls beside a pool and tropical plants",
  "upvc-aluminium-sliding-windows-paro-dealers": "Timber-clad house with full-height sliding windows at dusk",
  "upvc-windows-shillong-rain-guide": "Apartment buildings with rows of windows and balconies",
  "upvc-windows-doors-gangtok-darjeeling": "Glazed sliding doors opening onto a stone courtyard",
  "upvc-windows-doors-jalpaiguri": "Home with tall sliding glass doors and timber cladding opening onto steps",
  "windows-and-doors-bhutan-buying-guide": "Living room with traditional wooden doors and a carved timber window",
  "double-glazed-windows-bhutan-hotels-warranty": "Hotel-style lounge with floor-to-ceiling double glazing",
};

export const PUBLISHED = "2026-12-23";

export const guides = guidePosts.map((g) => ({
  ...g,
  image: `/images/blog/${g.slug}.jpg`,
  imageAlt: covers[g.slug] ?? g.title,
}));
