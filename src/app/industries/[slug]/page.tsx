import { Fragment, type ComponentType, type ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { PriceBand } from "@/components/sections/pricing";
import { Faqs, ServiceTiles } from "@/components/sections/inner";
import { BoutiqueShow, HallShow, MenuShow } from "@/components/sections/showcases-business";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import { JsonLd } from "@/components/ui/json-ld";
import { industries, type Industry } from "@/data/industries";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";
import { priceLine, startsFrom } from "@/lib/contact";
import "@/styles/showcases.css";
import "@/styles/showcases-business.css";

type Props = { params: Promise<{ slug: string }> };
type Part = "problems" | "example" | "pages" | "features";

const examples: Record<Industry["example"], ComponentType> = { hall: HallShow, menu: MenuShow, boutique: BoutiqueShow };

/** Each kind of business tells its story in its own order and its own shape. */
const looks: Record<Industry["slug"], { order: Part[]; says: "bubbles" | "lines" | "cards" }> = {
  "function-halls": { order: ["example", "problems", "pages", "features"], says: "bubbles" },
  "restaurants-cafes-bakeries": { order: ["problems", "example", "features", "pages"], says: "lines" },
  "boutiques-salons": { order: ["example", "features", "problems", "pages"], says: "cards" },
};

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  return industry ? { title: industry.seoTitle, description: industry.seoDescription } : {};
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();
  const look = looks[industry.slug];
  const Example = examples[industry.example];
  const quote = `/get-a-quote?service=website-development&note=${encodeURIComponent(`I need a website. My business: ${industry.name.toLowerCase()}`)}`;

  const parts: Record<Part, ReactNode> = {
    problems: (
      <section className="inn container">
        <h2>{industry.problemsTitle}</h2>
        <ul className={`says says-${look.says}`}>{industry.problems.map(([problem, answer]) => <li key={problem}><h3>{problem}</h3><p>{answer}</p></li>)}</ul>
      </section>
    ),
    example: <section className="inn container"><h2>{industry.exampleTitle}</h2><Example /></section>,
    pages: (
      <section className="inn container">
        <h2>{industry.pagesTitle}</h2>
        <ol className="site-map">{industry.pages.map(([name, holds]) => <li key={name}><h3>{name}</h3><p>{holds}</p></li>)}</ol>
      </section>
    ),
    features: (
      <section className="inn container">
        <h2>{industry.featuresTitle}</h2>
        <ul className="gives">{industry.features.map(({ title, copy, type }) => <li key={title} data-type={type}><h3>{title}</h3><p>{copy}</p><b>{type === "Standard" ? "In every type" : type === "Premium" ? "Premium and Custom" : "Custom"}</b></li>)}</ul>
      </section>
    ),
  };

  return (
    <div className="svc" data-service={industry.slug}>
      <JsonLd
        data={{
          "@type": "Service",
          name: industry.seoTitle,
          serviceType: "Website development",
          description: industry.seoDescription,
          url: `${siteConfig.url}/industries/${industry.slug}`,
          provider: { "@id": `${siteConfig.url}/#organization` },
          areaServed: siteConfig.contact.areas.map((name) => ({ "@type": "City", name })),
        }}
      />
      <PageHero scene={industry.slug} eyebrow={industry.name} title={industry.hero} copy={industry.copy} price={priceLine(industry.slug)} primaryHref={quote} primaryLabel="Get a fixed price" whatsapp={industry.message} breadcrumb={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: industry.name }]} />
      {look.order.map((name, index) => (
        <Fragment key={name}>
          {parts[name]}
          {index === 1 && <section className="inn inn-tight container"><PriceBand line={`${startsFrom}.`} message={industry.message} /></section>}
        </Fragment>
      ))}
      <Faqs items={industry.faqs} />
      <section className="inn inn-tight container">
        <h2>Often needed together</h2>
        <ServiceTiles items={services.filter((item) => industry.related.includes(item.slug))} />
      </section>
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow={industry.name} title="Tell us about your place." copy="Its name, the area and what people ask you most. That is enough to begin." href={quote} whatsapp={industry.message} /></div>
    </div>
  );
}
