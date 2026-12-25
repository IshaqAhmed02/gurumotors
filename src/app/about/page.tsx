import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, ShieldCheck, Wrench } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { business } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "Get to know Guru Motors & Tyres, an automotive service business in Truganina, Victoria." };

export default function AboutPage() {
  return (
    <>
      <section className="inner-hero about-hero"><div className="shell inner-hero-content"><span className="eyebrow">About us / 02</span><h1>LOCAL ROOTS.<br /><em>FORWARD MOTION.</em></h1><p>Automotive care for the people and vehicles that keep our community moving.</p></div><span className="inner-hero-index" aria-hidden="true">02</span></section>

      <section className="about-intro section"><div className="shell about-intro-grid"><Reveal><span className="eyebrow">Our approach</span><h2>THE WORK SHOULD<br /><em>MAKE SENSE TO YOU.</em></h2></Reveal><Reveal delay={0.1}><p className="lead">Car care is easier when you know where you stand. Every visit should start with a clear conversation about the issue, the options and the next step.</p><p>From practical maintenance to diagnostics, the aim is to make it easier to understand what your car needs and how to move forward.</p></Reveal></div></section>

      <section className="section section-alt"><div className="shell"><Reveal className="section-heading"><span className="eyebrow">What matters</span><h2>BUILT AROUND <em>THE DRIVE.</em></h2></Reveal><div className="values-grid"><Reveal><div className="value-card"><span>01</span><MessageCircle size={32} strokeWidth={1.4} aria-hidden="true" /><h3>Clear conversation</h3><p>Tell us what is happening. We’ll help you identify a sensible first step.</p></div></Reveal><Reveal delay={0.08}><div className="value-card"><span>02</span><ShieldCheck size={32} strokeWidth={1.4} aria-hidden="true" /><h3>Care that fits</h3><p>Different vehicles need different attention. The scope should be clear before work begins.</p></div></Reveal><Reveal delay={0.16}><div className="value-card"><span>03</span><Wrench size={32} strokeWidth={1.4} aria-hidden="true" /><h3>Practical service</h3><p>From routine upkeep to investigating a concern, we focus on the next useful action.</p></div></Reveal></div></div></section>

      <section className="section location-section">
        <div className="shell location-grid">
          <Reveal>
            <span className="eyebrow">Find us</span>
            <h2>RIGHT HERE IN <em>TRUGANINA.</em></h2>
            <p>{business.address}</p>
            <div className="location-actions">
              <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="button button-outline button-large"><MapPin size={18} aria-hidden="true" /> Get directions</a>
              <Link href="/appointments" className="button button-red button-large">Get in touch <ArrowUpRight size={19} aria-hidden="true" /></Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="location-art"
              aria-label="Open workshop directions in Google Maps (opens in a new tab)"
            >
              <div className="location-coordinates" aria-hidden="true"><span>37°48′ S</span><span>144°45′ E</span></div>
              <div className="location-pin" aria-hidden="true"><MapPin size={57} strokeWidth={1} /></div>
              <span className="location-word" aria-hidden="true">3029</span>
              <ArrowUpRight className="location-art-arrow" size={20} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
