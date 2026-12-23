"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { ServiceIcon } from "@/components/service-icon";
import { useRequest } from "@/components/request-context";
import type { Service } from "@/lib/site";

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  const { add, contains } = useRequest();
  const added = contains(service.slug);

  return (
    <article className={compact ? "service-card compact" : "service-card"}>
      <div className="service-card-top">
        <span className="service-number">{service.number} / 10</span>
        <ServiceIcon name={service.icon} size={compact ? 27 : 34} />
      </div>
      <div className="service-card-body">
        <span className="micro-label">{service.eyebrow}</span>
        <h3><Link href={`/shop/p/${service.slug}`}>{service.title}</Link></h3>
        <p>{service.description}</p>
      </div>
      <div className="service-card-actions">
        <Link href={`/shop/p/${service.slug}`} className="text-link">Explore service <ArrowUpRight size={17} aria-hidden="true" /></Link>
        <button type="button" className={added ? "add-button added" : "add-button"} onClick={() => add(service.slug)} aria-label={added ? `${service.title} added to request` : `Add ${service.title} to request`} title={added ? "Added to request" : "Add to request"} disabled={added}>
          {added ? <Check size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
        </button>
      </div>
    </article>
  );
}
