import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { Signature } from "@/components/sections/signature";
import { PriceBand } from "@/components/sections/pricing";
import { Receive, Cover, Faqs, ServiceTiles, Situations } from "@/components/sections/inner";
import { JsonLd } from "@/components/ui/json-ld";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import { services } from "@/data/services";
import { serviceDetails } from "@/data/service-details";
import { serviceLooks, type SectionName } from "@/data/service-looks";
import { pricing, siteConfig } from "@/config/site";
import { gstLine, priceLine, startsFrom } from "@/lib/contact";

type Props = { params: Promise<{ slug: string }> };

const notes: Record<string, string> = {
  "hosting-deployment": "In our websites, hosting is included for the first year. If you only ask us to set up or move hosting, the provider charges your own account. The account is yours, unless we agree something else in writing.",
  "domain-management": "The domain stays yours. Ownership and account control remain with you, unless we agree something else in writing.",
};

/** What website care covers. One service, priced for the website in front of us. */
const careAgreed = [
  ["In the first year", `If your website is from us, fixes are included for ${pricing.support}. Care adds updates, new text and checks.`],
  ["What decides the price", "The size of the website, how often it changes and how fast you need an answer."],
  ["What stays separate", "New features and new designs. Each gets its own fixed price before work starts."],
] as const;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.seoTitle, description: service.seoDescription } : {};
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const detail = serviceDetails[service.slug];
  const quote = `/get-a-quote?service=${service.slug}`;

  const price = priceLine(service.slug);
  const question = `Hi ${siteConfig.name}, I have a question about ${service.title}.`;
  const look = serviceLooks[service.slug];
  const sections: Record<SectionName, ReactNode> = {
    lead: (
      <section className="inn container inn-split">
        <h2>{detail.heading}</h2>
        <div>{detail.lead.map((text) => <p key={text}>{text}</p>)}</div>
      </section>
    ),
    signature: (
      <section className={`inn ${look.band ? "band" : "container"}`}>
        <div className={look.band ? "container" : undefined}>
          <h2>{look.title}</h2>
          <Signature kind={look.signature} items={detail.includes} />
          {notes[service.slug] && <p className="inn-note">{notes[service.slug]}</p>}
        </div>
      </section>
    ),
    fit: <Situations items={detail.fit} service={service.slug} look={look.fit} />,
    way: <Receive items={detail.receive} look={look.way} />,
  };

  return (
    <div className="svc" data-service={service.slug}>
      <JsonLd
        data={{
          "@type": "Service",
          name: service.title,
          serviceType: service.title,
          description: service.seoDescription,
          url: `${siteConfig.url}/services/${service.slug}`,
          provider: { "@id": `${siteConfig.url}/#organization` },
          areaServed: siteConfig.contact.areas.map((name) => ({ "@type": "City", name })),
        }}
      />
      <PageHero scene={service.slug} eyebrow={`${service.category} service`} title={service.hero} copy={service.description} price={price} primaryHref={quote} primaryLabel="Get a fixed price" whatsapp={question} breadcrumb={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]} />

      {look.order.map((name) => <Fragment key={name}>{sections[name]}</Fragment>)}

      {service.slug === "website-maintenance" && (
        <section className="inn container">
          <h2>Website care</h2>
          <Cover items={careAgreed} />
        </section>
      )}
      <section className="inn inn-tight container"><PriceBand line={`${price}.`} message={question} note={price === startsFrom ? gstLine : "We ask a few questions, then write down what is included and what it costs. Nothing starts before you say yes."} /></section>

      <Faqs items={detail.faqs} />

      <section className="inn inn-tight container">
        <h2>Often needed together</h2>
        <ServiceTiles items={services.filter((item) => detail.related.includes(item.slug))} />
      </section>
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow={service.title} title="Tell us what you have today." copy="A link and two sentences are enough to begin." href={quote} /></div>
    </div>
  );
}
