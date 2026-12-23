// "Related guides" links from existing pages to the blog guides (Digipuush document, 23 Dec 2026,
// "Add These Links on Existing Pages"). Keyed by page path; anchor text as given in the document.
type L = { href: string; label: string };
const g = (slug: string, label: string): L => ({ href: `/blog/${slug}`, label });

export const guideLinks: Record<string, L[]> = {
  "/siliguri/upvc-windows": [g("upvc-windows-siliguri-price-dealers-guide", "uPVC window prices and dealers in Siliguri")],
  "/siliguri/aluminium-windows": [g("aluminium-windows-siliguri-price-dealers-manufacturers", "Aluminium window prices, dealers and manufacturers")],
  "/siliguri/window-replacement": [g("sliding-window-price-siliguri-replacement-guide", "Sliding window prices in Siliguri")],
  "/guwahati/upvc-windows": [g("upvc-vs-aluminium-windows-guwahati-price", "uPVC vs aluminium windows in Guwahati")],
  "/guwahati/aluminium-windows-price": [g("upvc-vs-aluminium-windows-guwahati-price", "uPVC vs aluminium windows in Guwahati")],
  "/bhutan/thimphu": [
    g("upvc-windows-thimphu-price-suppliers", "uPVC window prices and suppliers in Thimphu"),
    g("aluminium-windows-thimphu-price-manufacturers", "Aluminium windows in Thimphu"),
    g("sliding-vs-casement-windows-thimphu-price", "Sliding vs casement windows in Thimphu"),
  ],
  "/bhutan/phuentsholing": [g("upvc-aluminium-windows-phuentsholing-price", "uPVC and aluminium window prices in Phuentsholing")],
  "/bhutan/paro": [g("upvc-aluminium-sliding-windows-paro-dealers", "uPVC, aluminium and sliding window dealers in Paro")],
  "/shillong": [g("upvc-windows-shillong-rain-guide", "Rain-tight uPVC windows in Shillong")],
  "/gangtok": [g("upvc-windows-doors-gangtok-darjeeling", "uPVC windows and doors in Gangtok and Darjeeling")],
  "/darjeeling": [g("upvc-windows-doors-gangtok-darjeeling", "uPVC windows and doors in Gangtok and Darjeeling")],
  "/jalpaiguri": [g("upvc-windows-doors-jalpaiguri", "uPVC windows and doors in Jalpaiguri")],
  "/bhutan": [g("windows-and-doors-bhutan-buying-guide", "Windows and doors in Bhutan: buying guide")],
  "/bhutan/importing-windows-from-india": [g("windows-and-doors-bhutan-buying-guide", "Windows and doors in Bhutan: buying guide")],
  "/bhutan/best-windows-for-climate": [g("double-glazed-windows-bhutan-hotels-warranty", "Double glazed windows in Bhutan")],
  "/bhutan/hotel-projects": [g("double-glazed-windows-bhutan-hotels-warranty", "Double glazed windows in Bhutan")],
  "/warranty": [g("double-glazed-windows-bhutan-hotels-warranty", "Double glazed windows in Bhutan")],
};
