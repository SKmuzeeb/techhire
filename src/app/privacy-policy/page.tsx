import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { LegalText } from "@/components/sections/inner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "What information the Technicians website collects, why, where it goes and how to have it removed." };

export default function PrivacyPage() {
  return (
    <>
      <PageHero scene="privacy" eyebrow="Legal" title="Privacy Policy." copy="What we collect, why we need it and how to have it removed." breadcrumb={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <LegalText updated="19 December 2026" sections={[
        ["What you send us", ["When you use a form we receive what you type: your name, email address and message, and, if you choose to add them, your phone number, company, price type and timing.", "If you call us or send a WhatsApp message, we receive your number and what you write. WhatsApp has its own privacy rules.", "Please do not send passwords, payment details or sensitive personal information through the forms."]],
        ["Why we use it", ["We use your details to answer you, prepare a quote and carry out work you ask for. We do not sell them and we do not add you to a mailing list."]],
        ["Where it goes", ["The form sends your message to our company inbox by email. It is not stored in a database on this website. Our hosting and email providers process it on our behalf so that the website and email can work."]],
        ["Technical records", ["The hosting provider may keep short technical records of visits, such as IP address, time and page, to keep the service running and secure. The form also remembers your IP address for a short time to stop repeated automatic messages."]],
        ["Analytics", ["Analytics tools run only if you accept them in the notice on this website."]],
        ["How long we keep it", ["We keep enquiries for as long as we need them to answer you and to keep normal business records. You can ask us to delete them sooner."]],
        ["Your choices", [`You can ask what we hold about you, have it corrected or have it deleted. Write to ${siteConfig.contact.email}. Depending on where you live, you may also have the right to complain to a data protection authority.`]],
      ]} />
    </>
  );
}
