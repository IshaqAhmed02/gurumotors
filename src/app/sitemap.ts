import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.gurumotorsandtyres.com.au";
  return ["", "/services", "/about", "/appointments"].map((path) => ({ url: base + path, lastModified: new Date() }));
}
