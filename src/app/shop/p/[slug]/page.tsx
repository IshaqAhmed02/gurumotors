import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, MapPin, Phone } from "lucide-react";
import { AddToRequest } from "@/components/add-to-request";
import { Reveal } from "@/components/reveal";
import { ServiceIcon } from "@/components/service-icon";
import { business, featuredServices, getService, services, shopServices } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  return { title: service?.title || "Explore services", description: service?.description };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    if (slug.startsWith("product-")) permanentRedirect("/shop");
    notFound();
  }

  const serviceIndex = shopServices.includes(service)
    ? { href: "/shop", label: "Explore services" }
    : featuredServices.includes(service)
      ? { href: "/#services", label: "Service highlights" }
      : { href: "/services#all-services", label: "Service packages" };

  return (
    <>
      <section className="detail-hero">
        <div className="shell detail-hero-inner">
          <div className="detail-copy">
            <Link href={serviceIndex.href} className="back-link"><ArrowLeft size={17} aria-hidden="true" /> {serviceIndex.label}</Link>
            <span className="eyebrow">{service.eyebrow}</span>
            <h1>{service.title}</h1>
            <p className="detail-lead">{service.description}</p>
            <div className="detail-actions">
              <AddToRequest slug={service.slug} />
              <a href={business.phoneHref} className="button button-outline button-large"><Phone size={18} aria-hidden="true" /> Call the team</a>
            </div>
          </div>
          <div className="detail-art"><span className="detail-art-ring" /><ServiceIcon name={service.icon} size={130} /><span className="detail-art-number">{service.number}</span></div>
        </div>
      </section>

      <section className="section detail-info"><div className="shell detail-info-grid"><Reveal><span className="eyebrow">The next step</span><h2>LET’S GET THE<br /><em>DETAILS RIGHT.</em></h2></Reveal><Reveal delay={0.1}><p className="lead">{service.detail}</p><ul className="check-list"><li><Check size={18} aria-hidden="true" /> Tell us the vehicle make, model and year</li><li><Check size={18} aria-hidden="true" /> Describe any symptoms or concerns</li><li><Check size={18} aria-hidden="true" /> Confirm the scope and price with the workshop</li></ul><Link href="/appointments" className="text-link">Request an appointment <ArrowUpRight size={18} aria-hidden="true" /></Link></Reveal></div></section>

      <section className="detail-image-section"><Image src="/images/hero-daylight-car.webp" alt="Crimson car inside a bright automotive workshop" fill sizes="100vw" className="cover-image" /><div className="detail-image-overlay"><span>GURU MOTORS & TYRES</span><span><MapPin size={15} aria-hidden="true" /> TRUGANINA, VICTORIA</span></div></section>

      <section className="section detail-next"><div className="shell"><Reveal><span className="eyebrow">Keep exploring</span><h2>MORE WAYS TO <em>KEEP MOVING.</em></h2></Reveal><div className="next-service-links">{services.filter((item) => item.slug !== service.slug).slice(0, 3).map((item) => <Link key={item.slug} href={`/shop/p/${item.slug}`}><span>{item.number} / {item.eyebrow}</span><strong>{item.title}</strong><ArrowUpRight size={20} aria-hidden="true" /></Link>)}</div></div></section>
    </>
  );
}
