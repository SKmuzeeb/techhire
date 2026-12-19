import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { articles } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/services", "/process", "/technology", "/work", "/contact",
    "/get-a-quote", "/insights", "/privacy-policy", "/terms-and-conditions",
    "/cookie-policy", "/sitemap",
  ];
  const entries = paths.map((path) => ({ url: `${siteConfig.url}${path}`, lastModified: "2026-12-19" }));
  return [
    ...entries,
    ...services.map((service) => ({ url: `${siteConfig.url}/services/${service.slug}`, lastModified: "2026-12-19" })),
    ...projects.map((project) => ({ url: `${siteConfig.url}/work/${project.slug}`, lastModified: "2026-12-19" })),
    ...articles.map((article) => ({ url: `${siteConfig.url}/insights/${article.slug}`, lastModified: article.updated })),
  ];
}
