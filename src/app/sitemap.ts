import type { MetadataRoute } from "next";
import { services } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.gurumotorsandtyres.com.au";
  return ["", "/services", "/about", "/appointments", "/shop", ...services.map((service) => `/shop/p/${service.slug}`)].map((path) => ({ url: base + path, lastModified: new Date() }));
}
