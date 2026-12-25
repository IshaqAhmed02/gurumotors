import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { servicePackages, workshopServices } from "@/lib/site";

export const metadata: Metadata = { title: "Services", description: "Browse car servicing, inspections, wheel alignment and service packages at Guru Motors & Tyres in Truganina." };

export default function ServicesPage() {
  return (
    <>
      <section className="inner-hero services-hero">
        <div className="shell inner-hero-content">
          <span className="eyebrow">What we do / 01</span>
          <h1>THE RIGHT CARE<br /><em>FOR THE ROAD AHEAD.</em></h1>
          <p>Whatever brought you here, start with a clear conversation about your vehicle and the work it needs.</p>
          <a href="#workshop-services" className="button button-red button-large">Browse services <ArrowDown size={18} aria-hidden="true" /></a>
        </div>
        <span className="inner-hero-index" aria-hidden="true">01</span>
      </section>

      <section className="section section-services" id="workshop-services" aria-labelledby="workshop-services-heading">
        <div className="shell">
          <Reveal className="section-heading">
            <h2 id="workshop-services-heading">Workshop <em>services</em></h2>
            <p>Browse servicing, inspections, engine diagnostics and wheel alignment.</p>
          </Reveal>
          <div className="service-grid workshop-grid">
            {workshopServices.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.07}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="all-services" aria-labelledby="service-packages-heading">
        <div className="shell">
          <Reveal className="section-heading">
            <h2 id="service-packages-heading">Service <em>packages</em></h2>
            <p>Prices are in AUD. Contact the workshop to confirm availability and what’s included for your vehicle.</p>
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

      <section className="catalogue-feature" aria-labelledby="service-help-heading">
        <div className="shell">
          <Reveal className="catalogue-feature-copy">
            <span className="eyebrow">Not sure what to choose?</span>
            <h2 id="service-help-heading">START WITH<br /><em>THE SYMPTOM.</em></h2>
            <p>A warning light, a strange noise or a service reminder is enough to start the conversation. Tell us what you’ve noticed and we’ll help work out the next step.</p>
            <Link href="/appointments#booking-form" className="button button-red button-large">Ask the team <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
