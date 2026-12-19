import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { LegalText } from "@/components/sections/inner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Terms and Conditions", description: "The terms for using the Technicians website, and how project agreements are made." };

export default function TermsPage() {
  return (
    <>
      <PageHero scene="terms" eyebrow="Legal" title="Terms and Conditions." copy="The terms for using this website, and how project agreements are made." breadcrumb={[{ label: "Home", href: "/" }, { label: "Terms and Conditions" }]} />
      <LegalText updated="19 December 2026" sections={[
        ["Using this website", ["The website describes our services in general. Reading it or sending a form does not create a contract. Please do not misuse the site, try to break into it or send automated messages through the forms."]],
        ["Project agreements", ["Work begins after both sides accept a written agreement. It sets out the scope, the price, the schedule, the payments, who approves what and who owns the result. If this page and your agreement differ, your agreement applies."]],
        ["Changes to the work", ["If the scope changes, we write down the change and its price before doing it."]],
        ["Other companies' charges", ["Domains, hosting, licences and other outside services are paid separately unless your agreement says they are included."]],
        ["Search results and performance", ["We do not guarantee search positions, visitor numbers, sales or uninterrupted service, because these depend on things outside our control."]],
        ["Content and names", ["The text, design and logo of this website belong to us. Names and logos of other products belong to their owners."]],
        ["Questions", [`Write to ${siteConfig.contact.email}.`]],
      ]} />
    </>
  );
}
