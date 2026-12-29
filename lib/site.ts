// Central business data. Update here once and it flows to every page, the footer,
// JSON-LD schema, sitemap and llms.txt.
// Facts below were confirmed by Luminex on 9 Oct 2026.
// TODO(client): Bhutan office street addresses, Siliguri showroom + factory address,
// confirm website email. (Warranty runs from installation: client, 16 Nov.)

export const site = {
  name: "Luminex Windows",
  shortName: "Luminex",
  tagline: "Windows to the World, Doors to Your Dreams.",
  bingVerification: "", // msvalidate.01 code from Bing Webmaster Tools (pending from Digipuush)
  // Single official address: no www (Digipuush guide, 23 Nov 2026). www 301-redirects here.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://luminexwindow.com",
  description:
    "Luminex Windows, an official Schüco channel partner, supplies and installs premium uPVC and system aluminium windows and doors across North Bengal, the Northeast and Bhutan. uPVC windows from ₹495/sq ft, delivered and installed in 30–60 days.",
  partner: "Official Schüco channel partner",
  topbarText: "There's no better time than now to upgrade your windows and doors",
  phones: {
    india: ["+91 96099 88749", "+91 99335 81666"],
    bhutan: ["+975 1712 8800"],
  },
  primaryPhone: "+91 96099 88749",
  // WhatsApp is the primary enquiry channel (client instruction).
  whatsapp: {
    india: { number: "919933581666", label: "India", display: "+91 99335 81666" },
    bhutan: { number: "97517128800", label: "Bhutan", display: "+975 1712 8800" },
  },
  emails: ["info@allyunitygroup.com", "ally.unity.group@gmail.com"],
  address: {
    // Showroom name (client, 4 Nov). The building shows on Google Maps as "Jeevandeep Building".
    showroom: "Shyam Decor Studio",
    // Google Business Profile pin (Digipuush guide, 23 Nov 2026).
    geo: { lat: 26.7650764, lng: 88.4453784 },
    mapsUrl: "https://maps.google.com/?cid=2929329457189937067",
    mapsEmbed: "https://maps.google.com/maps?cid=2929329457189937067&output=embed",
    // One address format everywhere: footer, Contact page, schema (guide, 23 Nov 2026).
    line: "Ground Floor, Jeevandeep Building, Salugara, Siliguri, West Bengal 734008",
    street: "Ground Floor, Jeevandeep Building, Salugara",
    locality: "Siliguri",
    region: "West Bengal",
    postalCode: "734008",
    country: "IN",
    countryName: "India",
  },
  // Offices with their own staff and installation teams (Guwahati is served from Siliguri).
  offices: [
    { city: "Siliguri", country: "India", label: "Siliguri", role: "Office and samples" },
    { city: "Thimphu", country: "Bhutan", label: "Bhutan Liaison & Coordination Desk — Changbangdu, Thimphu", role: "Coordination desk, installation team and service team" },
  ],
  areaServed: ["India", "Bhutan"],
  social: {
    facebook: "https://www.facebook.com/luminex.ind",
    instagram: "https://www.instagram.com/luminex.india/",
  },
  pricing: {
    upvcFrom: 495,
    aluminiumFrom: 950,
    note: "Starting price per sq ft for standard sizes; the final price depends on size, window type, glass and hardware. Same price in India and Bhutan, quoted in rupees or ngultrum.",
  },
  leadTime: "30–60 days",
  warranty: {
    profile: "15–25 years, depending on the profile brand",
    hardware: "5 years",
    glass: "15 years",
    exclusions: "Physical damage, modification and mishandling are not covered.",
    starts: "from the date of installation", // client, 16 Nov
    summary: "Up to 25 years on profiles, 15 years on glass, 5 years on hardware, from the date of installation",
  },
  brands: {
    profiles: ["Schüco", "Luminex", "Fenova"],
    glass: ["Saint-Gobain"],
    hardware: ["Schüco", "Pego", "Luminex", "Kinlong"],
  },
  glassOptions: ["Double glazing", "Low-E glass", "Toughened glass", "Acoustic glass"],
  bhutanService: "A service team in Thimphu; service calls are attended within 2 business days.",
};

export const waLink = (region: "india" | "bhutan", text = "Hi Luminex, I'd like a quote for windows / doors.") =>
  `https://wa.me/${site.whatsapp[region].number}?text=${encodeURIComponent(text)}`;

