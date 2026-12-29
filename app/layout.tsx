import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import ChromeGate from "@/components/ChromeGate";
import { site } from "@/lib/site";

// Self-hosted (variable, latin subset, SIL OFL) so builds don't depend on Google Fonts being reachable:
// a Google Fonts hiccup failed the Netlify build on 29 Dec. Same family, subset and weights as before.
const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-latin-variable.woff2",
  weight: "300 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  // Google Search Console ownership (Anil, 23 Nov 2026).
  verification: {
    google: "JZ7g5OgBze-ohsVpdtpZHBWcV2_21K2oRsnLhwXwAh4",
    // Bing Webmaster Tools (feeds ChatGPT search and Copilot): set site.bingVerification once Digipuush sends the code.
    ...(site.bingVerification ? { other: { "msvalidate.01": site.bingVerification } } : {}),
  },
  metadataBase: new URL(site.url),
  title: { default: "uPVC & Aluminium Windows and Doors in India & Bhutan | Luminex Windows", template: "%s | Luminex Windows" },
  description: site.description,
  applicationName: site.name,
  keywords: ["uPVC windows", "uPVC doors", "aluminium windows", "sliding windows", "casement windows", "tilt and turn windows", "Siliguri", "West Bengal", "Bhutan", "Luminex Windows"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: site.url, images: [{ url: "/images/luminex-banner.jpg", width: 1920, height: 1280, alt: "Luminex premium windows and doors" }] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/web/Luminex.png" },
  robots: process.env.NEXT_PUBLIC_SITE_ENV === "production" ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#1c4722", width: "device-width", initialScale: 1 };

const orgSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "HomeAndConstructionBusiness"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      // Disambiguation: AI tools confuse Luminex with an unrelated "Luminex Windows" in Gurugram.
      alternateName: ["Luminex Windows Siliguri", "Luminex"],
      disambiguatingDescription: "Luminex Windows is a Siliguri, West Bengal based supplier and installer of uPVC and system aluminium windows and doors, an official Schüco channel partner and an authorised Fenova partner, serving North Bengal, Sikkim, the Northeast and Bhutan.",
      url: site.url,
      logo: `${site.url}/images/web/Luminex.png`,
      image: `${site.url}/images/luminex-banner.jpg`,
      slogan: "windows . doors . facade",
      description: site.description,
      telephone: site.primaryPhone,
      email: site.emails[0],
      address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.locality, addressRegion: site.address.region, postalCode: site.address.postalCode, addressCountry: site.address.country },
      areaServed: site.areaServed.map((c) => ({ "@type": "Country", name: c })),
      geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng },
      hasMap: site.address.mapsUrl,
      sameAs: [site.social.facebook, site.social.instagram, site.address.mapsUrl],
      priceRange: "From ₹495 per sq ft",
      knowsAbout: ["uPVC windows", "System aluminium windows", "Schüco window systems", "Double glazing", "Window installation"],
      brand: [...new Set([...site.brands.profiles, ...site.brands.glass, ...site.brands.hardware])].map((b) => ({ "@type": "Brand", name: b })),
      contactPoint: [
        ...site.phones.india.map((t) => ({ "@type": "ContactPoint", telephone: t, contactType: "sales", areaServed: "IN" })),
        ...site.phones.bhutan.map((t) => ({ "@type": "ContactPoint", telephone: t, contactType: "customer service", areaServed: "BT" })),
      ],
      // Services, not Products: Search Console flagged the old Product items (no offers/reviews) as errors (Digipuush fix list, 24 Dec).
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "uPVC and aluminium windows and doors",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "uPVC windows", url: `${site.url}/windows` },
            priceSpecification: { "@type": "UnitPriceSpecification", price: site.pricing.upvcFrom, priceCurrency: "INR", unitText: "sq ft" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "System aluminium windows", url: `${site.url}/windows` },
            priceSpecification: { "@type": "UnitPriceSpecification", price: site.pricing.aluminiumFrom, priceCurrency: "INR", unitText: "sq ft" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "uPVC and aluminium doors (sliding, casement, folding)", url: `${site.url}/doors` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Window and door replacement and installation", url: `${site.url}/renovations` } },
        ],
      },
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": `${site.url}/#organization` }, inLanguage: "en-IN" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={jakarta.variable}>
      <body>
        <ChromeGate><Header /></ChromeGate>
        <main>{children}</main>
        <ChromeGate><Footer /></ChromeGate>
        <ChromeGate><WhatsAppButton /></ChromeGate>
        <JsonLd data={orgSchema} />
        <Analytics />
      </body>
    </html>
  );
}
