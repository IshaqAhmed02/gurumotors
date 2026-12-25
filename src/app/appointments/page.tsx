import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, Mail, MapPin, Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";
import { business } from "@/lib/site";

export const metadata: Metadata = { title: "Book a service", description: "Request a service appointment with Guru Motors & Tyres in Truganina. Tell us about your vehicle and the team will confirm the next step." };

export default function AppointmentsPage() {
  return (
    <>
      <section className="inner-hero booking-hero">
        <div className="shell inner-hero-content">
          <span className="eyebrow">Book a service / 03</span>
          <h1>LET’S GET<br /><em>YOU ROAD READY.</em></h1>
          <p>Tell us what your car needs. We’ll help you take the next step.</p>
          <a href="#booking-form" className="button button-red button-large">Go to booking form <ArrowDown size={18} aria-hidden="true" /></a>
        </div>
        <span className="inner-hero-index" aria-hidden="true">03</span>
      </section>
      <section className="booking-layout">
        <div className="booking-form-wrap" id="booking-form" tabIndex={-1}><BookingForm /></div>
        <div className="booking-aside"><div className="booking-aside-image"><Image src="/images/hero-daylight-car.webp" alt="Crimson car inside a bright automotive workshop" fill sizes="(max-width: 900px) 100vw, 40vw" className="cover-image" /></div><div className="booking-aside-content"><span className="eyebrow">Prefer a direct conversation?</span><h2>WE’RE HERE<br /><em>TO HELP.</em></h2><a href={business.phoneHref}><Phone size={19} aria-hidden="true" />{business.phoneDisplay}</a><a href={`mailto:${business.email}`}><Mail size={19} aria-hidden="true" />{business.email}</a><a href={business.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={19} aria-hidden="true" />{business.address}</a></div></div>
      </section>
      <section className="section booking-steps"><div className="shell"><Reveal className="section-heading"><span className="eyebrow">How it works</span><h2>THREE SIMPLE <em>STEPS.</em></h2></Reveal><div className="steps-grid"><div><span>01</span><h3>Tell us what’s happening</h3><p>Share your vehicle details and what you need help with.</p></div><div><span>02</span><h3>We’ll discuss the work</h3><p>The team can confirm availability, scope and pricing directly.</p></div><div><span>03</span><h3>Get back to the drive</h3><p>Bring your car in at the time you agree with the workshop.</p></div></div></div></section>
    </>
  );
}
