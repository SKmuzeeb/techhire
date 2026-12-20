import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { BusinessTypes } from "@/components/sections/pricing";
import { Faqs, ServiceTiles } from "@/components/sections/inner";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import { services } from "@/data/services";
import { startsFrom } from "@/lib/contact";

export const metadata: Metadata = { title: "Website, Software, Repair, Hosting and SEO Services", description: "Website development, portfolio sites, web applications, website repair, technical support, hosting, domains, SEO and AI automation from one team." };

const groups = [
  ["Build", "Something new, made around what you need."],
  ["Operate", "Keep it online, up to date and working."],
  ["Grow", "Be easier to find, and save time inside the business."],
] as const;

const faqs = [
  ["I do not know which service I need. What should I do?", "Describe the problem in your own words on the quote page. We will tell you which service fits, or that you do not need one."],
  ["Can one project include several services?", "Yes. Our websites already include the domain and hosting for the first year, basic SEO and support for fixes. Anything more goes into the same written price."],
  ["Which technologies do you work with?", "Any that suit the job. If you already have a system, we work with what it is built on. If you are starting fresh, we suggest a stack and explain why."],
  ["Do you work with clients in other countries?", "Yes. We work online and agree meeting times that suit your time zone."],
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero scene="services" eyebrow="Services" title="Technology Services That Move Your Business Forward." copy="Build it, repair it, run it and help people find it. One team for all of it." price={startsFrom} breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      <div className="inn container">
        {groups.map(([category, copy]) => (
          <section className="group" key={category}>
            <div><h2>{category}</h2><p>{copy}</p></div>
            <ServiceTiles items={services.filter((service) => service.category === category)} />
          </section>
        ))}
      </div>
      <section className="inn container"><BusinessTypes /></section>
      <Faqs items={faqs} />
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow="Not sure where to start?" title="Tell us the problem. We will suggest the service." /></div>
    </>
  );
}
