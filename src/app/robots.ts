import type { MetadataRoute } from "next";
import { isPlaceholderUrl, siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Until NEXT_PUBLIC_SITE_URL is set, canonical links point at a placeholder, so keep search engines out.
  if (isPlaceholderUrl) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteConfig.url}/sitemap.xml` };
}
