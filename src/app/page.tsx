import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, MoveUpRight, ShieldCheck, Wrench } from "lucide-react";
import { HeroShowcase } from "@/components/hero-showcase";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { featuredServices } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <HeroShowcase />

      <div className="ticker" aria-hidden="true"><div className="ticker-track">SERVICE <span>✳</span> DIAGNOSTICS <span>✳</span> TYRES <span>✳</span> ALIGNMENT <span>✳</span> SERVICE <span>✳</span> DIAGNOSTICS <span>✳</span> TYRES <span>✳</span> ALIGNMENT <span>✳</span></div></div>

      <section className="section section-services" id="services">
        <div className="shell">
          <Reveal className="section-heading split-heading">
            <div><span className="eyebrow">01 / What we do</span><h2>CARE FOR <em>EVERY MILE.</em></h2></div>
            <div className="heading-aside"><p>A clearer path from “something feels off” to knowing what comes next. Explore the service areas and find the right starting point for your car.</p><Link href="/shop" className="text-link">See all services <MoveUpRight size={18} aria-hidden="true" /></Link></div>
          </Reveal>
          <div className="service-grid feature-grid">
            {featuredServices.map((service, index) => <Reveal key={service.slug} delay={index * 0.07}><ServiceCard service={service} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="feature-story">
        <div className="story-image-wrap"><Image src="/images/hero-daylight-car.webp" alt="Crimson car inside a bright automotive workshop" fill sizes="(max-width: 800px) 100vw, 50vw" className="cover-image" /></div>
        <div className="story-copy">
          <Reveal>
            <span className="eyebrow">02 / The experience</span>
            <h2>GOOD WORK.<br /><em>NO GUESSWORK.</em></h2>
            <p>Tell us what your car is doing. We’ll help you find the right starting point, talk through the work and keep the next step clear.</p>
            <div className="story-points">
              <div><ShieldCheck size={25} aria-hidden="true" /><span>Start with the right assessment</span></div>
              <div><Wrench size={25} aria-hidden="true" /><span>Discuss the work before it begins</span></div>
              <div><MapPin size={25} aria-hidden="true" /><span>Local to Truganina</span></div>
            </div>
            <Link href="/about" className="button button-outline button-large">Meet Guru Motors <ArrowUpRight size={19} aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section home-cta">
        <div className="shell cta-layout">
          <Reveal><span className="eyebrow">03 / Your next move</span><h2>YOUR CAR HAS A STORY.<br /><em>LET’S HEAR IT.</em></h2></Reveal>
          <Reveal delay={0.1}><p>Routine service, a specific issue or just a question—tell us what is happening and we’ll help you move forward.</p><Link href="/appointments" className="round-arrow" aria-label="Request a service appointment"><ArrowUpRight size={40} aria-hidden="true" /></Link></Reveal>
        </div>
      </section>
    </>
  );
}
