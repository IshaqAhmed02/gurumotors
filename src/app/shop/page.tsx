import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ClipboardList, MessageCircle, Wrench } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { shopServices } from "@/lib/site";

export const metadata: Metadata = { title: "Explore services", description: "Browse the automotive service areas at Guru Motors & Tyres and build a service request for your vehicle." };

export default function ShopPage() {
  return (
    <>
      <section className="inner-hero catalogue-hero"><div className="shell inner-hero-content"><span className="eyebrow">Explore / 04</span><h1>FIND YOUR<br /><em>NEXT MOVE.</em></h1><p>Browse the service areas, save what you need and start a conversation with the workshop.</p></div><span className="inner-hero-index" aria-hidden="true">04</span></section>

      <section className="section catalogue-section">
        <div className="shell">
          <Reveal className="section-heading split-heading">
            <h2>Routine <em>servicing</em></h2>
            <p className="heading-aside">For diagnostics, maintenance or engine calibration, <Link href="/services" className="text-link">see service packages <ArrowUpRight size={16} aria-hidden="true" /></Link></p>
          </Reveal>
          <div className="service-grid shop-service-grid">
            {shopServices.map((service) => (
              <Reveal key={service.slug}><ServiceCard service={service} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="catalogue-feature"><div className="catalogue-feature-image"><Image src="/images/engine-parts.webp" alt="Illustration of an engine and its components" fill sizes="(max-width: 900px) 100vw, 50vw" className="cover-image" /></div><div className="catalogue-feature-copy"><Reveal><span className="eyebrow">Not sure what to choose?</span><h2>START WITH<br /><em>THE SYMPTOM.</em></h2><p>A warning light, a strange noise or a service reminder is enough to start the conversation. Tell us what you’ve noticed and we’ll help work out the next step.</p><Link href="/appointments" className="button button-red button-large">Ask the team <ArrowUpRight size={18} aria-hidden="true" /></Link></Reveal></div></section>

      <section className="section request-how"><div className="shell"><Reveal className="section-heading"><span className="eyebrow">A simpler way to enquire</span><h2>BUILD A REQUEST.<br /><em>GET A CLEAR ANSWER.</em></h2></Reveal><div className="steps-grid"><div><ClipboardList size={30} aria-hidden="true" /><span>01</span><h3>Pick what matters</h3><p>Save one or several services to your request.</p></div><div><MessageCircle size={30} aria-hidden="true" /><span>02</span><h3>Tell us about the car</h3><p>Add the details that will help the team understand your needs.</p></div><div><Wrench size={30} aria-hidden="true" /><span>03</span><h3>Confirm the work</h3><p>The workshop will discuss scope, availability and pricing with you.</p></div></div></div></section>
    </>
  );
}
