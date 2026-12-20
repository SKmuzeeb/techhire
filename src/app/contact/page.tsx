import type { Metadata } from "next";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { PageHero } from "@/components/sections/page-hero";
import { ContactWays } from "@/components/ui/contact-ways";
import { siteConfig } from "@/config/site";
import { areaList } from "@/lib/contact";

export const metadata: Metadata = { title: "Contact Us by Phone, WhatsApp or Email", description: `Call or WhatsApp ${siteConfig.contact.phone} about a new website, a repair or a question. We work with businesses in ${areaList}.` };

export default function ContactPage() {
  const { city, hours, address } = siteConfig.contact;
  return (
    <>
      <PageHero scene="contact" eyebrow="Contact" title="Ask Us Anything About Your Website." copy="A question, a broken page or a new idea. Write in your own words and an engineer will answer." breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]} primaryHref="#write" primaryLabel="Write to us" secondaryHref="/get-a-quote" secondaryLabel="Get a quote" />
      <section className="container contact-open" id="write">
        <div>
          <h2>Call, write or send a WhatsApp.</h2>
          <p>Please never send passwords by form or email. If we need access to something, we will arrange a safe way.</p>
          <ContactWays />
          <p className="contact-where">We are in {city} and work with businesses in {areaList}.{address && ` ${address}.`}{hours && ` ${hours}.`}</p>
        </div>
        <EnquiryForm />
      </section>
    </>
  );
}
