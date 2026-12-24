import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { servicePackages } from "@/lib/site";

export const metadata: Metadata = { title: "Services", description: "Explore diagnostic assessments, preventive maintenance and engine calibration at Guru Motors & Tyres in Truganina." };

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

      <section className="section section-alt" id="all-services">
        <div className="shell">
          <Reveal className="section-heading">
            <h2>Service <em>packages</em></h2>
            <p>Choose a package to discuss availability, scope and pricing for your vehicle.</p>
          </Reveal>
          <div className="service-grid catalogue-grid">
            {servicePackages.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.07}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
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