export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };
// Location pages, linked from the footer map and list (they carry the local SEO and AEO answers).
// lat/lng place the map pins.
export const locations = [
  { href: "/siliguri/upvc-windows", label: "Siliguri · uPVC", place: "Siliguri", lat: 26.7271, lng: 88.3953 },
  { href: "/siliguri/aluminium-windows", label: "Siliguri · aluminium", place: "Siliguri" },
  { href: "/siliguri/window-replacement", label: "Siliguri · replacement", place: "Siliguri" },
  { href: "/jalpaiguri", label: "Jalpaiguri", place: "Jalpaiguri", lat: 26.5167, lng: 88.7167 },
  { href: "/darjeeling", label: "Darjeeling", place: "Darjeeling", lat: 27.041, lng: 88.2663 },
  { href: "/gangtok", label: "Gangtok", place: "Gangtok", lat: 27.3314, lng: 88.6138 },
  { href: "/guwahati/upvc-windows", label: "Guwahati · uPVC", place: "Guwahati", lat: 26.1445, lng: 91.7362 },
  { href: "/guwahati/aluminium-windows-price", label: "Guwahati · aluminium prices", place: "Guwahati" },
  { href: "/shillong", label: "Shillong", place: "Shillong", lat: 25.5788, lng: 91.8933 },
  { href: "/bhutan", label: "Bhutan · all locations", place: "Bhutan" },
  { href: "/bhutan/thimphu", label: "Thimphu", place: "Thimphu", lat: 27.4728, lng: 89.639 },
  { href: "/bhutan/paro", label: "Paro", place: "Paro", lat: 27.4305, lng: 89.4133 },
  { href: "/bhutan/phuentsholing", label: "Phuentsholing", place: "Phuentsholing", lat: 26.8516, lng: 89.3884 },
];

// Main menu: the previous site's header with Schüco added (client, 31 Oct). Locations live in the footer.
export const nav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/windows", label: "Windows" },
  { href: "/doors", label: "Doors" },
  // Points at the homepage section until the dedicated /schuco page is built.
  { href: "/#schuco", label: "Schüco" },
  { href: "/renovations", label: "Renovations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/luminex-difference", label: "Luminex Difference" },
  { href: "/contact", label: "Contact Us" },
];

// Registered trade mark (client, 4 Nov): use on prominent brand mentions in visible copy, not in titles or schema.
export const brandMark = "Luminex®";

// Authorised dealers in Bhutan (client WhatsApp, 24 Dec 2026). Shown on /contact, /bhutan, Thimphu and
// Phuentsholing (Gelephu section) pages, with LocalBusiness JSON-LD (components/BhutanDealers.tsx).
export type Dealer = { city: string; name: string; address: string; contact: string; phone: string; email?: string };
export const bhutanDealers: Dealer[] = [
  { city: "Thimphu", name: "Evercrest Interiors & uPVC Solutions", address: "Opposite Twin Building, Near Sketchers, Babesa, Thimphu, Bhutan",
    contact: "Mr. Pradhan", phone: "+975 1716 4066" },
  { city: "Gelephu", name: "Titan Tools and Hardware", address: "Trashiling, Gelephu Mindfulness City (GMC), Bhutan",
    contact: "Mr. Raghu", phone: "+975 1734 6096", email: "titantoolsandhardware@gmail.com" },
];

export const telHref = (p: string) => "tel:" + p.replace(/[^\d+]/g, "");

export const reasons = [
  {
    icon: "/images/I3.png",
    title: "Official Schüco Channel Partner",
    text: "Luminex is an official channel partner of Schüco, the German window and façade brand. We combine Schüco, Luminex and Fenova profiles with Saint-Gobain glass and Schüco, Pego and Kinlong hardware.",
  },
  {
    icon: "/images/I1.png",
    title: "Professional Installation",
    text: "Even the highest quality windows and doors underperform if installed incorrectly. Our own installation teams in Siliguri, Thimphu, Paro and Phuentsholing fit every window, so the warranty and the performance hold.",
  },
  {
    icon: "/images/I1.png",
    title: "Clear Pricing",
    text: "uPVC windows start at ₹495 per sq ft and system aluminium windows at ₹950 per sq ft for standard sizes. The price is the same in India and Bhutan, and we quote in rupees or ngultrum.",
  },
  {
    icon: "/images/I2.png",
    title: "Peace Of Mind Warranties",
    text: "Profiles carry a 15–25 year warranty depending on the brand, glass 15 years and hardware 5 years. In Bhutan, a service team in Thimphu attends service calls within 2 business days.",
  },
  {
    icon: "/images/I4.png",
    title: "Excellent Weather Insulation",
    text: "Multi-chamber profiles and double, low-E or acoustic glass keep homes cool in summer, warm in winter and quiet all year. Our systems have tested U-values and acoustic ratings.",
  },
  {
    icon: "/images/I2.png",
    title: "Delivered In 30–60 Days",
    text: "From order to installation in 30–60 days across North Bengal, Sikkim, the Northeast and Bhutan. Bhutan customers need no extra paperwork — we deliver to site.",
  },
];

