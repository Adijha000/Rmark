import { services } from "@/lib/site";
import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  const now = new Date();
  const routes = ["", "/about", "/team", "/services", "/gallery", "/faq", "/contact", "/privacy", "/terms", "/disclaimer"];
  const staticPages = routes.map((r) => ({
    url: `${SITE_URL}${r}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
  const servicePages = services.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  return [...staticPages, ...servicePages];
}
