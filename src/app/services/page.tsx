import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CircleGauge, ScanLine, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Services", description: "Explore vehicle servicing, inspections, diagnostics, tyres, alignment and more at Guru Motors & Tyres in Truganina." };

export default function ServicesPage() {
  return (
    <>
      <section className="inner-hero services-hero">
        <div className="shell inner-hero-content">
          <span className="eyebrow">What we do / 01</span>
          <h1>THE RIGHT CARE<br /><em>FOR THE ROAD AHEAD.</em></h1>
          <p>Whatever brought you here, start with a clear conversation about your vehicle and the work it needs.</p>
        </div>
        <span className="inner-hero-index" aria-hidden="true">01</span>
      </section>

      <section className="section services-overview">
        <div className="shell">
          <Reveal className="section-heading split-heading"><div><span className="eyebrow">At a glance</span><h2>START WITH <em>THE BASICS.</em></h2></div><p className="heading-aside">Explore inspections, diagnostics, alignment and other service areas for the road ahead.</p></Reveal>
          <div className="overview-list">
            <Reveal><div className="overview-item"><ShieldCheck size={35} strokeWidth={1.4} aria-hidden="true" /><span>01</span><div><h3>Vehicle inspections</h3><p>A closer look at safety and key vehicle systems.</p></div><ArrowUpRight size={22} aria-hidden="true" /></div></Reveal>
            <Reveal delay={0.07}><div className="overview-item"><ScanLine size={35} strokeWidth={1.4} aria-hidden="true" /><span>02</span><div><h3>Diagnostics</h3><p>Help to understand faults, warning lights and changes in performance.</p></div><ArrowUpRight size={22} aria-hidden="true" /></div></Reveal>
            <Reveal delay={0.14}><div className="overview-item"><CircleGauge size={35} strokeWidth={1.4} aria-hidden="true" /><span>03</span><div><h3>Wheel alignment</h3><p>Discuss steering feel, uneven tyre wear and how your car tracks.</p></div><ArrowUpRight size={22} aria-hidden="true" /></div></Reveal>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="all-services">
        <div className="shell">
          <Reveal className="section-heading"><span className="eyebrow">Explore the range</span><h2>MORE WAYS TO <em>KEEP MOVING.</em></h2><p>Build a service request, then talk with the team about availability, scope and pricing for your vehicle.</p></Reveal>
          <div className="service-grid catalogue-grid">{services.map((service, index) => <Reveal key={service.slug} delay={(index % 3) * 0.07}><ServiceCard service={service} compact /></Reveal>)}</div>
        </div>
      </section>

      <section className="service-photo-band">
        <Image src="/images/hero-daylight-car.webp" alt="Crimson car inside a bright automotive workshop" fill sizes="100vw" className="cover-image" />
        <div className="photo-band-shade" />
        <div className="shell photo-band-content"><Reveal><span className="eyebrow">Ready to get started?</span><h2>TELL US WHAT<br /><em>YOUR CAR NEEDS.</em></h2><p>We’ll help you choose the right next step and confirm details before the work begins.</p><Link href="/appointments" className="button button-red button-large">Book a service <ArrowUpRight size={19} aria-hidden="true" /></Link></Reveal></div>
      </section>
    </>
  );
}
