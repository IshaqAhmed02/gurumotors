"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, Trash2 } from "lucide-react";
import { useRequest } from "@/components/request-context";
import { createRequestEmail, services } from "@/lib/site";

export default function RequestPage() {
  const { items, remove, clear } = useRequest();
  const selected = items.map((slug) => services.find((service) => service.slug === slug)).filter((service): service is (typeof services)[number] => Boolean(service));

  return (
    <section className="section request-section boxed-section">
      <div className="shell">
        <div className="request-page-heading">
          <h1>Your <em>request.</em></h1>
          <p>Review what you’d like to discuss with the workshop.</p>
        </div>
        <div className="request-layout">
          <div>
            <div className="request-heading">
              <span className="eyebrow">Selected services</span>
              <span>{selected.length} {selected.length === 1 ? "service" : "services"}</span>
            </div>
            {selected.length ? (
              <div className="request-items">
                {selected.map((service) => (
                  <div key={service.slug} className="request-item">
                    <div>
                      <Link href={`/services#${service.slug}`}>{service.title}</Link>
                      <p>{service.description}</p>
                    </div>
                    <button type="button" onClick={() => remove(service.slug)} aria-label={`Remove ${service.title}`}>
                      <Trash2 size={19} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-request">
                <h2>NO SERVICES<br /><em>SELECTED YET.</em></h2>
                <p>Browse Services and save anything you’d like to ask about.</p>
                <Link href="/services#workshop-services" className="button button-red button-large">Browse services <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </div>
            )}
            {selected.length > 0 && <button type="button" className="clear-request" onClick={clear}>Clear request</button>}
          </div>
          <aside className="request-summary">
            <span className="eyebrow">Ready to enquire?</span>
            <h2>LET’S TALK<br /><em>IT THROUGH.</em></h2>
            <p>There’s no online payment here. The workshop will confirm service scope, availability and pricing with you directly.</p>
            <a href={createRequestEmail(selected.map((service) => service.title))} className="button button-red button-large"><Mail size={18} aria-hidden="true" /> Prepare email <ArrowUpRight size={18} aria-hidden="true" /></a>
            <Link href="/appointments" className="text-link">Use the enquiry form instead <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
