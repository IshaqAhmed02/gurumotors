import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, Mail, MapPin, Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";
import { business } from "@/lib/site";
import { InnerShowcase } from "@/components/inner-showcase";

export const metadata: Metadata = { title: "Book a service", description: "Request a service appointment with Guru Motors & Tyres in Truganina. Tell us about your vehicle and the team will confirm the next step." };

export default function AppointmentsPage() {
  return (
    <>
      <InnerShowcase
        id="booking-heading"
        eyebrow="Book a service / Truganina"
        title={<>Let’s get <em>you road ready.</em></>}
        description="Tell us what your car needs. We’ll help you take the next step."
        image="/images/hero-workshop-diagnostics.webp"
        imageAlt="A red hatchback with its bonnet open beside diagnostic tools in a workshop"
        action={<a href="#booking-form" className="button button-red">Go to booking form <ArrowDown size={18} aria-hidden="true" /></a>}
      />
      <section className="booking-layout boxed-section">
        <div className="booking-form-wrap" id="booking-form" tabIndex={-1}><BookingForm /></div>
        <div className="booking-aside"><div className="booking-aside-image"><Image src="/images/hero-daylight-car.webp" alt="Crimson car inside a bright automotive workshop" fill sizes="(max-width: 900px) 100vw, 40vw" className="cover-image" /></div><div className="booking-aside-content"><span className="eyebrow">Prefer a direct conversation?</span><h2>WE’RE HERE<br /><em>TO HELP.</em></h2><a href={business.phoneHref}><Phone size={19} aria-hidden="true" />{business.phoneDisplay}</a><a href={`mailto:${business.email}`}><Mail size={19} aria-hidden="true" />{business.email}</a><a href={business.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={19} aria-hidden="true" />{business.address}</a></div></div>
      </section>
      <section className="section booking-steps boxed-section"><div className="shell"><Reveal className="section-heading"><span className="eyebrow">How it works</span><h2>THREE SIMPLE <em>STEPS.</em></h2></Reveal><div className="steps-grid"><div><span>01</span><h3>Tell us what’s happening</h3><p>Share your vehicle details and what you need help with.</p></div><div><span>02</span><h3>We’ll discuss the work</h3><p>The team can confirm availability, scope and pricing directly.</p></div><div><span>03</span><h3>Get back to the drive</h3><p>Bring your car in at the time you agree with the workshop.</p></div></div></div></section>
    </>
  );
}
