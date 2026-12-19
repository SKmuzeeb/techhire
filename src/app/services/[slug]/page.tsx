import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Signature } from "@/components/sections/signature";
import { Approach, Faqs, ServiceTiles, Situations } from "@/components/sections/inner";
import { JsonLd } from "@/components/ui/json-ld";
import { CTAButton } from "@/components/ui/cta-button";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import { services } from "@/data/services";
import { serviceDetails } from "@/data/service-details";
import { serviceLooks, type SectionName } from "@/data/service-looks";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

const notes: Record<string, string> = {
  "hosting-deployment": "Hosting charges are paid to the provider and are separate from our fee. We set everything up in an account you control, unless we agree something else in writing.",
  "domain-management": "The domain stays yours. Ownership and account control remain with you, unless we agree something else in writing.",
};

const plans = [
  ["Starter Care", "For small websites", ["Regular updates", "Backups", "Small content changes"]],
  ["Business Care", "For websites that bring in work", ["Everything in Starter Care", "Uptime and form checks", "Security fixes by priority"]],
  ["Premium Care", "For web applications and shops", ["Everything in Business Care", "Performance reviews", "Agreed response times"]],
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
    way: <Approach receive={detail.receive} look={look.way} />,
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
        }}
      />
      <PageHero scene={service.slug} eyebrow={`${service.category} service`} title={service.hero} copy={service.description} primaryHref={quote} primaryLabel="Get a quote" breadcrumb={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]} />

      {look.order.map((name) => <Fragment key={name}>{sections[name]}</Fragment>)}

      {service.slug === "website-maintenance" && (
        <section className="inn container">
          <h2>Three levels of care</h2>
          <ul className="plans">
            {plans.map(([name, who, items]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{who}</p>
                <ul className="inn-ticks">{items.map((item) => <li key={item}><Check aria-hidden="true" size={18} strokeWidth={3} />{item}</li>)}</ul>
                <CTAButton href={quote} variant="secondary">Ask for a price</CTAButton>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Faqs items={detail.faqs} />

      <section className="inn inn-tight container">
        <h2>Often needed together</h2>
        <ServiceTiles items={services.filter((item) => detail.related.includes(item.slug))} />
      </section>
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow={service.title} title="Tell us what you have today." copy="A link and two sentences are enough to begin." href={quote} /></div>
    </div>
  );
}
