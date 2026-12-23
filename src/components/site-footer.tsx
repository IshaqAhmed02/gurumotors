import { BrandLogo } from "@/components/brand-logo";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top shell">
        <div>
          <span className="eyebrow">Ready when you are</span>
          <h2>LET’S GET<br /><em>YOU MOVING.</em></h2>
        </div>
        <Link href="/appointments" className="button button-red button-large">Book a service <ArrowUpRight size={20} aria-hidden="true" /></Link>
      </div>
      <div className="footer-main shell">
        <div className="footer-brand">
          <BrandLogo variant="light" />
          <p>Quality service. Fair price. Every time.</p>
        </div>
        <div className="footer-column">
          <span className="footer-label">Navigate</span>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/shop">Explore services</Link>
          <Link href="/about">About</Link>
          <Link href="/appointments">Book a service</Link>
        </div>
        <div className="footer-column footer-contact">
          <span className="footer-label">Contact</span>
          <a href={business.phoneHref}><Phone size={16} aria-hidden="true" />{business.phoneDisplay}</a>
          <a href={`mailto:${business.email}`}><Mail size={16} aria-hidden="true" />{business.email}</a>
          <a href={business.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} aria-hidden="true" />{business.address}</a>
        </div>
      </div>
      <div className="footer-bottom shell">
        <span>© {new Date().getFullYear()} Guru Motors & Tyres</span>
        <span>Truganina, Victoria · Built for the drive ahead</span>
      </div>
    </footer>
  );
}
