import { CTAButton } from "./cta-button";
import { siteConfig } from "@/config/site";

type ContactEnquiryProps = {
  eyebrow?: string;
  title?: string;
  copy?: string;
  href?: string;
};

export function ContactEnquiry({
  eyebrow = "Start a conversation",
  title = "Have a project in mind?",
  copy = "Share the outcome you need. We’ll help map the right technical approach.",
  href = "/get-a-quote",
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
            Discuss a project
          </CTAButton>
          <a href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
