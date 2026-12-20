import { CTAButton } from "./cta-button";
import { WhatsAppButton } from "./whatsapp";
import { phoneLink } from "@/lib/contact";
import { siteConfig } from "@/config/site";

type ContactEnquiryProps = {
  eyebrow?: string;
  title?: string;
  copy?: string;
  href?: string;
  /** First message of the WhatsApp button. */
  whatsapp?: string;
};

export function ContactEnquiry({
  eyebrow = "Start a conversation",
  title = "Have a project in mind?",
  copy = "Share the outcome you need. We’ll help map the right technical approach.",
  href = "/get-a-quote",
  whatsapp,
}: ContactEnquiryProps) {
  return (
    <section className="contact-enquiry">
      <div>
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className="contact-enquiry-action">
        <p>{copy}</p>
        <div className="contact-enquiry-links">
          <CTAButton href={href} variant="secondary">
            Get a fixed price
          </CTAButton>
          <WhatsAppButton message={whatsapp} variant="secondary">WhatsApp</WhatsAppButton>
          <p><a href={phoneLink}>{siteConfig.contact.phone}</a><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></p>
        </div>
      </div>
    </section>
  );
}
