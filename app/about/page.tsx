import type { Metadata } from "next";
import { metaFor } from "@/lib/meta";
import Image from "@/components/Img";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/Reveal";
import MissionTabs from "@/components/MissionTabs";

export const metadata: Metadata = metaFor("/about", {
  title: "About Us – uPVC Window & Door Manufacturer | Luminex Windows",
  description: "Luminex Windows manufactures premium uPVC and system aluminium windows and doors for homes and businesses across India and Bhutan. Official Schüco channel partner with an office in Siliguri and a Bhutan liaison desk in Thimphu.",
});

const facilities = [
  ["icon-about-facility-1.svg", "Energy saving technologies"],
  ["icon-about-facility-2.svg", "Excellent sound insulation"],
  ["icon-about-facility-3.svg", "High light transmission"],
  ["icon-about-facility-4.svg", "Up to 25-year profile warranty"],
  ["icon-about-facility-5.svg", "Eco-friendly, lead-free materials"],
  ["icon-about-facility-6.svg", "Modern thoughtful design"],
];

export default function About() {
  return (
    <>
      <PageHeader image="/images/headers/about-glazed-interior.jpg" title="About us" crumbs={[{ label: "About us" }]} path="/about" imageAlt="Modern interior with large glazed windows and doors" />
      <section className="section section-bg-lines">
        <div className="container grid-2">
          <Reveal>
            <div className="about-images about-photo">
              <div className="arch">
                {/* Not the hallway photo: that one is the first homepage slide (client, 2 Nov). */}
                <Image src="/images/luminex-about.jpg" alt="Corner of a house with white multi-pane uPVC casement windows" width={430} height={623} sizes="(max-width: 991px) 90vw, 430px" />
              </div>
              <div className="customer-badge"><strong>Schüco</strong><span>Official channel partner</span></div>
            </div>
          </Reveal>
          <div>
            <SectionTitle eyebrow="About us" title="Expertise in windows & doors for every style">
              <p>Partner with a company dedicated to excellence in window and door installations, ensuring each project is handled with precision and care. From design and manufacturing to installation, Luminex® delivers windows and doors that look beautiful and perform for decades.</p>
              <p>Luminex Windows supplies and installs premium uPVC and system aluminium windows and doors from its office in Salugara, Siliguri. Luminex is an official Schüco channel partner and an authorised Fenova partner, serving North Bengal, Sikkim, the Northeast and Bhutan, with a coordination desk in Changbangdu, Thimphu, and authorised dealers in Thimphu and Gelephu. uPVC windows start at ₹495 per sq ft and system aluminium at ₹950 per sq ft, with the same prices in India and Bhutan. Every window is measured, made to size and installed by Luminex’s own teams within 30–60 days.</p>
            </SectionTitle>
            <div style={{ display: "grid", gap: 20, marginBottom: 30 }}>
              <Reveal><div className="mv-card"><img src="/images/icon-about-item-1.svg" alt="" aria-hidden="true" /><div><h3>Our mission</h3><p>We aim to transform homes and businesses with high-quality window and door solutions that enhance aesthetics and improve energy efficiency.</p></div></div></Reveal>
              <Reveal delay={100}><div className="mv-card"><img src="/images/icon-about-item-2.svg" alt="" aria-hidden="true" /><div><h3>Our vision</h3><p>We believe in integrity and sustainability. Our focus is on delivering not just products but solutions that improve homes and reduce energy use.</p></div></div></Reveal>
            </div>
            <Link href="/contact" className="btn">Contact Now</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container feature-list">
          {facilities.map(([ic, t], i) => (
            <Reveal key={t} delay={(i % 3) * 100}><div className="feature"><img src={`/images/${ic}`} alt="" aria-hidden="true" /><p>{t}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="section reasons">
        <div className="container">
          <SectionTitle eyebrow="Our approach" title="Seamless and reliable solutions" center>
            <p>We deliver tailored window and door solutions, ensuring style, functionality, and expert installation for complete satisfaction.</p>
          </SectionTitle>
          <MissionTabs />
        </div>
      </section>

      <section className="section section-bg-lines">
        <div className="container grid-2">
          <Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div className="shine"><Image src="/images/luminex-whywork1.jpg" alt="Installer fitting a window frame" width={350} height={400} /></div>
              <div className="shine" style={{ marginTop: 60 }}><Image src="/images/luminex-whywork2.jpg" alt="Close-up of a uPVC window" width={350} height={400} /></div>
            </div>
          </Reveal>
          <div>
            <SectionTitle eyebrow="Why work with us" title="Why we're the right choice for your home">
              <p>Partner with a company dedicated to excellence in window and door installations, ensuring each project is handled with precision and care.</p>
            </SectionTitle>
            <ul className="check-list">
              <li>Unmatched quality</li><li>Expert craftsmanship</li><li>Customized solutions</li><li>Energy efficiency</li>
            </ul>
            {/* Client-confirmed facts only (Digipuush fix list, 24 Dec: the old "98% happy customers" had nothing behind it). */}
            <div className="stats stats-4">
              <div className="stat"><strong>Schüco</strong><span>Official channel partner</span></div>
              <div className="stat"><strong>55,000 sq ft</strong><span>Wooden-finish uPVC windows for Bhutan’s Gyalsung Academy (with Fenova)</span></div>
              <div className="stat"><strong>30–60 days</strong><span>From order to installation across India and Bhutan</span></div>
              <div className="stat"><strong>Up to 25 yrs</strong><span>Profile warranty</span></div>
            </div>
            <div style={{ marginTop: 40 }}><Link href="/contact" className="btn">Talk to our team</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
