"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { ServiceIcon } from "@/components/service-icon";
import { useRequest } from "@/components/request-context";
import type { Service } from "@/lib/site";

export function ServiceCard({ service }: { service: Service }) {
  const { add, contains } = useRequest();
  const added = contains(service.slug);

  return (
    <article className="service-card">
      <div className="service-card-icon"><ServiceIcon name={service.icon} size={28} /></div>
      <h3><Link href={`/shop/p/${service.slug}`}>{service.title}</Link></h3>
      <p>{service.description}</p>
      <div className="service-card-actions">
        <Link href={`/shop/p/${service.slug}`} className="text-link" aria-label={`Explore ${service.title}`}>Explore service <ArrowUpRight size={17} aria-hidden="true" /></Link>
        <button type="button" className={added ? "add-button added" : "add-button"} onClick={() => add(service.slug)} aria-label={added ? `${service.title} added to request` : `Add ${service.title} to request`} title={added ? "Added to request" : "Add to request"} disabled={added}>
          {added ? <Check size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
        </button>
      </div>
    </article>
  );
}
