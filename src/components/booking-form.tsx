"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { business, services } from "@/lib/site";

export function BookingForm() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const lines = [
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Phone: ${form.get("phone")}`,
      `Vehicle: ${form.get("vehicle")}`,
      `Service: ${form.get("service")}`,
      `Preferred date: ${form.get("date") || "Flexible"}`,
      "",
      `What’s happening: ${form.get("message")}`,
      "",
      "Please confirm availability, scope and pricing before any work begins.",
    ];
    const subject = encodeURIComponent("Appointment request — Guru Motors & Tyres");
    const body = encodeURIComponent(`Hi Guru Motors & Tyres,\n\nI’d like to request an appointment.\n\n${lines.join("\n")}`);
    setPrepared(true);
    window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-heading"><span className="eyebrow">Service enquiry</span><h2>TELL US ABOUT <em>YOUR CAR.</em></h2><p>This prepares an email in your mail app. The workshop will confirm your appointment and quote directly.</p></div>
      <div className="form-grid">
        <label>Full name <input name="name" type="text" autoComplete="name" required placeholder="Your name" /></label>
        <label>Email address <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
        <label>Phone number <input name="phone" type="tel" autoComplete="tel" required placeholder="Your contact number" /></label>
        <label>Vehicle <input name="vehicle" type="text" placeholder="Make, model and year" /></label>
        <label>Service <select name="service" defaultValue=""><option value="">Choose a service</option>{services.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}<option value="Not sure yet">Not sure yet</option></select></label>
        <label>Preferred date <input name="date" type="date" /></label>
        <label className="field-full">What can we help with? <textarea name="message" rows={5} required placeholder="Tell us about a warning light, a noise, a routine service or anything else…" /></label>
      </div>
      <div className="form-submit"><button type="submit" className="button button-red button-large">Prepare email request <ArrowUpRight size={19} aria-hidden="true" /></button><span>Prefer to talk? <a href={business.phoneHref}>{business.phoneDisplay}</a></span></div>
      {prepared && <p className="form-note" role="status"><Mail size={16} aria-hidden="true" /> Your mail app should open with the request. Please send the email there to contact the workshop.</p>}
    </form>
  );
}
