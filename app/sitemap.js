import { SITE_URL, categories, series } from "@/lib/catalogue";
import { cities } from "@/lib/cities";

// Generated once at build time for the static export
export const dynamic = "force-static";

export default function sitemap() {
  const lastModified = new Date();
  // Trailing slashes match `trailingSlash: true`, so every URL is the canonical one
  const entry = (path, priority) => ({ url: `${SITE_URL}${path}/`, lastModified, changeFrequency: "daily", priority });

  return [
    entry("", 1),
    entry("/products", 0.8),
    ...categories.map((c) => entry(`/collections/${c.id}`, 0.8)),
    entry("/collections/metal-leg-frames", 0.8),
    ...cities.map((c) => entry(`/${c.slug}`, 0.8)),
    entry("/certifications", 0.6),
    entry("/about", 0.6),
    entry("/contact", 0.6),
    ...series.map((s) => entry(`/products/${s.slug}`, 0.7)),
  ];
}
