import { ChevronDown } from "lucide-react";
import { AddToRequest } from "@/components/add-to-request";
import { ServiceIcon } from "@/components/service-icon";
import type { Service } from "@/lib/site";

const formatPrice = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" });

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card" id={service.slug}>
      <div className="service-card-icon"><ServiceIcon name={service.icon} size={28} /></div>
      <h3>{service.title}</h3>
      {service.priceAud !== undefined && (
        <p className="service-card-price">{formatPrice.format(service.priceAud)}</p>
      )}
      <p>{service.description}</p>
      <details className="service-card-details">
        <summary aria-label={`Service details for ${service.title}`}>
          Service details <ChevronDown size={16} aria-hidden="true" />
        </summary>
        <p>{service.detail}</p>
      </details>
      <div className="service-card-actions">
        <AddToRequest slug={service.slug} title={service.title} />
      </div>
    </article>
  );
}
