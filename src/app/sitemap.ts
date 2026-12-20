import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { industries } from "@/data/industries";
import { articles } from "@/data/articles";

const updated = "2026-12-20";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/pricing", "/about", "/services", "/process", "/technology", "/work", "/contact",
    "/get-a-quote", "/insights", "/privacy-policy", "/terms-and-conditions",
    "/cookie-policy", "/sitemap",
  ];
  const entries = paths.map((path) => ({ url: `${siteConfig.url}${path}`, lastModified: updated }));
  return [
    ...entries,
    ...services.map((service) => ({ url: `${siteConfig.url}/services/${service.slug}`, lastModified: updated })),
    ...industries.map((industry) => ({ url: `${siteConfig.url}/industries/${industry.slug}`, lastModified: updated })),
    ...projects.map((project) => ({ url: `${siteConfig.url}/work/${project.slug}`, lastModified: updated })),
    ...articles.map((article) => ({ url: `${siteConfig.url}/insights/${article.slug}`, lastModified: article.updated })),
  ];
}
