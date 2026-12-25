import type { Metadata } from "next";
import { metaFor } from "@/lib/meta";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import Faq from "@/components/Faq";
import CtaBox from "@/components/CtaBox";

export const metadata: Metadata = metaFor("/faq", {
  title: "FAQs — uPVC & Aluminium Windows, Prices, Warranty, Bhutan | Luminex Windows",
  description: "Answers to the questions Luminex customers ask most: where we are based, Bhutan service, prices from ₹495/sq ft, warranty, glass options, delivery time and maintenance.",
});

export default function FaqPage() {
  return (
    <>
      <PageHeader image="/images/headers/faq-workplace.jpg" title="FAQs" crumbs={[{ label: "FAQs" }]} path="/faq" />
      <section className="section section-bg-lines faq-page">
        <div className="container" style={{ maxWidth: 960 }}>
          <SectionTitle eyebrow="Frequently asked questions" title="Answers to your most asked questions" center>
            <p>Can&apos;t find your answer? Message us on WhatsApp — India +91 99335 81666, Bhutan +975 1712 8800.</p>
          </SectionTitle>
          <Faq />
        </div>
      </section>
      <CtaBox />
    </>
  );
}
