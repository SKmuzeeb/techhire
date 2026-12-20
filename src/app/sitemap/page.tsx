import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { articles } from "@/data/articles";
import { industries } from "@/data/industries";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Website Sitemap", description: "Navigate all major pages and service areas on the Technicians website." };

export default function SitemapPage() {
  return (
    <>
      <PageHero scene="sitemap" eyebrow="Navigation" title="Website Sitemap." copy="A complete index of the primary company, service, work and support pages." breadcrumb={[{ label: "Home", href: "/" }, { label: "Sitemap" }]} />
      <section className="sitemap-page"><div className="container sitemap-grid"><div><h2>Company</h2>{[{label:"Home",href:"/"},{label:"Pricing",href:"/pricing"},{label:"About",href:"/about"},{label:"Our Process",href:"/process"},{label:"Technology",href:"/technology"},{label:"Contact",href:"/contact"}].map((item)=><Link href={item.href} key={item.href}>{item.label}</Link>)}</div><div><h2>Services</h2><Link href="/services">All services</Link>{services.map((service)=><Link href={`/services/${service.slug}`} key={service.slug}>{service.title}</Link>)}</div><div><h2>Business types</h2>{industries.map(({ slug, name })=><Link href={`/industries/${slug}`} key={slug}>{name}</Link>)}</div><div><h2>Work and guides</h2><Link href="/work">Our Work</Link>{projects.map(({ slug, name })=><Link href={`/work/${slug}`} key={slug}>{name}</Link>)}<Link href="/insights">Insights</Link>{articles.map(({ slug, title })=><Link href={`/insights/${slug}`} key={slug}>{title}</Link>)}<Link href="/get-a-quote">Get a Quote</Link></div><div><h2>Legal</h2><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms and Conditions</Link><Link href="/cookie-policy">Cookie Policy</Link></div></div></section>
    </>
  );
}
