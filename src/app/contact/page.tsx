import type { Metadata } from "next";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { PageHero } from "@/components/sections/page-hero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Contact Our Website and Tech Support Team", description: "Ask Technicians about a new website, a repair, a web application or ongoing technical support. Write to us by form or email." };

export default function ContactPage() {
  const { email, phone, whatsapp, address } = siteConfig.contact;
  return (
    <>
      <PageHero scene="contact" eyebrow="Contact" title="Ask Us Anything About Your Website." copy="A question, a broken page or a new idea. Write in your own words and an engineer will answer." breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]} primaryHref="#write" primaryLabel="Write to us" secondaryHref="/get-a-quote" secondaryLabel="Get a quote" />
      <section className="container contact-open" id="write">
        <div>
          <h2>Prefer email? That works too.</h2>
          <p>Please never send passwords by form or email. If we need access to something, we will arrange a safe way.</p>
          <ul>
            <li><a href={`mailto:${email}`}>{email}</a></li>
            {phone && <li><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li>}
            {whatsapp && <li><a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}>WhatsApp</a></li>}
            {address && <li><span>{address}</span></li>}
          </ul>
        </div>
        <EnquiryForm />
      </section>
    </>
  );
}