// FAQ answers are short and self-contained (40–80 words) so search engines and
// AI assistants can quote them directly. The first eight follow the questions
// Luminex's sales team hears most often.
export const faqs = [
  {
    q: "Where are you based?",
    a: "Luminex Windows is based in Siliguri, West Bengal, at Ground Floor, Jeevandeep Building, Salugara (PIN 734008). We also have a liaison and coordination desk in Changbangdu, Thimphu, and installation teams serving Thimphu, Paro and Phuentsholing in Bhutan, and serve North Bengal, Sikkim, the Northeast — including Guwahati, Shillong, Gangtok and Darjeeling — from Siliguri.",
  },
  {
    q: "Do you have a partner or dealer in Bhutan?",
    a: "Luminex has its own Bhutan Liaison & Coordination Desk in Changbangdu, Thimphu, and installation teams serving Thimphu, Paro and Phuentsholing, plus a service team in Thimphu. Its authorised dealers are Evercrest Interiors & uPVC Solutions in Babesa, Thimphu (Mr. Pradhan, +975 1716 4066) and Titan Tools and Hardware in Trashiling, Gelephu Mindfulness City (Mr. Raghu, +975 1734 6096). Service calls in Bhutan are attended within 2 business days. Contact Luminex Bhutan on WhatsApp at +975 1712 8800.",
  },
  {
    q: "How much do uPVC windows cost?",
    a: "Luminex uPVC windows start at ₹495 per sq ft and system aluminium windows start at ₹950 per sq ft for standard sizes. The final price depends on the size, window type, glass and hardware you choose. Prices are the same in India and Bhutan, and we quote in rupees or ngultrum.",
  },
  {
    q: "What warranty do Luminex windows come with?",
    a: "Window profiles carry a 15 to 25 year warranty depending on the profile brand, glass is covered for 15 years and hardware for 5 years, all from the date of installation. The warranty does not cover physical damage, modification or mishandling. In Bhutan, our Thimphu service team attends warranty calls within 2 business days.",
  },
  {
    q: "How is Luminex different from other window brands?",
    a: "Luminex is an official Schüco channel partner and builds with Schüco, Luminex and Fenova profiles, Saint-Gobain glass and Schüco, Pego and Kinlong hardware. Our systems have tested U-values and acoustic ratings, we install with our own teams, and we have offices in both India and Bhutan.",
  },
  {
    q: "Can I see a sample before ordering?",
    a: "Yes. You can see window and door samples at our Siliguri office, or message us on WhatsApp — India +91 99335 81666, Bhutan +975 1712 8800 — to arrange a sample viewing near you before you order.",
  },
  {
    q: "Where is your showroom in Siliguri?",
    a: "Our Siliguri showroom, Shyam Decor Studio, is at Ground Floor, Jeevandeep Building, Salugara, Siliguri, West Bengal 734008. Message us on WhatsApp at +91 99335 81666 before you visit so the team can have samples ready for you.",
  },
  {
    q: "How long do delivery and installation take?",
    a: "Delivery and installation take 30 to 60 days from order, depending on the size of the project. This applies across North Bengal, the Northeast and Bhutan. Bhutan customers do not need any extra paperwork — Luminex delivers to the site.",
  },
  {
    q: "Which glass options do you offer?",
    a: "Luminex offers double glazing, low-E glass, toughened glass and acoustic glass, using Saint-Gobain glass. Our window systems have tested U-values and acoustic ratings, so we can match the glass to your climate, noise level and budget.",
  },
  {
    q: "What exactly are uPVC windows and doors?",
    a: "uPVC (unplasticized polyvinyl chloride) is a rigid, lead-free material used to make window and door frames. It does not rust, rot, swell or need painting, and its multi-chamber profiles insulate against heat and noise. That combination of durability, insulation and low maintenance is why uPVC has replaced wood and plain aluminium in most modern homes.",
  },
  {
    q: "Should I choose uPVC or system aluminium windows?",
    a: "uPVC is the best value for most homes: strong insulation and almost no maintenance from ₹495 per sq ft. System aluminium, from ₹950 per sq ft, suits very large openings, slim frames and commercial façades. Our team recommends the right system after seeing your openings.",
  },
  {
    q: "How to maintain uPVC windows and doors?",
    a: "Clean frames every six months with a soft cloth and mild detergent — never abrasives or solvents. Wipe glass monthly with an ammonia-free cleaner, keep drainage slots and seals free of dust, and lubricate hinges, locks and sliding tracks once a year.",
  },
];

export const partners = [
  { src: "/images/web/partner/schueco-vektor-data.svg", alt: "Schüco" },
  { src: "/images/web/partner/saint-gobain.jpg", alt: "Saint-Gobain" },
  { src: "/images/web/partner/pego.webp", alt: "Pego" },
  { src: "/images/web/partner/kinlong.png", alt: "Kin Long" },
  { src: "/images/web/partner/fenova-logo-200.png", alt: "Fenova" },
  { src: "/images/web/partner/alu_king.jpeg", alt: "AluKing" },
];
